// A main ágon valaha kiadott összes változat egy fájlból (alapból js/app.js) a git-történetből, a legfrissebbel kezdve (ez a tests/lib/old-app.js változata). Bármelyik ott lehet még egy gyorstárban.
const { execFileSync } = require('child_process'), { ROOT } = require('./load');
const MAIN = 'a4a368942f680782362a14f30af6ee1a899a1399', lists = {};
module.exports = function oldVersions(file) {
  const f = file || 'js/app.js'; if (lists[f]) return lists[f];
  const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }).toString();
  const blobs = new Set(git('rev-list', MAIN, '--', f).trim().split('\n').map(c => git('rev-parse', c + ':' + f).trim()));
  return lists[f] = [...blobs].map(b => git('cat-file', 'blob', b));
};
