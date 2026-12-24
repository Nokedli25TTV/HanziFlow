// Az app adatfájljainak beolvasása Node-ból. Csak olvas; minden hívás friss, független másolatot ad.
const fs = require('fs'), path = require('path'), vm = require('vm');
const ROOT = path.resolve(__dirname, '..', '..');
const COURSE_FILES = [1, 2, 3, 4, 5, 6].map(n => `js/data/course-hsk${n}.js`);      // a leckék szintenként
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

// a `const X = …` nevek a szkript végén álló kifejezéssel érhetők el
function evalData(files, names) {
  const src = files.map(read).join('\n;\n') + '\n;({' + names.join(',') + '})';
  return vm.runInNewContext(src, {}, { filename: files.join('+') });
}
function loadData() {
  return Object.assign({},
    evalData(['js/data/core.js', 'js/course.js'].concat(COURSE_FILES), ['HANZIFLOW_PATH', 'HANZIFLOW_PATH_UNITS', 'HANZIFLOW_LEVEL_WORDS', 'HANZIFLOW_QUIZ_COUNTS', 'HANZIFLOW_COURSE']),
    evalData(['js/data/measure.js'], ['HANZIFLOW_MW_GROUPS', 'HANZIFLOW_MEASURES', 'HANZIFLOW_MW_SENTENCES', 'HANZIFLOW_MW_RULES']),
    evalData(['js/data/sentence.js'], ['HANZIFLOW_SM_RULES', 'HANZIFLOW_SM_PARTICLES', 'HANZIFLOW_SM_BUILD', 'HANZIFLOW_SM_FILL']),
    evalData(['js/data/tones.js'], ['HANZIFLOW_TONES', 'HANZIFLOW_TONE_SETS', 'HANZIFLOW_TONE_WORDS']),
    evalData(['js/data/exam.js'], ['HANZIFLOW_EXAM_LEVELS', 'HANZIFLOW_EXAM_ITEMS']),
    fs.existsSync(path.join(ROOT, 'js/data/vocab-examples.js')) ? evalData(['js/data/vocab.js', 'js/data/vocab-examples.js'], ['HANZIFLOW_VOCAB', 'HANZIFLOW_VOCAB_SENTENCES', 'HANZIFLOW_VOCAB_EXAMPLES']) : {},   // a készítő az első futásnál még nélkülük olvas
    evalData(['js/data/tests.js'], ['HANZIFLOW_TESTS', 'HANZIFLOW_TEST_PARTS', 'HANZIFLOW_TEST_GRADES']));
}
function loadPinyin() {
  const w = {}; w.window = w;
  vm.runInNewContext(read('js/pinyin.js'), w, { filename: 'js/pinyin.js' });
  return w.HanziFlowPinyin;
}
module.exports = { ROOT, COURSE_FILES, read, loadData, loadPinyin };
