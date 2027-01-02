// A proba.js megfigyelője és gép-utánzója (LD_PRELOAD): feljegyzi, mit hív a böngésző a libc-ből, és IPv6-os gépet mutat neki. A valódi méréshez nem kell, a tesztrepóba nem kerül.
//   HF_HIVASOK=fájl         ide kerül minden internetes connect-, küldő- és névfeloldó hívás: „mit · socket · cél · folyamat". Ez a Chromium naplójától független második forrás.
//   HF_IPV6=van | nincsut   olyan gépet mutat, amelyen van IPv6 (útvonallal, illetve nélküle). Az IPv6-socket mögött egy célba nem irányított helyi socket áll: amit a böngésző ráír, azt elnyeli, és sikert jelent.
//   HF_NEVEK="a b"          a getaddrinfo csak ezeket a neveket oldja fel, a 127.0.0.1 címre; minden más név „nem létezik"
//   HF_KESIK=ms             ennyit vár minden getaddrinfo előtt
// NEM BIZTONSÁGI HATÁR, és valódi forgalmat nem tart vissza (csak az utánzott IPv6-socketre írt adat nem megy sehová): a gépet a hálózati névtér zárja el (nevter.c), ott a tanu0 eszköz minden kimenő csomagot lát. Amit ez a megfigyelő nem lát: a libc megkerülésével végzett rendszerhívás, az io_uring (a névtérben tiltva van),
// a libc saját, belső küldése (stdio, a névfeloldó DNS-csomagja), és az a folyamat, amelybe nem töltődik be. A közvetlen hívást és a libc belső küldését a megfigyelo-proba.c meg is mutatja.
// Nem vezet táblázatot a leírókról (az egy close_range vagy dup2 után hibás lett): minden hívásnál a rendszermagot kérdezi, milyen socket ez. A socket azonosítója a rendszermagé (SO_COOKIE): másolásnál és átadásnál ugyanaz marad, és nem ismétlődik.
#define _GNU_SOURCE
#include <arpa/inet.h>
#include <dlfcn.h>
#include <errno.h>
#include <fcntl.h>
#include <netdb.h>
#include <netinet/in.h>
#include <resolv.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/sendfile.h>
#include <sys/socket.h>
#include <sys/syscall.h>
#include <sys/uio.h>
#include <unistd.h>
#undef res_query
#undef res_search
#undef res_querydomain
#undef res_send
#undef res_nquery
#undef res_nsearch
#undef res_nquerydomain
#undef res_nsend
#define REAL(ret, name, ...) static ret (*real)(__VA_ARGS__); if (!real) real = dlsym(RTLD_NEXT, #name)
#define SIX "127.6.6.6"      // ide van kötve az IPv6-osnak mutatott socket: erről a rendszermag minden másolatát, átadott példányát is felismeri

// ── milyen socket ez ── közvetlen rendszerhívással, hogy a saját kérdéseink ne menjenek át az elfogott függvényeken
static int opt(int f, int o) { int v = -1; socklen_t n = sizeof v; return syscall(SYS_getsockopt, f, SOL_SOCKET, o, &v, &n) ? -1 : v; }
static int inet(const struct sockaddr *a) { return a && (a->sa_family == AF_INET || a->sa_family == AF_INET6); }
static int net(int f) { int e = errno, d = opt(f, SO_DOMAIN); errno = e; return d == AF_INET || d == AF_INET6; }
static int is6(int f) { struct sockaddr_in s; socklen_t n = sizeof s; int e = errno, r = opt(f, SO_DOMAIN) == AF_INET && opt(f, SO_TYPE) == SOCK_DGRAM && !syscall(SYS_getsockname, f, &s, &n) && s.sin_addr.s_addr == inet_addr(SIX); errno = e; return r; }
static int route(void) { const char *m = getenv("HF_IPV6"); return m && !strcmp(m, "van"); }

// ── napló ── amit nem tud feljegyezni, azt nem hagyja szó nélkül: inkább leállítja a folyamatot
static void note(const char *what, int f, const struct sockaddr *a) {
  const char *to = getenv("HF_HIVASOK"); char ip[64] = "", b[500]; struct sockaddr_storage peer; socklen_t pn = sizeof peer; unsigned long long id = 0; socklen_t n = sizeof id; int port = 0, e = errno, l, o; if (!to) return;
  if (f >= 0) { syscall(SYS_getsockopt, f, SOL_SOCKET, SO_COOKIE, &id, &n); if (!inet(a) && !is6(f) && !syscall(SYS_getpeername, f, &peer, &pn)) a = (void *)&peer; }      // cél nélküli küldésnél a csatlakoztatott cím
  if (inet(a) && a->sa_family == AF_INET) { const struct sockaddr_in *s = (const void *)a; inet_ntop(AF_INET, &s->sin_addr, ip, sizeof ip); port = ntohs(s->sin_port); }
  if (inet(a) && a->sa_family == AF_INET6) { const struct sockaddr_in6 *s = (const void *)a; ip[0] = '['; inet_ntop(AF_INET6, &s->sin6_addr, ip + 1, sizeof ip - 2); strcat(ip, "]"); port = ntohs(s->sin6_port); }
  l = ip[0] ? snprintf(b, sizeof b, "%s %llx %s:%d %d\n", what, id, ip, port, getpid()) : snprintf(b, sizeof b, "%s %llx - %d\n", what, id, getpid()); if (l >= (int)sizeof b) { l = sizeof b; b[l - 1] = '\n'; }
  o = syscall(SYS_openat, AT_FDCWD, to, O_WRONLY | O_CREAT | O_APPEND | O_CLOEXEC, 0600); if (o < 0 || syscall(SYS_write, o, b, l) != l) { static const char m[] = "utanzat: a megfigyelő naplója nem írható, a folyamat leáll\n"; syscall(SYS_write, 2, m, sizeof m - 1); abort(); }
  syscall(SYS_close, o); errno = e;
}
static void sent(int f, const struct sockaddr *a) { int e = errno; note(opt(f, SO_TYPE) == SOCK_STREAM ? "send-tcp" : "send", f, a); errno = e; }
static ssize_t total(const struct iovec *v, size_t c) { ssize_t n = 0; for (size_t i = 0; i < c; i++) n += v[i].iov_len; return n; }

// ── socketek ──
int socket(int d, int t, int p) {
  REAL(int, socket, int, int, int); struct sockaddr_in s = { .sin_family = AF_INET }; if (d != AF_INET6) return real(d, t, p);
  if (!getenv("HF_IPV6") || (t & 15) != SOCK_DGRAM) { errno = EAFNOSUPPORT; return -1; }
  int f = real(AF_INET, t, 0); s.sin_addr.s_addr = inet_addr(SIX); if (f >= 0 && syscall(SYS_bind, f, &s, sizeof s)) { int e = errno; syscall(SYS_close, f); errno = e; return -1; }
  return f;
}
int connect(int f, const struct sockaddr *a, socklen_t l) {
  REAL(int, connect, int, const struct sockaddr *, socklen_t); if (!inet(a)) return real(f, a, l);
  note(opt(f, SO_TYPE) == SOCK_STREAM ? "connect-tcp" : "connect-udp", f, a); if (!is6(f)) return real(f, a, l); if (route()) return 0; errno = ENETUNREACH; return -1;
}
int setsockopt(int f, int v, int o, const void *b, socklen_t l) { REAL(int, setsockopt, int, int, int, const void *, socklen_t); return v == IPPROTO_IPV6 && is6(f) ? 0 : real(f, v, o, b, l); }
int getsockopt(int f, int v, int o, void *b, socklen_t *l) { REAL(int, getsockopt, int, int, int, void *, socklen_t *); int one = 1; if (v != IPPROTO_IPV6 || !is6(f)) return real(f, v, o, b, l); if (*l >= sizeof one) { memcpy(b, &one, sizeof one); *l = sizeof one; } return 0; }
int getsockname(int f, struct sockaddr *a, socklen_t *l) {
  REAL(int, getsockname, int, struct sockaddr *, socklen_t *); struct sockaddr_in6 s; if (!is6(f) || *l < sizeof s) return real(f, a, l);
  memset(&s, 0, sizeof s); s.sin6_family = AF_INET6; s.sin6_port = htons(40000); inet_pton(AF_INET6, "2600:1234::7", &s.sin6_addr); memcpy(a, &s, sizeof s); *l = sizeof s; return 0;
}

// ── küldés ── minden út, amelyen a libc egy socketre adatot ír
ssize_t sendto(int f, const void *b, size_t n, int g, const struct sockaddr *a, socklen_t l) { REAL(ssize_t, sendto, int, const void *, size_t, int, const struct sockaddr *, socklen_t); if (!net(f)) return real(f, b, n, g, a, l); sent(f, a); return is6(f) ? (ssize_t)n : real(f, b, n, g, a, l); }
ssize_t send(int f, const void *b, size_t n, int g) { REAL(ssize_t, send, int, const void *, size_t, int); if (!net(f)) return real(f, b, n, g); sent(f, 0); return is6(f) ? (ssize_t)n : real(f, b, n, g); }
ssize_t write(int f, const void *b, size_t n) { REAL(ssize_t, write, int, const void *, size_t); if (!net(f)) return real(f, b, n); sent(f, 0); return is6(f) ? (ssize_t)n : real(f, b, n); }
ssize_t writev(int f, const struct iovec *v, int c) { REAL(ssize_t, writev, int, const struct iovec *, int); if (!net(f)) return real(f, v, c); sent(f, 0); return is6(f) ? total(v, c) : real(f, v, c); }
ssize_t pwritev2(int f, const struct iovec *v, int c, off_t o, int g) { REAL(ssize_t, pwritev2, int, const struct iovec *, int, off_t, int); if (!net(f)) return real(f, v, c, o, g); sent(f, 0); return is6(f) ? total(v, c) : real(f, v, c, o, g); }
ssize_t pwritev64v2(int f, const struct iovec *v, int c, off64_t o, int g) { REAL(ssize_t, pwritev64v2, int, const struct iovec *, int, off64_t, int); if (!net(f)) return real(f, v, c, o, g); sent(f, 0); return is6(f) ? total(v, c) : real(f, v, c, o, g); }
ssize_t sendmsg(int f, const struct msghdr *m, int g) { REAL(ssize_t, sendmsg, int, const struct msghdr *, int); if (!net(f)) return real(f, m, g); sent(f, m->msg_name); return is6(f) ? total(m->msg_iov, m->msg_iovlen) : real(f, m, g); }
int sendmmsg(int f, struct mmsghdr *v, unsigned c, int g) {      // minden üzenet külön sor, a saját címzettjével
  REAL(int, sendmmsg, int, struct mmsghdr *, unsigned, int); int six = is6(f); if (!net(f)) return real(f, v, c, g);
  for (unsigned i = 0; i < c; i++) { sent(f, v[i].msg_hdr.msg_name); if (six) v[i].msg_len = total(v[i].msg_hdr.msg_iov, v[i].msg_hdr.msg_iovlen); } return six ? (int)c : real(f, v, c, g);
}
static ssize_t drain(int in, off64_t *o, size_t n) { char b[4096]; size_t d = 0; while (d < n) { size_t k = n - d < sizeof b ? n - d : sizeof b; ssize_t r = o ? pread64(in, b, k, *o) : read(in, b, k); if (r < 0 && !d) return -1; if (r <= 0) break; d += r; if (o) *o += r; } return d; }
ssize_t sendfile(int f, int in, off_t *o, size_t n) { REAL(ssize_t, sendfile, int, int, off_t *, size_t); if (!net(f)) return real(f, in, o, n); sent(f, 0); return is6(f) ? drain(in, (off64_t *)o, n) : real(f, in, o, n); }
ssize_t sendfile64(int f, int in, off64_t *o, size_t n) { REAL(ssize_t, sendfile64, int, int, off64_t *, size_t); if (!net(f)) return real(f, in, o, n); sent(f, 0); return is6(f) ? drain(in, o, n) : real(f, in, o, n); }
ssize_t splice(int in, off64_t *oi, int f, off64_t *o, size_t n, unsigned g) { REAL(ssize_t, splice, int, off64_t *, int, off64_t *, size_t, unsigned); if (!net(f)) return real(in, oi, f, o, n, g); sent(f, 0); return is6(f) ? drain(in, oi, n) : real(in, oi, f, o, n, g); }

// a libc ugyanezeket __ előtaggal is kiadja
ssize_t __send(int, const void *, size_t, int) __attribute__((alias("send"))); ssize_t __write(int, const void *, size_t) __attribute__((alias("write"))); int __connect(int, const struct sockaddr *, socklen_t) __attribute__((alias("connect")));

// ── névfeloldás ── a getaddrinfo utánzott; a többit feljegyzi és továbbengedi, a kérdésük a névtérben a tanúnál köt ki
static void name(const char *h) { char b[400], *p; snprintf(b, sizeof b, "név:%s", h && *h ? h : "?"); for (p = b; *p; p++) if (*p == ' ' || *p == '\n') *p = '_'; note(b, -1, 0); }
static void addr(const void *a, int f) { char b[64] = "?"; inet_ntop(f, a, b, sizeof b); name(b); }
int getaddrinfo(const char *h, const char *s, const struct addrinfo *q, struct addrinfo **r) {
  REAL(int, getaddrinfo, const char *, const char *, const struct addrinfo *, struct addrinfo **); const char *l = getenv("HF_NEVEK"); char list[512], one[300]; name(h); if (getenv("HF_KESIK")) usleep(1000 * atoi(getenv("HF_KESIK")));
  snprintf(list, sizeof list, " %s ", l ? l : ""); snprintf(one, sizeof one, " %s ", h ? h : ""); return h && strstr(list, one) ? real("127.0.0.1", s, q, r) : EAI_NONAME;
}
int getaddrinfo_a(int m, struct gaicb **v, int c, struct sigevent *e) { REAL(int, getaddrinfo_a, int, struct gaicb **, int, struct sigevent *); for (int i = 0; i < c; i++) if (v[i]) name(v[i]->ar_name); return real(m, v, c, e); }
int getnameinfo(const struct sockaddr *a, socklen_t l, char *h, socklen_t hl, char *s, socklen_t sl, int g) { REAL(int, getnameinfo, const struct sockaddr *, socklen_t, char *, socklen_t, char *, socklen_t, int); if (h && hl && !(g & NI_NUMERICHOST)) addr(a->sa_family == AF_INET6 ? (const void *)&((const struct sockaddr_in6 *)a)->sin6_addr : &((const struct sockaddr_in *)a)->sin_addr, a->sa_family); return real(a, l, h, hl, s, sl, g); }
struct hostent *gethostbyname(const char *h) { REAL(struct hostent *, gethostbyname, const char *); name(h); return real(h); }
struct hostent *gethostbyname2(const char *h, int f) { REAL(struct hostent *, gethostbyname2, const char *, int); name(h); return real(h, f); }
struct hostent *gethostbyaddr(const void *a, socklen_t l, int f) { REAL(struct hostent *, gethostbyaddr, const void *, socklen_t, int); addr(a, f); return real(a, l, f); }
int gethostbyname_r(const char *h, struct hostent *e, char *b, size_t n, struct hostent **r, int *x) { REAL(int, gethostbyname_r, const char *, struct hostent *, char *, size_t, struct hostent **, int *); name(h); return real(h, e, b, n, r, x); }
int gethostbyname2_r(const char *h, int f, struct hostent *e, char *b, size_t n, struct hostent **r, int *x) { REAL(int, gethostbyname2_r, const char *, int, struct hostent *, char *, size_t, struct hostent **, int *); name(h); return real(h, f, e, b, n, r, x); }
int gethostbyaddr_r(const void *a, socklen_t l, int f, struct hostent *e, char *b, size_t n, struct hostent **r, int *x) { REAL(int, gethostbyaddr_r, const void *, socklen_t, int, struct hostent *, char *, size_t, struct hostent **, int *); addr(a, f); return real(a, l, f, e, b, n, r, x); }
// a resolv könyvtár kérdései; a régi programok ugyanezeket __ előtaggal érik el
static void asked(const unsigned char *m, int l) { char h[300] = "?"; if (l > 12) dn_expand(m, m + l, m + 12, h, sizeof h); name(h); }
#define BOTH(fn, decl, types, args, log) int fn decl { REAL(int, fn, types); log; return real args; } int __##fn decl { REAL(int, fn, types); log; return real args; }
#define P(...) __VA_ARGS__
BOTH(res_query, (const char *h, int c, int t, unsigned char *a, int n), P(const char *, int, int, unsigned char *, int), (h, c, t, a, n), name(h))
BOTH(res_search, (const char *h, int c, int t, unsigned char *a, int n), P(const char *, int, int, unsigned char *, int), (h, c, t, a, n), name(h))
BOTH(res_querydomain, (const char *h, const char *d, int c, int t, unsigned char *a, int n), P(const char *, const char *, int, int, unsigned char *, int), (h, d, c, t, a, n), name(h))
BOTH(res_send, (const unsigned char *m, int l, unsigned char *a, int n), P(const unsigned char *, int, unsigned char *, int), (m, l, a, n), asked(m, l))
BOTH(res_nquery, (res_state s, const char *h, int c, int t, unsigned char *a, int n), P(res_state, const char *, int, int, unsigned char *, int), (s, h, c, t, a, n), name(h))
BOTH(res_nsearch, (res_state s, const char *h, int c, int t, unsigned char *a, int n), P(res_state, const char *, int, int, unsigned char *, int), (s, h, c, t, a, n), name(h))
BOTH(res_nquerydomain, (res_state s, const char *h, const char *d, int c, int t, unsigned char *a, int n), P(res_state, const char *, const char *, int, int, unsigned char *, int), (s, h, d, c, t, a, n), name(h))
BOTH(res_nsend, (res_state s, const unsigned char *m, int l, unsigned char *a, int n), P(res_state, const unsigned char *, int, unsigned char *, int), (s, m, l, a, n), asked(m, l))
