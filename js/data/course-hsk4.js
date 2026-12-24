/* ====================================================
   HANZIFLOW — a HSK 4 leckéi (l51–l70)
   ----------------------------------------------------
   A leckék sémája és a jelölés: js/course.js. Csak akkor töltődik be, ha a szint kell (HanziFlowCourse.need).
   🔴 A lecke `id`-je és a quiz tömb sorrendje azonosító: új kérdés csak a tömb végére.
   ==================================================== */

HANZIFLOW_COURSE.push(

/* ════════════════════════════════════════════════════
   HSK 4 · 1. LECKE — 不仅…而且…, 既…又…, 尤其, 挺…的, …之一
   ════════════════════════════════════════════════════ */
{
  id: 'l51', no: 51, badge: '1', kicker: 'HSK 4 · 1. lecke', label: 'HSK 4 · 1. lecke',
  title: 'Új város, új munka — nemcsak…, hanem…',
  lead: 'Bemutatod az új munkahelyedet (这家公司不仅大，而且很有名), két tulajdonságot egyszerre állítasz (既方便又便宜), kiemelsz (尤其是夏天), lazán értékelsz (挺好的), és elmondod, minek az egyike valami (最大的城市之一).',
  cando: [
    'Fokozva kapcsolsz össze két állítást: 不仅…，而且….',
    'Két tulajdonságot egyszerre állítasz: 既…又….',
    'Kiemelsz egyet egy csoportból: 尤其(是)….',
    'Beszélt nyelvi értékelést adsz (挺…的), és használod az …之一 („az egyik…") formát.'
  ],
  intro: [
    'Két év Peking után Anna Sanghajba költözik: egy magyar–kínai kereskedelmi cégnél kapott állást. Az első napon új kollégája, Zhou Jie körbevezeti, és mesél a cégről meg a városról.',
    'A HSK 4 első leckéjében árnyaltabban kapcsolod össze a gondolataidat: nemcsak…, hanem… is ({不仅|bùjǐn} … {而且|érqiě}), is…, is… ({既|jì} … {又|yòu}), különösen ({尤其|yóuqí}).'
  ],
  dialogue: {
    title: 'Az első nap',
    scene: 'Hétfő reggel egy sanghaji irodában. Zhou Jie, Anna új kollégája, fogadja.',
    lines: [
      { who: 'Zhou Jie', zh: '{欢迎|huān·yíng}{你|nǐ}{来|lái}{我们|wǒ·men}{公司|gōng·sī}！{我|wǒ}{叫|jiào}{周杰|Zhōu Jié}，{以后|yǐ·hòu}{我们|wǒ·men}{就|jiù}{是|shì}{同事|tóng·shì}{了|le}。', hu: 'Isten hozott a cégünknél! Zhou Jie vagyok, mostantól kollégák vagyunk.' },
      { who: 'Anna', zh: '{你好|nǐ hǎo}，{我|wǒ}{叫|jiào}{安娜|Ān·nà}。{你们|nǐ·men}{的|de}{办公室|bàn·gōng·shì}{挺|tǐng}{漂亮|piào·liang}{的|de}！', hu: 'Szia, Anna vagyok. Egész szép az irodátok!' },
      { who: 'Zhou Jie', zh: '{我们|wǒ·men}{公司|gōng·sī}{不仅|bù·jǐn}{在|zài}{上海|Shàng·hǎi}{有|yǒu}{办公室|bàn·gōng·shì}，{而且|ér·qiě}{在|zài}{北京|Běi·jīng}{和|hé}{广州|Guǎng·zhōu}{也|yě}{有|yǒu}。', hu: 'A cégünknek nemcsak Sanghajban van irodája, hanem Pekingben és Kantonban is.' },
      { who: 'Anna', zh: '{我|wǒ}{听说|tīng·shuō}{上海|Shàng·hǎi}{是|shì}{中国|Zhōng·guó}{最|zuì}{大|dà}{的|de}{城市|chéng·shì}{之一|zhī·yī}。', hu: 'Úgy hallottam, Sanghaj Kína egyik legnagyobb városa.' },
      { who: 'Zhou Jie', zh: '{对|duì}。{这儿|zhèr}{的|de}{地铁|dì·tiě}{既|jì}{方便|fāng·biàn}{又|yòu}{便宜|pián·yi}，{你|nǐ}{很|hěn}{快|kuài}{就|jiù}{能|néng}{习惯|xí·guàn}。', hu: 'Így van. Az itteni metró kényelmes is, olcsó is, hamar megszokod.' },
      { who: 'Anna', zh: '{我|wǒ}{最|zuì}{怕|pà}{的|de}{是|shì}{这儿|zhèr}{的|de}{天气|tiān·qì}，{尤其|yóu·qí}{是|shì}{夏天|xià·tiān}。', hu: 'Leginkább az itteni időjárástól tartok, különösen a nyártól.' },
      { who: 'Zhou Jie', zh: '{夏天|xià·tiān}{是|shì}{挺|tǐng}{热|rè}{的|de}，{不过|bú·guò}{秋天|qiū·tiān}{很|hěn}{舒服|shū·fu}。{走|zǒu}，{我|wǒ}{带|dài}{你|nǐ}{去|qù}{见|jiàn}{经理|jīng·lǐ}。', hu: 'A nyár elég meleg, de az ősz nagyon kellemes. Gyere, elviszlek a főnökhöz.' }
    ],
    notes: [
      'A {同事|tóngshì} „kolléga", a {办公室|bàngōngshì} „iroda", az {经理|jīnglǐ} „vezető, menedzser".',
      'A {广州|Guǎngzhōu} Kanton (Guangzhou), Dél-Kína nagy kereskedővárosa.',
      'A {习惯|xíguàn} igeként „megszokik", főnévként „szokás": {我还不习惯|wǒ hái bù xíguàn} „még nem szoktam meg".'
    ]
  },
  points: [
    {
      title: '{不仅|bùjǐn} … {而且|érqiě} …', sub: 'nemcsak …, hanem … is',
      pattern: '{不仅|bù·jǐn} + A，{而且|ér·qiě} + B ({也|yě} / {还|hái})',
      body: 'A {不仅|bùjǐn} „nemcsak" az első, az {而且|érqiě} „hanem … is" a második, erősebb állítást vezeti be: {这家公司不仅大，而且很有名|zhè jiā gōngsī bùjǐn dà, érqiě hěn yǒumíng} „ez a cég nemcsak nagy, hanem híres is". A második részben gyakran ott a {也|yě} vagy a {还|hái} is. A HSK 3-ban tanult {不但|búdàn} … {而且|érqiě} ugyanezt jelenti; a {不仅|bùjǐn} kicsit választékosabb.',
      more: [
        'Ha a két rész alanya ugyanaz, a {不仅|bùjǐn} az alany <b>után</b> áll: {他不仅会说汉语，而且会写|tā bùjǐn huì shuō Hànyǔ, érqiě huì xiě}. Ha különböző, az alany elé: {不仅我去，他也去|bùjǐn wǒ qù, tā yě qù}.'
      ],
      examples: [
        { zh: '{我们|wǒ·men}{公司|gōng·sī}{不仅|bù·jǐn}{在|zài}{上海|Shàng·hǎi}{有|yǒu}{办公室|bàn·gōng·shì}，{而且|ér·qiě}{在|zài}{北京|Běi·jīng}{也|yě}{有|yǒu}。', hu: 'A cégünknek nemcsak Sanghajban van irodája, hanem Pekingben is.' },
        { zh: '{她|tā}{不仅|bù·jǐn}{会|huì}{说|shuō}{汉语|Hàn·yǔ}，{而且|ér·qiě}{还|hái}{会|huì}{写|xiě}{汉字|Hàn·zì}。', hu: 'Nemcsak beszél kínaiul, hanem írásjegyeket is tud írni.' }
      ],
      mistakes: [
        { bad: '{不仅|bù·jǐn}{他|tā}{会|huì}{说|shuō}{汉语|Hàn·yǔ}，{而且|ér·qiě}{会|huì}{写|xiě}。', good: '{他|tā}{不仅|bù·jǐn}{会|huì}{说|shuō}{汉语|Hàn·yǔ}，{而且|ér·qiě}{会|huì}{写|xiě}。', why: 'Ugyanaz az alany: a {不仅|bùjǐn} az alany után áll.' }
      ]
    },
    {
      title: '{既|jì} … {又|yòu} …', sub: 'is …, is … (egyszerre)',
      pattern: '{既|jì} + mn. / ige，{又|yòu} / {也|yě} + mn. / ige',
      body: 'Két tulajdonság vagy cselekvés egyszerre igaz: {地铁既方便又便宜|dìtiě jì fāngbiàn yòu piányi} „a metró kényelmes is, olcsó is", {他既是我的老师，也是我的朋友|tā jì shì wǒ de lǎoshī, yě shì wǒ de péngyou} „ő a tanárom is, a barátom is". Hasonlít a HSK 3-ban tanult {又|yòu} … {又|yòu} …-hoz, de választékosabb.',
      examples: [
        { zh: '{这儿|zhèr}{的|de}{地铁|dì·tiě}{既|jì}{方便|fāng·biàn}{又|yòu}{便宜|pián·yi}。', hu: 'Az itteni metró kényelmes is, olcsó is.' },
        { zh: '{这|zhè}{件|jiàn}{衣服|yī·fu}{既|jì}{好看|hǎo·kàn}{又|yòu}{舒服|shū·fu}。', hu: 'Ez a ruha csinos is, kényelmes is.' }
      ],
      mistakes: [
        { bad: '{这|zhè}{个|ge}{菜|cài}{既|jì}{好吃|hǎo·chī}{但是|dàn·shì}{便宜|pián·yi}。', good: '{这|zhè}{个|ge}{菜|cài}{既|jì}{好吃|hǎo·chī}{又|yòu}{便宜|pián·yi}。', why: 'A {既|jì} párja a {又|yòu} vagy a {也|yě}, nem a {但是|dànshì}.' }
      ]
    },
    {
      title: '{尤其|yóuqí} ({是|shì})', sub: 'különösen, főleg',
      pattern: '…，{尤其|yóu·qí}({是|shì}) + kiemelt rész',
      body: 'A {尤其|yóuqí} egy csoportból kiemel egyet: {我怕热，尤其是夏天|wǒ pà rè, yóuqí shì xiàtiān} „nem bírom a meleget, főleg nyáron", {他喜欢运动，尤其喜欢游泳|tā xǐhuan yùndòng, yóuqí xǐhuan yóuyǒng} „szereti a sportot, különösen az úszást". Főnév előtt {尤其是|yóuqí shì}, ige vagy melléknév előtt elég a {尤其|yóuqí}.',
      examples: [
        { zh: '{我|wǒ}{最|zuì}{怕|pà}{这儿|zhèr}{的|de}{天气|tiān·qì}，{尤其|yóu·qí}{是|shì}{夏天|xià·tiān}。', hu: 'Leginkább az itteni időjárástól tartok, különösen a nyártól.' },
        { zh: '{她|tā}{喜欢|xǐ·huan}{中国|Zhōng·guó}{菜|cài}，{尤其|yóu·qí}{喜欢|xǐ·huan}{四川|Sì·chuān}{菜|cài}。', hu: 'Szereti a kínai konyhát, főleg a szecsuánit.' }
      ]
    },
    {
      title: '{挺|tǐng} … ({的|de})', sub: 'elég, egész (beszélt nyelvi)',
      pattern: '{挺|tǐng} + mn. / érzelmet jelentő ige + ({的|de})',
      body: 'A {挺|tǐng} a {很|hěn} beszélt nyelvi, kicsit lazább párja, gyakran {的|de}-vel a végén: {你们的办公室挺漂亮的|nǐmen de bàngōngshì tǐng piàoliang de} „egész szép az irodátok", {我挺喜欢这儿的|wǒ tǐng xǐhuan zhèr de} „elég jól érzem itt magam". Tagadásban inkább {不太|bú tài}: {不太远|bú tài yuǎn} „nem túl messze".',
      examples: [
        { zh: '{你们|nǐ·men}{的|de}{办公室|bàn·gōng·shì}{挺|tǐng}{漂亮|piào·liang}{的|de}！', hu: 'Egész szép az irodátok!' },
        { zh: '{夏天|xià·tiān}{是|shì}{挺|tǐng}{热|rè}{的|de}，{不过|bú·guò}{秋天|qiū·tiān}{很|hěn}{舒服|shū·fu}。', hu: 'A nyár elég meleg, de az ősz nagyon kellemes.' }
      ]
    },
    {
      title: '… {之一|zhī yī}', sub: 'az egyik …',
      pattern: '(… {最|zuì}) + mn. + {的|de} + főnév + {之一|zhī·yī}',
      body: 'Az „egyik legnagyobb város" kínaiul: „a legnagyobb városok közül egy": {上海是中国最大的城市之一|Shànghǎi shì Zhōngguó zuì dà de chéngshì zhī yī}. Az {之一|zhī yī} mindig a főnév <b>után</b> áll: {他是我最好的朋友之一|tā shì wǒ zuì hǎo de péngyou zhī yī} „ő az egyik legjobb barátom".',
      examples: [
        { zh: '{上海|Shàng·hǎi}{是|shì}{中国|Zhōng·guó}{最|zuì}{大|dà}{的|de}{城市|chéng·shì}{之一|zhī·yī}。', hu: 'Sanghaj Kína egyik legnagyobb városa.' },
        { zh: '{这|zhè}{是|shì}{我|wǒ}{最|zuì}{喜欢|xǐ·huan}{的|de}{电影|diàn·yǐng}{之一|zhī·yī}。', hu: 'Ez az egyik kedvenc filmem.' }
      ],
      mistakes: [
        { bad: '{上海|Shàng·hǎi}{是|shì}{之一|zhī·yī}{中国|Zhōng·guó}{最|zuì}{大|dà}{的|de}{城市|chéng·shì}。', good: '{上海|Shàng·hǎi}{是|shì}{中国|Zhōng·guó}{最|zuì}{大|dà}{的|de}{城市|chéng·shì}{之一|zhī·yī}。', why: 'Az {之一|zhī yī} a főnév után áll.' }
      ]
    }
  ],
  phrases: [
    { zh: '{欢迎|huān·yíng}{你|nǐ}{来|lái}！', hu: 'Isten hozott!' },
    { zh: '{以后|yǐ·hòu}{我们|wǒ·men}{就|jiù}{是|shì}{同事|tóng·shì}{了|le}。', hu: 'Mostantól kollégák vagyunk.' },
    { zh: '{我|wǒ}{带|dài}{你|nǐ}{去|qù}。', hu: 'Elviszlek.' },
    { zh: '{慢慢|màn·màn}{就|jiù}{习惯|xí·guàn}{了|le}。', hu: 'Idővel megszokod.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{不仅|bù·jǐn}', pinyin: 'bùjǐn', hu: 'nemcsak' },
        { zh: '{而且|ér·qiě}', pinyin: 'érqiě', hu: 'hanem … is; ráadásul' },
        { zh: '{既|jì}', pinyin: 'jì', hu: 'is …, is … (jì … yòu …)' },
        { zh: '{尤其|yóu·qí}', pinyin: 'yóuqí', hu: 'különösen, főleg' },
        { zh: '{挺|tǐng}', pinyin: 'tǐng', hu: 'elég, egész (beszélt nyelvi)' },
        { zh: '{之一|zhī·yī}', pinyin: 'zhī yī', hu: 'az egyik' },
        { zh: '{同事|tóng·shì}', pinyin: 'tóngshì', hu: 'kolléga' },
        { zh: '{办公室|bàn·gōng·shì}', pinyin: 'bàngōngshì', hu: 'iroda' },
        { zh: '{经理|jīng·lǐ}', pinyin: 'jīnglǐ', hu: 'vezető, menedzser' },
        { zh: '{习惯|xí·guàn}', pinyin: 'xíguàn', hu: 'megszokik; szokás' },
        { zh: '{城市|chéng·shì}', pinyin: 'chéngshì', hu: 'város' },
        { zh: '{有名|yǒu·míng}', pinyin: 'yǒumíng', hu: 'híres' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{广州|Guǎng·zhōu}', pinyin: 'Guǎngzhōu', hu: 'Kanton (Guangzhou)' },
        { zh: '{贸易|mào·yì}', pinyin: 'màoyì', hu: 'kereskedelem' },
        { zh: '{欢迎|huān·yíng}', pinyin: 'huānyíng', hu: 'üdvözöl; isten hozott' },
        { zh: '{幽默|yōu·mò}', pinyin: 'yōumò', hu: 'vicces, humoros' }
      ] }
  ],
  culture: [
    { title: 'Sanghaj, a „tenger fölötti" város', text: 'A {上海|Shànghǎi} név szó szerint „a tenger fölött": a város a Jangce torkolatánál fekszik. A Huangpu folyó partján, a {外滩|Wàitān} (Bund) sétányon a 20. század eleji európai bankpaloták állnak, a túlparton, {浦东|Pǔdōng} negyedben a felhőkarcolók.' },
    { title: 'Sanghaji beszéd', text: 'A sanghajiak egymás közt gyakran a helyi {上海话|Shànghǎihuà} nyelvjárást beszélik, amely annyira eltér a pekingitől, hogy egy északi kínai sem érti. Az irodákban és az iskolákban viszont a köznyelv, a {普通话|pǔtōnghuà} szól.' }
  ],
  reading: {
    title: '{新|xīn}{的|de}{开始|kāi·shǐ}', titleHu: 'Új kezdet',
    text: [
      { zh: '{安娜|Ān·nà}{在|zài}{北京|Běi·jīng}{学|xué}{了|le}{两|liǎng}{年|nián}{汉语|Hàn·yǔ}，{现在|xiàn·zài}{在|zài}{上海|Shàng·hǎi}{的|de}{一|yì}{家|jiā}{贸易|mào·yì}{公司|gōng·sī}{工作|gōng·zuò}。', hu: 'Anna két évig tanult kínait Pekingben, most egy sanghaji kereskedelmi cégnél dolgozik.' },
      { zh: '{这|zhè}{家|jiā}{公司|gōng·sī}{不仅|bù·jǐn}{很|hěn}{大|dà}，{而且|ér·qiě}{很|hěn}{有名|yǒu·míng}。', hu: 'Ez a cég nemcsak nagy, hanem híres is.' },
      { zh: '{她|tā}{的|de}{同事|tóng·shì}{周杰|Zhōu Jié}{既|jì}{热情|rè·qíng}{又|yòu}{幽默|yōu·mò}，{第一|dì·yī}{天|tiān}{就|jiù}{带|dài}{她|tā}{认识|rèn·shi}{了|le}{很|hěn}{多|duō}{人|rén}。', hu: 'Kollégája, Zhou Jie kedves is, vicces is: már az első napon sok emberrel megismertette.', par: true },
      { zh: '{安娜|Ān·nà}{觉得|jué·de}{上海|Shàng·hǎi}{挺|tǐng}{好|hǎo}{的|de}，{尤其|yóu·qí}{是|shì}{这儿|zhèr}{的|de}{地铁|dì·tiě}，{又|yòu}{快|kuài}{又|yòu}{方便|fāng·biàn}。', hu: 'Anna szerint Sanghaj egész jó hely, főleg a metró, ami gyors és kényelmes.' },
      { zh: '{不过|bú·guò}{她|tā}{有点儿|yǒu diǎnr}{担心|dān·xīn}{这儿|zhèr}{的|de}{夏天|xià·tiān}，{听说|tīng·shuō}{非常|fēi·cháng}{热|rè}。', hu: 'Kicsit aggódik viszont a nyár miatt: úgy hallotta, nagyon meleg.', par: true }
    ],
    words: [ { zh: '{担心|dān·xīn}', hu: 'aggódik' } ],
    questions: [
      { q: 'Hol dolgozik most Anna?', a: 'egy sanghaji kereskedelmi cégnél', wrong: ['egy pekingi egyetemen', 'egy kantoni bankban', 'egy sanghaji iskolában'], why: '{在上海的一家贸易公司工作|zài Shànghǎi de yì jiā màoyì gōngsī gōngzuò}.' },
      { q: 'Milyen a cég?', a: 'nagy és híres', wrong: ['kicsi, de híres', 'nagy, de nem ismert', 'új és kicsi'], why: '{不仅很大，而且很有名|bùjǐn hěn dà, érqiě hěn yǒumíng}.' },
      { q: 'Milyen Zhou Jie?', a: 'kedves és vicces', wrong: ['szigorú és csendes', 'fáradt és ideges', 'fiatal és félénk'], why: '{既热情又幽默|jì rèqíng yòu yōumò}.' },
      { q: 'Mitől tart Anna?', a: 'a sanghaji nyártól', wrong: ['a metrótól', 'az új kollégáktól', 'a sanghaji tél hidegétől'], why: '{她有点儿担心这儿的夏天|tā yǒudiǎnr dānxīn zhèr de xiàtiān}.' }
    ]
  },
  quiz: [
    { q: '„A cégnek nemcsak Sanghajban van irodája, hanem Pekingben is."', a: '{公司|gōng·sī}{不仅|bù·jǐn}{在|zài}{上海|Shàng·hǎi}{有|yǒu}{办公室|bàn·gōng·shì}，{而且|ér·qiě}{在|zài}{北京|Běi·jīng}{也|yě}{有|yǒu}。', wrong: ['{公司|gōng·sī}{而且|ér·qiě}{在|zài}{上海|Shàng·hǎi}{有|yǒu}{办公室|bàn·gōng·shì}，{不仅|bù·jǐn}{在|zài}{北京|Běi·jīng}{也|yě}{有|yǒu}。', '{公司|gōng·sī}{在|zài}{上海|Shàng·hǎi}{有|yǒu}{办公室|bàn·gōng·shì}{不仅|bù·jǐn}，{在|zài}{北京|Běi·jīng}{而且|ér·qiě}{有|yǒu}。', '{不仅|bù·jǐn}{公司|gōng·sī}{在|zài}{上海|Shàng·hǎi}，{而且|ér·qiě}{有|yǒu}{北京|Běi·jīng}{办公室|bàn·gōng·shì}{也|yě}。'], why: '{不仅|bùjǐn} …，{而且|érqiě} … {也|yě} ….', point: 1 },
    { q: 'Hová kerül a {不仅|bùjǐn}, ha a két tagmondat alanya ugyanaz?', a: 'az alany után, az állítmány elé', wrong: ['az alany elé, a mondat elejére', 'a mondat legvégére', 'a második tagmondat elejére'], why: '{他不仅会说汉语，而且会写|tā bùjǐn huì shuō Hànyǔ, érqiě huì xiě}.', point: 1 },
    { q: 'Mit jelent?', zh: '{她|tā}{不仅|bù·jǐn}{会|huì}{说|shuō}{汉语|Hàn·yǔ}，{而且|ér·qiě}{还|hái}{会|huì}{写|xiě}{汉字|Hàn·zì}。', a: 'Nemcsak beszél kínaiul, hanem írásjegyeket is tud írni.', wrong: ['Beszél kínaiul, de írásjegyeket nem tud írni.', 'Nem beszél kínaiul, csak írásjegyeket ír.', 'Kínaiul tanul, és írásjegyeket gyakorol.'], why: '{不仅|bùjǐn} … {而且还|érqiě hái} ….', point: 1 },
    { q: '„A metró kényelmes is, olcsó is."', a: '{地铁|dì·tiě}{既|jì}{方便|fāng·biàn}{又|yòu}{便宜|pián·yi}。', wrong: ['{地铁|dì·tiě}{既|jì}{方便|fāng·biàn}{但是|dàn·shì}{便宜|pián·yi}。', '{地铁|dì·tiě}{方便|fāng·biàn}{既|jì}{便宜|pián·yi}{又|yòu}。', '{既|jì}{地铁|dì·tiě}{又|yòu}{方便|fāng·biàn}{便宜|pián·yi}。'], why: '{既|jì} + mn., {又|yòu} + mn.', point: 2 },
    { q: 'Melyik szó illik a hiányzó helyre? {他|tā}{既|jì}{是|shì}{我|wǒ}{的|de}{老师|lǎo·shī}，___{是|shì}{我|wǒ}{的|de}{朋友|péng·you}。', a: '{也|yě}', wrong: ['{而|ér}', '{就|jiù}', '{才|cái}'], why: '{既|jì} … {也|yě} / {又|yòu} ….', point: 2 },
    { q: 'Mit jelent: {这件衣服既好看又舒服|zhè jiàn yīfu jì hǎokàn yòu shūfu}。', a: 'Ez a ruha csinos is, kényelmes is.', wrong: ['Ez a ruha csinos, de nem kényelmes.', 'Ez a ruha se nem csinos, se nem kényelmes.', 'Ez a ruha kényelmesebb, mint a másik.'], why: '{既|jì} … {又|yòu} … „is…, is…".', point: 2 },
    { q: '„Nem bírom a meleget, főleg nyáron."', a: '{我|wǒ}{怕|pà}{热|rè}，{尤其|yóu·qí}{是|shì}{夏天|xià·tiān}。', wrong: ['{我|wǒ}{怕|pà}{热|rè}，{夏天|xià·tiān}{是|shì}{尤其|yóu·qí}。', '{尤其|yóu·qí}{我|wǒ}{怕|pà}{热|rè}{是|shì}{夏天|xià·tiān}。', '{我|wǒ}{尤其|yóu·qí}{夏天|xià·tiān}{怕|pà}{是|shì}{热|rè}。'], why: '…，{尤其是|yóuqí shì} + kiemelt rész.', point: 3 },
    { q: 'Mit jelent a {尤其|yóuqí}?', a: 'különösen, főleg', wrong: ['egyáltalán nem', 'talán, esetleg', 'ugyanúgy, mint'], why: '{尤其喜欢游泳|yóuqí xǐhuan yóuyǒng} „különösen szeret úszni".', point: 3 },
    { q: 'Mit jelent: {你们的办公室挺漂亮的|nǐmen de bàngōngshì tǐng piàoliang de}！', a: 'Egész szép az irodátok!', wrong: ['Nem túl szép az irodátok.', 'Szépíteni kellene az irodátokat.', 'Az irodátok a legszebb a városban.'], why: '{挺|tǐng} … {的|de} „elég, egész".', point: 4 },
    { q: '„Elég jó." — melyik a helyes szórend?', a: '{挺|tǐng}{好|hǎo}{的|de}。', wrong: ['{好|hǎo}{挺|tǐng}{的|de}。', '{的|de}{挺|tǐng}{好|hǎo}。', '{挺|tǐng}{的|de}{好|hǎo}。'], why: '{挺|tǐng} + mn. + {的|de}.', point: 4 },
    { q: '„Sanghaj Kína egyik legnagyobb városa."', a: '{上海|Shàng·hǎi}{是|shì}{中国|Zhōng·guó}{最|zuì}{大|dà}{的|de}{城市|chéng·shì}{之一|zhī·yī}。', wrong: ['{上海|Shàng·hǎi}{是|shì}{之一|zhī·yī}{中国|Zhōng·guó}{最|zuì}{大|dà}{的|de}{城市|chéng·shì}。', '{上海|Shàng·hǎi}{是|shì}{中国|Zhōng·guó}{一|yí}{个|ge}{最|zuì}{大|dà}{城市|chéng·shì}{之一|zhī·yī}{的|de}。', '{之一|zhī·yī}{上海|Shàng·hǎi}{是|shì}{中国|Zhōng·guó}{最|zuì}{大|dà}{的|de}{城市|chéng·shì}。'], why: 'Főnév + {之一|zhī yī}.', point: 5 },
    { q: 'Mit jelent: {他是我最好的朋友之一|tā shì wǒ zuì hǎo de péngyou zhī yī}。', a: 'Ő az egyik legjobb barátom.', wrong: ['Ő az egyetlen barátom.', 'Ő a legjobb barátom.', 'Nincs nála jobb barátom.'], why: '{之一|zhī yī} „az egyik".', point: 5 },
    { q: 'Mit jelent a {同事|tóngshì}?', a: 'kolléga', wrong: ['osztálytárs', 'szomszéd', 'főnök'], why: '{我们是同事|wǒmen shì tóngshì} „kollégák vagyunk".' },
    { q: 'Mit jelent: {我还不习惯这儿的天气|wǒ hái bù xíguàn zhèr de tiānqì}。', a: 'Még nem szoktam meg az itteni időjárást.', wrong: ['Nem szeretem az itteni időjárást.', 'Már megszoktam az itteni időjárást.', 'Nem tudom, milyen itt az időjárás.'], why: '{习惯|xíguàn} „megszokik".' },
    { q: 'Mit jelent az {办公室|bàngōngshì}?', a: 'iroda', wrong: ['tárgyaló', 'étkezde', 'könyvtár'], why: '{在办公室工作|zài bàngōngshì gōngzuò} „irodában dolgozik".' },
    { q: 'Mit jelent az {经理|jīnglǐ}?', a: 'vezető, menedzser', wrong: ['ügyfél', 'titkár', 'tolmács'], why: '{我带你去见经理|wǒ dài nǐ qù jiàn jīnglǐ}.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 4 · 2. LECKE — 无论 / 不管…都…, 合适 · 适合, 稍微…一点儿, 光, 任何 · 所有
   ════════════════════════════════════════════════════ */
{
  id: 'l52', no: 52, badge: '2', kicker: 'HSK 4 · 2. lecke', label: 'HSK 4 · 2. lecke',
  title: 'Lakást bérelek — akármilyen…, mindenképp…',
  lead: 'Lakást keresel ingatlanossal: feltételt szabsz, ami mindenképp érvényes (不管大不大，都要离地铁站近), megmondod, mi illik hozzád (很适合我), egy kicsit alkudsz (稍微便宜一点儿), szűkítesz (光房租就…), és általánosítasz (任何问题 · 所有的家具).',
  cando: [
    'Elmondod, hogy a feltételtől függetlenül mi igaz: 无论 / 不管 + kérdő alak + 都….',
    'Megkülönbözteted a 合适 melléknevet és az 适合 igét.',
    'Udvariasan tompítasz: 稍微 + mn. + 一点儿.',
    'Használod a 光 („csak; már maga a…"), a 任何 és a 所有 szót.'
  ],
  intro: [
    'Anna egy hétig szállodában lakott, most saját lakást keres. Egy ingatlanos, Li úr mutat neki egy kis lakást a metró közelében.',
    'Ebben a leckében olyan feltételt fogalmazol meg, amely mindenképp érvényes: „akár nagy, akár kicsi" ({不管大不大|bùguǎn dà bu dà}), „akármilyen elfoglalt" ({无论多忙|wúlùn duō máng}) — a második részben mindig {都|dōu} áll.'
  ],
  dialogue: {
    title: 'Lakásnézés',
    scene: 'Szombat délelőtt. Anna és az ingatlanos, Li úr egy kis lakásban.',
    lines: [
      { who: 'Li úr', zh: '{您|nín}{想|xiǎng}{租|zū}{什么样|shén·me yàng}{的|de}{房子|fáng·zi}？', hu: 'Milyen lakást szeretne bérelni?' },
      { who: 'Anna', zh: '{我|wǒ}{一|yí}{个|ge}{人|rén}{住|zhù}，{不用|bú yòng}{太|tài}{大|dà}。{不管|bù·guǎn}{房子|fáng·zi}{大|dà}{不|bu}{大|dà}，{都|dōu}{要|yào}{离|lí}{地铁站|dì·tiě·zhàn}{近|jìn}。', hu: 'Egyedül fogok lakni, nem kell túl nagy. Akár nagy, akár kicsi, közel legyen a metróhoz.' },
      { who: 'Li úr', zh: '{这|zhè}{个|ge}{怎么样|zěn·me·yàng}？{走|zǒu}{到|dào}{地铁站|dì·tiě·zhàn}{只|zhǐ}{要|yào}{五|wǔ}{分钟|fēn·zhōng}，{很|hěn}{适合|shì·hé}{上班|shàng bān}{的|de}{人|rén}。', hu: 'Mit szól ehhez? A metró csak öt perc gyalog, ideális annak, aki dolgozni jár.' },
      { who: 'Anna', zh: '{房子|fáng·zi}{不错|bú cuò}，{不过|bú·guò}{房租|fáng·zū}{有点儿|yǒu diǎnr}{贵|guì}。{能|néng}{稍微|shāo·wēi}{便宜|pián·yi}{一点儿|yì diǎnr}{吗|ma}？', hu: 'Szép lakás, de a lakbér kicsit drága. Lehetne valamivel olcsóbb?' },
      { who: 'Li úr', zh: '{我|wǒ}{帮|bāng}{您|nín}{问问|wèn·wen}{房东|fáng·dōng}。{不过|bú·guò}{光|guāng}{这|zhè}{个|ge}{位置|wèi·zhì}{就|jiù}{值|zhí}{这|zhè}{个|ge}{价格|jià·gé}{了|le}。', hu: 'Megkérdezem a tulajdonost. De már maga a fekvése megéri ezt az árat.' },
      { who: 'Anna', zh: '{那|nà}{家具|jiā·jù}{呢|ne}？{都|dōu}{是|shì}{新|xīn}{的|de}{吗|ma}？', hu: 'És a bútorok? Mind újak?' },
      { who: 'Li úr', zh: '{所有|suǒ·yǒu}{的|de}{家具|jiā·jù}{都|dōu}{是|shì}{去年|qù·nián}{买|mǎi}{的|de}。{您|nín}{有|yǒu}{任何|rèn·hé}{问题|wèn·tí}{都|dōu}{可以|kě·yǐ}{给|gěi}{我|wǒ}{打|dǎ}{电话|diàn·huà}。', hu: 'Az összes bútort tavaly vették. Bármi kérdése van, nyugodtan hívjon.' },
      { who: 'Anna', zh: '{这|zhè}{个|ge}{房子|fáng·zi}{对|duì}{我|wǒ}{很|hěn}{合适|hé·shì}，{我|wǒ}{就|jiù}{租|zū}{这|zhè}{个|ge}{吧|ba}。', hu: 'Ez a lakás pont megfelel nekem, ezt bérelem ki.' }
    ],
    notes: [
      'A {租|zū} „bérel", a {房租|fángzū} „lakbér", a {房东|fángdōng} „a lakás tulajdonosa, főbérlő".',
      'A {什么样|shénmeyàng} „milyen (fajta)": {什么样的房子|shénmeyàng de fángzi} „milyen lakás".',
      'A {值|zhí} „ér, megér": {值这个价格|zhí zhège jiàgé} „megéri ezt az árat".'
    ]
  },
  points: [
    {
      title: '{无论|wúlùn} · {不管|bùguǎn} … {都|dōu} …', sub: 'akár …, akár …; akármi(lyen) …, mindig …',
      pattern: '{无论|wú·lùn} / {不管|bù·guǎn} + kérdő alak，(A) + {都|dōu} + …',
      body: 'A feltétel itt nem számít: bármi legyen is, az eredmény ugyanaz. A {无论|wúlùn} (választékos) vagy a {不管|bùguǎn} (beszélt nyelvi) után <b>kérdő alak</b> áll — kérdőszó, igen-nem forma vagy {还是|háishi} —, a második részben pedig {都|dōu}: {不管房子大不大，都要离地铁站近|bùguǎn fángzi dà bu dà, dōu yào lí dìtiězhàn jìn} „akár nagy a lakás, akár nem, közel legyen a metróhoz", {无论谁来，我都欢迎|wúlùn shéi lái, wǒ dōu huānyíng} „akárki jön, szívesen látom".',
      more: [
        'A {无论|wúlùn} után nem állhat egyszerű kijelentés: *{不管房子大|bùguǎn fángzi dà}. Kell a kérdő alak: {大不大|dà bu dà}, {多大|duō dà}, {大还是小|dà háishi xiǎo}.'
      ],
      examples: [
        { zh: '{不管|bù·guǎn}{房子|fáng·zi}{大|dà}{不|bu}{大|dà}，{都|dōu}{要|yào}{离|lí}{地铁站|dì·tiě·zhàn}{近|jìn}。', hu: 'Akár nagy a lakás, akár nem, közel legyen a metróhoz.' },
        { zh: '{无论|wú·lùn}{工作|gōng·zuò}{多|duō}{忙|máng}，{他|tā}{每天|měi tiān}{都|dōu}{给|gěi}{妈妈|mā·ma}{打|dǎ}{电话|diàn·huà}。', hu: 'Akármilyen elfoglalt, minden nap felhívja az anyját.' }
      ],
      mistakes: [
        { bad: '{不管|bù·guǎn}{下|xià}{雨|yǔ}，{我们|wǒ·men}{都|dōu}{去|qù}。', good: '{不管|bù·guǎn}{下|xià}{不|bu}{下|xià}{雨|yǔ}，{我们|wǒ·men}{都|dōu}{去|qù}。', why: 'A {不管|bùguǎn} után kérdő alak kell (igen-nem forma).' }
      ]
    },
    {
      title: '{合适|héshì} · {适合|shìhé}', sub: 'megfelelő · megfelel valakinek',
      pattern: 'A + ({对|duì} + B) + ({很|hěn}) {合适|hé·shì} · A + {适合|shì·hé} + B',
      body: 'Mindkettő „illik, megfelel", de a nyelvtanuk más. A {合适|héshì} <b>melléknév</b>: {这个房子很合适|zhège fángzi hěn héshì} „ez a lakás megfelelő", {大小正合适|dàxiǎo zhèng héshì} „a mérete épp jó". Az {适合|shìhé} <b>ige</b>, tárgya van: {这个房子很适合上班的人|zhège fángzi hěn shìhé shàngbān de rén} „ez a lakás ideális a dolgozóknak".',
      tables: [
        { caption: 'Melléknév vagy ige?',
          head: ['', 'Szófaj', 'Példa'],
          rows: [
            ['{合适|hé·shì}', 'melléknév', '{这|zhè}{双|shuāng}{鞋|xié}{很|hěn}{合适|hé·shì}。'],
            ['{适合|shì·hé}', 'ige (tárggyal)', '{这|zhè}{双|shuāng}{鞋|xié}{很|hěn}{适合|shì·hé}{你|nǐ}。']
          ] }
      ],
      examples: [
        { zh: '{这|zhè}{个|ge}{房子|fáng·zi}{很|hěn}{适合|shì·hé}{上班|shàng bān}{的|de}{人|rén}。', hu: 'Ez a lakás ideális azoknak, akik dolgozni járnak.' },
        { zh: '{这|zhè}{个|ge}{房子|fáng·zi}{对|duì}{我|wǒ}{很|hěn}{合适|hé·shì}。', hu: 'Ez a lakás pont megfelel nekem.' }
      ],
      mistakes: [
        { bad: '{这|zhè}{件|jiàn}{衣服|yī·fu}{很|hěn}{合适|hé·shì}{你|nǐ}。', good: '{这|zhè}{件|jiàn}{衣服|yī·fu}{很|hěn}{适合|shì·hé}{你|nǐ}。', why: 'Tárggyal az ige kell: {适合|shìhé}.' }
      ]
    },
    {
      title: '{稍微|shāowēi} … {一点儿|yìdiǎnr}', sub: 'egy kicsit, valamivel',
      pattern: '{稍微|shāo·wēi} + mn. / ige + {一点儿|yì diǎnr} / {一下|yí xià}',
      body: 'A {稍微|shāowēi} „egy kicsit, valamivel" udvariasan tompít; a melléknév vagy ige után {一点儿|yìdiǎnr} vagy {一下|yíxià} áll: {能稍微便宜一点儿吗|néng shāowēi piányi yìdiǎnr ma}？ „Lehetne valamivel olcsóbb?", {请稍微等一下|qǐng shāowēi děng yíxià} „kérem, várjon egy kicsit".',
      examples: [
        { zh: '{能|néng}{稍微|shāo·wēi}{便宜|pián·yi}{一点儿|yì diǎnr}{吗|ma}？', hu: 'Lehetne valamivel olcsóbb?' },
        { zh: '{请|qǐng}{稍微|shāo·wēi}{等|děng}{一下|yí xià}，{经理|jīng·lǐ}{马上|mǎ·shàng}{来|lái}。', hu: 'Kérem, várjon egy kicsit, a vezető mindjárt jön.' }
      ]
    },
    {
      title: '{光|guāng}', sub: 'csak; már maga a …',
      pattern: '{光|guāng} + ige … · {光|guāng} + főnév + {就|jiù} …',
      body: 'A {光|guāng} beszélt nyelvi „csak": {光说不做|guāng shuō bú zuò} „csak beszél, nem csinál", {他光喝水，不吃饭|tā guāng hē shuǐ, bù chī fàn} „csak vizet iszik, nem eszik". Főnév előtt, {就|jiù}-val azt jelenti: „már maga a … is": {光房租就要五千块|guāng fángzū jiù yào wǔqiān kuài} „már maga a lakbér ötezer jüan".',
      examples: [
        { zh: '{光|guāng}{这|zhè}{个|ge}{位置|wèi·zhì}{就|jiù}{值|zhí}{这|zhè}{个|ge}{价格|jià·gé}{了|le}。', hu: 'Már maga a fekvése megéri ezt az árat.' },
        { zh: '{别|bié}{光|guāng}{说|shuō}，{快|kuài}{做|zuò}{吧|ba}！', hu: 'Ne csak beszélj, csináld már!' }
      ]
    },
    {
      title: '{任何|rènhé} · {所有|suǒyǒu}', sub: 'bármely · az összes',
      pattern: '{任何|rèn·hé} + főnév + {都|dōu} … · {所有|suǒ·yǒu}({的|de}) + főnév + {都|dōu} …',
      body: 'A {任何|rènhé} „bármely(ik), akármilyen": {有任何问题，都可以给我打电话|yǒu rènhé wèntí, dōu kěyǐ gěi wǒ dǎ diànhuà} „bármi kérdése van, hívjon nyugodtan". A {所有|suǒyǒu} „az összes": {所有的家具都是新的|suǒyǒu de jiājù dōu shì xīn de} „az összes bútor új". Mindkettő után rendszerint {都|dōu} áll; tagadva a {任何|rènhé} „semmilyen": {我没有任何问题|wǒ méiyǒu rènhé wèntí} „semmi kérdésem nincs".',
      examples: [
        { zh: '{您|nín}{有|yǒu}{任何|rèn·hé}{问题|wèn·tí}{都|dōu}{可以|kě·yǐ}{给|gěi}{我|wǒ}{打|dǎ}{电话|diàn·huà}。', hu: 'Bármi kérdése van, nyugodtan hívjon.' },
        { zh: '{所有|suǒ·yǒu}{的|de}{家具|jiā·jù}{都|dōu}{是|shì}{去年|qù·nián}{买|mǎi}{的|de}。', hu: 'Az összes bútort tavaly vették.' }
      ]
    }
  ],
  phrases: [
    { zh: '{您|nín}{想|xiǎng}{租|zū}{什么样|shén·me yàng}{的|de}{房子|fáng·zi}？', hu: 'Milyen lakást szeretne bérelni?' },
    { zh: '{能|néng}{稍微|shāo·wēi}{便宜|pián·yi}{一点儿|yì diǎnr}{吗|ma}？', hu: 'Lehetne valamivel olcsóbb?' },
    { zh: '{我|wǒ}{帮|bāng}{您|nín}{问问|wèn·wen}。', hu: 'Megkérdezem Önnek.' },
    { zh: '{就|jiù}{这|zhè}{个|ge}{吧|ba}。', hu: 'Legyen ez.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{无论|wú·lùn}', pinyin: 'wúlùn', hu: 'akár…, akármi(lyen) (is)' },
        { zh: '{不管|bù·guǎn}', pinyin: 'bùguǎn', hu: 'mindegy, hogy …; akár …' },
        { zh: '{合适|hé·shì}', pinyin: 'héshì', hu: 'megfelelő' },
        { zh: '{适合|shì·hé}', pinyin: 'shìhé', hu: 'megfelel valakinek' },
        { zh: '{稍微|shāo·wēi}', pinyin: 'shāowēi', hu: 'egy kicsit, valamivel' },
        { zh: '{光|guāng}', pinyin: 'guāng', hu: 'csak; már maga a …' },
        { zh: '{任何|rèn·hé}', pinyin: 'rènhé', hu: 'bármely; (tagadva) semmilyen' },
        { zh: '{所有|suǒ·yǒu}', pinyin: 'suǒyǒu', hu: 'az összes, minden' },
        { zh: '{租|zū}', pinyin: 'zū', hu: 'bérel' },
        { zh: '{房租|fáng·zū}', pinyin: 'fángzū', hu: 'lakbér' },
        { zh: '{房东|fáng·dōng}', pinyin: 'fángdōng', hu: 'főbérlő, a lakás tulajdonosa' },
        { zh: '{家具|jiā·jù}', pinyin: 'jiājù', hu: 'bútor' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{中介|zhōng·jiè}', pinyin: 'zhōngjiè', hu: 'ingatlanos, közvetítő' },
        { zh: '{地铁站|dì·tiě·zhàn}', pinyin: 'dìtiězhàn', hu: 'metróállomás' },
        { zh: '{位置|wèi·zhì}', pinyin: 'wèizhì', hu: 'fekvés, elhelyezkedés' },
        { zh: '{价格|jià·gé}', pinyin: 'jiàgé', hu: 'ár' }
      ] }
  ],
  culture: [
    { title: 'Albérlet ingatlanossal', text: 'A nagyvárosokban a lakásbérlés szinte mindig {中介|zhōngjiè} (ingatlanos) révén megy. Szokásos a {押一付三|yā yī fù sān}: egy havi kaució és három havi lakbér előre. A közvetítő díja gyakran egy havi lakbér.' },
    { title: 'Közel a metróhoz', text: 'Sanghajban a lakás árát leginkább a metrótól mért távolság dönti el. A hirdetésekben gyakori a {地铁房|dìtiěfáng} „metrós lakás" kifejezés: legfeljebb tízperces séta a legközelebbi állomásig.' }
  ],
  reading: {
    title: '{找|zhǎo}{房子|fáng·zi}', titleHu: 'Lakáskeresés',
    text: [
      { zh: '{来|lái}{上海|Shàng·hǎi}{以后|yǐ·hòu}，{安娜|Ān·nà}{先|xiān}{在|zài}{公司|gōng·sī}{附近|fù·jìn}{的|de}{酒店|jiǔ·diàn}{住|zhù}{了|le}{一|yí}{个|ge}{星期|xīng·qī}。', hu: 'Sanghajba érkezése után Anna egy hétig egy szállodában lakott a cég közelében.' },
      { zh: '{她|tā}{想|xiǎng}{租|zū}{一|yí}{个|ge}{小|xiǎo}{房子|fáng·zi}，{不管|bù·guǎn}{房子|fáng·zi}{新|xīn}{不|bu}{新|xīn}，{都|dōu}{要|yào}{离|lí}{地铁站|dì·tiě·zhàn}{近|jìn}。', hu: 'Kis lakást akart bérelni; mindegy, hogy új-e, csak legyen közel a metróhoz.' },
      { zh: '{中介|zhōng·jiè}{带|dài}{她|tā}{看|kàn}{了|le}{三|sān}{个|ge}{房子|fáng·zi}，{第三|dì sān}{个|ge}{最|zuì}{合适|hé·shì}。', hu: 'Az ingatlanos három lakást mutatott meg neki, a harmadik volt a legmegfelelőbb.', par: true },
      { zh: '{这|zhè}{个|ge}{房子|fáng·zi}{离|lí}{地铁站|dì·tiě·zhàn}{只有|zhǐ yǒu}{五|wǔ}{分钟|fēn·zhōng}，{所有|suǒ·yǒu}{的|de}{家具|jiā·jù}{都|dōu}{很|hěn}{新|xīn}。', hu: 'Ez a lakás csak öt percre van a metrótól, és az összes bútor új.' },
      { zh: '{房租|fáng·zū}{稍微|shāo·wēi}{贵|guì}{了|le}{一点儿|yì diǎnr}，{但是|dàn·shì}{房东|fáng·dōng}{同意|tóng·yì}{每|měi}{个|ge}{月|yuè}{便宜|pián·yi}{两百|liǎng bǎi}{块|kuài}。', hu: 'A lakbér kicsit drágább volt, de a tulajdonos beleegyezett, hogy havonta kétszáz jüannal olcsóbban adja.', par: true }
    ],
    words: [ { zh: '{酒店|jiǔ·diàn}', hu: 'szálloda' } ],
    questions: [
      { q: 'Hol lakott Anna az első héten?', a: 'egy szállodában a cég közelében', wrong: ['egy kolléga lakásán', 'a cég irodájában', 'egy barátnőjénél Pekingben'], why: '{在公司附近的酒店住了一个星期|zài gōngsī fùjìn de jiǔdiàn zhù le yí ge xīngqī}.' },
      { q: 'Mi volt Anna legfontosabb feltétele?', a: 'hogy közel legyen a metróhoz', wrong: ['hogy új legyen a lakás', 'hogy nagy legyen a lakás', 'hogy legyen erkélye'], why: '{不管房子新不新，都要离地铁站近|bùguǎn fángzi xīn bu xīn, dōu yào lí dìtiězhàn jìn}.' },
      { q: 'Hány lakást nézett meg?', a: 'hármat', wrong: ['kettőt', 'ötöt', 'egyet'], why: '{看了三个房子|kàn le sān ge fángzi}.' },
      { q: 'Miben egyezett bele a tulajdonos?', a: 'havonta kétszáz jüannal olcsóbban adja', wrong: ['új bútort vesz bele', 'ingyen adja az első hónapot', 'kifesti a lakást'], why: '{每个月便宜两百块|měi ge yuè piányi liǎngbǎi kuài}.' }
    ]
  },
  quiz: [
    { q: '„Akár nagy a lakás, akár nem, közel legyen a metróhoz."', a: '{不管|bù·guǎn}{房子|fáng·zi}{大|dà}{不|bu}{大|dà}，{都|dōu}{要|yào}{离|lí}{地铁站|dì·tiě·zhàn}{近|jìn}。', wrong: ['{不管|bù·guǎn}{房子|fáng·zi}{很|hěn}{大|dà}，{都|dōu}{要|yào}{离|lí}{地铁站|dì·tiě·zhàn}{近|jìn}。', '{房子|fáng·zi}{大|dà}{不|bu}{大|dà}{不管|bù·guǎn}，{离|lí}{地铁站|dì·tiě·zhàn}{要|yào}{近|jìn}{都|dōu}。', '{不管|bù·guǎn}{房子|fáng·zi}{大|dà}{不|bu}{大|dà}，{就|jiù}{要|yào}{离|lí}{地铁站|dì·tiě·zhàn}{远|yuǎn}。'], why: '{不管|bùguǎn} + kérdő alak, … {都|dōu} ….', point: 1 },
    { q: 'Mi áll a {无论|wúlùn} / {不管|bùguǎn} után?', a: 'kérdő alak (kérdőszó vagy igen-nem forma)', wrong: ['egyszerű kijelentő mondat', 'csak egy főnév, ige nélkül', 'tagadó mondat a {不|bù} szóval'], why: '{不管大不大|bùguǎn dà bu dà}, {无论谁|wúlùn shéi}.', point: 1 },
    { q: 'Mit jelent?', zh: '{无论|wú·lùn}{谁|shéi}{来|lái}，{我|wǒ}{都|dōu}{欢迎|huān·yíng}。', a: 'Akárki jön, szívesen látom.', wrong: ['Senki sem jön, pedig várom.', 'Ha ő jön, nem látom szívesen.', 'Nem tudom, ki jön, de félek tőle.'], why: '{无论|wúlùn} + kérdőszó, … {都|dōu} ….', point: 1 },
    { q: '„Ez a ruha jól áll neked." — melyik a helyes?', a: '{这|zhè}{件|jiàn}{衣服|yī·fu}{很|hěn}{适合|shì·hé}{你|nǐ}。', wrong: ['{这|zhè}{件|jiàn}{衣服|yī·fu}{很|hěn}{合适|hé·shì}{你|nǐ}。', '{这|zhè}{件|jiàn}{衣服|yī·fu}{适合|shì·hé}{很|hěn}{你|nǐ}。', '{你|nǐ}{很|hěn}{适合|shì·hé}{这|zhè}{件|jiàn}{合适|hé·shì}。'], why: 'Tárggyal az ige: {适合|shìhé}.', point: 2 },
    { q: 'Melyik melléknév (tárgy nélkül áll)?', a: '{合适|hé·shì}', wrong: ['{适合|shì·hé}', '{租|zū}', '{欢迎|huān·yíng}'], why: '{这个房子很合适|zhège fángzi hěn héshì}.', point: 2 },
    { q: 'Mit jelent: {这个房子很适合上班的人|zhège fángzi hěn shìhé shàngbān de rén}。', a: 'Ez a lakás ideális azoknak, akik dolgozni járnak.', wrong: ['Ez a lakás túl messze van a munkahelytől.', 'Ebben a lakásban sokan dolgoznak.', 'A lakásban irodát is ki lehet alakítani.'], why: '{适合|shìhé} + tárgy.', point: 2 },
    { q: '„Lehetne valamivel olcsóbb?"', a: '{能|néng}{稍微|shāo·wēi}{便宜|pián·yi}{一点儿|yì diǎnr}{吗|ma}？', wrong: ['{能|néng}{一点儿|yì diǎnr}{稍微|shāo·wēi}{便宜|pián·yi}{吗|ma}？', '{能|néng}{便宜|pián·yi}{稍微|shāo·wēi}{吗|ma}{一点儿|yì diǎnr}？', '{稍微|shāo·wēi}{能|néng}{一点儿|yì diǎnr}{便宜|pián·yi}{吗|ma}？'], why: '{稍微|shāowēi} + mn. + {一点儿|yìdiǎnr}.', point: 3 },
    { q: 'Mi áll a {稍微|shāowēi} + melléknév után?', a: '{一点儿|yìdiǎnr} vagy {一下|yíxià}', wrong: ['{极了|jí le}', '{得很|de hěn}', '{死了|sǐ le}'], why: 'A {稍微|shāowēi} tompít, nem fokoz.', point: 3 },
    { q: 'Mit jelent: {光房租就要五千块|guāng fángzū jiù yào wǔqiān kuài}。', a: 'Már maga a lakbér ötezer jüan.', wrong: ['A lakbér csak ötszáz jüan.', 'A lakbért ötezer jüannal emelték.', 'A lakbér és a rezsi együtt ötszáz.'], why: '{光|guāng} + főnév + {就|jiù} „már maga a …".', point: 4 },
    { q: 'Mit jelent: {别光说，快做吧|bié guāng shuō, kuài zuò ba}！', a: 'Ne csak beszélj, csináld már!', wrong: ['Ne beszélj, menj aludni!', 'Beszélj gyorsabban!', 'Ne mondd el senkinek!'], why: '{光|guāng} „csak".', point: 4 },
    { q: '„Bármi kérdése van, hívjon nyugodtan."', a: '{您|nín}{有|yǒu}{任何|rèn·hé}{问题|wèn·tí}{都|dōu}{可以|kě·yǐ}{给|gěi}{我|wǒ}{打|dǎ}{电话|diàn·huà}。', wrong: ['{您|nín}{有|yǒu}{问题|wèn·tí}{任何|rèn·hé}，{都|dōu}{可以|kě·yǐ}{打|dǎ}{电话|diàn·huà}{给|gěi}{我|wǒ}{吗|ma}。', '{任何|rèn·hé}{您|nín}{有|yǒu}{问题|wèn·tí}，{可以|kě·yǐ}{都|dōu}{打|dǎ}{电话|diàn·huà}。', '{您|nín}{都|dōu}{有|yǒu}{任何|rèn·hé}，{问题|wèn·tí}{给|gěi}{我|wǒ}{可以|kě·yǐ}{打|dǎ}。'], why: '{任何|rènhé} + főnév + {都|dōu} ….', point: 5 },
    { q: 'Mit jelent: {我没有任何问题|wǒ méiyǒu rènhé wèntí}。', a: 'Semmi kérdésem nincs.', wrong: ['Minden kérdésemre van válasz.', 'Sok kérdésem van.', 'Nincs időm kérdezni.'], why: 'Tagadva {任何|rènhé} „semmilyen".', point: 5 },
    { q: '„Az összes bútor új."', a: '{所有|suǒ·yǒu}{的|de}{家具|jiā·jù}{都|dōu}{是|shì}{新|xīn}{的|de}。', wrong: ['{家具|jiā·jù}{所有|suǒ·yǒu}{的|de}{是|shì}{都|dōu}{新|xīn}。', '{所有|suǒ·yǒu}{家具|jiā·jù}{新|xīn}{的|de}{都|dōu}{是|shì}。', '{都|dōu}{所有|suǒ·yǒu}{的|de}{家具|jiā·jù}{新|xīn}{是|shì}。'], why: '{所有的|suǒyǒu de} + főnév + {都|dōu} ….', point: 5 },
    { q: 'Mit jelent a {房东|fángdōng}?', a: 'a lakás tulajdonosa', wrong: ['albérlő, lakó', 'a szomszéd', 'a házmester'], why: '{我帮您问问房东|wǒ bāng nín wènwen fángdōng}.' },
    { q: 'Mit jelent a {租|zū}?', a: 'bérel', wrong: ['elad', 'épít', 'kifest'], why: '{租房子|zū fángzi} „lakást bérel".' },
    { q: 'Mit jelent a {家具|jiājù}?', a: 'bútor', wrong: ['háztartási gép', 'szerszám', 'függöny'], why: '{所有的家具都是新的|suǒyǒu de jiājù dōu shì xīn de}.' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 4 · 3. LECKE — 按照, 根据, 通过, 进行, 由
   ════════════════════════════════════════════════════ */
{
  id: 'l53', no: 53, badge: '3', kicker: 'HSK 4 · 3. lecke', label: 'HSK 4 · 3. lecke',
  title: 'Az első értekezlet — a terv szerint',
  lead: 'Értekezleten veszel részt: a terv szerint haladtok (按照计划), adatokra hivatkozol (根据去年的数据), megmondod, minek a révén (通过电子邮件), hivatalos cselekvést említesz (进行讨论), és kiosztod a felelősséget (由安娜负责).',
  cando: [
    'Szabály vagy terv szerint cselekszel: 按照….',
    'Adatra, tényre hivatkozol: 根据….',
    'Megmondod, minek a révén történik valami: 通过….',
    'Hivatalos stílusban beszélsz (进行 + cselekvésnév), és megnevezed a felelőst: 由 + valaki + ige.'
  ],
  intro: [
    'Anna első hetén Chen igazgató értekezletet tart: a cég egy magyar partnerrel kezd közös munkát, és ki kell osztani a feladatokat.',
    'A munkahelyi beszédben gyakoriak a választékos elöljárók: {按照|ànzhào} „szerint (szabály, terv)", {根据|gēnjù} „alapján (adat, tény)", {通过|tōngguò} „révén, útján". A {进行|jìnxíng} és a {由|yóu} a hivatalos stílus jelei.'
  ],
  dialogue: {
    title: 'Hétfői értekezlet',
    scene: 'Hétfő reggel kilenc óra a tárgyalóban: Chen igazgató, Zhou Jie és Anna.',
    lines: [
      { who: 'Chen igazgató', zh: '{今天|jīn·tiān}{我们|wǒ·men}{讨论|tǎo·lùn}{一下|yí xià}{和|hé}{匈牙利|Xiōng·yá·lì}{公司|gōng·sī}{的|de}{合作|hé·zuò}。', hu: 'Ma megbeszéljük az együttműködést a magyar céggel.' },
      { who: 'Zhou Jie', zh: '{根据|gēn·jù}{去年|qù·nián}{的|de}{数据|shù·jù}，{匈牙利|Xiōng·yá·lì}{客户|kè·hù}{最|zuì}{喜欢|xǐ·huan}{我们|wǒ·men}{的|de}{茶叶|chá·yè}。', hu: 'A tavalyi adatok alapján a magyar ügyfelek a teánkat szeretik a legjobban.' },
      { who: 'Chen igazgató', zh: '{很|hěn}{好|hǎo}。{按照|àn·zhào}{计划|jì·huà}，{下|xià}{个|ge}{月|yuè}{我们|wǒ·men}{要|yào}{和|hé}{他们|tā·men}{进行|jìn·xíng}{第一|dì·yī}{次|cì}{讨论|tǎo·lùn}。', hu: 'Rendben. A terv szerint jövő hónapban tartjuk velük az első megbeszélést.' },
      { who: 'Anna', zh: '{我|wǒ}{可以|kě·yǐ}{先|xiān}{通过|tōng·guò}{电子邮件|diàn zǐ yóu jiàn}{跟|gēn}{他们|tā·men}{联系|lián·xì}。', hu: 'Előbb e-mailben felvehetem velük a kapcsolatot.' },
      { who: 'Chen igazgató', zh: '{太|tài}{好|hǎo}{了|le}。{那|nà}{翻译|fān·yì}{的|de}{工作|gōng·zuò}{就|jiù}{由|yóu}{你|nǐ}{负责|fù·zé}{吧|ba}。', hu: 'Nagyszerű. Akkor a fordítás a te feladatod lesz.' },
      { who: 'Zhou Jie', zh: '{会议|huì·yì}{的|de}{时间|shí·jiān}{和|hé}{地点|dì·diǎn}{由|yóu}{我|wǒ}{来|lái}{安排|ān·pái}。', hu: 'Az időpontot és a helyszínt én intézem.' },
      { who: 'Chen igazgató', zh: '{好|hǎo}。{大家|dà·jiā}{按照|àn·zhào}{这|zhè}{个|ge}{计划|jì·huà}{做|zuò}，{有|yǒu}{问题|wèn·tí}{马上|mǎ·shàng}{告诉|gào·su}{我|wǒ}。', hu: 'Jó. Mindenki e szerint a terv szerint dolgozik; ha gond van, azonnal szóljatok.' }
    ],
    notes: [
      'A {讨论|tǎolùn} „megbeszél, megvitat", a {合作|hézuò} „együttműködés", a {客户|kèhù} „ügyfél".',
      'A {负责|fùzé} „felel valamiért": {谁负责|shéi fùzé}？ „Ki a felelős?"',
      'Az {安排|ānpái} „megszervez, beoszt; program": {时间由我来安排|shíjiān yóu wǒ lái ānpái} „az időpontot én intézem".'
    ]
  },
  points: [
    {
      title: '{按照|ànzhào}', sub: '(szabály, terv) szerint',
      pattern: '{按照|àn·zhào} + szabály / terv / szokás + …',
      body: 'Az {按照|ànzhào} azt mondja meg, mihez igazodik a cselekvés: szabályhoz, tervhez, szokáshoz, utasításhoz. {按照计划，下个月进行第一次讨论|ànzhào jìhuà, xià ge yuè jìnxíng dì yī cì tǎolùn} „a terv szerint jövő hónapban tartjuk az első megbeszélést", {请按照规定做|qǐng ànzhào guīdìng zuò} „kérem, a szabály szerint járjon el". Állhat a mondat elején vagy az alany után.',
      examples: [
        { zh: '{按照|àn·zhào}{计划|jì·huà}，{下|xià}{个|ge}{月|yuè}{我们|wǒ·men}{要|yào}{和|hé}{他们|tā·men}{见面|jiàn miàn}。', hu: 'A terv szerint jövő hónapban találkozunk velük.' },
        { zh: '{大家|dà·jiā}{按照|àn·zhào}{这|zhè}{个|ge}{计划|jì·huà}{做|zuò}。', hu: 'Mindenki e szerint a terv szerint dolgozik.' }
      ]
    },
    {
      title: '{根据|gēnjù}', sub: '(adat, tény) alapján',
      pattern: '{根据|gēn·jù} + adat / tény / tapasztalat，…',
      body: 'A {根据|gēnjù} arra utal, amiből következtetünk: adatra, hírre, tapasztalatra. {根据去年的数据|gēnjù qùnián de shùjù} „a tavalyi adatok alapján", {根据天气预报，明天会下雨|gēnjù tiānqì yùbào, míngtiān huì xià yǔ} „az előrejelzés alapján holnap esni fog". Az {按照|ànzhào} szabályt követ, a {根据|gēnjù} forrásra támaszkodik; a „terv szerint" inkább {按照|ànzhào}, az „adatok alapján" inkább {根据|gēnjù}.',
      tables: [
        { caption: 'Szabály vagy forrás?',
          head: ['Szó', 'Mire utal?', 'Példa'],
          rows: [
            ['{按照|àn·zhào}', 'szabály, terv, utasítás', '{按照|àn·zhào}{规定|guī·dìng}'],
            ['{根据|gēn·jù}', 'adat, tény, forrás', '{根据|gēn·jù}{调查|diào·chá}']
          ] }
      ],
      examples: [
        { zh: '{根据|gēn·jù}{去年|qù·nián}{的|de}{数据|shù·jù}，{客户|kè·hù}{最|zuì}{喜欢|xǐ·huan}{我们|wǒ·men}{的|de}{茶叶|chá·yè}。', hu: 'A tavalyi adatok alapján az ügyfelek a teánkat szeretik a legjobban.' },
        { zh: '{根据|gēn·jù}{天气|tiān·qì}{预报|yù·bào}，{明天|míng·tiān}{会|huì}{下|xià}{雨|yǔ}。', hu: 'Az előrejelzés alapján holnap esni fog.' }
      ]
    },
    {
      title: '{通过|tōngguò}', sub: 'révén, útján; átmegy (vizsgán)',
      pattern: '{通过|tōng·guò} + eszköz / módszer，… · {通过|tōng·guò} + vizsga',
      body: 'Elöljáróként azt mondja meg, minek a révén történik valami: {通过电子邮件跟他们联系|tōngguò diànzǐ yóujiàn gēn tāmen liánxì} „e-mailen keresztül veszem fel velük a kapcsolatot", {通过朋友，我认识了她|tōngguò péngyou, wǒ rènshi le tā} „egy barátom révén ismertem meg". Igeként „átmegy, sikeresen teljesít": {他通过了考试|tā tōngguò le kǎoshì} „átment a vizsgán".',
      examples: [
        { zh: '{我|wǒ}{可以|kě·yǐ}{先|xiān}{通过|tōng·guò}{电子邮件|diàn zǐ yóu jiàn}{跟|gēn}{他们|tā·men}{联系|lián·xì}。', hu: 'Előbb e-mailben felvehetem velük a kapcsolatot.' },
        { zh: '{她|tā}{通过|tōng·guò}{了|le}{这|zhè}{次|cì}{考试|kǎo shì}。', hu: 'Átment ezen a vizsgán.' }
      ]
    },
    {
      title: '{进行|jìnxíng}', sub: '(hivatalos) végez, tart',
      pattern: '{进行|jìn·xíng} + kétszótagú cselekvésnév',
      body: 'A {进行|jìnxíng} hivatalos stílusban „végrehajt, lefolytat"; utána <b>kétszótagú</b> cselekvést jelentő szó áll, tárgy nélkül: {进行讨论|jìnxíng tǎolùn} „megbeszélést tart", {进行调查|jìnxíng diàochá} „felmérést végez", {进行比赛|jìnxíng bǐsài} „versenyt rendez". Egyszótagú igével nem áll: *{进行看|jìnxíng kàn}. Hétköznapi beszédben egyszerűen az igét mondjuk: {我们讨论一下|wǒmen tǎolùn yíxià}.',
      examples: [
        { zh: '{下|xià}{个|ge}{月|yuè}{我们|wǒ·men}{要|yào}{和|hé}{他们|tā·men}{进行|jìn·xíng}{第一|dì·yī}{次|cì}{讨论|tǎo·lùn}。', hu: 'Jövő hónapban tartjuk velük az első megbeszélést.' },
        { zh: '{学校|xué·xiào}{对|duì}{学生|xué·sheng}{进行|jìn·xíng}{了|le}{一|yí}{次|cì}{调查|diào·chá}。', hu: 'Az iskola felmérést végzett a diákok között.' }
      ],
      mistakes: [
        { bad: '{我们|wǒ·men}{进行|jìn·xíng}{看|kàn}{一下|yí xià}。', good: '{我们|wǒ·men}{看|kàn}{一下|yí xià}。', why: 'A {进行|jìnxíng} után kétszótagú cselekvésnév áll; egyszerű igével nem használjuk.' }
      ]
    },
    {
      title: '{由|yóu} + valaki + ige', sub: 'valaki által (a felelős)',
      pattern: 'feladat + {由|yóu} + személy + ({来|lái}) + ige',
      body: 'A {由|yóu} megnevezi, <b>ki a felelős</b> valamiért: {翻译的工作由你负责|fānyì de gōngzuò yóu nǐ fùzé} „a fordítás a te feladatod", {时间由我来安排|shíjiān yóu wǒ lái ānpái} „az időpontot én intézem". A feladat áll elöl, a végző a {由|yóu} után. Nem szenvedő szerkezet, mint a {被|bèi}: nincs benne kellemetlen történés, csak a munka elosztása.',
      examples: [
        { zh: '{翻译|fān·yì}{的|de}{工作|gōng·zuò}{就|jiù}{由|yóu}{你|nǐ}{负责|fù·zé}{吧|ba}。', hu: 'A fordítás akkor a te feladatod lesz.' },
        { zh: '{会议|huì·yì}{的|de}{时间|shí·jiān}{和|hé}{地点|dì·diǎn}{由|yóu}{我|wǒ}{来|lái}{安排|ān·pái}。', hu: 'Az értekezlet időpontját és helyét én intézem.' }
      ]
    }
  ],
  phrases: [
    { zh: '{我们|wǒ·men}{讨论|tǎo·lùn}{一下|yí xià}。', hu: 'Beszéljük meg.' },
    { zh: '{这|zhè}{件|jiàn}{事|shì}{由|yóu}{我|wǒ}{负责|fù·zé}。', hu: 'Ezért én felelek.' },
    { zh: '{有|yǒu}{问题|wèn·tí}{马上|mǎ·shàng}{告诉|gào·su}{我|wǒ}。', hu: 'Ha gond van, azonnal szólj.' },
    { zh: '{一切|yí qiè}{按|àn}{计划|jì·huà}{进行|jìn·xíng}。', hu: 'Minden a terv szerint halad.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{按照|àn·zhào}', pinyin: 'ànzhào', hu: 'szerint (szabály, terv)' },
        { zh: '{根据|gēn·jù}', pinyin: 'gēnjù', hu: 'alapján; alap' },
        { zh: '{通过|tōng·guò}', pinyin: 'tōngguò', hu: 'révén; átmegy (vizsgán)' },
        { zh: '{进行|jìn·xíng}', pinyin: 'jìnxíng', hu: 'végez, tart (hivatalos)' },
        { zh: '{由|yóu}', pinyin: 'yóu', hu: 'által (a felelős)' },
        { zh: '{负责|fù·zé}', pinyin: 'fùzé', hu: 'felel valamiért' },
        { zh: '{讨论|tǎo·lùn}', pinyin: 'tǎolùn', hu: 'megbeszél, megvitat' },
        { zh: '{合作|hé·zuò}', pinyin: 'hézuò', hu: 'együttműködés' },
        { zh: '{联系|lián·xì}', pinyin: 'liánxì', hu: 'kapcsolatba lép; kapcsolat' },
        { zh: '{安排|ān·pái}', pinyin: 'ānpái', hu: 'megszervez; program' },
        { zh: '{翻译|fān·yì}', pinyin: 'fānyì', hu: 'fordít; fordító' },
        { zh: '{地点|dì·diǎn}', pinyin: 'dìdiǎn', hu: 'helyszín' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{客户|kè·hù}', pinyin: 'kèhù', hu: 'ügyfél' },
        { zh: '{数据|shù·jù}', pinyin: 'shùjù', hu: 'adat' },
        { zh: '{匈牙利|Xiōng·yá·lì}', pinyin: 'Xiōngyálì', hu: 'Magyarország' },
        { zh: '{会议|huì·yì}', pinyin: 'huìyì', hu: 'értekezlet' }
      ] }
  ],
  culture: [
    { title: 'Értekezlet kínai módra', text: 'A kínai cégeknél az értekezleten ({开会|kāihuì}) általában a rangidős vezető beszél elsőként és utolsóként. A fiatalabb kollégák ritkán mondanak nyíltan ellent a főnöknek a többiek előtt; a kifogásokat inkább utána, négyszemközt hozzák szóba.' },
    { title: 'WeChat a munkában', text: 'Kínában a munkahelyi kapcsolattartás nagy része nem e-mailen, hanem a {微信|Wēixìn} (WeChat) csoportjaiban zajlik. Külföldi partnerekkel viszont az e-mail ({电子邮件|diànzǐ yóujiàn}) a megszokott, hivatalosabb út.' }
  ],
  reading: {
    title: '{第一|dì·yī}{次|cì}{开会|kāi huì}', titleHu: 'Az első értekezlet',
    text: [
      { zh: '{星期一|xīng·qī·yī}{上午|shàng·wǔ}，{陈|Chén}{经理|jīng·lǐ}{开|kāi}{了|le}{一|yí}{个|ge}{会|huì}，{讨论|tǎo·lùn}{和|hé}{匈牙利|Xiōng·yá·lì}{公司|gōng·sī}{的|de}{合作|hé·zuò}。', hu: 'Hétfő délelőtt Chen igazgató értekezletet tartott, megbeszélték az együttműködést a magyar céggel.' },
      { zh: '{根据|gēn·jù}{去年|qù·nián}{的|de}{数据|shù·jù}，{匈牙利|Xiōng·yá·lì}{客户|kè·hù}{最|zuì}{喜欢|xǐ·huan}{他们|tā·men}{的|de}{茶叶|chá·yè}。', hu: 'A tavalyi adatok alapján a magyar ügyfelek a teájukat szeretik a legjobban.' },
      { zh: '{按照|àn·zhào}{计划|jì·huà}，{下|xià}{个|ge}{月|yuè}{两|liǎng}{家|jiā}{公司|gōng·sī}{要|yào}{进行|jìn·xíng}{第一|dì·yī}{次|cì}{讨论|tǎo·lùn}。', hu: 'A terv szerint jövő hónapban a két cég először ül le tárgyalni.', par: true },
      { zh: '{翻译|fān·yì}{的|de}{工作|gōng·zuò}{由|yóu}{安娜|Ān·nà}{负责|fù·zé}，{时间|shí·jiān}{和|hé}{地点|dì·diǎn}{由|yóu}{周杰|Zhōu Jié}{安排|ān·pái}。', hu: 'A fordításért Anna felel, az időpontot és a helyszínt Zhou Jie intézi.' },
      { zh: '{安娜|Ān·nà}{很|hěn}{高兴|gāo·xìng}，{因为|yīn·wèi}{她|tā}{可以|kě·yǐ}{通过|tōng·guò}{这|zhè}{个|ge}{工作|gōng·zuò}{认识|rèn·shi}{很|hěn}{多|duō}{人|rén}。', hu: 'Anna örül, mert ezen a munkán keresztül sok emberrel megismerkedhet.', par: true }
    ],
    words: [ { zh: '{开会|kāi huì}', hu: 'értekezletet tart' } ],
    questions: [
      { q: 'Miről szólt az értekezlet?', a: 'a magyar céggel való együttműködésről', wrong: ['egy új iroda megnyitásáról', 'a dolgozók fizetéséről', 'a nyári szabadságokról'], why: '{讨论和匈牙利公司的合作|tǎolùn hé Xiōngyálì gōngsī de hézuò}.' },
      { q: 'Mit szeretnek a magyar ügyfelek a legjobban?', a: 'a cég teáját', wrong: ['a cég porcelánját', 'a cég selymét', 'a cég kávéját'], why: '{最喜欢他们的茶叶|zuì xǐhuan tāmen de cháyè}.' },
      { q: 'Ki felel a fordításért?', a: 'Anna', wrong: ['Zhou Jie', 'Chen igazgató', 'egy magyar kolléga'], why: '{翻译的工作由安娜负责|fānyì de gōngzuò yóu Ānnà fùzé}.' },
      { q: 'Miért örül Anna?', a: 'mert sok emberrel megismerkedhet', wrong: ['mert kevesebb lesz a munkája', 'mert hazautazhat Magyarországra', 'mert előléptették'], why: '{可以通过这个工作认识很多人|kěyǐ tōngguò zhège gōngzuò rènshi hěn duō rén}.' }
    ]
  },
  quiz: [
    { q: '„A terv szerint jövő hónapban találkozunk velük."', a: '{按照|àn·zhào}{计划|jì·huà}，{下|xià}{个|ge}{月|yuè}{我们|wǒ·men}{和|hé}{他们|tā·men}{见面|jiàn miàn}。', wrong: ['{计划|jì·huà}{按照|àn·zhào}，{下|xià}{个|ge}{月|yuè}{我们|wǒ·men}{和|hé}{他们|tā·men}{见面|jiàn miàn}。', '{按照|àn·zhào}{下|xià}{个|ge}{月|yuè}，{我们|wǒ·men}{和|hé}{计划|jì·huà}{见面|jiàn miàn}{他们|tā·men}。', '{我们|wǒ·men}{见面|jiàn miàn}{和|hé}{他们|tā·men}{按照|àn·zhào}，{计划|jì·huà}{下|xià}{个|ge}{月|yuè}。'], why: '{按照|ànzhào} + terv, ….', point: 1 },
    { q: 'Mihez igazodik a cselekvés az {按照|ànzhào} után?', a: 'szabályhoz, tervhez, utasításhoz', wrong: ['egy pontos időponthoz', 'egy helyszínhez', 'egy tárgy színéhez'], why: '{按照计划|ànzhào jìhuà}, {按照规定|ànzhào guīdìng}.', point: 1 },
    { q: '„Az előrejelzés alapján holnap esni fog."', a: '{根据|gēn·jù}{天气|tiān·qì}{预报|yù·bào}，{明天|míng·tiān}{会|huì}{下|xià}{雨|yǔ}。', wrong: ['{天气|tiān·qì}{预报|yù·bào}{根据|gēn·jù}，{明天|míng·tiān}{下|xià}{雨|yǔ}{会|huì}。', '{根据|gēn·jù}{明天|míng·tiān}，{天气|tiān·qì}{预报|yù·bào}{会|huì}{下|xià}{雨|yǔ}。', '{明天|míng·tiān}{根据|gēn·jù}{会|huì}{下|xià}{雨|yǔ}{天气|tiān·qì}{预报|yù·bào}。'], why: '{根据|gēnjù} + forrás, ….', point: 2 },
    { q: 'Melyik illik a hiányzó helyre? ___{去年|qù·nián}{的|de}{数据|shù·jù}，{客户|kè·hù}{最|zuì}{喜欢|xǐ·huan}{茶叶|chá·yè}。', a: '{根据|gēn·jù}', wrong: ['{由|yóu}', '{进行|jìn·xíng}', '{对|duì}'], why: 'Adatra hivatkozunk: {根据|gēnjù}.', point: 2 },
    { q: '„E-mailben veszem fel velük a kapcsolatot."', a: '{我|wǒ}{通过|tōng·guò}{电子邮件|diàn zǐ yóu jiàn}{跟|gēn}{他们|tā·men}{联系|lián·xì}。', wrong: ['{通过|tōng·guò}{我|wǒ}{联系|lián·xì}{电子邮件|diàn zǐ yóu jiàn}{跟|gēn}{他们|tā·men}。', '{我|wǒ}{电子邮件|diàn zǐ yóu jiàn}{通过|tōng·guò}{他们|tā·men}{跟|gēn}{联系|lián·xì}。', '{我|wǒ}{跟|gēn}{通过|tōng·guò}{他们|tā·men}{联系|lián·xì}{电子邮件|diàn zǐ yóu jiàn}。'], why: '{通过|tōngguò} + eszköz + ige.', point: 3 },
    { q: 'Mit jelent: {他通过了考试|tā tōngguò le kǎoshì}。', a: 'Átment a vizsgán.', wrong: ['Megbukott a vizsgán.', 'Elhalasztotta a vizsgát.', 'Most tanul a vizsgára.'], why: 'Igeként {通过|tōngguò} „átmegy".', point: 3 },
    { q: 'Mit jelent: {通过朋友，我认识了她|tōngguò péngyou, wǒ rènshi le tā}。', a: 'Egy barátom révén ismertem meg.', wrong: ['A barátommal együtt ismertem meg.', 'Nem ismerem a barátját.', 'Ő mutatta be nekem a barátját.'], why: '{通过|tōngguò} „révén".', point: 3 },
    { q: 'Melyik helyes?', a: '{我们|wǒ·men}{进行|jìn·xíng}{讨论|tǎo·lùn}。', wrong: ['{我们|wǒ·men}{进行|jìn·xíng}{看|kàn}。', '{我们|wǒ·men}{进行|jìn·xíng}{吃|chī}{饭|fàn}。', '{我们|wǒ·men}{讨论|tǎo·lùn}{进行|jìn·xíng}{了|le}{吗|ma}。'], why: '{进行|jìnxíng} + kétszótagú cselekvésnév.', point: 4 },
    { q: 'Mi áll a {进行|jìnxíng} után?', a: 'kétszótagú cselekvésnév, pl. {讨论|tǎolùn}', wrong: ['egyszótagú ige, pl. {看|kàn}', 'személy, pl. {老师|lǎoshī}', 'helyszín, pl. {教室|jiàoshì}'], why: '{进行讨论|jìnxíng tǎolùn}, {进行调查|jìnxíng diàochá}.', point: 4 },
    { q: '„A fordítás a te feladatod (te felelsz érte)."', a: '{翻译|fān·yì}{的|de}{工作|gōng·zuò}{由|yóu}{你|nǐ}{负责|fù·zé}。', wrong: ['{翻译|fān·yì}{的|de}{工作|gōng·zuò}{被|bèi}{你|nǐ}{负责|fù·zé}{了|le}。', '{由|yóu}{翻译|fān·yì}{的|de}{工作|gōng·zuò}{你|nǐ}{负责|fù·zé}。', '{你|nǐ}{负责|fù·zé}{由|yóu}{翻译|fān·yì}{的|de}{工作|gōng·zuò}。'], why: 'Feladat + {由|yóu} + személy + ige.', point: 5 },
    { q: 'Mit jelent: {时间由我来安排|shíjiān yóu wǒ lái ānpái}。', a: 'Az időpontot én intézem.', wrong: ['Nincs időm intézkedni.', 'Az időpontot te intézed.', 'Az időpontot elhalasztom.'], why: '{由我来安排|yóu wǒ lái ānpái}.', point: 5 },
    { q: 'Miben más a {由|yóu}, mint a {被|bèi}?', a: 'a feladat felelősét nevezi meg', wrong: ['ugyanazt jelenti, csak régies', 'csak múlt időben használható', 'csak tárgyak után állhat'], why: 'A {由|yóu} munkaelosztás, nem kellemetlen történés.', point: 5 },
    { q: 'Mit jelent a {负责|fùzé}?', a: 'felel valamiért', wrong: ['lemond valamiről', 'elfelejt valamit', 'fizet valamiért'], why: '{由你负责|yóu nǐ fùzé} „te felelsz érte".' },
    { q: 'Mit jelent a {讨论|tǎolùn}?', a: 'megbeszél, megvitat', wrong: ['veszekszik', 'beszédet mond', 'eltitkol'], why: '{我们讨论一下|wǒmen tǎolùn yíxià}.' },
    { q: 'Mit jelent a {合作|hézuò}?', a: 'együttműködés', wrong: ['verseny', 'szerződésbontás', 'kirándulás'], why: '{和匈牙利公司的合作|hé Xiōngyálì gōngsī de hézuò}.' },
    { q: 'Mit jelent a {联系|liánxì}?', a: 'kapcsolatba lép', wrong: ['elköltözik', 'elbúcsúzik', 'tanácsot ad'], why: '{跟他们联系|gēn tāmen liánxì}.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 4 · 4. LECKE — 尽管…还是 / 可是, 却, 而, 并不 · 并没有, 实在
   ════════════════════════════════════════════════════ */
{
  id: 'l54', no: 54, badge: '4', kicker: 'HSK 4 · 4. lecke', label: 'HSK 4 · 4. lecke',
  title: 'Vacsora a kollégákkal — bár…, mégis…',
  lead: 'Vacsorázol a kollégákkal: elmondod, mi történt valami ellenére (尽管很辣，她还是吃了很多), váratlan ellentétet jelzel (他却…), szembeállítasz (而), cáfolsz (我并不怕辣), és nyomatékosítasz (实在太好吃了).',
  cando: [
    'Megengedő mondatot alkotsz: 尽管…，还是 / 可是….',
    'Váratlan ellentétet fejezel ki a 却 szóval (az alany után).',
    'Két dolgot szembeállítasz a 而 szóval.',
    'Cáfolsz egy feltevést (并不 / 并没有), és nyomatékosítasz (实在).'
  ],
  intro: [
    'Péntek este a csapat egy szecsuáni étterembe megy vacsorázni. Anna még nem szokott hozzá a csípős ételekhez — de nem akar kimaradni semmiből.',
    'Ebben a leckében ellentéteket fejezel ki: „bár…, mégis…" ({尽管|jǐnguǎn} … {还是|háishi}), „mégis, viszont" ({却|què}), „míg…, addig…" ({而|ér}), és cáfolsz: „egyáltalán nem" ({并不|bìng bù}).'
  ],
  dialogue: {
    title: 'Szecsuáni vacsora',
    scene: 'Péntek este egy szecsuáni étteremben: Anna, Zhou Jie és Wang Li.',
    lines: [
      { who: 'Wang Li', zh: '{安娜|Ān·nà}，{这|zhè}{个|ge}{菜|cài}{很|hěn}{辣|là}，{你|nǐ}{能|néng}{吃|chī}{吗|ma}？', hu: 'Anna, ez az étel nagyon csípős, bírod?' },
      { who: 'Anna', zh: '{我|wǒ}{并|bìng}{不|bú}{怕|pà}{辣|là}，{只是|zhǐ·shì}{还|hái}{不|bú}{太|tài}{习惯|xí·guàn}。', hu: 'Egyáltalán nem félek a csípőstől, csak még nem nagyon szoktam meg.' },
      { who: 'Zhou Jie', zh: '{尽管|jǐn·guǎn}{很|hěn}{辣|là}，{她|tā}{还是|hái·shi}{吃|chī}{了|le}{很|hěn}{多|duō}，{真|zhēn}{厉害|lì·hai}！', hu: 'Bár nagyon csípős, mégis sokat evett — ügyes!' },
      { who: 'Anna', zh: '{这|zhè}{家|jiā}{的|de}{菜|cài}{实在|shí·zài}{太|tài}{好吃|hǎo·chī}{了|le}。{不过|bú·guò}{周杰|Zhōu Jié}，{你|nǐ}{怎么|zěn·me}{不|bù}{吃|chī}{呢|ne}？', hu: 'Ennek az étteremnek tényleg isteni a konyhája. De Zhou Jie, te miért nem eszel?' },
      { who: 'Wang Li', zh: '{他|tā}{是|shì}{四川|Sì·chuān}{人|rén}，{却|què}{一点儿|yì diǎnr}{辣|là}{也|yě}{不|bù}{能|néng}{吃|chī}！', hu: 'Szecsuáni, mégsem bírja a csípőset egy cseppet sem!' },
      { who: 'Zhou Jie', zh: '{我们|wǒ·men}{家|jiā}{的|de}{菜|cài}{都|dōu}{很|hěn}{清淡|qīng·dàn}，{而|ér}{我|wǒ}{同学|tóng·xué}{家|jiā}{天天|tiān·tiān}{吃|chī}{辣|là}。', hu: 'Nálunk otthon enyhe ételeket főztek, az osztálytársaim családjában viszont minden nap csípőset ettek.' },
      { who: 'Anna', zh: '{原来|yuán·lái}{是|shì}{这样|zhè·yàng}！{那|nà}{我|wǒ}{帮|bāng}{你|nǐ}{吃|chī}{吧|ba}！', hu: 'Szóval így áll a dolog! Akkor megeszem helyetted!' }
    ],
    notes: [
      'A {辣|là} „csípős", a {辣椒|làjiāo} „chili, csípős paprika".',
      'A {厉害|lìhai} dicséretként „ügyes, nagyszerű", máskor „erős, heves": {疼得厉害|téng de lìhai} „nagyon fáj".',
      'A {清淡|qīngdàn} „könnyű, enyhe (étel)": kevés olaj, kevés fűszer.'
    ]
  },
  points: [
    {
      title: '{尽管|jǐnguǎn} … {还是|háishi} / {可是|kěshì} …', sub: 'bár …, mégis …',
      pattern: '{尽管|jǐn·guǎn} + ellenkező tény，(A) + {还是|hái·shi} / {可是|kě·shì} / {但是|dàn·shì} + …',
      body: 'A {尽管|jǐnguǎn} „bár, noha" egy tényt enged meg, amely ellenére mégis más történik: {尽管很辣，她还是吃了很多|jǐnguǎn hěn là, tā háishi chī le hěn duō} „bár nagyon csípős, mégis sokat evett". Hasonlít a {虽然|suīrán} … {但是|dànshì}-hoz; a {尽管|jǐnguǎn} kicsit erősebb, választékosabb. A második részben {还是|háishi} „mégis", {可是|kěshì} vagy {但是|dànshì} „de" áll.',
      examples: [
        { zh: '{尽管|jǐn·guǎn}{很|hěn}{辣|là}，{她|tā}{还是|hái·shi}{吃|chī}{了|le}{很|hěn}{多|duō}。', hu: 'Bár nagyon csípős, mégis sokat evett.' },
        { zh: '{尽管|jǐn·guǎn}{工作|gōng·zuò}{很|hěn}{累|lèi}，{可是|kě·shì}{他|tā}{很|hěn}{开心|kāi·xīn}。', hu: 'Bár fárasztó a munka, mégis boldog.' }
      ],
      mistakes: [
        { bad: '{尽管|jǐn·guǎn}{很|hěn}{辣|là}，{所以|suǒ·yǐ}{她|tā}{吃|chī}{了|le}{很|hěn}{多|duō}。', good: '{尽管|jǐn·guǎn}{很|hěn}{辣|là}，{她|tā}{还是|hái·shi}{吃|chī}{了|le}{很|hěn}{多|duō}。', why: 'A {尽管|jǐnguǎn} megengedés, nem ok: a párja {还是|háishi} / {可是|kěshì}, nem {所以|suǒyǐ}.' }
      ]
    },
    {
      title: '{却|què}', sub: 'mégis, viszont (váratlan ellentét)',
      pattern: 'A + {却|què} + állítmány',
      body: 'A {却|què} váratlan, a várakozással ellentétes fordulatot jelez: {他是四川人，却一点儿辣也不能吃|tā shì Sìchuān rén, què yìdiǎnr là yě bù néng chī} „szecsuáni, mégsem bírja a csípőset". Határozószó, ezért az alany <b>után</b>, az ige előtt áll — nem a tagmondat elején, mint a {但是|dànshì}. Gyakran együtt is járnak: {但是他却……|dànshì tā què …}.',
      examples: [
        { zh: '{他|tā}{是|shì}{四川|Sì·chuān}{人|rén}，{却|què}{一点儿|yì diǎnr}{辣|là}{也|yě}{不|bù}{能|néng}{吃|chī}。', hu: 'Szecsuáni, mégsem bírja a csípőset egy cseppet sem.' },
        { zh: '{外面|wài·miàn}{很|hěn}{冷|lěng}，{房间|fáng·jiān}{里|li}{却|què}{很|hěn}{暖和|nuǎn·huo}。', hu: 'Kint hideg van, a szobában viszont meleg.' }
      ],
      mistakes: [
        { bad: '{外面|wài·miàn}{很|hěn}{冷|lěng}，{却|què}{房间|fáng·jiān}{里|li}{很|hěn}{暖和|nuǎn·huo}。', good: '{外面|wài·miàn}{很|hěn}{冷|lěng}，{房间|fáng·jiān}{里|li}{却|què}{很|hěn}{暖和|nuǎn·huo}。', why: 'A {却|què} az alany után áll.' }
      ]
    },
    {
      title: '{而|ér}', sub: 'míg, viszont (szembeállítás)',
      pattern: 'A …，{而|ér} B …',
      body: 'A {而|ér} két dolgot állít szembe, választékos stílusban: {北方人爱吃面，而南方人爱吃米饭|běifāngrén ài chī miàn, ér nánfāngrén ài chī mǐfàn} „az északiak a tésztát szeretik, a déliek viszont a rizst". A tagmondat elején áll. (A {而|ér}-t más jelentésben már láttad: {不是…而是|bú shì ér shì}, {而且|érqiě}.)',
      examples: [
        { zh: '{我们|wǒ·men}{家|jiā}{的|de}{菜|cài}{都|dōu}{很|hěn}{清淡|qīng·dàn}，{而|ér}{我|wǒ}{同学|tóng·xué}{家|jiā}{天天|tiān·tiān}{吃|chī}{辣|là}。', hu: 'Nálunk enyhe ételeket főztek, az osztálytársam családja viszont minden nap csípőset evett.' },
        { zh: '{北方|běi·fāng}{人|rén}{爱|ài}{吃|chī}{面|miàn}，{而|ér}{南方|nán·fāng}{人|rén}{爱|ài}{吃|chī}{米饭|mǐ·fàn}。', hu: 'Az északiak a tésztát szeretik, a déliek viszont a rizst.' }
      ]
    },
    {
      title: '{并不|bìng bù} · {并没有|bìng méiyǒu}', sub: 'egyáltalán nem, valójában nem',
      pattern: 'A + {并|bìng} + {不|bù} / {没|méi}({有|yǒu}) + …',
      body: 'A {并|bìng} a tagadás elé kerül, és egy feltevést cáfol: „nem úgy van, ahogy gondolod". {我并不怕辣|wǒ bìng bú pà là} „egyáltalán nem félek a csípőstől", {他并没有生气|tā bìng méiyǒu shēngqì} „valójában nem haragudott meg". Csak tagadással áll.',
      examples: [
        { zh: '{我|wǒ}{并|bìng}{不|bú}{怕|pà}{辣|là}，{只是|zhǐ·shì}{还|hái}{不|bú}{太|tài}{习惯|xí·guàn}。', hu: 'Egyáltalán nem félek a csípőstől, csak még nem szoktam meg.' },
        { zh: '{这|zhè}{个|ge}{问题|wèn·tí}{并|bìng}{没有|méi·yǒu}{你|nǐ}{想|xiǎng}{的|de}{那么|nà·me}{难|nán}。', hu: 'Ez a kérdés egyáltalán nem olyan nehéz, mint gondolod.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{并|bìng}{怕|pà}{辣|là}。', good: '{我|wǒ}{并|bìng}{不|bú}{怕|pà}{辣|là}。', why: 'A {并|bìng} csak tagadással áll: {并不|bìng bù}, {并没有|bìng méiyǒu}.' }
      ]
    },
    {
      title: '{实在|shízài}', sub: 'tényleg, igazán',
      pattern: '{实在|shí·zài} + ({太|tài}) + mn. / ige …',
      body: 'A {实在|shízài} őszinte nyomatékot ad: {这家的菜实在太好吃了|zhè jiā de cài shízài tài hǎochī le} „ennek az étteremnek tényleg isteni a konyhája", {我实在吃不下了|wǒ shízài chī bu xià le} „tényleg nem bírok többet enni". Bocsánatkérésben is gyakori: {实在对不起|shízài duìbuqǐ} „igazán sajnálom".',
      examples: [
        { zh: '{这|zhè}{家|jiā}{的|de}{菜|cài}{实在|shí·zài}{太|tài}{好吃|hǎo·chī}{了|le}。', hu: 'Ennek az étteremnek tényleg isteni a konyhája.' },
        { zh: '{实在|shí·zài}{对不起|duì·bu·qǐ}，{我|wǒ}{来|lái}{晚|wǎn}{了|le}。', hu: 'Igazán sajnálom, hogy elkéstem.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{能|néng}{吃|chī}{辣|là}{吗|ma}？', hu: 'Bírod a csípőset?' },
    { zh: '{少|shǎo}{放|fàng}{点儿|diǎnr}{辣椒|là·jiāo}。', hu: 'Kevesebb chilit kérek bele.' },
    { zh: '{我|wǒ}{吃|chī}{饱|bǎo}{了|le}。', hu: 'Jóllaktam.' },
    { zh: '{干杯|gān bēi}！', hu: 'Egészségedre!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{尽管|jǐn·guǎn}', pinyin: 'jǐnguǎn', hu: 'bár, noha' },
        { zh: '{却|què}', pinyin: 'què', hu: 'mégis, viszont' },
        { zh: '{而|ér}', pinyin: 'ér', hu: 'míg, viszont; és' },
        { zh: '{并|bìng}', pinyin: 'bìng', hu: '(tagadás előtt) egyáltalán, valójában' },
        { zh: '{实在|shí·zài}', pinyin: 'shízài', hu: 'tényleg, igazán' },
        { zh: '{辣|là}', pinyin: 'là', hu: 'csípős' },
        { zh: '{辣椒|là·jiāo}', pinyin: 'làjiāo', hu: 'chili, csípős paprika' },
        { zh: '{只是|zhǐ·shì}', pinyin: 'zhǐshì', hu: 'csak (éppen)' },
        { zh: '{厉害|lì·hai}', pinyin: 'lìhai', hu: 'ügyes; erős, heves' },
        { zh: '{暖和|nuǎn·huo}', pinyin: 'nuǎnhuo', hu: 'meleg, kellemes' },
        { zh: '{北方|běi·fāng}', pinyin: 'běifāng', hu: 'észak (az ország része)' },
        { zh: '{南方|nán·fāng}', pinyin: 'nánfāng', hu: 'dél (az ország része)' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{清淡|qīng·dàn}', pinyin: 'qīngdàn', hu: 'könnyű, enyhe (étel)' },
        { zh: '{干杯|gān bēi}', pinyin: 'gān bēi', hu: 'egészségedre (koccintás)' },
        { zh: '{饱|bǎo}', pinyin: 'bǎo', hu: 'jóllakott' },
        { zh: '{奇怪|qí·guài}', pinyin: 'qíguài', hu: 'furcsa' }
      ] }
  ],
  culture: [
    { title: 'Szecsuáni ízek', text: 'A szecsuáni konyha jellegzetes íze a {麻辣|má là}: a {花椒|huā jiāo} (szecsuáni bors) zsibbasztó érzése és a chili csípőssége együtt. Híres fogásai a {麻婆豆腐|má pó dòu fu} és a {火锅|huǒ guō}, a forró leves, amelyben az asztalnál főzik meg a hozzávalókat.' },
    { title: 'Koccintás', text: 'Kínai vacsorán gyakran koccintanak: a {干杯|gān bēi} szó szerint „szárazra a poharat". Aki fiatalabb vagy alacsonyabb rangú, az a poharát koccintáskor kicsit lejjebb tartja, mint a másik — ezzel fejezi ki a tiszteletét.' }
  ],
  reading: {
    title: '{周五|zhōu·wǔ}{的|de}{晚饭|wǎn·fàn}', titleHu: 'A pénteki vacsora',
    text: [
      { zh: '{星期五|xīng·qī·wǔ}{晚上|wǎn·shang}，{安娜|Ān·nà}{和|hé}{同事们|tóng·shì·men}{去|qù}{了|le}{一|yì}{家|jiā}{四川|Sì·chuān}{饭馆|fàn·guǎn}。', hu: 'Péntek este Anna a kollégáival elment egy szecsuáni étterembe.' },
      { zh: '{这|zhè}{家|jiā}{的|de}{菜|cài}{很|hěn}{辣|là}，{尽管|jǐn·guǎn}{安娜|Ān·nà}{还|hái}{不|bú}{太|tài}{习惯|xí·guàn}，{她|tā}{还是|hái·shi}{吃|chī}{了|le}{很|hěn}{多|duō}。', hu: 'Az ételek nagyon csípősek voltak; bár Anna még nem szokott hozzá, mégis sokat evett.' },
      { zh: '{周杰|Zhōu Jié}{是|shì}{四川|Sì·chuān}{人|rén}，{却|què}{一点儿|yì diǎnr}{辣|là}{也|yě}{不|bù}{能|néng}{吃|chī}，{大家|dà·jiā}{都|dōu}{觉得|jué·de}{很|hěn}{奇怪|qí·guài}。', hu: 'Zhou Jie szecsuáni, mégsem bírja a csípőset — mindenki furcsállta.', par: true },
      { zh: '{原来|yuán·lái}{他|tā}{家|jiā}{做|zuò}{的|de}{菜|cài}{都|dōu}{很|hěn}{清淡|qīng·dàn}，{而|ér}{他|tā}{同学|tóng·xué}{家|jiā}{天天|tiān·tiān}{吃|chī}{辣|là}。', hu: 'Kiderült, hogy náluk otthon enyhe ételeket főztek, az osztálytársai családjában viszont minden nap csípőset ettek.' },
      { zh: '{最后|zuì·hòu}{安娜|Ān·nà}{说|shuō}：“{这|zhè}{家|jiā}{的|de}{菜|cài}{实在|shí·zài}{太|tài}{好吃|hǎo·chī}{了|le}，{下|xià}{次|cì}{我们|wǒ·men}{还|hái}{来|lái}！”', hu: 'Végül Anna azt mondta: „Ez a hely tényleg isteni, legközelebb is jövünk!"', par: true }
    ],
    words: [ { zh: '{奇怪|qí·guài}', hu: 'furcsa' } ],
    questions: [
      { q: 'Hová mentek pénteken este?', a: 'egy szecsuáni étterembe', wrong: ['egy kantoni étterembe', 'Zhou Jie lakására', 'egy pekingi kacsás étterembe'], why: '{去了一家四川饭馆|qù le yì jiā Sìchuān fànguǎn}.' },
      { q: 'Hogyan evett Anna?', a: 'bár nem szokott hozzá, sokat evett', wrong: ['alig evett, mert túl csípős volt', 'csak rizst evett', 'nem evett, mert nem volt éhes'], why: '{尽管还不太习惯，她还是吃了很多|jǐnguǎn hái bú tài xíguàn, tā háishi chī le hěn duō}.' },
      { q: 'Min csodálkozott mindenki?', a: 'hogy a szecsuáni Zhou Jie nem bírja a csípőset', wrong: ['hogy Anna szereti a csípőset', 'hogy az étterem olcsó', 'hogy Wang Li nem jött el'], why: '{周杰是四川人，却一点儿辣也不能吃|Zhōu Jié shì Sìchuān rén, què yìdiǎnr là yě bù néng chī}.' },
      { q: 'Mit mondott Anna a végén?', a: 'legközelebb is eljönnek', wrong: ['soha többé nem jön ide', 'legközelebb kantoni étterembe mennek', 'túl drága volt a vacsora'], why: '{下次我们还来|xià cì wǒmen hái lái}.' }
    ]
  },
  quiz: [
    { q: '„Bár nagyon csípős, mégis sokat evett."', a: '{尽管|jǐn·guǎn}{很|hěn}{辣|là}，{她|tā}{还是|hái·shi}{吃|chī}{了|le}{很|hěn}{多|duō}。', wrong: ['{尽管|jǐn·guǎn}{很|hěn}{辣|là}，{所以|suǒ·yǐ}{她|tā}{吃|chī}{了|le}{很|hěn}{多|duō}。', '{她|tā}{还是|hái·shi}{很|hěn}{辣|là}，{尽管|jǐn·guǎn}{吃|chī}{了|le}{很|hěn}{多|duō}。', '{尽管|jǐn·guǎn}{她|tā}{吃|chī}{了|le}{很|hěn}{多|duō}，{还是|hái·shi}{很|hěn}{辣|là}{吗|ma}。'], why: '{尽管|jǐnguǎn} …，{还是|háishi} ….', point: 1 },
    { q: 'Melyik szó NEM lehet a {尽管|jǐnguǎn} párja?', a: '{所以|suǒ·yǐ}', wrong: ['{还是|hái·shi}', '{可是|kě·shì}', '{但是|dàn·shì}'], why: 'A {尽管|jǐnguǎn} megengedés, nem ok.', point: 1 },
    { q: 'Mit jelent: {尽管工作很累，可是他很开心|jǐnguǎn gōngzuò hěn lèi, kěshì tā hěn kāixīn}。', a: 'Bár fárasztó a munka, mégis boldog.', wrong: ['Mivel fárasztó a munka, szomorú.', 'Ha fárasztó a munka, nem boldog.', 'Boldog, ezért nem fárad el a munkában.'], why: '{尽管|jǐnguǎn} „bár".', point: 1 },
    { q: '„Szecsuáni, mégsem bírja a csípőset."', a: '{他|tā}{是|shì}{四川|Sì·chuān}{人|rén}，{却|què}{不|bù}{能|néng}{吃|chī}{辣|là}。', wrong: ['{他|tā}{是|shì}{四川|Sì·chuān}{人|rén}，{所以|suǒ·yǐ}{却|què}{能|néng}{吃|chī}{辣|là}。', '{却|què}{他|tā}{是|shì}{四川|Sì·chuān}{人|rén}，{不|bù}{能|néng}{吃|chī}{辣|là}。', '{他|tā}{却|què}{是|shì}{四川|Sì·chuān}{人|rén}{吃|chī}{辣|là}{不|bù}{能|néng}。'], why: '{却|què} az ige előtt: váratlan ellentét.', point: 2 },
    { q: 'Hová kerül a {却|què}?', a: 'az alany után, az ige elé', wrong: ['a tagmondat legelejére, az alany elé', 'a mondat legvégére', 'mindig a {但是|dànshì} helyére, egyedül'], why: 'A {却|què} határozószó.', point: 2 },
    { q: 'Mit jelent: {外面很冷，房间里却很暖和|wàimiàn hěn lěng, fángjiān li què hěn nuǎnhuo}。', a: 'Kint hideg van, a szobában viszont meleg.', wrong: ['Kint is, bent is hideg van.', 'Mivel kint hideg van, a szoba is hideg.', 'A szobában hidegebb van, mint kint.'], why: '{却|què} „viszont".', point: 2 },
    { q: '„Az északiak a tésztát szeretik, a déliek viszont a rizst."', a: '{北方|běi·fāng}{人|rén}{爱|ài}{吃|chī}{面|miàn}，{而|ér}{南方|nán·fāng}{人|rén}{爱|ài}{吃|chī}{米饭|mǐ·fàn}。', wrong: ['{北方|běi·fāng}{人|rén}{爱|ài}{吃|chī}{面|miàn}，{南方|nán·fāng}{人|rén}{而|ér}{爱|ài}{米饭|mǐ·fàn}{吃|chī}。', '{而|ér}{北方|běi·fāng}{人|rén}{爱|ài}{吃|chī}{面|miàn}，{南方|nán·fāng}{人|rén}{爱|ài}{吃|chī}{米饭|mǐ·fàn}{而|ér}。', '{北方|běi·fāng}{人|rén}{而|ér}{南方|nán·fāng}{人|rén}{爱|ài}{吃|chī}{面|miàn}{米饭|mǐ·fàn}。'], why: 'A {而|ér} a második tagmondat elején áll.', point: 3 },
    { q: 'Mit fejez ki itt a {而|ér}? {我喜欢安静，而她喜欢热闹|wǒ xǐhuan ānjìng, ér tā xǐhuan rènao}。', a: 'szembeállítást („viszont")', wrong: ['okot („mert")', 'célt („azért, hogy")', 'időt („amikor")'], why: '{而|ér} „míg, viszont".', point: 3 },
    { q: '„Egyáltalán nem félek a csípőstől." (cáfolat)', a: '{我|wǒ}{并|bìng}{不|bú}{怕|pà}{辣|là}。', wrong: ['{我|wǒ}{并|bìng}{怕|pà}{辣|là}。', '{我|wǒ}{不|bú}{并|bìng}{怕|pà}{辣|là}。', '{并|bìng}{我|wǒ}{怕|pà}{不|bú}{辣|là}。'], why: '{并|bìng} + {不|bù} + ige.', point: 4 },
    { q: 'Mit jelent: {他并没有生气|tā bìng méiyǒu shēngqì}。', a: 'Valójában nem haragudott meg.', wrong: ['Nagyon megharagudott.', 'Még mindig haragszik.', 'Holnap biztosan megharagszik.'], why: '{并没有|bìng méiyǒu} cáfolat.', point: 4 },
    { q: 'Mivel áll együtt a {并|bìng}?', a: 'csak tagadással ({不|bù}, {没有|méiyǒu})', wrong: ['csak kérdéssel ({吗|ma})', 'csak múlt idővel ({了|le})', 'csak melléknévvel, tagadás nélkül'], why: '{并不|bìng bù}, {并没有|bìng méiyǒu}.', point: 4 },
    { q: 'Mit jelent: {这家的菜实在太好吃了|zhè jiā de cài shízài tài hǎochī le}。', a: 'Ennek az étteremnek tényleg isteni a konyhája.', wrong: ['Ennek az étteremnek nem túl jó a konyhája.', 'Ez az étterem túl drága.', 'Ebben az étteremben még nem ettem.'], why: '{实在|shízài} „tényleg".', point: 5 },
    { q: '„Igazán sajnálom, hogy elkéstem."', a: '{实在|shí·zài}{对不起|duì·bu·qǐ}，{我|wǒ}{来|lái}{晚|wǎn}{了|le}。', wrong: ['{对不起|duì·bu·qǐ}{实在|shí·zài}，{来|lái}{我|wǒ}{晚|wǎn}{了|le}。', '{我|wǒ}{实在|shí·zài}{来|lái}{对不起|duì·bu·qǐ}{晚|wǎn}{了|le}。', '{实在|shí·zài}{我|wǒ}{晚|wǎn}{来|lái}{对不起|duì·bu·qǐ}{了|le}。'], why: '{实在对不起|shízài duìbuqǐ}.', point: 5 },
    { q: 'Mit jelent a {辣|là}?', a: 'csípős', wrong: ['savanyú', 'édes', 'sós'], why: '{这个菜很辣|zhège cài hěn là}.' },
    { q: 'Mit jelent a {厉害|lìhai} dicséretként?', a: 'ügyes, nagyszerű', wrong: ['udvariatlan', 'szégyenlős', 'lusta'], why: '{真厉害|zhēn lìhai}！ „De ügyes!"' },
    { q: 'Mit jelent: {干杯|gān bēi}！', a: 'Egészségedre! (koccintás)', wrong: ['Jó étvágyat!', 'Én fizetek!', 'Kérek még egy pohárral!'], why: 'Szó szerint „szárazra a poharat".' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 4 · 5. LECKE — 恐怕, 千万, 必须 · 不必, 不得不, 否则
   ════════════════════════════════════════════════════ */
{
  id: 'l55', no: 55, badge: '5', kicker: 'HSK 4 · 5. lecke', label: 'HSK 4 · 5. lecke',
  title: 'Megfáztam — különben rosszabb lesz',
  lead: 'Orvosnál vagy: óvatosan feltételezel (恐怕是感冒了), nyomatékosan kérsz vagy tiltasz (千万别…), megmondod, mi kell és mi nem (必须 · 不必), kényszerről beszélsz (不得不), és figyelmeztetsz a következményre (否则…).',
  cando: [
    'Óvatos, aggódó feltevést mondasz: 恐怕….',
    'Nyomatékosan kérsz vagy tiltasz: 千万 (别)….',
    'Megkülönbözteted a 必须 („muszáj") és a 不必 („nem kell") jelentését.',
    'Kényszert fejezel ki (不得不), és figyelmeztetsz: …，否则….'
  ],
  intro: [
    'A nagy esőben Anna nem vitt esernyőt, és másnapra megfázott. Elmegy a kórházba, ahol az orvos megvizsgálja.',
    'Ebben a leckében kötelezettségről, tanácsról és figyelmeztetésről beszélsz: „muszáj" ({必须|bìxū}), „nem kell" ({不必|búbì}), „kénytelen" ({不得不|bùdébù}), „semmiképp ne" ({千万别|qiānwàn bié}), „különben" ({否则|fǒuzé}).'
  ],
  dialogue: {
    title: 'Az orvosnál',
    scene: 'Kedd reggel egy sanghaji kórházban. Anna és az orvos.',
    lines: [
      { who: 'Orvos', zh: '{你|nǐ}{哪儿|nǎr}{不|bù}{舒服|shū·fu}？', hu: 'Mi a panasza?' },
      { who: 'Anna', zh: '{我|wǒ}{头|tóu}{疼|téng}，{嗓子|sǎng·zi}{也|yě}{疼|téng}，{恐怕|kǒng·pà}{是|shì}{感冒|gǎn·mào}{了|le}。', hu: 'Fáj a fejem, és a torkom is, attól tartok, megfáztam.' },
      { who: 'Orvos', zh: '{我|wǒ}{看|kàn}{一下|yí xià}……{有点儿|yǒu diǎnr}{发烧|fā shāo}。{你|nǐ}{必须|bì·xū}{多|duō}{喝|hē}{水|shuǐ}，{多|duō}{休息|xiū·xi}。', hu: 'Megnézem… kicsit lázas. Sokat kell innia és pihennie.' },
      { who: 'Anna', zh: '{要|yào}{打|dǎ}{针|zhēn}{吗|ma}？{我|wǒ}{最|zuì}{怕|pà}{打|dǎ}{针|zhēn}{了|le}。', hu: 'Kell injekció? Attól félek a legjobban.' },
      { who: 'Orvos', zh: '{不必|bú bì}{打|dǎ}{针|zhēn}，{吃|chī}{药|yào}{就|jiù}{行|xíng}。{不过|bú·guò}{这|zhè}{几|jǐ}{天|tiān}{你|nǐ}{千万|qiān·wàn}{别|bié}{去|qù}{上班|shàng bān}，{否则|fǒu·zé}{会|huì}{更|gèng}{严重|yán·zhòng}。', hu: 'Nem kell injekció, elég a gyógyszer. De ezekben a napokban semmiképp ne menjen dolgozni, különben rosszabb lesz.' },
      { who: 'Anna', zh: '{可是|kě·shì}{下|xià}{周|zhōu}{有|yǒu}{一|yí}{个|ge}{很|hěn}{重要|zhòng·yào}{的|de}{会|huì}……', hu: 'De jövő héten van egy nagyon fontos értekezlet…' },
      { who: 'Orvos', zh: '{身体|shēn·tǐ}{更|gèng}{重要|zhòng·yào}。{你|nǐ}{不得不|bù dé bù}{先|xiān}{休息|xiū·xi}{几|jǐ}{天|tiān}。', hu: 'Az egészség fontosabb. Nincs más választása: előbb pihennie kell néhány napot.' }
    ],
    notes: [
      'A {嗓子|sǎngzi} „torok", a {发烧|fā shāo} „lázas", az {打针|dǎ zhēn} „injekciót ad, kap".',
      'A {严重|yánzhòng} „súlyos, komoly": {病得很严重|bìng de hěn yánzhòng} „súlyos beteg".',
      'Az orvos fiatalabb betegnek gyakran {你|nǐ}-t mond; a beteg az orvost inkább {您|nín}-nek szólítja.'
    ]
  },
  points: [
    {
      title: '{恐怕|kǒngpà}', sub: 'attól tartok, (hogy); valószínűleg',
      pattern: '({我|wǒ}) {恐怕|kǒng·pà} + feltevés',
      body: 'A {恐怕|kǒngpà} óvatos, kissé aggódó feltevést vezet be: {恐怕是感冒了|kǒngpà shì gǎnmào le} „attól tartok, megfáztam", {恐怕他今天来不了|kǒngpà tā jīntiān lái bu liǎo} „félek, ma nem tud eljönni". Nem a félelem igéje (az a {怕|pà}), hanem udvarias „sajnos valószínűleg".',
      examples: [
        { zh: '{我|wǒ}{头|tóu}{疼|téng}，{恐怕|kǒng·pà}{是|shì}{感冒|gǎn·mào}{了|le}。', hu: 'Fáj a fejem, attól tartok, megfáztam.' },
        { zh: '{雨|yǔ}{这么|zhè·me}{大|dà}，{恐怕|kǒng·pà}{他|tā}{来|lái}{不|bu}{了|liǎo}{了|le}。', hu: 'Ilyen nagy esőben attól tartok, nem tud eljönni.' }
      ]
    },
    {
      title: '{千万|qiānwàn}', sub: 'semmiképp; mindenképp (kérés, figyelmeztetés)',
      pattern: '{千万|qiān·wàn} + {别|bié} / {不要|bú yào} + ige · {千万|qiān·wàn} + {要|yào} + ige',
      body: 'A {千万|qiānwàn} nyomatékos kérés vagy figyelmeztetés, többnyire tiltással: {千万别去上班|qiānwàn bié qù shàngbān} „semmiképp ne menj dolgozni", {千万不要忘了|qiānwàn bú yào wàng le} „el ne felejtsd!". Állítva {要|yào}-val: {你千万要小心|nǐ qiānwàn yào xiǎoxīn} „nagyon vigyázz!". Csak kérésben, tanácsban használjuk, kijelentésben nem.',
      examples: [
        { zh: '{这|zhè}{几|jǐ}{天|tiān}{你|nǐ}{千万|qiān·wàn}{别|bié}{去|qù}{上班|shàng bān}。', hu: 'Ezekben a napokban semmiképp ne menj dolgozni.' },
        { zh: '{路|lù}{上|shang}{千万|qiān·wàn}{要|yào}{小心|xiǎo·xīn}！', hu: 'Az úton nagyon vigyázz!' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{千万|qiān·wàn}{喜欢|xǐ·huan}{这|zhè}{本|běn}{书|shū}。', good: '{我|wǒ}{非常|fēi·cháng}{喜欢|xǐ·huan}{这|zhè}{本|běn}{书|shū}。', why: 'A {千万|qiānwàn} nem „nagyon", hanem nyomatékos kérés vagy tiltás.' }
      ]
    },
    {
      title: '{必须|bìxū} · {不必|búbì}', sub: 'muszáj · nem kell',
      pattern: '{必须|bì·xū} + ige · {不必|bú bì} / {不用|bú yòng} + ige',
      body: 'A {必须|bìxū} „muszáj, kell" erős kötelezettség: {你必须多休息|nǐ bìxū duō xiūxi} „sokat kell pihenned". Tagadása nem *{不必须|bù bìxū}, hanem {不必|búbì} vagy {不用|búyòng} „nem kell, nem szükséges": {不必打针|búbì dǎ zhēn} „nem kell injekció". A {不必|búbì} választékosabb, a {不用|búyòng} hétköznapi.',
      tables: [
        { caption: 'Kell vagy nem kell?',
          head: ['', 'Jelentés', 'Példa'],
          rows: [
            ['{必须|bì·xū}', 'muszáj', '{必须|bì·xū}{吃|chī}{药|yào}'],
            ['{不必|bú bì} · {不用|bú yòng}', 'nem kell', '{不必|bú bì}{打|dǎ}{针|zhēn}'],
            ['{不能|bù néng}', 'nem szabad', '{不能|bù néng}{喝|hē}{酒|jiǔ}']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{必须|bì·xū}{多|duō}{喝|hē}{水|shuǐ}，{多|duō}{休息|xiū·xi}。', hu: 'Sokat kell innod és pihenned.' },
        { zh: '{不必|bú bì}{打|dǎ}{针|zhēn}，{吃|chī}{药|yào}{就|jiù}{行|xíng}。', hu: 'Nem kell injekció, elég a gyógyszer.' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{不|bú}{必须|bì·xū}{打|dǎ}{针|zhēn}。', good: '{你|nǐ}{不必|bú bì}{打|dǎ}{针|zhēn}。', why: 'A {必须|bìxū} tagadása {不必|búbì} vagy {不用|búyòng}.' }
      ]
    },
    {
      title: '{不得不|bùdébù}', sub: 'kénytelen, nincs más választás',
      pattern: 'A + {不得不|bù dé bù} + ige',
      body: 'A {不得不|bùdébù} szó szerint „nem teheti, hogy ne": a körülmények kényszerítenek. {你不得不先休息几天|nǐ bùdébù xiān xiūxi jǐ tiān} „nincs más választásod, pihenned kell néhány napot", {雨太大了，我们不得不回家|yǔ tài dà le, wǒmen bùdébù huí jiā} „túl nagy volt az eső, kénytelenek voltunk hazamenni". Hasonlít a HSK 3-ban tanult {只好|zhǐhǎo}-hoz; a {不得不|bùdébù} erősebben hangsúlyozza a kényszert.',
      examples: [
        { zh: '{你|nǐ}{不得不|bù dé bù}{先|xiān}{休息|xiū·xi}{几|jǐ}{天|tiān}。', hu: 'Nincs más választásod: előbb pihenned kell néhány napot.' },
        { zh: '{雨|yǔ}{太|tài}{大|dà}{了|le}，{我们|wǒ·men}{不得不|bù dé bù}{回|huí}{家|jiā}。', hu: 'Túl nagy volt az eső, kénytelenek voltunk hazamenni.' }
      ]
    },
    {
      title: '{否则|fǒuzé}', sub: 'különben',
      pattern: 'kérés / feltétel，{否则|fǒu·zé} + következmény',
      body: 'A {否则|fǒuzé} „különben" azt mondja meg, mi történik, ha az első részben mondottak nem teljesülnek: {千万别去上班，否则会更严重|qiānwàn bié qù shàngbān, fǒuzé huì gèng yánzhòng} „semmiképp ne menj dolgozni, különben rosszabb lesz", {快走吧，否则要迟到了|kuài zǒu ba, fǒuzé yào chídào le} „siessünk, különben elkésünk". A második tagmondat elején áll.',
      examples: [
        { zh: '{千万|qiān·wàn}{别|bié}{去|qù}{上班|shàng bān}，{否则|fǒu·zé}{会|huì}{更|gèng}{严重|yán·zhòng}。', hu: 'Semmiképp ne menj dolgozni, különben rosszabb lesz.' },
        { zh: '{我们|wǒ·men}{快|kuài}{走|zǒu}{吧|ba}，{否则|fǒu·zé}{要|yào}{迟到|chí dào}{了|le}。', hu: 'Siessünk, különben elkésünk.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{哪儿|nǎr}{不|bù}{舒服|shū·fu}？', hu: 'Mi a panaszod?' },
    { zh: '{我|wǒ}{好像|hǎo·xiàng}{感冒|gǎn·mào}{了|le}。', hu: 'Úgy tűnik, megfáztam.' },
    { zh: '{多|duō}{喝|hē}{水|shuǐ}，{多|duō}{休息|xiū·xi}。', hu: 'Igyál sokat, pihenj sokat.' },
    { zh: '{祝|zhù}{你|nǐ}{早|zǎo}{日|rì}{康复|kāng·fù}！', hu: 'Jobbulást!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{恐怕|kǒng·pà}', pinyin: 'kǒngpà', hu: 'attól tartok; valószínűleg' },
        { zh: '{千万|qiān·wàn}', pinyin: 'qiānwàn', hu: 'semmiképp, mindenképp (kérésben)' },
        { zh: '{必须|bì·xū}', pinyin: 'bìxū', hu: 'muszáj, kell' },
        { zh: '{不必|bú bì}', pinyin: 'búbì', hu: 'nem kell, nem szükséges' },
        { zh: '{不得不|bù dé bù}', pinyin: 'bùdébù', hu: 'kénytelen' },
        { zh: '{否则|fǒu·zé}', pinyin: 'fǒuzé', hu: 'különben' },
        { zh: '{感冒|gǎn·mào}', pinyin: 'gǎnmào', hu: 'megfázás; megfázik' },
        { zh: '{发烧|fā shāo}', pinyin: 'fā shāo', hu: 'lázas' },
        { zh: '{嗓子|sǎng·zi}', pinyin: 'sǎngzi', hu: 'torok' },
        { zh: '{打针|dǎ zhēn}', pinyin: 'dǎ zhēn', hu: 'injekciót ad, kap' },
        { zh: '{药|yào}', pinyin: 'yào', hu: 'gyógyszer' },
        { zh: '{严重|yán·zhòng}', pinyin: 'yánzhòng', hu: 'súlyos, komoly' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{咳嗽|ké·sou}', pinyin: 'késou', hu: 'köhög' },
        { zh: '{小心|xiǎo·xīn}', pinyin: 'xiǎoxīn', hu: 'vigyáz; óvatos' },
        { zh: '{迟到|chí dào}', pinyin: 'chídào', hu: 'elkésik' },
        { zh: '{短信|duǎn·xìn}', pinyin: 'duǎnxìn', hu: 'rövid üzenet, SMS' }
      ] }
  ],
  culture: [
    { title: 'Kórház és nem rendelő', text: 'Kínában a kisebb panaszokkal is gyakran kórházba ({医院|yīyuàn}) mennek: ott előbb a {挂号|guàhào} (regisztráció, sorszám) jön, aztán a megfelelő osztály orvosa. A háziorvosi rendszer csak az utóbbi években kezdett kiépülni.' },
    { title: 'Forró víz minden bajra', text: 'A kínai otthoni tanácsok kedvence a {多喝热水|duō hē rè shuǐ} „igyál sok forró vizet" — annyira gyakori, hogy már tréfásan is mondják. Megfázásra sokan gyömbéres teát ({姜茶|jiāngchá}) vagy hagyományos kínai gyógyszert ({中药|zhōngyào}) is használnak.' }
  ],
  reading: {
    title: '{安娜|Ān·nà}{感冒|gǎn·mào}{了|le}', titleHu: 'Anna megfázott',
    text: [
      { zh: '{上|shàng}{星期|xīng·qī}{下|xià}{大|dà}{雨|yǔ}，{安娜|Ān·nà}{没|méi}{带|dài}{伞|sǎn}，{第二|dì èr}{天|tiān}{就|jiù}{感冒|gǎn·mào}{了|le}。', hu: 'Múlt héten nagy eső volt, Anna nem vitt esernyőt, és másnap megfázott.' },
      { zh: '{她|tā}{头|tóu}{疼|téng}，{嗓子|sǎng·zi}{疼|téng}，{还|hái}{有点儿|yǒu diǎnr}{发烧|fā shāo}，{不得不|bù dé bú}{去|qù}{医院|yī·yuàn}。', hu: 'Fájt a feje és a torka, kicsit lázas is volt, ezért kénytelen volt kórházba menni.' },
      { zh: '{医生|yī·shēng}{说|shuō}{不必|bú bì}{打|dǎ}{针|zhēn}，{但是|dàn·shì}{她|tā}{必须|bì·xū}{按时|àn shí}{吃|chī}{药|yào}，{多|duō}{休息|xiū·xi}。', hu: 'Az orvos szerint nem kell injekció, de rendszeresen be kell vennie a gyógyszert, és sokat kell pihennie.', par: true },
      { zh: '{周杰|Zhōu Jié}{给|gěi}{她|tā}{发|fā}{短信|duǎn·xìn}：“{你|nǐ}{千万|qiān·wàn}{别|bié}{来|lái}{上班|shàng bān}，{否则|fǒu·zé}{大家|dà·jiā}{都|dōu}{会|huì}{感冒|gǎn·mào}{的|de}！”', hu: 'Zhou Jie üzent neki: „Semmiképp ne gyere be dolgozni, különben mindenki megfázik!"' },
      { zh: '{安娜|Ān·nà}{笑|xiào}{了|le}，{在|zài}{家|jiā}{休息|xiū·xi}{了|le}{三|sān}{天|tiān}。', hu: 'Anna nevetett, és három napig otthon pihent.', par: true }
    ],
    words: [ { zh: '{按时|àn shí}', hu: 'pontosan, időben (az előírás szerint)' } ],
    questions: [
      { q: 'Miért fázott meg Anna?', a: 'nem vitt esernyőt a nagy esőben', wrong: ['túl sokáig úszott', 'hideg vizet ivott', 'nyitott ablaknál aludt'], why: '{下大雨，安娜没带伞|xià dà yǔ, Ānnà méi dài sǎn}.' },
      { q: 'Mit mondott az orvos?', a: 'nem kell injekció, de gyógyszert kell szednie', wrong: ['injekciót kell kapnia', 'nem kell gyógyszer, elég a tea', 'be kell feküdnie a kórházba'], why: '{不必打针，但是她必须按时吃药|búbì dǎ zhēn, dànshì tā bìxū ànshí chī yào}.' },
      { q: 'Mit üzent Zhou Jie?', a: 'semmiképp ne menjen be dolgozni', wrong: ['mielőbb menjen be dolgozni', 'hozzon neki is gyógyszert', 'hívja fel az orvost'], why: '{你千万别来上班|nǐ qiānwàn bié lái shàngbān}.' },
      { q: 'Mennyit pihent Anna otthon?', a: 'három napot', wrong: ['egy napot', 'egy hetet', 'két napot'], why: '{在家休息了三天|zài jiā xiūxi le sān tiān}.' }
    ]
  },
  quiz: [
    { q: '„Fáj a fejem, attól tartok, megfáztam."', a: '{我|wǒ}{头|tóu}{疼|téng}，{恐怕|kǒng·pà}{是|shì}{感冒|gǎn·mào}{了|le}。', wrong: ['{我|wǒ}{头|tóu}{疼|téng}，{怕|pà}{恐|kǒng}{感冒|gǎn·mào}{是|shì}{了|le}。', '{恐怕|kǒng·pà}{我|wǒ}{感冒|gǎn·mào}{头|tóu}{疼|téng}{了|le}{是|shì}。', '{我|wǒ}{头|tóu}{疼|téng}，{感冒|gǎn·mào}{恐怕|kǒng·pà}{了|le}{是|shì}。'], why: '{恐怕|kǒngpà} + feltevés.', point: 1 },
    { q: 'Mit fejez ki a {恐怕|kǒngpà}?', a: 'óvatos, aggódó feltevést', wrong: ['erős félelmet egy dologtól', 'biztos tudást', 'örömteli meglepetést'], why: '{恐怕是感冒了|kǒngpà shì gǎnmào le}.', point: 1 },
    { q: 'Mit jelent: {恐怕他来不了了|kǒngpà tā lái bu liǎo le}。', a: 'Attól tartok, nem tud eljönni.', wrong: ['Fél eljönni.', 'Biztosan eljön.', 'Nem akar eljönni, mert fél.'], why: '{恐怕|kǒngpà} „attól tartok".', point: 1 },
    { q: '„Semmiképp ne menj dolgozni!"', a: '{你|nǐ}{千万|qiān·wàn}{别|bié}{去|qù}{上班|shàng bān}！', wrong: ['{你|nǐ}{别|bié}{千万|qiān·wàn}{去|qù}{上班|shàng bān}！', '{千万|qiān·wàn}{你|nǐ}{去|qù}{别|bié}{上班|shàng bān}！', '{你|nǐ}{去|qù}{上班|shàng bān}{千万|qiān·wàn}{别|bié}！'], why: '{千万|qiānwàn} + {别|bié} + ige.', point: 2 },
    { q: 'Melyik mondat helyes?', a: '{路|lù}{上|shang}{千万|qiān·wàn}{要|yào}{小心|xiǎo·xīn}！', wrong: ['{我|wǒ}{千万|qiān·wàn}{喜欢|xǐ·huan}{这|zhè}{本|běn}{书|shū}。', '{他|tā}{千万|qiān·wàn}{来|lái}{了|le}。', '{今天|jīn·tiān}{千万|qiān·wàn}{很|hěn}{热|rè}。'], why: 'A {千万|qiānwàn} csak kérésben, figyelmeztetésben áll.', point: 2 },
    { q: '„Nem kell injekció."', a: '{不必|bú bì}{打|dǎ}{针|zhēn}。', wrong: ['{不|bú}{必须|bì·xū}{打|dǎ}{针|zhēn}。', '{必须|bì·xū}{不|bù}{打|dǎ}{针|zhēn}。', '{不得不|bù dé bù}{打|dǎ}{针|zhēn}。'], why: '{不必|búbì} „nem kell".', point: 3 },
    { q: 'Mi a {必须|bìxū} („muszáj") tagadása?', a: '{不必|búbì} vagy {不用|búyòng}', wrong: ['{不必须|bù bìxū}', '{没必须|méi bìxū}', '{必须不|bìxū bù}'], why: '{不必打针|búbì dǎ zhēn}.', point: 3 },
    { q: 'Mit jelent: {你必须多喝水|nǐ bìxū duō hē shuǐ}。', a: 'Sokat kell innod.', wrong: ['Nem kell sokat innod.', 'Ne igyál sokat!', 'Ihatsz, ha akarsz.'], why: '{必须|bìxū} „muszáj".', point: 3 },
    { q: '„Túl nagy volt az eső, kénytelenek voltunk hazamenni."', a: '{雨|yǔ}{太|tài}{大|dà}{了|le}，{我们|wǒ·men}{不得不|bù dé bù}{回|huí}{家|jiā}。', wrong: ['{雨|yǔ}{太|tài}{大|dà}{了|le}，{我们|wǒ·men}{不|bù}{回|huí}{家|jiā}{不得|bù dé}。', '{雨|yǔ}{太|tài}{大|dà}{了|le}，{不得不|bù dé bù}{我们|wǒ·men}{家|jiā}{回|huí}。', '{我们|wǒ·men}{雨|yǔ}{不得不|bù dé bú}{太|tài}{大|dà}{回|huí}{家|jiā}{了|le}。'], why: 'A + {不得不|bùdébù} + ige.', point: 4 },
    { q: 'Mit jelent a {不得不|bùdébù}?', a: 'kénytelen', wrong: ['nem szabad', 'nem szükséges', 'nem akar'], why: '{不得不回家|bùdébù huí jiā} „kénytelen hazamenni".', point: 4 },
    { q: '„Siessünk, különben elkésünk."', a: '{我们|wǒ·men}{快|kuài}{走|zǒu}{吧|ba}，{否则|fǒu·zé}{要|yào}{迟到|chí dào}{了|le}。', wrong: ['{否则|fǒu·zé}{我们|wǒ·men}{快|kuài}{走|zǒu}{吧|ba}，{要|yào}{迟到|chí dào}{了|le}。', '{我们|wǒ·men}{快|kuài}{走|zǒu}{否则|fǒu·zé}{吧|ba}，{迟到|chí dào}{了|le}{要|yào}。', '{我们|wǒ·men}{否则|fǒu·zé}{快|kuài}{走|zǒu}，{迟到|chí dào}{要|yào}{吧|ba}。'], why: '…，{否则|fǒuzé} + következmény.', point: 5 },
    { q: 'Mit jelent: {千万别去上班，否则会更严重|qiānwàn bié qù shàngbān, fǒuzé huì gèng yánzhòng}。', a: 'Semmiképp ne menj dolgozni, különben rosszabb lesz.', wrong: ['Menj dolgozni, mert ott jobb lesz.', 'Ha nem mész dolgozni, nem lesz baj.', 'Akkor is menj dolgozni, ha rosszabb.'], why: '{否则|fǒuzé} „különben".', point: 5 },
    { q: 'Mit jelent a {发烧|fā shāo}?', a: 'lázas', wrong: ['köhög', 'fázik', 'szédül'], why: '{有点儿发烧|yǒudiǎnr fā shāo} „kicsit lázas".' },
    { q: 'Mit jelent a {嗓子|sǎngzi}?', a: 'torok', wrong: ['fej', 'gyomor', 'fül'], why: '{嗓子疼|sǎngzi téng} „fáj a torka".' },
    { q: 'Mit jelent: {要打针吗|yào dǎ zhēn ma}？', a: 'Kell injekció?', wrong: ['Kell gyógyszer?', 'Mikor jöjjek vissza?', 'Fáj valahol?'], why: '{打针|dǎ zhēn} „injekció".' },
    { q: 'Mit jelent a {严重|yánzhòng}?', a: 'súlyos, komoly', wrong: ['enyhe', 'gyors', 'ritka'], why: '{会更严重|huì gèng yánzhòng} „súlyosabb lesz".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 4 · 6. LECKE — 既然…就…, 于是, 竟然, 结果, 当…的时候
   ════════════════════════════════════════════════════ */
{
  id: 'l56', no: 56, badge: '6', kicker: 'HSK 4 · 6. lecke', label: 'HSK 4 · 6. lecke',
  title: 'Kirándulás a vízi városba — ha már…, akkor…',
  lead: 'Elmeséled egy kirándulás történetét: ismert tényből következtetsz (既然你已经好了，我们就…), egymás után fűzöd az eseményeket (于是), meglepetést fejezel ki (竟然), elmondod, mi lett a vége (结果), és megadod az időpontot (当…的时候).',
  cando: [
    'Ismert tényből indulsz ki: 既然…，就….',
    'Elbeszélésben kötöd össze az eseményeket: …，于是….',
    'Meglepetést fejezel ki (竟然), és elmondod a kimenetelt (结果).',
    'Választékosan adod meg az időt: 当…的时候….'
  ],
  intro: [
    'Anna meggyógyult, és Wang Livel elmegy Zhujiajiaóba, egy régi vízi városba Sanghaj mellett. Hétfőn Zhou Jie kérdezi, milyen volt — és kiderül, hogy a nap tartogatott meglepetéseket.',
    'Ebben a leckében történetet mesélsz: „ha már" ({既然|jìrán}), „erre" ({于是|yúshì}), „képzeld" ({竟然|jìngrán}), „és a vége az lett" ({结果|jiéguǒ}), „amikor" ({当…的时候|dāng … de shíhou}).'
  ],
  dialogue: {
    title: 'Milyen volt a hétvége?',
    scene: 'Hétfő reggel az irodában. Zhou Jie a hétvégéről kérdezi Annát.',
    lines: [
      { who: 'Zhou Jie', zh: '{周末|zhōu·mò}{你们|nǐ·men}{去|qù}{朱家角|Zhū·jiā·jiǎo}{了|le}{吗|ma}？{好|hǎo}{玩儿|wánr}{吗|ma}？', hu: 'Elmentetek hétvégén Zhujiajiaóba? Jó volt?' },
      { who: 'Anna', zh: '{好|hǎo}{玩儿|wánr}{极|jí}{了|le}！{当|dāng}{我们|wǒ·men}{坐|zuò}{在|zài}{船|chuán}{上|shang}{的|de}{时候|shí·hou}，{感觉|gǎn·jué}{像|xiàng}{在|zài}{画|huà}{里|li}{一样|yí yàng}。', hu: 'Fantasztikus volt! Amikor a csónakban ültünk, olyan volt, mintha egy festményben lennénk.' },
      { who: 'Zhou Jie', zh: '{我|wǒ}{听说|tīng·shuō}{星期六|xīng·qī·liù}{下|xià}{雨|yǔ}{了|le}？', hu: 'Úgy hallom, szombaton esett.' },
      { who: 'Anna', zh: '{对|duì}，{下午|xià·wǔ}{突然|tū·rán}{下|xià}{起|qǐ}{雨|yǔ}{来|lái}，{于是|yú·shì}{我们|wǒ·men}{进|jìn}{了|le}{一|yì}{家|jiā}{茶馆|chá·guǎn}。{在|zài}{那儿|nàr}{我|wǒ}{竟然|jìng·rán}{遇到|yù·dào}{了|le}{一|yí}{个|ge}{匈牙利|Xiōng·yá·lì}{人|rén}！', hu: 'Igen, délután hirtelen eleredt az eső, erre beültünk egy teaházba. És ott — képzeld — egy magyarral találkoztam!' },
      { who: 'Zhou Jie', zh: '{真|zhēn}{巧|qiǎo}！{你们|nǐ·men}{聊|liáo}{了|le}{很|hěn}{久|jiǔ}{吧|ba}？', hu: 'Micsoda véletlen! Biztos sokáig beszélgettetek.' },
      { who: 'Anna', zh: '{聊|liáo}{了|le}{两|liǎng}{个|ge}{小时|xiǎo·shí}，{结果|jié·guǒ}{错过|cuò·guò}{了|le}{最后|zuì·hòu}{一|yì}{班|bān}{车|chē}。', hu: 'Két órát beszélgettünk, és a vége az lett, hogy lekéstük az utolsó buszt.' },
      { who: 'Zhou Jie', zh: '{既然|jì·rán}{那么|nà·me}{喜欢|xǐ·huan}，{下|xià}{次|cì}{就|jiù}{在|zài}{那儿|nàr}{住|zhù}{一|yí}{个|ge}{晚上|wǎn·shang}{吧|ba}！', hu: 'Ha ennyire tetszett, legközelebb maradjatok ott egy éjszakát!' }
    ],
    notes: [
      'A {水乡|shuǐxiāng} „vízi város": csatornákkal átszőtt régi település a Jangce torkolatvidékén.',
      'A {下起雨来|xià qǐ yǔ lái} „eleredt az eső": a {起来|qǐlai} kezdetet jelöl, a tárgy közéjük kerül (HSK 3 14. lecke).',
      'A {错过|cuòguò} „lekésik, elszalaszt", a {班|bān} a menetrend szerinti járatok mérőszava: {最后一班车|zuìhòu yì bān chē} „az utolsó járat".'
    ]
  },
  points: [
    {
      title: '{既然|jìrán} … {就|jiù} …', sub: 'ha már …, akkor …',
      pattern: '{既然|jì·rán} + ismert tény，(A) + {就|jiù} + következtetés',
      body: 'A {既然|jìrán} egy <b>már ismert, igaz</b> tényből indul ki, és abból következtet: {既然你已经好了，我们就去玩儿吧|jìrán nǐ yǐjīng hǎo le, wǒmen jiù qù wánr ba} „ha már meggyógyultál, menjünk kirándulni". Különbözik a {如果|rúguǒ}-tól: az feltételez („ha esetleg"), a {既然|jìrán} tényre épít („mivel így van").',
      tables: [
        { caption: 'Feltevés vagy tény?',
          head: ['', 'Mire épít?', 'Példa'],
          rows: [
            ['{如果|rú·guǒ}', 'feltevés', '{如果|rú·guǒ}{你|nǐ}{有|yǒu}{时间|shí·jiān}，{就|jiù}{来|lái}{吧|ba}。'],
            ['{既然|jì·rán}', 'ismert tény', '{既然|jì·rán}{你|nǐ}{有|yǒu}{时间|shí·jiān}，{就|jiù}{来|lái}{吧|ba}。']
          ] }
      ],
      examples: [
        { zh: '{既然|jì·rán}{你|nǐ}{已经|yǐ·jīng}{好|hǎo}{了|le}，{周末|zhōu·mò}{我们|wǒ·men}{就|jiù}{去|qù}{玩儿|wánr}{吧|ba}。', hu: 'Ha már meggyógyultál, hétvégén menjünk kirándulni.' },
        { zh: '{既然|jì·rán}{那么|nà·me}{喜欢|xǐ·huan}，{下|xià}{次|cì}{就|jiù}{住|zhù}{一|yí}{个|ge}{晚上|wǎn·shang}{吧|ba}。', hu: 'Ha ennyire tetszett, legközelebb maradj ott egy éjszakát.' }
      ]
    },
    {
      title: '{于是|yúshì}', sub: 'erre, ezért aztán',
      pattern: 'előzmény，{于是|yú·shì} + (A) + következő esemény',
      body: 'A {于是|yúshì} elbeszélésben köti össze a történéseket: az első miatt következett be a második. {突然下起雨来，于是我们进了一家茶馆|tūrán xià qǐ yǔ lái, yúshì wǒmen jìn le yì jiā cháguǎn} „hirtelen eleredt az eső, erre beültünk egy teaházba". Megtörtént eseményekről szól — kérésben, jövőről nem használjuk.',
      examples: [
        { zh: '{下午|xià·wǔ}{下|xià}{起|qǐ}{雨|yǔ}{来|lái}，{于是|yú·shì}{我们|wǒ·men}{进|jìn}{了|le}{一|yì}{家|jiā}{茶馆|chá·guǎn}。', hu: 'Délután eleredt az eső, erre beültünk egy teaházba.' },
        { zh: '{他|tā}{很|hěn}{喜欢|xǐ·huan}{中国|Zhōng·guó}，{于是|yú·shì}{开始|kāi·shǐ}{学|xué}{汉语|Hàn·yǔ}。', hu: 'Nagyon megszerette Kínát, ezért aztán elkezdett kínaiul tanulni.' }
      ],
      mistakes: [
        { bad: '{明天|míng·tiān}{下|xià}{雨|yǔ}，{于是|yú·shì}{我们|wǒ·men}{别|bié}{去|qù}{了|le}。', good: '{明天|míng·tiān}{下|xià}{雨|yǔ}，{那|nà}{我们|wǒ·men}{就|jiù}{别|bié}{去|qù}{了|le}。', why: 'A {于是|yúshì} megtörtént eseményeket köt össze; javaslatban {那|nà} … {就|jiù} … kell.' }
      ]
    },
    {
      title: '{竟然|jìngrán}', sub: 'meglepő módon; képzeld',
      pattern: 'A + {竟然|jìng·rán} + váratlan esemény',
      body: 'A {竟然|jìngrán} azt fejezi ki, hogy valami <b>meglepő, váratlan</b>: {我竟然遇到了一个匈牙利人|wǒ jìngrán yùdào le yí ge Xiōngyálì rén} „képzeld, egy magyarral találkoztam!", {这么简单的题，他竟然不会|zhème jiǎndān de tí, tā jìngrán bú huì} „ilyen egyszerű feladat — és nem tudja megoldani!". Az alany után, az ige előtt áll.',
      examples: [
        { zh: '{在|zài}{茶馆|chá·guǎn}{里|li}，{我|wǒ}{竟然|jìng·rán}{遇到|yù·dào}{了|le}{一|yí}{个|ge}{匈牙利|Xiōng·yá·lì}{人|rén}。', hu: 'A teaházban — képzeld — egy magyarral találkoztam.' },
        { zh: '{他|tā}{学|xué}{了|le}{半|bàn}{年|nián}，{竟然|jìng·rán}{能|néng}{看|kàn}{中文|Zhōng·wén}{报纸|bào·zhǐ}{了|le}。', hu: 'Fél évig tanult, és meglepő módon már kínai újságot is tud olvasni.' }
      ]
    },
    {
      title: '{结果|jiéguǒ}', sub: 'végül, az lett a vége, hogy …; eredmény',
      pattern: 'előzmény，{结果|jié·guǒ} + (váratlan) kimenetel',
      body: 'Kötőszóként a {结果|jiéguǒ} azt mondja meg, mi lett a dolog <b>vége</b> — gyakran nem kívánt kimenetel: {聊了两个小时，结果错过了最后一班车|liáo le liǎng ge xiǎoshí, jiéguǒ cuòguò le zuìhòu yì bān chē} „két órát beszélgettünk, és lekéstük az utolsó buszt". Főnévként „eredmény": {考试的结果|kǎoshì de jiéguǒ} „a vizsga eredménye".',
      examples: [
        { zh: '{我们|wǒ·men}{聊|liáo}{了|le}{两|liǎng}{个|ge}{小时|xiǎo·shí}，{结果|jié·guǒ}{错过|cuò·guò}{了|le}{最后|zuì·hòu}{一|yì}{班|bān}{车|chē}。', hu: 'Két órát beszélgettünk, és lekéstük az utolsó buszt.' },
        { zh: '{他|tā}{没|méi}{复习|fù·xí}，{结果|jié·guǒ}{考试|kǎo shì}{没|méi}{通过|tōng·guò}。', hu: 'Nem ismételt, így nem ment át a vizsgán.' }
      ]
    },
    {
      title: '{当|dāng} … {的时候|de shíhou}', sub: 'amikor …',
      pattern: '{当|dāng} + esemény + {的|de}{时候|shí·hou}，…',
      body: 'A HSK 2-ből ismert {…的时候|… de shíhou} „amikor" elé választékosabb stílusban {当|dāng} kerülhet: {当我们坐在船上的时候，感觉像在画里一样|dāng wǒmen zuò zài chuán shang de shíhou, gǎnjué xiàng zài huà li yíyàng} „amikor a csónakban ültünk, olyan volt, mint egy festményben". A {当|dāng} a mondat elején áll, az alany elé.',
      examples: [
        { zh: '{当|dāng}{我们|wǒ·men}{坐|zuò}{在|zài}{船|chuán}{上|shang}{的|de}{时候|shí·hou}，{感觉|gǎn·jué}{像|xiàng}{在|zài}{画|huà}{里|li}{一样|yí yàng}。', hu: 'Amikor a csónakban ültünk, olyan volt, mintha egy festményben lennénk.' },
        { zh: '{当|dāng}{我|wǒ}{到|dào}{车站|chē·zhàn}{的|de}{时候|shí·hou}，{车|chē}{已经|yǐ·jīng}{走|zǒu}{了|le}。', hu: 'Mire a megállóba értem, a busz már elment.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{当|dāng}{到|dào}{车站|chē·zhàn}，{车|chē}{已经|yǐ·jīng}{走|zǒu}{了|le}。', good: '{当|dāng}{我|wǒ}{到|dào}{车站|chē·zhàn}{的|de}{时候|shí·hou}，{车|chē}{已经|yǐ·jīng}{走|zǒu}{了|le}。', why: 'A {当|dāng} az alany elé kerül, a végén pedig ott a {的时候|de shíhou}.' }
      ]
    }
  ],
  phrases: [
    { zh: '{好|hǎo}{玩儿|wánr}{极|jí}{了|le}！', hu: 'Fantasztikus volt!' },
    { zh: '{真|zhēn}{巧|qiǎo}！', hu: 'Micsoda véletlen!' },
    { zh: '{下|xià}{次|cì}{一起|yì·qǐ}{去|qù}{吧|ba}。', hu: 'Legközelebb menjünk együtt.' },
    { zh: '{我|wǒ}{错过|cuò·guò}{了|le}{末班车|mò bān chē}。', hu: 'Lekéstem az utolsó járatot.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{既然|jì·rán}', pinyin: 'jìrán', hu: 'ha már, mivel' },
        { zh: '{于是|yú·shì}', pinyin: 'yúshì', hu: 'erre, ezért aztán' },
        { zh: '{竟然|jìng·rán}', pinyin: 'jìngrán', hu: 'meglepő módon' },
        { zh: '{结果|jié·guǒ}', pinyin: 'jiéguǒ', hu: 'végül; eredmény' },
        { zh: '{当|dāng}', pinyin: 'dāng', hu: '(dāng … de shíhou) amikor' },
        { zh: '{船|chuán}', pinyin: 'chuán', hu: 'hajó, csónak' },
        { zh: '{桥|qiáo}', pinyin: 'qiáo', hu: 'híd' },
        { zh: '{河|hé}', pinyin: 'hé', hu: 'folyó, csatorna' },
        { zh: '{遇到|yù·dào}', pinyin: 'yùdào', hu: 'véletlenül találkozik' },
        { zh: '{感觉|gǎn·jué}', pinyin: 'gǎnjué', hu: 'érzés; érez' },
        { zh: '{突然|tū·rán}', pinyin: 'tūrán', hu: 'hirtelen' },
        { zh: '{聊天儿|liáo tiānr}', pinyin: 'liáo tiānr', hu: 'beszélget' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{水乡|shuǐ·xiāng}', pinyin: 'shuǐxiāng', hu: 'vízi város' },
        { zh: '{茶馆|chá·guǎn}', pinyin: 'cháguǎn', hu: 'teaház' },
        { zh: '{错过|cuò·guò}', pinyin: 'cuòguò', hu: 'lekésik, elszalaszt' },
        { zh: '{游客|yóu·kè}', pinyin: 'yóukè', hu: 'turista' }
      ] }
  ],
  culture: [
    { title: 'A Jangce-delta vízi városai', text: 'Sanghaj, Suzhou és Hangzhou környékén sok régi {水乡|shuǐxiāng} „vízi város" áll: a házak csatornák partján sorakoznak, kőhidak ívelnek át rajtuk, a közlekedés régen csónakkal folyt. A legismertebbek a {周庄|Zhōuzhuāng}, a {乌镇|Wūzhèn} és Sanghajhoz legközelebb a {朱家角|Zhūjiājiǎo}.' },
    { title: 'Teaház', text: 'A {茶馆|cháguǎn} „teaház" régi találkozóhely: itt beszélgetnek, kártyáznak, üzletet kötnek. Sok teaházban hagyományos szórakozás is van, például történetmondás vagy zene; a vendég órákig ülhet egyetlen kanna tea mellett.' }
  ],
  reading: {
    title: '{去|qù}{水乡|shuǐ·xiāng}', titleHu: 'Kirándulás a vízi városba',
    text: [
      { zh: '{安娜|Ān·nà}{的|de}{感冒|gǎn·mào}{好|hǎo}{了|le}。{既然|jì·rán}{身体|shēn·tǐ}{没|méi}{问题|wèn·tí}{了|le}，{她|tā}{就|jiù}{和|hé}{王丽|Wáng Lì}{去|qù}{了|le}{朱家角|Zhū·jiā·jiǎo}。', hu: 'Anna meggyógyult. Mivel már semmi baja nem volt, elment Wang Livel Zhujiajiaóba.' },
      { zh: '{当|dāng}{她们|tā·men}{坐|zuò}{在|zài}{船|chuán}{上|shang}{的|de}{时候|shí·hou}，{安娜|Ān·nà}{觉得|jué·de}{河|hé}{边|biān}{的|de}{房子|fáng·zi}{美|měi}{极|jí}{了|le}。', hu: 'Amikor csónakban ültek, Anna gyönyörűnek találta a parti házakat.' },
      { zh: '{下午|xià·wǔ}{突然|tū·rán}{下|xià}{起|qǐ}{雨|yǔ}{来|lái}，{于是|yú·shì}{她们|tā·men}{进|jìn}{了|le}{一|yì}{家|jiā}{茶馆|chá·guǎn}。', hu: 'Délután hirtelen eleredt az eső, erre beültek egy teaházba.', par: true },
      { zh: '{安娜|Ān·nà}{在|zài}{茶馆|chá·guǎn}{里|li}{竟然|jìng·rán}{遇到|yù·dào}{了|le}{一|yí}{个|ge}{从|cóng}{布达佩斯|Bù·dá·pèi·sī}{来|lái}{的|de}{游客|yóu·kè}。', hu: 'A teaházban Anna — meglepetésére — egy budapesti turistával találkozott.' },
      { zh: '{她们|tā·men}{聊|liáo}{得|de}{很|hěn}{开心|kāi·xīn}，{结果|jié·guǒ}{错过|cuò·guò}{了|le}{最后|zuì·hòu}{一|yì}{班|bān}{车|chē}，{只好|zhǐ·hǎo}{坐|zuò}{出租车|chū·zū·chē}{回|huí}{上海|Shàng·hǎi}。', hu: 'Olyan jól elbeszélgettek, hogy lekésték az utolsó buszt, így taxival mentek vissza Sanghajba.', par: true }
    ],
    words: [ { zh: '{游客|yóu·kè}', hu: 'turista' } ],
    questions: [
      { q: 'Miért mehetett el Anna kirándulni?', a: 'mert már meggyógyult', wrong: ['mert szabadságot kapott', 'mert Wang Li meghívta vacsorára', 'mert a cég fizette az utat'], why: '{既然身体没问题了|jìrán shēntǐ méi wèntí le}.' },
      { q: 'Mit csináltak, amikor eleredt az eső?', a: 'beültek egy teaházba', wrong: ['hazamentek', 'csónakba szálltak', 'vettek egy esernyőt'], why: '{于是她们进了一家茶馆|yúshì tāmen jìn le yì jiā cháguǎn}.' },
      { q: 'Kivel találkozott Anna a teaházban?', a: 'egy budapesti turistával', wrong: ['egy régi pekingi barátjával', 'Zhou Jie-vel', 'a főnökével'], why: '{遇到了一个从布达佩斯来的游客|yùdào le yí ge cóng Bùdápèisī lái de yóukè}.' },
      { q: 'Hogyan mentek vissza Sanghajba?', a: 'taxival', wrong: ['az utolsó busszal', 'csónakkal', 'metróval'], why: '{只好坐出租车回上海|zhǐhǎo zuò chūzūchē huí Shànghǎi}.' }
    ]
  },
  quiz: [
    { q: '„Ha már meggyógyultál, menjünk kirándulni!"', a: '{既然|jì·rán}{你|nǐ}{已经|yǐ·jīng}{好|hǎo}{了|le}，{我们|wǒ·men}{就|jiù}{去|qù}{玩儿|wánr}{吧|ba}！', wrong: ['{既然|jì·rán}{你|nǐ}{已经|yǐ·jīng}{好|hǎo}{了|le}，{就|jiù}{我们|wǒ·men}{去|qù}{玩儿|wánr}{吧|ba}！', '{你|nǐ}{已经|yǐ·jīng}{好|hǎo}{了|le}{既然|jì·rán}，{我们|wǒ·men}{去|qù}{玩儿|wánr}{就|jiù}{吧|ba}！', '{我们|wǒ·men}{就|jiù}{既然|jì·rán}{去|qù}{玩儿|wánr}，{你|nǐ}{已经|yǐ·jīng}{好|hǎo}{了|le}{吧|ba}！'], why: '{既然|jìrán} + tény, A + {就|jiù} + ….', point: 1 },
    { q: 'Miben más a {既然|jìrán}, mint a {如果|rúguǒ}?', a: 'ismert tényből indul ki, nem feltevésből', wrong: ['csak a jövőről szólhat', 'csak kérdésben állhat', 'ugyanazt jelenti, csak régies'], why: '{既然|jìrán} „mivel így van".', point: 1 },
    { q: 'Melyik illik? („Tudom, hogy van időd.") ___{你|nǐ}{有|yǒu}{时间|shí·jiān}，{就|jiù}{帮|bāng}{我|wǒ}{一下|yí xià}{吧|ba}。', a: '{既然|jì·rán}', wrong: ['{于是|yú·shì}', '{结果|jié·guǒ}', '{竟然|jìng·rán}'], why: 'Ismert tény: {既然|jìrán}.', point: 1 },
    { q: '„Eleredt az eső, erre beültünk egy teaházba."', a: '{下|xià}{起|qǐ}{雨|yǔ}{来|lái}{了|le}，{于是|yú·shì}{我们|wǒ·men}{进|jìn}{了|le}{一|yì}{家|jiā}{茶馆|chá·guǎn}。', wrong: ['{于是|yú·shì}{下|xià}{起|qǐ}{雨|yǔ}{来|lái}{了|le}，{我们|wǒ·men}{进|jìn}{了|le}{一|yì}{家|jiā}{茶馆|chá·guǎn}。', '{下|xià}{起|qǐ}{雨|yǔ}{来|lái}{了|le}，{我们|wǒ·men}{进|jìn}{了|le}{于是|yú·shì}{一|yì}{家|jiā}{茶馆|chá·guǎn}。', '{我们|wǒ·men}{进|jìn}{了|le}{一|yì}{家|jiā}{茶馆|chá·guǎn}{于是|yú·shì}，{下|xià}{起|qǐ}{雨|yǔ}{来|lái}。'], why: 'Előzmény, {于是|yúshì} + következő esemény.', point: 2 },
    { q: 'Mikor NEM használjuk a {于是|yúshì}-t?', a: 'javaslatban, a jövőről', wrong: ['elbeszélésben', 'megtörtént eseménynél', 'két múltbeli esemény között'], why: 'A {于是|yúshì} megtörtént eseményeket köt össze.', point: 2 },
    { q: 'Mit jelent: {我竟然遇到了一个匈牙利人|wǒ jìngrán yùdào le yí ge Xiōngyálì rén}！', a: 'Képzeld, egy magyarral találkoztam!', wrong: ['Egy magyarral akartam találkozni.', 'Nem találkoztam egy magyarral sem.', 'Minden nap magyarokkal találkozom.'], why: '{竟然|jìngrán} „meglepő módon".', point: 3 },
    { q: 'Mit fejez ki a {竟然|jìngrán}?', a: 'meglepetést', wrong: ['kötelezettséget', 'feltételt', 'okot'], why: '{竟然|jìngrán} = váratlan.', point: 3 },
    { q: '„Fél évig tanult, és meglepő módon már újságot olvas."', a: '{他|tā}{学|xué}{了|le}{半|bàn}{年|nián}，{竟然|jìng·rán}{能|néng}{看|kàn}{报纸|bào·zhǐ}{了|le}。', wrong: ['{他|tā}{学|xué}{了|le}{半|bàn}{年|nián}，{能|néng}{竟然|jìng·rán}{看|kàn}{报纸|bào·zhǐ}{了|le}。', '{竟然|jìng·rán}{他|tā}{半|bàn}{年|nián}{学|xué}{了|le}，{看|kàn}{报纸|bào·zhǐ}{能|néng}。', '{他|tā}{学|xué}{竟然|jìng·rán}{了|le}{半|bàn}{年|nián}，{报纸|bào·zhǐ}{能|néng}{看|kàn}{了|le}。'], why: 'A {竟然|jìngrán} a segédige elé kerül.', point: 3 },
    { q: '„Két órát beszélgettünk, és lekéstük a buszt."', a: '{我们|wǒ·men}{聊|liáo}{了|le}{两|liǎng}{个|ge}{小时|xiǎo·shí}，{结果|jié·guǒ}{错过|cuò·guò}{了|le}{车|chē}。', wrong: ['{结果|jié·guǒ}{我们|wǒ·men}{聊|liáo}{了|le}{两|liǎng}{个|ge}{小时|xiǎo·shí}，{错过|cuò·guò}{了|le}{车|chē}{吗|ma}。', '{我们|wǒ·men}{错过|cuò·guò}{了|le}{车|chē}，{结果|jié·guǒ}{聊|liáo}{了|le}{两|liǎng}{个|ge}{小时|xiǎo·shí}。', '{我们|wǒ·men}{聊|liáo}{结果|jié·guǒ}{两|liǎng}{个|ge}{小时|xiǎo·shí}，{车|chē}{错过|cuò·guò}{了|le}。'], why: 'Előzmény, {结果|jiéguǒ} + kimenetel.', point: 4 },
    { q: 'Mit jelent: {他没复习，结果考试没通过|tā méi fùxí, jiéguǒ kǎoshì méi tōngguò}。', a: 'Nem ismételt, így nem ment át a vizsgán.', wrong: ['Nem ismételt, mégis átment a vizsgán.', 'Ismételt, de nem ment át a vizsgán.', 'Ha nem ismétel, nem megy át a vizsgán.'], why: '{结果|jiéguǒ} „és a vége az lett".', point: 4 },
    { q: '„Amikor a csónakban ültünk, olyan volt, mint egy festmény."', a: '{当|dāng}{我们|wǒ·men}{坐|zuò}{在|zài}{船|chuán}{上|shang}{的|de}{时候|shí·hou}，{感觉|gǎn·jué}{像|xiàng}{在|zài}{画|huà}{里|li}。', wrong: ['{我们|wǒ·men}{当|dāng}{坐|zuò}{在|zài}{船|chuán}{上|shang}，{感觉|gǎn·jué}{像|xiàng}{在|zài}{画|huà}{里|li}{的|de}{时候|shí·hou}。', '{当|dāng}{的|de}{时候|shí·hou}{我们|wǒ·men}{坐|zuò}{在|zài}{船|chuán}{上|shang}，{感觉|gǎn·jué}{画|huà}{里|li}。', '{坐|zuò}{在|zài}{船|chuán}{上|shang}{当|dāng}{我们|wǒ·men}，{像|xiàng}{感觉|gǎn·jué}{在|zài}{画|huà}{里|li}。'], why: '{当|dāng} + esemény + {的时候|de shíhou}.', point: 5 },
    { q: 'Hová kerül a {当|dāng}?', a: 'az alany elé', wrong: ['az alany után', 'a mondat végére', 'a {的时候|de shíhou} után'], why: '{当我到车站的时候|dāng wǒ dào chēzhàn de shíhou}.', point: 5 },
    { q: 'Mit jelent a {船|chuán}?', a: 'hajó, csónak', wrong: ['híd', 'folyó', 'autóbusz'], why: '{坐在船上|zuò zài chuán shang}.' },
    { q: 'Mit jelent a {遇到|yùdào}?', a: 'véletlenül találkozik', wrong: ['elkerül valakit', 'meghív valakit', 'elbúcsúzik'], why: '{遇到了一个匈牙利人|yùdào le yí ge Xiōngyálì rén}.' },
    { q: 'Mit jelent a {突然|tūrán}?', a: 'hirtelen', wrong: ['lassan', 'mindig', 'végre'], why: '{突然下起雨来|tūrán xià qǐ yǔ lái}.' },
    { q: 'Mit jelent: {真巧|zhēn qiǎo}！', a: 'Micsoda véletlen!', wrong: ['Milyen kár!', 'Nagyon fáradt vagyok!', 'Nagyon olcsó!'], why: 'A {巧|qiǎo} itt „szerencsés egybeesés".' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 4 · 7. LECKE — 由于…因此, 是否, 往往 · 常常, 偶尔, 什么的 · 等
   ════════════════════════════════════════════════════ */
{
  id: 'l57', no: 57, badge: '7', kicker: 'HSK 4 · 7. lecke', label: 'HSK 4 · 7. lecke',
  title: 'Rendelés a neten — vajon visszaküldhető?',
  lead: 'Netes vásárlásról beszélsz: hivatalos okot és következményt mondasz (由于…，因此…), udvariasan kérdezel (是否), általános tapasztalatot fogalmazol meg (往往), elmondod, mit csinálsz csak néha (偶尔), és felsorolást zársz le (什么的 · 等).',
  cando: [
    'Hivatalos stílusban mondasz okot és következményt: 由于…，因此….',
    'Udvarias, választékos kérdést teszel fel: 是否….',
    'Megkülönbözteted a 往往 („általában, rendszerint") és a 常常 („gyakran") használatát.',
    'Elmondod, mit csinálsz néha (偶尔), és lezársz egy felsorolást (什么的 · 等).'
  ],
  intro: [
    'Wang Li meglátogatja Annát, és az ajtó előtt három csomagot talál. Anna szinte mindent a neten vesz — de az új cipő kicsi lett, ezért írnia kell az ügyfélszolgálatnak.',
    'Ebben a leckében a hivatalos és a hétköznapi stílus közti különbséget is gyakorolod: {由于|yóuyú} és {因为|yīnwèi}, {是否|shìfǒu} és {是不是|shì bu shì}, {等|děng} és {什么的|shénme de}.'
  ],
  dialogue: {
    title: 'Három csomag az ajtó előtt',
    scene: 'Szombat délután Anna lakásában. Anna és Wang Li.',
    lines: [
      { who: 'Wang Li', zh: '{你|nǐ}{又|yòu}{在|zài}{网上|wǎng shàng}{买|mǎi}{东西|dōng·xi}{了|le}？{门口|mén kǒu}{有|yǒu}{三|sān}{个|ge}{快递|kuài·dì}。', hu: 'Megint a neten vásároltál? Három csomag van az ajtó előtt.' },
      { who: 'Anna', zh: '{是|shì}{啊|a}，{衣服|yī·fu}、{鞋|xié}、{书|shū}{什么的|shén·me de}。{网上|wǎng shàng}{的|de}{东西|dōng·xi}{往往|wǎng·wǎng}{比|bǐ}{商店|shāng·diàn}{里|li}{便宜|pián·yi}。', hu: 'Igen, ruha, cipő, könyv, ilyesmi. A neten a dolgok általában olcsóbbak, mint a boltban.' },
      { who: 'Wang Li', zh: '{我|wǒ}{只|zhǐ}{偶尔|ǒu·ěr}{在|zài}{网上|wǎng shàng}{买|mǎi}{衣服|yī·fu}，{因为|yīn·wèi}{不|bù}{能|néng}{先|xiān}{试|shì}{一|yí}{试|shì}。', hu: 'Én csak néha veszek ruhát a neten, mert nem lehet előbb felpróbálni.' },
      { who: 'Anna', zh: '{你|nǐ}{说|shuō}{得|de}{对|duì}，{这|zhè}{双|shuāng}{鞋|xié}{就|jiù}{小|xiǎo}{了|le}。{不|bù}{知道|zhī·dào}{是否|shì·fǒu}{可以|kě·yǐ}{退|tuì}。', hu: 'Igazad van, ez a cipő éppen kicsi lett. Nem tudom, vissza lehet-e küldeni.' },
      { who: 'Wang Li', zh: '{七|qī}{天|tiān}{之内|zhī nèi}{一般|yì·bān}{都|dōu}{可以|kě·yǐ}{退|tuì}。{你|nǐ}{问问|wèn·wen}{客服|kè·fú}{吧|ba}。', hu: 'Hét napon belül általában vissza lehet küldeni. Kérdezd meg az ügyfélszolgálatot.' },
      { who: 'Anna', zh: '{客服|kè·fú}{回|huí}{了|le}：“{由于|yóu·yú}{最近|zuì·jìn}{订单|dìng·dān}{太|tài}{多|duō}，{因此|yīn·cǐ}{退货|tuì huò}{要|yào}{等|děng}{三|sān}{天|tiān}。”', hu: 'Az ügyfélszolgálat válaszolt: „Mivel mostanában túl sok a rendelés, a visszaküldésre három napot kell várni."' },
      { who: 'Wang Li', zh: '{三|sān}{天|tiān}{不|bú}{算|suàn}{久|jiǔ}。{下|xià}{次|cì}{买|mǎi}{鞋|xié}{以前|yǐ·qián}，{先|xiān}{看看|kàn·kan}{尺寸|chǐ·cùn}{吧|ba}！', hu: 'Három nap nem sok. Legközelebb cipővásárlás előtt előbb nézd meg a méretet!' }
    ],
    notes: [
      'A {快递|kuàidì} „gyorsposta, futárszolgálat", de magát a csomagot is jelenti: {三个快递|sān ge kuàidì} „három csomag".',
      'A {退货|tuì huò} „árut visszaküld, visszavisz", a {客服|kèfú} „ügyfélszolgálat" (a {客户服务|kèhù fúwù} rövidítése).',
      'A {不算|bú suàn} „nem számít (annak)": {三天不算久|sān tiān bú suàn jiǔ} „három nap nem számít soknak".'
    ]
  },
  points: [
    {
      title: '{由于|yóuyú} … {因此|yīncǐ} …', sub: 'mivel …, ezért … (hivatalos)',
      pattern: '{由于|yóu·yú} + ok，{因此|yīn·cǐ} / {所以|suǒ·yǐ} + következmény',
      body: 'A {由于|yóuyú} „mivel, … miatt" és a {因此|yīncǐ} „ezért" a {因为|yīnwèi} … {所以|suǒyǐ} … választékos, írott párja: hivatalos levélben, hírben, közleményben gyakori. {由于最近订单太多，因此退货要等三天|yóuyú zuìjìn dìngdān tài duō, yīncǐ tuì huò yào děng sān tiān} „mivel mostanában túl sok a rendelés, a visszaküldésre három napot kell várni". Mindkettő állhat egyedül is.',
      tables: [
        { caption: 'Beszélt és írott stílus',
          head: ['', 'Ok', 'Következmény'],
          rows: [
            ['beszélt', '{因为|yīn·wèi}', '{所以|suǒ·yǐ}'],
            ['írott', '{由于|yóu·yú}', '{因此|yīn·cǐ}']
          ] }
      ],
      examples: [
        { zh: '{由于|yóu·yú}{最近|zuì·jìn}{订单|dìng·dān}{太|tài}{多|duō}，{因此|yīn·cǐ}{退货|tuì huò}{要|yào}{等|děng}{三|sān}{天|tiān}。', hu: 'Mivel mostanában túl sok a rendelés, a visszaküldésre három napot kell várni.' },
        { zh: '{由于|yóu·yú}{天气|tiān·qì}{不|bù}{好|hǎo}，{飞机|fēi·jī}{晚|wǎn}{到|dào}{了|le}{两|liǎng}{个|ge}{小时|xiǎo·shí}。', hu: 'A rossz idő miatt a gép két órát késett.' }
      ]
    },
    {
      title: '{是否|shìfǒu}', sub: '-e, vajon (választékos)',
      pattern: 'A + {是否|shì·fǒu} + ige / melléknév',
      body: 'A {是否|shìfǒu} a {是不是|shì bu shì} írott, udvarias párja: eldöntendő kérdést vagy „-e" mellékmondatot alkot. {请问您是否需要发票|qǐngwèn nín shìfǒu xūyào fāpiào} „szüksége van-e számlára?", {不知道是否可以退|bù zhīdào shìfǒu kěyǐ tuì} „nem tudom, vissza lehet-e küldeni". Mivel maga is kérdést alkot, a mondat végére nem kell {吗|ma}.',
      examples: [
        { zh: '{我|wǒ}{不|bù}{知道|zhī·dào}{这|zhè}{双|shuāng}{鞋|xié}{是否|shì·fǒu}{可以|kě·yǐ}{退|tuì}。', hu: 'Nem tudom, vissza lehet-e küldeni ezt a cipőt.' },
        { zh: '{请问|qǐng wèn}{您|nín}{是否|shì·fǒu}{需要|xū·yào}{发票|fā·piào}？', hu: 'Elnézést, szüksége van számlára?' }
      ],
      mistakes: [
        { bad: '{您|nín}{是否|shì·fǒu}{需要|xū·yào}{发票|fā·piào}{吗|ma}？', good: '{您|nín}{是否|shì·fǒu}{需要|xū·yào}{发票|fā·piào}？', why: 'A {是否|shìfǒu} már kérdést alkot, mellé nem kell {吗|ma}.' }
      ]
    },
    {
      title: '{往往|wǎngwǎng} · {常常|chángcháng}', sub: 'rendszerint · gyakran',
      pattern: '(körülmény) + {往往|wǎng·wǎng} + ige · {常常|cháng·cháng} + ige',
      body: 'A {往往|wǎngwǎng} tapasztalaton alapuló <b>szabályszerűséget</b> fejez ki: bizonyos helyzetben a dolog rendszerint így alakul. {网上的东西往往比商店里便宜|wǎng shàng de dōngxi wǎngwǎng bǐ shāngdiàn li piányi} „a neten a dolgok rendszerint olcsóbbak". A {常常|chángcháng} egyszerűen <b>gyakoriság</b>, és a jövőről, kérésben is állhat: {以后常常来玩儿|yǐhòu chángcháng lái wánr} „gyere gyakran!". A {往往|wǎngwǎng} kérésben, jövőről nem használható.',
      tables: [
        { caption: 'Mikor melyik?',
          head: ['', 'Mit fejez ki?', 'Kérés, jövő?'],
          rows: [
            ['{往往|wǎng·wǎng}', 'szabályszerűség, tapasztalat', 'nem'],
            ['{常常|cháng·cháng}', 'gyakoriság', 'igen']
          ] }
      ],
      examples: [
        { zh: '{网上|wǎng shàng}{的|de}{东西|dōng·xi}{往往|wǎng·wǎng}{比|bǐ}{商店|shāng·diàn}{里|li}{便宜|pián·yi}。', hu: 'A neten a dolgok rendszerint olcsóbbak, mint a boltban.' },
        { zh: '{周末|zhōu·mò}{的|de}{时候|shí·hou}，{他|tā}{往往|wǎng·wǎng}{睡|shuì}{到|dào}{十|shí}{点|diǎn}。', hu: 'Hétvégén rendszerint tízig alszik.' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{以后|yǐ·hòu}{要|yào}{往往|wǎng·wǎng}{来|lái}{玩儿|wánr}。', good: '{你|nǐ}{以后|yǐ·hòu}{要|yào}{常常|cháng·cháng}{来|lái}{玩儿|wánr}。', why: 'Kérésben, a jövőről {常常|chángcháng} áll, nem {往往|wǎngwǎng}.' }
      ]
    },
    {
      title: '{偶尔|ǒu\'ěr}', sub: 'néha, alkalmanként',
      pattern: 'A + {偶尔|ǒu·ěr} + ige',
      body: 'A {偶尔|ǒu\'ěr} „néha, ritkán, alkalmanként" a {经常|jīngcháng} „gyakran" ellentéte: {我只偶尔在网上买衣服|wǒ zhǐ ǒu\'ěr zài wǎng shàng mǎi yīfu} „csak néha veszek ruhát a neten". Az ige előtt áll; gyakran kíséri a {只|zhǐ} „csak" vagy a {也|yě}: {他不常喝酒，只是偶尔喝一点儿|tā bù cháng hē jiǔ, zhǐshì ǒu\'ěr hē yìdiǎnr} „nem szokott inni, csak néha egy keveset".',
      examples: [
        { zh: '{我|wǒ}{只|zhǐ}{偶尔|ǒu·ěr}{在|zài}{网上|wǎng shàng}{买|mǎi}{衣服|yī·fu}。', hu: 'Csak néha veszek ruhát a neten.' },
        { zh: '{他|tā}{不|bù}{常|cháng}{喝|hē}{酒|jiǔ}，{只是|zhǐ·shì}{偶尔|ǒu·ěr}{喝|hē}{一点儿|yì diǎnr}。', hu: 'Nem szokott inni, csak néha egy keveset.' }
      ]
    },
    {
      title: '{什么的|shénme de} · {等|děng}', sub: 'meg ilyesmi · stb.',
      pattern: 'A、B、C + {什么的|shén·me de} · A、B、C + {等|děng}',
      body: 'Mindkettő felsorolást zár le: „és a többi, meg ilyesmi". A {什么的|shénme de} hétköznapi, beszélt: {衣服、鞋、书什么的|yīfu, xié, shū shénme de} „ruha, cipő, könyv, ilyesmi". Az {等|děng} írott, hivatalos: {这家网店卖水果、蔬菜、牛奶等|zhè jiā wǎngdiàn mài shuǐguǒ, shūcài, niúnǎi děng} „ez a webbolt gyümölcsöt, zöldséget, tejet stb. árul". A felsorolás tagjai közé kínai felsorolásjel (、) kerül.',
      examples: [
        { zh: '{我|wǒ}{买|mǎi}{了|le}{衣服|yī·fu}、{鞋|xié}、{书|shū}{什么的|shén·me de}。', hu: 'Vettem ruhát, cipőt, könyvet, ilyesmit.' },
        { zh: '{这|zhè}{家|jiā}{网店|wǎng diàn}{卖|mài}{水果|shuǐ·guǒ}、{蔬菜|shū·cài}、{牛奶|niú·nǎi}{等|děng}。', hu: 'Ez a webbolt gyümölcsöt, zöldséget, tejet stb. árul.' }
      ]
    }
  ],
  phrases: [
    { zh: '{我|wǒ}{想|xiǎng}{退货|tuì huò}。', hu: 'Vissza szeretném küldeni az árut.' },
    { zh: '{快递|kuài·dì}{到|dào}{了|le}{吗|ma}？', hu: 'Megjött a csomag?' },
    { zh: '{现在|xiàn·zài}{打|dǎ}{八|bā}{折|zhé}。', hu: 'Most húsz százalék kedvezmény van.' },
    { zh: '{这|zhè}{个|ge}{质量|zhì·liàng}{怎么样|zěn·me·yàng}？', hu: 'Milyen ennek a minősége?' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{由于|yóu·yú}', pinyin: 'yóuyú', hu: 'mivel, … miatt' },
        { zh: '{因此|yīn·cǐ}', pinyin: 'yīncǐ', hu: 'ezért' },
        { zh: '{是否|shì·fǒu}', pinyin: 'shìfǒu', hu: '-e, vajon' },
        { zh: '{往往|wǎng·wǎng}', pinyin: 'wǎngwǎng', hu: 'rendszerint' },
        { zh: '{偶尔|ǒu·ěr}', pinyin: 'ǒu\'ěr', hu: 'néha, alkalmanként' },
        { zh: '{什么的|shén·me de}', pinyin: 'shénme de', hu: 'meg ilyesmi, stb.' },
        { zh: '{快递|kuài·dì}', pinyin: 'kuàidì', hu: 'futárszolgálat; csomag' },
        { zh: '{退|tuì}', pinyin: 'tuì', hu: 'visszaküld, visszavisz' },
        { zh: '{购物|gòu wù}', pinyin: 'gòuwù', hu: 'vásárlás; vásárol' },
        { zh: '{质量|zhì·liàng}', pinyin: 'zhìliàng', hu: 'minőség' },
        { zh: '{客服|kè·fú}', pinyin: 'kèfú', hu: 'ügyfélszolgálat' },
        { zh: '{打折|dǎ zhé}', pinyin: 'dǎ zhé', hu: 'árengedményt ad' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{订单|dìng·dān}', pinyin: 'dìngdān', hu: 'rendelés' },
        { zh: '{网店|wǎng diàn}', pinyin: 'wǎngdiàn', hu: 'webbolt' },
        { zh: '{发票|fā·piào}', pinyin: 'fāpiào', hu: 'számla' },
        { zh: '{尺寸|chǐ·cùn}', pinyin: 'chǐcùn', hu: 'méret' }
      ] }
  ],
  culture: [
    { title: 'Szinglik napja', text: 'November 11. ({十一月十一日|shíyī yuè shíyī rì}) a négy egyes miatt eredetileg tréfás „szinglinap" volt, ma a világ legnagyobb online vásárlási napja: a {双十一|Shuāng Shíyī} idején a webboltok nagy kedvezményeket adnak, a futárok pedig napokig dolgoznak a csomagok tömegén.' },
    { title: 'Hét nap indoklás nélkül', text: 'Kínában a legtöbb netes árut hét napon belül indoklás nélkül vissza lehet küldeni ({七天无理由退货|qī tiān wú lǐyóu tuì huò}). A csomagokat gyakran nem a lakásba, hanem csomagautomatába ({快递柜|kuàidì guì}) vagy a lakópark portájára viszik.' }
  ],
  reading: {
    title: '{安娜|Ān·nà}{在|zài}{网上|wǎng shàng}{购物|gòu wù}', titleHu: 'Anna a neten vásárol',
    text: [
      { zh: '{安娜|Ān·nà}{来|lái}{中国|Zhōng·guó}{以后|yǐ·hòu}，{发现|fā·xiàn}{在|zài}{网上|wǎng shàng}{买|mǎi}{东西|dōng·xi}{非常|fēi·cháng}{方便|fāng·biàn}。', hu: 'Anna, amióta Kínába jött, rájött, hogy a neten vásárolni nagyon kényelmes.' },
      { zh: '{衣服|yī·fu}、{书|shū}、{水果|shuǐ·guǒ}{什么的|shén·me de}，{她|tā}{都|dōu}{在|zài}{网上|wǎng shàng}{买|mǎi}，{只|zhǐ}{偶尔|ǒu·ěr}{去|qù}{商店|shāng·diàn}。', hu: 'Ruhát, könyvet, gyümölcsöt, mindent a neten vesz, boltba csak néha megy.' },
      { zh: '{网上|wǎng shàng}{的|de}{东西|dōng·xi}{往往|wǎng·wǎng}{比较|bǐ·jiào}{便宜|pián·yi}，{但是|dàn·shì}{质量|zhì·liàng}{不|bù}{一定|yí dìng}{好|hǎo}。', hu: 'A neten a dolgok rendszerint olcsóbbak, de a minőség nem mindig jó.', par: true },
      { zh: '{上|shàng}{个|ge}{月|yuè}{她|tā}{买|mǎi}{的|de}{鞋|xié}{小|xiǎo}{了|le}。{由于|yóu·yú}{订单|dìng·dān}{太|tài}{多|duō}，{退货|tuì huò}{等|děng}{了|le}{三|sān}{天|tiān}。', hu: 'Múlt hónapban a cipő, amit vett, kicsi lett. Mivel túl sok volt a rendelés, a visszaküldésre három napot várt.' },
      { zh: '{现在|xiàn·zài}{她|tā}{买|mǎi}{东西|dōng·xi}{以前|yǐ·qián}，{总是|zǒng·shì}{先|xiān}{看|kàn}{别人|bié·rén}{的|de}{评价|píng·jià}，{再|zài}{决定|jué·dìng}{是否|shì·fǒu}{买|mǎi}。', hu: 'Most vásárlás előtt mindig elolvassa mások értékelését, és csak aztán dönti el, megveszi-e.', par: true }
    ],
    words: [ { zh: '{评价|píng·jià}', hu: 'értékelés, vélemény' } ],
    questions: [
      { q: 'Mit vesz Anna a neten?', a: 'ruhát, könyvet, gyümölcsöt', wrong: ['csak könyvet és újságot', 'bútort és elektronikát', 'csak élelmiszert'], why: '{衣服、书、水果什么的|yīfu, shū, shuǐguǒ shénme de}.' },
      { q: 'Milyenek általában a netes árak?', a: 'olcsóbbak', wrong: ['drágábbak', 'ugyanannyiak', 'kiszámíthatatlanok'], why: '{往往比较便宜|wǎngwǎng bǐjiào piányi}.' },
      { q: 'Miért kellett három napot várni a visszaküldésre?', a: 'túl sok volt a rendelés', wrong: ['Anna nem volt otthon', 'ünnepnap volt', 'elveszett a csomag'], why: '{由于订单太多|yóuyú dìngdān tài duō}.' },
      { q: 'Mit csinál most Anna vásárlás előtt?', a: 'elolvassa mások értékelését', wrong: ['felhívja Wang Lit', 'elmegy a boltba megnézni', 'megkérdezi a futárt'], why: '{先看别人的评价|xiān kàn biérén de píngjià}.' }
    ]
  },
  quiz: [
    { q: '„Mivel túl sok a rendelés, ezért három napot kell várni."', a: '{由于|yóu·yú}{订单|dìng·dān}{太|tài}{多|duō}，{因此|yīn·cǐ}{要|yào}{等|děng}{三|sān}{天|tiān}。', wrong: ['{因此|yīn·cǐ}{订单|dìng·dān}{太|tài}{多|duō}，{由于|yóu·yú}{要|yào}{等|děng}{三|sān}{天|tiān}。', '{订单|dìng·dān}{由于|yóu·yú}{太|tài}{多|duō}{因此|yīn·cǐ}，{三|sān}{天|tiān}{要|yào}{等|děng}。', '{由于|yóu·yú}{要|yào}{等|děng}{三|sān}{天|tiān}，{因此|yīn·cǐ}{订单|dìng·dān}{太|tài}{多|duō}。'], why: '{由于|yóuyú} + ok, {因此|yīncǐ} + következmény.', point: 1 },
    { q: 'Melyik a {因为|yīnwèi} … {所以|suǒyǐ} … írott, hivatalos párja?', a: '{由于|yóuyú} … {因此|yīncǐ} …', wrong: ['{既然|jìrán} … {就|jiù} …', '{虽然|suīrán} … {但是|dànshì} …', '{不但|búdàn} … {而且|érqiě} …'], why: 'Ok és következmény, írott stílus.', point: 1 },
    { q: 'Mit jelent: {由于天气不好，飞机晚到了|yóuyú tiānqì bù hǎo, fēijī wǎn dào le}。', a: 'A rossz idő miatt késett a gép.', wrong: ['A gép késése miatt rossz lett az idő.', 'Rossz idő volt, de a gép időben jött.', 'Ha rossz az idő, a gép késik.'], why: '{由于|yóuyú} „… miatt".', point: 1 },
    { q: '„Nem tudom, vissza lehet-e küldeni."', a: '{我|wǒ}{不|bù}{知道|zhī·dào}{是否|shì·fǒu}{可以|kě·yǐ}{退|tuì}。', wrong: ['{我|wǒ}{不|bù}{知道|zhī·dào}{可以|kě·yǐ}{是否|shì·fǒu}{退|tuì}{吗|ma}。', '{是否|shì·fǒu}{我|wǒ}{不|bù}{知道|zhī·dào}{退|tuì}{可以|kě·yǐ}。', '{我|wǒ}{是否|shì·fǒu}{不|bù}{知道|zhī·dào}{可以|kě·yǐ}{退|tuì}。'], why: '{是否|shìfǒu} + segédige + ige.', point: 2 },
    { q: 'Melyik mondat helyes?', a: '{您|nín}{是否|shì·fǒu}{需要|xū·yào}{发票|fā·piào}？', wrong: ['{您|nín}{是否|shì·fǒu}{需要|xū·yào}{发票|fā·piào}{吗|ma}？', '{您|nín}{需要|xū·yào}{是否|shì·fǒu}{发票|fā·piào}{吗|ma}？', '{是否|shì·fǒu}{您|nín}{发票|fā·piào}{需要|xū·yào}{吗|ma}？'], why: 'A {是否|shìfǒu} mellé nem kell {吗|ma}.', point: 2 },
    { q: '„A neten a dolgok rendszerint olcsóbbak."', a: '{网上|wǎng shàng}{的|de}{东西|dōng·xi}{往往|wǎng·wǎng}{比较|bǐ·jiào}{便宜|pián·yi}。', wrong: ['{网上|wǎng shàng}{往往|wǎng·wǎng}{的|de}{东西|dōng·xi}{便宜|pián·yi}{比较|bǐ·jiào}。', '{往往|wǎng·wǎng}{的|de}{东西|dōng·xi}{网上|wǎng shàng}{比较|bǐ·jiào}{便宜|pián·yi}。', '{网上|wǎng shàng}{的|de}{东西|dōng·xi}{比较|bǐ·jiào}{便宜|pián·yi}{往往|wǎng·wǎng}。'], why: 'A {往往|wǎngwǎng} az ige vagy a melléknév elé kerül.', point: 3 },
    { q: 'Melyik illik? {你|nǐ}{以后|yǐ·hòu}{要|yào}___{来|lái}{玩儿|wánr}。', a: '{常常|cháng·cháng}', wrong: ['{往往|wǎng·wǎng}', '{偶尔|ǒu·ěr}', '{是否|shì·fǒu}'], why: 'Kérésben, a jövőről {常常|chángcháng} áll.', point: 3 },
    { q: 'Mit fejez ki a {往往|wǎngwǎng}?', a: 'szabályszerűséget', wrong: ['kérést', 'jövőbeli tervet', 'egyszeri eseményt'], why: 'Tapasztalaton alapuló „rendszerint".', point: 3 },
    { q: '„Csak néha veszek ruhát a neten."', a: '{我|wǒ}{只|zhǐ}{偶尔|ǒu·ěr}{在|zài}{网上|wǎng shàng}{买|mǎi}{衣服|yī·fu}。', wrong: ['{我|wǒ}{在|zài}{网上|wǎng shàng}{买|mǎi}{衣服|yī·fu}{只|zhǐ}{偶尔|ǒu·ěr}。', '{偶尔|ǒu·ěr}{只|zhǐ}{我|wǒ}{衣服|yī·fu}{在|zài}{网上|wǎng shàng}{买|mǎi}。', '{我|wǒ}{只|zhǐ}{在|zài}{网上|wǎng shàng}{偶尔|ǒu·ěr}{衣服|yī·fu}{买|mǎi}。'], why: 'A + {只偶尔|zhǐ ǒu\'ěr} + ige.', point: 4 },
    { q: 'Mi a {偶尔|ǒu\'ěr} ellentéte?', a: '{经常|jīngcháng}', wrong: ['{往往|wǎngwǎng}', '{也许|yěxǔ}', '{终于|zhōngyú}'], why: '{偶尔|ǒu\'ěr} „néha" ↔ {经常|jīngcháng} „gyakran".', point: 4 },
    { q: '„Vettem ruhát, cipőt, könyvet, ilyesmit." (hétköznapi)', a: '{我|wǒ}{买|mǎi}{了|le}{衣服|yī·fu}、{鞋|xié}、{书|shū}{什么的|shén·me de}。', wrong: ['{我|wǒ}{买|mǎi}{了|le}{什么的|shén·me de}{衣服|yī·fu}、{鞋|xié}、{书|shū}。', '{我|wǒ}{买|mǎi}{了|le}{什么|shén·me}{衣服|yī·fu}、{鞋|xié}、{书|shū}{的|de}？', '{什么的|shén·me de}{我|wǒ}{买|mǎi}{了|le}{衣服|yī·fu}、{鞋|xié}、{书|shū}。'], why: 'A felsorolás végén {什么的|shénme de}.', point: 5 },
    { q: 'Melyik illik hivatalos szövegbe a felsorolás végére?', a: '{等|děng}', wrong: ['{什么的|shénme de}', '{吧|ba}', '{呢|ne}'], why: 'Az {等|děng} írott, a {什么的|shénme de} beszélt.', point: 5 },
    { q: 'Mit jelent a {快递|kuàidì}?', a: 'gyorsposta, csomag', wrong: ['webbolt', 'számla', 'árengedmény'], why: '{三个快递|sān ge kuàidì} „három csomag".' },
    { q: 'Mit jelent: {我想退货|wǒ xiǎng tuì huò}。', a: 'Vissza szeretném küldeni az árut.', wrong: ['Szeretnék még egyet rendelni.', 'Szeretném kifizetni az árut.', 'Szeretném kicsomagolni.'], why: '{退货|tuì huò} „árut visszaküld".' },
    { q: 'Mit jelent a {质量|zhìliàng}?', a: 'minőség', wrong: ['mennyiség', 'méret', 'szín'], why: '{质量不一定好|zhìliàng bù yídìng hǎo}.' },
    { q: 'Mit jelent a {客服|kèfú}?', a: 'ügyfélszolgálat', wrong: ['vendég', 'futár', 'pénztár'], why: 'A {客户服务|kèhù fúwù} rövidítése.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 4 · 8. LECKE — 首先…其次, 一方面…另一方面, 按时 · 准时, 从…起, 提前 · 推迟
   ════════════════════════════════════════════════════ */
{
  id: 'l58', no: 58, badge: '8', kicker: 'HSK 4 · 8. lecke', label: 'HSK 4 · 8. lecke',
  title: 'Időbeosztás — először, másodszor, végül',
  lead: 'Munkát tervezel: sorba veszed a lépéseket (首先…其次…最后), két szempontot mérlegelsz (一方面…另一方面), határidőről és pontosságról beszélsz (按时 · 准时), megmondod, mikortól érvényes valami (从…起), és időpontot hozol előre vagy halasztasz el (提前 · 推迟).',
  cando: [
    'Sorrendbe állítod a teendőket: 首先…，其次…，最后….',
    'Két szempontot mérlegelsz: 一方面…，另一方面….',
    'Megkülönbözteted a 按时 („határidőre, előírás szerint") és a 准时 („pontosan") jelentését.',
    'Kezdőidőpontot adsz meg (从…起), előrehozol és elhalasztasz (提前 · 推迟).'
  ],
  intro: [
    'A cég jövő hónapban kiállításon vesz részt, a szervezés Annára vár. Chen igazgató azt kérdezi, hogyan halad — és rossz hírt hoz: az ügyfél három nappal előbbre szeretné hozni a kezdést.',
    'Ebben a leckében az időbeosztás nyelvét tanulod: a lépések sorrendjét ({首先|shǒuxiān}, {其次|qícì}), a szempontokat ({一方面|yì fāngmiàn}), a pontosságot ({准时|zhǔnshí}) és az időpontok mozgatását ({提前|tíqián}, {推迟|tuīchí}).'
  ],
  dialogue: {
    title: 'Három nappal korábban',
    scene: 'Csütörtök délelőtt Chen igazgató irodájában. Chen igazgató és Anna.',
    lines: [
      { who: 'Chen', zh: '{安娜|Ān·nà}，{下|xià}{个|ge}{月|yuè}{的|de}{展览|zhǎn·lǎn}{准备|zhǔn·bèi}{得|de}{怎么样|zěn·me·yàng}{了|le}？', hu: 'Anna, hogy áll a jövő havi kiállítás előkészítése?' },
      { who: 'Anna', zh: '{我|wǒ}{做|zuò}{了|le}{一|yì}{张|zhāng}{时间表|shí·jiān·biǎo}。{首先|shǒu·xiān}{联系|lián·xì}{客户|kè·hù}，{其次|qí·cì}{准备|zhǔn·bèi}{材料|cái·liào}，{最后|zuì·hòu}{布置|bù·zhì}{会场|huì·chǎng}。', hu: 'Készítettem egy időbeosztást. Először felveszem a kapcsolatot az ügyfelekkel, másodszor előkészítem az anyagokat, végül berendezzük a termet.' },
      { who: 'Chen', zh: '{很|hěn}{好|hǎo}。{不过|bú·guò}{客户|kè·hù}{希望|xī·wàng}{展览|zhǎn·lǎn}{提前|tí·qián}{三|sān}{天|tiān}{开始|kāi·shǐ}，{你|nǐ}{能|néng}{按时|àn shí}{完成|wán·chéng}{吗|ma}？', hu: 'Nagyon jó. De az ügyfél szeretné, ha a kiállítás három nappal korábban kezdődne. Határidőre el tudsz készülni?' },
      { who: 'Anna', zh: '{一方面|yì fāng·miàn}{时间|shí·jiān}{比较|bǐ·jiào}{紧|jǐn}，{另一方面|lìng yì fāng·miàn}{我们|wǒ·men}{人|rén}{也|yě}{不|bú}{够|gòu}……', hu: 'Egyrészt elég szoros az idő, másrészt kevesen is vagyunk…' },
      { who: 'Chen', zh: '{从|cóng}{明天|míng·tiān}{起|qǐ}，{周杰|Zhōu Jié}{也|yě}{来|lái}{帮|bāng}{你|nǐ}。', hu: 'Holnaptól Zhou Jie is segít neked.' },
      { who: 'Anna', zh: '{太|tài}{好|hǎo}{了|le}！{那|nà}{展览|zhǎn·lǎn}{一定|yí dìng}{能|néng}{准时|zhǔn shí}{开始|kāi·shǐ}。', hu: 'Nagyszerű! Akkor a kiállítás biztosan pontosan kezdődhet.' },
      { who: 'Chen', zh: '{对|duì}{了|le}，{今天|jīn·tiān}{的|de}{会|huì}{推迟|tuī·chí}{到|dào}{下午|xià·wǔ}{三|sān}{点|diǎn}{了|le}，{别|bié}{忘|wàng}{了|le}。', hu: 'Ja, és a mai értekezletet délután háromra halasztottuk, el ne felejtsd.' }
    ],
    notes: [
      'A {时间表|shíjiānbiǎo} „időbeosztás, menetrend", a {布置|bùzhì} „berendez, feldíszít", a {会场|huìchǎng} „rendezvény helyszíne, terem".',
      'A {紧|jǐn} „szoros, feszes": {时间很紧|shíjiān hěn jǐn} „szoros az idő", {这双鞋有点儿紧|zhè shuāng xié yǒudiǎnr jǐn} „ez a cipő kicsit szorít".',
      'Az {对了|duì le} beszélgetésben „ja, és még valami": új témát vezet be.'
    ]
  },
  points: [
    {
      title: '{首先|shǒuxiān} … {其次|qícì} …', sub: 'először …, másodszor …',
      pattern: '{首先|shǒu·xiān} …，{其次|qí·cì} …，{最后|zuì·hòu} …',
      body: 'A {首先|shǒuxiān} „először, mindenekelőtt" és a {其次|qícì} „másodszor, továbbá" lépéseket vagy érveket sorol. Utánuk jöhet a {最后|zuìhòu} „végül": {首先联系客户，其次准备材料，最后布置会场|shǒuxiān liánxì kèhù, qícì zhǔnbèi cáiliào, zuìhòu bùzhì huìchǎng}. A {首先|shǒuxiān} egyedül is állhat: {学汉语，首先要学好发音|xué Hànyǔ, shǒuxiān yào xué hǎo fāyīn} „a kínaitanulásban mindenekelőtt a kiejtést kell jól megtanulni".',
      examples: [
        { zh: '{首先|shǒu·xiān}{联系|lián·xì}{客户|kè·hù}，{其次|qí·cì}{准备|zhǔn·bèi}{材料|cái·liào}，{最后|zuì·hòu}{布置|bù·zhì}{会场|huì·chǎng}。', hu: 'Először felvesszük a kapcsolatot az ügyfelekkel, másodszor előkészítjük az anyagokat, végül berendezzük a termet.' },
        { zh: '{学|xué}{汉语|Hàn·yǔ}，{首先|shǒu·xiān}{要|yào}{学|xué}{好|hǎo}{发音|fā yīn}。', hu: 'A kínaitanulásban mindenekelőtt a kiejtést kell jól megtanulni.' }
      ]
    },
    {
      title: '{一方面|yì fāngmiàn} … {另一方面|lìng yì fāngmiàn} …', sub: 'egyrészt …, másrészt …',
      pattern: '{一方面|yì fāng·miàn} + A，{另一方面|lìng yì fāng·miàn} + B',
      body: 'Két szempontot, két okot vagy egy dolog két oldalát állítja egymás mellé: {一方面时间比较紧，另一方面我们人也不够|yì fāngmiàn shíjiān bǐjiào jǐn, lìng yì fāngmiàn wǒmen rén yě bú gòu} „egyrészt szoros az idő, másrészt kevesen is vagyunk". A második részben gyakran ott a {也|yě} vagy a {又|yòu}.',
      examples: [
        { zh: '{一方面|yì fāng·miàn}{时间|shí·jiān}{比较|bǐ·jiào}{紧|jǐn}，{另一方面|lìng yì fāng·miàn}{我们|wǒ·men}{人|rén}{也|yě}{不|bú}{够|gòu}。', hu: 'Egyrészt elég szoros az idő, másrészt kevesen is vagyunk.' },
        { zh: '{我|wǒ}{来|lái}{中国|Zhōng·guó}，{一方面|yì fāng·miàn}{是|shì}{为了|wèi·le}{工作|gōng·zuò}，{另一方面|lìng yì fāng·miàn}{是|shì}{想|xiǎng}{学|xué}{汉语|Hàn·yǔ}。', hu: 'Egyrészt a munka miatt jöttem Kínába, másrészt kínaiul szeretnék tanulni.' }
      ]
    },
    {
      title: '{按时|ànshí} · {准时|zhǔnshí}', sub: 'határidőre, előírás szerint · pontosan',
      pattern: '{按时|àn shí} + ige · {准时|zhǔn shí} + ige · A + {很|hěn} + {准时|zhǔn shí}',
      body: 'A {按时|ànshí} azt jelenti: a <b>megszabott idő szerint</b> — határidőre, rendszeresen: {按时完成|ànshí wánchéng} „határidőre elkészül", {按时吃药|ànshí chī yào} „rendszeresen szedi a gyógyszert". A {准时|zhǔnshí} „pontosan, se nem előbb, se nem később": {准时开始|zhǔnshí kāishǐ} „pontosan kezdődik". A {准时|zhǔnshí} melléknév is lehet: {他很准时|tā hěn zhǔnshí} „nagyon pontos ember"; a {按时|ànshí} nem.',
      tables: [
        { caption: 'Mikor melyik?',
          head: ['', 'Jelentés', 'Példa'],
          rows: [
            ['{按时|àn shí}', 'határidőre, rendszeresen', '{按时|àn shí}{完成|wán·chéng} · {按时|àn shí}{吃|chī}{药|yào}'],
            ['{准时|zhǔn shí}', 'pontosan (időpontra)', '{准时|zhǔn shí}{开始|kāi·shǐ} · {他|tā}{很|hěn}{准时|zhǔn shí}']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{能|néng}{按时|àn shí}{完成|wán·chéng}{吗|ma}？', hu: 'Határidőre el tudsz készülni?' },
        { zh: '{展览|zhǎn·lǎn}{早上|zǎo·shang}{九|jiǔ}{点|diǎn}{准时|zhǔn shí}{开始|kāi·shǐ}。', hu: 'A kiállítás reggel pontban kilenckor kezdődik.' }
      ],
      mistakes: [
        { bad: '{他|tā}{这个|zhè·ge}{人|rén}{很|hěn}{按时|àn shí}。', good: '{他|tā}{这个|zhè·ge}{人|rén}{很|hěn}{准时|zhǔn shí}。', why: 'Melléknévként („pontos ember") csak a {准时|zhǔnshí} áll.' }
      ]
    },
    {
      title: '{从|cóng} … {起|qǐ}', sub: '…-tól/-től kezdve',
      pattern: '{从|cóng} + időpont + {起|qǐ}，…',
      body: 'A {从|cóng} + időpont + {起|qǐ} azt mondja meg, <b>mikortól</b> érvényes valami: {从明天起，周杰也来帮你|cóng míngtiān qǐ, Zhōu Jié yě lái bāng nǐ} „holnaptól Zhou Jie is segít neked". Jelentése azonos a {从…开始|cóng … kāishǐ} szerkezetével, de rövidebb, kissé választékosabb. Hivatalos közleményekben nagyon gyakori.',
      examples: [
        { zh: '{从|cóng}{明天|míng·tiān}{起|qǐ}，{周杰|Zhōu Jié}{也|yě}{来|lái}{帮|bāng}{你|nǐ}。', hu: 'Holnaptól Zhou Jie is segít neked.' },
        { zh: '{从|cóng}{下|xià}{个|ge}{月|yuè}{起|qǐ}，{公司|gōng·sī}{九|jiǔ}{点|diǎn}{上班|shàng bān}。', hu: 'Jövő hónaptól a cégnél kilenckor kezdődik a munka.' }
      ]
    },
    {
      title: '{提前|tíqián} · {推迟|tuīchí}', sub: 'előrehoz · elhalaszt',
      pattern: '{提前|tí·qián} + (időtartam) + ige · {推迟|tuī·chí} + {到|dào} + időpont',
      body: 'A {提前|tíqián} „előrehoz, korábban tesz": {提前三天开始|tíqián sān tiān kāishǐ} „három nappal korábban kezdődik", {请提前十分钟到|qǐng tíqián shí fēnzhōng dào} „kérjük, tíz perccel korábban érkezzen". A {推迟|tuīchí} „elhalaszt, későbbre tesz": {会推迟到下午三点了|huì tuīchí dào xiàwǔ sān diǎn le} „az értekezletet délután háromra halasztották". Az új időpontot a {到|dào}, a különbséget az időtartam adja meg.',
      examples: [
        { zh: '{客户|kè·hù}{希望|xī·wàng}{展览|zhǎn·lǎn}{提前|tí·qián}{三|sān}{天|tiān}{开始|kāi·shǐ}。', hu: 'Az ügyfél szeretné, ha a kiállítás három nappal korábban kezdődne.' },
        { zh: '{今天|jīn·tiān}{的|de}{会|huì}{推迟|tuī·chí}{到|dào}{下午|xià·wǔ}{三|sān}{点|diǎn}{了|le}。', hu: 'A mai értekezletet délután háromra halasztották.' }
      ]
    }
  ],
  phrases: [
    { zh: '{时间|shí·jiān}{太|tài}{紧|jǐn}{了|le}。', hu: 'Túl szoros az idő.' },
    { zh: '{我们|wǒ·men}{分|fēn}{一下|yí xià}{工|gōng}{吧|ba}。', hu: 'Osszuk el a munkát.' },
    { zh: '{请|qǐng}{提前|tí·qián}{十|shí}{分钟|fēn·zhōng}{到|dào}。', hu: 'Kérjük, tíz perccel korábban érkezz.' },
    { zh: '{对|duì}{了|le}，{还|hái}{有|yǒu}{一|yí}{件|jiàn}{事|shì}。', hu: 'Ja, és még valami.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{首先|shǒu·xiān}', pinyin: 'shǒuxiān', hu: 'először, mindenekelőtt' },
        { zh: '{其次|qí·cì}', pinyin: 'qícì', hu: 'másodszor, továbbá' },
        { zh: '{一方面|yì fāng·miàn}', pinyin: 'yì fāngmiàn', hu: 'egyrészt' },
        { zh: '{准时|zhǔn shí}', pinyin: 'zhǔnshí', hu: 'pontos; pontosan' },
        { zh: '{提前|tí·qián}', pinyin: 'tíqián', hu: 'előrehoz, korábban' },
        { zh: '{推迟|tuī·chí}', pinyin: 'tuīchí', hu: 'elhalaszt' },
        { zh: '{起|qǐ}', pinyin: 'qǐ', hu: '(cóng … qǐ) …-tól kezdve' },
        { zh: '{展览|zhǎn·lǎn}', pinyin: 'zhǎnlǎn', hu: 'kiállítás' },
        { zh: '{紧|jǐn}', pinyin: 'jǐn', hu: 'szoros, feszes' },
        { zh: '{完成|wán·chéng}', pinyin: 'wánchéng', hu: 'befejez, elkészít' },
        { zh: '{效率|xiào·lǜ}', pinyin: 'xiàolǜ', hu: 'hatékonyság' },
        { zh: '{时间表|shí·jiān·biǎo}', pinyin: 'shíjiānbiǎo', hu: 'időbeosztás, menetrend' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{布置|bù·zhì}', pinyin: 'bùzhì', hu: 'berendez, feldíszít' },
        { zh: '{会场|huì·chǎng}', pinyin: 'huìchǎng', hu: 'rendezvény helyszíne' },
        { zh: '{日程|rì·chéng}', pinyin: 'rìchéng', hu: 'napirend, program' },
        { zh: '{守时|shǒu shí}', pinyin: 'shǒushí', hu: 'pontos (tartja az időt)' }
      ] }
  ],
  culture: [
    { title: 'Pontosság és rugalmasság', text: 'Kínai üzleti találkozókra illik pontosan, sőt néhány perccel korábban érkezni ({守时|shǒushí}). Közben a tervek gyakran az utolsó pillanatban változnak ({临时|línshí} „ideiglenes, rögtönzött"): az időpontot előrehozzák vagy elhalasztják, ezért a rugalmasság legalább olyan fontos, mint a pontosság.' },
    { title: 'Kilenc-kilenc-hat', text: 'A 996 (kiejtve: jiǔ jiǔ liù) kifejezés a technológiai cégek egykori munkarendjét jelöli: reggel kilenctől este kilencig, heti hat napon át. Sokat vitatták, a hatóságok 2021-ben törvénysértőnek nevezték; a fiatalok körében ma a munka és a magánélet egyensúlya is fontos téma.' }
  ],
  reading: {
    title: '{安娜|Ān·nà}{的|de}{时间表|shí·jiān·biǎo}', titleHu: 'Anna időbeosztása',
    text: [
      { zh: '{因为|yīn·wèi}{展览|zhǎn·lǎn}{提前|tí·qián}{了|le}{三|sān}{天|tiān}，{安娜|Ān·nà}{这|zhè}{几|jǐ}{天|tiān}{特别|tè·bié}{忙|máng}。', hu: 'Mivel a kiállítást három nappal előrehozták, Anna ezekben a napokban különösen elfoglalt.' },
      { zh: '{她|tā}{做|zuò}{了|le}{一|yì}{张|zhāng}{时间表|shí·jiān·biǎo}：{首先|shǒu·xiān}{联系|lián·xì}{客户|kè·hù}，{其次|qí·cì}{准备|zhǔn·bèi}{材料|cái·liào}。', hu: 'Készített egy időbeosztást: először felveszi a kapcsolatot az ügyfelekkel, aztán előkészíti az anyagokat.' },
      { zh: '{从|cóng}{星期一|xīng·qī·yī}{起|qǐ}，{周杰|Zhōu Jié}{也|yě}{来|lái}{帮|bāng}{她|tā}。{一方面|yì fāng·miàn}{他|tā}{很|hěn}{有|yǒu}{经验|jīng·yàn}，{另一方面|lìng yì fāng·miàn}{他|tā}{认识|rèn·shi}{很|hěn}{多|duō}{客户|kè·hù}。', hu: 'Hétfőtől Zhou Jie is segít neki. Egyrészt nagy a tapasztalata, másrészt sok ügyfelet ismer.', par: true },
      { zh: '{他们|tā·men}{每天|měi tiān}{都|dōu}{按时|àn shí}{完成|wán·chéng}{时间表|shí·jiān·biǎo}{上|shang}{的|de}{事|shì}，{效率|xiào·lǜ}{很|hěn}{高|gāo}。', hu: 'Minden nap határidőre elvégzik, ami az időbeosztásban áll; nagyon hatékonyan dolgoznak.' },
      { zh: '{星期五|xīng·qī·wǔ}{早上|zǎo·shang}{九|jiǔ}{点|diǎn}，{展览|zhǎn·lǎn}{准时|zhǔn shí}{开始|kāi·shǐ}{了|le}，{陈|Chén}{经理|jīng·lǐ}{非常|fēi·cháng}{满意|mǎn·yì}。', hu: 'Pénteken reggel pontban kilenckor megkezdődött a kiállítás, Chen igazgató nagyon elégedett volt.', par: true }
    ],
    words: [ { zh: '{经验|jīng·yàn}', hu: 'tapasztalat' } ],
    questions: [
      { q: 'Miért volt Anna különösen elfoglalt?', a: 'előrehozták a kiállítást', wrong: ['elhalasztották a kiállítást', 'beteg lett a kollégája', 'új lakásba költözött'], why: '{展览提前了三天|zhǎnlǎn tíqián le sān tiān}.' },
      { q: 'Mi volt az első teendő az időbeosztásban?', a: 'kapcsolatba lépni az ügyfelekkel', wrong: ['előkészíteni az anyagokat', 'berendezni a termet', 'megírni a meghívókat'], why: '{首先联系客户|shǒuxiān liánxì kèhù}.' },
      { q: 'Miért jó, hogy Zhou Jie segít?', a: 'tapasztalt, és sok ügyfelet ismer', wrong: ['ő dönt mindenben a cégnél', 'jól beszél magyarul és angolul', 'közel lakik a kiállítóhelyhez'], why: '{一方面他很有经验，另一方面他认识很多客户|yì fāngmiàn tā hěn yǒu jīngyàn, lìng yì fāngmiàn tā rènshi hěn duō kèhù}.' },
      { q: 'Mikor kezdődött a kiállítás?', a: 'pénteken pontban kilenckor', wrong: ['pénteken tízkor, késéssel', 'hétfőn reggel kilenckor', 'csütörtökön délután háromkor'], why: '{星期五早上九点，展览准时开始了|xīngqīwǔ zǎoshang jiǔ diǎn, zhǎnlǎn zhǔnshí kāishǐ le}.' }
    ]
  },
  quiz: [
    { q: '„Először felvesszük a kapcsolatot az ügyfelekkel, másodszor előkészítjük az anyagokat."', a: '{首先|shǒu·xiān}{联系|lián·xì}{客户|kè·hù}，{其次|qí·cì}{准备|zhǔn·bèi}{材料|cái·liào}。', wrong: ['{其次|qí·cì}{联系|lián·xì}{客户|kè·hù}，{首先|shǒu·xiān}{准备|zhǔn·bèi}{材料|cái·liào}。', '{联系|lián·xì}{首先|shǒu·xiān}{客户|kè·hù}，{准备|zhǔn·bèi}{其次|qí·cì}{材料|cái·liào}。', '{首先|shǒu·xiān}{客户|kè·hù}{联系|lián·xì}，{材料|cái·liào}{其次|qí·cì}{准备|zhǔn·bèi}。'], why: '{首先|shǒuxiān} …, {其次|qícì} ….', point: 1 },
    { q: 'Mit jelent a {其次|qícì}?', a: 'másodszor, továbbá', wrong: ['végül', 'mindenekelőtt', 'ezért'], why: '{首先|shǒuxiān} „először" → {其次|qícì} „másodszor".', point: 1 },
    { q: '„Egyrészt szoros az idő, másrészt kevesen is vagyunk."', a: '{一方面|yì fāng·miàn}{时间|shí·jiān}{很|hěn}{紧|jǐn}，{另一方面|lìng yì fāng·miàn}{人|rén}{也|yě}{不|bú}{够|gòu}。', wrong: ['{一方面|yì fāng·miàn}{时间|shí·jiān}{很|hěn}{紧|jǐn}，{一方面|yì fāng·miàn}{人|rén}{也|yě}{另|lìng}{不|bú}{够|gòu}。', '{另一方面|lìng yì fāng·miàn}{时间|shí·jiān}{很|hěn}{紧|jǐn}{一方面|yì fāng·miàn}，{人|rén}{也|yě}{不|bú}{够|gòu}。', '{时间|shí·jiān}{一方面|yì fāng·miàn}{紧|jǐn}{很|hěn}，{人|rén}{另一方面|lìng yì fāng·miàn}{够|gòu}{不|bú}。'], why: '{一方面|yì fāngmiàn} A, {另一方面|lìng yì fāngmiàn} B.', point: 2 },
    { q: 'Mit jelent: {我来中国，一方面是为了工作，另一方面是想学汉语|wǒ lái Zhōngguó, yì fāngmiàn shì wèile gōngzuò, lìng yì fāngmiàn shì xiǎng xué Hànyǔ}。', a: 'Egyrészt a munka miatt jöttem, másrészt kínaiul akarok tanulni.', wrong: ['Csak a munka miatt jöttem, nem tanulni.', 'Előbb dolgozom, aztán kínaiul tanulok.', 'A munkám miatt nincs időm kínaiul tanulni.'], why: 'Két ok egymás mellett.', point: 2 },
    { q: 'Melyik illik? {他|tā}{这个|zhè·ge}{人|rén}{很|hěn}___。', a: '{准时|zhǔn shí}', wrong: ['{按时|àn shí}', '{提前|tí·qián}', '{首先|shǒu·xiān}'], why: 'Melléknévként csak a {准时|zhǔnshí} áll.', point: 3 },
    { q: 'Melyik illik? {医生|yī·shēng}{说|shuō}{要|yào}___{吃|chī}{药|yào}。', a: '{按时|àn shí}', wrong: ['{准时|zhǔn shí}', '{推迟|tuī·chí}', '{其次|qí·cì}'], why: 'Előírás szerint, rendszeresen: {按时吃药|ànshí chī yào}.', point: 3 },
    { q: '„Határidőre el tudsz készülni?"', a: '{你|nǐ}{能|néng}{按时|àn shí}{完成|wán·chéng}{吗|ma}？', wrong: ['{你|nǐ}{能|néng}{完成|wán·chéng}{按时|àn shí}{吗|ma}？', '{你|nǐ}{按时|àn shí}{完成|wán·chéng}{能|néng}{不|bu}{吗|ma}？', '{按时|àn shí}{你|nǐ}{完成|wán·chéng}{能|néng}{吗|ma}？'], why: '{按时|ànshí} + ige.', point: 3 },
    { q: '„Holnaptól Zhou Jie is segít neked."', a: '{从|cóng}{明天|míng·tiān}{起|qǐ}，{周杰|Zhōu Jié}{也|yě}{来|lái}{帮|bāng}{你|nǐ}。', wrong: ['{起|qǐ}{明天|míng·tiān}{从|cóng}，{周杰|Zhōu Jié}{也|yě}{来|lái}{帮|bāng}{你|nǐ}。', '{从|cóng}{起|qǐ}{明天|míng·tiān}，{周杰|Zhōu Jié}{也|yě}{来|lái}{帮|bāng}{你|nǐ}。', '{周杰|Zhōu Jié}{从|cóng}{也|yě}{明天|míng·tiān}{来|lái}{起|qǐ}{帮|bāng}{你|nǐ}。'], why: '{从|cóng} + időpont + {起|qǐ}.', point: 4 },
    { q: 'Mivel egyezik a {从|cóng}…{起|qǐ} jelentése?', a: '{从|cóng}…{开始|kāishǐ}', wrong: ['{到|dào}…{为止|wéizhǐ}', '{一|yī}…{就|jiù}', '{先|xiān}…{再|zài}'], why: '„…-tól kezdve".', point: 4 },
    { q: '„Az ügyfél három nappal korábban szeretné kezdeni."', a: '{客户|kè·hù}{希望|xī·wàng}{提前|tí·qián}{三|sān}{天|tiān}{开始|kāi·shǐ}。', wrong: ['{客户|kè·hù}{希望|xī·wàng}{推迟|tuī·chí}{三|sān}{天|tiān}{开始|kāi·shǐ}。', '{客户|kè·hù}{希望|xī·wàng}{开始|kāi·shǐ}{三|sān}{天|tiān}{提前|tí·qián}。', '{客户|kè·hù}{提前|tí·qián}{希望|xī·wàng}{开始|kāi·shǐ}{三|sān}{天|tiān}。'], why: '{提前|tíqián} + időtartam + ige.', point: 5 },
    { q: 'Mit jelent: {会推迟到下午三点了|huì tuīchí dào xiàwǔ sān diǎn le}。', a: 'Az értekezletet délután háromra halasztották.', wrong: ['Az értekezletet délután háromra hozták előre.', 'Az értekezlet délután háromig tart.', 'Az értekezlet délután háromkor véget ért.'], why: '{推迟|tuīchí} „elhalaszt".', point: 5 },
    { q: 'Mi a {提前|tíqián} ellentéte?', a: '{推迟|tuīchí}', wrong: ['{准时|zhǔnshí}', '{按时|ànshí}', '{首先|shǒuxiān}'], why: 'Előrehoz ↔ elhalaszt.', point: 5 },
    { q: 'Mit jelent a {展览|zhǎnlǎn}?', a: 'kiállítás', wrong: ['értekezlet', 'ügyfél', 'szerződés'], why: '{下个月的展览|xià ge yuè de zhǎnlǎn}.' },
    { q: 'Mit jelent: {时间太紧了|shíjiān tài jǐn le}。', a: 'Túl szoros az idő.', wrong: ['Rengeteg időnk van.', 'Lejárt az idő.', 'Rossz az időpont.'], why: '{紧|jǐn} „szoros".' },
    { q: 'Mit jelent a {效率|xiàolǜ}?', a: 'hatékonyság', wrong: ['tapasztalat', 'minőség', 'határidő'], why: '{效率很高|xiàolǜ hěn gāo} „nagyon hatékony".' },
    { q: 'Mit jelent: {对了，还有一件事|duì le, hái yǒu yí jiàn shì}。', a: 'Ja, és még valami.', wrong: ['Igen, ez így helyes.', 'Nem, ez nem igaz.', 'Rendben, akkor ennyi.'], why: 'Az {对了|duì le} új témát vezet be.' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 4 · 9. LECKE — 难道, 到底 · 究竟, 怪不得 · 难怪, 不是…吗, 可
   ════════════════════════════════════════════════════ */
{
  id: 'l59', no: 59, badge: '9', kicker: 'HSK 4 · 9. lecke', label: 'HSK 4 · 9. lecke',
  title: 'Kié ez a sok piszkos tál? — vita a lakótárssal',
  lead: 'Vitatkozol és kibékülsz: szónoki kérdéssel tiltakozol (难道…吗？), türelmetlenül rákérdezel (到底 · 究竟), rájössz az okra (怪不得 · 难怪), emlékeztetsz (不是…吗？), és nyomatékosan fogalmazol (可).',
  cando: [
    'Szónoki kérdéssel tiltakozol: 难道…吗？',
    'Türelmetlenül, nyomatékosan kérdezel: 到底 · 究竟….',
    'Kifejezed, hogy most már érted az okot: 原来…，怪不得 / 难怪….',
    'Emlékeztetsz (不是…吗？), és nyomatékot adsz a mondatnak (可).'
  ],
  intro: [
    'Anna egy hónapja közösen bérel lakást Lin Jinggel, hogy spóroljon. Egy reggel halom piszkos edényt talál a konyhában — és kitör a vita. A végén kiderül, mi az oka annak, hogy Lin Jing napközben mindig alszik.',
    'Ebben a leckében az érzelmes beszéd eszközeit tanulod. Ezek a szavak erős színezetet adnak, ezért barátok között természetesek, idegenekkel szemben viszont könnyen udvariatlanul hangzanak.'
  ],
  dialogue: {
    title: 'Piszkos edények',
    scene: 'Szerda reggel Anna és Lin Jing közös lakásának konyhájában.',
    lines: [
      { who: 'Anna', zh: '{林静|Lín Jìng}，{厨房|chú·fáng}{里|li}{又|yòu}{有|yǒu}{一|yì}{堆|duī}{脏|zāng}{碗|wǎn}。{你|nǐ}{不是|bú shì}{说|shuō}{今天|jīn·tiān}{洗|xǐ}{吗|ma}？', hu: 'Lin Jing, megint egy halom piszkos tál van a konyhában. Nem azt mondtad, hogy ma elmosogatsz?' },
      { who: 'Lin Jing', zh: '{那些|nà·xiē}{碗|wǎn}{不|bú}{是|shì}{我|wǒ}{一|yí}{个|ge}{人|rén}{用|yòng}{的|de}！{难道|nán·dào}{你|nǐ}{觉得|jué·de}{都|dōu}{是|shì}{我|wǒ}{用|yòng}{的|de}{吗|ma}？', hu: 'Azokat nem én egyedül használtam! Csak nem gondolod, hogy mind az enyém?' },
      { who: 'Anna', zh: '{那|nà}{到底|dào·dǐ}{是|shì}{谁|shéi}{用|yòng}{的|de}？{我|wǒ}{这|zhè}{两|liǎng}{天|tiān}{可|kě}{一|yí}{次|cì}{饭|fàn}{都|dōu}{没|méi}{做|zuò}。', hu: 'Akkor mégis ki használta? Én ebben a két napban egyszer sem főztem.' },
      { who: 'Lin Jing', zh: '……{对不起|duì·bu·qǐ}，{是|shì}{我|wǒ}{朋友|péng·you}{昨天|zuó·tiān}{来|lái}{吃|chī}{饭|fàn}{了|le}。{我|wǒ}{最近|zuì·jìn}{上|shàng}{夜班|yè bān}，{太|tài}{累|lèi}{了|le}，{就|jiù}{忘|wàng}{了|le}。', hu: '…Bocs, tegnap a barátaim jöttek át vacsorázni. Mostanában éjszakás vagyok, nagyon fáradt voltam, és elfelejtettem.' },
      { who: 'Anna', zh: '{原来|yuán·lái}{你|nǐ}{上|shàng}{夜班|yè bān}！{怪不得|guài·bu·de}{你|nǐ}{白天|bái·tiān}{总|zǒng}{在|zài}{睡觉|shuì jiào}。', hu: 'Szóval éjszakás vagy! Nem csoda, hogy napközben mindig alszol.' },
      { who: 'Lin Jing', zh: '{是|shì}{啊|a}。{我|wǒ}{现在|xiàn·zài}{就|jiù}{去|qù}{洗|xǐ}。{以后|yǐ·hòu}{我们|wǒ·men}{做|zuò}{个|ge}{值日表|zhí rì biǎo}{吧|ba}？', hu: 'Hát igen. Most rögtön elmosogatok. Csináljunk ezentúl egy beosztást?' },
      { who: 'Anna', zh: '{好|hǎo}{主意|zhǔ·yi}！{不过|bú·guò}{你|nǐ}{可|kě}{别|bié}{再|zài}{忘|wàng}{了|le}！', hu: 'Jó ötlet! De aztán többet el ne felejtsd!' }
    ],
    notes: [
      'A {堆|duī} „halom", mérőszóként is: {一堆脏碗|yì duī zāng wǎn} „egy halom piszkos tál".',
      'A {上夜班|shàng yèbān} „éjszakai műszakban dolgozik", a {值日表|zhírìbiǎo} „ügyeleti (takarítási) beosztás".',
      'Az {原来|yuánlái} itt „szóval, kiderült, hogy": az új felismerést vezeti be, utána gyakran {怪不得|guàibude} jön.'
    ]
  },
  points: [
    {
      title: '{难道|nándào} … ({吗|ma})？', sub: 'csak nem …? talán …?',
      pattern: '{难道|nán·dào} + kijelentés + ({吗|ma})？',
      body: 'A {难道|nándào} szónoki kérdést vezet be: a beszélő nem választ vár, hanem tiltakozik, csodálkozik. A mondat az ellenkezőjét állítja annak, amit kérdez: {难道你觉得都是我用的吗|nándào nǐ juéde dōu shì wǒ yòng de ma} „csak nem gondolod, hogy mind az enyém?" = nyilván nem az enyém mind. A {难道|nándào} állhat az alany előtt vagy után; a végén gyakran {吗|ma}.',
      examples: [
        { zh: '{难道|nán·dào}{你|nǐ}{觉得|jué·de}{都|dōu}{是|shì}{我|wǒ}{用|yòng}{的|de}{吗|ma}？', hu: 'Csak nem gondolod, hogy mind én használtam?' },
        { zh: '{这么|zhè·me}{简单|jiǎn·dān}{的|de}{事|shì}，{你|nǐ}{难道|nán·dào}{不|bú}{会|huì}{吗|ma}？', hu: 'Ilyen egyszerű dolgot csak nem tudsz megcsinálni?' }
      ]
    },
    {
      title: '{到底|dàodǐ} · {究竟|jiūjìng}', sub: 'mégis, végül is (kérdésben)',
      pattern: '{到底|dào·dǐ} / {究竟|jiū·jìng} + kérdőszó · A-nem-A kérdés',
      body: 'Kérdésben a {到底|dàodǐ} türelmetlen, nyomatékos rákérdezés: „mégis, végül is, most akkor": {那到底是谁用的|nà dàodǐ shì shéi yòng de} „akkor mégis ki használta?". A {究竟|jiūjìng} ugyanezt jelenti, de választékosabb. Kérdőszóval vagy A-nem-A kérdéssel áll, {吗|ma}-s kérdésben nem: {你到底去不去|nǐ dàodǐ qù bu qù} „most akkor jössz vagy nem?".',
      examples: [
        { zh: '{那|nà}{到底|dào·dǐ}{是|shì}{谁|shéi}{用|yòng}{的|de}？', hu: 'Akkor mégis ki használta?' },
        { zh: '{这|zhè}{件|jiàn}{事|shì}{究竟|jiū·jìng}{是|shì}{怎么|zěn·me}{回|huí}{事|shì}？', hu: 'Mi történt ebben az ügyben tulajdonképpen?' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{到底|dào·dǐ}{去|qù}{吗|ma}？', good: '{你|nǐ}{到底|dào·dǐ}{去|qù}{不|bu}{去|qù}？', why: 'A {到底|dàodǐ} kérdőszóval vagy A-nem-A kérdéssel áll, {吗|ma}-val nem.' }
      ]
    },
    {
      title: '{怪不得|guàibude} · {难怪|nánguài}', sub: 'nem csoda, hogy …; szóval ezért …',
      pattern: '({原来|yuán·lái} + ok)，{怪不得|guài·bu·de} / {难怪|nán·guài} + következmény',
      body: 'Akkor mondjuk, amikor <b>rájövünk egy dolog okára</b>, és most már értjük: {原来你上夜班，怪不得白天总在睡觉|yuánlái nǐ shàng yèbān, guàibude báitiān zǒng zài shuìjiào} „szóval éjszakás vagy, nem csoda, hogy napközben alszol". A {难怪|nánguài} ugyanezt jelenti. Az ok előtt vagy után is állhat: {难怪这么冷，外面下雪了|nánguài zhème lěng, wàimiàn xià xuě le}.',
      examples: [
        { zh: '{原来|yuán·lái}{你|nǐ}{上|shàng}{夜班|yè bān}，{怪不得|guài·bu·de}{白天|bái·tiān}{总|zǒng}{在|zài}{睡觉|shuì jiào}。', hu: 'Szóval éjszakás vagy, nem csoda, hogy napközben mindig alszol.' },
        { zh: '{外面|wài·miàn}{下|xià}{雪|xuě}{了|le}，{难怪|nán·guài}{这么|zhè·me}{冷|lěng}。', hu: 'Odakint esik a hó, nem csoda, hogy ilyen hideg van.' }
      ]
    },
    {
      title: '{不是|bú shì} … {吗|ma}？', sub: 'hát nem …? nem azt mondtad, hogy …?',
      pattern: 'A + {不是|bú shì} + ige / főnév + {吗|ma}？',
      body: 'Ez a szónoki kérdés <b>emlékeztet</b> valamire, amit mindketten tudunk, gyakran szemrehányóan: {你不是说今天洗吗|nǐ bú shì shuō jīntiān xǐ ma} „nem azt mondtad, hogy ma elmosogatsz?". A beszélő biztos benne, hogy a válasz „de igen". Hasonló hozzá: {你不是去过北京吗|nǐ bú shì qù guo Běijīng ma} „hát nem jártál már Pekingben?".',
      examples: [
        { zh: '{你|nǐ}{不是|bú shì}{说|shuō}{今天|jīn·tiān}{洗|xǐ}{碗|wǎn}{吗|ma}？', hu: 'Nem azt mondtad, hogy ma elmosogatsz?' },
        { zh: '{你|nǐ}{不是|bú shì}{去|qù}{过|guo}{北京|Běi·jīng}{吗|ma}？{怎么|zěn·me}{不|bù}{知道|zhī·dào}？', hu: 'Hát nem jártál már Pekingben? Hogyhogy nem tudod?' }
      ]
    },
    {
      title: '{可|kě}', sub: 'ám, bizony, aztán (nyomatékosító)',
      pattern: 'A + {可|kě} + melléknév / ige (+ {了|le})',
      body: 'Határozószóként a {可|kě} erős, beszélt nyelvi nyomatékot ad: {我可一次饭都没做|wǒ kě yí cì fàn dōu méi zuò} „én aztán egyszer sem főztem", {这儿的冬天可冷了|zhèr de dōngtiān kě lěng le} „itt bizony nagyon hideg a tél", {你可别再忘了|nǐ kě bié zài wàng le} „aztán többet el ne felejtsd!". Ne keverd a {可是|kěshì} „de" kötőszóval, amely tagmondat elején áll.',
      examples: [
        { zh: '{我|wǒ}{这|zhè}{两|liǎng}{天|tiān}{可|kě}{一|yí}{次|cì}{饭|fàn}{都|dōu}{没|méi}{做|zuò}。', hu: 'Én aztán ebben a két napban egyszer sem főztem.' },
        { zh: '{你|nǐ}{可|kě}{别|bié}{再|zài}{忘|wàng}{了|le}！', hu: 'Aztán többet el ne felejtsd!' }
      ]
    }
  ],
  phrases: [
    { zh: '{这|zhè}{是|shì}{误会|wù·huì}。', hu: 'Ez félreértés.' },
    { zh: '{别|bié}{生气|shēng qì}{了|le}。', hu: 'Ne haragudj már.' },
    { zh: '{是|shì}{我|wǒ}{不|bú}{对|duì}。', hu: 'Én hibáztam.' },
    { zh: '{好|hǎo}{主意|zhǔ·yi}！', hu: 'Jó ötlet!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{难道|nán·dào}', pinyin: 'nándào', hu: 'csak nem…? talán…?' },
        { zh: '{到底|dào·dǐ}', pinyin: 'dàodǐ', hu: 'mégis, végül is (kérdésben)' },
        { zh: '{究竟|jiū·jìng}', pinyin: 'jiūjìng', hu: 'tulajdonképpen, mégis' },
        { zh: '{怪不得|guài·bu·de}', pinyin: 'guàibude', hu: 'nem csoda, hogy' },
        { zh: '{难怪|nán·guài}', pinyin: 'nánguài', hu: 'nem csoda, hogy' },
        { zh: '{室友|shì·yǒu}', pinyin: 'shìyǒu', hu: 'lakótárs, szobatárs' },
        { zh: '{脏|zāng}', pinyin: 'zāng', hu: 'piszkos' },
        { zh: '{碗|wǎn}', pinyin: 'wǎn', hu: 'tál, tálka' },
        { zh: '{吵|chǎo}', pinyin: 'chǎo', hu: 'hangos; veszekszik' },
        { zh: '{误会|wù·huì}', pinyin: 'wùhuì', hu: 'félreértés; félreért' },
        { zh: '{道歉|dào qiàn}', pinyin: 'dào qiàn', hu: 'bocsánatot kér' },
        { zh: '{原谅|yuán·liàng}', pinyin: 'yuánliàng', hu: 'megbocsát' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{夜班|yè bān}', pinyin: 'yèbān', hu: 'éjszakai műszak' },
        { zh: '{堆|duī}', pinyin: 'duī', hu: 'halom' },
        { zh: '{值日表|zhí rì biǎo}', pinyin: 'zhírìbiǎo', hu: 'ügyeleti beosztás' },
        { zh: '{垃圾|lā·jī}', pinyin: 'lājī', hu: 'szemét' }
      ] }
  ],
  culture: [
    { title: 'Közös bérlés', text: 'A nagyvárosokban a lakbér nagyon magas, ezért a fiatal dolgozók gyakran közösen bérelnek lakást ({合租|hézū}): mindenkinek saját szobája van, a konyha és a fürdőszoba közös. A lakótársak sokszor idegenként kezdenek, és csak a közös szabályokon keresztül ismerik meg egymást.' },
    { title: 'Arc és szónoki kérdés', text: 'A kínai beszélgetésben fontos, hogy senki ne veszítse el az arcát ({面子|miànzi}). A {难道|nándào} és a {不是|bú shì}…{吗|ma} kérdések erős szemrehányást hordoznak, ezért idegenekkel vagy feljebbvalóval szemben kerülendők; ilyenkor egy {不好意思|bù hǎoyìsi} „elnézést" sokat finomít.' }
  ],
  reading: {
    title: '{安娜|Ān·nà}{和|hé}{林静|Lín Jìng}', titleHu: 'Anna és Lin Jing',
    text: [
      { zh: '{为了|wèi·le}{省|shěng}{钱|qián}，{安娜|Ān·nà}{上|shàng}{个|ge}{月|yuè}{开始|kāi·shǐ}{和|hé}{林静|Lín Jìng}{合租|hé zū}。', hu: 'Hogy spóroljon, Anna múlt hónapban elkezdett közösen bérelni Lin Jinggel.' },
      { zh: '{开始|kāi·shǐ}{的|de}{时候|shí·hou}，{安娜|Ān·nà}{有点儿|yǒu diǎnr}{不|bù}{明白|míng·bai}：{林静|Lín Jìng}{白天|bái·tiān}{为什么|wèi shén·me}{总|zǒng}{在|zài}{睡觉|shuì jiào}？', hu: 'Eleinte Anna nem nagyon értette: miért alszik Lin Jing napközben mindig?' },
      { zh: '{有|yǒu}{一|yì}{天|tiān}，{厨房|chú·fáng}{里|li}{有|yǒu}{很|hěn}{多|duō}{脏|zāng}{碗|wǎn}，{两|liǎng}{个|ge}{人|rén}{差点儿|chà diǎnr}{吵|chǎo}{起来|qǐ·lai}。', hu: 'Egy nap rengeteg piszkos tál volt a konyhában, és kis híján összevesztek.', par: true },
      { zh: '{后来|hòu·lái}{安娜|Ān·nà}{才|cái}{知道|zhī·dào}，{林静|Lín Jìng}{最近|zuì·jìn}{上|shàng}{夜班|yè bān}，{难怪|nán·guài}{她|tā}{那么|nà·me}{累|lèi}。', hu: 'Anna csak később tudta meg, hogy Lin Jing mostanában éjszakás — nem csoda, hogy olyan fáradt.' },
      { zh: '{林静|Lín Jìng}{向|xiàng}{安娜|Ān·nà}{道歉|dào qiàn}{了|le}。{现在|xiàn·zài}{她们|tā·men}{有|yǒu}{了|le}{值日表|zhí rì biǎo}，{再|zài}{也|yě}{没|méi}{吵|chǎo}{过|guo}{架|jià}。', hu: 'Lin Jing bocsánatot kért Annától. Most már van ügyeleti beosztásuk, és többé nem vesztek össze.', par: true }
    ],
    words: [ { zh: '{合租|hé zū}', hu: 'közösen bérel' } ],
    questions: [
      { q: 'Miért kezdett Anna közösen bérelni?', a: 'hogy pénzt spóroljon', wrong: ['mert félt egyedül', 'mert Lin Jing kérte', 'mert közel van a munkahely'], why: '{为了省钱|wèile shěng qián}.' },
      { q: 'Mit nem értett Anna eleinte?', a: 'miért alszik Lin Jing napközben', wrong: ['miért nem főz soha Lin Jing', 'miért szól éjjel hangos zene', 'miért nem fizet Lin Jing lakbért'], why: '{林静白天为什么总在睡觉|Lín Jìng báitiān wèi shénme zǒng zài shuìjiào}.' },
      { q: 'Miért olyan fáradt Lin Jing?', a: 'éjszakai műszakban dolgozik', wrong: ['egész héten beteg volt', 'sokat tanul a vizsgára', 'minden este vendégei vannak'], why: '{林静最近上夜班|Lín Jìng zuìjìn shàng yèbān}.' },
      { q: 'Mi változott a végén?', a: 'van ügyeleti beosztásuk', wrong: ['Lin Jing elköltözött', 'Anna mosogatógépet vett', 'többé nem főznek otthon'], why: '{现在她们有了值日表|xiànzài tāmen yǒu le zhírìbiǎo}.' }
    ]
  },
  quiz: [
    { q: '„Csak nem gondolod, hogy mind én használtam?"', a: '{难道|nán·dào}{你|nǐ}{觉得|jué·de}{都|dōu}{是|shì}{我|wǒ}{用|yòng}{的|de}{吗|ma}？', wrong: ['{你|nǐ}{觉得|jué·de}{难道|nán·dào}{我|wǒ}{都|dōu}{用|yòng}{是|shì}{的|de}？', '{难道|nán·dào}{都|dōu}{是|shì}{我|wǒ}{你|nǐ}{觉得|jué·de}{用|yòng}{吗|ma}？', '{你|nǐ}{难道|nán·dào}{用|yòng}{的|de}{觉得|jué·de}{是|shì}{我|wǒ}{都|dōu}{吗|ma}？'], why: '{难道|nándào} + kijelentés + {吗|ma}？', point: 1 },
    { q: 'Mit állít valójában: {难道你不知道吗|nándào nǐ bù zhīdào ma}？', a: 'Biztosan tudod.', wrong: ['Biztosan nem tudod.', 'Nem tudom, tudod-e.', 'Kérdezd meg mástól.'], why: 'A {难道|nándào} az ellenkezőjét állítja.', point: 1 },
    { q: '„Akkor mégis ki használta?"', a: '{那|nà}{到底|dào·dǐ}{是|shì}{谁|shéi}{用|yòng}{的|de}？', wrong: ['{那|nà}{到底|dào·dǐ}{是|shì}{谁|shéi}{用|yòng}{的|de}{吗|ma}？', '{那|nà}{谁|shéi}{是|shì}{用|yòng}{到底|dào·dǐ}{的|de}？', '{到底|dào·dǐ}{那|nà}{用|yòng}{的|de}{是|shì}{谁|shéi}{吗|ma}？'], why: '{到底|dàodǐ} + kérdőszó, {吗|ma} nélkül.', point: 2 },
    { q: 'Melyik mondat helyes?', a: '{你|nǐ}{到底|dào·dǐ}{去|qù}{不|bu}{去|qù}？', wrong: ['{你|nǐ}{到底|dào·dǐ}{去|qù}{吗|ma}？', '{你|nǐ}{去|qù}{到底|dào·dǐ}{吗|ma}？', '{到底|dào·dǐ}{你|nǐ}{去|qù}{吗|ma}？'], why: 'A {到底|dàodǐ} A-nem-A kérdéssel áll.', point: 2 },
    { q: 'Miben más a {究竟|jiūjìng}, mint a {到底|dàodǐ}?', a: 'választékosabb', wrong: ['tagadó jelentésű', 'csak a múltról szól', 'csak {吗|ma}-val áll'], why: 'Jelentésük azonos, a {究竟|jiūjìng} írottabb.', point: 2 },
    { q: '„Szóval éjszakás vagy, nem csoda, hogy napközben alszol."', a: '{原来|yuán·lái}{你|nǐ}{上|shàng}{夜班|yè bān}，{怪不得|guài·bu·de}{白天|bái·tiān}{总|zǒng}{在|zài}{睡觉|shuì jiào}。', wrong: ['{怪不得|guài·bu·de}{你|nǐ}{上|shàng}{夜班|yè bān}，{原来|yuán·lái}{白天|bái·tiān}{总|zǒng}{在|zài}{睡觉|shuì jiào}。', '{原来|yuán·lái}{你|nǐ}{怪不得|guài·bu·de}{夜班|yè bān}{上|shàng}，{白天|bái·tiān}{睡觉|shuì jiào}{总|zǒng}{在|zài}。', '{你|nǐ}{上|shàng}{夜班|yè bān}{原来|yuán·lái}{怪不得|guài·bu·de}，{白天|bái·tiān}{总|zǒng}{在|zài}{睡觉|shuì jiào}{吗|ma}。'], why: '{原来|yuánlái} + ok, {怪不得|guàibude} + következmény.', point: 3 },
    { q: 'Mikor mondjuk: {难怪|nánguài}?', a: 'amikor rájövünk az okra', wrong: ['amikor bocsánatot kérünk', 'amikor megtiltunk valamit', 'amikor tervet készítünk'], why: '„Nem csoda, hogy …".', point: 3 },
    { q: 'Mit jelent: {外面下雪了，难怪这么冷|wàimiàn xià xuě le, nánguài zhème lěng}。', a: 'Esik a hó, nem csoda, hogy ilyen hideg van.', wrong: ['Esik a hó, mégsem hideg.', 'Ha esik a hó, hideg lesz.', 'Nem esik a hó, mégis hideg van.'], why: '{难怪|nánguài} „nem csoda, hogy".', point: 3 },
    { q: '„Nem azt mondtad, hogy ma elmosogatsz?"', a: '{你|nǐ}{不是|bú shì}{说|shuō}{今天|jīn·tiān}{洗|xǐ}{碗|wǎn}{吗|ma}？', wrong: ['{你|nǐ}{说|shuō}{不是|bú shì}{今天|jīn·tiān}{洗|xǐ}{碗|wǎn}{呢|ne}？', '{不是|bú shì}{你|nǐ}{今天|jīn·tiān}{说|shuō}{碗|wǎn}{洗|xǐ}{吗|ma}？', '{你|nǐ}{不|bù}{说|shuō}{今天|jīn·tiān}{是|shì}{洗|xǐ}{碗|wǎn}{了|le}{吗|ma}？'], why: 'A + {不是|bú shì} + ige + {吗|ma}？', point: 4 },
    { q: 'Mit vár a beszélő erre: {你不是去过北京吗|nǐ bú shì qù guo Běijīng ma}？', a: 'hogy „de igen, jártam"', wrong: ['hogy „nem, sosem jártam"', 'hogy elmondod, mikor mész', 'hogy elmeséled az utat'], why: 'A {不是|bú shì}…{吗|ma} emlékeztet, „de igen" választ vár.', point: 4 },
    { q: '„Itt bizony nagyon hideg a tél!"', a: '{这儿|zhèr}{的|de}{冬天|dōng·tiān}{可|kě}{冷|lěng}{了|le}！', wrong: ['{这儿|zhèr}{的|de}{冬天|dōng·tiān}{冷|lěng}{可|kě}{了|le}！', '{可|kě}{这儿|zhèr}{的|de}{冬天|dōng·tiān}{了|le}{冷|lěng}！', '{这儿|zhèr}{可是|kě·shì}{的|de}{冬天|dōng·tiān}{冷|lěng}！'], why: 'A + {可|kě} + melléknév + {了|le}.', point: 5 },
    { q: 'Mit jelent: {你可别再忘了|nǐ kě bié zài wàng le}！', a: 'Aztán többet el ne felejtsd!', wrong: ['Nyugodtan elfelejtheted.', 'De hiszen elfelejtetted!', 'Lehet, hogy megint elfelejted.'], why: 'A {可|kě} nyomatékot ad a tiltásnak.', point: 5 },
    { q: 'Mit jelent a {脏|zāng}?', a: 'piszkos', wrong: ['tiszta', 'törött', 'üres'], why: '{脏碗|zāng wǎn} „piszkos tál".' },
    { q: 'Mit jelent a {误会|wùhuì}?', a: 'félreértés', wrong: ['bocsánatkérés', 'veszekedés', 'megbeszélés'], why: '{这是误会|zhè shì wùhuì} „ez félreértés".' },
    { q: 'Mit jelent: {林静向安娜道歉了|Lín Jìng xiàng Ānnà dào qiàn le}。', a: 'Lin Jing bocsánatot kért Annától.', wrong: ['Lin Jing megköszönte Annának.', 'Lin Jing megbocsátott Annának.', 'Lin Jing megszidta Annát.'], why: '{道歉|dào qiàn} „bocsánatot kér".' },
    { q: 'Mit jelent a {室友|shìyǒu}?', a: 'lakótárs', wrong: ['szomszéd', 'kolléga', 'főbérlő'], why: '{室|shì} „szoba" + {友|yǒu} „barát".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 4 · 10. LECKE — 随着, 渐渐, 仍然, 从来不 · 从来没…过, 曾经
   ════════════════════════════════════════════════════ */
{
  id: 'l60', no: 60, badge: '10', kicker: 'HSK 4 · 10. lecke', label: 'HSK 4 · 10. lecke',
  title: 'Régi barát érkezik — ahogy a város változik',
  lead: 'Régi baráttal beszélgetsz: változásról mesélsz (随着…), lassú alakulásról (渐渐), arról, ami változatlan maradt (仍然), arról, amit soha nem csinálsz vagy még sosem tapasztaltál (从来不 · 从来没…过), és arról, ami egykor volt (曾经).',
  cando: [
    'Összekapcsolod a változást az okával: 随着…，….',
    'Lassú, fokozatos változást írsz le: 渐渐….',
    'Kifejezed, hogy valami változatlan: 仍然….',
    'Megkülönbözteted a 从来不 és a 从来没…过 jelentését, és a múltról beszélsz (曾经).'
  ],
  intro: [
    'Wang Ming, Anna pekingi egyetemi barátja, ma egy nagy pekingi cégnél dolgozik. Üzleti útra jön Sanghajba, és két év után végre találkoznak egy kávézóban.',
    'Ebben a leckében az idő múlásáról beszélsz: mi változott ({随着|suízhe}, {渐渐|jiànjiàn}), mi maradt ugyanaz ({仍然|réngrán}), és mi volt egykor ({曾经|céngjīng}).'
  ],
  dialogue: {
    title: 'Két év után',
    scene: 'Szombat délután egy sanghaji kávézóban. Anna és Wang Ming.',
    lines: [
      { who: 'Wang Ming', zh: '{安娜|Ān·nà}！{好|hǎo}{久|jiǔ}{不|bú}{见|jiàn}！{你|nǐ}{仍然|réng·rán}{跟|gēn}{两|liǎng}{年|nián}{前|qián}{一样|yí yàng}。', hu: 'Anna! Rég nem láttalak! Ugyanolyan vagy, mint két éve.' },
      { who: 'Anna', zh: '{你|nǐ}{也|yě}{没|méi}{怎么|zěn·me}{变|biàn}！{我们|wǒ·men}{曾经|céng·jīng}{天天|tiān·tiān}{一起|yì·qǐ}{去|qù}{图书馆|tú·shū·guǎn}，{你|nǐ}{还|hái}{记得|jì·de}{吗|ma}？', hu: 'Te sem változtál sokat! Valamikor minden nap együtt jártunk a könyvtárba, emlékszel?' },
      { who: 'Wang Ming', zh: '{当然|dāng·rán}{记得|jì·de}！{你|nǐ}{习惯|xí·guàn}{上海|Shàng·hǎi}{的|de}{生活|shēng·huó}{了|le}{吗|ma}？', hu: 'Persze hogy emlékszem! Megszoktad már a sanghaji életet?' },
      { who: 'Anna', zh: '{刚|gāng}{来|lái}{的|de}{时候|shí·hou}{不|bú}{太|tài}{习惯|xí·guàn}，{后来|hòu·lái}{渐渐|jiàn·jiàn}{习惯|xí·guàn}{了|le}。{不过|bú·guò}{我|wǒ}{从来|cóng·lái}{没|méi}{吃|chī}{过|guo}{这么|zhè·me}{甜|tián}{的|de}{菜|cài}！', hu: 'Amikor ideértem, nem nagyon, aztán lassan megszoktam. De ilyen édes ételeket még sosem ettem!' },
      { who: 'Wang Ming', zh: '{哈哈|hā·hā}，{上海|Shàng·hǎi}{菜|cài}{是|shì}{有点儿|yǒu diǎnr}{甜|tián}。{我|wǒ}{五|wǔ}{年|nián}{前|qián}{来|lái}{过|guo}{一|yí}{次|cì}，{随着|suí·zhe}{城市|chéng·shì}{的|de}{发展|fā·zhǎn}，{这里|zhè·lǐ}{的|de}{变化|biàn·huà}{真|zhēn}{大|dà}。', hu: 'Haha, a sanghaji konyha tényleg kicsit édes. Öt éve jártam itt egyszer — ahogy a város fejlődött, rengeteget változott.' },
      { who: 'Anna', zh: '{是|shì}{啊|a}，{高楼|gāo lóu}{越来越|yuè lái yuè}{多|duō}。{不过|bú·guò}{我|wǒ}{还是|hái·shi}{喜欢|xǐ·huan}{老|lǎo}{弄堂|lòng·táng}。', hu: 'Igen, egyre több a felhőkarcoló. De én még mindig a régi sikátorokat szeretem.' },
      { who: 'Wang Ming', zh: '{我|wǒ}{也|yě}{是|shì}。{我|wǒ}{从来|cóng·lái}{不|bú}{去|qù}{大|dà}{商场|shāng·chǎng}，{明天|míng·tiān}{你|nǐ}{带|dài}{我|wǒ}{去|qù}{逛逛|guàng·guang}{弄堂|lòng·táng}{吧|ba}！', hu: 'Én is. Nagy bevásárlóközpontba sosem járok — holnap vigyél el sétálni a sikátorokba!' }
    ],
    notes: [
      'A {好久不见|hǎo jiǔ bú jiàn} „rég nem láttalak" régi ismerősök üdvözlése.',
      'A {弄堂|lòngtáng} a sanghaji régi lakónegyedek szűk utcája — Pekingben ugyanezt {胡同|hútòng}-nak hívják.',
      'Az {没怎么变|méi zěnme biàn} „nem sokat változott": a {没怎么|méi zěnme} + ige „nem nagyon, alig".'
    ]
  },
  points: [
    {
      title: '{随着|suízhe}', sub: 'ahogy …, … -val együtt',
      pattern: '{随着|suí·zhe} + főnévi szerkezet，A + változás',
      body: 'A {随着|suízhe} azt mondja meg, minek a nyomán, mivel párhuzamosan változik valami: {随着城市的发展，这里的变化真大|suízhe chéngshì de fāzhǎn, zhèlǐ de biànhuà zhēn dà} „ahogy a város fejlődött, rengeteget változott itt". Utána többnyire főnévi szerkezet áll (… {的发展|de fāzhǎn}, … {的变化|de biànhuà}), a második tagmondatban pedig a változás: {越来越|yuè lái yuè}, {渐渐|jiànjiàn}, {变|biàn}….',
      examples: [
        { zh: '{随着|suí·zhe}{城市|chéng·shì}{的|de}{发展|fā·zhǎn}，{这里|zhè·lǐ}{的|de}{变化|biàn·huà}{真|zhēn}{大|dà}。', hu: 'Ahogy a város fejlődött, rengeteget változott itt.' },
        { zh: '{随着|suí·zhe}{时间|shí·jiān}{的|de}{变化|biàn·huà}，{我|wǒ}{的|de}{想法|xiǎng·fǎ}{也|yě}{变|biàn}{了|le}。', hu: 'Az idővel a gondolkodásom is megváltozott.' }
      ]
    },
    {
      title: '{渐渐|jiànjiàn}', sub: 'lassanként, fokozatosan',
      pattern: 'A + {渐渐|jiàn·jiàn} (+ {地|de}) + ige / melléknév + {了|le}',
      body: 'A {渐渐|jiànjiàn} lassú, fokozatos, természetes változást ír le: {后来渐渐习惯了|hòulái jiànjiàn xíguàn le} „aztán lassan megszoktam", {天渐渐黑了|tiān jiànjiàn hēi le} „lassan besötétedett". Utána gyakran {地|de} áll, a mondat végén pedig az új állapotot jelző {了|le}.',
      examples: [
        { zh: '{刚|gāng}{来|lái}{的|de}{时候|shí·hou}{不|bú}{太|tài}{习惯|xí·guàn}，{后来|hòu·lái}{渐渐|jiàn·jiàn}{习惯|xí·guàn}{了|le}。', hu: 'Eleinte nem nagyon szoktam meg, aztán lassan igen.' },
        { zh: '{天|tiān}{渐渐|jiàn·jiàn}{黑|hēi}{了|le}，{路|lù}{上|shang}{的|de}{人|rén}{也|yě}{少|shǎo}{了|le}。', hu: 'Lassan besötétedett, az utcán is kevesebben lettek.' }
      ]
    },
    {
      title: '{仍然|réngrán}', sub: 'még mindig, továbbra is',
      pattern: 'A + {仍然|réng·rán} + ige / melléknév',
      body: 'A {仍然|réngrán} azt fejezi ki, hogy valami <b>nem változott</b>, az idő vagy egy akadály ellenére sem: {你仍然跟两年前一样|nǐ réngrán gēn liǎng nián qián yíyàng} „ugyanolyan vagy, mint két éve". A beszélt nyelvi {还是|háishi}, {还|hái} választékosabb párja. Gyakran áll {虽然|suīrán} után: {虽然很累，他仍然坚持跑步|suīrán hěn lèi, tā réngrán jiānchí pǎobù} „bár fáradt, továbbra is fut".',
      examples: [
        { zh: '{两|liǎng}{年|nián}{过去|guò·qù}{了|le}，{你|nǐ}{仍然|réng·rán}{跟|gēn}{以前|yǐ·qián}{一样|yí yàng}。', hu: 'Eltelt két év, és ugyanolyan vagy, mint régen.' },
        { zh: '{虽然|suī·rán}{很|hěn}{累|lèi}，{他|tā}{仍然|réng·rán}{每|měi}{天|tiān}{跑|pǎo}{步|bù}。', hu: 'Bár fáradt, továbbra is fut minden nap.' }
      ]
    },
    {
      title: '{从来不|cónglái bù} · {从来没|cónglái méi} … {过|guo}', sub: 'soha nem (szokás) · még soha (tapasztalat)',
      pattern: '{从来|cóng·lái} + {不|bù} + ige · {从来|cóng·lái} + {没|méi} + ige + {过|guo}',
      body: 'A {从来|cónglái} „soha, mindig is" tagadással áll. {从来不|cónglái bù} + ige: <b>szokás, elv</b> — {我从来不去大商场|wǒ cónglái bú qù dà shāngchǎng} „nagy bevásárlóközpontba sosem járok". {从来没|cónglái méi} + ige + {过|guo}: <b>még soha nem tapasztalt</b> — {我从来没吃过这么甜的菜|wǒ cónglái méi chī guo zhème tián de cài} „ilyen édes ételt még sosem ettem".',
      tables: [
        { caption: 'Szokás vagy tapasztalat?',
          head: ['', 'Jelentés', 'Példa'],
          rows: [
            ['{从来|cóng·lái}{不|bù} + ige', 'soha nem szokta', '{他|tā}{从来|cóng·lái}{不|bù}{喝|hē}{酒|jiǔ}。'],
            ['{从来|cóng·lái}{没|méi} + ige + {过|guo}', 'még soha nem tette', '{我|wǒ}{从来|cóng·lái}{没|méi}{去|qù}{过|guo}{西藏|Xī·zàng}。']
          ] }
      ],
      examples: [
        { zh: '{我|wǒ}{从来|cóng·lái}{没|méi}{吃|chī}{过|guo}{这么|zhè·me}{甜|tián}{的|de}{菜|cài}。', hu: 'Ilyen édes ételt még sosem ettem.' },
        { zh: '{我|wǒ}{从来|cóng·lái}{不|bú}{去|qù}{大|dà}{商场|shāng·chǎng}。', hu: 'Nagy bevásárlóközpontba sosem járok.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{从来|cóng·lái}{不|bú}{去|qù}{过|guo}{西藏|Xī·zàng}。', good: '{我|wǒ}{从来|cóng·lái}{没|méi}{去|qù}{过|guo}{西藏|Xī·zàng}。', why: 'A {过|guo} tapasztalatot jelöl, ezt {没|méi} tagadja, nem {不|bù}.' }
      ]
    },
    {
      title: '{曾经|céngjīng}', sub: 'egykor, valamikor (régen)',
      pattern: 'A + {曾经|céng·jīng} + ige (+ {过|guo})',
      body: 'A {曾经|céngjīng} azt mondja, hogy valami <b>egykor megtörtént vagy fennállt</b>, de már a múlté: {我们曾经天天一起去图书馆|wǒmen céngjīng tiāntiān yìqǐ qù túshūguǎn} „valamikor minden nap együtt jártunk a könyvtárba". Gyakran {过|guo} kíséri: {他曾经在上海工作过|tā céngjīng zài Shànghǎi gōngzuò guo} „egykor Sanghajban dolgozott". Tagadáskor a {曾经|céngjīng} elmarad: {我没去过|wǒ méi qù guo}.',
      examples: [
        { zh: '{我们|wǒ·men}{曾经|céng·jīng}{天天|tiān·tiān}{一起|yì·qǐ}{去|qù}{图书馆|tú·shū·guǎn}。', hu: 'Valamikor minden nap együtt jártunk a könyvtárba.' },
        { zh: '{他|tā}{曾经|céng·jīng}{在|zài}{上海|Shàng·hǎi}{工作|gōng·zuò}{过|guo}{两|liǎng}{年|nián}。', hu: 'Egykor két évig Sanghajban dolgozott.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{没|méi}{曾经|céng·jīng}{去|qù}{过|guo}{西安|Xī·ān}。', good: '{我|wǒ}{没|méi}{去|qù}{过|guo}{西安|Xī·ān}。', why: 'Tagadó mondatban a {曾经|céngjīng} elmarad.' }
      ]
    }
  ],
  phrases: [
    { zh: '{好|hǎo}{久|jiǔ}{不|bú}{见|jiàn}！', hu: 'Rég nem láttalak!' },
    { zh: '{你|nǐ}{一点儿|yì diǎnr}{都|dōu}{没|méi}{变|biàn}。', hu: 'Semmit sem változtál.' },
    { zh: '{最近|zuì·jìn}{怎么样|zěn·me·yàng}？', hu: 'Mi újság mostanában?' },
    { zh: '{常|cháng}{联系|lián·xì}{啊|a}！', hu: 'Tartsuk a kapcsolatot!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{随着|suí·zhe}', pinyin: 'suízhe', hu: 'ahogy …, … nyomán' },
        { zh: '{渐渐|jiàn·jiàn}', pinyin: 'jiànjiàn', hu: 'lassanként, fokozatosan' },
        { zh: '{仍然|réng·rán}', pinyin: 'réngrán', hu: 'még mindig, továbbra is' },
        { zh: '{曾经|céng·jīng}', pinyin: 'céngjīng', hu: 'egykor, valamikor' },
        { zh: '{变化|biàn·huà}', pinyin: 'biànhuà', hu: 'változás; változik' },
        { zh: '{发展|fā·zhǎn}', pinyin: 'fāzhǎn', hu: 'fejlődés; fejlődik' },
        { zh: '{留学|liú xué}', pinyin: 'liú xué', hu: 'külföldön tanul' },
        { zh: '{熟悉|shú·xī}', pinyin: 'shúxī', hu: 'ismerős; jól ismer' },
        { zh: '{适应|shì·yìng}', pinyin: 'shìyìng', hu: 'alkalmazkodik' },
        { zh: '{印象|yìn·xiàng}', pinyin: 'yìnxiàng', hu: 'benyomás' },
        { zh: '{交通|jiāo·tōng}', pinyin: 'jiāotōng', hu: 'közlekedés' },
        { zh: '{环境|huán·jìng}', pinyin: 'huánjìng', hu: 'környezet' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{弄堂|lòng·táng}', pinyin: 'lòngtáng', hu: 'sikátor (Sanghajban)' },
        { zh: '{高楼|gāo lóu}', pinyin: 'gāolóu', hu: 'magas ház, toronyház' },
        { zh: '{商场|shāng·chǎng}', pinyin: 'shāngchǎng', hu: 'bevásárlóközpont' },
        { zh: '{甜|tián}', pinyin: 'tián', hu: 'édes' }
      ] }
  ],
  culture: [
    { title: 'Sikátorok és kapuházak', text: 'Sanghaj régi lakónegyedei a {弄堂|lòngtáng} sikátorok mentén épültek; jellegzetes házuk a {石库门|shíkùmén} „kőkapus ház", amely kínai és európai elemeket ötvöz. Sokat lebontottak, néhányat felújítottak: a {新天地|Xīntiāndì} negyedben ma kávézók és boltok működnek bennük.' },
    { title: 'Pudong harminc éve', text: 'A Huangpu folyó keleti partja, a {浦东|Pǔdōng}, az 1990-es évek elején még nagyrészt földeket és raktárakat jelentett. Ma itt áll a város jelképe, a {东方明珠|Dōngfāng Míngzhū} tévétorony, és Kína néhány legmagasabb épülete.' }
  ],
  reading: {
    title: '{老|lǎo}{朋友|péng·you}', titleHu: 'Régi barát',
    text: [
      { zh: '{王明|Wáng Míng}{是|shì}{安娜|Ān·nà}{在|zài}{北京|Běi·jīng}{留学|liú xué}{时|shí}{的|de}{同学|tóng·xué}，{他们|tā·men}{曾经|céng·jīng}{天天|tiān·tiān}{一起|yì·qǐ}{学习|xué·xí}。', hu: 'Wang Ming Anna pekingi tanulóéveinek évfolyamtársa; valamikor minden nap együtt tanultak.' },
      { zh: '{两|liǎng}{年|nián}{过去|guò·qù}{了|le}，{他们|tā·men}{仍然|réng·rán}{是|shì}{好|hǎo}{朋友|péng·you}。', hu: 'Eltelt két év, és még mindig jó barátok.' },
      { zh: '{这|zhè}{次|cì}{王明|Wáng Míng}{来|lái}{上海|Shàng·hǎi}{出差|chū chāi}，{发现|fā·xiàn}{随着|suí·zhe}{城市|chéng·shì}{的|de}{发展|fā·zhǎn}，{很|hěn}{多|duō}{老|lǎo}{弄堂|lòng·táng}{都|dōu}{不|bú}{见|jiàn}{了|le}。', hu: 'Wang Ming most üzleti útra jött Sanghajba, és azt vette észre, hogy a város fejlődésével sok régi sikátor eltűnt.', par: true },
      { zh: '{安娜|Ān·nà}{带|dài}{他|tā}{去|qù}{了|le}{一|yì}{条|tiáo}{安静|ān·jìng}{的|de}{老|lǎo}{弄堂|lòng·táng}，{王明|Wáng Míng}{说|shuō}{他|tā}{从来|cóng·lái}{没|méi}{见|jiàn}{过|guo}{这么|zhè·me}{有|yǒu}{意思|yì·si}{的|de}{地方|dì·fang}。', hu: 'Anna elvitte egy csendes régi sikátorba, és Wang Ming azt mondta, ilyen érdekes helyet még sosem látott.' },
      { zh: '{天|tiān}{渐渐|jiàn·jiàn}{黑|hēi}{了|le}，{两|liǎng}{个|ge}{老|lǎo}{朋友|péng·you}{还|hái}{在|zài}{聊|liáo}{北京|Běi·jīng}{的|de}{事|shì}。', hu: 'Lassan besötétedett, a két régi barát pedig még mindig a pekingi időkről beszélgetett.', par: true }
    ],
    words: [ { zh: '{出差|chū chāi}', hu: 'kiküldetésben, üzleti úton van' } ],
    questions: [
      { q: 'Honnan ismerik egymást?', a: 'pekingi évfolyamtársak voltak', wrong: ['sanghaji kollégák', 'budapesti szomszédok', 'egy kiránduláson ismerkedtek meg'], why: '{在北京留学时的同学|zài Běijīng liú xué shí de tóngxué}.' },
      { q: 'Milyen ma a kapcsolatuk?', a: 'még mindig jó barátok', wrong: ['már nem beszélnek', 'kollégák lettek', 'csak ritkán írnak'], why: '{他们仍然是好朋友|tāmen réngrán shì hǎo péngyou}.' },
      { q: 'Mit vett észre Wang Ming Sanghajban?', a: 'sok régi sikátor eltűnt', wrong: ['kevesebb lett az ember', 'olcsóbb lett minden', 'alig épült új ház'], why: '{很多老弄堂都不见了|hěn duō lǎo lòngtáng dōu bú jiàn le}.' },
      { q: 'Miről beszélgettek sötétedéskor?', a: 'a pekingi időkről', wrong: ['a munkájukról', 'a sanghaji ételekről', 'a jövő évi tervekről'], why: '{还在聊北京的事|hái zài liáo Běijīng de shì}.' }
    ]
  },
  quiz: [
    { q: '„Ahogy a város fejlődött, rengeteget változott itt."', a: '{随着|suí·zhe}{城市|chéng·shì}{的|de}{发展|fā·zhǎn}，{这里|zhè·lǐ}{变化|biàn·huà}{很|hěn}{大|dà}。', wrong: ['{城市|chéng·shì}{随着|suí·zhe}{的|de}{发展|fā·zhǎn}，{这里|zhè·lǐ}{很|hěn}{大|dà}{变化|biàn·huà}。', '{这里|zhè·lǐ}{变化|biàn·huà}{很|hěn}{大|dà}{随着|suí·zhe}，{城市|chéng·shì}{的|de}{发展|fā·zhǎn}。', '{随着|suí·zhe}{发展|fā·zhǎn}{的|de}{城市|chéng·shì}，{变化|biàn·huà}{这里|zhè·lǐ}{大|dà}{很|hěn}。'], why: '{随着|suízhe} + főnévi szerkezet, változás.', point: 1 },
    { q: 'Mi áll leggyakrabban a {随着|suízhe} után?', a: 'főnévi szerkezet', wrong: ['egy felszólítás', 'egy kérdőszó', 'egy mérőszó'], why: '{随着城市的发展|suízhe chéngshì de fāzhǎn}.', point: 1 },
    { q: '„Aztán lassan megszoktam."', a: '{后来|hòu·lái}{渐渐|jiàn·jiàn}{习惯|xí·guàn}{了|le}。', wrong: ['{后来|hòu·lái}{习惯|xí·guàn}{渐渐|jiàn·jiàn}{了|le}。', '{渐渐|jiàn·jiàn}{后来|hòu·lái}{了|le}{习惯|xí·guàn}。', '{后来|hòu·lái}{习惯|xí·guàn}{了|le}{渐渐|jiàn·jiàn}。'], why: 'A {渐渐|jiànjiàn} az ige elé kerül.', point: 2 },
    { q: 'Mit jelent: {天渐渐黑了|tiān jiànjiàn hēi le}。', a: 'Lassan besötétedett.', wrong: ['Hirtelen besötétedett.', 'Még nem sötétedett be.', 'Mindig sötét van.'], why: '{渐渐|jiànjiàn} „lassanként".', point: 2 },
    { q: '„Ugyanolyan vagy, mint két éve."', a: '{你|nǐ}{仍然|réng·rán}{跟|gēn}{两|liǎng}{年|nián}{前|qián}{一样|yí yàng}。', wrong: ['{你|nǐ}{跟|gēn}{两|liǎng}{年|nián}{前|qián}{一样|yí yàng}{仍然|réng·rán}。', '{仍然|réng·rán}{你|nǐ}{两|liǎng}{年|nián}{前|qián}{跟|gēn}{一样|yí yàng}。', '{你|nǐ}{跟|gēn}{仍然|réng·rán}{一样|yí yàng}{两|liǎng}{年|nián}{前|qián}。'], why: 'A + {仍然|réngrán} + állítmány.', point: 3 },
    { q: 'Melyik a {仍然|réngrán} beszélt nyelvi párja?', a: '{还是|háishi}', wrong: ['{曾经|céngjīng}', '{渐渐|jiànjiàn}', '{随着|suízhe}'], why: '{仍然|réngrán} = választékos „még mindig".', point: 3 },
    { q: '„Ilyen édes ételt még sosem ettem."', a: '{我|wǒ}{从来|cóng·lái}{没|méi}{吃|chī}{过|guo}{这么|zhè·me}{甜|tián}{的|de}{菜|cài}。', wrong: ['{我|wǒ}{从来|cóng·lái}{不|bù}{吃|chī}{过|guo}{这么|zhè·me}{甜|tián}{的|de}{菜|cài}。', '{我|wǒ}{没|méi}{从来|cóng·lái}{吃|chī}{这么|zhè·me}{甜|tián}{的|de}{菜|cài}{过|guo}。', '{从来|cóng·lái}{我|wǒ}{吃|chī}{过|guo}{没|méi}{这么|zhè·me}{甜|tián}{的|de}{菜|cài}。'], why: '{从来没|cónglái méi} + ige + {过|guo}.', point: 4 },
    { q: 'Melyik illik? {他|tā}{从来|cóng·lái}___{喝|hē}{酒|jiǔ}。 („Nem iszik, ez az elve.")', a: '{不|bù}', wrong: ['{没|méi}', '{过|guo}', '{了|le}'], why: 'Szokás, elv: {从来不|cónglái bù}.', point: 4 },
    { q: 'Mit jelent: {我从来不去大商场|wǒ cónglái bú qù dà shāngchǎng}。', a: 'Nagy bevásárlóközpontba sosem járok.', wrong: ['Még sosem voltam nagy bevásárlóközpontban.', 'Most nem megyek a bevásárlóközpontba.', 'Ritkán járok bevásárlóközpontba.'], why: '{从来不|cónglái bù} = szokás.', point: 4 },
    { q: '„Egykor két évig Sanghajban dolgozott."', a: '{他|tā}{曾经|céng·jīng}{在|zài}{上海|Shàng·hǎi}{工作|gōng·zuò}{过|guo}{两|liǎng}{年|nián}。', wrong: ['{他|tā}{在|zài}{上海|Shàng·hǎi}{曾经|céng·jīng}{过|guo}{工作|gōng·zuò}{两|liǎng}{年|nián}。', '{曾经|céng·jīng}{他|tā}{工作|gōng·zuò}{两|liǎng}{年|nián}{上海|Shàng·hǎi}{在|zài}{过|guo}。', '{他|tā}{工作|gōng·zuò}{曾经|céng·jīng}{过|guo}{在|zài}{上海|Shàng·hǎi}{两|liǎng}{年|nián}。'], why: 'A + {曾经|céngjīng} + hely + ige + {过|guo}.', point: 5 },
    { q: 'Melyik mondat helyes?', a: '{我|wǒ}{没|méi}{去|qù}{过|guo}{西安|Xī·ān}。', wrong: ['{我|wǒ}{没|méi}{曾经|céng·jīng}{去|qù}{过|guo}{西安|Xī·ān}。', '{我|wǒ}{曾经|céng·jīng}{没|méi}{去|qù}{西安|Xī·ān}{过|guo}。', '{我|wǒ}{不|bù}{曾经|céng·jīng}{去|qù}{过|guo}{西安|Xī·ān}。'], why: 'Tagadáskor a {曾经|céngjīng} elmarad.', point: 5 },
    { q: 'Mit jelent: {好久不见|hǎo jiǔ bú jiàn}！', a: 'Rég nem láttalak!', wrong: ['Viszontlátásra!', 'Örülök, hogy megismertelek!', 'Sokáig vártam rád!'], why: 'Régi ismerősök üdvözlése.' },
    { q: 'Mit jelent a {变化|biànhuà}?', a: 'változás', wrong: ['fejlődés', 'környezet', 'közlekedés'], why: '{变化真大|biànhuà zhēn dà} „rengeteget változott".' },
    { q: 'Mit jelent a {适应|shìyìng}?', a: 'alkalmazkodik', wrong: ['elfelejt', 'összehasonlít', 'elutasít'], why: '{适应新的环境|shìyìng xīn de huánjìng} „alkalmazkodik az új környezethez".' },
    { q: 'Mit jelent a {熟悉|shúxī}?', a: 'jól ismer, ismerős', wrong: ['idegen', 'kíváncsi', 'elfoglalt'], why: '{我对这里很熟悉|wǒ duì zhèlǐ hěn shúxī} „jól ismerem ezt a helyet".' },
    { q: 'Mit jelent a {印象|yìnxiàng}?', a: 'benyomás', wrong: ['emlék', 'vélemény', 'élmény'], why: '{印象很深|yìnxiàng hěn shēn} „mély benyomást tett".' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 4 · 11. LECKE — 对于, 使, 对…有好处, 在…方面, 值得
   ════════════════════════════════════════════════════ */
{
  id: 'l61', no: 61, badge: '11', kicker: 'HSK 4 · 11. lecke', label: 'HSK 4 · 11. lecke',
  title: 'Milyen szemét vagy? — szelektív gyűjtés',
  lead: 'Környezetvédelemről beszélsz: megnevezed a témát (对于…), elmondod, mi mit idéz elő (使), mi mire jó vagy rossz (对…有好处 · 坏处), melyik területről van szó (在…方面), és mit érdemes megtenni (值得).',
  cando: [
    'Bevezeted a témát: 对于…，….',
    'Hatást, okozást fejezel ki írott stílusban: A 使 B + ige / melléknév.',
    'Elmondod, mi mire jó vagy rossz: A 对 B 有好处 / 有坏处.',
    'Megnevezed a területet (在…方面), és ajánlasz valamit (值得 + ige).'
  ],
  intro: [
    'Sanghajban szigorú szabályok szerint kell szétválogatni a szemetet. Anna reggel munkába menet ki akarja dobni a szemetet, de a gyűjtőpontnál Zhang néni, a lakópark önkéntese megállítja.',
    'Ebben a leckében a közügyek, a környezet nyelvét tanulod. Sok szerkezete írott, hivatalos stílusú ({对于|duìyú}, {使|shǐ}) — hírekben, közleményekben, fogalmazásokban gyakran találkozol velük.'
  ],
  dialogue: {
    title: 'A gyűjtőpontnál',
    scene: 'Hétfő reggel a lakópark szemétgyűjtő pontjánál. Anna és Zhang néni.',
    lines: [
      { who: 'Zhang néni', zh: '{小|xiǎo}{姑娘|gū·niang}，{等|děng}{一下|yí xià}！{这个|zhè·ge}{瓶子|píng·zi}{不|bù}{能|néng}{扔|rēng}{在|zài}{这儿|zhèr}。', hu: 'Kislány, várj csak! Ezt az üveget nem dobhatod ide.' },
      { who: 'Anna', zh: '{对不起|duì·bu·qǐ}，{阿姨|ā·yí}。{对于|duì·yú}{垃圾|lā·jī}{分类|fēn lèi}，{我|wǒ}{还|hái}{不|bú}{太|tài}{了解|liǎo·jiě}。', hu: 'Elnézést, néni. A szelektív gyűjtésről még nem sokat tudok.' },
      { who: 'Zhang néni', zh: '{没|méi}{关系|guān·xi}。{上海|Shàng·hǎi}{的|de}{垃圾|lā·jī}{分|fēn}{四|sì}{种|zhǒng}：{可|kě}{回收|huí shōu}{物|wù}、{有害|yǒu hài}{垃圾|lā·jī}、{湿|shī}{垃圾|lā·jī}{和|hé}{干|gān}{垃圾|lā·jī}。{塑料|sù·liào}{瓶|píng}{是|shì}{可|kě}{回收|huí shōu}{物|wù}。', hu: 'Semmi baj. Sanghajban négyféle szemét van: újrahasznosítható, veszélyes, nedves és száraz. A műanyag palack újrahasznosítható.' },
      { who: 'Anna', zh: '{这么|zhè·me}{麻烦|má·fan}{啊|a}！{分|fēn}{得|de}{这么|zhè·me}{细|xì}，{真|zhēn}{的|de}{有|yǒu}{用|yòng}{吗|ma}？', hu: 'Ez aztán macerás! Ilyen alapos válogatásnak tényleg van értelme?' },
      { who: 'Zhang néni', zh: '{当然|dāng·rán}{有|yǒu}{用|yòng}。{垃圾|lā·jī}{分类|fēn lèi}{对|duì}{环境|huán·jìng}{很|hěn}{有|yǒu}{好处|hǎo·chù}，{也|yě}{使|shǐ}{小区|xiǎo qū}{干净|gān·jìng}{了|le}{很|hěn}{多|duō}。', hu: 'Persze hogy van. A szelektív gyűjtés nagyon jót tesz a környezetnek, és a lakópark is sokkal tisztább lett tőle.' },
      { who: 'Anna', zh: '{说|shuō}{得|de}{也|yě}{是|shì}。{在|zài}{环保|huán bǎo}{方面|fāng·miàn}，{每|měi}{个|ge}{人|rén}{都|dōu}{能|néng}{做|zuò}{点儿|diǎnr}{什么|shén·me}。', hu: 'Ez igaz. A környezetvédelemben mindenki tehet valamit.' },
      { who: 'Zhang néni', zh: '{对|duì}！{你|nǐ}{这么|zhè·me}{快|kuài}{就|jiù}{明白|míng·bai}{了|le}，{值得|zhí·de}{表扬|biǎo·yáng}！', hu: 'Úgy van! Ilyen gyorsan megértetted — ez dicséretet érdemel!' }
    ],
    notes: [
      'Az {阿姨|āyí} nemcsak „nagynéni": így szólítják a középkorú nőket is, a {小姑娘|xiǎo gūniang} „kislány" pedig fiatal nőnek is szólhat, kedves, kissé leereszkedő hangon.',
      'A {小区|xiǎoqū} „lakópark": kerítéssel, kapuval, portával körülvett lakóházcsoport.',
      'A {环保|huánbǎo} a {环境保护|huánjìng bǎohù} „környezetvédelem" rövidítése.'
    ]
  },
  points: [
    {
      title: '{对于|duìyú}', sub: '… -ról, … tekintetében',
      pattern: '{对于|duì·yú} + téma，A + állítás · {对于|duì·yú} + A + {来说|lái shuō}',
      body: 'A {对于|duìyú} megnevezi a témát, amelyről a mondat szól: {对于垃圾分类，我还不太了解|duìyú lājī fēnlèi, wǒ hái bú tài liǎojiě} „a szelektív gyűjtésről még nem sokat tudok". A {对于…来说|duìyú … lái shuō} „… számára": {对于很多人来说，这很麻烦|duìyú hěn duō rén lái shuō, zhè hěn máfan}. A {对|duì} sokszor helyettesítheti, fordítva nem mindig: emberek iránti viselkedésnél csak {对|duì} áll.',
      examples: [
        { zh: '{对于|duì·yú}{垃圾|lā·jī}{分类|fēn lèi}，{我|wǒ}{还|hái}{不|bú}{太|tài}{了解|liǎo·jiě}。', hu: 'A szelektív gyűjtésről még nem sokat tudok.' },
        { zh: '{对于|duì·yú}{这个|zhè·ge}{问题|wèn·tí}，{大家|dà·jiā}{的|de}{看法|kàn·fǎ}{不|bù}{一样|yí yàng}。', hu: 'Erről a kérdésről mindenki másképp gondolkodik.' }
      ],
      mistakes: [
        { bad: '{他|tā}{对于|duì·yú}{我|wǒ}{很|hěn}{好|hǎo}。', good: '{他|tā}{对|duì}{我|wǒ}{很|hěn}{好|hǎo}。', why: 'Emberek iránti viselkedésnél csak {对|duì} áll.' }
      ]
    },
    {
      title: '{使|shǐ}', sub: 'tesz valamivé, előidéz (írott)',
      pattern: 'A + {使|shǐ} + B + ige / melléknév',
      body: 'A {使|shǐ} okozást fejez ki: A hatására B olyanná válik vagy úgy tesz. {垃圾分类使小区干净了很多|lājī fēnlèi shǐ xiǎoqū gānjìng le hěn duō} „a szelektív gyűjtés sokkal tisztábbá tette a lakóparkot". Jelentése közel áll a {让|ràng}-hoz, de írottabb, és nem jelent kérést vagy engedélyt. A {使|shǐ} után mindig ott a B: kire vagy mire hat.',
      tables: [
        { caption: 'Okozás három szóval',
          head: ['', 'Stílus', 'Példa'],
          rows: [
            ['{让|ràng}', 'beszélt; okozás, kérés, engedély', '{妈妈|mā·ma}{让|ràng}{我|wǒ}{早|zǎo}{点儿|diǎnr}{回|huí}{家|jiā}。'],
            ['{叫|jiào}', 'beszélt; utasítás', '{老师|lǎo·shī}{叫|jiào}{你|nǐ}{过去|guò·qù}。'],
            ['{使|shǐ}', 'írott; csak okozás', '{这|zhè}{件|jiàn}{事|shì}{使|shǐ}{我|wǒ}{很|hěn}{感动|gǎn·dòng}。']
          ] }
      ],
      examples: [
        { zh: '{垃圾|lā·jī}{分类|fēn lèi}{使|shǐ}{小区|xiǎo qū}{干净|gān·jìng}{了|le}{很|hěn}{多|duō}。', hu: 'A szelektív gyűjtés sokkal tisztábbá tette a lakóparkot.' },
        { zh: '{这|zhè}{次|cì}{旅行|lǚ·xíng}{使|shǐ}{我|wǒ}{更|gèng}{了解|liǎo·jiě}{中国|Zhōng·guó}{了|le}。', hu: 'Ez az utazás közelebb hozta hozzám Kínát.' }
      ],
      mistakes: [
        { bad: '{这个|zhè·ge}{消息|xiāo·xi}{使|shǐ}{很|hěn}{高兴|gāo·xìng}。', good: '{这个|zhè·ge}{消息|xiāo·xi}{使|shǐ}{大家|dà·jiā}{很|hěn}{高兴|gāo·xìng}。', why: 'A {使|shǐ} után meg kell nevezni, kire vagy mire hat.' }
      ]
    },
    {
      title: '{对|duì} … {有好处|yǒu hǎochù}', sub: 'jót tesz …-nak/-nek',
      pattern: 'A + {对|duì} + B + {有|yǒu}{好处|hǎo·chù} / {有|yǒu}{坏处|huài·chù}',
      body: 'Így mondod, hogy valami mire jó vagy rossz: {垃圾分类对环境很有好处|lājī fēnlèi duì huánjìng hěn yǒu hǎochù} „a szelektív gyűjtés nagyon jót tesz a környezetnek", {睡得太晚对身体有坏处|shuì de tài wǎn duì shēntǐ yǒu huàichù} „a késői lefekvés árt az egészségnek". Ugyanígy: {对…有帮助|duì … yǒu bāngzhù} „segít valamiben", {对…有影响|duì … yǒu yǐngxiǎng} „hatással van valamire". A fokozó {很|hěn} a {有|yǒu} elé kerül.',
      examples: [
        { zh: '{垃圾|lā·jī}{分类|fēn lèi}{对|duì}{环境|huán·jìng}{很|hěn}{有|yǒu}{好处|hǎo·chù}。', hu: 'A szelektív gyűjtés nagyon jót tesz a környezetnek.' },
        { zh: '{每|měi}{天|tiān}{睡|shuì}{得|de}{太|tài}{晚|wǎn}{对|duì}{身体|shēn·tǐ}{有|yǒu}{坏处|huài·chù}。', hu: 'Ha minden nap későn fekszel, az árt az egészségednek.' }
      ],
      mistakes: [
        { bad: '{运动|yùn·dòng}{有|yǒu}{好处|hǎo·chù}{对|duì}{身体|shēn·tǐ}。', good: '{运动|yùn·dòng}{对|duì}{身体|shēn·tǐ}{有|yǒu}{好处|hǎo·chù}。', why: 'Az {对|duì} + B a {有好处|yǒu hǎochù} elé kerül.' }
      ]
    },
    {
      title: '{在|zài} … {方面|fāngmiàn}', sub: '… terén, … szempontjából',
      pattern: '{在|zài} + terület + {方面|fāng·miàn}，…',
      body: 'Az {在…方面|zài … fāngmiàn} megmondja, <b>melyik területről</b> szól az állítás: {在环保方面，每个人都能做点儿什么|zài huánbǎo fāngmiàn, měi ge rén dōu néng zuò diǎnr shénme} „a környezetvédelemben mindenki tehet valamit". Jól használható két terület szembeállítására: {在工作方面他很有经验，在生活方面他什么都不会|zài gōngzuò fāngmiàn tā hěn yǒu jīngyàn, zài shēnghuó fāngmiàn tā shénme dōu bú huì}.',
      examples: [
        { zh: '{在|zài}{环保|huán bǎo}{方面|fāng·miàn}，{每|měi}{个|ge}{人|rén}{都|dōu}{能|néng}{做|zuò}{点儿|diǎnr}{什么|shén·me}。', hu: 'A környezetvédelemben mindenki tehet valamit.' },
        { zh: '{在|zài}{工作|gōng·zuò}{方面|fāng·miàn}{他|tā}{很|hěn}{有|yǒu}{经验|jīng·yàn}，{在|zài}{生活|shēng·huó}{方面|fāng·miàn}{他|tā}{什么|shén·me}{都|dōu}{不|bú}{会|huì}。', hu: 'A munkában nagy a tapasztalata, a hétköznapi életben viszont semmihez sem ért.' }
      ]
    },
    {
      title: '{值得|zhíde}', sub: 'érdemes, megéri',
      pattern: 'A + {值得|zhí·de} + ige · A + {不|bù}{值得|zhí·de} + ige',
      body: 'A {值得|zhíde} „érdemes, megéri" után ige áll: {这个办法值得学习|zhège bànfǎ zhíde xuéxí} „ebből a módszerből érdemes tanulni", {值得表扬|zhíde biǎoyáng} „dicséretet érdemel", {这个电影不值得看|zhège diànyǐng bù zhíde kàn} „ezt a filmet nem érdemes megnézni". Egyszótagú ige elé gyakran {一|yì} kerül: {值得一看|zhíde yí kàn} „megér egy pillantást".',
      examples: [
        { zh: '{这个|zhè·ge}{办法|bàn·fǎ}{值得|zhí·de}{我们|wǒ·men}{学习|xué·xí}。', hu: 'Ebből a módszerből érdemes tanulnunk.' },
        { zh: '{这个|zhè·ge}{电影|diàn·yǐng}{不|bù}{值得|zhí·de}{看|kàn}。', hu: 'Ezt a filmet nem érdemes megnézni.' }
      ]
    }
  ],
  phrases: [
    { zh: '{这个|zhè·ge}{扔|rēng}{在|zài}{哪儿|nǎr}？', hu: 'Ezt hová dobjam?' },
    { zh: '{这|zhè}{是|shì}{什么|shén·me}{垃圾|lā·jī}？', hu: 'Ez milyen szemét?' },
    { zh: '{说|shuō}{得|de}{也|yě}{是|shì}。', hu: 'Ez igaz.' },
    { zh: '{保护|bǎo·hù}{环境|huán·jìng}，{从|cóng}{我|wǒ}{做|zuò}{起|qǐ}。', hu: 'A környezetvédelem nálam kezdődik.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{对于|duì·yú}', pinyin: 'duìyú', hu: '… -ról, … tekintetében' },
        { zh: '{使|shǐ}', pinyin: 'shǐ', hu: 'tesz valamivé, előidéz' },
        { zh: '{好处|hǎo·chù}', pinyin: 'hǎochù', hu: 'előny, haszon' },
        { zh: '{坏处|huài·chù}', pinyin: 'huàichù', hu: 'hátrány, kár' },
        { zh: '{值得|zhí·de}', pinyin: 'zhíde', hu: 'érdemes, megéri' },
        { zh: '{分类|fēn lèi}', pinyin: 'fēnlèi', hu: 'osztályoz, szétválogat' },
        { zh: '{塑料|sù·liào}', pinyin: 'sùliào', hu: 'műanyag' },
        { zh: '{瓶子|píng·zi}', pinyin: 'píngzi', hu: 'üveg, palack' },
        { zh: '{扔|rēng}', pinyin: 'rēng', hu: 'eldob, kidob' },
        { zh: '{回收|huí shōu}', pinyin: 'huíshōu', hu: 'újrahasznosít, begyűjt' },
        { zh: '{保护|bǎo·hù}', pinyin: 'bǎohù', hu: 'véd; védelem' },
        { zh: '{污染|wū·rǎn}', pinyin: 'wūrǎn', hu: 'szennyez; szennyezés' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{小区|xiǎo qū}', pinyin: 'xiǎoqū', hu: 'lakópark' },
        { zh: '{环保|huán bǎo}', pinyin: 'huánbǎo', hu: 'környezetvédelem' },
        { zh: '{规定|guī·dìng}', pinyin: 'guīdìng', hu: 'szabály, előírás' },
        { zh: '{表扬|biǎo·yáng}', pinyin: 'biǎoyáng', hu: 'dicsér; dicséret' }
      ] }
  ],
  culture: [
    { title: '„Milyen szemét vagy?"', text: 'Sanghajban 2019 nyarától kötelező a szemét szétválogatása. Sok lakóparkban csak reggel és este, megadott időben lehet kidobni, a gyűjtőpontnál önkéntesek segítenek. A szabály annyira beszédtéma lett, hogy tréfás köszönés is született belőle: {你是什么垃圾|nǐ shì shénme lājī} „te milyen szemét vagy?".' },
    { title: 'Üres tányér', text: 'A {光盘行动|guāngpán xíngdòng} „üres tányér akció" az ételpazarlás ellen indult: arra biztat, hogy az étteremben csak annyit rendelj, amennyit megeszel, a maradékot pedig vidd haza ({打包|dǎbāo} „becsomagoltat").' }
  ],
  reading: {
    title: '{上海|Shàng·hǎi}{的|de}{垃圾|lā·jī}{分类|fēn lèi}', titleHu: 'Szelektív gyűjtés Sanghajban',
    text: [
      { zh: '{从|cóng}{几|jǐ}{年|nián}{前|qián}{起|qǐ}，{上海|Shàng·hǎi}{开始|kāi·shǐ}{实行|shí xíng}{垃圾|lā·jī}{分类|fēn lèi}。', hu: 'Néhány éve Sanghajban bevezették a szelektív hulladékgyűjtést.' },
      { zh: '{对于|duì·yú}{很|hěn}{多|duō}{人|rén}{来|lái}{说|shuō}，{开始|kāi·shǐ}{的|de}{时候|shí·hou}{这|zhè}{件|jiàn}{事|shì}{很|hěn}{麻烦|má·fan}。', hu: 'Sokaknak eleinte ez nagyon macerás volt.' },
      { zh: '{后来|hòu·lái}{大家|dà·jiā}{渐渐|jiàn·jiàn}{习惯|xí·guàn}{了|le}，{垃圾|lā·jī}{分类|fēn lèi}{也|yě}{使|shǐ}{城市|chéng·shì}{变|biàn}{得|de}{更|gèng}{干净|gān·jìng}{了|le}。', hu: 'Aztán mindenki lassan megszokta, és a szelektív gyűjtés tisztábbá is tette a várost.', par: true },
      { zh: '{安娜|Ān·nà}{觉得|jué·de}{这|zhè}{对|duì}{环境|huán·jìng}{很|hěn}{有|yǒu}{好处|hǎo·chù}，{在|zài}{这|zhè}{方面|fāng·miàn}{很|hěn}{多|duō}{城市|chéng·shì}{都|dōu}{可以|kě·yǐ}{向|xiàng}{上海|Shàng·hǎi}{学习|xué·xí}。', hu: 'Anna szerint ez nagyon jót tesz a környezetnek, és ezen a téren sok város tanulhatna Sanghajtól.' },
      { zh: '{她|tā}{给|gěi}{布达佩斯|Bù·dá·pèi·sī}{的|de}{妈妈|mā·ma}{打|dǎ}{电话|diàn·huà}{说|shuō}：“{这个|zhè·ge}{办法|bàn·fǎ}{值得|zhí·de}{我们|wǒ·men}{学习|xué·xí}！”', hu: 'Felhívta az édesanyját Budapesten: „Ebből a módszerből érdemes tanulnunk!"', par: true }
    ],
    words: [ { zh: '{实行|shí xíng}', hu: 'bevezet, megvalósít' } ],
    questions: [
      { q: 'Mióta van szelektív gyűjtés Sanghajban?', a: 'néhány éve', wrong: ['múlt hónap óta', 'húsz éve', 'még nincs'], why: '{从几年前起|cóng jǐ nián qián qǐ}.' },
      { q: 'Milyen volt sokaknak eleinte?', a: 'macerás', wrong: ['nagyon könnyű', 'olcsó', 'mulatságos'], why: '{这件事很麻烦|zhè jiàn shì hěn máfan}.' },
      { q: 'Mi lett az eredménye?', a: 'tisztább lett a város', wrong: ['drágább lett a lakbér', 'kevesebb lett a turista', 'nőtt a forgalom'], why: '{使城市变得更干净了|shǐ chéngshì biàn de gèng gānjìng le}.' },
      { q: 'Mit mondott Anna az édesanyjának?', a: 'érdemes tanulni ebből a módszerből', wrong: ['Sanghajban túl sok a szemét', 'haza akar költözni Budapestre', 'a kínai szabályok túl szigorúak'], why: '{这个办法值得我们学习|zhège bànfǎ zhíde wǒmen xuéxí}.' }
    ]
  },
  quiz: [
    { q: '„A szelektív gyűjtésről még nem sokat tudok."', a: '{对于|duì·yú}{垃圾|lā·jī}{分类|fēn lèi}，{我|wǒ}{还|hái}{不|bú}{太|tài}{了解|liǎo·jiě}。', wrong: ['{我|wǒ}{还|hái}{不|bú}{太|tài}{了解|liǎo·jiě}{对于|duì·yú}，{垃圾|lā·jī}{分类|fēn lèi}。', '{垃圾|lā·jī}{分类|fēn lèi}{对于|duì·yú}，{我|wǒ}{了解|liǎo·jiě}{还|hái}{不|bú}{太|tài}。', '{对于|duì·yú}{我|wǒ}{还|hái}{垃圾|lā·jī}{分类|fēn lèi}，{不|bú}{太|tài}{了解|liǎo·jiě}。'], why: '{对于|duìyú} + téma, állítás.', point: 1 },
    { q: 'Melyik mondat helyes?', a: '{他|tā}{对|duì}{我|wǒ}{很|hěn}{好|hǎo}。', wrong: ['{他|tā}{对于|duì·yú}{我|wǒ}{很|hěn}{好|hǎo}。', '{他|tā}{很|hěn}{好|hǎo}{对于|duì·yú}{我|wǒ}。', '{对于|duì·yú}{他|tā}{我|wǒ}{很|hěn}{好|hǎo}。'], why: 'Emberek iránti viselkedésnél csak {对|duì}.', point: 1 },
    { q: 'Mit jelent: {对于很多人来说，这很麻烦|duìyú hěn duō rén lái shuō, zhè hěn máfan}。', a: 'Sokaknak ez nagyon macerás.', wrong: ['Sok embernek ez nagyon könnyű.', 'Sokan beszélnek erről a gondról.', 'Ez a gond sok embert érdekel.'], why: '{对于…来说|duìyú … lái shuō} „… számára".', point: 1 },
    { q: '„A szelektív gyűjtés sokkal tisztábbá tette a lakóparkot."', a: '{垃圾|lā·jī}{分类|fēn lèi}{使|shǐ}{小区|xiǎo qū}{干净|gān·jìng}{了|le}{很|hěn}{多|duō}。', wrong: ['{垃圾|lā·jī}{分类|fēn lèi}{使|shǐ}{干净|gān·jìng}{了|le}{小区|xiǎo qū}{很|hěn}{多|duō}。', '{小区|xiǎo qū}{使|shǐ}{垃圾|lā·jī}{分类|fēn lèi}{干净|gān·jìng}{很|hěn}{多|duō}{了|le}。', '{使|shǐ}{垃圾|lā·jī}{分类|fēn lèi}{小区|xiǎo qū}{很|hěn}{多|duō}{干净|gān·jìng}{了|le}。'], why: 'A + {使|shǐ} + B + melléknév.', point: 2 },
    { q: 'Miben más a {使|shǐ}, mint a {让|ràng}?', a: 'írott, és csak okozást jelent', wrong: ['csak kérést jelent', 'csak tagadó mondatban áll', 'csak a jövőről szól'], why: 'A {让|ràng} kérést, engedélyt is jelenthet.', point: 2 },
    { q: 'Melyik mondat helyes?', a: '{这个|zhè·ge}{消息|xiāo·xi}{使|shǐ}{大家|dà·jiā}{很|hěn}{高兴|gāo·xìng}。', wrong: ['{这个|zhè·ge}{消息|xiāo·xi}{使|shǐ}{很|hěn}{高兴|gāo·xìng}。', '{这个|zhè·ge}{消息|xiāo·xi}{很|hěn}{使|shǐ}{高兴|gāo·xìng}{大家|dà·jiā}。', '{大家|dà·jiā}{使|shǐ}{这个|zhè·ge}{消息|xiāo·xi}{高兴|gāo·xìng}。'], why: 'A {使|shǐ} után ott a B.', point: 2 },
    { q: '„A sport jót tesz az egészségnek."', a: '{运动|yùn·dòng}{对|duì}{身体|shēn·tǐ}{有|yǒu}{好处|hǎo·chù}。', wrong: ['{运动|yùn·dòng}{有|yǒu}{好处|hǎo·chù}{对|duì}{身体|shēn·tǐ}。', '{对|duì}{运动|yùn·dòng}{身体|shēn·tǐ}{好处|hǎo·chù}{有|yǒu}。', '{身体|shēn·tǐ}{对|duì}{好处|hǎo·chù}{有|yǒu}{运动|yùn·dòng}。'], why: 'A + {对|duì} + B + {有好处|yǒu hǎochù}.', point: 3 },
    { q: 'Mit jelent: {睡得太晚对身体有坏处|shuì de tài wǎn duì shēntǐ yǒu huàichù}。', a: 'A késői lefekvés árt az egészségnek.', wrong: ['A késői lefekvés jót tesz az egészségnek.', 'Ha beteg vagy, feküdj le korán.', 'Késő van, menj aludni.'], why: '{有坏处|yǒu huàichù} „árt".', point: 3 },
    { q: '„A környezetvédelemben mindenki tehet valamit."', a: '{在|zài}{环保|huán bǎo}{方面|fāng·miàn}，{每|měi}{个|ge}{人|rén}{都|dōu}{能|néng}{做|zuò}{点儿|diǎnr}{什么|shén·me}。', wrong: ['{在|zài}{方面|fāng·miàn}{环保|huán bǎo}，{每|měi}{个|ge}{人|rén}{都|dōu}{能|néng}{做|zuò}{点儿|diǎnr}{什么|shén·me}。', '{环保|huán bǎo}{在|zài}{每|měi}{个|ge}{人|rén}{方面|fāng·miàn}，{都|dōu}{能|néng}{做|zuò}{什么|shén·me}{点儿|diǎnr}。', '{每|měi}{个|ge}{人|rén}{方面|fāng·miàn}{在|zài}{环保|huán bǎo}{都|dōu}{能|néng}{做|zuò}{点儿|diǎnr}{什么|shén·me}。'], why: '{在|zài} + terület + {方面|fāngmiàn}.', point: 4 },
    { q: 'Mit jelent az {在…方面|zài … fāngmiàn}?', a: '… terén', wrong: ['… helyett', '… előtt', '… nélkül'], why: '{在工作方面|zài gōngzuò fāngmiàn} „a munka terén".', point: 4 },
    { q: '„Ebből a módszerből érdemes tanulnunk."', a: '{这个|zhè·ge}{办法|bàn·fǎ}{值得|zhí·de}{我们|wǒ·men}{学习|xué·xí}。', wrong: ['{这个|zhè·ge}{办法|bàn·fǎ}{我们|wǒ·men}{学习|xué·xí}{值得|zhí·de}{吗|ma}。', '{值得|zhí·de}{这个|zhè·ge}{办法|bàn·fǎ}{学习|xué·xí}{我们|wǒ·men}。', '{我们|wǒ·men}{值得|zhí·de}{学习|xué·xí}{办法|bàn·fǎ}{这个|zhè·ge}{了|le}。'], why: 'A + {值得|zhíde} + ige.', point: 5 },
    { q: 'Mit jelent: {这个电影不值得看|zhège diànyǐng bù zhíde kàn}。', a: 'Ezt a filmet nem érdemes megnézni.', wrong: ['Ezt a filmet még nem láttam.', 'Ez a film nagyon drága.', 'Ezt a filmet mindenképp nézd meg.'], why: '{不值得|bù zhíde} „nem érdemes".', point: 5 },
    { q: 'Mit jelent a {扔|rēng}?', a: 'kidob', wrong: ['felvesz', 'elmos', 'összeszed'], why: '{不能扔在这儿|bù néng rēng zài zhèr} „ide nem dobhatod".' },
    { q: 'Mit jelent a {塑料|sùliào}?', a: 'műanyag', wrong: ['papír', 'üveg', 'fém'], why: '{塑料瓶|sùliào píng} „műanyag palack".' },
    { q: 'Mit jelent a {污染|wūrǎn}?', a: 'szennyezés', wrong: ['védelem', 'tisztaság', 'szabály'], why: '{环境污染|huánjìng wūrǎn} „környezetszennyezés".' },
    { q: 'Mit jelent: {说得也是|shuō de yě shì}。', a: 'Ez igaz.', wrong: ['Mondd még egyszer!', 'Ezt nem mondhatod.', 'Ki mondta ezt?'], why: 'Egyetértés kifejezése.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 4 · 12. LECKE — 即使…也, 不是…就是, 甚至, 的确 · 确实, 再…也
   ════════════════════════════════════════════════════ */
{
  id: 'l62', no: 62, badge: '12', kicker: 'HSK 4 · 12. lecke', label: 'HSK 4 · 12. lecke',
  title: 'Állásinterjú — még ha kevesebb is a fizetés',
  lead: 'Állásinterjúra készülsz: feltételezett akadályról beszélsz (即使…也…), két lehetőség egyikét mondod (不是…就是…), fokozol (甚至), megerősítesz (的确 · 确实), és kifejezed, hogy valami semmiképp nem változik (再…也…).',
  cando: [
    'Feltételezett akadályt mondasz: 即使…，也….',
    'Két lehetőségről mondod, hogy az egyik biztosan igaz: 不是…，就是….',
    'Fokozod az állítást: …，甚至….',
    'Megerősítesz (的确 · 确实), és azt mondod: akármennyire …, akkor is (再…也…).'
  ],
  intro: [
    'Lin Jing elege lett az éjszakai műszakból, és jelentkezett Anna cégéhez. Holnap lesz az interjú, ezért este Anna „kérdezőbiztosnak" áll, és otthon végigjátsszák a beszélgetést.',
    'Ebben a leckében a meggyőzés és a nyomaték nyelvét tanulod: feltételezett nehézségeket, fokozást és megerősítést.'
  ],
  dialogue: {
    title: 'Próbainterjú',
    scene: 'Kedd este Anna és Lin Jing lakásában.',
    lines: [
      { who: 'Anna', zh: '{好|hǎo}，{现在|xiàn·zài}{我|wǒ}{是|shì}{面试官|miàn shì guān}。{林|Lín}{小姐|xiǎo·jiě}，{你|nǐ}{为什么|wèi shén·me}{想|xiǎng}{换|huàn}{工作|gōng·zuò}？', hu: 'Jó, most én vagyok a kérdező. Lin kisasszony, miért szeretne munkahelyet váltani?' },
      { who: 'Lin Jing', zh: '{夜班|yè bān}{的确|dí·què}{太|tài}{累|lèi}{了|le}。{我|wǒ}{以前|yǐ·qián}{不是|bú shì}{在|zài}{上班|shàng bān}，{就是|jiù shì}{在|zài}{睡觉|shuì jiào}，{连|lián}{朋友|péng·you}{都|dōu}{没|méi}{时间|shí·jiān}{见|jiàn}。', hu: 'Az éjszakai műszak valóban túl fárasztó. Eddig vagy dolgoztam, vagy aludtam, még a barátaimmal sem volt időm találkozni.' },
      { who: 'Anna', zh: '{这个|zhè·ge}{职位|zhí wèi}{常常|cháng·cháng}{要|yào}{出差|chū chāi}，{甚至|shèn·zhì}{周末|zhōu·mò}{也|yě}{要|yào}{工作|gōng·zuò}。{你|nǐ}{能|néng}{接受|jiē·shòu}{吗|ma}？', hu: 'Ez a munkakör gyakori utazással jár, sőt néha hétvégén is dolgozni kell. El tudja fogadni?' },
      { who: 'Lin Jing', zh: '{没|méi}{问题|wèn·tí}。{即使|jí·shǐ}{工资|gōng·zī}{低|dī}{一点儿|yì diǎnr}，{我|wǒ}{也|yě}{愿意|yuàn·yì}{试|shì}{一|yi}{试|shì}。', hu: 'Semmi gond. Még ha kicsit kevesebb is a fizetés, szívesen kipróbálnám.' },
      { who: 'Anna', zh: '{停|tíng}！{面试|miàn shì}{的|de}{时候|shí·hou}{千万|qiān·wàn}{别|bié}{说|shuō}“{工资|gōng·zī}{低|dī}{也|yě}{行|xíng}”！{要|yào}{有|yǒu}{自信|zì xìn}。', hu: 'Állj! Interjún semmiképp ne mondd, hogy „kevesebb fizetés is jó"! Legyél magabiztos.' },
      { who: 'Lin Jing', zh: '{好|hǎo}{吧|ba}……{我|wǒ}{确实|què·shí}{有点儿|yǒu diǎnr}{紧张|jǐn·zhāng}。', hu: 'Jó… tényleg izgulok egy kicsit.' },
      { who: 'Anna', zh: '{你|nǐ}{英语|Yīng·yǔ}{好|hǎo}，{又|yòu}{有|yǒu}{经验|jīng·yàn}。{再|zài}{紧张|jǐn·zhāng}{也|yě}{要|yào}{微笑|wēi xiào}！', hu: 'Jól beszélsz angolul, és tapasztalatod is van. Akármennyire izgulsz, mosolyogj!' }
    ],
    notes: [
      'A {面试官|miànshìguān} „kérdező, interjúztató", a {职位|zhíwèi} „munkakör, állás".',
      'A {试一试|shì yi shì} „kipróbál": egyszótagú ige kettőzése, közben semleges {一|yi}.',
      'A {小姐|xiǎojiě} hivatalos helyzetben (interjú, ügyintézés) udvarias megszólítás: {林小姐|Lín xiǎojiě} „Lin kisasszony".'
    ]
  },
  points: [
    {
      title: '{即使|jíshǐ} … {也|yě} …', sub: 'még ha … is, …',
      pattern: '{即使|jí·shǐ} + feltételezett helyzet，A + {也|yě} + ige',
      body: 'A {即使|jíshǐ} … {也|yě} … feltételezett, akár szélsőséges helyzetet állít fel, és kijelenti, hogy az eredmény akkor sem változik: {即使工资低一点儿，我也愿意试一试|jíshǐ gōngzī dī yìdiǎnr, wǒ yě yuànyì shì yi shì} „még ha kicsit kevesebb is a fizetés, szívesen kipróbálom". A {虽然|suīrán} <b>tényt</b> enged meg („bár"), a {即使|jíshǐ} <b>feltevést</b> („még ha").',
      tables: [
        { caption: 'Tény vagy feltevés?',
          head: ['', 'Mire épít?', 'Példa'],
          rows: [
            ['{虽然|suī·rán} … {但是|dàn·shì}', 'tény', '{虽然|suī·rán}{下|xià}{雨|yǔ}{了|le}，{但是|dàn·shì}{我|wǒ}{去|qù}{了|le}。'],
            ['{即使|jí·shǐ} … {也|yě}', 'feltevés', '{即使|jí·shǐ}{下|xià}{雨|yǔ}，{我|wǒ}{也|yě}{去|qù}。']
          ] }
      ],
      examples: [
        { zh: '{即使|jí·shǐ}{工资|gōng·zī}{低|dī}{一点儿|yì diǎnr}，{我|wǒ}{也|yě}{愿意|yuàn·yì}{试|shì}{一|yi}{试|shì}。', hu: 'Még ha kicsit kevesebb is a fizetés, szívesen kipróbálom.' },
        { zh: '{即使|jí·shǐ}{明天|míng·tiān}{下|xià}{雨|yǔ}，{面试|miàn shì}{也|yě}{不|bú}{会|huì}{推迟|tuī·chí}。', hu: 'Még ha holnap esik is, az interjút nem halasztják el.' }
      ],
      mistakes: [
        { bad: '{即使|jí·shǐ}{工资|gōng·zī}{低|dī}，{我|wǒ}{就|jiù}{愿意|yuàn·yì}。', good: '{即使|jí·shǐ}{工资|gōng·zī}{低|dī}，{我|wǒ}{也|yě}{愿意|yuàn·yì}。', why: 'A {即使|jíshǐ} párja a {也|yě}, nem a {就|jiù}.' }
      ]
    },
    {
      title: '{不是|bú shì} … {就是|jiù shì} …', sub: 'vagy …, vagy … (más nincs)',
      pattern: '{不是|bú shì} + A，{就是|jiù shì} + B',
      body: 'A {不是|bú shì} … {就是|jiù shì} … két lehetőséget sorol, és azt mondja: a kettő közül <b>valamelyik biztosan</b> igaz, harmadik nincs. {我以前不是在上班，就是在睡觉|wǒ yǐqián bú shì zài shàngbān, jiù shì zài shuìjiào} „eddig vagy dolgoztam, vagy aludtam". Ne keverd a {不是|bú shì} … {而是|ér shì} … „nem A, hanem B" szerkezettel (HSK 3 16. lecke).',
      examples: [
        { zh: '{我|wǒ}{以前|yǐ·qián}{不是|bú shì}{在|zài}{上班|shàng bān}，{就是|jiù shì}{在|zài}{睡觉|shuì jiào}。', hu: 'Eddig vagy dolgoztam, vagy aludtam.' },
        { zh: '{周末|zhōu·mò}{他|tā}{不是|bú shì}{看|kàn}{书|shū}，{就是|jiù shì}{去|qù}{跑|pǎo}{步|bù}。', hu: 'Hétvégén vagy olvas, vagy futni megy.' }
      ]
    },
    {
      title: '{甚至|shènzhì}', sub: 'sőt, még … is',
      pattern: '…，{甚至|shèn·zhì} + (A) + {也|yě} / {都|dōu} + ige',
      body: 'A {甚至|shènzhì} a legerősebb, legmeglepőbb elemet emeli ki: {常常要出差，甚至周末也要工作|chángcháng yào chūchāi, shènzhì zhōumò yě yào gōngzuò} „gyakran kell utazni, sőt néha hétvégén is dolgozni". Gyakran kíséri {也|yě} vagy {都|dōu}; állhat főnév előtt is: {甚至小孩都知道|shènzhì xiǎohái dōu zhīdào} „még a gyerekek is tudják".',
      examples: [
        { zh: '{这个|zhè·ge}{职位|zhí wèi}{常常|cháng·cháng}{要|yào}{出差|chū chāi}，{甚至|shèn·zhì}{周末|zhōu·mò}{也|yě}{要|yào}{工作|gōng·zuò}。', hu: 'Ez a munkakör gyakori utazással jár, sőt hétvégén is dolgozni kell.' },
        { zh: '{这个|zhè·ge}{问题|wèn·tí}{太|tài}{简单|jiǎn·dān}{了|le}，{甚至|shèn·zhì}{小孩|xiǎo hái}{都|dōu}{知道|zhī·dào}。', hu: 'Ez a kérdés túl könnyű, még a gyerekek is tudják.' }
      ]
    },
    {
      title: '{的确|díquè} · {确实|quèshí}', sub: 'valóban, tényleg',
      pattern: 'A + {的确|dí·què} / {确实|què·shí} + ige / melléknév',
      body: 'Mindkettő megerősít: „valóban, tényleg, ez így van". {夜班的确太累了|yèbān díquè tài lèi le} „az éjszakai műszak valóban túl fárasztó", {我确实有点儿紧张|wǒ quèshí yǒudiǎnr jǐnzhāng} „tényleg izgulok egy kicsit". A {确实|quèshí} melléknév is lehet: {这个消息很确实|zhège xiāoxi hěn quèshí} „ez a hír biztos, megbízható"; a {的确|díquè} csak határozószó.',
      examples: [
        { zh: '{夜班|yè bān}{的确|dí·què}{太|tài}{累|lèi}{了|le}。', hu: 'Az éjszakai műszak valóban túl fárasztó.' },
        { zh: '{我|wǒ}{确实|què·shí}{有点儿|yǒu diǎnr}{紧张|jǐn·zhāng}。', hu: 'Tényleg izgulok egy kicsit.' }
      ],
      mistakes: [
        { bad: '{这个|zhè·ge}{消息|xiāo·xi}{很|hěn}{的确|dí·què}。', good: '{这个|zhè·ge}{消息|xiāo·xi}{很|hěn}{确实|què·shí}。', why: 'Melléknévként („biztos") csak a {确实|quèshí} áll.' }
      ]
    },
    {
      title: '{再|zài} … {也|yě} …', sub: 'akármennyire …, akkor is …',
      pattern: '(A) + {再|zài} + melléknév / ige，(B) + {也|yě} + …',
      body: 'Ebben a szerkezetben a {再|zài} nem „újra", hanem „akármennyire is": {再紧张也要微笑|zài jǐnzhāng yě yào wēixiào} „akármennyire izgulsz, mosolyogj", {再忙也要吃饭|zài máng yě yào chī fàn} „akármilyen elfoglalt vagy, enni kell". A második rész azt mondja, mi marad változatlan.',
      examples: [
        { zh: '{再|zài}{紧张|jǐn·zhāng}{也|yě}{要|yào}{微笑|wēi xiào}！', hu: 'Akármennyire izgulsz, mosolyogj!' },
        { zh: '{工作|gōng·zuò}{再|zài}{忙|máng}，{你|nǐ}{也|yě}{要|yào}{按时|àn shí}{吃|chī}{饭|fàn}。', hu: 'Akármilyen elfoglalt vagy, időben enned kell.' }
      ]
    }
  ],
  phrases: [
    { zh: '{请|qǐng}{简单|jiǎn·dān}{介绍|jiè·shào}{一下|yí xià}{自己|zì·jǐ}。', hu: 'Kérem, mutatkozzon be röviden.' },
    { zh: '{你|nǐ}{有|yǒu}{什么|shén·me}{优点|yōu·diǎn}？', hu: 'Mik az erősségei?' },
    { zh: '{我们|wǒ·men}{会|huì}{尽快|jǐn kuài}{通知|tōng·zhī}{你|nǐ}。', hu: 'Hamarosan értesítjük.' },
    { zh: '{祝|zhù}{你|nǐ}{成功|chéng·gōng}！', hu: 'Sok sikert!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{即使|jí·shǐ}', pinyin: 'jíshǐ', hu: 'még ha … is' },
        { zh: '{甚至|shèn·zhì}', pinyin: 'shènzhì', hu: 'sőt, még … is' },
        { zh: '{的确|dí·què}', pinyin: 'díquè', hu: 'valóban' },
        { zh: '{确实|què·shí}', pinyin: 'quèshí', hu: 'valóban; biztos' },
        { zh: '{能力|néng·lì}', pinyin: 'nénglì', hu: 'képesség' },
        { zh: '{优点|yōu·diǎn}', pinyin: 'yōudiǎn', hu: 'erősség, előny' },
        { zh: '{缺点|quē·diǎn}', pinyin: 'quēdiǎn', hu: 'gyengeség, hiba' },
        { zh: '{专业|zhuān·yè}', pinyin: 'zhuānyè', hu: 'szak; szakmai' },
        { zh: '{自信|zì xìn}', pinyin: 'zìxìn', hu: 'magabiztos; önbizalom' },
        { zh: '{紧张|jǐn·zhāng}', pinyin: 'jǐnzhāng', hu: 'izgul, ideges' },
        { zh: '{压力|yā·lì}', pinyin: 'yālì', hu: 'nyomás, stressz' },
        { zh: '{接受|jiē·shòu}', pinyin: 'jiēshòu', hu: 'elfogad' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{面试官|miàn shì guān}', pinyin: 'miànshìguān', hu: 'kérdező (interjún)' },
        { zh: '{职位|zhí wèi}', pinyin: 'zhíwèi', hu: 'munkakör, állás' },
        { zh: '{应聘|yìng pìn}', pinyin: 'yìngpìn', hu: 'állásra jelentkezik' },
        { zh: '{微笑|wēi xiào}', pinyin: 'wēixiào', hu: 'mosolyog' }
      ] }
  ],
  culture: [
    { title: 'Vasrizses tál', text: 'A {铁饭碗|tiě fànwǎn} „vas rizsestál" a biztos, életre szóló állás jelképe — régen az állami munkahelyeké. Ma is sokan vágynak rá: évről évre milliók jelentkeznek a köztisztviselői vizsgára ({考公务员|kǎo gōngwùyuán}), mert a biztonságot többre tartják a magasabb fizetésnél.' },
    { title: 'Szerénység az interjún', text: 'A kínai neveltetés a szerénységet ({谦虚|qiānxū}) becsüli, az interjú viszont az önbemutatásról szól. A jelöltek ezért gyakran „mi" formában beszélnek az eredményeikről, és a gyengeségüket úgy mondják el, hogy közben erősséget mutassanak („túl alapos vagyok").' }
  ],
  reading: {
    title: '{林静|Lín Jìng}{的|de}{面试|miàn shì}', titleHu: 'Lin Jing interjúja',
    text: [
      { zh: '{林静|Lín Jìng}{上|shàng}{了|le}{两|liǎng}{年|nián}{夜班|yè bān}，{生活|shēng·huó}{很|hěn}{简单|jiǎn·dān}：{不是|bú shì}{工作|gōng·zuò}，{就是|jiù shì}{睡觉|shuì jiào}。', hu: 'Lin Jing két évig éjszakás volt, és az élete egyszerű volt: vagy dolgozott, vagy aludt.' },
      { zh: '{她|tā}{决定|jué·dìng}{换|huàn}{工作|gōng·zuò}，{即使|jí·shǐ}{工资|gōng·zī}{少|shǎo}{一点儿|yì diǎnr}{也|yě}{没|méi}{关系|guān·xi}。', hu: 'Elhatározta, hogy munkahelyet vált, még ha kicsit kevesebb is lesz a fizetése.' },
      { zh: '{面试|miàn shì}{前|qián}{一|yì}{天|tiān}{晚上|wǎn·shang}，{她|tā}{紧张|jǐn·zhāng}{得|de}{睡|shuì}{不|bu}{着|zháo}，{甚至|shèn·zhì}{连|lián}{饭|fàn}{都|dōu}{吃|chī}{不|bu}{下|xià}。', hu: 'Az interjú előtti estén annyira izgult, hogy nem tudott aludni, sőt enni sem bírt.', par: true },
      { zh: '{安娜|Ān·nà}{帮|bāng}{她|tā}{练习|liàn·xí}{了|le}{很|hěn}{多|duō}{次|cì}，{告诉|gào·su}{她|tā}：“{再|zài}{紧张|jǐn·zhāng}{也|yě}{要|yào}{有|yǒu}{自信|zì xìn}。”', hu: 'Anna sokszor gyakorolt vele, és azt mondta neki: „Akármennyire izgulsz, legyél magabiztos."' },
      { zh: '{结果|jié·guǒ}{面试|miàn shì}{很|hěn}{顺利|shùn·lì}，{林静|Lín Jìng}{下|xià}{个|ge}{月|yuè}{就|jiù}{要|yào}{去|qù}{新|xīn}{公司|gōng·sī}{上班|shàng bān}{了|le}。', hu: 'Az interjú végül simán ment, Lin Jing jövő hónaptól az új cégnél dolgozik.', par: true }
    ],
    words: [ { zh: '{顺利|shùn·lì}', hu: 'zökkenőmentes, sikeres' } ],
    questions: [
      { q: 'Milyen volt Lin Jing élete éjszakásként?', a: 'vagy dolgozott, vagy aludt', wrong: ['sokat utazott', 'minden este bulizott', 'nappal egyetemre járt'], why: '{不是工作，就是睡觉|bú shì gōngzuò, jiù shì shuìjiào}.' },
      { q: 'Mit gondolt a fizetésről?', a: 'lehet kevesebb is', wrong: ['több kell neki', 'csak az számít', 'nem akar beszélni róla'], why: '{即使工资少一点儿也没关系|jíshǐ gōngzī shǎo yìdiǎnr yě méi guānxi}.' },
      { q: 'Mi történt az interjú előtti estén?', a: 'nem tudott aludni', wrong: ['sokáig dolgozott', 'moziba ment', 'korán lefeküdt'], why: '{紧张得睡不着|jǐnzhāng de shuì bu zháo}.' },
      { q: 'Hogyan sikerült az interjú?', a: 'jól, felvették', wrong: ['rosszul, nem vették fel', 'elhalasztották', 'nem ment el rá'], why: '{面试很顺利|miànshì hěn shùnlì}, {下个月就要去新公司上班了|xià ge yuè jiù yào qù xīn gōngsī shàngbān le}.' }
    ]
  },
  quiz: [
    { q: '„Még ha kevesebb is a fizetés, szívesen kipróbálom."', a: '{即使|jí·shǐ}{工资|gōng·zī}{低|dī}，{我|wǒ}{也|yě}{愿意|yuàn·yì}{试|shì}{一|yi}{试|shì}。', wrong: ['{即使|jí·shǐ}{工资|gōng·zī}{低|dī}，{我|wǒ}{就|jiù}{愿意|yuàn·yì}{试|shì}{一|yi}{试|shì}。', '{我|wǒ}{也|yě}{即使|jí·shǐ}{工资|gōng·zī}{低|dī}，{愿意|yuàn·yì}{试|shì}{一|yi}{试|shì}。', '{工资|gōng·zī}{即使|jí·shǐ}{低|dī}{也|yě}，{我|wǒ}{试|shì}{一|yi}{试|shì}{愿意|yuàn·yì}。'], why: '{即使|jíshǐ} …, A + {也|yě} ….', point: 1 },
    { q: 'Miben más a {即使|jíshǐ}, mint a {虽然|suīrán}?', a: 'feltevésre épít, nem tényre', wrong: ['csak a múltról szól', 'okot fejez ki', 'ugyanaz, csak régies'], why: '{即使|jíshǐ} „még ha", {虽然|suīrán} „bár".', point: 1 },
    { q: 'Melyik illik? ___{明天|míng·tiān}{下|xià}{雨|yǔ}，{面试|miàn shì}{也|yě}{不|bú}{会|huì}{推迟|tuī·chí}。', a: '{即使|jí·shǐ}', wrong: ['{虽然|suī·rán}', '{因为|yīn·wèi}', '{既然|jì·rán}'], why: 'Feltevés + {也|yě}: {即使|jíshǐ}.', point: 1 },
    { q: '„Eddig vagy dolgoztam, vagy aludtam."', a: '{我|wǒ}{以前|yǐ·qián}{不是|bú shì}{在|zài}{上班|shàng bān}，{就是|jiù shì}{在|zài}{睡觉|shuì jiào}。', wrong: ['{我|wǒ}{以前|yǐ·qián}{不是|bú shì}{在|zài}{上班|shàng bān}，{而是|ér shì}{在|zài}{睡觉|shuì jiào}。', '{我|wǒ}{以前|yǐ·qián}{就是|jiù shì}{在|zài}{上班|shàng bān}，{不是|bú shì}{睡觉|shuì jiào}{在|zài}。', '{不是|bú shì}{我|wǒ}{以前|yǐ·qián}{上班|shàng bān}{在|zài}，{睡觉|shuì jiào}{就是|jiù shì}。'], why: '{不是|bú shì} A, {就是|jiù shì} B.', point: 2 },
    { q: 'Mit jelent: {周末他不是看书，就是跑步|zhōumò tā bú shì kàn shū, jiù shì pǎobù}。', a: 'Hétvégén vagy olvas, vagy fut.', wrong: ['Hétvégén nem olvas, hanem fut.', 'Hétvégén se nem olvas, se nem fut.', 'Hétvégén olvas és fut is.'], why: '„Vagy A, vagy B".', point: 2 },
    { q: '„Gyakran kell utazni, sőt hétvégén is dolgozni."', a: '{常常|cháng·cháng}{要|yào}{出差|chū chāi}，{甚至|shèn·zhì}{周末|zhōu·mò}{也|yě}{要|yào}{工作|gōng·zuò}。', wrong: ['{常常|cháng·cháng}{要|yào}{出差|chū chāi}，{周末|zhōu·mò}{也|yě}{甚至|shèn·zhì}{工作|gōng·zuò}{要|yào}。', '{甚至|shèn·zhì}{常常|cháng·cháng}{出差|chū chāi}{要|yào}，{周末|zhōu·mò}{工作|gōng·zuò}{也|yě}。', '{常常|cháng·cháng}{甚至|shèn·zhì}{要|yào}{出差|chū chāi}{也|yě}，{周末|zhōu·mò}{要|yào}{工作|gōng·zuò}。'], why: '…, {甚至|shènzhì} + … {也|yě} ….', point: 3 },
    { q: 'Mit jelent: {甚至小孩都知道|shènzhì xiǎohái dōu zhīdào}。', a: 'Még a gyerekek is tudják.', wrong: ['Csak a gyerekek tudják.', 'A gyerekek sem tudják.', 'A gyerekek majd megtudják.'], why: '{甚至|shènzhì} „még … is".', point: 3 },
    { q: '„Az éjszakai műszak valóban túl fárasztó."', a: '{夜班|yè bān}{的确|dí·què}{太|tài}{累|lèi}{了|le}。', wrong: ['{夜班|yè bān}{太|tài}{累|lèi}{的确|dí·què}{了|le}。', '{的确|dí·què}{太|tài}{夜班|yè bān}{累|lèi}{了|le}。', '{夜班|yè bān}{太|tài}{的确|dí·què}{了|le}{累|lèi}。'], why: 'A + {的确|díquè} + állítmány.', point: 4 },
    { q: 'Melyik mondat helyes?', a: '{这个|zhè·ge}{消息|xiāo·xi}{很|hěn}{确实|què·shí}。', wrong: ['{这个|zhè·ge}{消息|xiāo·xi}{很|hěn}{的确|dí·què}。', '{这个|zhè·ge}{消息|xiāo·xi}{的确|dí·què}{很|hěn}{的|de}。', '{这个|zhè·ge}{很|hěn}{的确|dí·què}{消息|xiāo·xi}。'], why: 'Melléknévként csak a {确实|quèshí} áll.', point: 4 },
    { q: '„Akármennyire izgulsz, mosolyogj!"', a: '{再|zài}{紧张|jǐn·zhāng}{也|yě}{要|yào}{微笑|wēi xiào}！', wrong: ['{再|zài}{紧张|jǐn·zhāng}{就|jiù}{要|yào}{微笑|wēi xiào}！', '{紧张|jǐn·zhāng}{再|zài}{微笑|wēi xiào}{也|yě}{要|yào}！', '{也|yě}{紧张|jǐn·zhāng}{再|zài}{要|yào}{微笑|wēi xiào}！'], why: '{再|zài} + melléknév, {也|yě} + ….', point: 5 },
    { q: 'Mit jelent itt a {再|zài}: {再忙也要吃饭|zài máng yě yào chī fàn}?', a: 'akármennyire', wrong: ['újra', 'aztán', 'még egyszer'], why: '„Akármilyen elfoglalt vagy, enni kell".', point: 5 },
    { q: 'Mit jelent a {紧张|jǐnzhāng}?', a: 'izgul, ideges', wrong: ['fáradt', 'boldog', 'unatkozik'], why: '{我有点儿紧张|wǒ yǒudiǎnr jǐnzhāng}.' },
    { q: 'Mit jelent a {优点|yōudiǎn}?', a: 'erősség', wrong: ['gyengeség', 'fizetés', 'munkakör'], why: 'Ellentéte: {缺点|quēdiǎn} „gyengeség".' },
    { q: 'Mit jelent a {压力|yālì}?', a: 'nyomás, stressz', wrong: ['erő', 'fizetés', 'tapasztalat'], why: '{工作压力很大|gōngzuò yālì hěn dà} „nagy a munkahelyi stressz".' },
    { q: 'Mit jelent: {祝你成功|zhù nǐ chénggōng}！', a: 'Sok sikert!', wrong: ['Gratulálok!', 'Jobbulást!', 'Jó utat!'], why: '{成功|chénggōng} „siker".' },
    { q: 'Mit jelent a {接受|jiēshòu}?', a: 'elfogad', wrong: ['elutasít', 'megkérdez', 'befejez'], why: '{你能接受吗|nǐ néng jiēshòu ma} „el tudod fogadni?".' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 4 · 13. LECKE — ige + 下来, ige + 过来 · 过去, melléknév-kettőzés, 忍不住, 了不起
   ════════════════════════════════════════════════════ */
{
  id: 'l63', no: 63, badge: '13', kicker: 'HSK 4 · 13. lecke', label: 'HSK 4 · 13. lecke',
  title: 'Holdünnep — kerek, fényes hold',
  lead: 'Ünnepi este egy kínai családnál: lefényképezel és lejegyzel valamit, elmondod, mi maradt ránk a régiektől, és mi csendesedett el (ige + 下来), mit javítottak ki és mit nem győzöl (ige + 过来), szemléletesen írsz le (圆圆的, 高高兴兴), nem bírod megállni (忍不住), és elismerést fejezel ki (了不起).',
  cando: [
    'Az ige + 下来 három jelentését használod: rögzítés, a múltból máig, megnyugvás.',
    'Az ige + 过来 · 过去 átvitt jelentését érted: kijavít, magához tér, nem győzi; elájul.',
    'Szemléletesen írsz le kettőzött melléknévvel: 圆圆的, 干干净净.',
    'Kifejezed, hogy nem bírod megállni (忍不住), és elismerést mondasz (了不起).'
  ],
  intro: [
    'A Holdünnep a család ünnepe. Zhou Jie meghívja Annát a nagymamájához, aki maga süti a holdsüteményt a családi recept szerint — és vacsora után régi történetet mesél.',
    'Ebben a leckében az ige utáni irányszavak ({下来|xiàlai}, {过来|guòlai}, {过去|guòqu}) átvitt jelentéseit tanulod: már nem térbeli mozgást jelölnek, hanem azt, hogyan alakul a cselekvés eredménye.'
  ],
  dialogue: {
    title: 'Holdnézés a nagymamánál',
    scene: 'A Holdünnep estéje Zhou Jie nagymamájának udvarán. Zhou nagymama, Anna és Zhou Jie.',
    lines: [
      { who: 'Zhou nagymama', zh: '{安娜|Ān·nà}，{快|kuài}{来|lái}{看|kàn}，{今天|jīn·tiān}{的|de}{月亮|yuè·liang}{圆圆|yuán yuán}{的|de}，{亮亮|liàng liàng}{的|de}！', hu: 'Anna, gyere gyorsan, nézd, milyen kerek és fényes ma a hold!' },
      { who: 'Anna', zh: '{真|zhēn}{美|měi}！{我|wǒ}{要|yào}{把|bǎ}{它|tā}{拍|pāi}{下来|xià·lai}，{发|fā}{给|gěi}{我|wǒ}{妈妈|mā·ma}。', hu: 'Gyönyörű! Lefényképezem, és elküldöm anyukámnak.' },
      { who: 'Zhou Jie', zh: '{奶奶|nǎi·nai}{的|de}{月饼|yuè·bing}{也|yě}{做|zuò}{好|hǎo}{了|le}。{这|zhè}{是|shì}{我们|wǒ·men}{家|jiā}{传|chuán}{下来|xià·lai}{的|de}{做法|zuò·fǎ}。', hu: 'A nagyi holdsüteménye is elkészült. Ez a mi családunkban öröklődő recept.' },
      { who: 'Anna', zh: '{太|tài}{香|xiāng}{了|le}，{我|wǒ}{忍不住|rěn bu zhù}{想|xiǎng}{先|xiān}{吃|chī}{一|yí}{个|ge}！', hu: 'Olyan jó illata van, nem bírom ki, hogy ne egyek egyet rögtön!' },
      { who: 'Zhou nagymama', zh: '{吃|chī}{吧|ba}{吃|chī}{吧|ba}！{你|nǐ}{一|yí}{个|ge}{人|rén}{在|zài}{中国|Zhōng·guó}{工作|gōng·zuò}，{汉语|Hàn·yǔ}{又|yòu}{说|shuō}{得|de}{这么|zhè·me}{好|hǎo}，{真|zhēn}{了不起|liǎo·bu·qǐ}！', hu: 'Egyél csak! Egyedül dolgozol Kínában, és ilyen jól beszélsz kínaiul — ez igazán nagyszerű!' },
      { who: 'Anna', zh: '{哪里|nǎ·lǐ}{哪里|nǎ·lǐ}。{刚|gāng}{来|lái}{的|de}{时候|shí·hou}{我|wǒ}{常常|cháng·cháng}{说|shuō}{错|cuò}，{是|shì}{周杰|Zhōu Jié}{帮|bāng}{我|wǒ}{一|yí}{个|ge}{一|yí}{个|ge}{改|gǎi}{过来|guò·lai}{的|de}。', hu: 'Ugyan. Amikor idejöttem, sokszor hibáztam, Zhou Jie javította ki őket egyenként.' },
      { who: 'Zhou nagymama', zh: '{好|hǎo}{了|le}，{大家|dà·jiā}{安静|ān·jìng}{下来|xià·lai}，{我|wǒ}{给|gěi}{你们|nǐ·men}{讲|jiǎng}{嫦娥|Cháng·é}{的|de}{故事|gù·shi}。', hu: 'Na, csendesedjetek el, elmesélem nektek Chang\'e történetét.' }
    ],
    notes: [
      'A {奶奶|nǎinai} az apai nagymama; az anyait {外婆|wàipó} vagy {姥姥|lǎolao} néven szólítják.',
      'A {哪里哪里|nǎlǐ nǎlǐ} szerény válasz a dicséretre: „ugyan, dehogy".',
      'Az {一个一个|yí ge yí ge} „egyenként, egyesével": a mérőszós szerkezet kettőzése.'
    ]
  },
  points: [
    {
      title: 'ige + {下来|xiàlai}', sub: 'rögzít · a múltból máig · megnyugszik',
      pattern: 'ige + {下来|xià·lai} · {把|bǎ} + tárgy + ige + {下来|xià·lai}',
      body: 'A {下来|xiàlai} „le(felé jön)" átvitt jelentései: <b>1. rögzítés</b> — valami megmarad, nem vész el: {拍下来|pāi xiàlai} „lefényképez", {记下来|jì xiàlai} „lejegyez". <b>2. a múltból a jelenig</b>: {传下来|chuán xiàlai} „ránk maradt, öröklődött". <b>3. mozgásból nyugalomba</b>: {安静下来|ānjìng xiàlai} „elcsendesedik", {停下来|tíng xiàlai} „megáll". A {下来|xiàlai} gyakran semleges hangsúlyú.',
      tables: [
        { caption: 'A {下来|xià·lai} jelentései',
          head: ['Jelentés', 'Példa', 'Magyarul'],
          rows: [
            ['rögzítés', '{拍|pāi}{下来|xià·lai} · {记|jì}{下来|xià·lai}', 'lefényképez · lejegyez'],
            ['múltból máig', '{传|chuán}{下来|xià·lai} · {留|liú}{下来|xià·lai}', 'ránk maradt · megmaradt'],
            ['megnyugvás', '{安静|ān·jìng}{下来|xià·lai} · {停|tíng}{下来|xià·lai}', 'elcsendesedik · megáll']
          ] }
      ],
      examples: [
        { zh: '{我|wǒ}{要|yào}{把|bǎ}{月亮|yuè·liang}{拍|pāi}{下来|xià·lai}。', hu: 'Lefényképezem a holdat.' },
        { zh: '{这|zhè}{是|shì}{我们|wǒ·men}{家|jiā}{传|chuán}{下来|xià·lai}{的|de}{做法|zuò·fǎ}。', hu: 'Ez a mi családunkban öröklődő recept.' }
      ]
    },
    {
      title: 'ige + {过来|guòlai} · {过去|guòqu}', sub: 'helyre jön · elveszti az eszméletét',
      pattern: 'ige + {过来|guò·lai} · ige + {不|bu} + {过来|guò·lai} · ige + {过去|guò·qu}',
      body: 'Átvitt jelentésben a {过来|guòlai} a <b>helyes, normális állapotba</b> való visszatérést jelöli: {改过来|gǎi guòlai} „kijavít", {醒过来|xǐng guòlai} „magához tér, felébred". A {忙不过来|máng bu guòlai} „nem győzi (a munkát)". A {过去|guòqu} ennek ellentéte, a normális állapot <b>elvesztése</b>: {晕过去|yūn guòqu} „elájul".',
      examples: [
        { zh: '{是|shì}{周杰|Zhōu Jié}{帮|bāng}{我|wǒ}{把|bǎ}{错|cuò}{的|de}{地方|dì·fang}{改|gǎi}{过来|guò·lai}{的|de}。', hu: 'Zhou Jie segített kijavítani a hibákat.' },
        { zh: '{事情|shì·qing}{太|tài}{多|duō}{了|le}，{我|wǒ}{一|yí}{个|ge}{人|rén}{忙|máng}{不|bu}{过来|guò·lai}。', hu: 'Túl sok a dolog, egyedül nem győzöm.' }
      ]
    },
    {
      title: 'Melléknév kettőzése', sub: '{圆圆的|yuán yuán de} · {高高兴兴|gāo gāo xìng xìng}',
      pattern: 'AA + {的|de} · AABB (+ {地|de} / {的|de})',
      body: 'A kettőzött melléknév szemléletesebb, élénkebb, és kedves színezetet ad: {圆圆的月亮|yuányuán de yuèliang} „kerek-kerek hold", {高高兴兴地回家|gāogāoxìngxìng de huí jiā} „vidáman hazamegy". Egyszótagú melléknévből AA lesz, kétszótagúból AABB: {干净|gānjìng} → {干干净净|gāngānjìngjìng}. A kettőzött melléknév mellé nem kerül {很|hěn}, és tagadni sem lehet.',
      tables: [
        { caption: 'Kettőzés',
          head: ['Alap', 'Kettőzve', 'Magyarul'],
          rows: [
            ['{圆|yuán}', '{圆圆|yuán yuán}{的|de}', 'kerek-kerek'],
            ['{高兴|gāo·xìng}', '{高高兴兴|gāo gāo xìng xìng}', 'vidáman'],
            ['{干净|gān·jìng}', '{干干净净|gān gān jìng jìng}', 'tiszta, ragyogó']
          ] }
      ],
      examples: [
        { zh: '{今天|jīn·tiān}{的|de}{月亮|yuè·liang}{圆圆|yuán yuán}{的|de}，{亮亮|liàng liàng}{的|de}。', hu: 'Ma kerek és fényes a hold.' },
        { zh: '{孩子|hái·zi}{们|men}{高高兴兴|gāo gāo xìng xìng}{地|de}{回|huí}{家|jiā}{了|le}。', hu: 'A gyerekek vidáman hazamentek.' }
      ],
      mistakes: [
        { bad: '{今天|jīn·tiān}{的|de}{月亮|yuè·liang}{很|hěn}{圆圆|yuán yuán}{的|de}。', good: '{今天|jīn·tiān}{的|de}{月亮|yuè·liang}{圆圆|yuán yuán}{的|de}。', why: 'A kettőzött melléknév mellé nem kerül {很|hěn}.' }
      ]
    },
    {
      title: '{忍不住|rěnbuzhù}', sub: 'nem bírja ki, hogy ne …',
      pattern: 'A + {忍不住|rěn bu zhù} + ige',
      body: 'A {忍|rěn} „visszatart, elvisel"; a {忍不住|rěnbuzhù} azt jelenti: valaki <b>nem tudja visszatartani</b> magát: {我忍不住想先吃一个|wǒ rěnbuzhù xiǎng xiān chī yí ge} „nem bírom ki, hogy ne egyek egyet rögtön", {她忍不住笑了|tā rěnbuzhù xiào le} „nem bírta megállni nevetés nélkül". Állítva: {忍得住|rěn de zhù} „ki tudja bírni".',
      examples: [
        { zh: '{太|tài}{香|xiāng}{了|le}，{我|wǒ}{忍不住|rěn bu zhù}{想|xiǎng}{先|xiān}{吃|chī}{一|yí}{个|ge}。', hu: 'Olyan jó illata van, nem bírom ki, hogy ne egyek egyet rögtön.' },
        { zh: '{听|tīng}{了|le}{这|zhè}{个|ge}{笑话|xiào·hua}，{大家|dà·jiā}{都|dōu}{忍不住|rěn bu zhù}{笑|xiào}{了|le}。', hu: 'A vicc hallatán mindenki elnevette magát.' }
      ]
    },
    {
      title: '{了不起|liǎobuqǐ}', sub: 'nagyszerű, nem semmi',
      pattern: 'A + ({真|zhēn}) + {了不起|liǎo·bu·qǐ} · {没什么了不起的|méi shénme liǎobuqǐ de}',
      body: 'A {了不起|liǎobuqǐ} „nagyszerű, figyelemre méltó" — elismerés: {你真了不起|nǐ zhēn liǎobuqǐ} „igazán nagyszerű vagy!". Tagadva szerénykedés vagy lekicsinylés: {这没什么了不起的|zhè méi shénme liǎobuqǐ de} „ebben nincs semmi különös". Vigyázz a kiejtésre: a {了|liǎo} itt harmadik hangú.',
      examples: [
        { zh: '{你|nǐ}{汉语|Hàn·yǔ}{说|shuō}{得|de}{这么|zhè·me}{好|hǎo}，{真|zhēn}{了不起|liǎo·bu·qǐ}！', hu: 'Ilyen jól beszélsz kínaiul — igazán nagyszerű!' },
        { zh: '{会|huì}{做|zuò}{月饼|yuè·bing}{没|méi}{什么|shén·me}{了不起|liǎo·bu·qǐ}{的|de}。', hu: 'Holdsüteményt sütni nem nagy kunszt.' }
      ]
    }
  ],
  phrases: [
    { zh: '{中秋|Zhōng·qiū}{快乐|kuài·lè}！', hu: 'Boldog Holdünnepet!' },
    { zh: '{哪里|nǎ·lǐ}{哪里|nǎ·lǐ}。', hu: 'Ugyan, dehogy.' },
    { zh: '{每|měi}{逢|féng}{佳节|jiā jié}{倍|bèi}{思|sī}{亲|qīn}。', hu: 'Ünnepen kétszer annyira hiányzik a család.' },
    { zh: '{来|lái}，{尝|cháng}{一|yí}{块|kuài}。', hu: 'Tessék, kóstolj meg egy darabot.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{月亮|yuè·liang}', pinyin: 'yuèliang', hu: 'hold' },
        { zh: '{月饼|yuè·bing}', pinyin: 'yuèbing', hu: 'holdsütemény' },
        { zh: '{圆|yuán}', pinyin: 'yuán', hu: 'kerek' },
        { zh: '{亮|liàng}', pinyin: 'liàng', hu: 'fényes, világos' },
        { zh: '{传|chuán}', pinyin: 'chuán', hu: 'továbbad, öröklődik' },
        { zh: '{拍|pāi}', pinyin: 'pāi', hu: 'fényképez' },
        { zh: '{香|xiāng}', pinyin: 'xiāng', hu: 'illatos, ízletes' },
        { zh: '{忍不住|rěn bu zhù}', pinyin: 'rěnbuzhù', hu: 'nem bírja ki' },
        { zh: '{了不起|liǎo·bu·qǐ}', pinyin: 'liǎobuqǐ', hu: 'nagyszerű' },
        { zh: '{醒|xǐng}', pinyin: 'xǐng', hu: 'felébred, magához tér' },
        { zh: '{故事|gù·shi}', pinyin: 'gùshi', hu: 'történet, mese' },
        { zh: '{讲|jiǎng}', pinyin: 'jiǎng', hu: 'mesél, elmond' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{嫦娥|Cháng·é}', pinyin: 'Cháng\'é', hu: 'Chang\'e, a holdistennő' },
        { zh: '{团圆|tuán·yuán}', pinyin: 'tuányuán', hu: '(család) újra együtt van' },
        { zh: '{赏月|shǎng yuè}', pinyin: 'shǎng yuè', hu: 'holdat néz, gyönyörködik' },
        { zh: '{院子|yuàn·zi}', pinyin: 'yuànzi', hu: 'udvar' }
      ] }
  ],
  culture: [
    { title: 'A család ünnepe', text: 'A Holdünnep a holdnaptár 8. hónapjának 15. napja, ősszel, amikor a legkerekebb a hold. A kerek hold a család együttlétét ({团圆|tuányuán}) jelképezi: ilyenkor sokan hazautaznak, közösen vacsoráznak, holdat néznek, és holdsüteményt esznek, amelyet egymásnak ajándékba is adnak.' },
    { title: 'A holdistennő', text: 'A legenda szerint {嫦娥|Cháng\'é} egy halhatatlanságot adó szert ivott meg, és felszállt a Holdra, ahol azóta egy fehér nyúllal ({玉兔|yùtù}) él. Nevét a kínai holdszondák is viselik: a {嫦娥|Cháng\'é}-programban szonda szállt le a Hold túlsó oldalán is.' }
  ],
  reading: {
    title: '{中秋|Zhōng·qiū}{之夜|zhī yè}', titleHu: 'A Holdünnep éjszakája',
    text: [
      { zh: '{今年|jīn·nián}{中秋节|Zhōng·qiū Jié}，{周杰|Zhōu Jié}{请|qǐng}{安娜|Ān·nà}{去|qù}{奶奶|nǎi·nai}{家|jiā}{过|guò}{节|jié}。', hu: 'Idén a Holdünnepen Zhou Jie meghívta Annát a nagymamájához ünnepelni.' },
      { zh: '{奶奶|nǎi·nai}{做|zuò}{的|de}{月饼|yuè·bing}{香香|xiāng xiāng}{的|de}、{甜甜|tián tián}{的|de}，{安娜|Ān·nà}{忍不住|rěn bu zhù}{吃|chī}{了|le}{三|sān}{个|ge}。', hu: 'A nagymama holdsüteménye illatos és édes volt, Anna nem bírta ki, hármat is megevett.' },
      { zh: '{吃|chī}{完|wán}{饭|fàn}，{大家|dà·jiā}{坐|zuò}{在|zài}{院子|yuàn·zi}{里|li}{赏|shǎng}{月|yuè}，{奶奶|nǎi·nai}{讲|jiǎng}{了|le}{一|yí}{个|ge}{古老|gǔ lǎo}{的|de}{故事|gù·shi}。', hu: 'Vacsora után kiültek az udvarra holdat nézni, és a nagymama elmesélt egy régi történetet.', par: true },
      { zh: '{安娜|Ān·nà}{把|bǎ}{故事|gù·shi}{记|jì}{了|le}{下来|xià·lai}，{想|xiǎng}{讲|jiǎng}{给|gěi}{匈牙利|Xiōng·yá·lì}{的|de}{朋友|péng·you}{听|tīng}。', hu: 'Anna lejegyezte a történetet, hogy elmesélje a magyar barátainak.' },
      { zh: '{奶奶|nǎi·nai}{说|shuō}：“{一|yí}{个|ge}{外国|wài·guó}{姑娘|gū·niang}{能|néng}{听|tīng}{懂|dǒng}{这么|zhè·me}{多|duō}，{真|zhēn}{了不起|liǎo·bu·qǐ}！”', hu: 'A nagymama azt mondta: „Egy külföldi lány, és ennyit megért — igazán nagyszerű!"', par: true }
    ],
    words: [ { zh: '{古老|gǔ lǎo}', hu: 'régi, ősi' } ],
    questions: [
      { q: 'Hol töltötte Anna az ünnepet?', a: 'Zhou Jie nagymamájánál', wrong: ['egy étteremben', 'otthon Lin Jinggel', 'a cég ünnepségén'], why: '{去奶奶家过节|qù nǎinai jiā guò jié}.' },
      { q: 'Hány holdsüteményt evett Anna?', a: 'hármat', wrong: ['egyet', 'kettőt', 'ötöt'], why: '{忍不住吃了三个|rěnbuzhù chī le sān ge}.' },
      { q: 'Mit csinált Anna a történettel?', a: 'lejegyezte', wrong: ['elfelejtette', 'felvette videóra', 'lefordította'], why: '{把故事记了下来|bǎ gùshi jì le xiàlai}.' },
      { q: 'Mit mondott a nagymama Annáról?', a: 'nagyszerű, hogy ennyit megért', wrong: ['túl sokat eszik', 'még sokat kell tanulnia', 'nagyon fáradtnak látszik'], why: '{能听懂这么多，真了不起|néng tīng dǒng zhème duō, zhēn liǎobuqǐ}.' }
    ]
  },
  quiz: [
    { q: '„Lefényképezem a holdat."', a: '{我|wǒ}{要|yào}{把|bǎ}{月亮|yuè·liang}{拍|pāi}{下来|xià·lai}。', wrong: ['{我|wǒ}{要|yào}{把|bǎ}{月亮|yuè·liang}{拍|pāi}{下去|xià·qu}。', '{我|wǒ}{要|yào}{拍|pāi}{月亮|yuè·liang}{把|bǎ}{下来|xià·lai}。', '{我|wǒ}{把|bǎ}{下来|xià·lai}{要|yào}{拍|pāi}{月亮|yuè·liang}。'], why: 'Rögzítés: ige + {下来|xiàlai}.', point: 1 },
    { q: 'Melyik illik? {大家|dà·jiā}{安静|ān·jìng}___，{奶奶|nǎi·nai}{要|yào}{讲|jiǎng}{故事|gù·shi}{了|le}。', a: '{下来|xià·lai}', wrong: ['{上去|shàng·qu}', '{出来|chū·lai}', '{过去|guò·qu}'], why: 'Megnyugvás: {安静下来|ānjìng xiàlai}.', point: 1 },
    { q: 'Mit jelent: {这是传下来的做法|zhè shì chuán xiàlai de zuòfǎ}。', a: 'Ez régről öröklődő recept.', wrong: ['Ez egy új, saját recept.', 'Ezt a receptet továbbadom.', 'Ez a recept elveszett.'], why: '{传下来|chuán xiàlai} „ránk maradt".', point: 1 },
    { q: '„Zhou Jie segített kijavítani a hibákat."', a: '{周杰|Zhōu Jié}{帮|bāng}{我|wǒ}{把|bǎ}{错|cuò}{的|de}{地方|dì·fang}{改|gǎi}{过来|guò·lai}{了|le}。', wrong: ['{周杰|Zhōu Jié}{帮|bāng}{我|wǒ}{把|bǎ}{错|cuò}{的|de}{地方|dì·fang}{改|gǎi}{过去|guò·qu}{了|le}。', '{周杰|Zhōu Jié}{帮|bāng}{我|wǒ}{改|gǎi}{把|bǎ}{过来|guò·lai}{错|cuò}{的|de}{地方|dì·fang}。', '{周杰|Zhōu Jié}{过来|guò·lai}{帮|bāng}{我|wǒ}{错|cuò}{的|de}{地方|dì·fang}{改|gǎi}{了|le}。'], why: 'Helyes állapotba: {改过来|gǎi guòlai}.', point: 2 },
    { q: 'Mit jelent: {我一个人忙不过来|wǒ yí ge rén máng bu guòlai}。', a: 'Egyedül nem győzöm.', wrong: ['Egyedül nem jöhetek át.', 'Egyedül nem vagyok elfoglalt.', 'Egyedül is győzöm.'], why: '{忙不过来|máng bu guòlai} „nem győzi".', point: 2 },
    { q: 'Mit jelent a {晕过去|yūn guòqu}?', a: 'elájul', wrong: ['magához tér', 'átmegy a túloldalra', 'felébred'], why: 'A {过去|guòqu} a normális állapot elvesztése.', point: 2 },
    { q: '„Ma kerek-kerek a hold."', a: '{今天|jīn·tiān}{的|de}{月亮|yuè·liang}{圆圆|yuán yuán}{的|de}。', wrong: ['{今天|jīn·tiān}{的|de}{月亮|yuè·liang}{很|hěn}{圆圆|yuán yuán}{的|de}。', '{今天|jīn·tiān}{的|de}{月亮|yuè·liang}{不|bù}{圆圆|yuán yuán}{的|de}。', '{今天|jīn·tiān}{的|de}{圆圆|yuán yuán}{月亮|yuè·liang}{很|hěn}。'], why: 'Kettőzött melléknév mellé nincs {很|hěn}.', point: 3 },
    { q: 'Mi a {干净|gānjìng} kettőzött alakja?', a: '{干干净净|gāngānjìngjìng}', wrong: ['{干净干净|gānjìng gānjìng}', '{干净净|gānjìngjìng}', '{干干净|gāngānjìng}'], why: 'Kétszótagú melléknév: AABB.', point: 3 },
    { q: '„Nem bírom ki, hogy ne egyek egyet."', a: '{我|wǒ}{忍不住|rěn bu zhù}{想|xiǎng}{吃|chī}{一|yí}{个|ge}。', wrong: ['{我|wǒ}{想|xiǎng}{吃|chī}{一|yí}{个|ge}{忍不住|rěn bu zhù}。', '{忍不住|rěn bu zhù}{我|wǒ}{一|yí}{个|ge}{想|xiǎng}{吃|chī}。', '{我|wǒ}{不|bù}{忍|rěn}{住|zhù}{想|xiǎng}{吃|chī}{一|yí}{个|ge}。'], why: 'A + {忍不住|rěnbuzhù} + ige.', point: 4 },
    { q: 'Mit jelent: {大家都忍不住笑了|dàjiā dōu rěnbuzhù xiào le}。', a: 'Mindenki elnevette magát.', wrong: ['Senki sem nevetett.', 'Mindenki megpróbált nevetni.', 'Mindenki nevetett, de csak színlelte.'], why: '{忍不住|rěnbuzhù} „nem bírta visszatartani".', point: 4 },
    { q: '„Igazán nagyszerű vagy!"', a: '{你|nǐ}{真|zhēn}{了不起|liǎo·bu·qǐ}！', wrong: ['{你|nǐ}{真|zhēn}{不|bù}{起|qǐ}{了|le}！', '{你|nǐ}{了|le}{真|zhēn}{不起|bù qǐ}！', '{你|nǐ}{真|zhēn}{起|qǐ}{不|bu}{了|liǎo}！'], why: '{了不起|liǎobuqǐ} egy szó.', point: 5 },
    { q: 'Mit jelent: {这没什么了不起的|zhè méi shénme liǎobuqǐ de}。', a: 'Ebben nincs semmi különös.', wrong: ['Ez nagyon különleges.', 'Ezt nem tudom megcsinálni.', 'Erről nem tudok semmit.'], why: 'Tagadva szerénykedés vagy lekicsinylés.', point: 5 },
    { q: 'Mit jelent a {月亮|yuèliang}?', a: 'hold', wrong: ['csillag', 'nap', 'felhő'], why: '{圆圆的月亮|yuányuán de yuèliang}.' },
    { q: 'Mit jelent: {中秋快乐|Zhōngqiū kuàilè}！', a: 'Boldog Holdünnepet!', wrong: ['Boldog új évet!', 'Boldog születésnapot!', 'Jó étvágyat!'], why: 'A {中秋节|Zhōngqiū Jié} köszöntése.' },
    { q: 'Mit jelent a {香|xiāng}?', a: 'illatos, ízletes', wrong: ['édes', 'csípős', 'sós'], why: '{月饼太香了|yuèbing tài xiāng le}.' },
    { q: 'Mit jelent: {哪里哪里|nǎlǐ nǎlǐ}。', a: 'Ugyan, dehogy.', wrong: ['Hol, hol?', 'Mindenhol.', 'Sehol sincs.'], why: 'Szerény válasz a dicséretre.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 4 · 14. LECKE — ige + 上 · 开 · 住 · 掉, 好 + melléknév
   ════════════════════════════════════════════════════ */
{
  id: 'l64', no: 64, badge: '14', kicker: 'HSK 4 · 14. lecke', label: 'HSK 4 · 14. lecke',
  title: 'Az első maraton — vedd fel, vedd le, jegyezd meg!',
  lead: 'Sportversenyen vagy: felveszel valamit és megszeretsz valamit (ige + 上), szétváltok vagy kinyitsz (ige + 开), megjegyzel és megállsz (ige + 住), leveszel és eldobsz (ige + 掉), és felkiáltasz (好冷啊！).',
  cando: [
    'Az ige + 上 jelentéseit használod: rákerül (穿上), célba ér (考上), megszeret (爱上).',
    'Az ige + 开 jelentéseit használod: szétválik, eltávolodik (分开, 离开), kinyílik (打开).',
    'Az ige + 住 (记住, 站住) és az ige + 掉 (脱掉, 扔掉) jelentését használod.',
    'Felkiáltásban fokozol: 好 + melléknév (好冷啊！), 好多, 好几.'
  ],
  intro: [
    'Anna tavasz óta fut, és most Zhou Jie-vel elindul a sanghaji félmaratonon. Hideg novemberi reggel van, a rajtnál rengeteg ember tolong.',
    'Az előző leckében a {下来|xiàlai} és a {过来|guòlai} átvitt jelentéseit tanultad. Most négy rövid eredményhatározót veszel sorra: a {上|shang}, a {开|kāi}, a {住|zhù} és a {掉|diào} azt mondja meg, mi lett a cselekvés eredménye.'
  ],
  dialogue: {
    title: 'A rajtnál',
    scene: 'Novemberi reggel a sanghaji félmaraton rajtjánál, majd a célban. Anna és Zhou Jie.',
    lines: [
      { who: 'Zhou Jie', zh: '{安娜|Ān·nà}，{快|kuài}{把|bǎ}{运动鞋|yùn·dòng xié}{穿|chuān}{上|shang}，{比赛|bǐ·sài}{马上|mǎ·shàng}{就|jiù}{开始|kāi·shǐ}{了|le}！', hu: 'Anna, gyorsan vedd fel a futócipőt, mindjárt kezdődik a verseny!' },
      { who: 'Anna', zh: '{好|hǎo}{冷|lěng}{啊|a}！{外套|wài·tào}{我|wǒ}{先|xiān}{不|bù}{脱|tuō}{了|le}。', hu: 'De hideg van! A kabátot még nem veszem le.' },
      { who: 'Zhou Jie', zh: '{跑|pǎo}{起来|qǐ·lai}{就|jiù}{热|rè}{了|le}，{还是|hái·shi}{脱|tuō}{掉|diào}{吧|ba}。{记|jì}{住|zhù}，{开始|kāi·shǐ}{的|de}{时候|shí·hou}{别|bié}{跑|pǎo}{太|tài}{快|kuài}。', hu: 'Ha futsz, majd meleged lesz, inkább vedd le. És jegyezd meg: az elején ne fuss túl gyorsan.' },
      { who: 'Anna', zh: '{放心|fàng xīn}，{我|wǒ}{练|liàn}{了|le}{好|hǎo}{几|jǐ}{个|ge}{月|yuè}。{说|shuō}{实话|shí huà}，{我|wǒ}{已经|yǐ·jīng}{爱|ài}{上|shang}{跑|pǎo}{步|bù}{了|le}。', hu: 'Nyugi, jó néhány hónapig edzettem. Őszintén szólva már megszerettem a futást.' },
      { who: 'Zhou Jie', zh: '{人|rén}{好|hǎo}{多|duō}{啊|a}。{我们|wǒ·men}{别|bié}{分|fēn}{开|kāi}，{你|nǐ}{跟|gēn}{着|zhe}{我|wǒ}{跑|pǎo}。', hu: 'Rengeteg ember van. Ne váljunk el, gyere utánam.' },
      { who: 'Anna', zh: '{终于|zhōng·yú}{跑|pǎo}{完|wán}{了|le}！{我|wǒ}{的|de}{腿|tuǐ}{好|hǎo}{疼|téng}，{可是|kě·shì}{我|wǒ}{好|hǎo}{开心|kāi·xīn}！', hu: 'Végre lefutottuk! Nagyon fáj a lábam, de olyan boldog vagyok!' },
      { who: 'Zhou Jie', zh: '{第一|dì yī}{次|cì}{就|jiù}{跑|pǎo}{完|wán}{了|le}{半程|bàn chéng}{马拉松|mǎ·lā·sōng}，{真|zhēn}{棒|bàng}！{来|lái}，{拍|pāi}{张|zhāng}{照片|zhào·piàn}，{把|bǎ}{今天|jīn·tiān}{记|jì}{住|zhù}！', hu: 'Elsőre lefutottad a félmaratont, szuper! Gyere, csináljunk egy fotót, hogy emlékezzünk erre a napra!' }
    ],
    notes: [
      'A {半程马拉松|bànchéng mǎlāsōng} „félmaraton"; a teljes maraton {全程马拉松|quánchéng mǎlāsōng}, röviden {全马|quán mǎ}, a félmaraton {半马|bàn mǎ}.',
      'A {跑起来|pǎo qǐlai} „ha futni kezdesz": a {起来|qǐlai} a cselekvés kezdetét jelöli.',
      'A {说实话|shuō shíhuà} „őszintén szólva", a {真棒|zhēn bàng} „szuper, nagyszerű" (beszélt nyelv).'
    ]
  },
  points: [
    {
      title: 'ige + {上|shang}', sub: 'rákerül · célba ér · megszeret',
      pattern: 'ige + {上|shang} · {把|bǎ} + tárgy + ige + {上|shang}',
      body: 'A {上|shang} eredményhatározóként: <b>1. rákerül, odatapad, bezárul</b> — {穿上|chuān shang} „felvesz", {戴上|dài shang} „feltesz (sapkát, szemüveget)", {关上|guān shang} „becsuk". <b>2. nehéz célt ér el</b> — {考上大学|kǎo shang dàxué} „bejut az egyetemre". <b>3. elkezd és folytat</b> (érzelemnél) — {爱上|ài shang} „megszeret", {喜欢上|xǐhuan shang} „megkedvel".',
      tables: [
        { caption: 'A {上|shang} jelentései',
          head: ['Jelentés', 'Példa', 'Magyarul'],
          rows: [
            ['rákerül, bezárul', '{穿|chuān}{上|shang} · {关|guān}{上|shang}', 'felvesz · becsuk'],
            ['célba ér', '{考|kǎo}{上|shang}', 'bejut (vizsgával)'],
            ['megszeret', '{爱|ài}{上|shang} · {喜欢|xǐ·huan}{上|shang}', 'megszeret · megkedvel']
          ] }
      ],
      examples: [
        { zh: '{快|kuài}{把|bǎ}{运动鞋|yùn·dòng xié}{穿|chuān}{上|shang}！', hu: 'Gyorsan vedd fel a futócipőt!' },
        { zh: '{我|wǒ}{已经|yǐ·jīng}{爱|ài}{上|shang}{跑|pǎo}{步|bù}{了|le}。', hu: 'Már megszerettem a futást.' }
      ]
    },
    {
      title: 'ige + {开|kāi}', sub: 'szétválik, eltávolodik · kinyílik',
      pattern: 'ige + {开|kāi} · {把|bǎ} + tárgy + ige + {开|kāi}',
      body: 'A {开|kāi} eredményhatározóként: <b>1. szétválás, eltávolodás</b> — {分开|fēn kāi} „szétválik", {离开|lí kāi} „elhagy, elmegy", {拿开|ná kāi} „elvesz (onnan)", {走开|zǒu kāi} „odébb megy". <b>2. kinyílás, szétnyílás</b> — {打开|dǎ kāi} „kinyit", {拉开|lā kāi} „széthúz".',
      examples: [
        { zh: '{人|rén}{太|tài}{多|duō}{了|le}，{我们|wǒ·men}{别|bié}{分|fēn}{开|kāi}。', hu: 'Túl sok az ember, ne váljunk el.' },
        { zh: '{太|tài}{热|rè}{了|le}，{请|qǐng}{把|bǎ}{窗户|chuāng·hu}{打|dǎ}{开|kāi}。', hu: 'Nagyon meleg van, kérlek, nyisd ki az ablakot.' }
      ]
    },
    {
      title: 'ige + {住|zhù}', sub: 'szilárdan rögzül, megáll',
      pattern: 'ige + {住|zhù} · ige + {得|de} / {不|bu} + {住|zhù}',
      body: 'A {住|zhù} azt jelöli, hogy a cselekvés eredménye <b>szilárdan rögzül</b>, valami megáll, nem mozdul tovább: {记住|jì zhù} „megjegyez", {站住|zhàn zhù} „megáll (helyben)", {抓住|zhuā zhù} „megragad", {拿住|ná zhù} „erősen fog". Lehetőség: {记得住|jì de zhù} „meg tudja jegyezni", {记不住|jì bu zhù} „nem tudja megjegyezni".',
      examples: [
        { zh: '{记|jì}{住|zhù}，{开始|kāi·shǐ}{的|de}{时候|shí·hou}{别|bié}{跑|pǎo}{太|tài}{快|kuài}。', hu: 'Jegyezd meg: az elején ne fuss túl gyorsan.' },
        { zh: '{生词|shēng cí}{太|tài}{多|duō}{了|le}，{我|wǒ}{记|jì}{不|bu}{住|zhù}。', hu: 'Túl sok az új szó, nem tudom megjegyezni.' }
      ]
    },
    {
      title: 'ige + {掉|diào}', sub: 'eltávolít, eltűnik',
      pattern: 'ige + {掉|diào} · {把|bǎ} + tárgy + ige + {掉|diào}',
      body: 'A {掉|diào} „leesik" eredményhatározóként azt jelzi, hogy valami <b>eltávolodik, eltűnik, elfogy</b>: {脱掉|tuō diào} „levesz (ruhát)", {扔掉|rēng diào} „kidob", {吃掉|chī diào} „megeszi (az egészet)", {忘掉|wàng diào} „elfelejt", {卖掉|mài diào} „elad". Gyakran {把|bǎ}-os mondatban áll.',
      examples: [
        { zh: '{跑|pǎo}{起来|qǐ·lai}{就|jiù}{热|rè}{了|le}，{把|bǎ}{外套|wài·tào}{脱|tuō}{掉|diào}{吧|ba}。', hu: 'Ha futsz, meleged lesz, vedd le a kabátot.' },
        { zh: '{他|tā}{把|bǎ}{旧|jiù}{车|chē}{卖|mài}{掉|diào}{了|le}。', hu: 'Eladta a régi autóját.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{把|bǎ}{外套|wài·tào}{脱|tuō}。', good: '{我|wǒ}{把|bǎ}{外套|wài·tào}{脱|tuō}{掉|diào}{了|le}。', why: 'A {把|bǎ}-os mondatban az ige mellé eredmény kell (például {掉|diào} + {了|le}).' }
      ]
    },
    {
      title: '{好|hǎo} + melléknév', sub: 'milyen …! nagyon …',
      pattern: '{好|hǎo} + melléknév + ({啊|a})！ · {好|hǎo}{多|duō} · {好|hǎo}{几|jǐ} · {好|hǎo}{久|jiǔ}',
      body: 'Beszélt nyelvben a {好|hǎo} a melléknév előtt erős fokozó, gyakran felkiáltásban: {好冷啊|hǎo lěng a} „de hideg van!", {我好开心|wǒ hǎo kāixīn} „olyan boldog vagyok!". Állandó kapcsolatok: {好多|hǎo duō} „rengeteg", {好几个月|hǎo jǐ ge yuè} „jó néhány hónap", {好久|hǎo jiǔ} „nagyon sokáig".',
      examples: [
        { zh: '{好|hǎo}{冷|lěng}{啊|a}！{外套|wài·tào}{我|wǒ}{先|xiān}{不|bù}{脱|tuō}{了|le}。', hu: 'De hideg van! A kabátot még nem veszem le.' },
        { zh: '{我|wǒ}{练|liàn}{了|le}{好|hǎo}{几|jǐ}{个|ge}{月|yuè}。', hu: 'Jó néhány hónapig edzettem.' }
      ]
    }
  ],
  phrases: [
    { zh: '{加油|jiā yóu}！', hu: 'Hajrá!' },
    { zh: '{我|wǒ}{坚持|jiān·chí}{不|bú}{下去|xià·qu}{了|le}。', hu: 'Nem bírom tovább.' },
    { zh: '{别|bié}{放弃|fàng qì}！', hu: 'Ne add fel!' },
    { zh: '{真|zhēn}{棒|bàng}！', hu: 'Szuper!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{马拉松|mǎ·lā·sōng}', pinyin: 'mǎlāsōng', hu: 'maraton' },
        { zh: '{终点|zhōng diǎn}', pinyin: 'zhōngdiǎn', hu: 'cél (verseny vége)' },
        { zh: '{坚持|jiān·chí}', pinyin: 'jiānchí', hu: 'kitart, kitartóan csinál' },
        { zh: '{脱|tuō}', pinyin: 'tuō', hu: 'levet (ruhát)' },
        { zh: '{戴|dài}', pinyin: 'dài', hu: 'visel, feltesz (sapkát, órát)' },
        { zh: '{外套|wài·tào}', pinyin: 'wàitào', hu: 'kabát, felöltő' },
        { zh: '{腿|tuǐ}', pinyin: 'tuǐ', hu: 'láb (comb, lábszár)' },
        { zh: '{分开|fēn kāi}', pinyin: 'fēnkāi', hu: 'szétválik, különválaszt' },
        { zh: '{报名|bào míng}', pinyin: 'bào míng', hu: 'jelentkezik, nevez' },
        { zh: '{速度|sù·dù}', pinyin: 'sùdù', hu: 'sebesség' },
        { zh: '{公里|gōng·lǐ}', pinyin: 'gōnglǐ', hu: 'kilométer' },
        { zh: '{加油|jiā yóu}', pinyin: 'jiā yóu', hu: 'hajrá; igyekszik' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{运动鞋|yùn·dòng xié}', pinyin: 'yùndòngxié', hu: 'sportcipő' },
        { zh: '{实话|shí huà}', pinyin: 'shíhuà', hu: 'igazság, őszinte szó' },
        { zh: '{出汗|chū hàn}', pinyin: 'chū hàn', hu: 'izzad' },
        { zh: '{棒|bàng}', pinyin: 'bàng', hu: 'szuper, remek' }
      ] }
  ],
  culture: [
    { title: 'Maratonláz', text: 'Kínában az utóbbi években rendkívül népszerű lett a futás: évente több száz maratont rendeznek, és a nagyobb versenyekre (például a novemberi sanghajira) annyian jelentkeznek, hogy sorsolással ({抽签|chōuqiān}) döntik el, ki indulhat.' },
    { title: 'Reggeli mozgás a parkban', text: 'Kora reggel a parkokban az idősebbek {太极拳|tàijíquán} gyakorlatokat végeznek, este a tereken a {广场舞|guǎngchǎngwǔ} „téri tánc" a népszerű: zenére, csoportosan táncolnak, többnyire középkorú és idősebb nők.' }
  ],
  reading: {
    title: '{安娜|Ān·nà}{的|de}{第一|dì yī}{次|cì}{马拉松|mǎ·lā·sōng}', titleHu: 'Anna első maratonja',
    text: [
      { zh: '{今年|jīn·nián}{春天|chūn·tiān}{安娜|Ān·nà}{爱|ài}{上|shang}{了|le}{跑|pǎo}{步|bù}，{每|měi}{天|tiān}{早上|zǎo·shang}{都|dōu}{跑|pǎo}{五|wǔ}{公里|gōng·lǐ}。', hu: 'Idén tavasszal Anna megszerette a futást, és minden reggel öt kilométert fut.' },
      { zh: '{她|tā}{和|hé}{周杰|Zhōu Jié}{一起|yì·qǐ}{报|bào}{了|le}{名|míng}，{参加|cān·jiā}{十一月|shí·yī yuè}{的|de}{上海|Shàng·hǎi}{半程|bàn chéng}{马拉松|mǎ·lā·sōng}。', hu: 'Zhou Jie-vel együtt benevezett a novemberi sanghaji félmaratonra.' },
      { zh: '{比赛|bǐ·sài}{那|nà}{天|tiān}{好|hǎo}{冷|lěng}，{可是|kě·shì}{跑|pǎo}{了|le}{几|jǐ}{公里|gōng·lǐ}{以后|yǐ·hòu}，{她|tā}{就|jiù}{把|bǎ}{外套|wài·tào}{脱|tuō}{掉|diào}{了|le}。', hu: 'A verseny napján nagyon hideg volt, de néhány kilométer után levette a kabátját.', par: true },
      { zh: '{最后|zuì·hòu}{三|sān}{公里|gōng·lǐ}{她|tā}{的|de}{腿|tuǐ}{好|hǎo}{疼|téng}，{但是|dàn·shì}{她|tā}{记|jì}{住|zhù}{了|le}{周杰|Zhōu Jié}{的|de}{话|huà}：{别|bié}{停|tíng}{下来|xià·lai}！', hu: 'Az utolsó három kilométeren nagyon fájt a lába, de emlékezett Zhou Jie szavaira: ne állj meg!' },
      { zh: '{两|liǎng}{个|ge}{多|duō}{小时|xiǎo·shí}{后|hòu}，{她|tā}{终于|zhōng·yú}{跑|pǎo}{到|dào}{了|le}{终点|zhōng diǎn}。', hu: 'Valamivel több mint két óra múlva végre beért a célba.', par: true }
    ],
    words: [ { zh: '{半程|bàn chéng}', hu: 'fél táv' } ],
    questions: [
      { q: 'Mióta szeret Anna futni?', a: 'idén tavasz óta', wrong: ['gyerekkora óta', 'tavaly ősz óta', 'a verseny óta'], why: '{今年春天安娜爱上了跑步|jīnnián chūntiān Ānnà ài shang le pǎobù}.' },
      { q: 'Milyen versenyen indult?', a: 'félmaratonon', wrong: ['teljes maratonon', 'tízkilométeres futáson', 'kerékpárversenyen'], why: '{半程马拉松|bànchéng mǎlāsōng}.' },
      { q: 'Mit csinált néhány kilométer után?', a: 'levette a kabátját', wrong: ['megállt pihenni', 'vizet ivott', 'felhívta Zhou Jie-t'], why: '{把外套脱掉了|bǎ wàitào tuō diào le}.' },
      { q: 'Mennyi idő alatt ért célba?', a: 'kicsit több mint két óra', wrong: ['pontosan egy óra', 'majdnem négy óra', 'fél óra'], why: '{两个多小时|liǎng ge duō xiǎoshí}.' }
    ]
  },
  quiz: [
    { q: '„Gyorsan vedd fel a futócipőt!"', a: '{快|kuài}{把|bǎ}{运动鞋|yùn·dòng xié}{穿|chuān}{上|shang}！', wrong: ['{快|kuài}{把|bǎ}{运动鞋|yùn·dòng xié}{穿|chuān}{掉|diào}！', '{快|kuài}{穿|chuān}{把|bǎ}{上|shang}{运动鞋|yùn·dòng xié}！', '{快|kuài}{把|bǎ}{上|shang}{运动鞋|yùn·dòng xié}{穿|chuān}！'], why: 'Rákerül: ige + {上|shang}.', point: 1 },
    { q: 'Mit jelent: {我已经爱上跑步了|wǒ yǐjīng ài shang pǎobù le}。', a: 'Már megszerettem a futást.', wrong: ['Már abbahagytam a futást.', 'Még sosem futottam.', 'A futás nem nekem való.'], why: '{爱上|ài shang} „megszeret".', point: 1 },
    { q: 'Melyik illik? {他|tā}{考|kǎo}___{了|le}{北京|Běi·jīng}{大学|dà·xué}。 („Bejutott a Pekingi Egyetemre.")', a: '{上|shang}', wrong: ['{开|kāi}', '{掉|diào}', '{住|zhù}'], why: 'Nehéz célt ér el: {考上|kǎo shang}.', point: 1 },
    { q: '„Túl sok az ember, ne váljunk el."', a: '{人|rén}{太|tài}{多|duō}{了|le}，{我们|wǒ·men}{别|bié}{分|fēn}{开|kāi}。', wrong: ['{人|rén}{太|tài}{多|duō}{了|le}，{我们|wǒ·men}{别|bié}{分|fēn}{上|shang}。', '{人|rén}{太|tài}{多|duō}{了|le}，{我们|wǒ·men}{分|fēn}{别|bié}{开|kāi}。', '{人|rén}{太|tài}{多|duō}{了|le}，{别|bié}{开|kāi}{我们|wǒ·men}{分|fēn}。'], why: 'Szétválás: {分开|fēn kāi}.', point: 2 },
    { q: 'Melyik illik? {请|qǐng}{把|bǎ}{窗户|chuāng·hu}{打|dǎ}___。', a: '{开|kāi}', wrong: ['{住|zhù}', '{掉|diào}', '{下来|xià·lai}'], why: 'Kinyílás: {打开|dǎ kāi}.', point: 2 },
    { q: '„Jegyezd meg: az elején ne fuss túl gyorsan."', a: '{记|jì}{住|zhù}，{开始|kāi·shǐ}{的|de}{时候|shí·hou}{别|bié}{跑|pǎo}{太|tài}{快|kuài}。', wrong: ['{记|jì}{开|kāi}，{开始|kāi·shǐ}{的|de}{时候|shí·hou}{别|bié}{跑|pǎo}{太|tài}{快|kuài}。', '{记|jì}{掉|diào}，{开始|kāi·shǐ}{的|de}{时候|shí·hou}{别|bié}{跑|pǎo}{太|tài}{快|kuài}。', '{住|zhù}{记|jì}，{开始|kāi·shǐ}{的|de}{时候|shí·hou}{太|tài}{快|kuài}{别|bié}{跑|pǎo}。'], why: 'Rögzül: {记住|jì zhù}.', point: 3 },
    { q: 'Mit jelent: {生词太多了，我记不住|shēngcí tài duō le, wǒ jì bu zhù}。', a: 'Túl sok az új szó, nem tudom megjegyezni.', wrong: ['Túl sok az új szó, nem akarom megtanulni.', 'Az új szavakat már mind megjegyeztem.', 'Kevés az új szó, könnyű megjegyezni.'], why: '{记不住|jì bu zhù} „nem tudja megjegyezni".', point: 3 },
    { q: '„Vedd le a kabátot!"', a: '{把|bǎ}{外套|wài·tào}{脱|tuō}{掉|diào}{吧|ba}！', wrong: ['{把|bǎ}{外套|wài·tào}{脱|tuō}{上|shang}{吧|ba}！', '{把|bǎ}{外套|wài·tào}{脱|tuō}{吧|ba}{掉|diào}！', '{把|bǎ}{掉|diào}{外套|wài·tào}{脱|tuō}{吧|ba}！'], why: 'Eltávolítás: {脱掉|tuō diào}.', point: 4 },
    { q: 'Melyik NEM az eltávolítás jelentésű {掉|diào}?', a: '{记住|jì zhù}', wrong: ['{扔掉|rēng diào}', '{卖掉|mài diào}', '{忘掉|wàng diào}'], why: 'A {记住|jì zhù} rögzít, nem eltávolít.', point: 4 },
    { q: '„De hideg van!"', a: '{好|hǎo}{冷|lěng}{啊|a}！', wrong: ['{冷|lěng}{好|hǎo}{啊|a}！', '{好|hǎo}{的|de}{冷|lěng}！', '{冷|lěng}{得|de}{好|hǎo}！'], why: '{好|hǎo} + melléknév + {啊|a}.', point: 5 },
    { q: 'Mit jelent: {我练了好几个月|wǒ liàn le hǎo jǐ ge yuè}。', a: 'Jó néhány hónapig edzettem.', wrong: ['Néhány jó hónapom volt.', 'Csak pár napig edzettem.', 'Hónapok óta nem edzettem.'], why: '{好几|hǎo jǐ} „jó néhány".', point: 5 },
    { q: 'Mit jelent a {马拉松|mǎlāsōng}?', a: 'maraton', wrong: ['úszás', 'torna', 'kerékpározás'], why: 'Az angol marathon hangalakjából.' },
    { q: 'Mit jelent a {终点|zhōngdiǎn}?', a: 'cél', wrong: ['rajt', 'pálya', 'frissítőpont'], why: '{跑到了终点|pǎo dào le zhōngdiǎn} „beért a célba".' },
    { q: 'Mit jelent: {加油|jiā yóu}！', a: 'Hajrá!', wrong: ['Állj meg!', 'Vigyázz!', 'Gratulálok!'], why: 'Biztatás, szó szerint „olajat önt hozzá".' },
    { q: 'Mit jelent: {别放弃|bié fàngqì}！', a: 'Ne add fel!', wrong: ['Ne siess!', 'Ne félj!', 'Ne nézz hátra!'], why: '{放弃|fàngqì} „feladja".' },
    { q: 'Mit jelent a {坚持|jiānchí}?', a: 'kitart', wrong: ['feladja', 'elkezdi', 'megáll'], why: '{坚持跑步|jiānchí pǎobù} „kitartóan fut".' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 4 · 15. LECKE — 看来 · 看样子, 估计, 大约 · 左右, 以上 · 以下 · 以内, 差不多
   ════════════════════════════════════════════════════ */
{
  id: 'l65', no: 65, badge: '15', kicker: 'HSK 4 · 15. lecke', label: 'HSK 4 · 15. lecke',
  title: 'Egy százalék akku — mobilfizetés',
  lead: 'Becslésekről és következtetésekről beszélsz: abból, amit látsz, következtetsz (看来 · 看样子), becsülsz (估计), körülbelüli számot mondasz (大约 · 左右), határt adsz meg (以上 · 以下 · 以内), és azt mondod, „majdnem" vagy „nagyjából ugyanaz" (差不多).',
  cando: [
    'Következtetést vonsz le abból, amit látsz vagy tudsz: 看来 · 看样子….',
    'Becsülsz és sejtést mondasz: 我估计….',
    'Körülbelüli számot mondasz: 大约 + szám · szám + 左右.',
    'Határt adsz meg (以上 · 以下 · 以内), és a 差不多 jelentéseit használod.'
  ],
  intro: [
    'Anna és Lin Jing esti piacra mennek, ahol mindenki telefonnal fizet. Csakhogy Anna telefonján egy százalék az akku — és kiderül, hogy készpénzzel ma már nem is olyan egyszerű.',
    'Ebben a leckében a becslés és a következtetés nyelvét tanulod, számokkal és határokkal együtt: „körülbelül száz jüan", „húsz jüan alatt", „ötven méteren belül".'
  ],
  dialogue: {
    title: 'Az esti piacon',
    scene: 'Péntek este egy sanghaji esti piacon. Anna és Lin Jing.',
    lines: [
      { who: 'Anna', zh: '{哎呀|āi·yā}，{我|wǒ}{的|de}{手机|shǒu·jī}{只|zhǐ}{剩|shèng}{百分之一|bǎi fēn zhī yī}{的|de}{电|diàn}{了|le}！', hu: 'Jaj, a telefonomon már csak egy százalék az akku!' },
      { who: 'Lin Jing', zh: '{看样子|kàn yàng·zi}{今天|jīn·tiān}{得|děi}{我|wǒ}{请客|qǐng kè}{了|le}。{现在|xiàn·zài}{买|mǎi}{东西|dōng·xi}{差不多|chà·bu·duō}{都|dōu}{用|yòng}{手机|shǒu·jī}{支付|zhī·fù}。', hu: 'Úgy néz ki, ma én fizetek. Ma már szinte mindent telefonnal fizetünk.' },
      { who: 'Anna', zh: '{我|wǒ}{带|dài}{了|le}{一些|yì xiē}{现金|xiàn·jīn}，{大约|dà·yuē}{一百|yì bǎi}{块|kuài}。{够|gòu}{不|bu}{够|gòu}？', hu: 'Hoztam egy kis készpénzt, nagyjából száz jüant. Elég lesz?' },
      { who: 'Lin Jing', zh: '{估计|gū·jì}{够|gòu}{了|le}，{这里|zhè·lǐ}{的|de}{小吃|xiǎo chī}{都|dōu}{在|zài}{二十|èr·shí}{块|kuài}{以下|yǐ xià}。{不过|bú·guò}{你|nǐ}{看|kàn}，{这|zhè}{家|jiā}{只|zhǐ}{能|néng}{扫|sǎo}{码|mǎ}。', hu: 'Szerintem elég, itt minden harapnivaló húsz jüan alatt van. De nézd, itt csak QR-kóddal lehet fizetni.' },
      { who: 'Anna', zh: '{什么|shén·me}？{连|lián}{现金|xiàn·jīn}{都|dōu}{不|bù}{收|shōu}{了|le}？', hu: 'Micsoda? Már készpénzt sem fogadnak el?' },
      { who: 'Lin Jing', zh: '{别|bié}{着急|zháo jí}，{前面|qián·miàn}{五十|wǔ·shí}{米|mǐ}{以内|yǐ nèi}{就|jiù}{有|yǒu}{充电宝|chōng diàn bǎo}，{借|jiè}{一|yí}{个|ge}{小时|xiǎo·shí}{左右|zuǒ yòu}{只|zhǐ}{要|yào}{三|sān}{块|kuài}{钱|qián}。', hu: 'Nyugi, ötven méteren belül van külső akkumulátor bérlésre, nagyjából egy órára csak három jüan.' },
      { who: 'Anna', zh: '{太|tài}{好|hǎo}{了|le}！{看来|kàn·lái}{在|zài}{中国|Zhōng·guó}，{手机|shǒu·jī}{比|bǐ}{钱包|qián·bāo}{还|hái}{重要|zhòng·yào}。', hu: 'Nagyszerű! Úgy látszik, Kínában a telefon fontosabb, mint a pénztárca.' }
    ],
    notes: [
      'A {百分之一|bǎi fēn zhī yī} „egy százalék": a {百分之|bǎi fēn zhī} után jön a szám ({百分之五十|bǎi fēn zhī wǔshí} „50%").',
      'Az {扫码|sǎo mǎ} „beolvassa a (QR-)kódot", a {充电宝|chōngdiànbǎo} „külső akkumulátor, powerbank" — utcai automatákból bérelhető.',
      'A {请客|qǐng kè} „vendégül lát, ő fizet": {今天我请客|jīntiān wǒ qǐng kè} „ma én fizetek".'
    ]
  },
  points: [
    {
      title: '{看来|kànlái} · {看样子|kàn yàngzi}', sub: 'úgy látszik, úgy tűnik',
      pattern: '{看来|kàn·lái} / {看样子|kàn yàng·zi}，+ következtetés',
      body: 'Mindkettő azt jelzi, hogy a beszélő abból <b>következtet</b>, amit lát vagy tud: {看样子要下雨了|kàn yàngzi yào xià yǔ le} „úgy néz ki, esni fog" (látja a felhőket). A {看样子|kàn yàngzi} inkább a látható jelekre épít, és beszéltebb; a {看来|kànlái} a helyzetből, a hallott információból von le következtetést: {看来手机比钱包还重要|kànlái shǒujī bǐ qiánbāo hái zhòngyào}.',
      examples: [
        { zh: '{看样子|kàn yàng·zi}{今天|jīn·tiān}{得|děi}{我|wǒ}{请客|qǐng kè}{了|le}。', hu: 'Úgy néz ki, ma én fizetek.' },
        { zh: '{看来|kàn·lái}{在|zài}{中国|Zhōng·guó}，{手机|shǒu·jī}{比|bǐ}{钱包|qián·bāo}{还|hái}{重要|zhòng·yào}。', hu: 'Úgy látszik, Kínában a telefon fontosabb, mint a pénztárca.' }
      ]
    },
    {
      title: '{估计|gūjì}', sub: 'becsül, úgy sejti',
      pattern: '({我|wǒ}) {估计|gū·jì} + sejtés',
      body: 'A {估计|gūjì} „becsül, saccol" igeként sejtést vezet be: {我估计够了|wǒ gūjì gòu le} „szerintem elég lesz", {估计他今天不会来了|gūjì tā jīntiān bú huì lái le} „úgy sejtem, ma már nem jön". Az alany gyakran elmarad. Főnévként „becslés": {这只是我的估计|zhè zhǐ shì wǒ de gūjì} „ez csak az én becslésem".',
      examples: [
        { zh: '{估计|gū·jì}{够|gòu}{了|le}，{这里|zhè·lǐ}{的|de}{小吃|xiǎo chī}{都|dōu}{很|hěn}{便宜|pián·yi}。', hu: 'Szerintem elég lesz, itt minden harapnivaló olcsó.' },
        { zh: '{已经|yǐ·jīng}{十|shí}{点|diǎn}{了|le}，{我|wǒ}{估计|gū·jì}{他|tā}{不|bú}{会|huì}{来|lái}{了|le}。', hu: 'Már tíz óra, úgy sejtem, nem jön el.' }
      ]
    },
    {
      title: '{大约|dàyuē} · {左右|zuǒyòu}', sub: 'körülbelül',
      pattern: '{大约|dà·yuē} + szám · szám + {左右|zuǒ yòu}',
      body: 'Mindkettő „körülbelül, nagyjából", de más a helyük: a {大约|dàyuē} a szám <b>elé</b> kerül ({大约一百块|dàyuē yì bǎi kuài}), a {左右|zuǒyòu} a szám (és a mértékegység) <b>után</b> ({一个小时左右|yí ge xiǎoshí zuǒyòu}). A kettőt egy mondatban nem használjuk együtt, mert ugyanazt jelentik.',
      tables: [
        { caption: 'Hová kerül?',
          head: ['', 'Helye', 'Példa'],
          rows: [
            ['{大约|dà·yuē}', 'a szám előtt', '{大约|dà·yuē}{一百|yì bǎi}{块|kuài}'],
            ['{左右|zuǒ yòu}', 'a szám után', '{一百|yì bǎi}{块|kuài}{左右|zuǒ yòu}']
          ] }
      ],
      examples: [
        { zh: '{我|wǒ}{带|dài}{了|le}{一些|yì xiē}{现金|xiàn·jīn}，{大约|dà·yuē}{一百|yì bǎi}{块|kuài}。', hu: 'Hoztam egy kis készpénzt, nagyjából száz jüant.' },
        { zh: '{借|jiè}{一|yí}{个|ge}{小时|xiǎo·shí}{左右|zuǒ yòu}{只|zhǐ}{要|yào}{三|sān}{块|kuài}{钱|qián}。', hu: 'Nagyjából egy órára csak három jüan.' }
      ],
      mistakes: [
        { bad: '{大约|dà·yuē}{一百|yì bǎi}{块|kuài}{左右|zuǒ yòu}。', good: '{大约|dà·yuē}{一百|yì bǎi}{块|kuài}。 / {一百|yì bǎi}{块|kuài}{左右|zuǒ yòu}。', why: 'A kettő ugyanazt jelenti, egyszerre nem kell mindkettő.' }
      ]
    },
    {
      title: '{以上|yǐshàng} · {以下|yǐxià} · {以内|yǐnèi}', sub: 'felett · alatt · belül',
      pattern: 'szám + mértékegység + {以上|yǐ shàng} / {以下|yǐ xià} / {以内|yǐ nèi}',
      body: 'Határt adnak meg egy szám után: {一百人以上|yì bǎi rén yǐshàng} „száz főnél több", {二十块以下|èrshí kuài yǐxià} „húsz jüan alatt", {五十米以内|wǔshí mǐ yǐnèi} „ötven méteren belül", {三天以内|sān tiān yǐnèi} „három napon belül". Hivatalos szövegben gyakran magát a határt is beleértik. Az {以上|yǐshàng} önállóan „a fentiek, az előbbiek" is lehet.',
      tables: [
        { caption: 'Határok',
          head: ['', 'Jelentés', 'Példa'],
          rows: [
            ['{以上|yǐ shàng}', 'felett, több mint', '{十八|shí·bā}{岁|suì}{以上|yǐ shàng}'],
            ['{以下|yǐ xià}', 'alatt, kevesebb mint', '{二十|èr·shí}{块|kuài}{以下|yǐ xià}'],
            ['{以内|yǐ nèi}', 'belül', '{五十|wǔ·shí}{米|mǐ}{以内|yǐ nèi}']
          ] }
      ],
      examples: [
        { zh: '{这里|zhè·lǐ}{的|de}{小吃|xiǎo chī}{都|dōu}{在|zài}{二十|èr·shí}{块|kuài}{以下|yǐ xià}。', hu: 'Itt minden harapnivaló húsz jüan alatt van.' },
        { zh: '{前面|qián·miàn}{五十|wǔ·shí}{米|mǐ}{以内|yǐ nèi}{就|jiù}{有|yǒu}{充电宝|chōng diàn bǎo}。', hu: 'Ötven méteren belül van külső akkumulátor.' }
      ]
    },
    {
      title: '{差不多|chàbuduō}', sub: 'majdnem; nagyjából ugyanaz',
      pattern: '{差不多|chà·bu·duō} + szám / {都|dōu} · A {和|hé} B {差不多|chà·bu·duō} · {差不多|chà·bu·duō}{了|le}',
      body: 'Három gyakori jelentés: <b>1. majdnem, közel</b> — {差不多十点了|chàbuduō shí diǎn le} „majdnem tíz óra", {差不多都用手机支付|chàbuduō dōu yòng shǒujī zhīfù} „szinte mindent telefonnal fizetnek". <b>2. hasonló, nagyjából ugyanaz</b> — {这两件衣服差不多|zhè liǎng jiàn yīfu chàbuduō} „ez a két ruha nagyjából egyforma". <b>3. nagyjából kész, elég</b> — {差不多了|chàbuduō le} „nagyjából kész, ennyi elég".',
      examples: [
        { zh: '{现在|xiàn·zài}{买|mǎi}{东西|dōng·xi}{差不多|chà·bu·duō}{都|dōu}{用|yòng}{手机|shǒu·jī}{支付|zhī·fù}。', hu: 'Ma már szinte mindent telefonnal fizetünk.' },
        { zh: '{这|zhè}{两|liǎng}{家|jiā}{的|de}{价格|jià·gé}{差不多|chà·bu·duō}。', hu: 'A két helyen nagyjából ugyanannyiba kerül.' }
      ]
    }
  ],
  phrases: [
    { zh: '{可以|kě·yǐ}{扫|sǎo}{码|mǎ}{吗|ma}？', hu: 'Fizethetek QR-kóddal?' },
    { zh: '{我|wǒ}{的|de}{手机|shǒu·jī}{没|méi}{电|diàn}{了|le}。', hu: 'Lemerült a telefonom.' },
    { zh: '{今天|jīn·tiān}{我|wǒ}{请客|qǐng kè}。', hu: 'Ma én fizetek.' },
    { zh: '{收|shōu}{现金|xiàn·jīn}{吗|ma}？', hu: 'Elfogadnak készpénzt?' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{看来|kàn·lái}', pinyin: 'kànlái', hu: 'úgy látszik' },
        { zh: '{看样子|kàn yàng·zi}', pinyin: 'kàn yàngzi', hu: 'úgy néz ki' },
        { zh: '{估计|gū·jì}', pinyin: 'gūjì', hu: 'becsül; becslés' },
        { zh: '{大约|dà·yuē}', pinyin: 'dàyuē', hu: 'körülbelül' },
        { zh: '{以上|yǐ shàng}', pinyin: 'yǐshàng', hu: 'felett, több mint; fenti, előzőleg említett' },
        { zh: '{以下|yǐ xià}', pinyin: 'yǐxià', hu: 'alatt, kevesebb mint' },
        { zh: '{以内|yǐ nèi}', pinyin: 'yǐnèi', hu: 'belül' },
        { zh: '{现金|xiàn·jīn}', pinyin: 'xiànjīn', hu: 'készpénz' },
        { zh: '{支付|zhī·fù}', pinyin: 'zhīfù', hu: 'fizet; fizetés' },
        { zh: '{剩|shèng}', pinyin: 'shèng', hu: 'marad, megmarad' },
        { zh: '{电|diàn}', pinyin: 'diàn', hu: 'áram; akkumulátor töltöttsége' },
        { zh: '{夜市|yè shì}', pinyin: 'yèshì', hu: 'esti piac' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{扫码|sǎo mǎ}', pinyin: 'sǎo mǎ', hu: 'QR-kódot beolvas' },
        { zh: '{充电宝|chōng diàn bǎo}', pinyin: 'chōngdiànbǎo', hu: 'külső akkumulátor' },
        { zh: '{小摊|xiǎo tān}', pinyin: 'xiǎotān', hu: 'árusbódé, stand' },
        { zh: '{小吃|xiǎo chī}', pinyin: 'xiǎochī', hu: 'harapnivaló, utcai étel' }
      ] }
  ],
  culture: [
    { title: 'Fizetés egy kóddal', text: 'Kínában a mobilfizetés ({移动支付|yídòng zhīfù}) mindennapos: két nagy alkalmazással szinte mindenhol lehet fizetni, a bevásárlóközponttól az utcai zöldségesig. Az eladó kitesz egy QR-kódot, a vevő beolvassa és beírja az összeget. Sok fiatal hónapokig nem tart a kezében készpénzt.' },
    { title: 'Esti piacok', text: 'Az esti piacokon ({夜市|yèshì}) sötétedés után nyitnak a standok: grillezett nyársak, sült tészta, gyümölcslé, olcsó ruhák és apróságok. Ide nem vásárolni, hanem sétálni, kóstolgatni és beszélgetni járnak az emberek.' }
  ],
  reading: {
    title: '{没有|méi·yǒu}{现金|xiàn·jīn}{的|de}{生活|shēng·huó}', titleHu: 'Élet készpénz nélkül',
    text: [
      { zh: '{在|zài}{中国|Zhōng·guó}{的|de}{大|dà}{城市|chéng·shì}，{差不多|chà·bu·duō}{人人|rén rén}{都|dōu}{用|yòng}{手机|shǒu·jī}{支付|zhī·fù}。', hu: 'Kína nagyvárosaiban szinte mindenki telefonnal fizet.' },
      { zh: '{安娜|Ān·nà}{估计|gū·jì}，{她|tā}{一|yí}{个|ge}{月|yuè}{用|yòng}{的|de}{现金|xiàn·jīn}{在|zài}{一百|yì bǎi}{块|kuài}{以下|yǐ xià}。', hu: 'Anna becslése szerint havonta száz jüannál kevesebb készpénzt használ.' },
      { zh: '{有|yǒu}{一|yí}{次|cì}{她|tā}{的|de}{手机|shǒu·jī}{没|méi}{电|diàn}{了|le}，{在|zài}{夜市|yè shì}{上|shang}{差点儿|chà diǎnr}{什么|shén·me}{都|dōu}{买|mǎi}{不|bu}{了|liǎo}。', hu: 'Egyszer lemerült a telefonja, és az esti piacon kis híján semmit sem tudott venni.', par: true },
      { zh: '{后来|hòu·lái}{她|tā}{在|zài}{旁边|páng·biān}{借|jiè}{了|le}{一|yí}{个|ge}{充电宝|chōng diàn bǎo}，{等|děng}{了|le}{十|shí}{分钟|fēn·zhōng}{左右|zuǒ yòu}{就|jiù}{能|néng}{用|yòng}{了|le}。', hu: 'Aztán a közelben bérelt egy külső akkumulátort, és nagyjából tíz perc múlva már használhatta a telefonját.' },
      { zh: '{从|cóng}{那|nà}{以后|yǐ·hòu}，{她|tā}{出|chū}{门|mén}{一定|yí dìng}{带|dài}{充电宝|chōng diàn bǎo}。{看来|kàn·lái}{手机|shǒu·jī}{真|zhēn}{的|de}{离|lí}{不|bu}{开|kāi}{了|le}。', hu: 'Azóta mindig visz magával külső akkumulátort. Úgy látszik, a telefon nélkül tényleg nem megy.', par: true }
    ],
    words: [ { zh: '{离不开|lí bu kāi}', hu: 'nem tud meglenni nélküle' } ],
    questions: [
      { q: 'Mivel fizet szinte mindenki?', a: 'telefonnal', wrong: ['bankkártyával', 'készpénzzel', 'csekkel'], why: '{差不多人人都用手机支付|chàbuduō rénrén dōu yòng shǒujī zhīfù}.' },
      { q: 'Mennyi készpénzt használ Anna havonta?', a: 'kevesebbet száz jüannál', wrong: ['több mint ezer jüant', 'pontosan ötszáz jüant', 'körülbelül háromszáz jüant'], why: '{一百块以下|yì bǎi kuài yǐxià}.' },
      { q: 'Mi történt az esti piacon?', a: 'lemerült a telefonja', wrong: ['elvesztette a pénztárcáját', 'elfelejtette a jelszavát', 'bezárt a piac'], why: '{她的手机没电了|tā de shǒujī méi diàn le}.' },
      { q: 'Mit visz magával azóta?', a: 'külső akkumulátort', wrong: ['sok készpénzt', 'két telefont', 'bankkártyát'], why: '{出门一定带充电宝|chū mén yídìng dài chōngdiànbǎo}.' }
    ]
  },
  quiz: [
    { q: '„Úgy néz ki, esni fog."', a: '{看样子|kàn yàng·zi}{要|yào}{下|xià}{雨|yǔ}{了|le}。', wrong: ['{样子|yàng·zi}{看|kàn}{要|yào}{下|xià}{雨|yǔ}{了|le}。', '{要|yào}{下|xià}{雨|yǔ}{看样子|kàn yàng·zi}{吗|ma}。', '{看|kàn}{要|yào}{样子|yàng·zi}{下|xià}{雨|yǔ}{了|le}。'], why: '{看样子|kàn yàngzi} + következtetés.', point: 1 },
    { q: 'Mit fejez ki a {看来|kànlái}?', a: 'következtetést', wrong: ['parancsot', 'kérdést', 'tagadást'], why: '{看来|kànlái} „úgy látszik".', point: 1 },
    { q: '„Úgy sejtem, ma már nem jön el."', a: '{我|wǒ}{估计|gū·jì}{他|tā}{今天|jīn·tiān}{不|bú}{会|huì}{来|lái}{了|le}。', wrong: ['{我|wǒ}{他|tā}{估计|gū·jì}{今天|jīn·tiān}{不|bú}{会|huì}{来|lái}{了|le}。', '{估计|gū·jì}{我|wǒ}{今天|jīn·tiān}{他|tā}{来|lái}{不|bú}{会|huì}{了|le}。', '{我|wǒ}{今天|jīn·tiān}{不|bú}{会|huì}{估计|gū·jì}{他|tā}{来|lái}{了|le}。'], why: '({我|wǒ}) {估计|gūjì} + sejtés.', point: 2 },
    { q: 'Mit jelent: {这只是我的估计|zhè zhǐ shì wǒ de gūjì}。', a: 'Ez csak az én becslésem.', wrong: ['Ez csak az én pénzem.', 'Ez csak az én hibám.', 'Ez csak az én ötletem.'], why: 'Főnévként {估计|gūjì} „becslés".', point: 2 },
    { q: '„Nagyjából egy óra."', a: '{一|yí}{个|ge}{小时|xiǎo·shí}{左右|zuǒ yòu}。', wrong: ['{左右|zuǒ yòu}{一|yí}{个|ge}{小时|xiǎo·shí}。', '{大约|dà·yuē}{一|yí}{个|ge}{小时|xiǎo·shí}{左右|zuǒ yòu}。', '{一|yí}{个|ge}{左右|zuǒ yòu}{小时|xiǎo·shí}。'], why: 'A {左右|zuǒyòu} a szám és a mértékegység után áll.', point: 3 },
    { q: 'Hová kerül a {大约|dàyuē}?', a: 'a szám elé', wrong: ['a szám után', 'a mondat végére', 'a mértékegység után'], why: '{大约一百块|dàyuē yì bǎi kuài}.', point: 3 },
    { q: '„Itt minden húsz jüan alatt van."', a: '{这里|zhè·lǐ}{的|de}{东西|dōng·xi}{都|dōu}{在|zài}{二十|èr·shí}{块|kuài}{以下|yǐ xià}。', wrong: ['{这里|zhè·lǐ}{的|de}{东西|dōng·xi}{都|dōu}{在|zài}{以下|yǐ xià}{二十|èr·shí}{块|kuài}。', '{这里|zhè·lǐ}{的|de}{东西|dōng·xi}{都|dōu}{在|zài}{二十|èr·shí}{块|kuài}{以上|yǐ shàng}。', '{以下|yǐ xià}{这里|zhè·lǐ}{的|de}{东西|dōng·xi}{二十|èr·shí}{块|kuài}{都|dōu}{在|zài}。'], why: 'Szám + {以下|yǐxià} „alatt".', point: 4 },
    { q: 'Mit jelent: {三天以内|sān tiān yǐnèi}?', a: 'három napon belül', wrong: ['három nap múlva', 'több mint három nap', 'három napja'], why: '{以内|yǐnèi} „belül".', point: 4 },
    { q: 'Melyik illik? {十八|shí·bā}{岁|suì}___{的|de}{人|rén}{才|cái}{能|néng}{参加|cān·jiā}。 („csak a 18 év felettiek")', a: '{以上|yǐ shàng}', wrong: ['{以下|yǐ xià}', '{以内|yǐ nèi}', '{左右|zuǒ yòu}'], why: '„Felett": {以上|yǐshàng}.', point: 4 },
    { q: '„Ma már szinte mindent telefonnal fizetünk."', a: '{现在|xiàn·zài}{差不多|chà·bu·duō}{都|dōu}{用|yòng}{手机|shǒu·jī}{支付|zhī·fù}。', wrong: ['{现在|xiàn·zài}{都|dōu}{用|yòng}{手机|shǒu·jī}{差不多|chà·bu·duō}{支付|zhī·fù}。', '{差不多|chà·bu·duō}{现在|xiàn·zài}{手机|shǒu·jī}{支付|zhī·fù}{都|dōu}{用|yòng}。', '{现在|xiàn·zài}{用|yòng}{手机|shǒu·jī}{都|dōu}{支付|zhī·fù}{差不多|chà·bu·duō}。'], why: '{差不多|chàbuduō} + {都|dōu} + ige.', point: 5 },
    { q: 'Mit jelent: {这两件衣服差不多|zhè liǎng jiàn yīfu chàbuduō}。', a: 'Ez a két ruha nagyjából egyforma.', wrong: ['Ez a két ruha nagyon különböző.', 'Ez a két ruha majdnem elfogyott.', 'Ez a két ruha túl drága.'], why: '{差不多|chàbuduō} „hasonló".', point: 5 },
    { q: 'Mit jelent a {现金|xiànjīn}?', a: 'készpénz', wrong: ['bankkártya', 'pénztárca', 'számla'], why: '{收现金吗|shōu xiànjīn ma} „elfogadnak készpénzt?".' },
    { q: 'Mit jelent: {我的手机没电了|wǒ de shǒujī méi diàn le}。', a: 'Lemerült a telefonom.', wrong: ['Elveszett a telefonom.', 'Elromlott a telefonom.', 'Nincs térerő.'], why: '{没电|méi diàn} „nincs áram".' },
    { q: 'Mit jelent: {今天我请客|jīntiān wǒ qǐng kè}。', a: 'Ma én fizetek.', wrong: ['Ma vendégeket hívok.', 'Ma én vagyok a vendég.', 'Ma nem megyek sehová.'], why: '{请客|qǐng kè} „vendégül lát".' },
    { q: 'Mit jelent a {剩|shèng}?', a: 'marad', wrong: ['fogy', 'tölt', 'fizet'], why: '{只剩百分之一|zhǐ shèng bǎi fēn zhī yī} „csak egy százalék maradt".' },
    { q: 'Mit jelent az {扫码|sǎo mǎ}?', a: 'kódot beolvas', wrong: ['jelszót ír', 'számlát kér', 'pénzt vált'], why: 'QR-kódos fizetés.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 4 · 16. LECKE — 有的…有的, 各, 整个 · 全部, 一切, 我来 + ige
   ════════════════════════════════════════════════════ */
{
  id: 'l66', no: 66, badge: '16', kicker: 'HSK 4 · 16. lecke', label: 'HSK 4 · 16. lecke',
  title: 'A szülők látogatása — majd én fizetek!',
  lead: 'Vendégeket látsz vendégül: csoportot osztasz részekre (有的…有的…), mindenféle dologról beszélsz (各), egy egész vagy az összes részről (整个 · 全部), mindenről (一切), és felajánlod, hogy valamit te csinálsz (我来…).',
  cando: [
    'Csoportot bontasz részekre: 有的…，有的….',
    'A 各 segítségével mondod: minden egyes, mindenféle (各种, 各位).',
    'Megkülönbözteted a 整个 („egész") és a 全部 („összes") használatát, és helyesen használod az 一切 szót.',
    'Felajánlod, hogy valamit te csinálsz: 我来 + ige.'
  ],
  intro: [
    'Anna szülei egy hétre Sanghajba látogattak. Zhou Jie vacsorára hívja őket egy hagyományos étterembe; a szülők nem beszélnek kínaiul, ezért Anna tolmácsol — a végén pedig kitör a jól ismert kínai „vita": ki fizessen?',
    'Ebben a leckében az egész és a rész nyelvét tanulod (némelyik, minden egyes, az egész, az összes, minden), és a vendéglátás kifejezéseit.'
  ],
  dialogue: {
    title: 'Vacsora a szülőkkel',
    scene: 'Szombat este egy sanghaji étteremben. Zhou Jie, Anna és Anna szülei.',
    lines: [
      { who: 'Zhou Jie', zh: '{叔叔|shū·shu}、{阿姨|ā·yí}，{欢迎|huān·yíng}{你们|nǐ·men}{来|lái}{上海|Shàng·hǎi}！{今天|jīn·tiān}{我|wǒ}{来|lái}{点|diǎn}{菜|cài}{吧|ba}。', hu: 'Bácsi, néni, üdvözlöm önöket Sanghajban! Ma én rendelek, jó?' },
      { who: 'Anna', zh: '{好|hǎo}{啊|a}。{我|wǒ}{爸爸|bà·ba}{妈妈|mā·ma}{对|duì}{中国|Zhōng·guó}{菜|cài}{不|bú}{太|tài}{了解|liǎo·jiě}，{各|gè}{种|zhǒng}{菜|cài}{都|dōu}{想|xiǎng}{尝|cháng}{一|yi}{尝|cháng}。', hu: 'Jó. A szüleim nem nagyon ismerik a kínai konyhát, mindenféle ételt szeretnének megkóstolni.' },
      { who: 'Zhou Jie', zh: '{那|nà}{我们|wǒ·men}{点|diǎn}{几|jǐ}{个|ge}{地道|dì·dao}{的|de}{上海|Shàng·hǎi}{菜|cài}，{有|yǒu}{的|de}{甜|tián}，{有|yǒu}{的|de}{咸|xián}，{再|zài}{来|lái}{一|yí}{个|ge}{辣|là}{的|de}。', hu: 'Akkor rendelünk néhány igazi sanghaji ételt — van, ami édes, van, ami sós —, meg egy csípőset is.' },
      { who: 'Anna', zh: '{我|wǒ}{妈妈|mā·ma}{说|shuō}，{她|tā}{整个|zhěng·gè}{上午|shàng·wǔ}{都|dōu}{在|zài}{外滩|Wài·tān}{拍|pāi}{照|zhào}，{现在|xiàn·zài}{饿|è}{极|jí}{了|le}！', hu: 'Anyu azt mondja, egész délelőtt a Bundon fényképezett, és most farkaséhes!' },
      { who: 'Zhou Jie', zh: '{你|nǐ}{看|kàn}，{菜|cài}{全部|quán·bù}{吃|chī}{完|wán}{了|le}，{看来|kàn·lái}{很|hěn}{合|hé}{叔叔|shū·shu}{阿姨|ā·yí}{的|de}{口味|kǒu·wèi}！', hu: 'Nézd, minden elfogyott — úgy látszik, ízlett a szüleidnek!' },
      { who: 'Anna', zh: '{他们|tā·men}{说|shuō}{一切|yí qiè}{都|dōu}{很|hěn}{好|hǎo}，{谢谢|xiè·xie}{你|nǐ}{的|de}{招待|zhāo·dài}。{服务员|fú·wù·yuán}，{买单|mǎi dān}！{今天|jīn·tiān}{我|wǒ}{来|lái}{付|fù}！', hu: 'Azt mondják, minden nagyon jó volt, köszönik a vendéglátást. Pincér, fizetünk! Ma én állom!' },
      { who: 'Zhou Jie', zh: '{那|nà}{怎么|zěn·me}{行|xíng}！{你们|nǐ·men}{是|shì}{客人|kè·rén}，{我|wǒ}{来|lái}！', hu: 'Szó sem lehet róla! Ti vagytok a vendégek, majd én!' }
    ],
    notes: [
      'A {叔叔|shūshu} „bácsi" és az {阿姨|āyí} „néni": így szólítják a barátok szüleit és a szülők korosztályát.',
      'A {外滩|Wàitān} „a Bund": Sanghaj híres folyóparti sétánya régi európai stílusú épületekkel.',
      'A {合口味|hé kǒuwèi} „ízlik (valakinek)", a {买单|mǎi dān} „fizetünk (étteremben)", a {那怎么行|nà zěnme xíng} „szó sem lehet róla".'
    ]
  },
  points: [
    {
      title: '{有的|yǒude} … {有的|yǒude} …', sub: 'némelyik …, némelyik …',
      pattern: '{有的|yǒu·de} + (főnév) …，{有的|yǒu·de} + (főnév) …',
      body: 'Egy csoportot bont részekre: {有的甜，有的咸|yǒude tián, yǒude xián} „van, ami édes, van, ami sós". Az {有的|yǒude} után állhat főnév: {有的人喜欢，有的人不喜欢|yǒude rén xǐhuan, yǒude rén bù xǐhuan} „egyesek szeretik, mások nem". Állhat egyedül is: {有的同事是上海人|yǒude tóngshì shì Shànghǎi rén} „néhány kolléga sanghaji". Mindig az alany helyén, az ige előtt áll.',
      examples: [
        { zh: '{我们|wǒ·men}{点|diǎn}{几|jǐ}{个|ge}{菜|cài}，{有|yǒu}{的|de}{甜|tián}，{有|yǒu}{的|de}{咸|xián}。', hu: 'Rendelünk néhány ételt, van, ami édes, van, ami sós.' },
        { zh: '{我|wǒ}{的|de}{同事|tóng·shì}{有|yǒu}{的|de}{是|shì}{上海|Shàng·hǎi}{人|rén}，{有|yǒu}{的|de}{是|shì}{外地|wài dì}{人|rén}。', hu: 'A kollégáim közül van, aki sanghaji, van, aki máshonnan jött.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{喜欢|xǐ·huan}{有|yǒu}{的|de}{菜|cài}，{不|bù}{喜欢|xǐ·huan}{有|yǒu}{的|de}{菜|cài}。', good: '{有|yǒu}{的|de}{菜|cài}{我|wǒ}{喜欢|xǐ·huan}，{有|yǒu}{的|de}{我|wǒ}{不|bù}{喜欢|xǐ·huan}。', why: 'Az {有的|yǒude} a mondat elejére, az ige elé kerül.' }
      ]
    },
    {
      title: '{各|gè}', sub: 'minden egyes; mindenféle',
      pattern: '{各|gè} + (mérőszó) + főnév · {各种|gè zhǒng} · {各位|gè wèi}',
      body: 'A {各|gè} „minden egyes, az egyes … mind" a csoport tagjait külön-külön veszi: {各种菜|gè zhǒng cài} „mindenféle étel", {各个国家|gè ge guójiā} „az egyes országok", {各地|gè dì} „mindenütt, az ország minden részén". Udvarias megszólításban: {各位|gè wèi} „hölgyeim és uraim, kedves mindenki". Állandó kifejezés: {各种各样|gè zhǒng gè yàng} „sokféle, mindenféle".',
      examples: [
        { zh: '{我|wǒ}{爸爸|bà·ba}{妈妈|mā·ma}{各|gè}{种|zhǒng}{菜|cài}{都|dōu}{想|xiǎng}{尝|cháng}{一|yi}{尝|cháng}。', hu: 'A szüleim mindenféle ételt meg akarnak kóstolni.' },
        { zh: '{各|gè}{位|wèi}，{欢迎|huān·yíng}{来|lái}{到|dào}{上海|Shàng·hǎi}！', hu: 'Kedves mindenki, üdvözlünk Sanghajban!' }
      ]
    },
    {
      title: '{整个|zhěnggè} · {全部|quánbù}', sub: 'egész · összes',
      pattern: '{整个|zhěng·gè} + főnév · {全部|quán·bù} (+ {的|de}) + főnév · {全部|quán·bù} + ige',
      body: 'A {整个|zhěnggè} egy dolog <b>egészét</b> jelenti: {整个上午|zhěnggè shàngwǔ} „az egész délelőtt", {整个城市|zhěnggè chéngshì} „az egész város". A {全部|quánbù} részekből álló csoport <b>összes</b> tagját: {全部的钱|quánbù de qián} „az összes pénz". A {全部|quánbù} határozószó is lehet: {菜全部吃完了|cài quánbù chī wán le} „az ételek mind elfogytak".',
      tables: [
        { caption: 'Egész vagy összes?',
          head: ['', 'Jelentés', 'Példa'],
          rows: [
            ['{整个|zhěng·gè}', 'egy dolog egésze', '{整个|zhěng·gè}{上午|shàng·wǔ} · {整个|zhěng·gè}{城市|chéng·shì}'],
            ['{全部|quán·bù}', 'a részek összessége', '{全部|quán·bù}{的|de}{钱|qián} · {全部|quán·bù}{吃|chī}{完|wán}']
          ] }
      ],
      examples: [
        { zh: '{她|tā}{整个|zhěng·gè}{上午|shàng·wǔ}{都|dōu}{在|zài}{外滩|Wài·tān}{拍|pāi}{照|zhào}。', hu: 'Egész délelőtt a Bundon fényképezett.' },
        { zh: '{菜|cài}{全部|quán·bù}{吃|chī}{完|wán}{了|le}。', hu: 'Minden étel elfogyott.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{全部|quán·bù}{上午|shàng·wǔ}{都|dōu}{在|zài}{家|jiā}。', good: '{我|wǒ}{整个|zhěng·gè}{上午|shàng·wǔ}{都|dōu}{在|zài}{家|jiā}。', why: 'Egy időszak egésze: {整个|zhěnggè}.' }
      ]
    },
    {
      title: '{一切|yíqiè}', sub: 'minden (ami csak van)',
      pattern: '{一切|yí qiè} + {都|dōu} + … · {一切|yí qiè} + elvont főnév',
      body: 'Az {一切|yíqiè} „minden, az egész" elvont, összefoglaló szó: {一切都很好|yíqiè dōu hěn hǎo} „minden nagyon jó", {祝你一切顺利|zhù nǐ yíqiè shùnlì} „minden jót, sok sikert!". Megszámlálható, konkrét dolgok elé nem tesszük: nem *{一切学生|yíqiè xuésheng}, hanem {所有的学生|suǒyǒu de xuésheng} „az összes diák" (HSK 4 2. lecke). Mérőszó sem kapcsolódik hozzá.',
      examples: [
        { zh: '{他们|tā·men}{说|shuō}{一切|yí qiè}{都|dōu}{很|hěn}{好|hǎo}。', hu: 'Azt mondják, minden nagyon jó volt.' },
        { zh: '{祝|zhù}{你|nǐ}{一切|yí qiè}{顺利|shùn·lì}！', hu: 'Minden jót, sok sikert!' }
      ],
      mistakes: [
        { bad: '{一切|yí qiè}{学生|xué·sheng}{都|dōu}{来|lái}{了|le}。', good: '{所有|suǒ yǒu}{的|de}{学生|xué·sheng}{都|dōu}{来|lái}{了|le}。', why: 'Konkrét, megszámlálható csoport előtt {所有|suǒyǒu} áll.' }
      ]
    },
    {
      title: '{我来|wǒ lái} + ige', sub: 'majd én …',
      pattern: '{我|wǒ}{来|lái} + ige · {我|wǒ}{来|lái}！',
      body: 'A {来|lái} ige előtt azt jelenti: valaki <b>vállal</b> egy feladatot. {我来点菜吧|wǒ lái diǎn cài ba} „majd én rendelek", {今天我来付|jīntiān wǒ lái fù} „ma én fizetek", {我来介绍一下|wǒ lái jièshào yíxià} „hadd mutassam be". Önállóan is: {我来|wǒ lái}! „majd én!". Mások felé: {你来|nǐ lái} „most te jössz, csináld te".',
      examples: [
        { zh: '{今天|jīn·tiān}{我|wǒ}{来|lái}{点|diǎn}{菜|cài}{吧|ba}。', hu: 'Ma majd én rendelek.' },
        { zh: '{你们|nǐ·men}{是|shì}{客人|kè·rén}，{我|wǒ}{来|lái}！', hu: 'Ti vagytok a vendégek, majd én!' }
      ]
    }
  ],
  phrases: [
    { zh: '{服务员|fú·wù·yuán}，{买单|mǎi dān}！', hu: 'Pincér, fizetünk!' },
    { zh: '{别|bié}{客气|kè·qi}，{多|duō}{吃|chī}{点儿|diǎnr}！', hu: 'Ne szerénykedj, egyél még!' },
    { zh: '{我|wǒ}{敬|jìng}{你们|nǐ·men}{一|yì}{杯|bēi}。', hu: 'Egészségükre!' },
    { zh: '{欢迎|huān·yíng}{下|xià}{次|cì}{再|zài}{来|lái}！', hu: 'Szeretettel várunk máskor is!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{有的|yǒu·de}', pinyin: 'yǒude', hu: 'némelyik, egyes' },
        { zh: '{各|gè}', pinyin: 'gè', hu: 'minden egyes' },
        { zh: '{整个|zhěng·gè}', pinyin: 'zhěnggè', hu: 'egész' },
        { zh: '{全部|quán·bù}', pinyin: 'quánbù', hu: 'összes; mind' },
        { zh: '{叔叔|shū·shu}', pinyin: 'shūshu', hu: 'nagybácsi; bácsi' },
        { zh: '{口味|kǒu·wèi}', pinyin: 'kǒuwèi', hu: 'ízlés, íz' },
        { zh: '{咸|xián}', pinyin: 'xián', hu: 'sós' },
        { zh: '{尝|cháng}', pinyin: 'cháng', hu: 'megkóstol' },
        { zh: '{点菜|diǎn cài}', pinyin: 'diǎn cài', hu: 'ételt rendel' },
        { zh: '{客人|kè·rén}', pinyin: 'kèrén', hu: 'vendég' },
        { zh: '{买单|mǎi dān}', pinyin: 'mǎi dān', hu: 'fizet (étteremben)' },
        { zh: '{地道|dì·dao}', pinyin: 'dìdao', hu: 'eredeti, igazi' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{外滩|Wài·tān}', pinyin: 'Wàitān', hu: 'a Bund (Sanghaj)' },
        { zh: '{招待|zhāo·dài}', pinyin: 'zhāodài', hu: 'vendégül lát' },
        { zh: '{各种各样|gè zhǒng gè yàng}', pinyin: 'gè zhǒng gè yàng', hu: 'mindenféle' },
        { zh: '{外地|wài dì}', pinyin: 'wàidì', hu: 'más vidék, vidéki' }
      ] }
  ],
  culture: [
    { title: 'Ki fizet?', text: 'Kínában közös étkezésnél ritkán fizet mindenki a magáét: általában a vendéglátó vagy a rangidős állja a számlát. Gyakori jelenet, hogy ketten is a kasszához sietnek, és udvariasan „veszekednek", ki fizessen ({抢着买单|qiǎngzhe mǎi dān}) — aki vesztes, legközelebb ő hív meg.' },
    { title: 'Kerek asztal, közös tálak', text: 'Az ételeket közös tálakban teszik az asztal közepére, gyakran forgatható üveglapra, és mindenki onnan vesz. A vendéglátó illik, hogy a vendég tányérjára is tegyen ({夹菜|jiā cài}), a legjobb falatokat neki kínálva.' }
  ],
  reading: {
    title: '{爸爸|bà·ba}{妈妈|mā·ma}{来|lái}{上海|Shàng·hǎi}', titleHu: 'Anna szülei Sanghajban',
    text: [
      { zh: '{上|shàng}{个|ge}{星期|xīng·qī}，{安娜|Ān·nà}{的|de}{爸爸|bà·ba}{妈妈|mā·ma}{从|cóng}{布达佩斯|Bù·dá·pèi·sī}{来|lái}{上海|Shàng·hǎi}{看|kàn}{她|tā}。', hu: 'Múlt héten Anna szülei Budapestről Sanghajba jöttek meglátogatni őt.' },
      { zh: '{安娜|Ān·nà}{带|dài}{他们|tā·men}{去|qù}{了|le}{很|hěn}{多|duō}{地方|dì·fang}，{有|yǒu}{的|de}{很|hěn}{古老|gǔ lǎo}，{有|yǒu}{的|de}{很|hěn}{现代|xiàn·dài}。', hu: 'Anna sok helyre elvitte őket: némelyik nagyon régi volt, némelyik nagyon modern.' },
      { zh: '{妈妈|mā·ma}{最|zuì}{喜欢|xǐ·huan}{外滩|Wài·tān}，{整个|zhěng·gè}{上午|shàng·wǔ}{都|dōu}{在|zài}{那儿|nàr}{拍|pāi}{照|zhào}。', hu: 'Az édesanyja a Bundot szerette a legjobban, egész délelőtt ott fényképezett.', par: true },
      { zh: '{周杰|Zhōu Jié}{请|qǐng}{他们|tā·men}{吃|chī}{了|le}{各|gè}{种|zhǒng}{上海|Shàng·hǎi}{菜|cài}，{爸爸|bà·ba}{把|bǎ}{全部|quán·bù}{的|de}{菜|cài}{都|dōu}{尝|cháng}{了|le}{一|yí}{遍|biàn}。', hu: 'Zhou Jie mindenféle sanghaji étellel vendégelte meg őket, az édesapja minden ételt végigkóstolt.' },
      { zh: '{走|zǒu}{的|de}{时候|shí·hou}，{妈妈|mā·ma}{说|shuō}：“{看到|kàn dào}{你|nǐ}{在|zài}{这儿|zhèr}{一切|yí qiè}{都|dōu}{好|hǎo}，{我们|wǒ·men}{就|jiù}{放心|fàng xīn}{了|le}。”', hu: 'Indulás előtt az édesanyja azt mondta: „Most, hogy látjuk, hogy itt minden rendben van, megnyugodtunk."', par: true }
    ],
    words: [ { zh: '{现代|xiàn·dài}', hu: 'modern' } ],
    questions: [
      { q: 'Honnan jöttek Anna szülei?', a: 'Budapestről', wrong: ['Pekingből', 'Bécsből', 'Debrecenből'], why: '{从布达佩斯来|cóng Bùdápèisī lái}.' },
      { q: 'Milyen helyekre vitte el őket Anna?', a: 'régiekre és modernekre is', wrong: ['csak bevásárlóközpontokba', 'csak múzeumokba', 'csak éttermekbe'], why: '{有的很古老，有的很现代|yǒude hěn gǔlǎo, yǒude hěn xiàndài}.' },
      { q: 'Mit csinált az édesanyja egész délelőtt?', a: 'fényképezett a Bundon', wrong: ['vásárolt', 'pihent a szállodában', 'kínaiul tanult'], why: '{整个上午都在那儿拍照|zhěnggè shàngwǔ dōu zài nàr pāi zhào}.' },
      { q: 'Miért nyugodtak meg a szülők?', a: 'mert Annának minden rendben van', wrong: ['mert Anna hazaköltözik', 'mert olcsó volt az út', 'mert Zhou Jie fizetett'], why: '{看到你在这儿一切都好|kàn dào nǐ zài zhèr yíqiè dōu hǎo}.' }
    ]
  },
  quiz: [
    { q: '„Van, ami édes, van, ami sós."', a: '{有|yǒu}{的|de}{甜|tián}，{有|yǒu}{的|de}{咸|xián}。', wrong: ['{甜|tián}{有|yǒu}{的|de}，{咸|xián}{有|yǒu}{的|de}。', '{有|yǒu}{甜|tián}{的|de}，{有|yǒu}{咸|xián}{的|de}{有|yǒu}。', '{的|de}{有|yǒu}{甜|tián}，{的|de}{有|yǒu}{咸|xián}。'], why: '{有的|yǒude} …, {有的|yǒude} ….', point: 1 },
    { q: 'Melyik mondat helyes?', a: '{有|yǒu}{的|de}{人|rén}{喜欢|xǐ·huan}，{有|yǒu}{的|de}{人|rén}{不|bù}{喜欢|xǐ·huan}。', wrong: ['{人|rén}{有|yǒu}{的|de}{喜欢|xǐ·huan}，{人|rén}{有|yǒu}{的|de}{不|bù}{喜欢|xǐ·huan}。', '{我|wǒ}{喜欢|xǐ·huan}{有|yǒu}{的|de}{人|rén}，{不|bù}{喜欢|xǐ·huan}{有|yǒu}{的|de}{人|rén}。', '{有|yǒu}{的|de}{喜欢|xǐ·huan}{人|rén}，{有|yǒu}{的|de}{不|bù}{喜欢|xǐ·huan}{人|rén}。'], why: 'Az {有的|yǒude} + főnév az ige előtt áll.', point: 1 },
    { q: '„Mindenféle ételt meg akarnak kóstolni."', a: '{各|gè}{种|zhǒng}{菜|cài}{都|dōu}{想|xiǎng}{尝|cháng}{一|yi}{尝|cháng}。', wrong: ['{种|zhǒng}{各|gè}{菜|cài}{都|dōu}{想|xiǎng}{尝|cháng}{一|yi}{尝|cháng}。', '{各|gè}{菜|cài}{种|zhǒng}{想|xiǎng}{都|dōu}{尝|cháng}{一|yi}{尝|cháng}。', '{都|dōu}{各|gè}{种|zhǒng}{菜|cài}{尝|cháng}{想|xiǎng}{一|yi}{尝|cháng}。'], why: '{各种|gè zhǒng} + főnév.', point: 2 },
    { q: 'Mit jelent: {各位|gè wèi}?', a: 'kedves mindenki', wrong: ['minden hely', 'mindenféle', 'egy személy'], why: 'Udvarias megszólítás.', point: 2 },
    { q: '„Egész délelőtt a Bundon fényképezett."', a: '{她|tā}{整个|zhěng·gè}{上午|shàng·wǔ}{都|dōu}{在|zài}{外滩|Wài·tān}{拍|pāi}{照|zhào}。', wrong: ['{她|tā}{全部|quán·bù}{上午|shàng·wǔ}{都|dōu}{在|zài}{外滩|Wài·tān}{拍|pāi}{照|zhào}。', '{她|tā}{上午|shàng·wǔ}{整个|zhěng·gè}{在|zài}{外滩|Wài·tān}{都|dōu}{拍|pāi}{照|zhào}。', '{整个|zhěng·gè}{她|tā}{都|dōu}{上午|shàng·wǔ}{在|zài}{外滩|Wài·tān}{拍|pāi}{照|zhào}。'], why: 'Egy időszak egésze: {整个|zhěnggè}.', point: 3 },
    { q: 'Melyik illik? {菜|cài}___{吃|chī}{完|wán}{了|le}。 („Minden étel elfogyott.")', a: '{全部|quán·bù}', wrong: ['{整个|zhěng·gè}', '{一切|yí qiè}', '{各|gè}'], why: 'Határozószóként: {全部吃完了|quánbù chī wán le}.', point: 3 },
    { q: '„Minden nagyon jó volt."', a: '{一切|yí qiè}{都|dōu}{很|hěn}{好|hǎo}。', wrong: ['{一切|yí qiè}{很|hěn}{都|dōu}{好|hǎo}。', '{都|dōu}{一切|yí qiè}{很|hěn}{好|hǎo}。', '{一|yí}{个|ge}{切|qiè}{都|dōu}{很|hěn}{好|hǎo}。'], why: '{一切|yíqiè} + {都|dōu} + ….', point: 4 },
    { q: 'Melyik mondat helyes?', a: '{所有|suǒ yǒu}{的|de}{学生|xué·sheng}{都|dōu}{来|lái}{了|le}。', wrong: ['{一切|yí qiè}{学生|xué·sheng}{都|dōu}{来|lái}{了|le}。', '{一切|yí qiè}{的|de}{学生|xué·sheng}{来|lái}{都|dōu}{了|le}。', '{学生|xué·sheng}{一切|yí qiè}{个|ge}{都|dōu}{来|lái}{了|le}。'], why: 'Konkrét csoport előtt {所有|suǒyǒu}, nem {一切|yíqiè}.', point: 4 },
    { q: 'Mit jelent: {祝你一切顺利|zhù nǐ yíqiè shùnlì}！', a: 'Minden jót, sok sikert!', wrong: ['Jó étvágyat!', 'Jó éjszakát!', 'Boldog születésnapot!'], why: 'Általános jókívánság.', point: 4 },
    { q: '„Ma majd én rendelek."', a: '{今天|jīn·tiān}{我|wǒ}{来|lái}{点|diǎn}{菜|cài}{吧|ba}。', wrong: ['{今天|jīn·tiān}{我|wǒ}{点|diǎn}{菜|cài}{来|lái}{吧|ba}。', '{今天|jīn·tiān}{来|lái}{我|wǒ}{菜|cài}{点|diǎn}{吧|ba}。', '{我|wǒ}{今天|jīn·tiān}{点|diǎn}{来|lái}{菜|cài}{吧|ba}。'], why: '{我来|wǒ lái} + ige.', point: 5 },
    { q: 'Mit jelent: {你们是客人，我来|nǐmen shì kèrén, wǒ lái}！', a: 'Ti vagytok a vendégek, majd én!', wrong: ['Ti vagytok a vendégek, én is jövök!', 'Ti vagytok a vendégek, gyertek ide!', 'Ti vagytok a vendégek, én már megyek!'], why: '{我来|wǒ lái} „majd én (megcsinálom)".', point: 5 },
    { q: 'Mit jelent a {咸|xián}?', a: 'sós', wrong: ['édes', 'savanyú', 'keserű'], why: '{有的甜，有的咸|yǒude tián, yǒude xián}.' },
    { q: 'Mit jelent a {地道|dìdao}?', a: 'eredeti, igazi', wrong: ['olcsó', 'gyors', 'egészséges'], why: '{地道的上海菜|dìdao de Shànghǎi cài} „igazi sanghaji étel".' },
    { q: 'Mit jelent: {服务员，买单|fúwùyuán, mǎi dān}！', a: 'Pincér, fizetünk!', wrong: ['Pincér, kérem az étlapot!', 'Pincér, még egy sört!', 'Pincér, ez nem ezt rendeltem!'], why: '{买单|mǎi dān} „fizet".' },
    { q: 'Mit jelent: {很合你的口味|hěn hé nǐ de kǒuwèi}。', a: 'Nagyon ízlik neked.', wrong: ['Nagyon éhes vagy.', 'Nagyon jól főzöl.', 'Nagyon sokat eszel.'], why: '{合口味|hé kǒuwèi} „ízlik".' },
    { q: 'Mit jelent a {尝|cháng}?', a: 'megkóstol', wrong: ['megfőz', 'megrendel', 'kifizet'], why: '{尝一尝|cháng yi cháng} „megkóstol".' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 4 · 17. LECKE — 让人 + érzelem, 好不容易, 幸亏, 可惜, 正好
   ════════════════════════════════════════════════════ */
{
  id: 'l67', no: 67, badge: '17', kicker: 'HSK 4 · 17. lecke', label: 'HSK 4 · 17. lecke',
  title: 'Esküvő — nagy nehezen, de épp időben',
  lead: 'Esküvőn vagy: elmondod, mi milyen érzést kelt (让人感动), mi sikerült csak nagy nehezen (好不容易), mi volt szerencse (幸亏), mi kár (可惜), és mi jött épp jókor (正好).',
  cando: [
    'Elmondod, mi milyen érzést kelt: 让人 + érzelem (让人感动, 让人难忘).',
    'Kifejezed, hogy valami csak nagy nehezen sikerült: 好不容易才….',
    'Szerencsés körülményről beszélsz: 幸亏…，不然….',
    'Sajnálkozol (可惜), és azt mondod, valami épp jókor, épp jó (正好).'
  ],
  intro: [
    'Wang Li férjhez megy, és Annát is meghívja az esküvőre. Zhou Jie autóval viszi el, de a szombati forgalomban a szállodát is alig találják meg.',
    'Ebben a leckében az érzelmek és a szerencse nyelvét tanulod: ami megható, ami kár, ami szerencsére sikerült, és ami épp kapóra jött.'
  ],
  dialogue: {
    title: 'A lakodalmon',
    scene: 'Szombat este egy sanghaji szálloda báltermében. Anna és Zhou Jie.',
    lines: [
      { who: 'Anna', zh: '{我们|wǒ·men}{好不容易|hǎo bù róng·yì}{才|cái}{找|zhǎo}{到|dào}{这|zhè}{家|jiā}{酒店|jiǔ diàn}！{幸亏|xìng·kuī}{你|nǐ}{开|kāi}{车|chē}{来|lái}{接|jiē}{我|wǒ}，{不然|bù rán}{我|wǒ}{肯定|kěn·dìng}{迟到|chí dào}{了|le}。', hu: 'Nagy nehezen megtaláltuk ezt a szállodát! Szerencse, hogy érte jöttél kocsival, különben biztosan elkéstem volna.' },
      { who: 'Zhou Jie', zh: '{你|nǐ}{看|kàn}，{新娘|xīn niáng}{今天|jīn·tiān}{真|zhēn}{漂亮|piào·liang}！', hu: 'Nézd, milyen gyönyörű ma a menyasszony!' },
      { who: 'Anna', zh: '{是|shì}{啊|a}。{可惜|kě·xī}{林静|Lín Jìng}{出差|chū chāi}{了|le}，{不|bù}{能|néng}{来|lái}。', hu: 'Igen. Kár, hogy Lin Jing kiküldetésben van, és nem tudott eljönni.' },
      { who: 'Zhou Jie', zh: '{我们|wǒ·men}{的|de}{座位|zuò wèi}{在|zài}{这儿|zhèr}，{正好|zhèng hǎo}{在|zài}{新郎|xīn láng}{新娘|xīn niáng}{旁边|páng·biān}。', hu: 'Itt a helyünk, épp az ifjú pár mellett.' },
      { who: 'Anna', zh: '{新郎|xīn láng}{的|de}{话|huà}{真|zhēn}{让|ràng}{人|rén}{感动|gǎn·dòng}，{我|wǒ}{都|dōu}{快|kuài}{哭|kū}{了|le}。', hu: 'A vőlegény beszéde nagyon megható volt, majdnem elsírtam magam.' },
      { who: 'Zhou Jie', zh: '{他们|tā·men}{认识|rèn·shi}{十|shí}{年|nián}{了|le}，{好不容易|hǎo bù róng·yì}{才|cái}{走|zǒu}{到|dào}{今天|jīn·tiān}。', hu: 'Tíz éve ismerik egymást, nagy út vezetett idáig.' },
      { who: 'Anna', zh: '{来|lái}，{现在|xiàn·zài}{正好|zhèng hǎo}{没|méi}{人|rén}，{我们|wǒ·men}{去|qù}{给|gěi}{他们|tā·men}{敬|jìng}{酒|jiǔ}{吧|ba}！', hu: 'Gyere, épp most nincs ott senki, menjünk koccintani velük!' }
    ],
    notes: [
      'A {新郎|xīnláng} „vőlegény", a {新娘|xīnniáng} „menyasszony"; együtt {新人|xīnrén} „az ifjú pár".',
      'A {不然|bùrán} „különben" (= {否则|fǒuzé}, csak beszéltebb): gyakran áll a {幸亏|xìngkuī} után.',
      'A {敬酒|jìng jiǔ} „tisztelettel koccint valakivel": a lakodalmon az ifjú pár asztalról asztalra jár, a vendégek pedig hozzájuk is odamennek.'
    ]
  },
  points: [
    {
      title: '{让人|ràng rén} + érzelem', sub: 'megható, felejthetetlen, irigylésre méltó …',
      pattern: 'A + {让|ràng}{人|rén} + érzelmet kifejező szó',
      body: 'A {让人|ràng rén} szó szerint „embert … tesz": azt mondja meg, milyen <b>érzést kelt</b> valami általában, bárkiben. {新郎的话真让人感动|xīnláng de huà zhēn ràng rén gǎndòng} „a vőlegény beszéde nagyon megható", {这样的天气让人不舒服|zhèyàng de tiānqì ràng rén bù shūfu} „ez az idő kellemetlen". Magyarul gyakran egyetlen melléknév felel meg neki: {让人难忘|ràng rén nánwàng} „felejthetetlen", {让人羡慕|ràng rén xiànmù} „irigylésre méltó".',
      examples: [
        { zh: '{新郎|xīn láng}{的|de}{话|huà}{真|zhēn}{让|ràng}{人|rén}{感动|gǎn·dòng}。', hu: 'A vőlegény beszéde nagyon megható.' },
        { zh: '{这|zhè}{是|shì}{一|yí}{个|ge}{让|ràng}{人|rén}{难忘|nán wàng}{的|de}{晚上|wǎn·shang}。', hu: 'Ez egy felejthetetlen este volt.' }
      ]
    },
    {
      title: '{好不容易|hǎobù róngyì}', sub: 'nagy nehezen, nagy sokára',
      pattern: 'A + {好不容易|hǎo bù róng·yì} / {好容易|hǎo róng·yì} + {才|cái} + ige',
      body: 'A {好不容易|hǎobù róngyì} azt jelenti: valami <b>csak nagy nehezen</b> sikerült. Különlegessége, hogy a tagadás nélküli {好容易|hǎo róngyì} ugyanezt jelenti — mindkettő „nagy nehezen". Utána szinte mindig {才|cái} áll: {我们好不容易才找到这家酒店|wǒmen hǎobù róngyì cái zhǎodào zhè jiā jiǔdiàn} „nagy nehezen megtaláltuk ezt a szállodát".',
      examples: [
        { zh: '{我们|wǒ·men}{好不容易|hǎo bù róng·yì}{才|cái}{找|zhǎo}{到|dào}{这|zhè}{家|jiā}{酒店|jiǔ diàn}。', hu: 'Nagy nehezen megtaláltuk ezt a szállodát.' },
        { zh: '{我|wǒ}{好|hǎo}{容易|róng·yì}{才|cái}{买|mǎi}{到|dào}{回|huí}{家|jiā}{的|de}{火车|huǒ·chē}{票|piào}。', hu: 'Nagy nehezen sikerült vonatjegyet vennem hazafelé.' }
      ],
      mistakes: [
        { bad: '{我们|wǒ·men}{好不容易|hǎo bù róng·yì}{就|jiù}{找|zhǎo}{到|dào}{了|le}。', good: '{我们|wǒ·men}{好不容易|hǎo bù róng·yì}{才|cái}{找|zhǎo}{到|dào}。', why: 'A nehezen elért eredmény előtt {才|cái} áll, nem {就|jiù}.' }
      ]
    },
    {
      title: '{幸亏|xìngkuī}', sub: 'szerencsére, még jó, hogy',
      pattern: '{幸亏|xìng·kuī} + szerencsés körülmény，({不然|bù rán} / {否则|fǒu·zé} + rossz következmény)',
      body: 'A {幸亏|xìngkuī} olyan körülményt vezet be, amely <b>megakadályozott valami rosszat</b>: {幸亏你开车来接我，不然我肯定迟到了|xìngkuī nǐ kāi chē lái jiē wǒ, bùrán wǒ kěndìng chídào le} „szerencse, hogy érte jöttél kocsival, különben elkéstem volna". A második rész gyakran {不然|bùrán} vagy {否则|fǒuzé}, és azt mondja el, mi történt volna.',
      examples: [
        { zh: '{幸亏|xìng·kuī}{你|nǐ}{开|kāi}{车|chē}{来|lái}{接|jiē}{我|wǒ}，{不然|bù rán}{我|wǒ}{肯定|kěn·dìng}{迟到|chí dào}{了|le}。', hu: 'Szerencse, hogy érte jöttél kocsival, különben biztosan elkéstem volna.' },
        { zh: '{幸亏|xìng·kuī}{带|dài}{了|le}{伞|sǎn}，{外面|wài·miàn}{下|xià}{大|dà}{雨|yǔ}{了|le}。', hu: 'Még jó, hogy hoztam esernyőt, odakint zuhog.' }
      ]
    },
    {
      title: '{可惜|kěxī}', sub: 'kár (hogy)',
      pattern: '{可惜|kě·xī} + mondat · {太|tài} / {真|zhēn} + {可惜|kě·xī} + {了|le}',
      body: 'A {可惜|kěxī} sajnálkozást fejez ki: „kár, hogy …". Mondat elején: {可惜林静不能来|kěxī Lín Jìng bù néng lái} „kár, hogy Lin Jing nem tud eljönni". Állítmányként: {太可惜了|tài kěxī le} „milyen kár!", {这么好的菜没吃完，真可惜|zhème hǎo de cài méi chī wán, zhēn kěxī} „ilyen jó étel, és nem ettük meg — kár érte".',
      examples: [
        { zh: '{可惜|kě·xī}{林静|Lín Jìng}{出差|chū chāi}{了|le}，{不|bù}{能|néng}{来|lái}。', hu: 'Kár, hogy Lin Jing kiküldetésben van, és nem tud eljönni.' },
        { zh: '{这么|zhè·me}{好|hǎo}{的|de}{菜|cài}{没|méi}{吃|chī}{完|wán}，{太|tài}{可惜|kě·xī}{了|le}。', hu: 'Ilyen jó étel, és nem ettük meg — nagy kár.' }
      ]
    },
    {
      title: '{正好|zhènghǎo}', sub: 'épp, pont; épp jókor',
      pattern: '{正好|zhèng hǎo} + ige / hely · ige + {得|de} + {正好|zhèng hǎo}',
      body: 'A {正好|zhènghǎo} azt jelenti: valami <b>pont megfelel</b> — időben, helyben, mennyiségben: {我们的座位正好在新郎新娘旁边|wǒmen de zuòwèi zhènghǎo zài xīnláng xīnniáng pángbiān} „a helyünk épp az ifjú pár mellett van", {你来得正好|nǐ lái de zhènghǎo} „épp jókor jöttél", {这双鞋我穿正好|zhè shuāng xié wǒ chuān zhènghǎo} „ez a cipő pont jó rám". Alkalmat is jelent: {现在正好没人|xiànzài zhènghǎo méi rén} „épp most nincs ott senki".',
      examples: [
        { zh: '{我们|wǒ·men}{的|de}{座位|zuò wèi}{正好|zhèng hǎo}{在|zài}{新郎|xīn láng}{新娘|xīn niáng}{旁边|páng·biān}。', hu: 'A helyünk épp az ifjú pár mellett van.' },
        { zh: '{你|nǐ}{来|lái}{得|de}{正好|zhèng hǎo}，{我们|wǒ·men}{正|zhèng}{要|yào}{吃|chī}{饭|fàn}。', hu: 'Épp jókor jöttél, éppen enni készülünk.' }
      ]
    }
  ],
  phrases: [
    { zh: '{祝|zhù}{你们|nǐ·men}{白头|bái tóu}{到|dào}{老|lǎo}！', hu: 'Boldogságot együtt, míg meg nem öregedtek!' },
    { zh: '{恭喜|gōng·xǐ}{恭喜|gōng·xǐ}！', hu: 'Gratulálok!' },
    { zh: '{干杯|gān bēi}！', hu: 'Egészségedre!' },
    { zh: '{太|tài}{可惜|kě·xī}{了|le}！', hu: 'De kár!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{好不容易|hǎo bù róng·yì}', pinyin: 'hǎobù róngyì', hu: 'nagy nehezen' },
        { zh: '{幸亏|xìng·kuī}', pinyin: 'xìngkuī', hu: 'szerencsére' },
        { zh: '{可惜|kě·xī}', pinyin: 'kěxī', hu: 'kár (hogy)' },
        { zh: '{不然|bù rán}', pinyin: 'bùrán', hu: 'különben' },
        { zh: '{感动|gǎn·dòng}', pinyin: 'gǎndòng', hu: 'meghat; meghatódik' },
        { zh: '{婚礼|hūn lǐ}', pinyin: 'hūnlǐ', hu: 'esküvő, lakodalom' },
        { zh: '{新郎|xīn láng}', pinyin: 'xīnláng', hu: 'vőlegény' },
        { zh: '{新娘|xīn niáng}', pinyin: 'xīnniáng', hu: 'menyasszony' },
        { zh: '{祝福|zhù·fú}', pinyin: 'zhùfú', hu: 'jókívánság; jót kíván' },
        { zh: '{难忘|nán wàng}', pinyin: 'nánwàng', hu: 'felejthetetlen' },
        { zh: '{羡慕|xiàn·mù}', pinyin: 'xiànmù', hu: 'irigyel (jó értelemben)' },
        { zh: '{座位|zuò wèi}', pinyin: 'zuòwèi', hu: 'ülőhely' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{敬酒|jìng jiǔ}', pinyin: 'jìng jiǔ', hu: 'koccint (tisztelettel)' },
        { zh: '{红包|hóng bāo}', pinyin: 'hóngbāo', hu: 'piros boríték (pénzajándék)' },
        { zh: '{喜糖|xǐ táng}', pinyin: 'xǐtáng', hu: 'lakodalmi cukorka' },
        { zh: '{接|jiē}', pinyin: 'jiē', hu: 'érte megy, fogad' }
      ] }
  ],
  culture: [
    { title: 'Piros boríték', text: 'A kínai lakodalomra a vendégek nem tárgyat, hanem pénzt visznek piros borítékban ({红包|hóngbāo}). Az összeg a kapcsolattól függ; páros számot szokás adni, a 4-et (mert a {四|sì} hangzása a {死|sǐ} „meghal" szóra emlékeztet) kerülik, a 8-ast és a 6-ost szeretik.' },
    { title: 'A kettős boldogság', text: 'A lakodalom jelképe a piros {囍|xǐ} „kettős boldogság" írásjegy: a {喜|xǐ} „öröm" kétszer egymás mellett. Ott van a meghívón, az ajtón, a terem falán; a vendégek pedig {喜糖|xǐtáng} „lakodalmi cukorkát" kapnak, hogy az ő életük is édes legyen.' }
  ],
  reading: {
    title: '{王丽|Wáng Lì}{的|de}{婚礼|hūn lǐ}', titleHu: 'Wang Li esküvője',
    text: [
      { zh: '{上|shàng}{个|ge}{周末|zhōu·mò}，{安娜|Ān·nà}{参加|cān·jiā}{了|le}{王丽|Wáng Lì}{的|de}{婚礼|hūn lǐ}。{这|zhè}{是|shì}{她|tā}{第一|dì yī}{次|cì}{参加|cān·jiā}{中国|Zhōng·guó}{人|rén}{的|de}{婚礼|hūn lǐ}。', hu: 'Múlt hétvégén Anna részt vett Wang Li esküvőjén. Ez volt az első kínai esküvője.' },
      { zh: '{那|nà}{天|tiān}{路|lù}{上|shang}{车|chē}{很|hěn}{多|duō}，{幸亏|xìng·kuī}{周杰|Zhōu Jié}{开|kāi}{车|chē}{来|lái}{接|jiē}{她|tā}，{他们|tā·men}{才|cái}{没|méi}{迟到|chí dào}。', hu: 'Aznap nagy volt a forgalom; szerencsére Zhou Jie érte ment kocsival, így nem késtek el.' },
      { zh: '{新郎|xīn láng}{说|shuō}{的|de}{话|huà}{让|ràng}{人|rén}{很|hěn}{感动|gǎn·dòng}，{很|hěn}{多|duō}{客人|kè·rén}{都|dōu}{哭|kū}{了|le}。', hu: 'A vőlegény szavai nagyon meghatóak voltak, sok vendég elsírta magát.', par: true },
      { zh: '{可惜|kě·xī}{林静|Lín Jìng}{出差|chū chāi}{了|le}，{没|méi}{能|néng}{来|lái}，{安娜|Ān·nà}{就|jiù}{拍|pāi}{了|le}{很|hěn}{多|duō}{照片|zhào·piàn}{发|fā}{给|gěi}{她|tā}。', hu: 'Kár, hogy Lin Jing kiküldetésben volt és nem jöhetett el, ezért Anna sok fényképet küldött neki.' },
      { zh: '{这|zhè}{是|shì}{一|yí}{个|ge}{让|ràng}{人|rén}{难忘|nán wàng}{的|de}{晚上|wǎn·shang}。', hu: 'Felejthetetlen este volt.', par: true }
    ],
    words: [ { zh: '{参加|cān·jiā}', hu: 'részt vesz' } ],
    questions: [
      { q: 'Hányadik kínai esküvője volt ez Annának?', a: 'az első', wrong: ['a második', 'a harmadik', 'az ötödik'], why: '{第一次参加中国人的婚礼|dì yī cì cānjiā Zhōngguó rén de hūnlǐ}.' },
      { q: 'Miért nem késtek el?', a: 'Zhou Jie autóval vitte', wrong: ['nagyon korán indultak', 'metróval mentek', 'közel volt a szálloda'], why: '{幸亏周杰开车来接她|xìngkuī Zhōu Jié kāi chē lái jiē tā}.' },
      { q: 'Miért sírtak a vendégek?', a: 'meghatotta őket a vőlegény', wrong: ['szomorú volt a zene', 'elkésett az ifjú pár', 'nagyon csípős volt az étel'], why: '{新郎说的话让人很感动|xīnláng shuō de huà ràng rén hěn gǎndòng}.' },
      { q: 'Mit csinált Anna Lin Jingért?', a: 'sok fényképet küldött neki', wrong: ['ajándékot vitt helyette', 'videón felhívta', 'helyet foglalt neki'], why: '{拍了很多照片发给她|pāi le hěn duō zhàopiàn fā gěi tā}.' }
    ]
  },
  quiz: [
    { q: '„A vőlegény beszéde nagyon megható."', a: '{新郎|xīn láng}{的|de}{话|huà}{真|zhēn}{让|ràng}{人|rén}{感动|gǎn·dòng}。', wrong: ['{新郎|xīn láng}{的|de}{话|huà}{真|zhēn}{感动|gǎn·dòng}{让|ràng}{人|rén}。', '{让|ràng}{人|rén}{新郎|xīn láng}{的|de}{话|huà}{真|zhēn}{感动|gǎn·dòng}。', '{新郎|xīn láng}{让|ràng}{的|de}{话|huà}{人|rén}{真|zhēn}{感动|gǎn·dòng}。'], why: 'A + {让人|ràng rén} + érzelem.', point: 1 },
    { q: 'Mit jelent: {让人难忘|ràng rén nánwàng}?', a: 'felejthetetlen', wrong: ['könnyen elfelejthető', 'nehezen érthető', 'unalmas'], why: '{难忘|nánwàng} „nehéz elfelejteni".', point: 1 },
    { q: '„Nagy nehezen megtaláltuk a szállodát."', a: '{我们|wǒ·men}{好不容易|hǎo bù róng·yì}{才|cái}{找|zhǎo}{到|dào}{酒店|jiǔ diàn}。', wrong: ['{我们|wǒ·men}{好不容易|hǎo bù róng·yì}{就|jiù}{找|zhǎo}{到|dào}{酒店|jiǔ diàn}。', '{我们|wǒ·men}{很|hěn}{容易|róng·yì}{才|cái}{找|zhǎo}{到|dào}{酒店|jiǔ diàn}。', '{好不容易|hǎo bù róng·yì}{我们|wǒ·men}{找|zhǎo}{才|cái}{到|dào}{酒店|jiǔ diàn}。'], why: '{好不容易|hǎobù róngyì} + {才|cái} + ige.', point: 2 },
    { q: 'Mit jelent a {好容易才买到票|hǎo róngyì cái mǎidào piào}?', a: 'Nagy nehezen vettem jegyet.', wrong: ['Nagyon könnyen vettem jegyet.', 'Nem sikerült jegyet vennem.', 'Jegyet venni mindig könnyű.'], why: 'A {好容易|hǎo róngyì} = {好不容易|hǎobù róngyì} „nagy nehezen".', point: 2 },
    { q: '„Szerencse, hogy hoztam esernyőt."', a: '{幸亏|xìng·kuī}{带|dài}{了|le}{伞|sǎn}。', wrong: ['{可惜|kě·xī}{带|dài}{了|le}{伞|sǎn}。', '{带|dài}{了|le}{幸亏|xìng·kuī}{伞|sǎn}。', '{幸亏|xìng·kuī}{伞|sǎn}{了|le}{带|dài}。'], why: '{幸亏|xìngkuī} + szerencsés körülmény.', point: 3 },
    { q: 'Mi áll gyakran a {幸亏|xìngkuī}-s mondat második részében?', a: '{不然|bùrán} / {否则|fǒuzé}', wrong: ['{因为|yīnwèi}', '{虽然|suīrán}', '{如果|rúguǒ}'], why: 'Azt mondja el, mi történt volna.', point: 3 },
    { q: '„Kár, hogy Lin Jing nem tud eljönni."', a: '{可惜|kě·xī}{林静|Lín Jìng}{不|bù}{能|néng}{来|lái}。', wrong: ['{幸亏|xìng·kuī}{林静|Lín Jìng}{不|bù}{能|néng}{来|lái}。', '{林静|Lín Jìng}{不|bù}{能|néng}{可惜|kě·xī}{来|lái}。', '{林静|Lín Jìng}{可惜|kě·xī}{来|lái}{不|bù}{能|néng}。'], why: '{可惜|kěxī} + mondat.', point: 4 },
    { q: 'Mit jelent: {太可惜了|tài kěxī le}！', a: 'De kár!', wrong: ['De jó!', 'De drága!', 'De szerencse!'], why: '{可惜|kěxī} „kár".', point: 4 },
    { q: '„Épp jókor jöttél."', a: '{你|nǐ}{来|lái}{得|de}{正好|zhèng hǎo}。', wrong: ['{你|nǐ}{正好|zhèng hǎo}{得|de}{来|lái}。', '{你|nǐ}{来|lái}{正好|zhèng hǎo}{得|de}。', '{正好|zhèng hǎo}{你|nǐ}{得|de}{来|lái}。'], why: 'Ige + {得|de} + {正好|zhènghǎo}.', point: 5 },
    { q: 'Mit jelent: {这双鞋我穿正好|zhè shuāng xié wǒ chuān zhènghǎo}。', a: 'Ez a cipő pont jó rám.', wrong: ['Ez a cipő kicsi rám.', 'Ez a cipő túl nagy.', 'Ezt a cipőt épp most vettem fel.'], why: '{正好|zhènghǎo} „épp megfelelő".', point: 5 },
    { q: 'Mit jelent a {新娘|xīnniáng}?', a: 'menyasszony', wrong: ['vőlegény', 'tanú', 'vendég'], why: 'A {新郎|xīnláng} a „vőlegény".' },
    { q: 'Mit jelent a {羡慕|xiànmù}?', a: 'irigyel', wrong: ['megbán', 'megünnepel', 'megajándékoz'], why: '{让人羡慕|ràng rén xiànmù} „irigylésre méltó".' },
    { q: 'Mit jelent: {恭喜恭喜|gōngxǐ gōngxǐ}！', a: 'Gratulálok!', wrong: ['Bocsánat!', 'Viszontlátásra!', 'Egészségedre!'], why: 'Jókívánság örömteli eseményre.' },
    { q: 'Mit jelent a {婚礼|hūnlǐ}?', a: 'esküvő', wrong: ['születésnap', 'eljegyzés', 'temetés'], why: '{王丽的婚礼|Wáng Lì de hūnlǐ}.' },
    { q: 'Mit jelent a {座位|zuòwèi}?', a: 'ülőhely', wrong: ['asztal', 'jegy', 'terem'], why: '{我们的座位在这儿|wǒmen de zuòwèi zài zhèr}.' },
    { q: 'Mit jelent a {不然|bùrán}?', a: 'különben', wrong: ['mégis', 'tehát', 'például'], why: '= {否则|fǒuzé}, beszéltebb.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 4 · 18. LECKE — 将 · 将来, 该 + ige + 了, 敢, 最好, 跟…比起来
   ════════════════════════════════════════════════════ */
{
  id: 'l68', no: 68, badge: '18', kicker: 'HSK 4 · 18. lecke', label: 'HSK 4 · 18. lecke',
  title: 'Előléptetés — alig merem elhinni',
  lead: 'Előléptetnek: hivatalosan a jövőről beszélsz (将 · 将来), megmondod, minek jött el az ideje (该…了), mit mersz és mit nem (敢), tanácsot adsz (最好), és a régihez méred a mostanit (跟…比起来).',
  cando: [
    'Hivatalos stílusban beszélsz a jövőről (将 + ige), és a jövőbeli tervekről (将来).',
    'Megmondod, minek jött el az ideje, ki következik: 该 + ige + 了 · 该你了.',
    'Kifejezed, mit mersz és mit nem: 敢 · 不敢.',
    'Tanácsot adsz (最好…), és összehasonlítasz: 跟…比起来，….'
  ],
  intro: [
    'Anna egy éve dolgozik Sanghajban, és Chen igazgató behívja az irodájába. Jó hírt kap: jövő hónaptól ő vezeti az egész marketingosztályt — de meri-e vállalni?',
    'Ebben a leckében a munkahelyi előrelépés és a tanácsadás nyelvét tanulod, néhány hivatalos szerkezettel együtt.'
  ],
  dialogue: {
    title: 'Jó hír az irodában',
    scene: 'Péntek délután Chen igazgató irodájában. Chen igazgató és Anna.',
    lines: [
      { who: 'Chen', zh: '{安娜|Ān·nà}，{有|yǒu}{个|ge}{好|hǎo}{消息|xiāo·xi}。{从|cóng}{下|xià}{个|ge}{月|yuè}{起|qǐ}，{你|nǐ}{将|jiāng}{负责|fù zé}{整个|zhěng·gè}{市场|shì·chǎng}{部|bù}。', hu: 'Anna, jó hírem van. Jövő hónaptól te fogod vezetni az egész marketingosztályt.' },
      { who: 'Anna', zh: '{真|zhēn}{的|de}{吗|ma}？{我|wǒ}{简直|jiǎn·zhí}{不|bù}{敢|gǎn}{相信|xiāng·xìn}！', hu: 'Tényleg? Alig merem elhinni!' },
      { who: 'Chen', zh: '{跟|gēn}{去年|qù·nián}{比|bǐ}{起来|qǐ·lai}，{你|nǐ}{的|de}{进步|jìn·bù}{非常|fēi·cháng}{大|dà}，{大家|dà·jiā}{都|dōu}{看|kàn}{到|dào}{了|le}。', hu: 'Tavalyhoz képest rengeteget fejlődtél, ezt mindenki látja.' },
      { who: 'Anna', zh: '{谢谢|xiè·xie}{您|nín}{的|de}{信任|xìn·rèn}。{可是|kě·shì}{我|wǒ}{没|méi}{当|dāng}{过|guo}{领导|lǐng·dǎo}，{有点儿|yǒu diǎnr}{不|bù}{敢|gǎn}{接受|jiē·shòu}。', hu: 'Köszönöm a bizalmát. De még sosem voltam vezető, kicsit félek elvállalni.' },
      { who: 'Chen', zh: '{别|bié}{担心|dān xīn}。{你|nǐ}{最好|zuì hǎo}{先|xiān}{跟|gēn}{每|měi}{个|ge}{同事|tóng·shì}{聊|liáo}{一|yi}{聊|liáo}，{了解|liǎo·jiě}{他们|tā·men}{的|de}{想法|xiǎng·fǎ}。', hu: 'Ne aggódj. A legjobb, ha előbb minden kollégával elbeszélgetsz, és megismered, mit gondolnak.' },
      { who: 'Anna', zh: '{好|hǎo}，{我|wǒ}{一定|yí dìng}{努力|nǔ lì}。{将来|jiāng·lái}{我|wǒ}{也|yě}{想|xiǎng}{像|xiàng}{您|nín}{一样|yí yàng}{带|dài}{好|hǎo}{一|yí}{个|ge}{团队|tuán duì}。', hu: 'Rendben, mindent megteszek. A jövőben én is szeretnék úgy vezetni egy csapatot, mint ön.' },
      { who: 'Chen', zh: '{哈哈|hā·hā}，{好|hǎo}。{时间|shí·jiān}{不|bù}{早|zǎo}{了|le}，{我们|wǒ·men}{该|gāi}{去|qù}{开|kāi}{会|huì}{了|le}。', hu: 'Haha, jó. Már nincs korán, ideje mennünk az értekezletre.' }
    ],
    notes: [
      'A {市场部|shìchǎngbù} „marketingosztály": a {部|bù} „osztály" ({部门|bùmén}) rövidítése.',
      'A {简直|jiǎnzhí} „egyenesen, szinte" nyomatékosít: {简直不敢相信|jiǎnzhí bù gǎn xiāngxìn} „alig merem elhinni".',
      'Az {带团队|dài tuánduì} „csapatot vezet": a {带|dài} itt „vezet, irányít".'
    ]
  },
  points: [
    {
      title: '{将|jiāng} · {将来|jiānglái}', sub: 'fog (hivatalos jövő) · a jövőben',
      pattern: 'A + {将|jiāng} + ige · {将来|jiāng·lái} + …',
      body: 'A {将|jiāng} az ige előtt a <b>jövőt</b> jelöli, írott, hivatalos stílusban (hírekben, közleményekben): {你将负责整个市场部|nǐ jiāng fùzé zhěnggè shìchǎngbù} „te fogod vezetni az egész marketingosztályt". A {将来|jiānglái} főnév, „a jövő, a jövőben": {将来我想…|jiānglái wǒ xiǎng …} „a jövőben szeretnék …". Hétköznapi beszédben inkább {以后|yǐhòu}, {要|yào}, {会|huì} áll.',
      tables: [
        { caption: 'A jövő kifejezése',
          head: ['', 'Szófaj, stílus', 'Példa'],
          rows: [
            ['{将|jiāng}', 'határozószó, írott', '{新|xīn}{地铁|dì·tiě}{将|jiāng}{在|zài}{明年|míng·nián}{开通|kāi tōng}。'],
            ['{将来|jiāng·lái}', 'főnév: a (távolabbi) jövő', '{将来|jiāng·lái}{我|wǒ}{想|xiǎng}{当|dāng}{老师|lǎo·shī}。'],
            ['{以后|yǐ·hòu}', 'beszélt: később, ezután', '{以后|yǐ·hòu}{再|zài}{说|shuō}{吧|ba}。']
          ] }
      ],
      examples: [
        { zh: '{从|cóng}{下|xià}{个|ge}{月|yuè}{起|qǐ}，{你|nǐ}{将|jiāng}{负责|fù zé}{整个|zhěng·gè}{市场|shì·chǎng}{部|bù}。', hu: 'Jövő hónaptól te fogod vezetni az egész marketingosztályt.' },
        { zh: '{将来|jiāng·lái}{我|wǒ}{也|yě}{想|xiǎng}{带|dài}{好|hǎo}{一|yí}{个|ge}{团队|tuán duì}。', hu: 'A jövőben én is jól szeretnék vezetni egy csapatot.' }
      ]
    },
    {
      title: '{该|gāi} + ige + {了|le}', sub: 'ideje, hogy …; … következik',
      pattern: '(A) + {该|gāi} + ige + {了|le} · {该|gāi} + személy + {了|le}',
      body: 'A {该|gāi} … {了|le} azt mondja: <b>eljött az ideje</b> valaminek: {我们该去开会了|wǒmen gāi qù kāi huì le} „ideje mennünk az értekezletre", {我该走了|wǒ gāi zǒu le} „mennem kell (ideje indulnom)". Személlyel: {该你了|gāi nǐ le} „te következel". A {该|gāi} önmagában „kell, illik" is ({你该休息|nǐ gāi xiūxi} „pihenned kellene").',
      examples: [
        { zh: '{时间|shí·jiān}{不|bù}{早|zǎo}{了|le}，{我们|wǒ·men}{该|gāi}{去|qù}{开|kāi}{会|huì}{了|le}。', hu: 'Már nincs korán, ideje mennünk az értekezletre.' },
        { zh: '{我|wǒ}{唱|chàng}{完|wán}{了|le}，{该|gāi}{你|nǐ}{了|le}！', hu: 'Én befejeztem az éneklést, te jössz!' }
      ]
    },
    {
      title: '{敢|gǎn}', sub: 'mer',
      pattern: 'A + ({不|bù}) + {敢|gǎn} + ige · {敢|gǎn}{不|bu}{敢|gǎn}…？',
      body: 'A {敢|gǎn} „mer" segédige: {我不敢一个人走夜路|wǒ bù gǎn yí ge rén zǒu yèlù} „nem merek egyedül sétálni éjjel". Gyakori fordulatok: {不敢相信|bù gǎn xiāngxìn} „alig hiszem el", {不敢当|bù gǎn dāng} „ugyan, nem érdemlem meg" (dicséretre). Kérdésben: {你敢不敢|nǐ gǎn bu gǎn} … „mered-e …?".',
      examples: [
        { zh: '{我|wǒ}{简直|jiǎn·zhí}{不|bù}{敢|gǎn}{相信|xiāng·xìn}！', hu: 'Alig merem elhinni!' },
        { zh: '{我|wǒ}{没|méi}{当|dāng}{过|guo}{领导|lǐng·dǎo}，{有点儿|yǒu diǎnr}{不|bù}{敢|gǎn}{接受|jiē·shòu}。', hu: 'Még sosem voltam vezető, kicsit félek elvállalni.' }
      ]
    },
    {
      title: '{最好|zuìhǎo}', sub: 'a legjobb, ha …; jobb lenne, ha …',
      pattern: 'A + {最好|zuì hǎo} + ige · A + {最好|zuì hǎo} + {别|bié} + ige',
      body: 'Az ige előtt a {最好|zuìhǎo} udvarias <b>tanács</b>: „a legjobb, ha …, jobb lenne, ha …". {你最好先跟每个同事聊一聊|nǐ zuìhǎo xiān gēn měi ge tóngshì liáo yi liáo} „a legjobb, ha előbb minden kollégával elbeszélgetsz". Tagadva {最好别|zuìhǎo bié}: {明天要下雨，你最好别骑车|míngtiān yào xià yǔ, nǐ zuìhǎo bié qí chē} „holnap esni fog, jobb, ha nem biciklizel".',
      examples: [
        { zh: '{你|nǐ}{最好|zuì hǎo}{先|xiān}{跟|gēn}{每|měi}{个|ge}{同事|tóng·shì}{聊|liáo}{一|yi}{聊|liáo}。', hu: 'A legjobb, ha előbb minden kollégával elbeszélgetsz.' },
        { zh: '{明天|míng·tiān}{要|yào}{下|xià}{雨|yǔ}，{你|nǐ}{最好|zuì hǎo}{带|dài}{伞|sǎn}。', hu: 'Holnap esni fog, jobb, ha viszel esernyőt.' }
      ]
    },
    {
      title: '{跟|gēn} … {比起来|bǐ qǐlai}', sub: '… -hoz képest',
      pattern: '{跟|gēn} / {和|hé} + B + {比|bǐ}{起来|qǐ·lai}，A + …',
      body: 'Az összehasonlítás alapját adja meg, a mondat elején: {跟去年比起来，你的进步非常大|gēn qùnián bǐ qǐlai, nǐ de jìnbù fēicháng dà} „tavalyhoz képest rengeteget fejlődtél". A {跟|gēn} helyett {和|hé} is állhat. A második rész szabadon mondja el, miben más A: {跟北京比起来，上海的冬天不太冷|gēn Běijīng bǐ qǐlai, Shànghǎi de dōngtiān bú tài lěng}.',
      examples: [
        { zh: '{跟|gēn}{去年|qù·nián}{比|bǐ}{起来|qǐ·lai}，{你|nǐ}{的|de}{进步|jìn·bù}{非常|fēi·cháng}{大|dà}。', hu: 'Tavalyhoz képest rengeteget fejlődtél.' },
        { zh: '{跟|gēn}{北京|Běi·jīng}{比|bǐ}{起来|qǐ·lai}，{上海|Shàng·hǎi}{的|de}{冬天|dōng·tiān}{不|bú}{太|tài}{冷|lěng}。', hu: 'Pekinghez képest Sanghajban nem túl hideg a tél.' }
      ]
    }
  ],
  phrases: [
    { zh: '{恭喜|gōng·xǐ}{你|nǐ}{升职|shēng zhí}！', hu: 'Gratulálok az előléptetéshez!' },
    { zh: '{不|bù}{敢|gǎn}{当|dāng}。', hu: 'Ugyan, nem érdemlem meg.' },
    { zh: '{我|wǒ}{会|huì}{尽力|jìn lì}{的|de}。', hu: 'Mindent megteszek.' },
    { zh: '{该|gāi}{你|nǐ}{了|le}！', hu: 'Te jössz!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{将|jiāng}', pinyin: 'jiāng', hu: 'fog (hivatalos jövő)' },
        { zh: '{将来|jiāng·lái}', pinyin: 'jiānglái', hu: 'jövő; a jövőben' },
        { zh: '{该|gāi}', pinyin: 'gāi', hu: 'kell; ideje, hogy' },
        { zh: '{敢|gǎn}', pinyin: 'gǎn', hu: 'mer' },
        { zh: '{最好|zuì hǎo}', pinyin: 'zuìhǎo', hu: 'a legjobb (ha)' },
        { zh: '{进步|jìn·bù}', pinyin: 'jìnbù', hu: 'fejlődés; fejlődik' },
        { zh: '{信任|xìn·rèn}', pinyin: 'xìnrèn', hu: 'bizalom; megbízik' },
        { zh: '{领导|lǐng·dǎo}', pinyin: 'lǐngdǎo', hu: 'vezető, főnök' },
        { zh: '{团队|tuán duì}', pinyin: 'tuánduì', hu: 'csapat (munkahelyi)' },
        { zh: '{市场|shì·chǎng}', pinyin: 'shìchǎng', hu: 'piac' },
        { zh: '{升职|shēng zhí}', pinyin: 'shēng zhí', hu: 'előléptetik' },
        { zh: '{简直|jiǎn·zhí}', pinyin: 'jiǎnzhí', hu: 'egyenesen, szinte' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{部门|bù mén}', pinyin: 'bùmén', hu: 'osztály, részleg' },
        { zh: '{想法|xiǎng·fǎ}', pinyin: 'xiǎngfǎ', hu: 'gondolat, elképzelés' },
        { zh: '{年终奖|nián zhōng jiǎng}', pinyin: 'niánzhōngjiǎng', hu: 'év végi jutalom' },
        { zh: '{跳槽|tiào cáo}', pinyin: 'tiào cáo', hu: 'munkahelyet vált' }
      ] }
  ],
  culture: [
    { title: 'Vezetéknév és rang', text: 'A kínai munkahelyen a vezetőt a családnevével és a rangjával szólítják: {陈经理|Chén jīnglǐ} „Chen igazgató", {王总|Wáng zǒng} „Wang vezérigazgató" (a {总经理|zǒngjīnglǐ} rövidítése). A keresztnév használata a feljebbvalóval szemben ritka, még ha a viszony barátságos is.' },
    { title: 'Év végi jutalom', text: 'Sok cégnél az év végi jutalom ({年终奖|niánzhōngjiǎng}) a jövedelem fontos része, amelyet a holdújév előtt fizetnek ki. Ezért a munkahelyváltás ({跳槽|tiào cáo}) tipikus időszaka a tavaszi ünnep utáni néhány hét.' }
  ],
  reading: {
    title: '{安娜|Ān·nà}{升职|shēng zhí}{了|le}', titleHu: 'Anna előléptetése',
    text: [
      { zh: '{来|lái}{上海|Shàng·hǎi}{工作|gōng·zuò}{一|yì}{年|nián}{以后|yǐ·hòu}，{安娜|Ān·nà}{升职|shēng zhí}{了|le}。', hu: 'Egy évvel azután, hogy Sanghajba jött dolgozni, Annát előléptették.' },
      { zh: '{从|cóng}{下|xià}{个|ge}{月|yuè}{起|qǐ}，{她|tā}{将|jiāng}{负责|fù zé}{一|yí}{个|ge}{十|shí}{人|rén}{的|de}{团队|tuán duì}。', hu: 'Jövő hónaptól egy tízfős csapatot fog vezetni.' },
      { zh: '{跟|gēn}{刚|gāng}{来|lái}{的|de}{时候|shí·hou}{比|bǐ}{起来|qǐ·lai}，{她|tā}{的|de}{汉语|Hàn·yǔ}{和|hé}{工作|gōng·zuò}{能力|néng·lì}{都|dōu}{进步|jìn·bù}{了|le}{很|hěn}{多|duō}。', hu: 'Ahhoz képest, amikor ideérkezett, a kínaija és a munkája is sokat fejlődött.', par: true },
      { zh: '{开始|kāi·shǐ}{她|tā}{有点儿|yǒu diǎnr}{不|bù}{敢|gǎn}{当|dāng}{领导|lǐng·dǎo}，{陈|Chén}{经理|jīng·lǐ}{说|shuō}{她|tā}{最好|zuì hǎo}{先|xiān}{了解|liǎo·jiě}{每|měi}{个|ge}{同事|tóng·shì}。', hu: 'Eleinte kicsit nem merte vállalni a vezetést; Chen igazgató azt tanácsolta, hogy előbb ismerje meg a kollégáit.' },
      { zh: '{安娜|Ān·nà}{想|xiǎng}：“{以前|yǐ·qián}{别人|bié·rén}{帮|bāng}{我|wǒ}，{现在|xiàn·zài}{该|gāi}{我|wǒ}{帮|bāng}{别人|bié·rén}{了|le}。”', hu: 'Anna arra gondolt: „Eddig mások segítettek nekem, most rajtam a sor, hogy segítsek másoknak."', par: true }
    ],
    words: [ { zh: '{能力|néng·lì}', hu: 'képesség' } ],
    questions: [
      { q: 'Mennyi idő után léptették elő Annát?', a: 'egy év után', wrong: ['egy hónap után', 'öt év után', 'fél év után'], why: '{来上海工作一年以后|lái Shànghǎi gōngzuò yì nián yǐhòu}.' },
      { q: 'Hány fős csapatot fog vezetni?', a: 'tízfőset', wrong: ['háromfőset', 'húszfőset', 'ötvenfőset'], why: '{一个十人的团队|yí ge shí rén de tuánduì}.' },
      { q: 'Miben fejlődött Anna?', a: 'a kínaiban és a munkában is', wrong: ['csak a kínaiban', 'csak a sportban', 'a főzésben'], why: '{她的汉语和工作能力都进步了很多|tā de Hànyǔ hé gōngzuò nénglì dōu jìnbù le hěn duō}.' },
      { q: 'Mit tanácsolt Chen igazgató?', a: 'ismerje meg előbb a kollégákat', wrong: ['járjon vezetői tanfolyamra', 'vegyen fel új embereket', 'dolgozzon többet otthonról'], why: '{最好先了解每个同事|zuìhǎo xiān liǎojiě měi ge tóngshì}.' }
    ]
  },
  quiz: [
    { q: '„Jövő hónaptól te fogod vezetni az osztályt." (hivatalos)', a: '{从|cóng}{下|xià}{个|ge}{月|yuè}{起|qǐ}，{你|nǐ}{将|jiāng}{负责|fù zé}{这个|zhè·ge}{部门|bù mén}。', wrong: ['{从|cóng}{下|xià}{个|ge}{月|yuè}{起|qǐ}，{你|nǐ}{负责|fù zé}{将|jiāng}{这个|zhè·ge}{部门|bù mén}。', '{将|jiāng}{从|cóng}{下|xià}{个|ge}{月|yuè}{你|nǐ}{起|qǐ}{负责|fù zé}{这个|zhè·ge}{部门|bù mén}。', '{从|cóng}{下|xià}{个|ge}{月|yuè}{起|qǐ}，{你|nǐ}{这个|zhè·ge}{部门|bù mén}{负责|fù zé}{将|jiāng}。'], why: 'A + {将|jiāng} + ige.', point: 1 },
    { q: 'Milyen szófajú a {将来|jiānglái}?', a: 'főnév („a jövő")', wrong: ['ige', 'kötőszó', 'mérőszó'], why: '{将来我想当老师|jiānglái wǒ xiǎng dāng lǎoshī}.', point: 1 },
    { q: '„Ideje mennünk az értekezletre."', a: '{我们|wǒ·men}{该|gāi}{去|qù}{开|kāi}{会|huì}{了|le}。', wrong: ['{我们|wǒ·men}{去|qù}{开|kāi}{会|huì}{该|gāi}{了|le}。', '{该|gāi}{我们|wǒ·men}{开|kāi}{会|huì}{去|qù}{吗|ma}。', '{我们|wǒ·men}{该|gāi}{了|le}{去|qù}{开|kāi}{会|huì}。'], why: '{该|gāi} + ige + {了|le}.', point: 2 },
    { q: 'Mit jelent: {该你了|gāi nǐ le}！', a: 'Te jössz!', wrong: ['Ez a tiéd!', 'Ez a te hibád!', 'Neked kellene!'], why: '{该|gāi} + személy + {了|le} „… következik".', point: 2 },
    { q: '„Nem merek egyedül sétálni éjjel."', a: '{我|wǒ}{不|bù}{敢|gǎn}{一|yí}{个|ge}{人|rén}{走|zǒu}{夜|yè}{路|lù}。', wrong: ['{我|wǒ}{敢|gǎn}{不|bù}{一|yí}{个|ge}{人|rén}{走|zǒu}{夜|yè}{路|lù}。', '{我|wǒ}{一|yí}{个|ge}{人|rén}{走|zǒu}{夜|yè}{路|lù}{不|bù}{敢|gǎn}。', '{不|bù}{敢|gǎn}{我|wǒ}{走|zǒu}{一|yí}{个|ge}{人|rén}{夜|yè}{路|lù}。'], why: 'A + {不敢|bù gǎn} + ige.', point: 3 },
    { q: 'Mit felelünk szerényen egy dicséretre?', a: '{不敢当|bù gǎn dāng}', wrong: ['{不敢信|bù gǎn xìn}', '{该你了|gāi nǐ le}', '{最好了|zuìhǎo le}'], why: '„Ugyan, nem érdemlem meg".', point: 3 },
    { q: '„A legjobb, ha előbb beszélsz a kollégákkal."', a: '{你|nǐ}{最好|zuì hǎo}{先|xiān}{跟|gēn}{同事|tóng·shì}{聊|liáo}{一|yi}{聊|liáo}。', wrong: ['{你|nǐ}{先|xiān}{跟|gēn}{同事|tóng·shì}{聊|liáo}{一|yi}{聊|liáo}{最好|zuì hǎo}{的|de}。', '{最好|zuì hǎo}{的|de}{你|nǐ}{先|xiān}{同事|tóng·shì}{聊|liáo}{一|yi}{聊|liáo}。', '{你|nǐ}{跟|gēn}{最好|zuì hǎo}{同事|tóng·shì}{先|xiān}{聊|liáo}{一|yi}{聊|liáo}。'], why: 'A + {最好|zuìhǎo} + ige.', point: 4 },
    { q: 'Mit jelent: {你最好别骑车|nǐ zuìhǎo bié qí chē}。', a: 'Jobb, ha nem biciklizel.', wrong: ['Te biciklizel a legjobban.', 'A legjobb bicikli a tiéd.', 'Biciklizz minél többet.'], why: '{最好别|zuìhǎo bié} „jobb, ha nem".', point: 4 },
    { q: '„Tavalyhoz képest rengeteget fejlődtél."', a: '{跟|gēn}{去年|qù·nián}{比|bǐ}{起来|qǐ·lai}，{你|nǐ}{的|de}{进步|jìn·bù}{很|hěn}{大|dà}。', wrong: ['{跟|gēn}{去年|qù·nián}{起来|qǐ·lai}{比|bǐ}，{你|nǐ}{的|de}{进步|jìn·bù}{很|hěn}{大|dà}。', '{你|nǐ}{的|de}{进步|jìn·bù}{跟|gēn}{很|hěn}{大|dà}{去年|qù·nián}{比|bǐ}{起来|qǐ·lai}。', '{比|bǐ}{起来|qǐ·lai}{去年|qù·nián}{跟|gēn}，{你|nǐ}{很|hěn}{大|dà}{进步|jìn·bù}。'], why: '{跟|gēn} B {比起来|bǐ qǐlai}, A ….', point: 5 },
    { q: 'Mit jelent: {跟北京比起来，上海的冬天不太冷|gēn Běijīng bǐ qǐlai, Shànghǎi de dōngtiān bú tài lěng}。', a: 'Pekinghez képest Sanghajban nem túl hideg a tél.', wrong: ['Pekingben és Sanghajban egyformán hideg a tél.', 'Sanghajban hidegebb a tél, mint Pekingben.', 'Pekingben egyáltalán nincs tél.'], why: '{跟…比起来|gēn … bǐ qǐlai} „…-hoz képest".', point: 5 },
    { q: 'Mit jelent a {进步|jìnbù}?', a: 'fejlődés', wrong: ['siker', 'jutalom', 'tapasztalat'], why: '{你的进步非常大|nǐ de jìnbù fēicháng dà}.' },
    { q: 'Mit jelent a {领导|lǐngdǎo}?', a: 'vezető, főnök', wrong: ['kolléga', 'ügyfél', 'gyakornok'], why: '{我没当过领导|wǒ méi dāng guo lǐngdǎo}.' },
    { q: 'Mit jelent: {恭喜你升职|gōngxǐ nǐ shēng zhí}！', a: 'Gratulálok az előléptetéshez!', wrong: ['Gratulálok az új lakáshoz!', 'Sok sikert az interjúhoz!', 'Jó utat a kiküldetéshez!'], why: '{升职|shēng zhí} „előléptetik".' },
    { q: 'Mit jelent a {信任|xìnrèn}?', a: 'bizalom', wrong: ['segítség', 'tisztelet', 'figyelem'], why: '{谢谢您的信任|xièxie nín de xìnrèn}.' },
    { q: 'Mit jelent a {团队|tuánduì}?', a: 'csapat', wrong: ['cég', 'osztályvezető', 'értekezlet'], why: '{带好一个团队|dài hǎo yí ge tuánduì}.' },
    { q: 'Mit jelent a {跳槽|tiào cáo}?', a: 'munkahelyet vált', wrong: ['fizetésemelést kér', 'felmond és pihen', 'túlórázik'], why: 'Szó szerint „átugrik egy másik etetővályúhoz".' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 4 · 19. LECKE — 比如 · 例如 · 拿…来说, 再说, 与, 之间, 真正
   ════════════════════════════════════════════════════ */
{
  id: 'l69', no: 69, badge: '19', kicker: 'HSK 4 · 19. lecke', label: 'HSK 4 · 19. lecke',
  title: 'Vita egy cikkről — vegyük például engem',
  lead: 'Értekezleten vitatkozol: példát hozol (比如 · 例如 · 拿…来说), újabb érvet teszel hozzá (再说), írott stílusban kapcsolsz össze (与), viszonyokról beszélsz (之间), és rámutatsz, mi az igazi kérdés (真正).',
  cando: [
    'Példával támasztod alá a véleményed: 比如 · 例如 · 拿…来说.',
    'Újabb érvet teszel hozzá: …，再说….',
    'Írott stílusban kapcsolsz össze (与), és viszonyról beszélsz (A 和 B 之间).',
    'Kiemeled a lényeget: 真正的问题是….'
  ],
  intro: [
    'Anna most már csapatot vezet. Az első csapatmegbeszélésén egy újságcikket vitatnak meg arról, jó-e otthonról dolgozni. Zhou Jie lelkes, az új kolléga, Xiao Li kételkedik.',
    'Ebben a leckében a vita és az érvelés nyelvét tanulod: hogyan hozol példát, hogyan teszel hozzá újabb érvet, és hogyan foglalod össze a lényeget.'
  ],
  dialogue: {
    title: 'Csapatmegbeszélés',
    scene: 'Hétfő reggel a tárgyalóban. Anna, Zhou Jie és Xiao Li.',
    lines: [
      { who: 'Anna', zh: '{今天|jīn·tiān}{我们|wǒ·men}{讨论|tǎo·lùn}{一|yì}{篇|piān}{文章|wén·zhāng}：《{在|zài}{家|jiā}{办公|bàn gōng}{好|hǎo}{不|bu}{好|hǎo}》。{大家|dà·jiā}{怎么|zěn·me}{看|kàn}？', hu: 'Ma egy cikket beszélünk meg: „Jó-e otthonról dolgozni?" Mit gondoltok?' },
      { who: 'Zhou Jie', zh: '{我|wǒ}{觉得|jué·de}{好处|hǎo·chù}{很|hěn}{多|duō}。{比如|bǐ·rú}，{不|bú}{用|yòng}{挤|jǐ}{地铁|dì·tiě}，{时间|shí·jiān}{也|yě}{更|gèng}{自由|zì·yóu}。{再说|zài shuō}，{家|jiā}{里|li}{也|yě}{比较|bǐ·jiào}{安静|ān·jìng}。', hu: 'Szerintem sok előnye van. Például nem kell a metrón tolongani, és szabadabban osztod be az időt. Ráadásul otthon csendesebb is.' },
      { who: 'Xiao Li', zh: '{可是|kě·shì}{同事|tóng·shì}{之间|zhī jiān}{的|de}{交流|jiāo·liú}{会|huì}{变|biàn}{少|shǎo}。{拿|ná}{我|wǒ}{来|lái}{说|shuō}，{我|wǒ}{是|shì}{新|xīn}{来|lái}{的|de}，{在|zài}{家|jiā}{遇到|yù·dào}{问题|wèn·tí}{不|bù}{知道|zhī·dào}{问|wèn}{谁|shéi}。', hu: 'De a kollégák közti kommunikáció kevesebb lesz. Vegyük például engem: új vagyok, és ha otthon elakadok, nem tudom, kit kérdezzek.' },
      { who: 'Anna', zh: '{你|nǐ}{说|shuō}{得|de}{有|yǒu}{道理|dào·lǐ}。{文章|wén·zhāng}{里|li}{也|yě}{说|shuō}，{在|zài}{家|jiā}{办公|bàn gōng}{与|yǔ}{工作|gōng·zuò}{效率|xiào·lǜ}{有|yǒu}{很|hěn}{大|dà}{的|de}{关系|guān·xi}。', hu: 'Ebben van igazság. A cikk is azt írja, hogy az otthoni munka nagyban összefügg a hatékonysággal.' },
      { who: 'Zhou Jie', zh: '{那|nà}{真正|zhēn zhèng}{的|de}{问题|wèn·tí}{是|shì}{什么|shén·me}{呢|ne}？', hu: 'Akkor mi az igazi kérdés?' },
      { who: 'Anna', zh: '{我|wǒ}{看|kàn}，{真正|zhēn zhèng}{的|de}{问题|wèn·tí}{不|bú}{是|shì}{在|zài}{哪儿|nǎr}{工作|gōng·zuò}，{而|ér}{是|shì}{怎么|zěn·me}{在|zài}{工作|gōng·zuò}{与|yǔ}{生活|shēng·huó}{之间|zhī jiān}{找|zhǎo}{到|dào}{平衡|píng·héng}。', hu: 'Szerintem az igazi kérdés nem az, hol dolgozunk, hanem hogy hogyan találunk egyensúlyt a munka és a magánélet között.' },
      { who: 'Xiao Li', zh: '{我|wǒ}{同意|tóng yì}。{比如|bǐ·rú}{每|měi}{周|zhōu}{在|zài}{家|jiā}{两|liǎng}{天|tiān}，{来|lái}{公司|gōng·sī}{三|sān}{天|tiān}，{怎么样|zěn·me·yàng}？', hu: 'Egyetértek. Mondjuk heti két nap otthon, három nap az irodában — mit szóltok?' }
    ],
    notes: [
      'A 《 》 a kínai idézőjel könyv- és cikkcímekhez: 《{在家办公好不好|zài jiā bàngōng hǎo bu hǎo}》.',
      'A {挤|jǐ} „tolong, zsúfolt": {挤地铁|jǐ dìtiě} „a zsúfolt metrón utazik".',
      'A {有道理|yǒu dàolǐ} „van benne igazság, észszerű": {你说得有道理|nǐ shuō de yǒu dàolǐ} „igazad van".'
    ]
  },
  points: [
    {
      title: '{比如|bǐrú} · {例如|lìrú} · {拿|ná} … {来说|lái shuō}', sub: 'például · vegyük például …',
      pattern: '…，{比如|bǐ·rú} / {例如|lì·rú} + példa · {拿|ná} + példa + {来|lái}{说|shuō}，…',
      body: 'Példát hozol: a {比如|bǐrú} „például" beszélt és írott nyelvben is gyakori: {好处很多，比如不用挤地铁|hǎochù hěn duō, bǐrú bú yòng jǐ dìtiě}. Az {例如|lìrú} ugyanezt jelenti, de írottabb. A {拿|ná} … {来说|lái shuō} „vegyük például …-t" egy konkrét esetet állít a középpontba: {拿我来说，我是新来的|ná wǒ lái shuō, wǒ shì xīn lái de}.',
      tables: [
        { caption: 'Példát hozni',
          head: ['', 'Stílus', 'Példa'],
          rows: [
            ['{比如|bǐ·rú}', 'beszélt és írott', '{比如|bǐ·rú}{不|bú}{用|yòng}{挤|jǐ}{地铁|dì·tiě}'],
            ['{例如|lì·rú}', 'írott', '{例如|lì·rú}{北京|Běi·jīng}、{上海|Shàng·hǎi}'],
            ['{拿|ná} … {来|lái}{说|shuō}', 'egy eset kiemelése', '{拿|ná}{我|wǒ}{来|lái}{说|shuō}']
          ] }
      ],
      examples: [
        { zh: '{好处|hǎo·chù}{很|hěn}{多|duō}，{比如|bǐ·rú}{不|bú}{用|yòng}{挤|jǐ}{地铁|dì·tiě}。', hu: 'Sok előnye van, például nem kell a metrón tolongani.' },
        { zh: '{拿|ná}{我|wǒ}{来|lái}{说|shuō}，{我|wǒ}{是|shì}{新|xīn}{来|lái}{的|de}，{遇到|yù·dào}{问题|wèn·tí}{不|bù}{知道|zhī·dào}{问|wèn}{谁|shéi}。', hu: 'Vegyük például engem: új vagyok, és ha elakadok, nem tudom, kit kérdezzek.' }
      ]
    },
    {
      title: '{再说|zàishuō}', sub: 'ráadásul, különben is',
      pattern: 'érv 1，{再说|zài shuō}，+ érv 2',
      body: 'A {再说|zàishuō} egy <b>újabb érvet</b> tesz hozzá az előzőhöz, beszélt nyelvben: {不用挤地铁，再说家里也比较安静|bú yòng jǐ dìtiě, zàishuō jiā li yě bǐjiào ānjìng} „nem kell tolongani, ráadásul otthon csendesebb is". A második érv mellett gyakran {也|yě} vagy {还|hái} áll. Igeként „majd később megbeszéljük": {这件事以后再说吧|zhè jiàn shì yǐhòu zàishuō ba} „ezt majd később".',
      examples: [
        { zh: '{今天|jīn·tiān}{太|tài}{晚|wǎn}{了|le}，{再说|zài shuō}{外面|wài·miàn}{还|hái}{在|zài}{下|xià}{雨|yǔ}，{明天|míng·tiān}{再|zài}{去|qù}{吧|ba}。', hu: 'Ma már túl késő van, ráadásul még esik is, menjünk inkább holnap.' },
        { zh: '{不|bú}{用|yòng}{挤|jǐ}{地铁|dì·tiě}，{再说|zài shuō}{家|jiā}{里|li}{也|yě}{比较|bǐ·jiào}{安静|ān·jìng}。', hu: 'Nem kell a metrón tolongani, ráadásul otthon csendesebb is.' }
      ]
    },
    {
      title: '{与|yǔ}', sub: 'és; -val, -vel (írott)',
      pattern: 'A + {与|yǔ} + B · {与|yǔ} + B + {有关系|yǒu guānxi} / {相比|xiāngbǐ}',
      body: 'A {与|yǔ} a {和|hé} és a {跟|gēn} írott, hivatalos párja: címekben, cikkekben, közleményekben gyakori. {工作与生活|gōngzuò yǔ shēnghuó} „munka és magánélet", {在家办公与工作效率有很大的关系|zài jiā bàngōng yǔ gōngzuò xiàolǜ yǒu hěn dà de guānxi} „az otthoni munka nagyban összefügg a hatékonysággal". Állandó kapcsolatok: {与…有关|yǔ … yǒuguān} „…-val kapcsolatos", {与…相比|yǔ … xiāngbǐ} „…-hoz képest".',
      examples: [
        { zh: '{在|zài}{家|jiā}{办公|bàn gōng}{与|yǔ}{工作|gōng·zuò}{效率|xiào·lǜ}{有|yǒu}{很|hěn}{大|dà}{的|de}{关系|guān·xi}。', hu: 'Az otthoni munka nagyban összefügg a hatékonysággal.' },
        { zh: '{这|zhè}{篇|piān}{文章|wén·zhāng}{的|de}{题目|tí·mù}{是|shì}《{工作|gōng·zuò}{与|yǔ}{生活|shēng·huó}》。', hu: 'A cikk címe: „Munka és magánélet".' }
      ]
    },
    {
      title: '{之间|zhījiān}', sub: 'között',
      pattern: 'A + {和|hé} / {与|yǔ} + B + {之间|zhī jiān} · személyek + {之间|zhī jiān}',
      body: 'Az {之间|zhījiān} „között" két vagy több dolog, ember, időpont <b>közti</b> viszonyt jelöl: {同事之间的交流|tóngshì zhījiān de jiāoliú} „a kollégák közti kommunikáció", {工作与生活之间|gōngzuò yǔ shēnghuó zhījiān} „a munka és a magánélet között", {三点到四点之间|sān diǎn dào sì diǎn zhījiān} „három és négy óra között". A {中间|zhōngjiān} „közép" inkább térbeli helyet jelöl.',
      examples: [
        { zh: '{同事|tóng·shì}{之间|zhī jiān}{的|de}{交流|jiāo·liú}{会|huì}{变|biàn}{少|shǎo}。', hu: 'A kollégák közti kommunikáció kevesebb lesz.' },
        { zh: '{我们|wǒ·men}{要|yào}{在|zài}{工作|gōng·zuò}{与|yǔ}{生活|shēng·huó}{之间|zhī jiān}{找|zhǎo}{到|dào}{平衡|píng·héng}。', hu: 'Egyensúlyt kell találnunk a munka és a magánélet között.' }
      ]
    },
    {
      title: '{真正|zhēnzhèng}', sub: 'igazi, valódi; igazán',
      pattern: '{真正|zhēn zhèng} + ({的|de}) + főnév · {真正|zhēn zhèng} + ige',
      body: 'A {真正|zhēnzhèng} főnév előtt „igazi, valódi": {真正的问题|zhēnzhèng de wèntí} „az igazi kérdés", {真正的朋友|zhēnzhèng de péngyou} „igaz barát"; ige előtt „igazán, valójában": {你真正了解他吗|nǐ zhēnzhèng liǎojiě tā ma} „tényleg ismered őt?". Melléknév fokozására nem használjuk — arra a {真|zhēn} „nagyon" való.',
      tables: [
        { caption: '{真|zhēn} vagy {真正|zhēn zhèng}?',
          head: ['', 'Mi előtt áll?', 'Példa'],
          rows: [
            ['{真|zhēn}', 'melléknév (fokozás)', '{今天|jīn·tiān}{真|zhēn}{冷|lěng}'],
            ['{真正|zhēn zhèng}', 'főnév; ige', '{真正|zhēn zhèng}{的|de}{问题|wèn·tí} · {真正|zhēn zhèng}{了解|liǎo·jiě}']
          ] }
      ],
      examples: [
        { zh: '{真正|zhēn zhèng}{的|de}{问题|wèn·tí}{不|bú}{是|shì}{在|zài}{哪儿|nǎr}{工作|gōng·zuò}。', hu: 'Az igazi kérdés nem az, hol dolgozunk.' },
        { zh: '{这|zhè}{次|cì}{讨论|tǎo·lùn}{让|ràng}{我|wǒ}{真正|zhēn zhèng}{了解|liǎo·jiě}{了|le}{大家|dà·jiā}{的|de}{想法|xiǎng·fǎ}。', hu: 'Ebből a megbeszélésből igazán megértettem, mit gondol mindenki.' }
      ],
      mistakes: [
        { bad: '{今天|jīn·tiān}{真正|zhēn zhèng}{冷|lěng}。', good: '{今天|jīn·tiān}{真|zhēn}{冷|lěng}。', why: 'Melléknév fokozására a {真|zhēn} való, nem a {真正|zhēnzhèng}.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{说|shuō}{得|de}{有|yǒu}{道理|dào·lǐ}。', hu: 'Ebben van igazság.' },
    { zh: '{我|wǒ}{不|bú}{太|tài}{同意|tóng yì}。', hu: 'Nem egészen értek egyet.' },
    { zh: '{你|nǐ}{的|de}{看法|kàn·fǎ}{呢|ne}？', hu: 'És te mit gondolsz?' },
    { zh: '{这|zhè}{件|jiàn}{事|shì}{以后|yǐ·hòu}{再|zài}{说|shuō}{吧|ba}。', hu: 'Ezt majd később megbeszéljük.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{比如|bǐ·rú}', pinyin: 'bǐrú', hu: 'például' },
        { zh: '{例如|lì·rú}', pinyin: 'lìrú', hu: 'például (írott)' },
        { zh: '{再说|zài shuō}', pinyin: 'zàishuō', hu: 'ráadásul; majd később' },
        { zh: '{与|yǔ}', pinyin: 'yǔ', hu: 'és; -val, -vel (írott)' },
        { zh: '{之间|zhī jiān}', pinyin: 'zhījiān', hu: 'között' },
        { zh: '{真正|zhēn zhèng}', pinyin: 'zhēnzhèng', hu: 'igazi; igazán' },
        { zh: '{交流|jiāo·liú}', pinyin: 'jiāoliú', hu: 'kommunikáció; eszmét cserél' },
        { zh: '{道理|dào·lǐ}', pinyin: 'dàolǐ', hu: 'ésszerűség, igazság' },
        { zh: '{同意|tóng yì}', pinyin: 'tóngyì', hu: 'egyetért' },
        { zh: '{自由|zì·yóu}', pinyin: 'zìyóu', hu: 'szabad; szabadság' },
        { zh: '{观点|guān·diǎn}', pinyin: 'guāndiǎn', hu: 'nézőpont, álláspont' },
        { zh: '{平衡|píng·héng}', pinyin: 'pínghéng', hu: 'egyensúly' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{办公|bàn gōng}', pinyin: 'bàngōng', hu: 'irodai munkát végez' },
        { zh: '{挤|jǐ}', pinyin: 'jǐ', hu: 'tolong; zsúfolt' },
        { zh: '{看法|kàn·fǎ}', pinyin: 'kànfǎ', hu: 'vélemény' },
        { zh: '{篇|piān}', pinyin: 'piān', hu: '(mérőszó cikkre, írásra)' }
      ] }
  ],
  culture: [
    { title: 'Közös nevező', text: 'A kínai munkahelyi megbeszélések inkább az egyetértés keresésére épülnek, mint a nyílt vitára. Gyakori elv a {求同存异|qiú tóng cún yì} „keresd a közöset, a különbségeket hagyd meg": a felek először azt rögzítik, miben értenek egyet, és a vitás kérdéseket gyakran négyszemközt beszélik meg.' },
    { title: 'Otthonról vagy az irodából?', text: 'Kínában 2020 után sok cég kipróbálta az otthoni munkát, de a legtöbb helyen hamar visszatértek az irodába, mert a munkahelyi kapcsolatok és a személyes jelenlét fontos. Egyes technológiai cégeknél ma vegyes megoldás működik: néhány nap otthon, néhány az irodában.' }
  ],
  reading: {
    title: '{一|yí}{次|cì}{讨论|tǎo·lùn}', titleHu: 'Egy megbeszélés',
    text: [
      { zh: '{这|zhè}{周|zhōu}{安娜|Ān·nà}{的|de}{团队|tuán duì}{讨论|tǎo·lùn}{了|le}{在|zài}{家|jiā}{办公|bàn gōng}{的|de}{问题|wèn·tí}。', hu: 'Ezen a héten Anna csapata az otthoni munkáról tartott megbeszélést.' },
      { zh: '{大家|dà·jiā}{的|de}{看法|kàn·fǎ}{不|bù}{一样|yí yàng}：{有|yǒu}{的|de}{人|rén}{觉得|jué·de}{很|hěn}{自由|zì·yóu}，{有|yǒu}{的|de}{人|rén}{觉得|jué·de}{同事|tóng·shì}{之间|zhī jiān}{的|de}{交流|jiāo·liú}{太|tài}{少|shǎo}。', hu: 'Mindenki másképp látta: volt, aki szerint így szabadabb, és volt, aki szerint túl kevés a kollégák közti kommunikáció.' },
      { zh: '{拿|ná}{小李|Xiǎo Lǐ}{来|lái}{说|shuō}，{他|tā}{刚|gāng}{来|lái}{公司|gōng·sī}，{更|gèng}{需要|xū·yào}{同事|tóng·shì}{的|de}{帮助|bāng·zhù}。', hu: 'Vegyük például Xiao Lit: most került a céghez, neki még nagyobb szüksége van a kollégák segítségére.', par: true },
      { zh: '{最后|zuì·hòu}{大家|dà·jiā}{决定|jué·dìng}：{每|měi}{周|zhōu}{在|zài}{家|jiā}{两|liǎng}{天|tiān}，{来|lái}{公司|gōng·sī}{三|sān}{天|tiān}。', hu: 'Végül úgy döntöttek: hetente két nap otthon, három nap az irodában.' },
      { zh: '{安娜|Ān·nà}{觉得|jué·de}，{这|zhè}{次|cì}{讨论|tǎo·lùn}{让|ràng}{她|tā}{真正|zhēn zhèng}{了解|liǎo·jiě}{了|le}{每|měi}{个|ge}{同事|tóng·shì}{的|de}{想法|xiǎng·fǎ}。', hu: 'Anna úgy érezte, ebből a megbeszélésből igazán megismerte minden kollégája gondolatait.', par: true }
    ],
    words: [ { zh: '{看法|kàn·fǎ}', hu: 'vélemény' } ],
    questions: [
      { q: 'Miről volt a megbeszélés?', a: 'az otthoni munkáról', wrong: ['a fizetésekről', 'egy új termékről', 'a céges kirándulásról'], why: '{讨论了在家办公的问题|tǎolùn le zài jiā bàngōng de wèntí}.' },
      { q: 'Miért kell Xiao Linek több segítség?', a: 'mert új a cégnél', wrong: ['mert beteg', 'mert messze lakik', 'mert nem beszél angolul'], why: '{他刚来公司|tā gāng lái gōngsī}.' },
      { q: 'Mit döntöttek?', a: 'heti két nap otthon, három az irodában', wrong: ['mindenki otthonról dolgozik', 'mindenki mindig az irodában dolgozik', 'heti egy nap otthon, négy az irodában'], why: '{每周在家两天，来公司三天|měi zhōu zài jiā liǎng tiān, lái gōngsī sān tiān}.' },
      { q: 'Mit értett meg Anna a megbeszélésből?', a: 'mit gondolnak a kollégái', wrong: ['hogyan kell cikket írni', 'miért késnek a kollégák', 'mennyit keresnek mások'], why: '{真正了解了每个同事的想法|zhēnzhèng liǎojiě le měi ge tóngshì de xiǎngfǎ}.' }
    ]
  },
  quiz: [
    { q: '„Sok előnye van, például nem kell tolongani a metrón."', a: '{好处|hǎo·chù}{很|hěn}{多|duō}，{比如|bǐ·rú}{不|bú}{用|yòng}{挤|jǐ}{地铁|dì·tiě}。', wrong: ['{比如|bǐ·rú}{好处|hǎo·chù}{很|hěn}{多|duō}，{不|bú}{用|yòng}{挤|jǐ}{地铁|dì·tiě}{比如|bǐ·rú}。', '{好处|hǎo·chù}{比如|bǐ·rú}{多|duō}{很|hěn}，{地铁|dì·tiě}{不|bú}{用|yòng}{挤|jǐ}。', '{好处|hǎo·chù}{很|hěn}{多|duō}，{不|bú}{用|yòng}{比如|bǐ·rú}{挤|jǐ}{地铁|dì·tiě}。'], why: '…, {比如|bǐrú} + példa.', point: 1 },
    { q: '„Vegyük például engem: új vagyok."', a: '{拿|ná}{我|wǒ}{来|lái}{说|shuō}，{我|wǒ}{是|shì}{新|xīn}{来|lái}{的|de}。', wrong: ['{拿|ná}{来|lái}{我|wǒ}{说|shuō}，{我|wǒ}{是|shì}{新|xīn}{来|lái}{的|de}。', '{我|wǒ}{拿|ná}{说|shuō}{来|lái}，{我|wǒ}{是|shì}{新|xīn}{来|lái}{的|de}。', '{说|shuō}{拿|ná}{我|wǒ}{来|lái}，{新|xīn}{来|lái}{的|de}{是|shì}{我|wǒ}。'], why: '{拿|ná} + példa + {来说|lái shuō}.', point: 1 },
    { q: 'Miben más az {例如|lìrú}, mint a {比如|bǐrú}?', a: 'írottabb', wrong: ['tagadó jelentésű', 'csak kérdésben áll', 'csak a mondat végén állhat'], why: 'Jelentésük azonos.', point: 1 },
    { q: '„Késő van, ráadásul esik is."', a: '{太|tài}{晚|wǎn}{了|le}，{再说|zài shuō}{外面|wài·miàn}{还|hái}{在|zài}{下|xià}{雨|yǔ}。', wrong: ['{再说|zài shuō}{太|tài}{晚|wǎn}{了|le}，{外面|wài·miàn}{还|hái}{在|zài}{下|xià}{雨|yǔ}{再说|zài shuō}。', '{太|tài}{晚|wǎn}{了|le}，{外面|wài·miàn}{再说|zài shuō}{下|xià}{雨|yǔ}{还|hái}{在|zài}。', '{太|tài}{晚|wǎn}{再说|zài shuō}{了|le}，{还|hái}{在|zài}{外面|wài·miàn}{下|xià}{雨|yǔ}。'], why: 'Érv 1, {再说|zàishuō} + érv 2.', point: 2 },
    { q: 'Mit jelent: {这件事以后再说吧|zhè jiàn shì yǐhòu zàishuō ba}。', a: 'Ezt majd később megbeszéljük.', wrong: ['Ezt mondd el még egyszer.', 'Ezt már megbeszéltük.', 'Erről többet ne beszéljünk.'], why: 'Igeként „majd később".', point: 2 },
    { q: 'Melyik szó a {和|hé} írott, hivatalos párja?', a: '{与|yǔ}', wrong: ['{再说|zàishuō}', '{之间|zhījiān}', '{比如|bǐrú}'], why: '{工作与生活|gōngzuò yǔ shēnghuó}.', point: 3 },
    { q: 'Mit jelent: {这与你没有关系|zhè yǔ nǐ méiyǒu guānxi}。', a: 'Ennek nincs köze hozzád.', wrong: ['Ez a te kapcsolatod.', 'Veled nincs kapcsolatom.', 'Ezt neked kell elintézned.'], why: '{与…有关系|yǔ … yǒu guānxi} „összefügg valamivel".', point: 3 },
    { q: '„A kollégák közti kommunikáció kevesebb lesz."', a: '{同事|tóng·shì}{之间|zhī jiān}{的|de}{交流|jiāo·liú}{会|huì}{变|biàn}{少|shǎo}。', wrong: ['{之间|zhī jiān}{同事|tóng·shì}{的|de}{交流|jiāo·liú}{会|huì}{变|biàn}{少|shǎo}。', '{同事|tóng·shì}{的|de}{交流|jiāo·liú}{之间|zhī jiān}{少|shǎo}{会|huì}{变|biàn}。', '{交流|jiāo·liú}{同事|tóng·shì}{之间|zhī jiān}{会|huì}{少|shǎo}{的|de}{变|biàn}。'], why: 'Személyek + {之间|zhījiān}.', point: 4 },
    { q: 'Melyik illik? {三|sān}{点|diǎn}{到|dào}{四|sì}{点|diǎn}___{我|wǒ}{都|dōu}{在|zài}{办公室|bàn gōng shì}。', a: '{之间|zhī jiān}', wrong: ['{中间|zhōng jiān}', '{以内|yǐ nèi}', '{左右|zuǒ yòu}'], why: 'Két időpont között: {之间|zhījiān}.', point: 4 },
    { q: '„Az igazi kérdés nem az, hol dolgozunk."', a: '{真正|zhēn zhèng}{的|de}{问题|wèn·tí}{不|bú}{是|shì}{在|zài}{哪儿|nǎr}{工作|gōng·zuò}。', wrong: ['{真|zhēn}{的|de}{问题|wèn·tí}{正|zhèng}{不|bú}{是|shì}{在|zài}{哪儿|nǎr}{工作|gōng·zuò}。', '{问题|wèn·tí}{真正|zhēn zhèng}{的|de}{不|bú}{是|shì}{哪儿|nǎr}{在|zài}{工作|gōng·zuò}。', '{不|bú}{是|shì}{真正|zhēn zhèng}{的|de}{在|zài}{哪儿|nǎr}{问题|wèn·tí}{工作|gōng·zuò}。'], why: '{真正的|zhēnzhèng de} + főnév.', point: 5 },
    { q: 'Melyik mondat helyes?', a: '{今天|jīn·tiān}{真|zhēn}{冷|lěng}。', wrong: ['{今天|jīn·tiān}{真正|zhēn zhèng}{冷|lěng}。', '{今天|jīn·tiān}{真正|zhēn zhèng}{的|de}{冷|lěng}。', '{今天|jīn·tiān}{冷|lěng}{真正|zhēn zhèng}。'], why: 'Melléknév fokozására {真|zhēn}.', point: 5 },
    { q: 'Mit jelent a {交流|jiāoliú}?', a: 'eszmecsere', wrong: ['közlekedés', 'kereskedelem', 'utazás'], why: '{同事之间的交流|tóngshì zhījiān de jiāoliú}.' },
    { q: 'Mit jelent: {你说得有道理|nǐ shuō de yǒu dàolǐ}。', a: 'Ebben van igazság.', wrong: ['Túl gyorsan beszélsz.', 'Ezt nem értem.', 'Ez nem igaz.'], why: '{有道理|yǒu dàolǐ} „észszerű, igaz".' },
    { q: 'Mit jelent a {平衡|pínghéng}?', a: 'egyensúly', wrong: ['különbség', 'eredmény', 'szabály'], why: '{工作与生活之间的平衡|gōngzuò yǔ shēnghuó zhījiān de pínghéng}.' },
    { q: 'Mit jelent: {我不太同意|wǒ bú tài tóngyì}。', a: 'Nem egészen értek egyet.', wrong: ['Nem egészen értem.', 'Nem nagyon szeretem.', 'Nem egészen biztos.'], why: '{同意|tóngyì} „egyetért".' },
    { q: 'Mit jelent a {自由|zìyóu}?', a: 'szabad', wrong: ['csendes', 'kényelmes', 'gyors'], why: '{时间更自由|shíjiān gèng zìyóu} „szabadabb az időbeosztás".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 4 · 20. LECKE — 为…感到, 无论如何, 一下子, 不光, 总的来说
   ════════════════════════════════════════════════════ */
{
  id: 'l70', no: 70, badge: '20', kicker: 'HSK 4 · 20. lecke', label: 'HSK 4 · 20. lecke',
  title: 'Egy év Sanghajban — összességében',
  lead: 'Visszatekintesz egy évre: kifejezed, mi miatt mit érzel (为…感到…), mit teszel meg mindenképpen (无论如何), mi történt egy csapásra (一下子), mi nemcsak így volt, hanem úgy is (不光…还…), és összefoglalsz (总的来说).',
  cando: [
    'Kifejezed, mi miatt mit érzel: 为 + valaki / valami + 感到 + érzelem.',
    'Elszántságot fejezel ki: 无论如何都要….',
    'Elmondod, mi történt egy csapásra, hirtelen: 一下子….',
    'Bővíted az állítást (不光…，还…), és összefoglalsz (总的来说，…).'
  ],
  intro: [
    'Anna egy éve dolgozik Sanghajban. A cég belső hírlevelének szerkesztője, Xiao Wang interjút készít vele: milyen volt az év, mit tanult, és mit tervez.',
    'Ez a HSK 4 utolsó leckéje. A visszatekintés és az összefoglalás nyelvét tanulod — és közben te is végiggondolhatod, mennyit fejlődtél a pinyintől idáig.'
  ],
  dialogue: {
    title: 'Interjú a hírlevélnek',
    scene: 'December végén a cég kávézójában. Xiao Wang és Anna.',
    lines: [
      { who: 'Xiao Wang', zh: '{安娜|Ān·nà}，{你|nǐ}{来|lái}{上海|Shàng·hǎi}{已经|yǐ·jīng}{一|yì}{年|nián}{了|le}。{有|yǒu}{什么|shén·me}{感想|gǎn xiǎng}？', hu: 'Anna, már egy éve vagy Sanghajban. Milyen érzések vannak benned?' },
      { who: 'Anna', zh: '{时间|shí·jiān}{过|guò}{得|de}{真|zhēn}{快|kuài}，{一|yì}{年|nián}{一下子|yí xià·zi}{就|jiù}{过去|guò·qù}{了|le}。', hu: 'Nagyon gyorsan telt az idő, egy év egy szempillantás alatt elszállt.' },
      { who: 'Xiao Wang', zh: '{这|zhè}{一|yì}{年|nián}{里|li}，{你|nǐ}{最|zuì}{大|dà}{的|de}{收获|shōu·huò}{是|shì}{什么|shén·me}？', hu: 'Mi volt az év legnagyobb nyeresége?' },
      { who: 'Anna', zh: '{不光|bù guāng}{是|shì}{工作|gōng·zuò}{上|shang}{的|de}{进步|jìn·bù}，{我|wǒ}{还|hái}{交|jiāo}{了|le}{很|hěn}{多|duō}{好|hǎo}{朋友|péng·you}。', hu: 'Nemcsak a munkában fejlődtem, hanem sok jó barátot is szereztem.' },
      { who: 'Xiao Wang', zh: '{听说|tīng·shuō}{你|nǐ}{刚|gāng}{升职|shēng zhí}，{大家|dà·jiā}{都|dōu}{为|wèi}{你|nǐ}{感到|gǎn·dào}{高兴|gāo·xìng}。', hu: 'Úgy hallom, most léptettek elő — mindenki örül neked.' },
      { who: 'Anna', zh: '{谢谢|xiè·xie}！{总的来说|zǒng de lái shuō}，{这|zhè}{一|yì}{年|nián}{虽然|suī·rán}{很|hěn}{忙|máng}，{但是|dàn·shì}{很|hěn}{有|yǒu}{意思|yì·si}。', hu: 'Köszönöm! Összességében ez az év nagyon zsúfolt volt, de nagyon érdekes.' },
      { who: 'Xiao Wang', zh: '{明年|míng·nián}{呢|ne}？', hu: 'És jövőre?' },
      { who: 'Anna', zh: '{明年|míng·nián}{我|wǒ}{无论如何|wú lùn rú hé}{都|dōu}{要|yào}{考|kǎo}{过|guò}{汉语|Hàn·yǔ}{五|wǔ}{级|jí}！', hu: 'Jövőre mindenképpen le akarom tenni a kínai nyelvvizsga ötödik szintjét!' }
    ],
    notes: [
      'A {感想|gǎnxiǎng} „benyomás, gondolatok (valamiről)", a {收获|shōuhuò} „termés; nyereség, haszon".',
      'A {交朋友|jiāo péngyou} „barátot szerez, barátkozik": a {交|jiāo} itt „kapcsolatot köt".',
      'A {考过|kǎo guò} „leteszi (a vizsgát)": a {过|guò} itt eredményhatározó („átjut").'
    ]
  },
  points: [
    {
      title: '{为|wèi} … {感到|gǎndào} …', sub: '… miatt érez valamit',
      pattern: 'A + {为|wèi} + B + {感到|gǎn·dào} + érzelem',
      body: 'Ez a szerkezet azt mondja meg, <b>ki vagy mi miatt</b> érez valaki valamit: {大家都为你感到高兴|dàjiā dōu wèi nǐ gǎndào gāoxìng} „mindenki örül neked (a sikerednek)", {我为自己感到骄傲|wǒ wèi zìjǐ gǎndào jiāo\'ào} „büszke vagyok magamra". A {感到|gǎndào} „érez" után melléknév áll; a {为|wèi} itt „miatt, -ért".',
      examples: [
        { zh: '{大家|dà·jiā}{都|dōu}{为|wèi}{你|nǐ}{感到|gǎn·dào}{高兴|gāo·xìng}。', hu: 'Mindenki örül neked.' },
        { zh: '{父母|fù·mǔ}{常常|cháng·cháng}{为|wèi}{孩子|hái·zi}{感到|gǎn·dào}{担心|dān xīn}。', hu: 'A szülők gyakran aggódnak a gyerekükért.' }
      ],
      mistakes: [
        { bad: '{大家|dà·jiā}{感到|gǎn·dào}{为|wèi}{你|nǐ}{高兴|gāo·xìng}。', good: '{大家|dà·jiā}{为|wèi}{你|nǐ}{感到|gǎn·dào}{高兴|gāo·xìng}。', why: 'A {为|wèi} + B a {感到|gǎndào} elé kerül.' }
      ]
    },
    {
      title: '{无论如何|wúlùn rúhé}', sub: 'mindenképpen, bármi történjék',
      pattern: 'A + {无论如何|wú lùn rú hé} + ({都|dōu} / {也|yě}) + ige',
      body: 'Az {无论如何|wúlùn rúhé} szó szerint „akárhogy is legyen": erős <b>elszántságot</b> vagy nyomatékos kérést fejez ki. {明年我无论如何都要考过汉语五级|míngnián wǒ wúlùn rúhé dōu yào kǎo guò Hànyǔ wǔ jí} „jövőre mindenképpen leteszem az ötödik szintet", {你无论如何也要来|nǐ wúlùn rúhé yě yào lái} „mindenképp gyere el!". A HSK 4 2. leckéjében tanult {无论…都|wúlùn … dōu} szerkezet állandósult alakja.',
      examples: [
        { zh: '{明年|míng·nián}{我|wǒ}{无论如何|wú lùn rú hé}{都|dōu}{要|yào}{考|kǎo}{过|guò}{汉语|Hàn·yǔ}{五|wǔ}{级|jí}。', hu: 'Jövőre mindenképpen leteszem a kínai nyelvvizsga ötödik szintjét.' },
        { zh: '{明天|míng·tiān}{的|de}{会|huì}{很|hěn}{重要|zhòng·yào}，{你|nǐ}{无论如何|wú lùn rú hé}{也|yě}{要|yào}{来|lái}。', hu: 'A holnapi értekezlet nagyon fontos, mindenképp gyere el.' }
      ]
    },
    {
      title: '{一下子|yíxiàzi}', sub: 'egy csapásra, egyszerre csak',
      pattern: 'A + {一下子|yí xià·zi} + ({就|jiù}) + ige',
      body: 'Az {一下子|yíxiàzi} azt fejezi ki, hogy valami <b>nagyon gyorsan, hirtelen</b> történt: {一年一下子就过去了|yì nián yíxiàzi jiù guòqu le} „egy év egy szempillantás alatt elszállt", {他一下子就明白了|tā yíxiàzi jiù míngbai le} „egy csapásra megértette". Az ige előtt áll, gyakran {就|jiù} kíséri. Ne keverd az ige utáni {一下|yíxià}-val, amely „egy kicsit, egy pillanatra" ({等一下|děng yíxià} „várj egy kicsit").',
      examples: [
        { zh: '{时间|shí·jiān}{过|guò}{得|de}{真|zhēn}{快|kuài}，{一|yì}{年|nián}{一下子|yí xià·zi}{就|jiù}{过去|guò·qù}{了|le}。', hu: 'Nagyon gyorsan telt az idő, egy év egy szempillantás alatt elszállt.' },
        { zh: '{听|tīng}{了|le}{老师|lǎo·shī}{的|de}{话|huà}，{我|wǒ}{一下子|yí xià·zi}{就|jiù}{明白|míng·bai}{了|le}。', hu: 'A tanár szavai után egy csapásra megértettem.' }
      ]
    },
    {
      title: '{不光|bùguāng} … {还|hái} / {也|yě} …', sub: 'nemcsak …, hanem … is',
      pattern: '{不光|bù guāng} + A，{还|hái} / {也|yě} + B',
      body: 'A {不光|bùguāng} a HSK 4 1. leckéjében tanult {不仅|bùjǐn} beszéltebb párja: „nemcsak …, hanem … is". {不光是工作上的进步，我还交了很多好朋友|bùguāng shì gōngzuò shang de jìnbù, wǒ hái jiāo le hěn duō hǎo péngyou}. A {光|guāng} önmagában „csak" (HSK 4 2. lecke), a {不光|bùguāng} tehát szó szerint „nem csak".',
      examples: [
        { zh: '{不光|bù guāng}{是|shì}{工作|gōng·zuò}{上|shang}{的|de}{进步|jìn·bù}，{我|wǒ}{还|hái}{交|jiāo}{了|le}{很|hěn}{多|duō}{好|hǎo}{朋友|péng·you}。', hu: 'Nemcsak a munkában fejlődtem, hanem sok jó barátot is szereztem.' },
        { zh: '{他|tā}{不光|bù guāng}{会|huì}{说|shuō}{汉语|Hàn·yǔ}，{还|hái}{会|huì}{写|xiě}{很|hěn}{多|duō}{汉字|Hàn·zì}。', hu: 'Nemcsak beszél kínaiul, hanem sok írásjegyet is le tud írni.' }
      ]
    },
    {
      title: '{总的来说|zǒng de lái shuō}', sub: 'összességében, mindent egybevetve',
      pattern: '{总的来说|zǒng de lái shuō}，+ összefoglalás',
      body: 'A {总的来说|zǒng de lái shuō} az elmondottak <b>összefoglalását</b> vezeti be, a mondat elején: {总的来说，这一年虽然很忙，但是很有意思|zǒng de lái shuō, zhè yì nián suīrán hěn máng, dànshì hěn yǒu yìsi} „összességében ez az év zsúfolt volt, de nagyon érdekes". Rövidebb, írottabb párja a {总之|zǒngzhī} „egyszóval, röviden".',
      examples: [
        { zh: '{总的来说|zǒng de lái shuō}，{这|zhè}{一|yì}{年|nián}{虽然|suī·rán}{很|hěn}{忙|máng}，{但是|dàn·shì}{很|hěn}{有|yǒu}{意思|yì·si}。', hu: 'Összességében ez az év zsúfolt volt, de nagyon érdekes.' },
        { zh: '{总的来说|zǒng de lái shuō}，{在|zài}{上海|Shàng·hǎi}{生活|shēng·huó}{很|hěn}{方便|fāng·biàn}。', hu: 'Mindent egybevetve Sanghajban kényelmes élni.' }
      ]
    }
  ],
  phrases: [
    { zh: '{时间|shí·jiān}{过|guò}{得|de}{真|zhēn}{快|kuài}！', hu: 'De gyorsan telik az idő!' },
    { zh: '{我|wǒ}{为|wèi}{你|nǐ}{感到|gǎn·dào}{骄傲|jiāo·ào}。', hu: 'Büszke vagyok rád.' },
    { zh: '{新年|xīn nián}{快乐|kuài·lè}，{万事如意|wàn shì rú yì}！', hu: 'Boldog új évet, minden jót!' },
    { zh: '{我们|wǒ·men}{明年|míng·nián}{见|jiàn}！', hu: 'Jövőre találkozunk!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{感到|gǎn·dào}', pinyin: 'gǎndào', hu: 'érez' },
        { zh: '{无论如何|wú lùn rú hé}', pinyin: 'wúlùn rúhé', hu: 'mindenképpen' },
        { zh: '{不光|bù guāng}', pinyin: 'bùguāng', hu: 'nemcsak' },
        { zh: '{总的来说|zǒng de lái shuō}', pinyin: 'zǒng de lái shuō', hu: 'összességében' },
        { zh: '{总之|zǒng zhī}', pinyin: 'zǒngzhī', hu: 'egyszóval, röviden' },
        { zh: '{感想|gǎn xiǎng}', pinyin: 'gǎnxiǎng', hu: 'benyomás, gondolatok' },
        { zh: '{收获|shōu·huò}', pinyin: 'shōuhuò', hu: 'nyereség, haszon' },
        { zh: '{骄傲|jiāo·ào}', pinyin: 'jiāo\'ào', hu: 'büszke' },
        { zh: '{经历|jīng·lì}', pinyin: 'jīnglì', hu: 'élmény, tapasztalat; átél' },
        { zh: '{回忆|huí·yì}', pinyin: 'huíyì', hu: 'emlék; visszaemlékszik' },
        { zh: '{成长|chéng·zhǎng}', pinyin: 'chéngzhǎng', hu: 'felnő, fejlődik' },
        { zh: '{幸福|xìng·fú}', pinyin: 'xìngfú', hu: 'boldog; boldogság' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{记者|jì·zhě}', pinyin: 'jìzhě', hu: 'újságíró' },
        { zh: '{交|jiāo}', pinyin: 'jiāo', hu: '(barátot) szerez' },
        { zh: '{级|jí}', pinyin: 'jí', hu: 'szint, fokozat' },
        { zh: '{座|zuò}', pinyin: 'zuò', hu: '(mérőszó városra, épületre)' }
      ] }
  ],
  culture: [
    { title: 'A HSK', text: 'A HSK ({汉语水平考试|Hànyǔ Shuǐpíng Kǎoshì}) a hivatalos kínai nyelvvizsga külföldieknek. A negyedik szint után már a mindennapi témák többségéről folyékonyan tudsz beszélni és olvasni; a felsőbb szintek az egyetemi tanulmányokhoz és a szakmai munkához kellenek. Az utóbbi években új, kilencszintes rendszert is bevezettek.' },
    { title: 'Év végi összegzés', text: 'Kínai munkahelyeken december végén szokás megírni az év végi összegzést ({年终总结|niánzhōng zǒngjié}): mit értél el, mi nem sikerült, mit tervezel jövőre. Sok fiatal a közösségi oldalán is közzéteszi a maga „éves összegzését".' }
  ],
  reading: {
    title: '{我|wǒ}{在|zài}{上海|Shàng·hǎi}{的|de}{一|yì}{年|nián}', titleHu: 'Egy évem Sanghajban',
    text: [
      { zh: '{一|yì}{年|nián}{前|qián}，{我|wǒ}{一|yí}{个|ge}{人|rén}{从|cóng}{北京|Běi·jīng}{来|lái}{到|dào}{上海|Shàng·hǎi}{工作|gōng·zuò}。', hu: 'Egy éve egyedül jöttem Pekingből Sanghajba dolgozni.' },
      { zh: '{刚|gāng}{来|lái}{的|de}{时候|shí·hou}，{我|wǒ}{一下子|yí xià·zi}{遇到|yù·dào}{了|le}{很|hěn}{多|duō}{问题|wèn·tí}，{什么|shén·me}{都|dōu}{不|bù}{习惯|xí·guàn}。', hu: 'Amikor megérkeztem, egyszerre rengeteg gonddal szembesültem, semmihez sem voltam hozzászokva.' },
      { zh: '{后来|hòu·lái}，{我|wǒ}{不光|bù guāng}{习惯|xí·guàn}{了|le}{这里|zhè·lǐ}{的|de}{生活|shēng·huó}，{还|hái}{爱|ài}{上|shang}{了|le}{这|zhè}{座|zuò}{城市|chéng·shì}。', hu: 'Később nemcsak megszoktam az itteni életet, hanem meg is szerettem ezt a várost.', par: true },
      { zh: '{同事|tóng·shì}{和|hé}{朋友|péng·you}{们|men}{给|gěi}{了|le}{我|wǒ}{很|hěn}{多|duō}{帮助|bāng·zhù}，{我|wǒ}{为|wèi}{认识|rèn·shi}{他们|tā·men}{感到|gǎn·dào}{幸福|xìng·fú}。', hu: 'A kollégáim és a barátaim rengeteget segítettek, boldog vagyok, hogy megismertem őket.' },
      { zh: '{总的来说|zǒng de lái shuō}，{这|zhè}{是|shì}{我|wǒ}{最|zuì}{难忘|nán wàng}{的|de}{一|yì}{年|nián}。{无论如何|wú lùn rú hé}，{我|wǒ}{都|dōu}{会|huì}{继续|jì·xù}{学|xué}{好|hǎo}{汉语|Hàn·yǔ}。', hu: 'Összességében ez volt a legemlékezetesebb évem. Bármi történjék, folytatom a kínaitanulást.', par: true }
    ],
    words: [ { zh: '{继续|jì·xù}', hu: 'folytat' } ],
    questions: [
      { q: 'Hogyan érkezett Anna Sanghajba?', a: 'egyedül, Pekingből', wrong: ['a családjával, Budapestről', 'Wang Minggel, Pekingből', 'a kollégáival, Hangzhouból'], why: '{我一个人从北京来到上海|wǒ yí ge rén cóng Běijīng lái dào Shànghǎi}.' },
      { q: 'Milyen volt az eleje?', a: 'nehéz, sok gonddal', wrong: ['könnyű és unalmas', 'vidám és gondtalan', 'nyugodt és csendes'], why: '{一下子遇到了很多问题|yíxiàzi yùdào le hěn duō wèntí}.' },
      { q: 'Mit szeretett meg Anna?', a: 'a várost', wrong: ['a csípős ételeket', 'a teaházakat', 'az éjszakai műszakot'], why: '{爱上了这座城市|ài shang le zhè zuò chéngshì}.' },
      { q: 'Mit folytat mindenképpen?', a: 'a kínaitanulást', wrong: ['a futást', 'a blogírást', 'az utazást'], why: '{无论如何，我都会继续学好汉语|wúlùn rúhé, wǒ dōu huì jìxù xué hǎo Hànyǔ}.' }
    ]
  },
  quiz: [
    { q: '„Mindenki örül neked."', a: '{大家|dà·jiā}{都|dōu}{为|wèi}{你|nǐ}{感到|gǎn·dào}{高兴|gāo·xìng}。', wrong: ['{大家|dà·jiā}{都|dōu}{感到|gǎn·dào}{为|wèi}{你|nǐ}{高兴|gāo·xìng}。', '{大家|dà·jiā}{为|wèi}{感到|gǎn·dào}{你|nǐ}{都|dōu}{高兴|gāo·xìng}。', '{为|wèi}{你|nǐ}{大家|dà·jiā}{高兴|gāo·xìng}{感到|gǎn·dào}{都|dōu}。'], why: 'A + {为|wèi} B + {感到|gǎndào} + érzelem.', point: 1 },
    { q: 'Mit jelent: {我为自己感到骄傲|wǒ wèi zìjǐ gǎndào jiāo\'ào}。', a: 'Büszke vagyok magamra.', wrong: ['Szégyellem magam.', 'Magamért teszem.', 'Magam is meglepődtem.'], why: '{骄傲|jiāo\'ào} „büszke".', point: 1 },
    { q: '„Jövőre mindenképpen leteszem a vizsgát."', a: '{明年|míng·nián}{我|wǒ}{无论如何|wú lùn rú hé}{都|dōu}{要|yào}{考|kǎo}{过|guò}。', wrong: ['{明年|míng·nián}{我|wǒ}{都|dōu}{要|yào}{考|kǎo}{过|guò}{无论如何|wú lùn rú hé}。', '{无论如何|wú lùn rú hé}{明年|míng·nián}{我|wǒ}{考|kǎo}{过|guò}{都|dōu}{要|yào}。', '{明年|míng·nián}{无论|wú lùn}{我|wǒ}{如何|rú hé}{要|yào}{考|kǎo}{过|guò}。'], why: 'A + {无论如何|wúlùn rúhé} + {都|dōu} + ige.', point: 2 },
    { q: 'Mit fejez ki az {无论如何|wúlùn rúhé}?', a: 'erős elszántságot', wrong: ['bizonytalanságot', 'sajnálkozást', 'meglepetést'], why: '„Bármi történjék".', point: 2 },
    { q: '„Egy év egy szempillantás alatt elszállt."', a: '{一|yì}{年|nián}{一下子|yí xià·zi}{就|jiù}{过去|guò·qù}{了|le}。', wrong: ['{一|yì}{年|nián}{过去|guò·qù}{一下子|yí xià·zi}{就|jiù}{了|le}。', '{一下子|yí xià·zi}{一|yì}{年|nián}{过去|guò·qù}{就|jiù}{了|le}。', '{一|yì}{年|nián}{就|jiù}{过去|guò·qù}{了|le}{一下|yí xià}。'], why: 'A + {一下子|yíxiàzi} + {就|jiù} + ige.', point: 3 },
    { q: 'Melyik illik? {请|qǐng}{等|děng}___，{我|wǒ}{马上|mǎ·shàng}{来|lái}。', a: '{一下|yí xià}', wrong: ['{一下子|yí xià·zi}', '{总之|zǒng zhī}', '{不光|bù guāng}'], why: 'Ige után {一下|yíxià} „egy kicsit".', point: 3 },
    { q: '„Nemcsak beszél kínaiul, hanem írni is tud."', a: '{他|tā}{不光|bù guāng}{会|huì}{说|shuō}{汉语|Hàn·yǔ}，{还|hái}{会|huì}{写|xiě}。', wrong: ['{他|tā}{光|guāng}{不|bú}{会|huì}{说|shuō}{汉语|Hàn·yǔ}，{还|hái}{会|huì}{写|xiě}。', '{不光|bù guāng}{他|tā}{会|huì}{说|shuō}{汉语|Hàn·yǔ}，{会|huì}{写|xiě}{还|hái}。', '{他|tā}{会|huì}{说|shuō}{不光|bù guāng}{汉语|Hàn·yǔ}，{也|yě}{还|hái}{写|xiě}。'], why: '{不光|bùguāng} A, {还|hái} B.', point: 4 },
    { q: 'Melyik a {不光|bùguāng} választékosabb párja?', a: '{不仅|bùjǐn}', wrong: ['{不过|búguò}', '{不然|bùrán}', '{不必|búbì}'], why: '{不仅…而且|bùjǐn … érqiě} „nemcsak…, hanem…".', point: 4 },
    { q: '„Összességében ez az év nagyon érdekes volt."', a: '{总的来说|zǒng de lái shuō}，{这|zhè}{一|yì}{年|nián}{很|hěn}{有|yǒu}{意思|yì·si}。', wrong: ['{这|zhè}{一|yì}{年|nián}{总的来说|zǒng de lái shuō}{有|yǒu}{意思|yì·si}{很|hěn}。', '{总|zǒng}{来|lái}{的|de}{说|shuō}，{这|zhè}{一|yì}{年|nián}{很|hěn}{有|yǒu}{意思|yì·si}。', '{来说|lái shuō}{总的|zǒng de}，{很|hěn}{有|yǒu}{意思|yì·si}{这|zhè}{一|yì}{年|nián}。'], why: '{总的来说|zǒng de lái shuō} a mondat elején.', point: 5 },
    { q: 'Melyik szó jelent szintén „egyszóval, röviden"?', a: '{总之|zǒngzhī}', wrong: ['{比如|bǐrú}', '{再说|zàishuō}', '{于是|yúshì}'], why: 'A {总之|zǒngzhī} rövidebb, írottabb.', point: 5 },
    { q: 'Mit jelent a {收获|shōuhuò}?', a: 'nyereség, haszon', wrong: ['veszteség', 'ajándék', 'fizetés'], why: '{最大的收获|zuì dà de shōuhuò} „a legnagyobb nyereség".' },
    { q: 'Mit jelent a {感想|gǎnxiǎng}?', a: 'benyomás, gondolatok', wrong: ['érzékenység', 'emlékkönyv', 'tervezet'], why: '{有什么感想|yǒu shénme gǎnxiǎng}？' },
    { q: 'Mit jelent: {时间过得真快|shíjiān guò de zhēn kuài}！', a: 'De gyorsan telik az idő!', wrong: ['Nincs időm!', 'Siess, mert késő van!', 'Lassan telik az idő.'], why: '{过|guò} „telik".' },
    { q: 'Mit jelent a {幸福|xìngfú}?', a: 'boldog; boldogság', wrong: ['szerencsés véletlen', 'gazdag', 'egészséges'], why: '{感到幸福|gǎndào xìngfú} „boldognak érzi magát".' },
    { q: 'Mit jelent: {新年快乐|xīnnián kuàilè}！', a: 'Boldog új évet!', wrong: ['Boldog Holdünnepet!', 'Jó utat!', 'Boldog születésnapot!'], why: '{新年|xīnnián} „új év".' },
    { q: 'Mit jelent a {继续|jìxù}?', a: 'folytat', wrong: ['abbahagy', 'elkezd', 'megismétel'], why: '{继续学好汉语|jìxù xué hǎo Hànyǔ}.' }
  ]
}

);
