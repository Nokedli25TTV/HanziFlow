// A szókincs-motor (és ha kell, a szinkron) Node-ban: saját tároló, állítható óra. Egy doboz = egy eszköz.
const vm = require('vm'), { read } = require('./load');
module.exports = function box(clock, extra) {
  const data = {}, listeners = {};
  class FakeDate extends Date { constructor(...a) { super(...(a.length ? a : [clock.now])); } static now() { return clock.now; } }
  const w = Object.assign({ Date: FakeDate, console: { log() {}, warn() {} }, setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    localStorage: { getItem: k => k in data ? data[k] : null, setItem: (k, v) => { data[k] = String(v); }, removeItem: k => { delete data[k]; }, key: i => Object.keys(data)[i] || null, get length() { return Object.keys(data).length; } },
    location: { protocol: 'https:' }, CustomEvent: class { constructor(type) { this.type = type; } },
    document: { readyState: 'complete', visibilityState: 'visible', addEventListener() {}, removeEventListener() {} },
    addEventListener(t, f) { (listeners[t] = listeners[t] || []).push(f); }, removeEventListener() {}, dispatchEvent(e) { (listeners[e.type] || []).forEach(f => f(e)); } }, extra);
  w.window = w;
  vm.createContext(w);
  vm.runInContext(read('js/vocab.js'), w, { filename: 'js/vocab.js' });
  return { w, V: w.HanziFlowVocab, data, load: file => vm.runInContext(read(file), w, { filename: file }) };
};
