// A próba zárt hálózati névtere: belépés (kívül) és igazolás (belül). A zárást a rendszermag adja (nevter.c); ez a fájl azt ellenőrzi, hogy valóban megvan-e.
// Nincs olyan ág, amely a zárás nélkül futtatná tovább a próbát: ha a névtér nem készül el, vagy belülről nem igazolható, kivétel dobódik, és egyetlen böngésző sem indul el.
const fs = require('fs'), os = require('os'), path = require('path'), dgram = require('dgram'), dns = require('dns'), net = require('net'), { execFileSync, spawnSync } = require('child_process');
const NAMES = ['net', 'mnt', 'pid', 'ipc'], ns = () => Object.fromEntries(NAMES.map(k => [k, fs.readlinkSync('/proc/self/ns/' + k)])), read = f => fs.readFileSync(f, 'utf8'), rows = f => read(f).trim().split('\n').slice(1).map(x => x.trim().split(/\s+/));
const RESOLV = 'nameserver 192.0.2.53\noptions timeout:1 attempts:1\n', MARK = '203.0.113.99', FAR = 21 /* SYS_ADMIN */, CAPS = { NET_ADMIN: 12, NET_RAW: 13, SYS_MODULE: 16, SYS_PTRACE: 19, SYS_ADMIN: FAR, MKNOD: 27, DAC_READ_SEARCH: 2, SETPCAP: 8 };

const compile = (source, to, ...flags) => { try { execFileSync(process.env.CC || 'cc', ['-std=gnu11', '-O1', '-o', to, source, ...flags], { stdio: 'pipe' }); } catch (e) { throw new Error(`a ${path.basename(source)} nem fordítható le (C-fordító kell hozzá): ${e.code || String(e.stderr).split('\n')[0]}`); } return to; };
// a gazdagépen most figyelő TCP-kapuk: belülről egyik sem lehet elérhető (mi nem nyitunk ilyet, csak azt nézzük, ami amúgy is van)
const ports = () => [...new Set(rows('/proc/net/tcp').filter(x => x[3] === '0A' && /^(00000000|0100007F):/.test(x[1])).map(x => parseInt(x[1].split(':')[1], 16)))];
// a gazdagép most nyitott, fájlként látszó Unix-socketjei: a hálózati névtér ezeket nem zárja el, ezért belül egyik sem lehet a helyén
const unix = () => [...new Set(read('/proc/net/unix').split('\n').map(x => (/ (\/.*)$/.exec(x) || [])[1]).filter(x => { try { return x && fs.lstatSync(x).isSocket(); } catch (e) { return false; } }))];
// kívül: a megadott script újraindítása a névtérben → { code, log }; helper: a lefordított nevter.c
function enter(helper, box, script, args = [], o = {}) {
  const log = path.join(box, `tanu-${process.pid}-${Math.round(process.hrtime()[1])}.txt`), env = Object.assign({}, process.env, o.env, { HF_NEVTER: JSON.stringify({ log, box, host: ns(), ports: ports(), unix: unix() }) });
  fs.writeFileSync(log, ''); const r = spawnSync(helper, [log, process.execPath, script, ...args], Object.assign({ stdio: ['ignore', 'inherit', 'inherit'], env, maxBuffer: 1 << 28 }, o.spawn));
  return { code: r.status === null ? 97 : r.status, out: String(r.stdout || ''), err: String(r.stderr || '') + (r.error ? r.error.message : ''), log };
}
const inside = () => process.env.HF_NEVTER !== undefined;      // csak azt mondja meg, melyik ágon vagyunk; bizonyítéknak kevés, azt a prove() adja

// belül: minden állítást a rendszermagtól kérdez meg, és csomagot csak akkor küld, ha a statikus feltételek már mind teljesülnek → a tanú olvasója
async function prove() {
  const wrong = [], must = (ok, what) => { if (!ok) wrong.push(what); }; let I; try { I = JSON.parse(process.env.HF_NEVTER); } catch (e) { I = {}; }
  const own = ns(), caps = Object.fromEntries(read('/proc/self/status').split('\n').map(x => x.split(':\t'))), may = ['CapEff', 'CapPrm', 'CapBnd', 'CapInh'].map(k => BigInt('0x' + caps[k])).reduce((a, b) => a | b), mounts = read('/proc/self/mountinfo').split('\n').map(x => x.split(' '));
  must(I.host && I.log && I.box && Array.isArray(I.ports) && Array.isArray(I.unix), 'nincs adat a kinti környezetről'); NAMES.forEach(k => must(I.host && I.host[k] && I.host[k] !== own[k], `a ${k} névtér a gazdagépé`));
  const dev = read('/proc/net/dev').trim().split('\n').slice(2).map(x => x.split(':')[0].trim()).sort().join(); must(dev === 'lo,tanu0', 'más hálózati eszköz is van: ' + dev); must(fs.readdirSync('/sys/class/net').sort().join() === 'lo,tanu0', 'a /sys a gazdagép eszközeit mutatja');
  const routes = rows('/proc/net/route'); must(routes.length === 2 && routes.every(x => x[0] === 'tanu0') && routes.some(x => x[1] === '00000000'), 'az útvonalak nem mind a tanúhoz vezetnek');
  must(!fs.existsSync('/proc/net/if_inet6') || !read('/proc/net/if_inet6').trim(), 'van IPv6-cím, pedig ezt a próba nem vizsgálja');
  Object.keys(CAPS).forEach(k => must(!(may >> BigInt(CAPS[k]) & 1n), `megmaradt jog: ${k}`)); must(caps.NoNewPrivs === '1', 'új jog szerezhető'); must(caps.Seccomp === '2', 'más socketcsalád is nyitható');
  must(read('/etc/resolv.conf') === RESOLV && /^hosts: files dns$/m.test(read('/etc/nsswitch.conf')), 'a névfeloldás beállítása a gazdagépé'); must(mounts.some(x => x[4] === '/run' && x.includes('hf-nevter')) && fs.readdirSync('/run').join() === 'hf-nevter', 'a /run a gazdagépé');
  must(read('/proc/1/comm').trim() === 'nevter', 'a folyamatok névtere nem a készítőé'); must(['tcp', 'udp', 'raw'].every(k => !rows('/proc/net/' + k).length), 'a névtérben már van internetes socket');
  must(!fs.readdirSync('/proc/self/fd').some(f => { try { return f > 2 && fs.readlinkSync('/proc/self/fd/' + f).startsWith('socket:'); } catch (e) { return false; } }), 'örökölt socket maradt nyitva');
  const left = (I.unix || []).filter(x => { try { return fs.lstatSync(x).isSocket(); } catch (e) { return false; } }); must(!left.length, 'a gazdagép Unix-socketje elérhető: ' + left.join());
  const stop = () => { if (wrong.length) throw new Error('a hálózati elszigetelés nem igazolt, a próba nem indul el: ' + wrong.join(' · ')); }; stop();

  const lines = () => read(I.log).split('\n').filter(Boolean).map(x => { const [ms, proto, to, size, ...more] = x.split(' '); return { ms: Number(ms), proto, to, size: Number(size), more: more.join(' ') }; }), wait = ms => new Promise(z => setTimeout(z, ms)); let n = 0;
  // jel: egy csomag a tanúnak; amikor megérkezett, minden korábban küldött csomag is a naplóban van (a sor sorrendtartó) → a jel helye a naplóban
  const mark = async () => { const to = `${MARK}:${1000 + ++n}`, s = dgram.createSocket('udp4'); await new Promise((z, x) => s.send('x', 1000 + n, MARK, e => e ? x(e) : z())); s.close(); for (let i = 0; i < 300; i++) { const at = lines().findIndex(x => x.to === to); if (at >= 0) return at; await wait(10); } throw new Error('a hálózati elszigetelés nem igazolt: a tanú nem kapta meg a jelet'); };
  const between = (a, b) => lines().slice(a + 1, b).filter(x => !x.to.startsWith(MARK + ':'));
  // a névfeloldás is a tanúhoz megy, és a gazdagép egyetlen figyelő kapuja sem él idebent
  const a = await mark(); await new Promise(z => dns.lookup('igazolas.hf-nevter.example', () => z())); const asked = between(a, await mark()); must(asked.length > 0 && asked.every(x => x.to === '192.0.2.53:53' && x.more === 'név=igazolas.hf-nevter.example'), 'a névkérdés nem a tanúhoz érkezett');
  const open = (await Promise.all(I.ports.map(p => new Promise(z => { const s = net.connect(p, '127.0.0.1', () => { s.destroy(); z(p); }); s.on('error', () => z(0)); })))).filter(Boolean); must(!open.length, 'a gazdagép kapuja elérhető: ' + open.join()); stop();
  // a mérleg: a rendszermag saját számlálója szerint is minden csomag a naplóban van, és egy sem veszett el
  const balance = async () => { await mark(); const c = read('/proc/net/dev').split('\n').find(x => x.includes('tanu0:')).split(':')[1].trim().split(/\s+/).map(Number); return { sent: c[9], lost: c[10] + c[11], seen: lines().length }; };
  return { mark, between, lines, balance, box: I.box, ports: I.ports.length, unix: I.unix.length, devices: dev, v6: fs.existsSync('/proc/sys/net/ipv6') ? 'a rendszermagban van, a névtérben kikapcsolva' : 'a rendszermagban nincs' };
}
module.exports = { compile, enter, inside, prove };

// node nevter.js: csak az igazolás (a próba a szándékosan hibás névtér-készítőkkel ezt futtatja)
if (require.main === module) prove().then(w => { console.log(`IGAZOLVA · eszközök: ${w.devices} · kívül nyitott, belül elérhetetlen: ${w.ports} figyelő TCP-kapu, ${w.unix} Unix-socket · IPv6: ${w.v6}`); process.exit(0); }, e => { console.error(e.message); process.exit(3); });
