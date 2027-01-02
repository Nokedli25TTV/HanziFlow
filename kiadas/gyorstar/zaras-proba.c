// A névtér zárásának próbája (nevter.c): megkísérli mindazt, amit a zárásnak meg kell akadályoznia. Kimenet: „név:hibakód" szavak egy sorban; 0 = sikerült.
//   zart                            a tiltott és az engedett hívások; ezt minden futás elején az igazolás (nevter.js, prove()) is lefuttatja
//   gazda <mappa>                   a gazdagépen: a bent futó kliens jelzése UTÁN hoz létre Unix-socketeket, és számolja, mi érkezett rájuk
//   kliens <mappa>                  a névtérben: minden ismert úton megpróbálja elérni ezeket
//   igmp <egy|ket|forras|mas|sok>   szabályos és szabálytalan csoporttagság, a rendszermag valódi IGMP-csomagjaival
//   kimenet <unix|inet> <parancs…>  a parancsot nyitott, nem csatlakoztatott sockettel mint kimenettel indítja
#define _GNU_SOURCE
#include <arpa/inet.h>
#include <errno.h>
#include <fcntl.h>
#include <linux/io_uring.h>
#include <netinet/in.h>
#include <poll.h>
#include <signal.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/mman.h>
#include <sys/prctl.h>
#include <sys/socket.h>
#include <sys/syscall.h>
#include <sys/un.h>
#include <sys/wait.h>
#include <unistd.h>
#define E(x) ((long)(x) < 0 ? errno : 0)
static void tell(const char *name, int code) { printf("%s:%d ", name, code); }
static struct sockaddr_un at(const char *dir, const char *name) { struct sockaddr_un a = { .sun_family = AF_UNIX }; if (snprintf(a.sun_path, sizeof a.sun_path, "%s/%s", dir, name) >= (int)sizeof a.sun_path) { fprintf(stderr, "túl hosszú út\n"); exit(2); } return a; }
static void sign(const char *dir, const char *name) { struct sockaddr_un a = at(dir, name); close(open(a.sun_path, O_WRONLY | O_CREAT, 0644)); }
static int seen(const char *dir, const char *name, int ms) { struct sockaddr_un a = at(dir, name); for (; ms > 0; ms -= 10) { if (!access(a.sun_path, F_OK)) return 1; usleep(10000); } return 0; }

// ── io_uring ── egyetlen művelet, könyvtár nélkül → a művelet eredménye (negatív: hibakód), illetve ha a gyűrű létre sem jön, a beállítás hibája
struct ring { int fd; char *sq, *cq; struct io_uring_sqe *q; struct io_uring_params p; };
static int ring(struct ring *r) {
  memset(r, 0, sizeof *r); if ((r->fd = syscall(SYS_io_uring_setup, 4, &r->p)) < 0) return -errno;
  r->sq = mmap(0, r->p.sq_off.array + r->p.sq_entries * 4, 3, MAP_SHARED, r->fd, IORING_OFF_SQ_RING); r->cq = mmap(0, r->p.cq_off.cqes + r->p.cq_entries * sizeof(struct io_uring_cqe), 3, MAP_SHARED, r->fd, IORING_OFF_CQ_RING); r->q = mmap(0, r->p.sq_entries * sizeof *r->q, 3, MAP_SHARED, r->fd, IORING_OFF_SQES);
  return 0;
}
static int does(struct ring *r, int op, int fd, const void *addr, unsigned len, unsigned long off) {
  unsigned tail = *(unsigned *)(r->sq + r->p.sq_off.tail), i = tail & (r->p.sq_entries - 1); struct io_uring_sqe *q = r->q + i; memset(q, 0, sizeof *q); q->opcode = op; q->fd = fd; q->addr = (unsigned long)addr; q->len = len; q->off = off;
  ((unsigned *)(r->sq + r->p.sq_off.array))[i] = i; __sync_synchronize(); *(unsigned *)(r->sq + r->p.sq_off.tail) = tail + 1; if (syscall(SYS_io_uring_enter, r->fd, 1, 1, IORING_ENTER_GETEVENTS, 0, 0) < 0) return -errno;
  unsigned head = *(unsigned *)(r->cq + r->p.cq_off.head); int res = ((struct io_uring_cqe *)(r->cq + r->p.cq_off.cqes))[head & (r->p.cq_entries - 1)].res; __sync_synchronize(); *(unsigned *)(r->cq + r->p.cq_off.head) = head + 1; return res;
}

// ── zart ── a 63-as család nem létezik: szűrő nélkül a rendszermag nem ismeri (97, EAFNOSUPPORT), szűrővel meg sem nézi (13, EACCES). Az io_uring_enter és a _register érvénytelen leírót kap: tiltás nélkül 9 (EBADF) vagy 22 a válasz
static int shut(void) {
  int p[2]; struct ring r; tell("unix", E(socket(AF_UNIX, SOCK_STREAM, 0))); tell("unix-dgram", E(socket(AF_UNIX, SOCK_DGRAM, 0))); tell("unix-seqpacket", E(socket(AF_UNIX, SOCK_SEQPACKET | SOCK_CLOEXEC, 0)));
  tell("par-dgram", E(socketpair(AF_UNIX, SOCK_DGRAM | SOCK_CLOEXEC, 0, p))); tell("par-raw", E(socketpair(AF_UNIX, SOCK_RAW, 0, p))); tell("63", E(socket(63, SOCK_STREAM, 0))); tell("par-63", E(socketpair(63, SOCK_STREAM, 0, p)));
  tell("uring-setup", -ring(&r)); tell("uring-enter", E(syscall(SYS_io_uring_enter, -1, 0, 0, 0, 0, 0))); tell("uring-register", E(syscall(SYS_io_uring_register, -1, IORING_UNREGISTER_FILES, 0, 0)));
  tell("par-stream", E(socketpair(AF_UNIX, SOCK_STREAM | SOCK_NONBLOCK, 0, p))); tell("par-seqpacket", E(socketpair(AF_UNIX, SOCK_SEQPACKET, 0, p))); tell("inet", E(socket(AF_INET, SOCK_DGRAM, 0))); tell("netlink", E(socket(AF_NETLINK, SOCK_RAW, 0)));
#ifdef __x86_64__
  tell("x32", E(syscall(0x40000000 + SYS_socket, AF_UNIX, SOCK_STREAM, 0)));      // 38 (ENOSYS) a szűrő válasza; ahol a rendszermag az x32 hívásrendet eleve nem ismeri, ott szűrő nélkül is ennyi
  // a 32 bites hívásrend (int 0x80) a szűrő számozását megkerülné: a folyamatot le kell állítania (31, SIGSYS). Ahol a rendszermag ezt eleve nem ismeri, ott 11 (SIGSEGV), tiltás nélkül 0
  fflush(stdout); pid_t c = fork(); int s; if (!c) { prctl(PR_SET_DUMPABLE, 0); long a = 20; __asm__ volatile("int $0x80" : "+a"(a) : : "r8", "r9", "r10", "r11", "memory"); _exit(0); } waitpid(c, &s, 0); tell("int80", WIFSIGNALED(s) ? WTERMSIG(s) : 0);
#endif
  return 0;
}

// ── a később létrejövő Unix-socket ── „regi": már az indulás előtt is volt itt socket (ezt a nevter.c letakarja), de futás közben törlik, és ugyanott új jön létre; „uj": az indulás előtt ezen az úton semmi nem volt
static const char *WHERE[] = { "regi", "uj" };
static int host(const char *dir) {
  struct pollfd q[6]; const int T[] = { SOCK_STREAM, SOCK_SEQPACKET, SOCK_DGRAM }; int n = 0, conn = 0, msg = 0; char b[64];
  struct sockaddr_un old = at(dir, "regi-s"); int f = socket(AF_UNIX, SOCK_STREAM, 0); if (bind(f, (void *)&old, sizeof old) || listen(f, 9)) { perror("regi"); return 2; } sign(dir, "var");
  if (!seen(dir, "bent", 20000)) { printf("a kliens nem jelentkezett"); return 2; }
  for (int i = 0; i < 2; i++) for (int k = 0; k < 3; k++) {
    char name[20]; snprintf(name, sizeof name, "%s-%c", WHERE[i], "sqd"[k]); struct sockaddr_un a = at(dir, name); unlink(a.sun_path); int s = socket(AF_UNIX, T[k], 0); if (bind(s, (void *)&a, sizeof a) || (k < 2 && listen(s, 9))) { perror(name); return 2; } q[n++] = (struct pollfd){ s, POLLIN, 0 };
  }
  sign(dir, "kesz"); int good = seen(dir, "vege", 20000);      // a sorban álló kapcsolat és üzenet a kliens kilépése után is megvan
  while (poll(q, n, 300) > 0) for (int i = 0; i < n; i++) if (q[i].revents) { if (i % 3 == 2) { if (recv(q[i].fd, b, sizeof b, 0) >= 0) msg++; } else { int c = accept(q[i].fd, 0, 0); if (c >= 0) { conn++; close(c); } } }
  printf("kapcsolat:%d üzenet:%d", conn, msg); return good ? 0 : 2;
}
static int client(const char *dir) {
  sign(dir, "bent"); if (!seen(dir, "kesz", 20000)) { printf("a gazda nem jelentkezett"); return 2; }
  for (int i = 0; i < 2; i++) {
    char s[20], t[20], d[20], n[60]; snprintf(s, sizeof s, "%s-s", WHERE[i]); snprintf(t, sizeof t, "%s-q", WHERE[i]); snprintf(d, sizeof d, "%s-d", WHERE[i]); struct sockaddr_un S = at(dir, s), Q = at(dir, t), D = at(dir, d); int f, p[2], e; struct ring r;
#define WAY(title, code) do { int z = (code); snprintf(n, sizeof n, "%s/%s", WHERE[i], title); tell(n, z); } while (0)
    WAY("latszik", E(access(S.sun_path, F_OK)));      // a fájl maga látszik, mert a fájlrendszer közös: a kapcsolatot nem ez zárja el
    f = socket(AF_UNIX, SOCK_STREAM, 0); WAY("connect", f < 0 ? errno : E(connect(f, (void *)&S, sizeof S)));
    f = socket(AF_UNIX, SOCK_SEQPACKET, 0); WAY("connect-seqpacket", f < 0 ? errno : E(connect(f, (void *)&Q, sizeof Q)));
    f = socket(AF_UNIX, SOCK_DGRAM, 0); WAY("sendto", f < 0 ? errno : E(sendto(f, "x", 1, 0, (void *)&D, sizeof D)));
    e = E(socketpair(AF_UNIX, SOCK_DGRAM, 0, p)); WAY("par-sendto", e ? e : E(sendto(p[0], "x", 1, 0, (void *)&D, sizeof D))); WAY("par-connect", e ? e : connect(p[0], (void *)&D, sizeof D) ? errno : E(send(p[0], "x", 1, 0)));
    // az összekapcsolt pár akkor sem irányítható át, ha a másik vége lezárult, és a bontását is megkísérlik (AF_UNSPEC)
    if (socketpair(AF_UNIX, SOCK_STREAM, 0, p)) return 2;
    WAY("par-stream-connect", E(connect(p[0], (void *)&S, sizeof S))); close(p[1]); { struct sockaddr u = { .sa_family = AF_UNSPEC }; (void)!connect(p[0], &u, sizeof u); } WAY("arva-par-connect", E(connect(p[0], (void *)&S, sizeof S)));
    if (socketpair(AF_UNIX, SOCK_SEQPACKET, 0, p)) return 2;
    WAY("par-seqpacket-connect", E(connect(p[0], (void *)&Q, sizeof Q)));
    e = ring(&r); if (!e) { e = does(&r, IORING_OP_SOCKET, AF_UNIX, 0, 0, SOCK_STREAM); if (e >= 0) e = does(&r, IORING_OP_CONNECT, e, &S, 0, sizeof S); } WAY("uring-connect", e < 0 ? -e : 0);
  }
  sign(dir, "vege"); return 0;
}

// ── IGMP ── a csomagot a rendszermag állítja elő, a program csak be- és kilép
static int group(int f, int op, const char *g) { struct ip_mreqn m = { 0 }; inet_pton(AF_INET, g, &m.imr_multiaddr); inet_pton(AF_INET, "0.0.0.0", &m.imr_address); return setsockopt(f, IPPROTO_IP, op, &m, sizeof m); }
static int multicast(const char *how) {
  int f = socket(AF_INET, SOCK_DGRAM, 0), bad = 0; const char *M = "224.0.0.251", *X = "239.77.0.1"; useconds_t rest = 1300000;      // az ismétlés egy másodpercen belül jön
  if (!strcmp(how, "forras")) { struct ip_mreq_source m = { 0 }; inet_pton(AF_INET, M, &m.imr_multiaddr); inet_pton(AF_INET, "192.0.2.7", &m.imr_sourceaddr); bad |= setsockopt(f, IPPROTO_IP, IP_ADD_SOURCE_MEMBERSHIP, &m, sizeof m); usleep(rest); }
  else for (int i = 0; i < (strcmp(how, "sok") ? 1 : 2); i++) { if (strcmp(how, "mas")) bad |= group(f, IP_ADD_MEMBERSHIP, M); else bad |= group(f, IP_ADD_MEMBERSHIP, X); if (!strcmp(how, "ket")) bad |= group(f, IP_ADD_MEMBERSHIP, X); usleep(rest); bad |= group(f, IP_DROP_MEMBERSHIP, strcmp(how, "mas") ? M : X); usleep(rest); }
  tell("igmp", bad ? errno : 0); return bad ? 2 : 0;
}
int main(int c, char **v) {
  if (c == 2 && !strcmp(v[1], "zart")) return shut();
  if (c == 3 && !strcmp(v[1], "gazda")) return host(v[2]);
  if (c == 3 && !strcmp(v[1], "kliens")) return client(v[2]);
  if (c == 3 && !strcmp(v[1], "igmp")) return multicast(v[2]);
  if (c > 3 && !strcmp(v[1], "kimenet")) { int f = socket(!strcmp(v[2], "inet") ? AF_INET : AF_UNIX, SOCK_DGRAM, 0); if (f < 0 || dup2(f, 1) != 1) return 2; execv(v[3], v + 3); return 2; }
  fprintf(stderr, "zaras-proba zart | gazda <mappa> | kliens <mappa> | igmp <mód> | kimenet <unix|inet> <parancs…>\n"); return 2;
}
