// A szókincs-motor (és ha kell, a szinkron) Node-ban: saját tároló, állítható óra. Egy doboz = egy megnyitott lap.
//   store: { data, pages } — ha több lap ugyanazt kapja, közös a tárolójuk (egy eszköz lapjai), és a tároló változásáról eseményt kapnak
const vm = require('vm'), { read } = require('./load');
module.exports = function box(clock, extra, store) {
  store = store || { data: {}, pages: [] };
  const data = store.data, listeners = {}, on = (t, f) => { (listeners[t] = listeners[t] || []).push(f); }, fire = e => (listeners[e.type] || []).forEach(f => f(e));
  class FakeDate extends Date { constructor(...a) { super(...(a.length ? a : [clock.now])); } static now() { return clock.now; } }
  const page = { fire, closed: false }, told = key => store.pages.forEach(p => { if (p !== page && !p.closed) setImmediate(() => { if (!p.closed) p.fire({ type: 'storage', key }); }); });
  page.raw = { setItem: (k, v) => { if (data[k] !== String(v)) { data[k] = String(v); told(k); } }, removeItem: k => { if (k in data) { delete data[k]; told(k); } } };     // a tároló maga
  const w = Object.assign({ Date: FakeDate, console: { log() {}, warn() {} }, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {}, navigator: { onLine: true },
    localStorage: { getItem: k => k in data ? data[k] : null, setItem: (k, v) => page.raw.setItem(k, v), removeItem: k => page.raw.removeItem(k), key: i => Object.keys(data)[i] || null, get length() { return Object.keys(data).length; } },
    location: { protocol: 'https:', reload() { page.reload = true; } }, CustomEvent: class { constructor(type) { this.type = type; } },
    document: { readyState: 'complete', visibilityState: 'visible', addEventListener: on, removeEventListener() {} },
    addEventListener: on, removeEventListener() {}, dispatchEvent: fire }, extra);
  w.window = w;
  store.pages.push(page);
  vm.createContext(w);
  vm.runInContext(read('js/vocab.js'), w, { filename: 'js/vocab.js' });
  return { w, V: w.HanziFlowVocab, data, store, page, fire, load: (file, text) => vm.runInContext(text || read(file), w, { filename: file }) };
};
