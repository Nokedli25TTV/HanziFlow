// A Firestore-szabályfájl kiértékelése Node-ban, hogy a próbák a valódi szabály SZÖVEGÉT futtassák, ne egy külön utánzatot.
// A nyelvnek csak a szokásos részét ismeri: match, function, let, allow, a műveletek, exists/get/existsAfter/getAfter, string, int, matches, keys, hasOnly…
// Ismeretlen szerkezetnél NEM találgat: kivételt dob. A Google saját kiértékelőjét nem helyettesíti: a tesztprojektben is ki kell próbálni.
const DOCS = '/databases/(default)/documents/';
class RuleError extends Error {}                           // a szabályban hiba: az az ág nem engedélyez
const unknown = what => { throw new Error('A szabály-próba ezt a szerkezetet nem ismeri: ' + what); };

function compile(text) {
  const s = text.replace(/\/\*[\s\S]*?\*\//g, ' ').replace(/^(\s*)\/\/.*$/gm, '$1').replace(/([;{}])[ \t]*\/\/.*$/gm, '$1');
  let i = 0;
  const ws = () => { while (/\s/.test(s[i] || '')) i++; };
  const eat = re => { ws(); const m = new RegExp(re.source, 'y'); m.lastIndex = i; const r = m.exec(s); if (r) i = m.lastIndex; return r; };
  const need = (re, what) => eat(re) || unknown(`${what} helyett: ${s.slice(i, i + 50).trim()}`);

  // ── kifejezések: → (env) => érték ──
  const LEVELS = [[/\|\|/], [/&&/], [/==|!=/], [/in\b|is\b/], [/<=|>=|<|>/], [/\+|-/], [/\*|%|\/(?![\w$])/]];
  const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const kind = (v, t) => t === 'int' ? Number.isInteger(v) : t === 'number' || t === 'float' ? typeof v === 'number' : t === 'string' ? typeof v === 'string' : t === 'bool' ? typeof v === 'boolean'
    : t === 'list' ? Array.isArray(v) : t === 'map' ? !!v && typeof v === 'object' && !Array.isArray(v) : unknown('is ' + t);
  const num = v => { if (typeof v !== 'number') throw new RuleError('nem szám'); return v; };
  const OPS = { '==': eq, '!=': (a, b) => !eq(a, b), '<': (a, b) => num(a) < num(b), '>': (a, b) => num(a) > num(b), '<=': (a, b) => num(a) <= num(b), '>=': (a, b) => num(a) >= num(b),
    '+': (a, b) => { if (typeof a !== typeof b || !['string', 'number'].includes(typeof a)) throw new RuleError('+'); return a + b; }, '-': (a, b) => num(a) - num(b), '*': (a, b) => num(a) * num(b), '%': (a, b) => num(a) % num(b), '/': (a, b) => num(a) / num(b),
    in: (a, b) => Array.isArray(b) ? b.some(x => eq(x, a)) : b && typeof b === 'object' ? a in b : (() => { throw new RuleError('in'); })() };
  const bool = v => { if (typeof v !== 'boolean') throw new RuleError('nem logikai érték'); return v; };
  // || és &&: ha az egyik oldal hibás, a másik még eldöntheti
  const logic = (a, b, stop) => env => { let err; for (const f of [a, b]) { try { if (bool(f(env)) === stop) return stop; } catch (e) { if (!(e instanceof RuleError)) throw e; err = e; } } if (err) throw err; return !stop; };

  function expr() {
    const c = binary(0);
    if (!eat(/\?/)) return c;
    const a = expr(); need(/:/, ':'); const b = expr();
    return env => bool(c(env)) ? a(env) : b(env);
  }
  function binary(level) {
    if (level === LEVELS.length) return unary();
    let left = binary(level + 1);
    for (let m; (m = eat(LEVELS[level][0]));) {
      const op = m[0], a = left;
      if (op === 'is') { const t = need(/\w+/, 'típus')[0]; left = env => kind(a(env), t); continue; }
      const b = binary(level + 1);
      left = op === '||' ? logic(a, b, true) : op === '&&' ? logic(a, b, false) : env => OPS[op](a(env), b(env));
    }
    return left;
  }
  function unary() {
    if (eat(/!(?!=)/)) { const a = unary(); return env => !bool(a(env)); }
    if (eat(/-(?=\s*[\w(])/)) { const a = unary(); return env => -num(a(env)); }
    return postfix(primary());
  }
  const list = end => { const out = []; if (eat(end)) return out; do out.push(expr()); while (eat(/,/)); need(end, 'záró zárójel'); return out; };
  function primary() {
    let m;
    if ((m = eat(/'([^'\\]*)'|"([^"\\]*)"/))) { const v = m[1] !== undefined ? m[1] : m[2]; return () => v; }
    if ((m = eat(/\d+(\.\d+)?/))) { const v = Number(m[0]); return () => v; }
    if (eat(/\(/)) { const a = expr(); need(/\)/, ')'); return a; }
    if (eat(/\[/)) { const a = list(/\]/); return env => a.map(f => f(env)); }
    if (eat(/\/(?=[\w$])/)) {                              // útvonal: /databases/$(database)/documents/…
      const parts = [];
      do { if (eat(/\$\(/)) { parts.push(expr()); need(/\)/, ')'); } else { const v = need(/[\w.-]+/, 'útvonal-rész')[0]; parts.push(() => v); } } while (eat(/\/(?=[\w$])/));
      return env => ({ path: '/' + parts.map(f => f(env)).join('/') });
    }
    m = need(/[A-Za-z_]\w*/, 'kifejezés');
    const name = m[0];
    if (['true', 'false', 'null'].includes(name)) return () => JSON.parse(name);
    if (eat(/\(/)) { const args = list(/\)/); return env => env.call(name, args.map(f => f(env))); }
    return env => env.get(name);
  }
  function postfix(base) {
    for (let m; ;) {
      const a = base;
      if ((m = eat(/\.([A-Za-z_]\w*)/))) {
        const name = m[1];
        if (eat(/\(/)) { const args = list(/\)/); base = env => method(a(env), name, args.map(f => f(env))); }
        else base = env => { const v = a(env); if (!v || typeof v !== 'object' || !(name in v)) throw new RuleError('nincs ilyen mező: ' + name); return v[name]; };
      } else if (eat(/\[/)) { const k = expr(); need(/\]/, ']'); base = env => { const v = a(env), x = k(env); if (!v || !(x in v)) throw new RuleError('index'); return v[x]; }; }
      else return base;
    }
  }
  function method(v, name, args) {
    if (v === null || v === undefined) throw new RuleError('üres érték: ' + name);
    if (typeof v === 'string' && name === 'matches') return new RegExp('^(?:' + args[0] + ')$').test(v);
    if (typeof v === 'string' && name === 'size') return v.length;
    if (Array.isArray(v)) {
      const has = x => v.some(y => eq(x, y));
      if (name === 'size') return v.length;
      if (name === 'hasOnly') return v.every(x => args[0].some(y => eq(x, y)));
      if (name === 'hasAll') return args[0].every(has);
      if (name === 'hasAny') return args[0].some(has);
    } else if (typeof v === 'object') { if (name === 'keys') return Object.keys(v); if (name === 'size') return Object.keys(v).length; if (name === 'get') return args[0] in v ? v[args[0]] : args[1]; }
    return unknown('.' + name + '()');
  }

  // ── blokkok ──
  function body() {
    const node = { matches: [], allows: [], fns: {} };
    while (!eat(/\}/)) {
      let m;
      if (eat(/match\b/)) {
        const path = need(/(\/(\{\w+(=\*\*)?\}|[\w.()-]+))+/, 'match-útvonal')[0].slice(1).split('/');
        need(/\{/, '{'); node.matches.push(Object.assign(body(), { path }));
      } else if ((m = eat(/function\s+(\w+)\s*\(([^)]*)\)\s*\{/))) {
        const lets = []; let l;
        while ((l = eat(/let\s+(\w+)\s*=/))) { lets.push([l[1], expr()]); need(/;/, ';'); }
        need(/return\b/, 'return'); const value = expr(); eat(/;/); need(/\}/, '}');
        node.fns[m[1]] = { args: m[2].split(',').map(x => x.trim()).filter(Boolean), lets, value };
      } else if (eat(/allow\b/)) {
        const ops = need(/[a-z, \n]+/, 'művelet')[0].split(',').map(x => x.trim());
        const cond = eat(/:\s*if\b/) ? expr() : () => true;
        need(/;/, ';');
        node.allows.push({ ops: ops.flatMap(o => ({ read: ['get', 'list'], write: ['create', 'update', 'delete'] })[o] || (['get', 'list', 'create', 'update', 'delete'].includes(o) ? [o] : unknown('allow ' + o))), cond });
      } else unknown(s.slice(i, i + 50).trim());
    }
    return node;
  }
  if (!eat(/rules_version\s*=\s*(['"])2\1\s*;/)) unknown('a fájl elején rules_version = \'2\'; kell');
  need(/service\s+cloud\.firestore\s*\{/, 'service cloud.firestore'); const root = body(); ws();
  if (i < s.length) unknown(s.slice(i, i + 50));

  // q: { op, path, uid, now, before(út), after(út) } — a before/after a dokumentum tartalma vagy undefined. Vissza: { ok, why }
  return function allowed(q) {
    const seen = new Set();                                // egy művelet szabálya legfeljebb 10 dokumentumot nézhet meg
    const look = (state, p) => {
      if (!p || !p.path || !p.path.startsWith(DOCS)) throw new RuleError('hibás útvonal');
      seen.add(state + p.path); if (seen.size > 10) throw new RuleError('túl sok dokumentum-lekérés');
      return q[state](p.path.slice(DOCS.length));
    };
    const own = q[q.op === 'get' ? 'before' : 'after'](q.path), old = q.before(q.path);
    const globals = { request: { auth: q.uid ? { uid: q.uid } : null, time: q.now, method: q.op }, resource: old === undefined ? null : { data: old } };
    if (q.op === 'create' || q.op === 'update') globals.request.resource = { data: own };
    const builtin = { exists: p => look('before', p) !== undefined, existsAfter: p => look('after', p) !== undefined,
      get: p => { const d = look('before', p); return d === undefined ? null : { data: d }; }, getAfter: p => { const d = look('after', p); return d === undefined ? null : { data: d }; },
      string: v => String(v), int: v => { const n = Number(v); if (!Number.isInteger(n)) throw new RuleError('int'); return n; } };
    const scope = (vars, fns) => ({
      get: n => n in vars ? vars[n] : n in globals ? globals[n] : (() => { throw new RuleError('ismeretlen név: ' + n); })(),
      call: (n, args) => {
        const f = fns[n];
        if (!f) return builtin[n] ? builtin[n](...args) : unknown(n + '()');
        const inner = Object.assign({}, f.vars()), env = scope(inner, fns);
        f.args.forEach((a, k) => { inner[a] = args[k]; }); f.lets.forEach(([name, value]) => { inner[name] = value(env); });
        return f.value(env);
      }
    });
    let ok = false;
    (function walk(node, rest, vars, fns) {
      const here = Object.assign({}, fns); Object.keys(node.fns).forEach(n => { here[n] = Object.assign({ vars: () => vars }, node.fns[n]); });
      if (node.path) {
        vars = Object.assign({}, vars);
        for (const part of node.path) {
          const w = /^\{(\w+)(=\*\*)?\}$/.exec(part);
          if (w && w[2]) { vars[w[1]] = rest.join('/'); rest = []; } else if (!rest.length) return; else if (w) vars[w[1]] = rest.shift(); else if (rest.shift() !== part) return;
        }
        if (!rest.length) node.allows.filter(a => a.ops.includes(q.op)).forEach(a => { try { ok = bool(a.cond(scope(vars, here))) || ok; } catch (e) { if (!(e instanceof RuleError)) throw e; } });
      }
      node.matches.forEach(m => walk(m, rest.slice(), vars, here));
    })(root, (DOCS + q.path).slice(1).split('/'), {}, {});
    return ok;
  };
}
module.exports = { compile };
