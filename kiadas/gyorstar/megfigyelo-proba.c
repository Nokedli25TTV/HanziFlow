// A megfigyelő (utanzat.c) próbája: minden küldési és névfeloldási módot egyenként kipróbál, mindegyiket saját, máshol elő nem forduló céllal. A zárt névtérben fut, betöltött megfigyelővel (HF_IPV6=van).
// Kimenet, tabulátorral: eset · mit keressünk · cél · hány csomag jusson a tanúhoz (-1: legalább egy) · hány sor legyen a megfigyelő naplójában · „ok" vagy a hiba.
// A két számot a proba.js veti össze azzal, amit a rendszermag tanúja és a megfigyelő valóban látott.
#define _GNU_SOURCE
#include <arpa/inet.h>
#include <dlfcn.h>
#include <errno.h>
#include <fcntl.h>
#include <linux/io_uring.h>
#include <netdb.h>
#include <pthread.h>
#include <resolv.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/mman.h>
#include <sys/sendfile.h>
#include <sys/socket.h>
#include <sys/syscall.h>
#include <sys/uio.h>
#include <sys/wait.h>
#include <unistd.h>
ssize_t __send(int, const void *, size_t, int); ssize_t __write(int, const void *, size_t); int __connect(int, const struct sockaddr *, socklen_t);
static struct sockaddr_in v4(const char *ip, int port) { struct sockaddr_in s = { .sin_family = AF_INET, .sin_port = htons(port) }; inet_pton(AF_INET, ip, &s.sin_addr); return s; }
static struct sockaddr_in far(int n) { char ip[32]; snprintf(ip, sizeof ip, "198.51.100.%d", n); return v4(ip, n); }
static struct sockaddr_in6 far6(int n) { struct sockaddr_in6 s = { .sin6_family = AF_INET6, .sin6_port = htons(n) }; char ip[40]; snprintf(ip, sizeof ip, "2001:db8::%x", n); inet_pton(AF_INET6, ip, &s.sin6_addr); return s; }
#define A(x) (struct sockaddr *)&(x), sizeof(x)
static int udp(void) { return socket(AF_INET, SOCK_DGRAM | SOCK_CLOEXEC, 0); }
static int to(int n) { int f = udp(); struct sockaddr_in d = far(n); if (connect(f, A(d))) perror("connect"); return f; }      // csatlakoztatott socket: a küldéseknél nincs cím
static int to6(int n) { int f = socket(AF_INET6, SOCK_DGRAM, 0); struct sockaddr_in6 d = far6(n); if (connect(f, A(d))) perror("connect6"); return f; }
static int data(void) { int f = memfd_create("adat", 0); if (write(f, "0123456789", 10) != 10) perror("memfd"); lseek(f, 0, SEEK_SET); return f; }
static void out(const char *name, const char *how, const char *dest, int tun, int mon, int ok) { printf("%s\t%s\t%s\t%d\t%d\t%s\n", name, how, dest, tun, mon, ok ? "ok" : "hibás visszatérési érték"); fflush(stdout); }
static void sent(const char *name, int n, int tun, int mon, long got, long want) { char d[40]; snprintf(d, sizeof d, "198.51.100.%d:%d", n, n); out(name, "send", d, tun, mon, got == want); }
static void sent6(const char *name, int n, int mon, long got, long want) { char d[60]; snprintf(d, sizeof d, "[2001:db8::%x]:%d", n, n); out(name, "send", d, 0, mon, got == want); }
static int pass(int f) {      // egy leíró átadása más folyamatnak (SCM_RIGHTS); ott küld rajta egyet
  int p[2], s, z = -1; char b = 'x', k[CMSG_SPACE(sizeof f)] = { 0 }; struct iovec i = { &b, 1 }; struct msghdr m = { .msg_iov = &i, .msg_iovlen = 1, .msg_control = k, .msg_controllen = sizeof k }; if (socketpair(AF_UNIX, SOCK_STREAM, 0, p)) return -1;
  pid_t c = fork(); if (!c) { close(f); close(p[0]); if (recvmsg(p[1], &m, 0) != 1) _exit(1); memcpy(&z, CMSG_DATA(CMSG_FIRSTHDR(&m)), sizeof z); _exit(send(z, "x", 1, 0) == 1 ? 0 : 1); }
  struct cmsghdr *h = CMSG_FIRSTHDR(&m); h->cmsg_level = SOL_SOCKET; h->cmsg_type = SCM_RIGHTS; h->cmsg_len = CMSG_LEN(sizeof f); memcpy(CMSG_DATA(h), &f, sizeof f); int good = sendmsg(p[0], &m, 0) == 1; close(f); close(p[0]); close(p[1]); waitpid(c, &s, 0); return good ? s : -1;
}
static long ring(int f) {      // egy küldés io_uringon át
  struct io_uring_params p = { 0 }; int r = syscall(SYS_io_uring_setup, 4, &p); if (r < 0) return -2;
  char *sq = mmap(0, p.sq_off.array + p.sq_entries * 4, 3, MAP_SHARED, r, IORING_OFF_SQ_RING), *cq = mmap(0, p.cq_off.cqes + p.cq_entries * sizeof(struct io_uring_cqe), 3, MAP_SHARED, r, IORING_OFF_CQ_RING);
  struct io_uring_sqe *q = mmap(0, p.sq_entries * sizeof *q, 3, MAP_SHARED, r, IORING_OFF_SQES); memset(q, 0, sizeof *q); q->opcode = IORING_OP_SEND; q->fd = f; q->addr = (unsigned long)"x"; q->len = 1;
  *(unsigned *)(sq + p.sq_off.array) = 0; __sync_synchronize(); *(unsigned *)(sq + p.sq_off.tail) += 1; if (syscall(SYS_io_uring_enter, r, 1, 1, IORING_ENTER_GETEVENTS, 0, 0) < 0) return -1;
  return ((struct io_uring_cqe *)(cq + p.cq_off.cqes))->res;
}
static void reuse(const char *name, int how) {      // a socket leírójának sorszámát egy fájl kapja meg: amit oda írunk, annak a fájlban a helye
  char file[] = "hf-leiro-XXXXXX", b[16] = ""; int f = socket(AF_INET6, SOCK_DGRAM, 0), g, same, ok; long w; struct sockaddr_in6 d = far6(1); connect(f, A(d)); g = mkstemp(file); unlink(file);
  if (how == 0) close(f); else if (how == 1) { if (close_range(f, f, 0)) perror("close_range"); } else if (how == 2) syscall(SYS_close, f);
  same = how == 3 ? dup2(g, f) == f : how == 4 ? dup3(g, f, O_CLOEXEC) == f : fcntl(g, F_DUPFD, f) == f; w = write(f, "1234567", 7); ok = same && w == 7 && pread(g, b, 15, 0) == 7 && !strcmp(b, "1234567"); close(f); close(g); out(name, "fájl", "-", 0, 0, ok);
}
static long bad; enum { TH = 8, ROUND = 150 };
static void *talker(void *v) {
  long id = (long)v; struct sockaddr_in a = v4("127.0.0.1", 20000 + id); struct sockaddr_in6 b = far6(21000 + id); struct iovec io = { "c", 1 }; struct msghdr m = { .msg_iov = &io, .msg_iovlen = 1 };
  for (int i = 0; i < ROUND; i++) { int six = i & 1, f = socket(six ? AF_INET6 : AF_INET, SOCK_DGRAM, 0), g; if (six ? connect(f, A(b)) : connect(f, A(a))) __sync_fetch_and_add(&bad, 1); send(f, "a", 1, 0); errno = 0; if (write(f, "b", 1)) { } g = dup(f); close(f); sendmsg(g, &m, 0); close(g); }
  return 0;
}
static void *writer(void *v) { char file[] = "hf-szal-XXXXXX", b[8]; int k = mkstemp(file); (void)v; unlink(file); for (int i = 0; i < 2000; i++) { int f = dup(k); if (pwrite(k, "       ", 7, 0) != 7 || lseek(f, 0, SEEK_SET) || write(f, "1234567", 7) != 7 || pread(k, b, 7, 0) != 7 || memcmp(b, "1234567", 7)) __sync_fetch_and_add(&bad, 1); close(f); } close(k); return 0; }

// ── névfeloldás ── mindegyik külön folyamat, mert a válasz nélkül maradó kérdés másodpercekig vár
static void ask(int i) {
  static const char *N[] = { "getaddrinfo", "getaddrinfo_a", "gethostbyname", "gethostbyname2", "gethostbyname_r", "gethostbyname2_r", "gethostbyaddr", "gethostbyaddr_r", "getnameinfo", "res_query", "res_search", "res_querydomain", "res_send", "res_nquery", "res_nsearch", "res_nquerydomain", "res_nsend", "__res_query", "__res_search", "__res_querydomain", "__res_send", "__res_nquery", "__res_nsearch", "__res_nquerydomain", "__res_nsend" }; enum { OLD = 17 };
  char h[80], t[100], b[4096]; unsigned char m[512], a[512]; struct hostent e, *r; struct addrinfo *q = 0; int x, l; snprintf(h, sizeof h, "%s.hf-nev.example", N[i]); for (char *p = h; *p; p++) if (*p == '_') *p = '-';
  struct sockaddr_in s = v4("198.51.100.0", 0); struct in_addr ip = s.sin_addr; ((unsigned char *)&ip)[3] = 200 + i; s.sin_addr = ip; int back = i >= 6 && i <= 8; if (back) snprintf(t, sizeof t, "név:198.51.100.%d", 200 + i); else snprintf(t, sizeof t, "név:%s", h);
  struct gaicb g = { .ar_name = h }, *gs[1] = { &g }; res_init(); int (*o)() = i < OLD ? 0 : (int (*)())dlsym(RTLD_DEFAULT, N[i]); if (i >= OLD && !o) { out(N[i], t, h, 0, 1, 0); return; }      // a régi, __ előtagú nevekre új program már nem fordítható, ezért futás közben keressük meg
  switch (i) {
    case 0: getaddrinfo(h, "80", 0, &q); break; case 1: getaddrinfo_a(GAI_WAIT, gs, 1, 0); break; case 2: gethostbyname(h); break; case 3: gethostbyname2(h, AF_INET); break; case 4: gethostbyname_r(h, &e, b, sizeof b, &r, &x); break; case 5: gethostbyname2_r(h, AF_INET, &e, b, sizeof b, &r, &x); break;
    case 6: gethostbyaddr(&ip, 4, AF_INET); break; case 7: gethostbyaddr_r(&ip, 4, AF_INET, &e, b, sizeof b, &r, &x); break; case 8: getnameinfo(A(s), b, sizeof b, 0, 0, 0); break;
    case 9: res_query(h, 1, 1, a, sizeof a); break; case 10: res_search(h, 1, 1, a, sizeof a); break; case 11: res_querydomain(h, "", 1, 1, a, sizeof a); break; case 12: l = res_mkquery(0, h, 1, 1, 0, 0, 0, m, sizeof m); res_send(m, l, a, sizeof a); break;
    case 13: res_nquery(&_res, h, 1, 1, a, sizeof a); break; case 14: res_nsearch(&_res, h, 1, 1, a, sizeof a); break; case 15: res_nquerydomain(&_res, h, "", 1, 1, a, sizeof a); break; case 16: l = res_nmkquery(&_res, 0, h, 1, 1, 0, 0, 0, m, sizeof m); res_nsend(&_res, m, l, a, sizeof a); break;
    case 17: case 18: o(h, 1, 1, a, (int)sizeof a); break; case 19: o(h, "", 1, 1, a, (int)sizeof a); break; case 20: l = res_mkquery(0, h, 1, 1, 0, 0, 0, m, sizeof m); o(m, l, a, (int)sizeof a); break;
    case 21: case 22: o(&_res, h, 1, 1, a, (int)sizeof a); break; case 23: o(&_res, h, "", 1, 1, a, (int)sizeof a); break; case 24: l = res_nmkquery(&_res, 0, h, 1, 1, 0, 0, 0, m, sizeof m); o(&_res, m, l, a, (int)sizeof a); break;
  }
  char n[120]; snprintf(n, sizeof n, "névfeloldás: %s", N[i]); out(n, t, back ? "fordított" : h, i ? -1 : 0, 1, 1);
}
int main(void) {
  struct iovec two[2] = { { "x", 1 }, { "y", 1 } }; struct msghdr m = { .msg_iov = two, .msg_iovlen = 2 }; struct mmsghdr q[3]; struct sockaddr_in d[3], l = v4("127.0.0.1", 9); struct sockaddr_in6 e[3]; int f, g, p[2]; long r;
  f = udp(); d[0] = far(1); r = sendto(f, "x", 1, 0, A(d[0])); sent("sendto", 1, 1, 1, r, 1); close(f);
  f = to(2); sent("connect + send", 2, 1, 1, send(f, "x", 1, 0), 1); close(f);
  f = to(3); sent("connect + write", 3, 1, 1, write(f, "x", 1), 1); close(f);
  f = udp(); d[0] = far(4); m.msg_name = &d[0]; m.msg_namelen = sizeof d[0]; sent("sendmsg, címmel", 4, 1, 1, sendmsg(f, &m, 0), 2); m.msg_name = 0; m.msg_namelen = 0; close(f);
  f = to(5); sent("connect + sendmsg", 5, 1, 1, sendmsg(f, &m, 0), 2); close(f);
  f = udp(); for (int i = 0; i < 3; i++) { d[i] = i ? far(5 + i) : l; q[i] = (struct mmsghdr){ m, 0 }; q[i].msg_hdr.msg_name = &d[i]; q[i].msg_hdr.msg_namelen = sizeof d[i]; } r = sendmmsg(f, q, 3, 0); out("sendmmsg: 1. üzenet, helyi címre", "send", "127.0.0.1:9", 0, 1, r == 3); sent("sendmmsg: 2. üzenet, más címre", 6, 1, 1, r, 3); sent("sendmmsg: 3. üzenet, megint másra", 7, 1, 1, r, 3); close(f);
  f = to(8); for (int i = 0; i < 3; i++) q[i] = (struct mmsghdr){ m, 0 }; sent("connect + sendmmsg, 3 üzenet", 8, 3, 3, sendmmsg(f, q, 3, 0), 3); close(f);
  f = to(9); sent("writev", 9, 1, 1, writev(f, two, 2), 2); close(f);
  f = to(10); sent("pwritev2", 10, 1, 1, pwritev2(f, two, 2, -1, 0), 2); close(f); f = to(11); sent("pwritev64v2", 11, 1, 1, pwritev64v2(f, two, 2, -1, 0), 2); close(f);
  f = to(12); g = data(); sent("sendfile", 12, 1, 1, sendfile(f, g, 0, 5), 5); close(f); f = to(13); sent("sendfile64", 13, 1, 1, sendfile64(f, g, 0, 5), 5); close(f); close(g);
  f = to(14); if (pipe(p) || write(p[1], "xyz", 3) != 3) perror("pipe"); sent("splice", 14, 1, 1, splice(p[0], 0, f, 0, 3, 0), 3); close(f); close(p[0]); close(p[1]);
  f = to(15); g = dup(f); close(f); sent("dup, az eredeti lezárva", 15, 1, 1, send(g, "x", 1, 0), 1); close(g);
  f = to(16); g = data(); if (dup2(f, g) != g) perror("dup2"); close(f); sent("dup2 egy fájl leírójára", 16, 1, 1, write(g, "x", 1), 1); close(g);
  f = to(17); g = data(); if (dup3(f, g, O_CLOEXEC) != g) perror("dup3"); close(f); sent("dup3 egy fájl leírójára", 17, 1, 1, write(g, "x", 1), 1); close(g);
  f = to(18); g = fcntl(f, F_DUPFD_CLOEXEC, 200); close(f); sent("fcntl(F_DUPFD_CLOEXEC)", 18, 1, 1, send(g, "x", 1, 0), 1); close(g);
  f = to(19); sent("más folyamatnak átadott socket", 19, 1, 1, pass(f), 0);
  f = to(20); { pid_t c = fork(); int s; if (!c) _exit(send(f, "x", 1, 0) == 1 ? 0 : 1); waitpid(c, &s, 0); sent("fork után örökölt socket", 20, 1, 1, s, 0); } close(f);
  f = to(21); g = to(22); close_range(f, f, 0); sent("close_range után a szomszéd socket", 22, 1, 1, send(g, "x", 1, 0), 1); close(g);
  f = to(23); sent("__send", 23, 1, 1, __send(f, "x", 1, 0), 1); close(f); f = to(26); sent("__write", 26, 1, 1, __write(f, "x", 1), 1); close(f);
  f = udp(); d[0] = far(24); r = __connect(f, A(d[0])); out("__connect", "connect-udp", "198.51.100.24:24", 0, 1, !r); close(f);
  f = socket(AF_INET, SOCK_STREAM | SOCK_NONBLOCK, 0); d[0] = far(25); r = connect(f, A(d[0])); out("TCP-kapcsolat kezdete", "connect-tcp", "198.51.100.25:25", -1, 1, r < 0 && errno == EINPROGRESS); close(f);
  // az IPv6-osnak mutatott socket: semmi nem jut ki belőle, és minden küldése látszik
  f = socket(AF_INET6, SOCK_DGRAM, 0); e[0] = far6(31); r = sendto(f, "x", 1, 0, A(e[0])); sent6("ál-IPv6: sendto", 31, 1, r, 1); close(f);
  f = to6(30); { struct sockaddr_in6 me; socklen_t n = sizeof me; int one = 1; out("ál-IPv6: a saját címe IPv6-os", "fájl", "-", 0, 0, !getsockname(f, (struct sockaddr *)&me, &n) && me.sin6_family == AF_INET6); out("ál-IPv6: az IPv6-beállításai írhatók", "fájl", "-", 0, 0, !setsockopt(f, IPPROTO_IPV6, IPV6_V6ONLY, &one, sizeof one)); n = sizeof one; out("ál-IPv6: az IPv6-beállításai olvashatók", "fájl", "-", 0, 0, !getsockopt(f, IPPROTO_IPV6, IPV6_V6ONLY, &one, &n) && one == 1); } close(f);
  f = to6(32); r = send(f, "x", 1, 0) + write(f, "x", 1) + writev(f, two, 2) + pwritev2(f, two, 2, -1, 0) + pwritev64v2(f, two, 2, -1, 0) + sendmsg(f, &m, 0); sent6("ál-IPv6: send, write, writev, pwritev2, pwritev64v2, sendmsg", 32, 6, r, 10); close(f);
  f = to6(33); g = data(); r = sendfile(f, g, 0, 5); r += sendfile64(f, g, 0, 5); if (pipe(p) || write(p[1], "xyz", 3) != 3) perror("pipe"); close(p[1]); r += splice(p[0], 0, f, 0, 3, 0); sent6("ál-IPv6: sendfile, sendfile64, splice", 33, 3, r, 13); close(f); close(g); close(p[0]);
  f = socket(AF_INET6, SOCK_DGRAM, 0); for (int i = 0; i < 3; i++) { e[i] = far6(34 + i); q[i] = (struct mmsghdr){ m, 0 }; q[i].msg_hdr.msg_name = &e[i]; q[i].msg_hdr.msg_namelen = sizeof e[i]; } r = sendmmsg(f, q, 3, 0); for (int i = 0; i < 3; i++) sent6(i == 0 ? "ál-IPv6: sendmmsg 1. címzett" : i == 1 ? "ál-IPv6: sendmmsg 2. címzett" : "ál-IPv6: sendmmsg 3. címzett", 34 + i, 1, r == 3 && q[i].msg_len == 2, 1); close(f);
  f = to6(37); g = dup(f); close(f); sent6("ál-IPv6: dup", 37, 1, send(g, "x", 1, 0), 1); close(g); f = to6(38); sent6("ál-IPv6: más folyamatnak átadva", 38, 1, pass(f), 0);
  reuse("close után a leírót egy fájl kapja", 0); reuse("close_range után a leírót egy fájl kapja", 1); reuse("közvetlen lezárás után a leírót egy fájl kapja", 2); reuse("dup2 egy fájlt tesz a socket helyére", 3); reuse("dup3 egy fájlt tesz a socket helyére", 4);
  // több szál egyszerre: minden küldés a naplóban van, és egyetlen fájlírás sem vész el
  { pthread_t t[TH + 4]; char a[60], n[60]; for (long i = 0; i < TH + 4; i++) pthread_create(t + i, 0, i < TH ? talker : writer, (void *)i); for (int i = 0; i < TH + 4; i++) pthread_join(t[i], 0); out("12 szál egyszerre: hiba és elveszett fájlírás nélkül", "fájl", "-", 0, 0, !bad);
    for (int i = 0; i < TH; i++) { snprintf(n, sizeof n, "%d. szál, IPv4", i + 1); snprintf(a, sizeof a, "127.0.0.1:%d", 20000 + i); out(n, "send", a, 0, 3 * ROUND / 2, 1); snprintf(n, sizeof n, "%d. szál, ál-IPv6", i + 1); snprintf(a, sizeof a, "[2001:db8::%x]:%d", 21000 + i, 21000 + i); out(n, "send", a, 0, 3 * ROUND / 2, 1); } }
  // amit a megfigyelő nem lát, de a rendszermag tanúja igen: ezért nem a megfigyelő a határ
  f = udp(); d[0] = far(41); r = syscall(SYS_sendto, f, "x", 1, 0, A(d[0])); sent("VAKFOLT: közvetlen rendszerhívás", 41, 1, 0, r, 1); close(f);
  f = to(42); r = ring(f); if (r == -2) out("VAKFOLT: io_uring (ezen a gépen tiltva, nem próbálható)", "fájl", "-", 0, 0, 1); else sent("VAKFOLT: io_uring", 42, 1, 0, r, 1); close(f);
  f = to(43); { FILE *s = fdopen(f, "w"); fputs("x", s); r = fclose(s); } sent("VAKFOLT: a libc belső küldése (stdio)", 43, 1, 0, r, 0);
  for (int i = 0; i < 25; i++) if (!fork()) { ask(i); _exit(0); }
  while (wait(0) > 0) { }
  return 0;
}
