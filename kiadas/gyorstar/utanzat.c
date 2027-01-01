// A proba.js segédkönyvtára (LD_PRELOAD): a böngészőt úgy próbálja, hogy közben semmi nem hagyja el a gépet. A valódi méréshez nem kell, a tesztrepóba nem kerül.
//   HF_IPV6=van | nincsut   olyan gépet mutat, amelyen van IPv6 (útvonallal, illetve nélküle). Az IPv6-socket mögött egy célba nem irányított helyi socket áll: amit a böngésző ráír, azt elnyeli, és sikert jelent.
//   HF_NEVEK="a b"          csak ezeket a neveket oldja fel, a 127.0.0.1 címre; minden más név „nem létezik". Névkiszolgálót nem kérdez.
//   HF_KESIK=ms             ennyit vár minden névfeloldás előtt
//   HF_HIVASOK=fájl         ide írja a böngésző minden internetes connect- és küldőhívását és minden névfeloldását. Ez a Chromium naplójától független második forrás.
// IPv4-en csak a 127.0.0.0/8 érhető el, minden más cél „nincs útvonal". Amit nem lát: a libc megkerülésével, közvetlen rendszerhívással végzett küldés.
#define _GNU_SOURCE
#include <arpa/inet.h>
#include <dlfcn.h>
#include <errno.h>
#include <fcntl.h>
#include <netdb.h>
#include <netinet/in.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/socket.h>
#include <sys/uio.h>
#include <unistd.h>
#define REAL(ret, name, ...) static ret (*real)(__VA_ARGS__); if (!real) real = dlsym(RTLD_NEXT, #name)
#define MAX 65536
enum { SIX = 1, BOUND = 2 }; static char mark[MAX];      // az IPv6-osnak mutatott, illetve a célhoz kötött IPv4-es UDP-socketek
static int has(int f, int m) { return f >= 0 && f < MAX && (mark[f] & m); }
static int is6(int f) { return has(f, SIX); }
static int inet(const struct sockaddr *a) { return a && (a->sa_family == AF_INET || a->sa_family == AF_INET6); }
static int away(const struct sockaddr *a) { return inet(a) && (a->sa_family == AF_INET6 || (ntohl(((const struct sockaddr_in *)a)->sin_addr.s_addr) >> 24) != 127); }
static int refuse(void) { errno = ENETUNREACH; return -1; }
static void note(const char *what, int f, const struct sockaddr *a) {      // egy sor: mit · folyamat:leíró · cél
  const char *to = getenv("HF_HIVASOK"); char ip[64] = "", b[400]; int port = 0, e = errno; if (!to) return;
  if (inet(a) && a->sa_family == AF_INET) { const struct sockaddr_in *s = (const void *)a; inet_ntop(AF_INET, &s->sin_addr, ip, sizeof ip); port = ntohs(s->sin_port); }
  if (inet(a) && a->sa_family == AF_INET6) { const struct sockaddr_in6 *s = (const void *)a; ip[0] = '['; inet_ntop(AF_INET6, &s->sin6_addr, ip + 1, sizeof ip - 2); strcat(ip, "]"); port = ntohs(s->sin6_port); }
  int n = ip[0] ? snprintf(b, sizeof b, "%s %d:%d %s:%d\n", what, getpid(), f, ip, port) : snprintf(b, sizeof b, "%s %d:%d -\n", what, getpid(), f), o = open(to, O_WRONLY | O_CREAT | O_APPEND, 0600);
  if (o >= 0) { if (write(o, b, n)) {} close(o); } errno = e;
}
int socket(int d, int t, int p) {
  REAL(int, socket, int, int, int); int v6 = d == AF_INET6; if (v6 && (!getenv("HF_IPV6") || (t & 15) != SOCK_DGRAM)) { errno = EAFNOSUPPORT; return -1; }
  int f = real(v6 ? AF_INET : d, t, p); if (f >= 0 && f < MAX) mark[f] = v6 ? SIX : 0;
  return f;
}
int close(int f) { REAL(int, close, int); if (f >= 0 && f < MAX) mark[f] = 0; return real(f); }
int connect(int f, const struct sockaddr *a, socklen_t l) {
  REAL(int, connect, int, const struct sockaddr *, socklen_t); int t = 0; socklen_t n = sizeof t; if (inet(a)) { getsockopt(f, SOL_SOCKET, SO_TYPE, &t, &n); note(t == SOCK_STREAM ? "connect-tcp" : "connect-udp", f, a); if (t == SOCK_DGRAM && f < MAX) mark[f] |= BOUND; }
  if (is6(f) && inet(a)) { const char *m = getenv("HF_IPV6"); return m && !strcmp(m, "van") ? 0 : refuse(); } return away(a) ? refuse() : real(f, a, l);
}
int setsockopt(int f, int v, int o, const void *b, socklen_t l) { REAL(int, setsockopt, int, int, int, const void *, socklen_t); return is6(f) && v == IPPROTO_IPV6 ? 0 : real(f, v, o, b, l); }
int getsockopt(int f, int v, int o, void *b, socklen_t *l) { REAL(int, getsockopt, int, int, int, void *, socklen_t *); int one = 1; if (!is6(f) || v != IPPROTO_IPV6) return real(f, v, o, b, l); if (*l >= sizeof one) { memcpy(b, &one, sizeof one); *l = sizeof one; } return 0; }
int getsockname(int f, struct sockaddr *a, socklen_t *l) {
  REAL(int, getsockname, int, struct sockaddr *, socklen_t *); struct sockaddr_in6 s; if (!is6(f) || *l < sizeof s) return real(f, a, l);
  memset(&s, 0, sizeof s); s.sin6_family = AF_INET6; s.sin6_port = htons(40000); inet_pton(AF_INET6, "2600:1234::7", &s.sin6_addr); memcpy(a, &s, sizeof s); *l = sizeof s; return 0;
}
ssize_t sendto(int f, const void *b, size_t n, int g, const struct sockaddr *a, socklen_t l) { REAL(ssize_t, sendto, int, const void *, size_t, int, const struct sockaddr *, socklen_t); if (has(f, SIX | BOUND) || inet(a)) note("send", f, a); return is6(f) ? (ssize_t)n : away(a) ? refuse() : real(f, b, n, g, a, l); }
ssize_t send(int f, const void *b, size_t n, int g) { REAL(ssize_t, send, int, const void *, size_t, int); if (has(f, SIX | BOUND)) note("send", f, 0); return is6(f) ? (ssize_t)n : real(f, b, n, g); }
ssize_t write(int f, const void *b, size_t n) { REAL(ssize_t, write, int, const void *, size_t); if (has(f, SIX | BOUND)) note("send", f, 0); return is6(f) ? (ssize_t)n : real(f, b, n); }
ssize_t sendmsg(int f, const struct msghdr *m, int g) {
  REAL(ssize_t, sendmsg, int, const struct msghdr *, int); const struct sockaddr *a = m->msg_name; size_t n = 0, i; if (has(f, SIX | BOUND) || inet(a)) note("send", f, a); if (!is6(f)) return away(a) ? refuse() : real(f, m, g);
  for (i = 0; i < m->msg_iovlen; i++) n += m->msg_iov[i].iov_len;
  return n;
}
int sendmmsg(int f, struct mmsghdr *v, unsigned c, int g) { REAL(int, sendmmsg, int, struct mmsghdr *, unsigned, int); const struct sockaddr *a = c ? v[0].msg_hdr.msg_name : 0; if (has(f, SIX | BOUND) || inet(a)) note("send", f, a); return is6(f) ? (int)c : away(a) ? refuse() : real(f, v, c, g); }
int getaddrinfo(const char *h, const char *s, const struct addrinfo *q, struct addrinfo **r) {
  REAL(int, getaddrinfo, const char *, const char *, const struct addrinfo *, struct addrinfo **); const char *l = getenv("HF_NEVEK"); char list[512], name[300], b[320]; snprintf(b, sizeof b, "név:%s", h ? h : "?"); note(b, -1, 0); if (getenv("HF_KESIK")) usleep(1000 * atoi(getenv("HF_KESIK")));
  snprintf(list, sizeof list, " %s ", l ? l : ""); snprintf(name, sizeof name, " %s ", h ? h : ""); return h && strstr(list, name) ? real("127.0.0.1", s, q, r) : EAI_NONAME;
}
