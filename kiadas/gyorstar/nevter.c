// Zárt hálózati névtér a próbához: nevter <napló> <parancs> [érv…]
// A parancs új hálózati, csatolási, folyamat- és IPC-névtérben fut. Ott csak a lo és a tanu0 eszköz van. A tanu0 TUN-eszköz: minden csomagot, amit a rendszermag a gépen kívülre küldene, ez a program kap meg,
// feljegyzi a naplóba, és eldobja; továbbküldő kód nincs benne. Ami nem sikerül, az hiba (97-es kilépés), és a parancs el sem indul. Enyhébb mód, kapcsoló nincs.
// Azt, hogy a zárás valóban sikerült, a bent futó próba külön ellenőrzi (nevter.js, prove()): ennek a programnak a szavát nem hiszi el.
#define _GNU_SOURCE
#include <arpa/inet.h>
#include <errno.h>
#include <fcntl.h>
#include <limits.h>
#include <linux/audit.h>
#include <linux/filter.h>
#include <linux/if_tun.h>
#include <linux/seccomp.h>
#include <net/if.h>
#include <net/route.h>
#include <poll.h>
#include <sched.h>
#include <signal.h>
#include <stddef.h>
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <sys/ioctl.h>
#include <sys/mount.h>
#include <sys/prctl.h>
#include <sys/signalfd.h>
#include <sys/socket.h>
#include <sys/stat.h>
#include <sys/syscall.h>
#include <sys/time.h>
#include <sys/wait.h>
#include <unistd.h>
#define MUST(x) do { if ((long)(x) < 0) die(#x); } while (0)
static void die(const char *what) { fprintf(stderr, "nevter: a zárt környezet nem állítható elő: %s: %s\n", what, strerror(errno)); _exit(97); }
static void put(const char *file, const char *text) { int f = open(file, O_WRONLY | O_CREAT | O_TRUNC | O_CLOEXEC, 0644); MUST(f); MUST(write(f, text, strlen(text)) == (ssize_t)strlen(text) ? 0 : -1); close(f); }

// ── fájlrendszer ── a hálózati névtér önmagában kevés: a gazdagép névfeloldója és más szolgáltatása egy fájlként látszó Unix-socketen át is elérhető volna
static char *hostsocks[4096]; static int nsocks;
static void sockets(void) {      // a gazdagép mostani, útvonallal rendelkező Unix-socketjei; még a névtér létrejötte előtt kell beolvasni
  FILE *f = fopen("/proc/net/unix", "re"); char l[PATH_MAX + 200]; if (!f) die("/proc/net/unix");
  while (fgets(l, sizeof l, f)) { char *p = strchr(l, '/'); if (!p || (p > l && p[-1] != ' ')) continue; p[strcspn(p, "\n")] = 0; if (nsocks == 4096) { errno = E2BIG; die("túl sok Unix-socket"); } if (!(hostsocks[nsocks++] = strdup(p))) die("strdup"); }
  fclose(f);
}
static void replace(const char *path, const char *name, const char *text) {      // egy beállítófájl helyére a sajátunk; a /run alá mutató hivatkozásnál a célt a saját, üres /run-ban hozzuk létre
  char own[64], real[PATH_MAX], *p; snprintf(own, sizeof own, "/run/hf-nevter/%s", name); put(own, text);
  ssize_t n = readlink(path, real, sizeof real - 1); if (n > 0) { real[n] = 0; char full[PATH_MAX * 2]; snprintf(full, sizeof full, "%s%s", real[0] == '/' ? "" : "/etc/", real); for (p = strchr(full + 1, '/'); p; p = strchr(p + 1, '/')) { *p = 0; mkdir(full, 0755); *p = '/'; } close(open(full, O_WRONLY | O_CREAT | O_CLOEXEC, 0644)); }
  MUST(mount(own, path, 0, MS_BIND, 0));
}
// csatolni csak a saját csatolási névtérben szabad: ha az bármiért hiányzik, a lépés a gazdagépet változtatná meg, ezért inkább leáll
#define MOUNTS "/proc/self/ns/mnt"
static struct stat host;      // a gazdagép csatolási névtere; a main() jegyzi fel, mielőtt az új létrejön
static void mine(void) { struct stat s; MUST(stat(MOUNTS, &s)); if (s.st_ino == host.st_ino) { errno = EPERM; die("a csatolás a gazdagépet érintené"); } }
static void files(void) {
  struct stat s; char v[PATH_MAX]; mine(); MUST(mount("none", "/", 0, MS_REC | MS_PRIVATE, 0));
  MUST(mount("proc", "/proc", "proc", MS_NOSUID | MS_NODEV | MS_NOEXEC, 0)); MUST(mount("sysfs", "/sys", "sysfs", MS_NOSUID | MS_NODEV | MS_NOEXEC | MS_RDONLY, 0));
  MUST(mount("hf-nevter", "/run", "tmpfs", MS_NOSUID | MS_NODEV, "mode=755")); if (realpath("/var/run", v) && strcmp(v, "/run")) MUST(mount("hf-nevter", "/var/run", "tmpfs", MS_NOSUID | MS_NODEV, "mode=755"));
  MUST(mkdir("/run/hf-nevter", 0755));
  replace("/etc/resolv.conf", "resolv.conf", "nameserver 192.0.2.53\noptions timeout:1 attempts:1\n");      // fenntartott cím (RFC 5737): a kérdés a tanúnál köt ki, választ nem kap
  replace("/etc/nsswitch.conf", "nsswitch.conf", "passwd: files\ngroup: files\nhosts: files dns\n"); replace("/etc/hosts", "hosts", "127.0.0.1 localhost tesztoldal.example\n");
  for (int i = 0; i < nsocks; i++) if (!lstat(hostsocks[i], &s) && S_ISSOCK(s.st_mode)) MUST(mount("/dev/null", hostsocks[i], 0, MS_BIND, 0));
}

// ── hálózat ──
static int cfg(int s, unsigned long op, const char *dev, short flags, const char *ip) {
  struct ifreq r; memset(&r, 0, sizeof r); snprintf(r.ifr_name, sizeof r.ifr_name, "%s", dev); if (ip) { struct sockaddr_in *a = (void *)&r.ifr_addr; a->sin_family = AF_INET; inet_pton(AF_INET, ip, &a->sin_addr); } else r.ifr_flags = flags;
  return ioctl(s, op, &r);
}
static int network(void) {      // → a tanú leírója
  int s, t; struct rtentry d; struct ifreq r;
  if (!access("/proc/sys/net/ipv6/conf/all/disable_ipv6", F_OK)) { put("/proc/sys/net/ipv6/conf/all/disable_ipv6", "1"); put("/proc/sys/net/ipv6/conf/default/disable_ipv6", "1"); }      // így a próba minden gépen ugyanazt méri; a valódi IPv6 nincs vizsgálva
  MUST(s = socket(AF_INET, SOCK_DGRAM | SOCK_CLOEXEC, 0)); MUST(cfg(s, SIOCSIFFLAGS, "lo", IFF_UP | IFF_RUNNING, 0));
  MUST(t = open("/dev/net/tun", O_RDWR | O_CLOEXEC | O_NONBLOCK)); memset(&r, 0, sizeof r); strcpy(r.ifr_name, "tanu0"); r.ifr_flags = IFF_TUN | IFF_NO_PI; MUST(ioctl(t, TUNSETIFF, &r));
  memset(&r, 0, sizeof r); strcpy(r.ifr_name, "tanu0"); r.ifr_qlen = 20000; if (ioctl(s, SIOCSIFTXQLEN, &r)) { }      // csak nagyobb várakozási sor, rendszergazdai jog kell hozzá; ha csomag vész el, azt a próba a rendszermag számlálójából látja (nevter.js, balance)
  MUST(cfg(s, SIOCSIFADDR, "tanu0", 0, "10.77.0.2")); MUST(cfg(s, SIOCSIFNETMASK, "tanu0", 0, "255.255.255.0")); MUST(cfg(s, SIOCSIFFLAGS, "tanu0", IFF_UP | IFF_RUNNING, 0));
  memset(&d, 0, sizeof d); d.rt_dst.sa_family = d.rt_genmask.sa_family = d.rt_gateway.sa_family = AF_INET; inet_pton(AF_INET, "10.77.0.1", &((struct sockaddr_in *)&d.rt_gateway)->sin_addr); d.rt_flags = RTF_UP | RTF_GATEWAY; MUST(ioctl(s, SIOCADDRT, &d));
  close(s); return t;
}
// a hálózat beállításai (/proc/sys/net) bentről is írhatók volnának, mert a névtér gazdája a bent futó felhasználó: innentől csak olvashatók
static void lock(void) { mine(); MUST(mount("/proc/sys", "/proc/sys", 0, MS_BIND, 0)); MUST(mount(0, "/proc/sys", 0, MS_REMOUNT | MS_BIND | MS_RDONLY | MS_NOSUID | MS_NODEV | MS_NOEXEC, 0)); }

// ── tanú ── egy sor: idő (ms) · protokoll · cél · bájt · DNS-nél a kérdezett név, IGMP-nél a teljes csomag, IP-fejléccel (az igmp.js bontja ki)
static long now(void) { struct timeval t; gettimeofday(&t, 0); return t.tv_sec * 1000L + t.tv_usec / 1000; }
static void witness(int t, int log) {
  static unsigned char p[65536]; static char l[sizeof p * 2 + 600]; ssize_t n;
  while ((n = read(t, p, sizeof p)) > 0) {
    char ip[40], what[300] = ""; int h = (p[0] & 15) * 4, k = p[9], port = 0, m;
    if (p[0] >> 4 != 4 || n < h + 8) { m = snprintf(l, sizeof l, "%ld IPv%d - %zd\n", now(), p[0] >> 4, n); if (write(log, l, m) != m) die("napló"); continue; }
    inet_ntop(AF_INET, p + 16, ip, sizeof ip); if (k == 6 || k == 17) port = p[h + 2] << 8 | p[h + 3];
    if (k == 17 && (port == 53 || port == 5353)) { int i = h + 8 + 12, o = snprintf(what, sizeof what, " név="); while (i < n && p[i] && i + p[i] < n && o + p[i] < 290) { for (int j = 1; j <= p[i]; j++) what[o++] = p[i + j] > ' ' && p[i + j] < 127 ? p[i + j] : '?'; what[o++] = '.'; i += p[i] + 1; } if (what[o - 1] == '.') o--; what[o] = 0; }
    m = snprintf(l, sizeof l, "%ld %s %s:%d %zd%s\n", now(), k == 6 ? "TCP" : k == 17 ? "UDP" : k == 2 ? "IGMP" : k == 1 ? "ICMP" : "egyéb", ip, port, n, what);
    if (k == 2) { m--; m += sprintf(l + m, " nyers="); for (int i = 0; i < n; i++) m += sprintf(l + m, "%02x", p[i]); l[m++] = '\n'; }
    if (write(log, l, m) != m) die("napló");
  }
}

// ── a parancs ── a rendszergazdai jogok nélkül: így a névteret nem hagyhatja el, és a hálózatát nem állíthatja át
#define KEEP (1ULL << 0 | 1ULL << 1 | 1ULL << 3 | 1ULL << 4 | 1ULL << 5 | 1ULL << 6 | 1ULL << 7)      // CHOWN, DAC_OVERRIDE, FOWNER, FSETID, KILL, SETGID, SETUID
// A hálózati névtér az IP-t zárja el; a többit a rendszermag szűrője (seccomp), tiltott hívásnál EACCES a válasz:
// - socket: csak IPv4, IPv6 és netlink. Unix-socket nem nyitható, ezért a bent futó program a gazdagép egyetlen Unix-socketjéhez sem kapcsolódhat, akkor sem, ha az csak az indulás után jött létre. Más család (például a virtuális gép
//   és a gazdája közti vsock) szintén nem nyitható, mert az nem feltétlenül tartozik a hálózati névtérhez.
// - socketpair: csak Unix, és csak SOCK_STREAM vagy SOCK_SEQPACKET (a böngésző folyamatai ezen beszélnek egymással). Az ilyen pár születésétől összekapcsolt, máshová már nem irányítható; a SOCK_DGRAM igen, ezért az tiltott.
// - io_uring: mindhárom hívása tiltott, mert a gyűrűn át nyitott socketet és kapcsolódást ez a szűrő nem látná.
#ifdef __x86_64__
#define ARCH AUDIT_ARCH_X86_64
#elif defined(__aarch64__)
#define ARCH AUDIT_ARCH_AARCH64
#else
#error "erre a gépfajtára nincs szűrő"
#endif
#define LOAD(x) BPF_STMT(BPF_LD | BPF_W | BPF_ABS, offsetof(struct seccomp_data, x))
#define RET(x) BPF_STMT(BPF_RET | BPF_K, x)
#define NEED(k) BPF_JUMP(BPF_JMP | BPF_JEQ | BPF_K, k, 1, 0), DENY      // ha nem ennyi: tiltás
#define PASS(k) BPF_JUMP(BPF_JMP | BPF_JEQ | BPF_K, k, 0, 1), RET(SECCOMP_RET_ALLOW)
#define BAN(nr) BPF_JUMP(BPF_JMP | BPF_JEQ | BPF_K, nr, 0, 1), DENY
#define DENY RET(SECCOMP_RET_ERRNO | EACCES)
static void narrow(void) {
  struct sock_filter f[] = {
    LOAD(arch), BPF_JUMP(BPF_JMP | BPF_JEQ | BPF_K, ARCH, 1, 0), RET(SECCOMP_RET_KILL_PROCESS),      // más hívásrend (32 bites program, int 0x80): más számozás, megkerülné a szűrőt
    LOAD(nr), BPF_JUMP(BPF_JMP | BPF_JGE | BPF_K, 0x40000000, 0, 1), RET(SECCOMP_RET_ERRNO | ENOSYS),      // az x32 hívásrend is
    BAN(SYS_io_uring_setup), BAN(SYS_io_uring_enter), BAN(SYS_io_uring_register),
    BPF_JUMP(BPF_JMP | BPF_JEQ | BPF_K, SYS_socket, 0, 8), LOAD(args[0]), PASS(AF_INET), PASS(AF_INET6), PASS(AF_NETLINK), DENY,
    BPF_JUMP(BPF_JMP | BPF_JEQ | BPF_K, SYS_socketpair, 1, 0), RET(SECCOMP_RET_ALLOW),      // minden más hívás
    LOAD(args[0]), NEED(AF_UNIX), LOAD(args[1]), BPF_STMT(BPF_ALU | BPF_AND | BPF_K, 15), PASS(SOCK_STREAM), PASS(SOCK_SEQPACKET), DENY      // 15: a fajta, a SOCK_CLOEXEC és a SOCK_NONBLOCK nélkül
  };
  struct sock_fprog p = { sizeof f / sizeof *f, f }; MUST(prctl(PR_SET_SECCOMP, SECCOMP_MODE_FILTER, &p, 0, 0));
}
static void start(char **v, sigset_t *none) {
  static const char *gone[] = { "http_proxy", "https_proxy", "all_proxy", "ftp_proxy", "no_proxy", "HTTP_PROXY", "HTTPS_PROXY", "ALL_PROXY", "FTP_PROXY", "NO_PROXY", "DBUS_SESSION_BUS_ADDRESS", "DBUS_SYSTEM_BUS_ADDRESS", "SSH_AUTH_SOCK", "DOCKER_HOST", 0 };
  for (int i = 0; gone[i]; i++) unsetenv(gone[i]);
  for (int i = 0; i < 64; i++) if (!(KEEP >> i & 1) && prctl(PR_CAPBSET_READ, i, 0, 0, 0) >= 0) MUST(prctl(PR_CAPBSET_DROP, i, 0, 0, 0));
  MUST(prctl(PR_SET_NO_NEW_PRIVS, 1, 0, 0, 0)); narrow(); MUST(sigprocmask(SIG_SETMASK, none, 0)); execvp(v[0], v); die(v[0]);
}
static int inside(const char *logfile, char **v) {      // ez a névtér első folyamata: amikor kilép, a rendszermag minden bent maradt folyamatot leállít
  MUST(prctl(PR_SET_PDEATHSIG, SIGKILL, 0, 0, 0)); int log = open(logfile, O_WRONLY | O_CREAT | O_TRUNC | O_APPEND | O_CLOEXEC, 0644); MUST(log); files(); int t = network(); lock();
  sigset_t chld, none; sigemptyset(&none); sigemptyset(&chld); sigaddset(&chld, SIGCHLD); MUST(sigprocmask(SIG_BLOCK, &chld, 0)); int sig = signalfd(-1, &chld, SFD_CLOEXEC | SFD_NONBLOCK); MUST(sig);
  pid_t cmd = fork(); MUST(cmd); if (!cmd) start(v, &none);
  struct pollfd q[2] = { { t, POLLIN, 0 }, { sig, POLLIN, 0 } }; int code = -1;
  while (code < 0) {
    if (poll(q, 2, -1) < 0 && errno != EINTR) die("poll");
    if (q[0].revents) witness(t, log);
    if (q[1].revents) { struct signalfd_siginfo i; int s; pid_t p; while (read(sig, &i, sizeof i) > 0) { } while ((p = waitpid(-1, &s, WNOHANG)) > 0) if (p == cmd) code = WIFEXITED(s) ? WEXITSTATUS(s) : 97; }
  }
  witness(t, log); return code;
}
// a kimenet lehet Unix-socketpár (a node így adja), de csak olyan, amely máshová már nem irányítható
static int paired(int f, int family) { int t = 0; socklen_t n = sizeof t, m = sizeof(struct sockaddr_storage); struct sockaddr_storage a; return family == AF_UNIX && !getsockopt(f, SOL_SOCKET, SO_TYPE, &t, &n) && (t == SOCK_STREAM || t == SOCK_SEQPACKET) && !getpeername(f, (void *)&a, &m); }
int main(int c, char **v) {
  if (c < 3) { fprintf(stderr, "nevter <napló> <parancs> [érv…]\n"); return 97; }
  MUST(prctl(PR_SET_PDEATHSIG, SIGKILL, 0, 0, 0));      // ha a próbát leállítják, a névtér minden folyamatával együtt megszűnik
  // örökölt leírón a gazdagép hálózata a névtérből is elérhető maradna
  MUST(syscall(SYS_close_range, 3U, ~0U, 0U)); int z = open("/dev/null", O_RDONLY); MUST(z); MUST(dup2(z, 0)); if (z > 2) close(z);
  for (int f = 1; f < 3; f++) { int d = 0; socklen_t n = sizeof d; if (!getsockopt(f, SOL_SOCKET, SO_DOMAIN, &d, &n) && !paired(f, d)) { errno = EINVAL; die("a kimenet hálózati vagy nem összekapcsolt socket"); } }
  sockets(); uid_t u = geteuid(); gid_t g = getegid(); char m[64];
  if (u) { MUST(unshare(CLONE_NEWUSER)); snprintf(m, sizeof m, "0 %u 1", u); put("/proc/self/uid_map", m); put("/proc/self/setgroups", "deny"); snprintf(m, sizeof m, "0 %u 1", g); put("/proc/self/gid_map", m); }
  MUST(stat(MOUNTS, &host)); MUST(unshare(CLONE_NEWNET | CLONE_NEWNS | CLONE_NEWPID | CLONE_NEWIPC));
  pid_t p = fork(); int s; MUST(p); if (!p) _exit(inside(v[1], v + 2)); while (waitpid(p, &s, 0) < 0) if (errno != EINTR) die("waitpid"); return WIFEXITED(s) ? WEXITSTATUS(s) : 97;
}
