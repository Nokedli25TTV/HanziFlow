// A kiadás előtti app (a main ág a4a3689 commitja) minden szöveges fájlja, a git-történetből: a próbák ezzel nyitnak valódi régi lapot az új mellé.
// Nem másolat, hanem maga a kiadott változat, ezért a teljes történet kell hozzá (a GitHub Actionsben fetch-depth: 0). Ha nincs meg, a próba hibát jelez, nem marad ki.
const { execFileSync } = require('child_process'), { ROOT } = require('./load');
const OLD = 'a4a368942f680782362a14f30af6ee1a899a1399';
let files = null;
module.exports = function oldApp() {
  if (files) return files;
  const git = (...a) => execFileSync('git', ['-C', ROOT, ...a], { maxBuffer: 1 << 26, stdio: ['ignore', 'pipe', 'ignore'] }).toString();
  let list;
  try { list = git('ls-tree', '-r', '--name-only', OLD, 'js', 'css', 'pages', 'index.html', 'sw.js', 'manifest.webmanifest').trim().split('\n'); }
  catch (e) { throw new Error('a régi app-változat (' + OLD.slice(0, 7) + ') nincs a git-történetben; teljes klón kell: git fetch --unshallow'); }
  return files = Object.fromEntries(list.map(f => [f, git('show', OLD + ':' + f)]));
};
