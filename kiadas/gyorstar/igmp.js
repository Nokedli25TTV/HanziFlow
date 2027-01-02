// A zárt névtér egyetlen megengedett kimenő csomagja: a WebRTC miatti csoporttagság bejelentése (IGMPv3). Ez a fájl a tanú (nevter.c) által feljegyzett teljes csomagot bontja ki, és dönti el, hogy pontosan az-e.
// Miért van egyáltalán: WebRTC használatakor a Chromium belép az mDNS csoportjába, és ezt a rendszermag jelenti be. Egy használat egy belépés és egy kilépés; mindkettőt annyiszor küldi, amennyi a net.ipv4.igmp_qrv (2, ezt az igazolás ellenőrzi).
const OWN = '10.77.0.2', ROUTERS = '224.0.0.22', MDNS = '224.0.0.251', REPEAT = 2, JOIN = 4, LEAVE = 3;      // a rekord fajtája az RFC 3376 szerint: 4 = CHANGE_TO_EXCLUDE (belépés), 3 = CHANGE_TO_INCLUDE (kilépés)
const KINDS = { 0x11: 'kérdés', 0x12: 'IGMPv1-jelentés', 0x16: 'IGMPv2-jelentés', 0x17: 'IGMPv2-kilépés', 0x22: 'IGMPv3-jelentés' }, RECORDS = { 1: 'MODE_IS_INCLUDE', 2: 'MODE_IS_EXCLUDE', 3: 'kilépés', 4: 'belépés', 5: 'ALLOW_NEW_SOURCES', 6: 'BLOCK_OLD_SOURCES' };
const ip = (b, i) => [...b.subarray(i, i + 4)].join('.'), hex = n => '0x' + n.toString(16).padStart(2, '0');
// az internetes ellenőrzőösszeg: ép adaton 0
const sum = b => { let s = 0; b.forEach((x, i) => { s += i & 1 ? x : x << 8; }); while (s >> 16) s = (s & 0xffff) + (s >> 16); return ~s & 0xffff; };

// egy teljes IP-csomag → { bad: mi nem szabályos benne, records: minden csoportrekord }
function parse(raw) {
  const bad = [], no = (wrong, text) => { if (wrong) bad.push(text); }, records = []; if (!/^(?:[0-9a-f]{2})+$/.test(raw)) return { bad: ['nincs nyers csomag'], records };
  const b = Buffer.from(raw, 'hex'), head = (b[0] & 15) * 4; if (b[0] >> 4 !== 4 || head < 20 || b.length < head + 8) return { bad: ['csonka vagy nem IPv4-csomag'], records };
  no(b.readUInt16BE(2) !== b.length, 'a hossza nem az, amit a fejléce állít'); no(sum(b.subarray(0, head)) !== 0, 'hibás IP-ellenőrzőösszeg'); no(b[9] !== 2, 'nem IGMP: ' + b[9]); no(ip(b, 12) !== OWN, 'idegen forráscím: ' + ip(b, 12)); no(ip(b, 16) !== ROUTERS, 'idegen cél: ' + ip(b, 16));
  no(b[8] !== 1, 'a helyi hálózaton túl is továbbadható (TTL ' + b[8] + ')'); no(b.toString('hex', 20, head) !== '94040000', 'az IP-beállítása nem a Router Alert'); no(b[1] !== 0xc0 || b.readUInt32BE(4) !== 0x4000, 'szokatlan IP-fejléc (TOS, azonosító vagy darabolás)');
  const g = b.subarray(head); no(sum(g) !== 0, 'hibás IGMP-ellenőrzőösszeg'); if (g[0] !== 0x22) { bad.push(`nem IGMPv3-jelentés: ${hex(g[0])}${KINDS[g[0]] ? ' (' + KINDS[g[0]] + ')' : ''}, csoport ${ip(g, 4)}`); return { bad, records }; }
  no(g[1] !== 0 || g.readUInt16BE(4) !== 0, 'adat a fenntartott mezőben'); const count = g.readUInt16BE(6); let at = 8;
  while (records.length < count) {
    if (at + 8 > g.length) { bad.push(`csonka rekordlista: ${count} rekordot ígér, ${records.length} van benne`); break; }
    const r = { type: g[at], aux: g[at + 1] * 4, group: ip(g, at + 4), sources: [] }, n = g.readUInt16BE(at + 2); at += 8; if (at + n * 4 + r.aux > g.length) { bad.push('csonka csoportrekord'); break; }
    for (let i = 0; i < n; i++, at += 4) r.sources.push(ip(g, at)); at += r.aux; records.push(r);
  }
  no(at < g.length, 'adat a rekordok után'); no(count !== 1, `${count} csoportrekord egy helyett`);
  records.forEach(r => { no(r.group !== MDNS, 'idegen csoport: ' + r.group); no(r.type !== JOIN && r.type !== LEAVE, `a rekord fajtája nem be- vagy kilépés: ${r.type}${RECORDS[r.type] ? ' (' + RECORDS[r.type] + ')' : ''}`); no(r.sources.length > 0, 'forráslista a rekordban: ' + r.sources.join()); no(r.aux > 0, 'kiegészítő adat a rekordban'); });
  return { bad, records };
}
// a tanú sorai → { bad, text }. webrtc: hány WebRTC-használat volt ugyanekkor (böngésző, illetve böngésző-környezet). Minden más csomag, minden szabálytalan vagy a korlát fölötti IGMP hiba.
function judge(list, webrtc) {
  const bad = new Map(), say = x => bad.set(x, (bad.get(x) || 0) + 1), n = { [JOIN]: 0, [LEAVE]: 0 }, most = REPEAT * webrtc; let first = 0;
  list.forEach(x => {
    if (x.proto !== 'IGMP') return say(show(x)); const p = parse((/^nyers=(.*)$/.exec(x.more) || [])[1]);
    if (p.bad.length) return say('IGMP · ' + p.bad.join(', ')); const k = p.records[0].type; n[k]++; first = first || k;
  });
  if (n[JOIN] > most) say(`IGMP · túl sok belépés: ${n[JOIN]}, legfeljebb ${most} lehet (${webrtc} WebRTC-használat)`); if (n[LEAVE] > most) say(`IGMP · túl sok kilépés: ${n[LEAVE]}, legfeljebb ${most} lehet (${webrtc} WebRTC-használat)`);
  if (first === LEAVE) say('IGMP · kilépés belépés nélkül');
  return { bad: [...bad].map(([k, v]) => (v > 1 ? v + '× ' : '') + k), joins: n[JOIN], leaves: n[LEAVE], text: list.length ? `IGMP ${MDNS}: ${n[JOIN]} belépés, ${n[LEAVE]} kilépés (korlát: ${most} és ${most})` : 'semmi' };
}
// egy tanú-sor olvashatóan
const show = x => { if (x.proto !== 'IGMP') return `${x.proto} ${x.to}${x.more ? ' ' + x.more : ''}`; const p = parse((/^nyers=(.*)$/.exec(x.more) || [])[1]); return 'IGMP ' + (p.bad.length ? p.bad.join(', ') : p.records.map(r => `${RECORDS[r.type]} ${r.group}`).join(', ')); };
module.exports = { parse, judge, show, sum, OWN, MDNS, REPEAT };
