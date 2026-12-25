// A main ágon valaha kiadott összes app.js szövege a git-történetből, a legfrissebbel kezdve (ez a tests/lib/old-app.js változata). Bármelyik ott lehet még egy gyorstárban.
const { execFileSync } = require('child_process'), { ROOT } = require('./load');
const MAIN = 'a4a368942f680782362a14f30af6ee1a899a1399';
let list = null;
module.exports = function oldVersions() {
  if (list) return list;
  const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }).toString();
  const blobs = new Set(git('rev-list', MAIN, '--', 'js/app.js').trim().split('\n').map(c => git('rev-parse', c + ':js/app.js').trim()));
  return list = [...blobs].map(b => git('cat-file', 'blob', b));
};
