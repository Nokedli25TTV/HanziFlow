/* ====================================================
   HANZIFLOW — a HSK 2 leckéi (l16–l30)
   ----------------------------------------------------
   A leckék sémája és a jelölés: js/course.js. Csak akkor töltődik be, ha a szint kell (HanziFlowCourse.need).
   🔴 A lecke `id`-je és a quiz tömb sorrendje azonosító: új kérdés csak a tömb végére.
   ==================================================== */

HANZIFLOW_COURSE.push(

/* ════════════════════════════════════════════════════
   HSK 2 · 1. LECKE — 要, 最, 觉得, 为什么, közelítő számok
   ════════════════════════════════════════════════════ */
{
  id: 'l16', no: 16, badge: '1', kicker: 'HSK 2 · 1. lecke', label: 'HSK 2 · 1. lecke',
  title: 'Mikor a legjobb utazni? — tervek és vélemény',
  lead: 'Elmondod, mit fogsz csinálni (我要去旅游), mi a legjobb szerinted (我觉得九月最好), megindokolod (因为…), és körülbelüli számokat mondasz (十几个, 二十多).',
  cando: [
    'Szándékot és tervet fejezel ki a 要 segédigével.',
    'A legjobbat, legszebbet mondod a 最 szóval.',
    'Véleményt mondasz: 我觉得… és rákérdezel: 为什么？',
    'Körülbelüli számot mondasz: 十几个人, 二十多岁.'
  ],
  intro: [
    'Üdv a HSK 2-ben! Az első szinten megtanultad az alapmondatokat. Most a mondatok gazdagabbak lesznek: véleményt mondasz, indokolsz, összehasonlítasz, és a cselekvések finomabb árnyalatait (befejezettség, tapasztalat, állapot) is kifejezed.',
    'Ebben a leckében egy utazás tervezése a téma. Három új eszköz kell hozzá: a {要|yào} „akar, fog", a {最|zuì} „leg-", és a {觉得|juéde} „úgy gondolja, úgy érzi" — ez utóbbi a kínai véleménynyilvánítás alapszava.'
  ],
  dialogue: {
    title: 'Utazási tervek',
    scene: 'Anna és Wang Ming a menzán ebédelnek. Anna szeretne Kínában utazni.',
    lines: [
      { who: 'Anna', zh: '{王明|Wáng Míng}，{我|wǒ}{要|yào}{去|qù}{旅游|lǚ·yóu}。{你|nǐ}{觉得|jué·de}{什么|shén·me}{时候|shí·hou}{去|qù}{西安|Xī\'ān}{最|zuì}{好|hǎo}？', hu: 'Wang Ming, utazni fogok. Szerinted mikor a legjobb Hszianba menni?' },
      { who: 'Wang Ming', zh: '{我|wǒ}{觉得|jué·de}{九月|jiǔ·yuè}{最|zuì}{好|hǎo}。', hu: 'Szerintem szeptemberben a legjobb.' },
      { who: 'Anna', zh: '{为什么|wèi·shén·me}？', hu: 'Miért?' },
      { who: 'Wang Ming', zh: '{因为|yīn·wèi}{九月|jiǔ·yuè}{不|bù}{冷|lěng}{也|yě}{不|bú}{热|rè}，{人|rén}{也|yě}{不|bù}{多|duō}。', hu: 'Mert szeptemberben nincs se hideg, se meleg, és nincsenek sokan.' },
      { who: 'Anna', zh: '{十月|shí·yuè}{呢|ne}？', hu: 'És októberben?' },
      { who: 'Wang Ming', zh: '{十月|shí·yuè}{一|yī}{号|hào}{以后|yǐ·hòu}{有|yǒu}{七|qī}{天|tiān}{假|jià}，{去|qù}{旅游|lǚ·yóu}{的|de}{人|rén}{太|tài}{多|duō}{了|le}！', hu: 'Október elseje után hét nap szünet van, túl sokan utaznak!' },
      { who: 'Anna', zh: '{好|hǎo}，{我|wǒ}{九月|jiǔ·yuè}{去|qù}。{我|wǒ}{要|yào}{去|qù}{西安|Xī\'ān}{和|hé}{成都|Chéng·dū}，{玩儿|wánr}{十几|shí jǐ}{天|tiān}！', hu: 'Rendben, szeptemberben megyek. Hsziant és Csengtut is megnézem, tíz-egynéhány napig utazgatok!' }
    ],
    notes: [
      'A {旅游|lǚyóu} „utazni, kirándulni (turistaként)". A {玩儿|wánr} „játszani, szórakozni" utazásnál „körülnézni, jól érezni magát" jelentésű.',
      'A {十几天|shí jǐ tiān} „tizen-egynéhány nap" — a {几|jǐ} itt nem kérdez, hanem „néhány"-at jelent.',
      'Az {以后|yǐhòu} „után": {十月一号以后|shíyuè yī hào yǐhòu} „október elseje után".'
    ]
  },
  points: [
    {
      title: '{要|yào}', sub: 'akar, fog — szándék és terv',
      pattern: 'A + {要|yào} + ige · tagadva: A + {不想|bù xiǎng} + ige',
      body: 'A {要|yào} segédigeként <b>szándékot, eltökélt tervet</b> fejez ki: {我要去旅游|wǒ yào qù lǚyóu} „utazni fogok / el akarok utazni". Erősebb, határozottabb, mint a {想|xiǎng} („szeretne"): a {想|xiǎng} vágy, a {要|yào} már döntés.',
      more: [
        '🔴 Tagadásra nem a {不要|bú yào}-t használjuk, mert az „ne …!" tiltást jelent ({不要去|bú yào qù} „ne menj!"). A „nem akarok menni" helyesen: {我不想去|wǒ bù xiǎng qù}.',
        'A {要|yào} önálló igeként „kér, akar valamit": {我要一杯咖啡|wǒ yào yì bēi kāfēi} „kérek egy kávét" — boltban, étteremben nagyon gyakori.'
      ],
      tables: [
        { caption: '{想|xiǎng} és {要|yào}',
          head: ['', '{想|xiǎng}', '{要|yào}'],
          rows: [
            ['jelentés', 'szeretne, kedve van', 'akar, fog (eltökélt)'],
            ['példa', '{我|wǒ}{想|xiǎng}{去|qù}{旅游|lǚ·yóu}。', '{我|wǒ}{要|yào}{去|qù}{旅游|lǚ·yóu}。'],
            ['tagadás', '{不想|bù xiǎng}', '{不想|bù xiǎng} (a {不要|bú yào} tiltás!)']
          ] }
      ],
      examples: [
        { zh: '{我|wǒ}{要|yào}{去|qù}{旅游|lǚ·yóu}。', hu: 'Utazni fogok. (El akarok utazni.)' },
        { zh: '{明天|míng·tiān}{我|wǒ}{要|yào}{去|qù}{机场|jī·chǎng}。', hu: 'Holnap ki kell mennem / ki fogok menni a reptérre.' },
        { zh: '{我|wǒ}{要|yào}{一|yì}{杯|bēi}{咖啡|kā·fēi}。', hu: 'Kérek egy kávét.' },
        { zh: '{我|wǒ}{不|bù}{想|xiǎng}{去|qù}。', hu: 'Nem akarok menni.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{不|bú}{要|yào}{去|qù}。（= nem akarok menni）', good: '{我|wǒ}{不|bù}{想|xiǎng}{去|qù}。', why: 'A {不要|bú yào} + ige tiltás: „ne menj!"' }
      ]
    },
    {
      title: '{最|zuì}', sub: 'leg- — a felsőfok',
      pattern: '{最|zuì} + melléknév / ige',
      body: 'A {最|zuì} a melléknév vagy az érzést jelentő ige elé téve felsőfokot ad: {最好|zuì hǎo} „a legjobb", {最冷|zuì lěng} „a leghidegebb", {最喜欢|zuì xǐhuan} „a legjobban szeret". A magyar „leg-…-bb" ennek egyetlen szó felel meg, a melléknév nem változik.',
      more: [
        'Jelzőként: {最好的朋友|zuì hǎo de péngyou} „a legjobb barát" — a {的|de} köti a főnévhez.',
        'A {最好|zuì hǎo} mondat elején tanácsot is ad: {你最好九月去|nǐ zuì hǎo jiǔyuè qù} „legjobb, ha szeptemberben mész".'
      ],
      examples: [
        { zh: '{九月|jiǔ·yuè}{去|qù}{北京|Běi·jīng}{最|zuì}{好|hǎo}。', hu: 'Szeptemberben a legjobb Pekingbe menni.' },
        { zh: '{我|wǒ}{最|zuì}{喜欢|xǐ·huan}{吃|chī}{饺子|jiǎo·zi}。', hu: 'A legjobban a gombócot szeretem.' },
        { zh: '{他|tā}{是|shì}{我|wǒ}{最|zuì}{好|hǎo}{的|de}{朋友|péng·you}。', hu: 'Ő a legjobb barátom.' }
      ],
      mistakes: [
        { bad: '{好|hǎo}{最|zuì}', good: '{最|zuì}{好|hǎo}', why: 'A {最|zuì} a melléknév elé kerül.' }
      ]
    },
    {
      title: '{觉得|juéde}', sub: '„úgy gondolom, szerintem"',
      pattern: 'A + {觉得|jué·de} + vélemény (mondat)',
      body: 'A {觉得|juéde} „úgy érzi, úgy gondolja" utána egy egész mondatot vár: {我觉得九月最好|wǒ juéde jiǔyuè zuì hǎo} „szerintem szeptember a legjobb", {你觉得这个菜怎么样|nǐ juéde zhège cài zěnmeyàng}？ „Mit gondolsz, milyen ez az étel?" A kínai véleménynyilvánítás leggyakoribb kerete.',
      more: [
        'Testi érzésre is: {我觉得有点儿冷|wǒ juéde yǒudiǎnr lěng} „kicsit fázom (úgy érzem, kissé hideg van)".',
        'Tagadva gyakran a {觉得|juéde} elé kerül a {不|bù}: {我不觉得贵|wǒ bù juéde guì} „szerintem nem drága".'
      ],
      examples: [
        { zh: '{我|wǒ}{觉得|jué·de}{汉语|Hàn·yǔ}{不|bù}{难|nán}。', hu: 'Szerintem a kínai nem nehéz.' },
        { zh: '{你|nǐ}{觉得|jué·de}{这个|zhè·ge}{电影|diàn·yǐng}{怎么样|zěn·me·yàng}？', hu: 'Mit gondolsz, milyen ez a film?' },
        { zh: '{我|wǒ}{觉得|jué·de}{有点儿|yǒu·diǎnr}{冷|lěng}。', hu: 'Kicsit fázom.' }
      ]
    },
    {
      title: '{为什么|wèishénme} · {因为|yīnwèi}', sub: 'miért? — mert…',
      pattern: 'A + {为什么|wèi·shén·me} + ige？ → {因为|yīn·wèi} + ok',
      body: 'A {为什么|wèishénme} „miért" kérdőszó az ige előtt áll (vagy egymagában): {你为什么学汉语|nǐ wèishénme xué Hànyǔ}？ „Miért tanulsz kínaiul?" A válasz {因为|yīnwèi} „mert"-tel kezdődik: {因为我喜欢中国|yīnwèi wǒ xǐhuan Zhōngguó} „mert szeretem Kínát".',
      more: [
        'A {因为|yīnwèi} … {所以|suǒyǐ} … „mivel …, ezért …" párost a HSK 2 6. leckéjében tanulod részletesen.',
        'Az {为|wèi} itt 4. tónusú (nem a {为|wéi} „lenni"): <i>wèishénme</i>.'
      ],
      examples: [
        { zh: '{你|nǐ}{为什么|wèi·shén·me}{学|xué}{汉语|Hàn·yǔ}？', hu: 'Miért tanulsz kínaiul?' },
        { zh: '{因为|yīn·wèi}{我|wǒ}{想|xiǎng}{去|qù}{中国|Zhōng·guó}{工作|gōng·zuò}。', hu: 'Mert Kínában szeretnék dolgozni.' },
        { zh: '{他|tā}{为什么|wèi·shén·me}{没|méi}{来|lái}？', hu: 'Miért nem jött el?' }
      ],
      mistakes: [
        { bad: '{为什么|wèi·shén·me}{你|nǐ}{学|xué}{汉语|Hàn·yǔ}{吗|ma}？', good: '{你|nǐ}{为什么|wèi·shén·me}{学|xué}{汉语|Hàn·yǔ}？', why: 'Kérdőszóval nincs {吗|ma}, és a {为什么|wèishénme} az alany után a legtermészetesebb.' }
      ]
    },
    {
      title: '{十几|shí jǐ} · {二十多|èrshí duō}', sub: 'körülbelüli számok',
      pattern: '{十几|shí jǐ} + mérőszó (11–19) · tízes + {多|duō} + mérőszó (20-valahány)',
      body: 'Ha nem tudod vagy nem akarod pontosan megmondani a számot: a {几|jǐ} állításban „néhány": {十几个人|shí jǐ ge rén} „tizen-egynéhány ember", {几个朋友|jǐ ge péngyou} „néhány barát". A {多|duō} kerek szám után „-valahány, több mint": {二十多岁|èrshí duō suì} „húszas évei elején jár", {一百多块|yìbǎi duō kuài} „száz-egynéhány jüan".',
      more: [
        'A {几|jǐ} tehát kérdésben „hány?", állításban „néhány". A helyzetből és a hanghordozásból derül ki, melyik.',
        'A {多|duō} a kerek tízes és a mérőszó közé kerül: {二十多个|èrshí duō ge}, nem *{二十个多|èrshí ge duō}.',
        'Két szomszédos szám egymás után szintén becslés: {五六天|wǔ liù tiān} „öt-hat nap", {两三个人|liǎng sān ge rén} „két-három ember".'
      ],
      examples: [
        { zh: '{我|wǒ}{要|yào}{玩儿|wánr}{十几|shí jǐ}{天|tiān}。', hu: 'Tíz-egynéhány napig fogok utazgatni.' },
        { zh: '{他|tā}{二十|èr·shí}{多|duō}{岁|suì}。', hu: 'Húsz-egynéhány éves.' },
        { zh: '{我|wǒ}{有|yǒu}{几|jǐ}{个|ge}{中国|Zhōng·guó}{朋友|péng·you}。', hu: 'Van néhány kínai barátom.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{觉得|jué·de}{怎么样|zěn·me·yàng}？', hu: 'Mit gondolsz? Mit szólsz?' },
    { zh: '{为什么|wèi·shén·me}？', hu: 'Miért?' },
    { zh: '{我|wǒ}{觉得|jué·de}……{最|zuì}{好|hǎo}。', hu: 'Szerintem … a legjobb.' },
    { zh: '{我|wǒ}{要|yào}{一|yì}{杯|bēi}{咖啡|kā·fēi}。', hu: 'Kérek egy kávét.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{旅游|lǚ·yóu}', pinyin: 'lǚyóu', hu: 'utazni, turistáskodni' },
        { zh: '{觉得|jué·de}', pinyin: 'juéde', hu: 'úgy gondolja, úgy érzi' },
        { zh: '{最|zuì}', pinyin: 'zuì', hu: 'leg-' },
        { zh: '{为什么|wèi·shén·me}', pinyin: 'wèishénme', hu: 'miért' },
        { zh: '{因为|yīn·wèi}', pinyin: 'yīnwèi', hu: 'mert' },
        { zh: '{要|yào}', pinyin: 'yào', hu: 'akar, fog; kér' },
        { zh: '{玩儿|wánr}', pinyin: 'wánr', hu: 'játszani, szórakozni' },
        { zh: '{机场|jī·chǎng}', pinyin: 'jīchǎng', hu: 'repülőtér' },
        { zh: '{咖啡|kā·fēi}', pinyin: 'kāfēi', hu: 'kávé' },
        { zh: '{以后|yǐ·hòu}', pinyin: 'yǐhòu', hu: 'után; később' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{假|jià}', pinyin: 'jià', hu: 'szünet, szabadság' },
        { zh: '{饺子|jiǎo·zi}', pinyin: 'jiǎozi', hu: 'töltött gombóc' },
        { zh: '{有点儿|yǒu·diǎnr}', pinyin: 'yǒudiǎnr', hu: 'kissé, egy kicsit' }
      ] }
  ],
  culture: [
    { title: 'Mikor ne utazz Kínában?', text: 'A két nagy ünnepi hét — a tavaszünnep (január–február) és az október eleji „aranyhét" — idején százmilliók utaznak egyszerre. A vonatjegyek napok alatt elfogynak, a látnivalóknál tömeg áll. Ha teheted, ezeket kerüld: a tavasz (április–május) és az ősz eleje (szeptember) a legkellemesebb.' },
    { title: 'Mit visz haza egy kínai turista?', text: 'Utazásról hazatérve illik apró ajándékot hozni a családnak, a kollégáknak: helyi édességet, teát. Ennek neve {特产|tèchǎn} „helyi különlegesség" — minden városnak, tartománynak megvan a maga híres terméke, és a kínaiak szívesen beszélgetnek róluk.' }
  ],
  reading: {
    title: '{我|wǒ}{的|de}{旅游|lǚ·yóu}{计划|jì·huà}', titleHu: 'Az utazási tervem',
    text: [
      { zh: '{九月|jiǔ·yuè}{我|wǒ}{要|yào}{去|qù}{西安|Xī\'ān}{旅游|lǚ·yóu}。', hu: 'Szeptemberben Hszianba utazom.' },
      { zh: '{我|wǒ}{的|de}{朋友|péng·you}{王明|Wáng Míng}{觉得|jué·de}{九月|jiǔ·yuè}{最|zuì}{好|hǎo}，{因为|yīn·wèi}{天气|tiān·qì}{不|bù}{冷|lěng}{也|yě}{不|bú}{热|rè}。', hu: 'A barátom, Wang Ming szerint szeptember a legjobb, mert az idő se nem hideg, se nem meleg.' },
      { zh: '{我|wǒ}{要|yào}{在|zài}{西安|Xī\'ān}{玩儿|wánr}{五六|wǔ liù}{天|tiān}。', hu: 'Öt-hat napot fogok Hszianban tölteni.', par: true },
      { zh: '{西安|Xī\'ān}{有|yǒu}{很|hěn}{多|duō}{好|hǎo}{玩儿|wánr}{的|de}{地方|dì·fang}，{我|wǒ}{最|zuì}{想|xiǎng}{去|qù}{看|kàn}{兵马俑|Bīng·mǎ·yǒng}。', hu: 'Hszianban sok érdekes hely van, legjobban az agyaghadsereget szeretném megnézni.' },
      { zh: '{我|wǒ}{不|bù}{想|xiǎng}{十月|shí·yuè}{去|qù}，{因为|yīn·wèi}{那|nà}{时候|shí·hou}{人|rén}{太|tài}{多|duō}{了|le}。', hu: 'Októberben nem akarok menni, mert akkor túl sokan vannak.', par: true }
    ],
    words: [ { zh: '{计划|jì·huà}', hu: 'terv' }, { zh: '{地方|dì·fang}', hu: 'hely' }, { zh: '{兵马俑|Bīng·mǎ·yǒng}', hu: 'az agyaghadsereg' } ],
    questions: [
      { q: 'Mikor utazik a szöveg írója Hszianba?', a: 'szeptemberben', wrong: ['októberben', 'tavasszal', 'nem tudja még'], why: '{九月我要去西安旅游|jiǔyuè wǒ yào qù Xī\'ān lǚyóu}.' },
      { q: 'Miért szeptember a legjobb Wang Ming szerint?', a: 'mert se nem hideg, se nem meleg az idő', wrong: ['mert akkor van szünet', 'mert akkor olcsóbbak a jegyek', 'mert akkor van a születésnapja'], why: '{因为天气不冷也不热|yīnwèi tiānqì bù lěng yě bú rè}.' },
      { q: 'Mit szeretne a legjobban megnézni?', a: 'az agyaghadsereget', wrong: ['a Nagy Falat', 'a Tiltott Várost', 'a pandákat'], why: '{我最想去看兵马俑|wǒ zuì xiǎng qù kàn Bīngmǎyǒng}.' },
      { q: 'Miért nem akar októberben utazni?', a: 'mert akkor túl sokan vannak', wrong: ['mert akkor hideg van', 'mert akkor dolgoznia kell', 'mert akkor drága a szálloda'], why: '{那时候人太多了|nà shíhou rén tài duō le}.' }
    ]
  },
  quiz: [
    { q: '„Utazni fogok." (eltökélt terv)', a: '{我|wǒ}{要|yào}{去|qù}{旅游|lǚ·yóu}。', wrong: ['{我|wǒ}{旅游|lǚ·yóu}{要|yào}{去|qù}。', '{我|wǒ}{是|shì}{旅游|lǚ·yóu}{要|yào}。', '{要|yào}{我|wǒ}{去|qù}{旅游|lǚ·yóu}{吗|ma}。'], why: '{要|yào} + ige: szándék.', point: 1 },
    { q: '„Nem akarok menni." — melyik a helyes?', a: '{我|wǒ}{不|bù}{想|xiǎng}{去|qù}。', wrong: ['{我|wǒ}{不|bú}{要|yào}{去|qù}{了|le}{吗|ma}。', '{我|wǒ}{没|méi}{要|yào}{去|qù}。', '{我|wǒ}{要|yào}{不|bú}{去|qù}。'], why: 'A {不要|bú yào} „ne!" tiltás; a nem-akarás {不想|bù xiǎng}.', point: 1 },
    { q: 'Mit jelent: {不要去|bú yào qù}！', a: 'Ne menj!', wrong: ['Nem akarok menni.', 'Nem kell menni.', 'Nem fogok menni.'], why: '{不要|bú yào} + ige: tiltás.', point: 1 },
    { q: 'Mit jelent: {我要一杯茶|wǒ yào yì bēi chá}。', a: 'Kérek egy teát.', wrong: ['Iszom egy teát.', 'Egy teát akartam.', 'Van egy teám.'], why: 'Önálló igeként a {要|yào} „kér, akar valamit".', point: 1 },
    { q: '„a legjobb barátom"', a: '{我|wǒ}{最|zuì}{好|hǎo}{的|de}{朋友|péng·you}', wrong: ['{我|wǒ}{好|hǎo}{最|zuì}{的|de}{朋友|péng·you}', '{最|zuì}{我|wǒ}{的|de}{好|hǎo}{朋友|péng·you}', '{我|wǒ}{的|de}{朋友|péng·you}{最|zuì}'], why: '{最好的|zuì hǎo de} + főnév.', point: 2 },
    { q: '„A legjobban a teát szeretem."', a: '{我|wǒ}{最|zuì}{喜欢|xǐ·huan}{茶|chá}。', wrong: ['{我|wǒ}{喜欢|xǐ·huan}{最|zuì}{茶|chá}。', '{我|wǒ}{喜欢|xǐ·huan}{茶|chá}{最|zuì}。', '{最|zuì}{我|wǒ}{茶|chá}{喜欢|xǐ·huan}。'], why: 'A {最|zuì} az ige elé kerül.', point: 2 },
    { q: '„Szerintem a kínai nem nehéz."', a: '{我|wǒ}{觉得|jué·de}{汉语|Hàn·yǔ}{不|bù}{难|nán}。', wrong: ['{我|wǒ}{汉语|Hàn·yǔ}{觉得|jué·de}{不|bù}{难|nán}。', '{觉得|jué·de}{我|wǒ}{不|bù}{难|nán}{汉语|Hàn·yǔ}。', '{我|wǒ}{是|shì}{觉得|jué·de}{汉语|Hàn·yǔ}{不|bú}{是|shì}{难|nán}。'], why: '{觉得|juéde} + vélemény-mondat.', point: 3 },
    { q: 'Mit jelent: {你觉得这个菜怎么样|nǐ juéde zhège cài zěnmeyàng}？', a: 'Mit gondolsz, milyen ez az étel?', wrong: ['Érzed az étel illatát?', 'Hogyan kell ezt az ételt elkészíteni?', 'Ki főzte ezt az ételt?'], why: '{觉得|juéde} + {怎么样|zěnmeyàng}: véleményt kér.', point: 3 },
    { q: 'Hogyan kérdezed: „Miért tanulsz kínaiul?"', a: '{你|nǐ}{为什么|wèi·shén·me}{学|xué}{汉语|Hàn·yǔ}？', wrong: ['{你|nǐ}{学|xué}{汉语|Hàn·yǔ}{为什么|wèi·shén·me}{吗|ma}？', '{为什么|wèi·shén·me}{学|xué}{你|nǐ}{汉语|Hàn·yǔ}？', '{你|nǐ}{怎么样|zěn·me·yàng}{学|xué}{汉语|Hàn·yǔ}？'], why: 'A {为什么|wèishénme} az ige előtt áll.', point: 4 },
    { q: 'Mivel kezdődik a válasz a {为什么|wèishénme}-re?', a: '{因为|yīn·wèi}', wrong: ['{所以|suǒ·yǐ}', '{但是|dàn·shì}', '{如果|rú·guǒ}'], why: '{因为|yīnwèi} „mert".', point: 4 },
    { q: 'Mit jelent: {十几个人|shí jǐ ge rén}？', a: 'tizen-egynéhány ember', wrong: ['hány ember?', 'tíz-húsz ember', 'tizenkilenc ember'], why: 'Állításban a {几|jǐ} „néhány".', point: 5 },
    { q: '„húsz-egynéhány éves"', a: '{二十|èr·shí}{多|duō}{岁|suì}', wrong: ['{二十|èr·shí}{岁|suì}{多|duō}', '{多|duō}{二十|èr·shí}{岁|suì}', '{二|èr}{多|duō}{十|shí}{岁|suì}'], why: 'Kerek szám + {多|duō} + mérőszó.', point: 5 },
    { q: 'Mi a különbség a {想|xiǎng} és a {要|yào} között?', a: '{想|xiǎng}: vágy · {要|yào}: eltökélt szándék', wrong: ['{想|xiǎng}: eltökélt szándék · {要|yào}: vágy', '{想|xiǎng} múlt idejű, {要|yào} jelen idejű', 'nincs különbség, mindig felcserélhetők'], why: 'A {要|yào} határozottabb.', point: 1 },
    { q: 'Mit jelent a {旅游|lǚyóu}?', a: 'utazni, turistáskodni', wrong: ['dolgozni, ügyeket intézni', 'költözni, lakást váltani', 'tanulni, vizsgázni'], why: '{去旅游|qù lǚyóu} „utazni megy".' },
    { q: 'Mit jelent: {我觉得有点儿冷|wǒ juéde yǒudiǎnr lěng}。', a: 'Kicsit fázom.', wrong: ['Nagyon hideg van.', 'Nem fázom.', 'Hideg lesz holnap.'], why: '{觉得|juéde} testi érzésre is: „úgy érzem, kicsit hideg van".', point: 3 },
    { q: 'Melyik mondat hibás?', a: '{我|wǒ}{喜欢|xǐ·huan}{最|zuì}{北京|Běi·jīng}。', wrong: ['{我|wǒ}{最|zuì}{喜欢|xǐ·huan}{北京|Běi·jīng}。', '{九月|jiǔ·yuè}{最|zuì}{好|hǎo}。', '{这|zhè}{是|shì}{最|zuì}{好|hǎo}{的|de}{茶|chá}。'], why: 'A {最|zuì} az ige elé kerül: {最喜欢|zuì xǐhuan}.', point: 2 },
    { q: 'Mit jelent: {五六天|wǔ liù tiān}？', a: 'öt-hat nap', wrong: ['ötvenhat nap', 'öt vagy hat hét', 'a hónap 5–6. napja'], why: 'Két szomszédos szám egymás után: becslés.', point: 5 }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 2 · 2. LECKE — 每, 是不是, 多 + melléknév, időtartam
   ════════════════════════════════════════════════════ */
{
  id: 'l17', no: 17, badge: '2', kicker: 'HSK 2 · 2. lecke', label: 'HSK 2 · 2. lecke',
  title: 'Minden nap hatkor kelek — szokások',
  lead: 'Elmondod a szokásaidat (我每天六点起床), hogy mennyi ideig csinálsz valamit (跑步跑半个小时), megerősítést kérsz (你是不是生病了？), és rákérdezel mértékekre (多高？多长时间？).',
  cando: [
    'Ismétlődő szokást írsz le a 每 + 都 szerkezettel.',
    'Megerősítő kérdést teszel fel: …是不是？',
    'Kifejezed, mennyi ideig tart valami: ige + időtartam.',
    'Mértékre kérdezel: 多 + melléknév (多高, 多远, 多长时间).'
  ],
  intro: [
    'Ebben a leckében a mindennapi rutinról beszélsz: mikor kelsz, mennyit sportolsz, hogy vagy. Az időpont (mikor) — ahogy a HSK 1-ben tanultad — az ige <b>előtt</b> áll. Az időtartam (mennyi ideig) viszont az ige <b>után</b> jön: ez a kínai egyik legfontosabb szórendi szabálya.',
    'Két új kérdéstípust is tanulsz: a {是不是|shì bu shì}-s kérdéssel a sejtésedet ellenőrzöd, a {多|duō} + melléknév kérdéssel mértékre kérdezel.'
  ],
  dialogue: {
    title: 'Reggeli futás',
    scene: 'Reggel hét óra. Anna a parkban fut, és összefut Davidtel, aki fáradtnak tűnik.',
    lines: [
      { who: 'Anna', zh: '{大卫|Dà·wèi}，{你|nǐ}{每天|měi·tiān}{都|dōu}{跑步|pǎo bù}{吗|ma}？', hu: 'David, te minden nap futsz?' },
      { who: 'David', zh: '{是|shì}，{我|wǒ}{每天|měi·tiān}{早上|zǎo·shang}{六|liù}{点|diǎn}{起床|qǐ chuáng}，{跑|pǎo}{半|bàn}{个|ge}{小时|xiǎo·shí}。', hu: 'Igen, minden reggel hatkor kelek, és fél órát futok.' },
      { who: 'Anna', zh: '{你|nǐ}{今天|jīn·tiān}{怎么|zěn·me}{了|le}？{你|nǐ}{是|shì}{不|bu}{是|shì}{生病|shēng bìng}{了|le}？', hu: 'Mi van veled ma? Csak nem lettél beteg?' },
      { who: 'David', zh: '{没有|méi·yǒu}，{昨天|zuó·tiān}{晚上|wǎn·shang}{我|wǒ}{看|kàn}{电视|diàn·shì}{看|kàn}{到|dào}{十二|shí·èr}{点|diǎn}。', hu: 'Nem, csak tegnap este éjfélig tévéztem.' },
      { who: 'Anna', zh: '{你|nǐ}{每天|měi·tiān}{睡|shuì}{几|jǐ}{个|ge}{小时|xiǎo·shí}？', hu: 'Hány órát alszol naponta?' },
      { who: 'David', zh: '{六|liù}{个|ge}{小时|xiǎo·shí}{左右|zuǒ·yòu}。', hu: 'Körülbelül hat órát.' },
      { who: 'Anna', zh: '{太|tài}{少|shǎo}{了|le}！{为了|wèi·le}{身体|shēn·tǐ}，{你|nǐ}{要|yào}{多|duō}{睡|shuì}{一点儿|yì·diǎnr}。', hu: 'Az túl kevés! Az egészséged érdekében többet kell aludnod.' }
    ],
    notes: [
      'A {你怎么了|nǐ zěnme le}？ „mi van veled, mi történt?" — aggódó kérdés, ha valaki furcsán viselkedik vagy rosszul néz ki.',
      'A {看到十二点|kàn dào shí\'èr diǎn} „éjfélig nézte" — a {到|dào} „-ig" itt az ige után áll.',
      'A {多睡一点儿|duō shuì yìdiǎnr} „aludj többet": a {多|duō} az ige előtt „többet"; párja a {少|shǎo} „kevesebbet": {少吃一点儿|shǎo chī yìdiǎnr}.'
    ]
  },
  points: [
    {
      title: '{每|měi}…{都|dōu}', sub: 'minden — szokás, ismétlődés',
      pattern: '{每|měi} + (mérőszó) + főnév + {都|dōu} + ige',
      body: 'A {每|měi} „minden, mindegyik" egy főnév előtt áll, általában mérőszóval: {每个人|měi ge rén} „mindenki", {每本书|měi běn shū} „minden könyv". Időszavaknál a mérőszó elmarad: {每天|měitiān} „minden nap", {每年|měinián} „minden évben". Az ige elé szinte mindig {都|dōu} kerül: {我每天都跑步|wǒ měitiān dōu pǎo bù}.',
      more: [
        'A {都|dōu} a {每|měi}-vel együtt az ismétlődést, a kivételnélküliséget erősíti. Elhagyni is lehet, de a {每|měi} … {都|dōu} a természetes.',
        'A {每个星期|měi ge xīngqī} „minden héten" mérőszóval áll, a {每天|měitiān} nélküle.'
      ],
      examples: [
        { zh: '{我|wǒ}{每天|měi·tiān}{都|dōu}{跑步|pǎo bù}。', hu: 'Minden nap futok.' },
        { zh: '{每|měi}{个|ge}{人|rén}{都|dōu}{有|yǒu}{手机|shǒu·jī}。', hu: 'Mindenkinek van mobilja.' },
        { zh: '{他|tā}{每|měi}{个|ge}{星期|xīng·qī}{都|dōu}{给|gěi}{妈妈|mā·ma}{打|dǎ}{电话|diàn·huà}。', hu: 'Minden héten felhívja az anyját.' }
      ],
      mistakes: [
        { bad: '{每|měi}{人|rén}{都|dōu}{有|yǒu}{手机|shǒu·jī}。', good: '{每|měi}{个|ge}{人|rén}{都|dōu}{有|yǒu}{手机|shǒu·jī}。', why: 'A {每|měi} és a főnév közé mérőszó kell (az időszavak kivételek).' },
        { bad: '{我|wǒ}{跑步|pǎo bù}{每天|měi·tiān}。', good: '{我|wǒ}{每天|měi·tiān}{跑步|pǎo bù}。', why: 'A {每天|měitiān} időhatározó: az ige elé.' }
      ]
    },
    {
      title: '…{是不是|shì bu shì}？', sub: 'megerősítő kérdés: „ugye?", „csak nem…?"',
      pattern: 'A + {是不是|shì bu shì} + állítmány？ · állítás，{是不是|shì bu shì}？',
      body: 'Ha sejtesz valamit, és megerősítést kérsz, a {是不是|shì bu shì} „igaz-e, hogy" kerül az állítmány elé vagy a mondat végére: {你是不是生病了|nǐ shì bu shì shēng bìng le}？ „Csak nem lettél beteg?", {你是中国人，是不是|nǐ shì Zhōngguórén, shì bu shì}？ „Kínai vagy, ugye?"',
      more: [
        'Ez az „igen-nem" kérdés (ige + {不|bu} + ige) általános formájának egy esete. Bármely igével működik: {你去不去|nǐ qù bu qù}？ „Mész vagy nem?", {好不好|hǎo bu hǎo}？ „Jó vagy nem?" Ilyenkor nem kell {吗|ma}.',
        'A középső {不|bu} semleges tónusú: <i>shì bu shì</i>.'
      ],
      examples: [
        { zh: '{你|nǐ}{是|shì}{不|bu}{是|shì}{生病|shēng bìng}{了|le}？', hu: 'Csak nem lettél beteg?' },
        { zh: '{他|tā}{是|shì}{不|bu}{是|shì}{你|nǐ}{的|de}{哥哥|gē·ge}？', hu: 'Ő a bátyád, ugye?' },
        { zh: '{明天|míng·tiān}{你|nǐ}{去|qù}{不|bu}{去|qù}{学校|xué·xiào}？', hu: 'Holnap mész iskolába, vagy nem?' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{是|shì}{不|bu}{是|shì}{生病|shēng bìng}{了|le}{吗|ma}？', good: '{你|nǐ}{是|shì}{不|bu}{是|shì}{生病|shēng bìng}{了|le}？', why: 'Az „ige + {不|bu} + ige" kérdés mellé nem kell {吗|ma}.' }
      ]
    },
    {
      title: 'ige + időtartam', sub: 'mennyi ideig — az ige után',
      pattern: 'A + ige + időtartam · A + ige + tárgy + ige + időtartam',
      body: 'Az <b>időtartam</b> (mennyi ideig tart valami) az ige <b>után</b> áll: {我跑半个小时|wǒ pǎo bàn ge xiǎoshí} „fél órát futok", {我每天睡六个小时|wǒ měitiān shuì liù ge xiǎoshí} „naponta hat órát alszom". Ez ellentétes az időponttal, amely az ige előtt áll: {我六点起床|wǒ liù diǎn qǐ chuáng} „hatkor kelek".',
      more: [
        'Ha tárgy is van, az igét megismétlik: {我跑步跑半个小时|wǒ pǎo bù pǎo bàn ge xiǎoshí}, {他学汉语学了两年|tā xué Hànyǔ xuéle liǎng nián} „két évig tanult kínaiul". Másik megoldás: az időtartam a tárgy elé kerül {的|de}-vel: {学了两年的汉语|xuéle liǎng nián de Hànyǔ}.',
        'Időtartam-szavak: {一个小时|yí ge xiǎoshí} „egy óra (hosszat)", {半个小时|bàn ge xiǎoshí} „fél óra", {十分钟|shí fēnzhōng} „tíz perc", {两天|liǎng tiān} „két nap", {一年|yì nián} „egy év".'
      ],
      tables: [
        { caption: 'Időpont vagy időtartam?',
          head: ['', 'Hely a mondatban', 'Példa'],
          rows: [
            ['időpont (mikor)', 'az ige előtt', '{我|wǒ}{六|liù}{点|diǎn}{起床|qǐ chuáng}。'],
            ['időtartam (mennyi ideig)', 'az ige után', '{我|wǒ}{跑|pǎo}{半|bàn}{个|ge}{小时|xiǎo·shí}。'],
            ['mindkettő', 'előtte + utána', '{我|wǒ}{早上|zǎo·shang}{跑|pǎo}{半|bàn}{个|ge}{小时|xiǎo·shí}。']
          ] }
      ],
      examples: [
        { zh: '{我|wǒ}{每天|měi·tiān}{跑|pǎo}{半|bàn}{个|ge}{小时|xiǎo·shí}。', hu: 'Naponta fél órát futok.' },
        { zh: '{她|tā}{学|xué}{汉语|Hàn·yǔ}{学|xué}{了|le}{两|liǎng}{年|nián}。', hu: 'Két évig tanult kínaiul.' },
        { zh: '{我|wǒ}{等|děng}{了|le}{你|nǐ}{二十|èr·shí}{分钟|fēn·zhōng}。', hu: 'Húsz percet vártam rád.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{半|bàn}{个|ge}{小时|xiǎo·shí}{跑|pǎo}。', good: '{我|wǒ}{跑|pǎo}{半|bàn}{个|ge}{小时|xiǎo·shí}。', why: 'Az időtartam az ige után áll.' }
      ]
    },
    {
      title: '{多|duō} + melléknév', sub: 'mértékre kérdez: {多高|duō gāo}？{多远|duō yuǎn}？{多长时间|duō cháng shíjiān}？',
      pattern: '(A) + {多|duō} + melléknév？',
      body: 'A {多|duō} egy melléknév előtt „mennyire?" kérdést ad: {你多高|nǐ duō gāo}？ „Milyen magas vagy?", {机场多远|jīchǎng duō yuǎn}？ „Milyen messze van a reptér?", {多长时间|duō cháng shíjiān}？ „Mennyi ideig?" Az életkorra kérdező {多大|duō dà} (HSK 1) is ilyen.',
      more: [
        'A válaszban a {多|duō} helyére a mérték kerül: {我一米七|wǒ yì mǐ qī} „egy hetven vagyok", {走路十分钟|zǒu lù shí fēnzhōng} „gyalog tíz perc".',
        'Mindig a „nagy" irányú melléknévvel kérdezünk ({多高|duō gāo}, nem *{多矮|duō ǎi}), mint a magyarban is („milyen magas", nem „milyen alacsony").'
      ],
      examples: [
        { zh: '{你|nǐ}{每天|měi·tiān}{跑|pǎo}{多|duō}{长|cháng}{时间|shí·jiān}？', hu: 'Naponta mennyi ideig futsz?' },
        { zh: '{你|nǐ}{哥哥|gē·ge}{多|duō}{高|gāo}？', hu: 'Milyen magas a bátyád?' },
        { zh: '{你|nǐ}{家|jiā}{离|lí}{这儿|zhèr}{多|duō}{远|yuǎn}？', hu: 'Milyen messze laksz innen?' }
      ]
    },
    {
      title: '{起床|qǐ chuáng} · {跑步|pǎo bù}', sub: 'ige + tárgy összetételek',
      pattern: '{起|qǐ}+{床|chuáng} · {跑|pǎo}+{步|bù} · {睡|shuì}+{觉|jiào}',
      body: 'Sok kínai „ige" valójában <b>ige + tárgy</b> összetétel: {起床|qǐ chuáng} „felkel" (szó szerint „felkel az ágyból"), {跑步|pǎo bù} „fut" („lépést fut"), {睡觉|shuì jiào} „alszik", {生病|shēng bìng} „megbetegszik" („betegséget szül"). Ezeknél a két rész szétválhat: időtartam, {了|le} vagy jelző a kettő közé kerül.',
      more: [
        '{睡了八个小时的觉|shuìle bā ge xiǎoshí de jiào} „nyolc órát aludt", {生了一次病|shēngle yí cì bìng} „egyszer beteg volt". Kezdőként elég, ha az ige megismétlésével oldod meg: {跑步跑半个小时|pǎo bù pǎo bàn ge xiǎoshí}.'
      ],
      examples: [
        { zh: '{我|wǒ}{每天|měi·tiān}{六|liù}{点|diǎn}{起床|qǐ chuáng}。', hu: 'Minden nap hatkor kelek.' },
        { zh: '{他|tā}{生病|shēng bìng}{了|le}，{今天|jīn·tiān}{没|méi}{来|lái}。', hu: 'Megbetegedett, ma nem jött el.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{怎么|zěn·me}{了|le}？', hu: 'Mi van veled? Mi történt?' },
    { zh: '{你|nǐ}{是|shì}{不|bu}{是|shì}{生病|shēng bìng}{了|le}？', hu: 'Csak nem lettél beteg?' },
    { zh: '{多|duō}{长|cháng}{时间|shí·jiān}？', hu: 'Mennyi ideig?' },
    { zh: '{你|nǐ}{要|yào}{多|duō}{睡|shuì}{一点儿|yì·diǎnr}。', hu: 'Többet kell aludnod.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{每|měi}', pinyin: 'měi', hu: 'minden' },
        { zh: '{起床|qǐ chuáng}', pinyin: 'qǐ chuáng', hu: 'felkelni' },
        { zh: '{跑步|pǎo bù}', pinyin: 'pǎo bù', hu: 'futni' },
        { zh: '{早上|zǎo·shang}', pinyin: 'zǎoshang', hu: 'reggel' },
        { zh: '{小时|xiǎo·shí}', pinyin: 'xiǎoshí', hu: 'óra (időtartam)' },
        { zh: '{生病|shēng bìng}', pinyin: 'shēng bìng', hu: 'megbetegedni' },
        { zh: '{身体|shēn·tǐ}', pinyin: 'shēntǐ', hu: 'test, egészség' },
        { zh: '{时间|shí·jiān}', pinyin: 'shíjiān', hu: 'idő' },
        { zh: '{高|gāo}', pinyin: 'gāo', hu: 'magas' },
        { zh: '{长|cháng}', pinyin: 'cháng', hu: 'hosszú' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{左右|zuǒ·yòu}', pinyin: 'zuǒyòu', hu: 'körülbelül' },
        { zh: '{为了|wèi·le}', pinyin: 'wèile', hu: 'valamiért, érdekében' },
        { zh: '{等|děng}', pinyin: 'děng', hu: 'várni' },
        { zh: '{远|yuǎn}', pinyin: 'yuǎn', hu: 'messze' }
      ] }
  ],
  culture: [
    { title: 'Reggeli torna a parkban', text: 'Kínai városokban kora reggel a parkok megtelnek: idősebbek tajcsiznak ({太极拳|tàijíquán}), mások tánccsoportokban mozognak zenére, kalligráfiát gyakorolnak vízzel a járdára, vagy együtt énekelnek. Az esti „tér-tánc" ({广场舞|guǎngchǎngwǔ}) a középkorú asszonyok kedvelt közösségi programja.' },
    { title: 'Korán kelő ország', text: 'Kínában a nap korán kezdődik: sok iskolában fél nyolckor már tanítás van, az utcai reggelizőhelyek ({早点|zǎodiǎn}) hajnalban nyitnak. Reggelire gőzölt töltött zsemlét ({包子|bāozi}), rizskását ({粥|zhōu}) vagy sült tésztarudat ({油条|yóutiáo}) esznek, szójatejjel.' }
  ],
  reading: {
    title: '{大卫|Dà·wèi}{的|de}{一|yì}{天|tiān}', titleHu: 'David napja',
    text: [
      { zh: '{大卫|Dà·wèi}{每天|měi·tiān}{早上|zǎo·shang}{六|liù}{点|diǎn}{起床|qǐ chuáng}，{起床|qǐ chuáng}{以后|yǐ·hòu}{去|qù}{跑步|pǎo bù}。', hu: 'David minden reggel hatkor kel, felkelés után futni megy.' },
      { zh: '{他|tā}{每天|měi·tiān}{跑|pǎo}{半|bàn}{个|ge}{小时|xiǎo·shí}。', hu: 'Naponta fél órát fut.' },
      { zh: '{他|tā}{上午|shàng·wǔ}{学习|xué·xí}{三|sān}{个|ge}{小时|xiǎo·shí}{汉语|Hàn·yǔ}，{下午|xià·wǔ}{去|qù}{图书馆|tú·shū·guǎn}{看|kàn}{书|shū}。', hu: 'Délelőtt három órát tanul kínait, délután könyvtárba megy olvasni.', par: true },
      { zh: '{但是|dàn·shì}{他|tā}{晚上|wǎn·shang}{常常|cháng·cháng}{看|kàn}{电视|diàn·shì}{看|kàn}{到|dào}{十二|shí·èr}{点|diǎn}，{每天|měi·tiān}{只|zhǐ}{睡|shuì}{六|liù}{个|ge}{小时|xiǎo·shí}。', hu: 'De este gyakran éjfélig tévézik, és naponta csak hat órát alszik.' },
      { zh: '{安娜|Ān·nà}{觉得|jué·de}{这|zhè}{样|yàng}{对|duì}{身体|shēn·tǐ}{不|bù}{好|hǎo}。', hu: 'Anna szerint ez nem tesz jót az egészségének.', par: true }
    ],
    words: [ { zh: '{只|zhǐ}', hu: 'csak' }, { zh: '{这样|zhè·yàng}', hu: 'így, ez' }, { zh: '{对|duì}', hu: 'számára, -ra/-re' } ],
    questions: [
      { q: 'Mit csinál David felkelés után?', a: 'futni megy', wrong: ['tévét néz', 'könyvtárba megy', 'reggelizik'], why: '{起床以后去跑步|qǐ chuáng yǐhòu qù pǎo bù}.' },
      { q: 'Mennyi ideig tanul délelőtt kínait?', a: 'három órát', wrong: ['fél órát', 'hat órát', 'egy órát'], why: '{学习三个小时汉语|xuéxí sān ge xiǎoshí Hànyǔ}.' },
      { q: 'Miért alszik keveset?', a: 'mert este éjfélig tévézik', wrong: ['mert sokat tanul éjjel', 'mert beteg', 'mert korán kell dolgoznia'], why: '{晚上常常看电视看到十二点|wǎnshang chángcháng kàn diànshì kàn dào shí\'èr diǎn}.' },
      { q: 'Mit gondol erről Anna?', a: 'hogy nem tesz jót az egészségének', wrong: ['hogy így helyes', 'hogy többet kellene futnia', 'hogy kevesebbet kellene tanulnia'], why: '{这样对身体不好|zhèyàng duì shēntǐ bù hǎo}.' }
    ]
  },
  quiz: [
    { q: '„Minden nap futok."', a: '{我|wǒ}{每天|měi·tiān}{都|dōu}{跑步|pǎo bù}。', wrong: ['{我|wǒ}{跑步|pǎo bù}{每天|měi·tiān}{都|dōu}。', '{每|měi}{我|wǒ}{天|tiān}{跑步|pǎo bù}。', '{我|wǒ}{都|dōu}{跑步|pǎo bù}{每天|měi·tiān}。'], why: '{每天|měitiān} + {都|dōu} az ige előtt.', point: 1 },
    { q: '„Mindenkinek van mobilja."', a: '{每|měi}{个|ge}{人|rén}{都|dōu}{有|yǒu}{手机|shǒu·jī}。', wrong: ['{每|měi}{人|rén}{有|yǒu}{都|dōu}{手机|shǒu·jī}。', '{都|dōu}{每|měi}{个|ge}{人|rén}{有|yǒu}{手机|shǒu·jī}。', '{每|měi}{个|ge}{人|rén}{有|yǒu}{手机|shǒu·jī}{都|dōu}。'], why: '{每|měi} + mérőszó + főnév + {都|dōu} + ige.', point: 1 },
    { q: 'Mit jelent: {你是不是生病了|nǐ shì bu shì shēng bìng le}？', a: 'Csak nem lettél beteg?', wrong: ['Beteg voltál?', 'Mikor lettél beteg?', 'Nem vagy beteg.'], why: '{是不是|shì bu shì}: megerősítést kérő kérdés.', point: 2 },
    { q: 'Melyik kérdés hibás?', a: '{你|nǐ}{去|qù}{不|bu}{去|qù}{吗|ma}？', wrong: ['{你|nǐ}{去|qù}{不|bu}{去|qù}？', '{你|nǐ}{去|qù}{吗|ma}？', '{你|nǐ}{是|shì}{不|bu}{是|shì}{要|yào}{去|qù}？'], why: 'Az „ige + {不|bu} + ige" kérdés mellé nincs {吗|ma}.', point: 2 },
    { q: '„Fél órát futok."', a: '{我|wǒ}{跑|pǎo}{半|bàn}{个|ge}{小时|xiǎo·shí}。', wrong: ['{我|wǒ}{半|bàn}{个|ge}{小时|xiǎo·shí}{跑|pǎo}。', '{半|bàn}{个|ge}{小时|xiǎo·shí}{我|wǒ}{跑|pǎo}{了|le}{吗|ma}。', '{我|wǒ}{跑|pǎo}{小时|xiǎo·shí}{半|bàn}{个|ge}。'], why: 'Az időtartam az ige után áll.', point: 3 },
    { q: 'Hová kerül az időpont és hová az időtartam?', a: 'időpont az ige elé, időtartam az ige után', wrong: ['időpont az ige után, időtartam az ige elé', 'mindkettő az ige elé kerül', 'mindkettő a mondat legvégére kerül'], why: '{我六点起床|wǒ liù diǎn qǐ chuáng} · {我睡六个小时|wǒ shuì liù ge xiǎoshí}.', point: 3 },
    { q: '„Két évig tanult kínaiul."', a: '{她|tā}{学|xué}{汉语|Hàn·yǔ}{学|xué}{了|le}{两|liǎng}{年|nián}。', wrong: ['{她|tā}{两|liǎng}{年|nián}{学|xué}{了|le}{汉语|Hàn·yǔ}。', '{她|tā}{学|xué}{了|le}{汉语|Hàn·yǔ}{两|liǎng}{年|nián}{学|xué}。', '{她|tā}{学|xué}{两|liǎng}{年|nián}{了|le}{汉语|Hàn·yǔ}{学|xué}。'], why: 'Tárggyal: az igét megismétlik, az időtartam a második után.', point: 3 },
    { q: 'Hogyan kérdezed: „Milyen magas vagy?"', a: '{你|nǐ}{多|duō}{高|gāo}？', wrong: ['{你|nǐ}{高|gāo}{多|duō}？', '{你|nǐ}{多少|duō·shao}{高|gāo}？', '{你|nǐ}{是|shì}{高|gāo}{吗|ma}{多|duō}？'], why: '{多|duō} + melléknév.', point: 4 },
    { q: 'Mit jelent: {多长时间|duō cháng shíjiān}？', a: 'Mennyi ideig?', wrong: ['Hány óra van?', 'Milyen hosszú?', 'Mikor?'], why: '{多长时间|duō cháng shíjiān} „mennyi idő".', point: 4 },
    { q: 'Mit jelent a {起床|qǐ chuáng}?', a: 'felkelni (az ágyból)', wrong: ['lefeküdni', 'ágyat venni', 'korán kelni'], why: '{起|qǐ} „felkel" + {床|chuáng} „ágy".', point: 5 },
    { q: 'Mit jelent: {他生病了|tā shēng bìng le}。', a: 'Megbetegedett.', wrong: ['Meggyógyult.', 'Orvoshoz ment.', 'Egészséges.'], why: '{生病|shēng bìng} „megbetegszik".', point: 5 },
    { q: 'Mit jelent: {你怎么了|nǐ zěnme le}？', a: 'Mi van veled? Mi történt?', wrong: ['Hányadika van ma?', 'Hogyan csináltad ezt?', 'Hová mész most este?'], why: 'Aggódó kérdés, ha valami nincs rendben.' },
    { q: '„Aludj többet!"', a: '{你|nǐ}{要|yào}{多|duō}{睡|shuì}{一点儿|yì·diǎnr}。', wrong: ['{你|nǐ}{要|yào}{睡|shuì}{多|duō}{一点儿|yì·diǎnr}{了|le}。', '{你|nǐ}{多|duō}{睡|shuì}{要|yào}{一点儿|yì·diǎnr}。', '{一点儿|yì·diǎnr}{你|nǐ}{多|duō}{睡|shuì}{要|yào}。'], why: '{多|duō} + ige + {一点儿|yìdiǎnr} „többet ….".' },
    { q: 'Melyik mondat helyes?', a: '{他|tā}{每|měi}{个|ge}{星期|xīng·qī}{都|dōu}{给|gěi}{妈妈|mā·ma}{打|dǎ}{电话|diàn·huà}。', wrong: ['{他|tā}{每|měi}{星期|xīng·qī}{个|ge}{都|dōu}{打|dǎ}{电话|diàn·huà}。', '{他|tā}{给|gěi}{妈妈|mā·ma}{打|dǎ}{电话|diàn·huà}{每|měi}{个|ge}{星期|xīng·qī}。', '{每|měi}{他|tā}{个|ge}{星期|xīng·qī}{打|dǎ}{电话|diàn·huà}。'], why: '{每个星期|měi ge xīngqī} + {都|dōu} az ige előtt.', point: 1 },
    { q: 'Mit jelent a {小时|xiǎoshí}?', a: 'óra (időtartam)', wrong: ['óra (időpont)', 'perc', 'kis idő'], why: '{两个小时|liǎng ge xiǎoshí} „két órán át"; időpont: {两点|liǎng diǎn}.', point: 3 },
    { q: '{你明天去不去|nǐ míngtiān qù bu qù}？ — igenlő válasz:', a: '{去|qù}。', wrong: ['{不|bu}{去|qù}{吗|ma}。', '{是|shì}{不|bu}{是|shì}。', '{去|qù}{不|bu}{去|qù}。'], why: 'Az igenlő válasz az ige: {去|qù}.', point: 2 }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 2 · 3. LECKE — 的-szerkezet, színek, 一下, oldalak
   ════════════════════════════════════════════════════ */
{
  id: 'l18', no: 18, badge: '3', kicker: 'HSK 2 · 3. lecke', label: 'HSK 2 · 3. lecke',
  title: 'A bal oldali piros az enyém — dolgok azonosítása',
  lead: 'Megmondod, melyik dolog kié (红色的是我的), elhelyezed jobbra-balra, színeket nevezel meg, és udvariasan, „egy kicsit" kérsz valamit (看一下).',
  cando: [
    'A 的 szerkezettel főnév nélkül utalsz egy dologra: 红色的, 我的, 新的.',
    'Színeket mondasz: 红色, 白色, 黑色.',
    'Oldalakat nevezel meg: 左边, 右边, 旁边.',
    'Rövid, udvarias cselekvést kérsz: ige + 一下.'
  ],
  intro: [
    'Ha sok egyforma dolog közül kell kiválasztani egyet — bőröndöket a reptéren, kabátokat a fogason —, nem ismételgeted a főnevet: „a piros", „az enyém", „a bal oldali". A kínai erre a {的|de} szerkezetet használja: {红色的|hóngsè de} „a piros (dolog)".',
    'A lecke másik hasznos eleme az {一下|yíxià}: az ige után téve a cselekvést rövidebbé és udvariasabbá teszi — {看一下|kàn yíxià} „nézd meg (egy pillanatra)".'
  ],
  dialogue: {
    title: 'A csomagszalagnál',
    scene: 'Anna és David a reptéren várják a bőröndjeiket. Sok egyforma bőrönd jön a szalagon.',
    lines: [
      { who: 'David', zh: '{安娜|Ān·nà}，{哪|nǎ}{个|ge}{是|shì}{你|nǐ}{的|de}{箱子|xiāng·zi}？', hu: 'Anna, melyik a bőröndöd?' },
      { who: 'Anna', zh: '{左边|zuǒ·bian}{那|nà}{个|ge}{红色|hóng·sè}{的|de}{是|shì}{我|wǒ}{的|de}。', hu: 'A bal oldali piros az enyém.' },
      { who: 'David', zh: '{这|zhè}{个|ge}{白色|bái·sè}{的|de}{呢|ne}？{是|shì}{不|bu}{是|shì}{你|nǐ}{的|de}？', hu: 'És ez a fehér? Az a tiéd?' },
      { who: 'Anna', zh: '{不|bú}{是|shì}，{那|nà}{是|shì}{别|bié}{人|rén}{的|de}。{你|nǐ}{的|de}{呢|ne}？', hu: 'Nem, az valaki másé. És a tiéd?' },
      { who: 'David', zh: '{我|wǒ}{的|de}{是|shì}{黑色|hēi·sè}{的|de}，{在|zài}{右边|yòu·bian}，{新|xīn}{的|de}{那|nà}{个|ge}。', hu: 'Az enyém fekete, jobbra van, az az új.' },
      { who: 'Anna', zh: '{你|nǐ}{等|děng}{一下|yí·xià}，{我|wǒ}{去|qù}{拿|ná}。', hu: 'Várj egy kicsit, megyek, leveszem.' },
      { who: 'David', zh: '{谢谢|xiè·xie}！{我|wǒ}{看|kàn}{一下|yí·xià}{手机|shǒu·jī}，{王明|Wáng Míng}{可能|kě·néng}{在|zài}{外边|wài·bian}{等|děng}{我们|wǒ·men}。', hu: 'Köszi! Megnézem gyorsan a telefonom, Wang Ming talán kint vár ránk.' }
    ],
    notes: [
      'A {别人|biérén} „más, mások": {别人的|biérén de} „másé".',
      'A {箱子|xiāngzi} „láda, bőrönd". A {拿|ná} „fog, visz, levesz (kézzel)".',
      'A {左边|zuǒbian} és a {右边|yòubian} második szótagja beszédben gyakran semleges: <i>zuǒbian</i>, <i>yòubian</i>.'
    ]
  },
  points: [
    {
      title: '…{的|de}', sub: '„a piros", „az enyém" — főnév nélkül',
      pattern: 'melléknév / névmás / főnév + {的|de}（+ elhagyott főnév）',
      body: 'Ha a helyzetből tudjuk, miről beszélünk, a {的|de} utáni főnév <b>elmaradhat</b>: {红色的(箱子)|hóngsè de (xiāngzi)} „a piros (bőrönd)", {我的(箱子)|wǒ de (xiāngzi)} „az enyém", {新的|xīn de} „az új". A magyar is ezt teszi: „a piros az enyém".',
      more: [
        'Bármilyen jelző után működik: {老师的|lǎoshī de} „a tanáré", {中国的|Zhōngguó de} „a kínai (gyártmányú)", {昨天买的|zuótiān mǎi de} „a tegnap vett".',
        'Kérdés: {哪个是你的|nǎge shì nǐ de}？ „Melyik a tiéd?" — válasz: {红色的是我的|hóngsè de shì wǒ de}.'
      ],
      examples: [
        { zh: '{红色|hóng·sè}{的|de}{是|shì}{我|wǒ}{的|de}。', hu: 'A piros az enyém.' },
        { zh: '{这|zhè}{本|běn}{书|shū}{是|shì}{老师|lǎo·shī}{的|de}。', hu: 'Ez a könyv a tanáré.' },
        { zh: '{我|wǒ}{不|bú}{要|yào}{大|dà}{的|de}，{我|wǒ}{要|yào}{小|xiǎo}{的|de}。', hu: 'Nem a nagyot kérem, hanem a kicsit.' }
      ],
      mistakes: [
        { bad: '{红色|hóng·sè}{是|shì}{我|wǒ}{的|de}。（= a piros az enyém）', good: '{红色|hóng·sè}{的|de}{是|shì}{我|wǒ}{的|de}。', why: 'A {的|de} nélkül a mondat azt jelentené: „a piros szín az enyém".' }
      ]
    },
    {
      title: '{红色|hóngsè} · {白色|báisè} · {黑色|hēisè}', sub: 'színek',
      pattern: 'szín + {色|sè} · {红色|hóng·sè}{的|de} + főnév',
      body: 'A színnevek egy írásjegyből és a {色|sè} „szín" szóból állnak: {红色|hóngsè} „piros", {白色|báisè} „fehér", {黑色|hēisè} „fekete". Jelzőként {的|de}-vel kötjük a főnévhez: {红色的箱子|hóngsè de xiāngzi} „piros bőrönd"; egy szótagú alakjuk közvetlenül is állhat: {红茶|hóngchá} „fekete tea" (szó szerint „vörös tea"!).',
      more: [
        'Kérdés: {什么颜色|shénme yánsè}？ „Milyen színű?" — {你喜欢什么颜色|nǐ xǐhuan shénme yánsè}？',
        'A piros Kínában a szerencse és az ünnep színe (esküvő, újév); a fehér hagyományosan a gyászé.'
      ],
      tables: [
        { caption: 'Színek',
          head: ['Kínaiul', 'Magyarul'],
          rows: [
            ['{红色|hóng·sè}', 'piros'], ['{白色|bái·sè}', 'fehér'], ['{黑色|hēi·sè}', 'fekete'],
            ['{黄色|huáng·sè}', 'sárga'], ['{蓝色|lán·sè}', 'kék'], ['{绿色|lǜ·sè}', 'zöld']
          ] }
      ],
      examples: [
        { zh: '{我|wǒ}{的|de}{箱子|xiāng·zi}{是|shì}{红色|hóng·sè}{的|de}。', hu: 'A bőröndöm piros.' },
        { zh: '{你|nǐ}{喜欢|xǐ·huan}{什么|shén·me}{颜色|yán·sè}？', hu: 'Milyen színt szeretsz?' },
        { zh: '{我|wǒ}{要|yào}{白色|bái·sè}{的|de}。', hu: 'A fehéret kérem.' }
      ]
    },
    {
      title: '{左边|zuǒbian} · {右边|yòubian} · {旁边|pángbiān}', sub: 'bal oldal, jobb oldal, mellett',
      pattern: '(főnév +) {左边|zuǒ·bian} / {右边|yòu·bian} / {旁边|páng·biān}',
      body: 'Az oldalakat a {边|biān} „szél, oldal" szóval képzett helyszavak adják: {左边|zuǒbian} „bal oldal", {右边|yòubian} „jobb oldal", {旁边|pángbiān} „mellett", {外边|wàibian} „kint", {里边|lǐbian} „bent". A HSK 1 helyszavaihoz hasonlóan a főnév után állnak: {银行旁边|yínháng pángbiān} „a bank mellett".',
      more: [
        'Jelzőként a {的|de} köti őket: {左边的箱子|zuǒbian de xiāngzi} „a bal oldali bőrönd", vagy mutató szóval: {左边那个|zuǒbian nàge} „az ott balra".',
        'A {边|biān} helyett {面|miàn} is állhat: {左面|zuǒmiàn}, {外面|wàimiàn} — jelentésük ugyanaz.'
      ],
      examples: [
        { zh: '{左边|zuǒ·bian}{那|nà}{个|ge}{是|shì}{我|wǒ}{的|de}。', hu: 'Az ott balra az enyém.' },
        { zh: '{医院|yī·yuàn}{在|zài}{学校|xué·xiào}{旁边|páng·biān}。', hu: 'A kórház az iskola mellett van.' },
        { zh: '{他|tā}{在|zài}{外边|wài·bian}{等|děng}{我们|wǒ·men}。', hu: 'Kint vár ránk.' }
      ]
    },
    {
      title: 'ige + {一下|yíxià}', sub: 'egy kicsit, egy pillanatra — udvariasan',
      pattern: 'ige + {一下|yí·xià} (+ tárgy)',
      body: 'Az {一下|yíxià} az ige után azt jelzi, hogy a cselekvés <b>rövid, könnyed</b>: {看一下|kàn yíxià} „megnéz egy pillanatra", {等一下|děng yíxià} „vár egy kicsit". Kérésben udvariassá, puhává teszi a mondatot: {你等一下|nǐ děng yíxià} „várj egy kicsit", {请介绍一下|qǐng jièshào yíxià} „kérem, mutassa be (röviden)".',
      more: [
        'Hasonló hatású az ige megkettőzése: {看看|kànkan} = {看一下|kàn yíxià}. Ezt a HSK 2 8. leckéjében veszed részletesen.',
        'Az {一|yī} itt <i>yí</i>, mert a {下|xià} 4. tónusú.'
      ],
      examples: [
        { zh: '{你|nǐ}{等|děng}{一下|yí·xià}。', hu: 'Várj egy kicsit.' },
        { zh: '{我|wǒ}{看|kàn}{一下|yí·xià}{手机|shǒu·jī}。', hu: 'Megnézem gyorsan a telefonom.' },
        { zh: '{请|qǐng}{你|nǐ}{介绍|jiè·shào}{一下|yí·xià}{你|nǐ}{自己|zì·jǐ}。', hu: 'Kérlek, mutatkozz be röviden.' }
      ],
      mistakes: [
        { bad: '{一下|yí·xià}{等|děng}', good: '{等|děng}{一下|yí·xià}', why: 'Az {一下|yíxià} az ige után áll.' }
      ]
    },
    {
      title: '{哪个|nǎge} · {这个|zhège} · {那个|nàge}', sub: 'választás: melyik?',
      pattern: '{哪|nǎ}（+ szám）+ mérőszó + (főnév)？',
      body: 'A {哪|nǎ} „melyik" mérőszóval egy csoportból kérdez rá egyre: {哪个是你的|nǎge shì nǐ de}？ „Melyik a tiéd?", {你要哪件|nǐ yào nǎ jiàn}？ „Melyik ruhát kéred?" A válaszban {这个|zhège} / {那个|nàge}, vagy jelzős {的|de}-szerkezet: {左边那个红色的|zuǒbian nàge hóngsè de} „az ott balra, a piros".',
      examples: [
        { zh: '{哪|nǎ}{个|ge}{是|shì}{你|nǐ}{的|de}{箱子|xiāng·zi}？', hu: 'Melyik a bőröndöd?' },
        { zh: '{你|nǐ}{喜欢|xǐ·huan}{哪|nǎ}{个|ge}？', hu: 'Melyik tetszik?' }
      ]
    }
  ],
  phrases: [
    { zh: '{哪|nǎ}{个|ge}{是|shì}{你|nǐ}{的|de}？', hu: 'Melyik a tiéd?' },
    { zh: '{红色|hóng·sè}{的|de}{是|shì}{我|wǒ}{的|de}。', hu: 'A piros az enyém.' },
    { zh: '{你|nǐ}{等|děng}{一下|yí·xià}。', hu: 'Várj egy kicsit.' },
    { zh: '{什么|shén·me}{颜色|yán·sè}？', hu: 'Milyen színű?' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{左边|zuǒ·bian}', pinyin: 'zuǒbian', hu: 'bal oldal' },
        { zh: '{右边|yòu·bian}', pinyin: 'yòubian', hu: 'jobb oldal' },
        { zh: '{旁边|páng·biān}', pinyin: 'pángbiān', hu: 'mellett' },
        { zh: '{红色|hóng·sè}', pinyin: 'hóngsè', hu: 'piros' },
        { zh: '{白色|bái·sè}', pinyin: 'báisè', hu: 'fehér' },
        { zh: '{黑色|hēi·sè}', pinyin: 'hēisè', hu: 'fekete' },
        { zh: '{颜色|yán·sè}', pinyin: 'yánsè', hu: 'szín' },
        { zh: '{一下|yí·xià}', pinyin: 'yíxià', hu: 'egy kicsit (ige után)' },
        { zh: '{新|xīn}', pinyin: 'xīn', hu: 'új' },
        { zh: '{别人|bié·rén}', pinyin: 'biérén', hu: 'más(ok)' },
        { zh: '{可能|kě·néng}', pinyin: 'kěnéng', hu: 'talán, lehet' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{箱子|xiāng·zi}', pinyin: 'xiāngzi', hu: 'bőrönd, láda' },
        { zh: '{拿|ná}', pinyin: 'ná', hu: 'fog, visz' },
        { zh: '{外边|wài·bian}', pinyin: 'wàibian', hu: 'kint' },
        { zh: '{介绍|jiè·shào}', pinyin: 'jièshào', hu: 'bemutatni' }
      ] }
  ],
  culture: [
    { title: 'A piros szín', text: 'A piros Kínában a szerencse, az öröm és az ünnep színe. Újévkor piros papírra írt jókívánságokat ragasztanak az ajtóra, piros borítékban ({红包|hóngbāo}) adnak pénzt a gyerekeknek, és a menyasszony hagyományosan pirosban esküszik. A tőzsdei grafikonokon Kínában a piros jelzi az emelkedést, a zöld az esést — épp fordítva, mint nálunk.' },
    { title: 'Fekete tea = vörös tea', text: 'Amit mi „fekete teának" hívunk, az kínaiul {红茶|hóngchá} „vörös tea" — a főzet színéről kapta a nevét. A kínai {黑茶|hēichá} „fekete tea" egy másik, erjesztett teafajta (például a pu-erh). Teázóban ezért érdemes pontosan mondani, mit kérsz.' }
  ],
  reading: {
    title: '{在|zài}{机场|jī·chǎng}', titleHu: 'A reptéren',
    text: [
      { zh: '{今天|jīn·tiān}{我|wǒ}{和|hé}{大卫|Dà·wèi}{从|cóng}{上海|Shàng·hǎi}{回|huí}{北京|Běi·jīng}。', hu: 'Ma Daviddel Sanghajból jöttünk vissza Pekingbe.' },
      { zh: '{在|zài}{机场|jī·chǎng}，{有|yǒu}{很|hěn}{多|duō}{箱子|xiāng·zi}，{红色|hóng·sè}{的|de}、{白色|bái·sè}{的|de}、{黑色|hēi·sè}{的|de}……', hu: 'A reptéren rengeteg bőrönd volt: pirosak, fehérek, feketék…' },
      { zh: '{我|wǒ}{的|de}{箱子|xiāng·zi}{是|shì}{红色|hóng·sè}{的|de}，{大卫|Dà·wèi}{的|de}{是|shì}{黑色|hēi·sè}{的|de}。', hu: 'Az én bőröndöm piros, Davidé fekete.', par: true },
      { zh: '{大卫|Dà·wèi}{的|de}{箱子|xiāng·zi}{在|zài}{右边|yòu·bian}，{很|hěn}{新|xīn}，{是|shì}{他|tā}{在|zài}{上海|Shàng·hǎi}{买|mǎi}{的|de}。', hu: 'David bőröndje jobbra volt, egészen új, Sanghajban vette.' },
      { zh: '{王明|Wáng Míng}{在|zài}{外边|wài·bian}{等|děng}{我们|wǒ·men}，{他|tā}{旁边|páng·biān}{是|shì}{他|tā}{的|de}{新|xīn}{车|chē}。', hu: 'Wang Ming kint várt ránk, mellette volt az új autója.', par: true }
    ],
    words: [ { zh: '{从|cóng}', hu: '-ból/-ből, -tól/-től' } ],
    questions: [
      { q: 'Honnan jöttek vissza?', a: 'Sanghajból', wrong: ['Pekingből', 'Amerikából', 'Magyarországról'], why: '{从上海回北京|cóng Shànghǎi huí Běijīng}.' },
      { q: 'Milyen színű David bőröndje?', a: 'fekete', wrong: ['piros', 'fehér', 'kék'], why: '{大卫的是黑色的|Dàwèi de shì hēisè de}.' },
      { q: 'Hol vette David a bőröndjét?', a: 'Sanghajban', wrong: ['Pekingben', 'a reptéren', 'nem derül ki'], why: '{是他在上海买的|shì tā zài Shànghǎi mǎi de}.' },
      { q: 'Mi volt Wang Ming mellett?', a: 'az új autója', wrong: ['egy piros bőrönd', 'David', 'egy taxi'], why: '{他旁边是他的新车|tā pángbiān shì tā de xīn chē}.' }
    ]
  },
  quiz: [
    { q: '„A piros az enyém."', a: '{红色|hóng·sè}{的|de}{是|shì}{我|wǒ}{的|de}。', wrong: ['{红色|hóng·sè}{是|shì}{我|wǒ}{的|de}{的|de}。', '{我|wǒ}{的|de}{是|shì}{红色|hóng·sè}{吗|ma}。', '{的|de}{红色|hóng·sè}{是|shì}{我|wǒ}。'], why: 'Melléknév + {的|de}: „a piros (dolog)".', point: 1 },
    { q: 'Mit jelent: {这本书是老师的|zhè běn shū shì lǎoshī de}。', a: 'Ez a könyv a tanáré.', wrong: ['Ez a tanár könyve?', 'A tanár ezt a könyvet írta.', 'Ez a tanárnak szóló könyv.'], why: '{老师的|lǎoshī de} „a tanáré".', point: 1 },
    { q: '„Nem a nagyot kérem, hanem a kicsit."', a: '{我|wǒ}{不|bú}{要|yào}{大|dà}{的|de}，{我|wǒ}{要|yào}{小|xiǎo}{的|de}。', wrong: ['{我|wǒ}{不|bú}{要|yào}{大|dà}，{我|wǒ}{要|yào}{小|xiǎo}。', '{我|wǒ}{要|yào}{不|bú}{大|dà}{的|de}{小|xiǎo}{的|de}。', '{大|dà}{的|de}{我|wǒ}{不|bù}，{小|xiǎo}{的|de}{要|yào}。'], why: 'A főnév elhagyható, a {的|de} nem.', point: 1 },
    { q: 'Mit jelent a {黑色|hēisè}?', a: 'fekete', wrong: ['fehér', 'piros', 'sötétkék'], why: '{黑|hēi} „fekete" + {色|sè} „szín".', point: 2 },
    { q: 'Hogyan kérdezed: „Milyen színű?"', a: '{什么|shén·me}{颜色|yán·sè}？', wrong: ['{哪|nǎ}{色|sè}？', '{颜色|yán·sè}{怎么|zěn·me}？', '{多少|duō·shao}{颜色|yán·sè}？'], why: '{什么颜色|shénme yánsè}.', point: 2 },
    { q: 'Mit jelent kínaiul a {红茶|hóngchá}?', a: 'fekete tea (szó szerint „vörös tea")', wrong: ['vörösbor (szó szerint „piros ital")', 'zöld tea (szó szerint „piros levél")', 'gyümölcstea (szó szerint „piros gyümölcs")'], why: 'A főzet színéről kapta a nevét.', point: 2 },
    { q: '„a bank mellett"', a: '{银行|yín·háng}{旁边|páng·biān}', wrong: ['{旁边|páng·biān}{银行|yín·háng}', '{银行|yín·háng}{的|de}{旁|páng}', '{在|zài}{旁边|páng·biān}{的|de}{银行|yín·háng}{里|li}'], why: 'Főnév + helyszó.', point: 3 },
    { q: 'Mit jelent a {右边|yòubian}?', a: 'jobb oldal', wrong: ['bal oldal', 'mellett', 'kint'], why: '{左边|zuǒbian} bal · {右边|yòubian} jobb.', point: 3 },
    { q: '„az ott balra (az a bal oldali)"', a: '{左边|zuǒ·bian}{那|nà}{个|ge}', wrong: ['{那|nà}{个|ge}{左|zuǒ}', '{左|zuǒ}{那|nà}{边|biān}{个|ge}', '{边|biān}{左|zuǒ}{那|nà}{个|ge}'], why: 'Hely + mutató szó + mérőszó.', point: 3 },
    { q: '„Várj egy kicsit."', a: '{你|nǐ}{等|děng}{一下|yí·xià}。', wrong: ['{你|nǐ}{一下|yí·xià}{等|děng}。', '{等|děng}{你|nǐ}{一下|yí·xià}{吧|ba}{吗|ma}。', '{一下|yí·xià}{你|nǐ}{等|děng}。'], why: 'Ige + {一下|yíxià}.', point: 4 },
    { q: 'Mit tesz hozzá az {一下|yíxià} a {看一下|kàn yíxià} kifejezéshez?', a: 'rövidebbé, udvariasabbá teszi: „megnéz egy pillanatra"', wrong: ['múlt időt ad: „megnézte"', 'egyszeri alkalmat számol: „egyszer nézte"', 'tagadást ad: „nem nézi meg"'], why: 'Az {一下|yíxià} rövid, könnyed cselekvést jelöl.', point: 4 },
    { q: 'Hogyan ejted az {一|yī}-t az {一下|yíxià} kifejezésben?', a: 'yí', wrong: ['yī', 'yì', 'yǐ'], why: 'A {下|xià} 4. tónusú: előtte <i>yí</i>.', point: 4 },
    { q: '„Melyik a bőröndöd?"', a: '{哪|nǎ}{个|ge}{是|shì}{你|nǐ}{的|de}{箱子|xiāng·zi}？', wrong: ['{什么|shén·me}{是|shì}{你|nǐ}{的|de}{箱子|xiāng·zi}？', '{你|nǐ}{的|de}{箱子|xiāng·zi}{是|shì}{哪|nǎ}{吗|ma}？', '{哪|nǎ}{是|shì}{箱子|xiāng·zi}{你|nǐ}？'], why: '{哪|nǎ} + mérőszó: választásra kérdez.', point: 5 },
    { q: 'Mit jelent: {那是别人的|nà shì biérén de}。', a: 'Az valaki másé.', wrong: ['Az a te dolgod.', 'Az senkié.', 'Az mindenkié.'], why: '{别人|biérén} „más(ok)".', point: 1 },
    { q: 'Melyik mondat helyes?', a: '{我|wǒ}{的|de}{箱子|xiāng·zi}{是|shì}{红色|hóng·sè}{的|de}。', wrong: ['{我|wǒ}{的|de}{箱子|xiāng·zi}{很|hěn}{红色|hóng·sè}{的|de}。', '{我|wǒ}{的|de}{箱子|xiāng·zi}{红色|hóng·sè}{是|shì}。', '{我|wǒ}{箱子|xiāng·zi}{是|shì}{的|de}{红色|hóng·sè}。'], why: '„A bőröndöm piros" = „a bőröndöm piros-féle": {是红色的|shì hóngsè de}.', point: 2 },
    { q: 'Mit jelent a {可能|kěnéng}?', a: 'talán, lehet, hogy', wrong: ['biztosan', 'tud, képes', 'soha'], why: '{他可能在外边|tā kěnéng zài wàibian} „talán kint van".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 2 · 4. LECKE — 是…的 (ki?), …的时候, 已经…了, 帮, két tárgy
   ════════════════════════════════════════════════════ */
{
  id: 'l19', no: 19, badge: '4', kicker: 'HSK 2 · 4. lecke', label: 'HSK 2 · 4. lecke',
  title: 'Ki ajánlotta? — segítség és új munka',
  lead: 'Megmondod, ki tett valamit (是张老师介绍的), hogy valami már megtörtént (已经…了), mi volt, amikor… (…的时候), és két tárgyas igékkel beszélsz: 教他英语, 给我一本书.',
  cando: [
    'A 是…的 szerkezettel kiemeled, ki tett valamit.',
    'Időt adsz meg mellékmondattal: …的时候.',
    'Elmondod, hogy valami már megtörtént: 已经…了.',
    'Segítségről beszélsz (帮 + valaki + ige), és két tárgyas igéket használsz: 教, 给, 问, 送.'
  ],
  intro: [
    'Anna munkát talált: hetente angolt tanít egy kínai kisfiúnak. Liu Fang mindent tudni akar — ki segített, mikor kezdte, hogy megy. A beszélgetésből megtanulod, hogyan emeled ki a cselekvőt ({是|shì} … {的|de}), és hogyan mondod, hogy valami <b>már</b> megtörtént.',
    'Új szórendi minta is jön: a „tanít valakinek valamit" típusú igék után előbb a személy, aztán a dolog áll — a magyar ragokat a sorrend pótolja.'
  ],
  dialogue: {
    title: 'Az új munka',
    scene: 'Liu Fang és Anna a könyvtár előtt találkoznak. Liu Fang hallotta, hogy Annának munkája van.',
    lines: [
      { who: 'Liu Fang', zh: '{安娜|Ān·nà}，{听说|tīng·shuō}{你|nǐ}{有|yǒu}{新|xīn}{工作|gōng·zuò}{了|le}？', hu: 'Anna, hallom, új munkád van?' },
      { who: 'Anna', zh: '{对|duì}，{我|wǒ}{每|měi}{个|ge}{星期|xīng·qī}{教|jiāo}{一|yí}{个|ge}{孩子|hái·zi}{英语|Yīng·yǔ}。', hu: 'Igen, hetente angolt tanítok egy gyereknek.' },
      { who: 'Liu Fang', zh: '{这|zhè}{个|ge}{工作|gōng·zuò}{是|shì}{谁|shéi}{帮|bāng}{你|nǐ}{找|zhǎo}{的|de}？', hu: 'Ki segített megtalálni ezt a munkát?' },
      { who: 'Anna', zh: '{是|shì}{张|Zhāng}{老师|lǎo·shī}{介绍|jiè·shào}{的|de}。{孩子|hái·zi}{的|de}{妈妈|mā·ma}{是|shì}{她|tā}{的|de}{朋友|péng·you}。', hu: 'Zhang tanárnő ajánlott be. A gyerek anyja a barátnője.' },
      { who: 'Liu Fang', zh: '{你|nǐ}{是|shì}{什么|shén·me}{时候|shí·hou}{开始|kāi·shǐ}{的|de}？', hu: 'Mikor kezdted?' },
      { who: 'Anna', zh: '{上|shàng}{个|ge}{月|yuè}。{我|wǒ}{已经|yǐ·jīng}{去|qù}{了|le}{四|sì}{次|cì}{了|le}。', hu: 'Múlt hónapban. Már négyszer voltam ott.' },
      { who: 'Liu Fang', zh: '{孩子|hái·zi}{喜欢|xǐ·huan}{你|nǐ}{吗|ma}？', hu: 'Kedvel téged a gyerek?' },
      { who: 'Anna', zh: '{我|wǒ}{第一|dì·yī}{次|cì}{去|qù}{的|de}{时候|shí·hou}，{他|tā}{不|bù}{想|xiǎng}{说|shuō}{话|huà}。{现在|xiàn·zài}{我们|wǒ·men}{已经|yǐ·jīng}{是|shì}{好|hǎo}{朋友|péng·you}{了|le}！', hu: 'Amikor először mentem, nem akart beszélni. Most már jó barátok vagyunk!' }
    ],
    notes: [
      'A {听说|tīngshuō} „úgy hallottam" a mondat elején áll: {听说你有新工作了|tīngshuō nǐ yǒu xīn gōngzuò le} „hallom, új munkád van".',
      'A {次|cì} „alkalom, -szor": {四次|sì cì} „négyszer", {第一次|dì-yī cì} „első alkalommal, először".',
      'A {开始|kāishǐ} „kezd, elkezdődik": {我是上个月开始的|wǒ shì shàng ge yuè kāishǐ de} „a múlt hónapban kezdtem".'
    ]
  },
  points: [
    {
      title: '{是|shì} … {的|de}', sub: 'ki tette? — a cselekvő kiemelése',
      pattern: '(A +) {是|shì} + ki + ige + {的|de}',
      body: 'A HSK 1 15. leckéjében a {是|shì} … {的|de} egy már megtörtént dolog körülményeit emelte ki: mikor, hol, hogyan. Ugyanígy kiemelheted azt is, <b>ki</b> tette: {这个工作是张老师介绍的|zhège gōngzuò shì Zhāng lǎoshī jièshào de} „ezt a munkát Zhang tanárnő ajánlotta", {这个菜是我妈妈做的|zhège cài shì wǒ māma zuò de} „ezt az ételt anyám főzte".',
      more: [
        'Kérdés: {这是谁做的|zhè shì shéi zuò de}？ „Ki csinálta ezt?" Tagadás: {不是我做的|bú shì wǒ zuò de} „nem én csináltam".',
        'A {是|shì} élőszóban gyakran elmarad, a {的|de} viszont nem: {张老师介绍的|Zhāng lǎoshī jièshào de}.'
      ],
      tables: [
        { caption: 'Mit emel ki a {是|shì} … {的|de}?',
          head: ['Kérdés', 'Példa'],
          rows: [
            ['mikor?', '{我|wǒ}{是|shì}{上|shàng}{个|ge}{月|yuè}{开始|kāi·shǐ}{的|de}。'],
            ['hol?', '{这|zhè}{件|jiàn}{衣服|yī·fu}{是|shì}{在|zài}{上海|Shàng·hǎi}{买|mǎi}{的|de}。'],
            ['hogyan?', '{我|wǒ}{是|shì}{坐|zuò}{飞机|fēi·jī}{来|lái}{的|de}。'],
            ['ki?', '{这|zhè}{个|ge}{菜|cài}{是|shì}{我|wǒ}{妈妈|mā·ma}{做|zuò}{的|de}。']
          ] }
      ],
      examples: [
        { zh: '{这|zhè}{个|ge}{工作|gōng·zuò}{是|shì}{张|Zhāng}{老师|lǎo·shī}{介绍|jiè·shào}{的|de}。', hu: 'Ezt a munkát Zhang tanárnő ajánlotta.' },
        { zh: '{这|zhè}{是|shì}{谁|shéi}{做|zuò}{的|de}？', hu: 'Ki csinálta ezt?' },
        { zh: '{不|bú}{是|shì}{我|wǒ}{说|shuō}{的|de}。', hu: 'Nem én mondtam.' }
      ],
      mistakes: [
        { bad: '{这|zhè}{个|ge}{菜|cài}{我|wǒ}{妈妈|mā·ma}{做|zuò}{的|de}{是|shì}。', good: '{这|zhè}{个|ge}{菜|cài}{是|shì}{我|wǒ}{妈妈|mā·ma}{做|zuò}{的|de}。', why: 'A {是|shì} a kiemelt rész elé, a {的|de} az ige után kerül.' }
      ]
    },
    {
      title: '…{的时候|de shíhou}', sub: 'amikor …',
      pattern: 'mellékmondat + {的时候|de shí·hou}，főmondat',
      body: 'A magyar „amikor" a mellékmondat elején áll; a kínai {的时候|de shíhou} (szó szerint „…-nak az ideje") a mellékmondat <b>végére</b> kerül, és az egész a főmondat <b>elé</b>: {我第一次去的时候，他不想说话|wǒ dì-yī cì qù de shíhou, tā bù xiǎng shuō huà} „amikor először mentem, nem akart beszélni".',
      more: [
        'Melléknévvel is: {我小的时候|wǒ xiǎo de shíhou} „kiskoromban", {忙的时候|máng de shíhou} „amikor sok a dolgom".',
        'Az alany előtte is állhat, utána is: {吃饭的时候，不要看手机|chī fàn de shíhou, bú yào kàn shǒujī} — itt mindenkire vonatkozik.'
      ],
      examples: [
        { zh: '{我|wǒ}{第一|dì·yī}{次|cì}{去|qù}{的|de}{时候|shí·hou}，{他|tā}{不|bù}{想|xiǎng}{说|shuō}{话|huà}。', hu: 'Amikor először mentem, nem akart beszélni.' },
        { zh: '{吃|chī}{饭|fàn}{的|de}{时候|shí·hou}，{不要|bú yào}{看|kàn}{手机|shǒu·jī}。', hu: 'Evés közben ne nézd a telefont!' },
        { zh: '{我|wǒ}{小|xiǎo}{的|de}{时候|shí·hou}，{很|hěn}{喜欢|xǐ·huan}{唱|chàng}{歌|gē}。', hu: 'Kiskoromban nagyon szerettem énekelni.' }
      ],
      mistakes: [
        { bad: '{的|de}{时候|shí·hou}{我|wǒ}{吃|chī}{饭|fàn}，……', good: '{我|wǒ}{吃|chī}{饭|fàn}{的|de}{时候|shí·hou}，……', why: 'A {的时候|de shíhou} a mellékmondat végére kerül.' }
      ]
    },
    {
      title: '{已经|yǐjīng} … {了|le}', sub: 'már — megtörtént, elérte',
      pattern: 'A + {已经|yǐ·jīng} + ige / állítmány + {了|le}',
      body: 'Az {已经|yǐjīng} „már" azt jelzi, hogy valami megtörtént, vagy elért egy pontot. A mondat végére szinte mindig {了|le} kerül: {我已经吃饭了|wǒ yǐjīng chī fàn le} „már ettem", {他已经二十岁了|tā yǐjīng èrshí suì le} „már húszéves", {我们已经是好朋友了|wǒmen yǐjīng shì hǎo péngyou le} „már jó barátok vagyunk".',
      more: [
        'Időtartammal vagy számmal: {我已经去了四次了|wǒ yǐjīng qùle sì cì le} „már négyszer voltam ott", {我已经学了两年了|wǒ yǐjīng xuéle liǎng nián le} „már két éve tanulom" — a két {了|le} azt jelzi, hogy a dolog még tart.',
        'A tagadó párja „még nem": {还没|hái méi} … {呢|ne} — ezt a HSK 2 14. leckéjében tanulod.'
      ],
      examples: [
        { zh: '{我|wǒ}{已经|yǐ·jīng}{去|qù}{了|le}{四|sì}{次|cì}{了|le}。', hu: 'Már négyszer voltam ott.' },
        { zh: '{他|tā}{已经|yǐ·jīng}{回|huí}{家|jiā}{了|le}。', hu: 'Már hazament.' },
        { zh: '{现在|xiàn·zài}{我们|wǒ·men}{已经|yǐ·jīng}{是|shì}{好|hǎo}{朋友|péng·you}{了|le}。', hu: 'Most már jó barátok vagyunk.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{已经|yǐ·jīng}{吃|chī}{饭|fàn}。', good: '{我|wǒ}{已经|yǐ·jīng}{吃|chī}{饭|fàn}{了|le}。', why: 'Az {已经|yǐjīng} mellé a mondat végére {了|le} kell.' }
      ]
    },
    {
      title: '{帮|bāng} + valaki + ige', sub: 'segít valakinek valamiben',
      pattern: 'A + {帮|bāng} + valaki + ige (+ tárgy)',
      body: 'A {帮|bāng} „segít" után az áll, akinek segítünk, majd az, amiben: {谁帮你找的|shéi bāng nǐ zhǎo de}？ „ki segített megtalálni?", {我帮你买吧|wǒ bāng nǐ mǎi ba} „majd én megveszem neked". Gyakran azt jelenti: „megteszem helyetted".',
      more: [
        'A {帮忙|bāng máng} „segít, besegít" tárgy nélkül áll: {你能帮忙吗|nǐ néng bāng máng ma}？ „Tudsz segíteni?" A {帮|bāng} után viszont mindig ott a személy.',
        'Nincs {给|gěi}: „segítek neked" = {我帮你|wǒ bāng nǐ}.'
      ],
      examples: [
        { zh: '{你|nǐ}{能|néng}{帮|bāng}{我|wǒ}{拿|ná}{一下|yí·xià}{箱子|xiāng·zi}{吗|ma}？', hu: 'Segítenél egy kicsit a bőrönddel?' },
        { zh: '{我|wǒ}{帮|bāng}{你|nǐ}{买|mǎi}{吧|ba}。', hu: 'Majd én megveszem neked.' },
        { zh: '{这|zhè}{个|ge}{工作|gōng·zuò}{是|shì}{张|Zhāng}{老师|lǎo·shī}{帮|bāng}{我|wǒ}{找|zhǎo}{的|de}。', hu: 'Ezt a munkát Zhang tanárnő segített megtalálni.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{给|gěi}{你|nǐ}{帮|bāng}。', good: '{我|wǒ}{帮|bāng}{你|nǐ}。', why: 'A {帮|bāng} közvetlenül a személy elé kerül.' }
      ]
    },
    {
      title: '{教|jiāo} · {给|gěi} · {问|wèn} · {送|sòng}', sub: 'két tárgy: kinek + mit',
      pattern: 'A + ige + személy + dolog',
      body: 'Néhány ige után két tárgy áll: előbb a <b>személy</b> (kinek, kitől), aztán a <b>dolog</b> (mit): {我教他英语|wǒ jiāo tā Yīngyǔ} „angolt tanítok neki", {他给我一本书|tā gěi wǒ yì běn shū} „ad nekem egy könyvet", {我问你一个问题|wǒ wèn nǐ yí ge wèntí} „kérdezek tőled valamit". A magyar ragokat (-nak, -tól) a sorrend pótolja.',
      more: [
        'A {介绍|jièshào} „bemutat" nem ilyen: a személy {给|gěi}-vel elé kerül: {我给你介绍一下|wǒ gěi nǐ jièshào yíxià} „hadd mutassak be neked valakit".',
        'A {送|sòng} „ajándékoz; elkísér": {她送我一个礼物|tā sòng wǒ yí ge lǐwù} „ajándékot adott nekem".'
      ],
      tables: [
        { caption: 'Két tárgy: kinek + mit',
          head: ['Ige', 'Példa', 'Jelentés'],
          rows: [
            ['{教|jiāo}', '{我|wǒ}{教|jiāo}{他|tā}{英语|Yīng·yǔ}。', 'Angolt tanítok neki.'],
            ['{给|gěi}', '{他|tā}{给|gěi}{我|wǒ}{一|yì}{本|běn}{书|shū}。', 'Ad nekem egy könyvet.'],
            ['{问|wèn}', '{我|wǒ}{问|wèn}{你|nǐ}{一|yí}{个|ge}{问题|wèn·tí}。', 'Kérdezek tőled valamit.'],
            ['{送|sòng}', '{她|tā}{送|sòng}{我|wǒ}{一|yí}{个|ge}{礼物|lǐ·wù}。', 'Ajándékot ad nekem.']
          ] }
      ],
      examples: [
        { zh: '{王|Wáng}{老师|lǎo·shī}{教|jiāo}{我们|wǒ·men}{汉语|Hàn·yǔ}。', hu: 'Wang tanár kínait tanít nekünk.' },
        { zh: '{我|wǒ}{给|gěi}{你|nǐ}{介绍|jiè·shào}{一下|yí·xià}，{这|zhè}{是|shì}{我|wǒ}{朋友|péng·you}{刘芳|Liú Fāng}。', hu: 'Hadd mutassam be: ő a barátnőm, Liu Fang.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{教|jiāo}{英语|Yīng·yǔ}{他|tā}。', good: '{我|wǒ}{教|jiāo}{他|tā}{英语|Yīng·yǔ}。', why: 'Előbb a személy, aztán a dolog.' }
      ]
    }
  ],
  phrases: [
    { zh: '{听说|tīng·shuō}……', hu: 'Úgy hallottam, …' },
    { zh: '{这|zhè}{是|shì}{谁|shéi}{做|zuò}{的|de}？', hu: 'Ki csinálta ezt?' },
    { zh: '{你|nǐ}{能|néng}{帮|bāng}{我|wǒ}{一下|yí·xià}{吗|ma}？', hu: 'Tudnál segíteni egy kicsit?' },
    { zh: '{我|wǒ}{给|gěi}{你|nǐ}{介绍|jiè·shào}{一下|yí·xià}。', hu: 'Hadd mutassak be (valakit).' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{听说|tīng·shuō}', pinyin: 'tīngshuō', hu: 'úgy hallottam' },
        { zh: '{教|jiāo}', pinyin: 'jiāo', hu: 'tanítani' },
        { zh: '{孩子|hái·zi}', pinyin: 'háizi', hu: 'gyerek' },
        { zh: '{英语|Yīng·yǔ}', pinyin: 'Yīngyǔ', hu: 'angol nyelv' },
        { zh: '{帮|bāng}', pinyin: 'bāng', hu: 'segíteni' },
        { zh: '{已经|yǐ·jīng}', pinyin: 'yǐjīng', hu: 'már' },
        { zh: '{开始|kāi·shǐ}', pinyin: 'kāishǐ', hu: 'kezdeni, kezdődik' },
        { zh: '{次|cì}', pinyin: 'cì', hu: 'alkalom, -szor' },
        { zh: '{问|wèn}', pinyin: 'wèn', hu: 'kérdezni' },
        { zh: '{问题|wèn·tí}', pinyin: 'wèntí', hu: 'kérdés, probléma' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{帮忙|bāng máng}', pinyin: 'bāng máng', hu: 'segíteni, besegíteni' },
        { zh: '{说话|shuō huà}', pinyin: 'shuō huà', hu: 'beszélni' },
        { zh: '{唱歌|chàng gē}', pinyin: 'chàng gē', hu: 'énekelni' },
        { zh: '{礼物|lǐ·wù}', pinyin: 'lǐwù', hu: 'ajándék' }
      ] }
  ],
  culture: [
    { title: 'Ismeretségek', text: 'Kínában sok minden ismeretségen keresztül megy: munkát, lakást, jó orvost gyakran egy barát vagy tanár ajánlásával talál az ember. Ezt a kapcsolati hálót {关系|guānxi} néven emlegetik. Aki segített, annak illik később viszonozni — egy vacsorával, egy szívességgel.' },
    { title: 'Magántanárok', text: 'A kínai szülők rengeteget áldoznak a gyerekek tanulására: hétvégén és este különórák, magántanárok ({家教|jiājiào}). Sok külföldi diák angolt tanít — így egy kínai családot közelről is megismerhet, és közben a kínai nyelvtudása is fejlődik.' }
  ],
  reading: {
    title: '{安娜|Ān·nà}{的|de}{新|xīn}{工作|gōng·zuò}', titleHu: 'Anna új munkája',
    text: [
      { zh: '{安娜|Ān·nà}{上|shàng}{个|ge}{月|yuè}{开始|kāi·shǐ}{教|jiāo}{一|yí}{个|ge}{中国|Zhōng·guó}{孩子|hái·zi}{英语|Yīng·yǔ}。', hu: 'Anna a múlt hónapban kezdett angolt tanítani egy kínai gyereknek.' },
      { zh: '{这|zhè}{个|ge}{工作|gōng·zuò}{是|shì}{张|Zhāng}{老师|lǎo·shī}{帮|bāng}{她|tā}{介绍|jiè·shào}{的|de}。{孩子|hái·zi}{叫|jiào}{乐乐|Lè·le}，{今年|jīn·nián}{八|bā}{岁|suì}。', hu: 'Ezt a munkát Zhang tanárnő közvetítette neki. A gyereket Lelének hívják, idén nyolcéves.' },
      { zh: '{安娜|Ān·nà}{第一|dì·yī}{次|cì}{去|qù}{他|tā}{家|jiā}{的|de}{时候|shí·hou}，{乐乐|Lè·le}{不|bù}{想|xiǎng}{说|shuō}{话|huà}。', hu: 'Amikor Anna először ment hozzájuk, Lele nem akart beszélni.', par: true },
      { zh: '{现在|xiàn·zài}{他|tā}{已经|yǐ·jīng}{会|huì}{说|shuō}{很|hěn}{多|duō}{英语|Yīng·yǔ}{了|le}。', hu: 'Most már sokat tud angolul.' },
      { zh: '{乐乐|Lè·le}{也|yě}{教|jiāo}{安娜|Ān·nà}{唱|chàng}{中国|Zhōng·guó}{歌|gē}。', hu: 'Lele pedig kínai dalokra tanítja Annát.', par: true }
    ],
    words: [ { zh: '{乐乐|Lè·le}', hu: 'Lele (becenév)' }, { zh: '{歌|gē}', hu: 'dal' } ],
    questions: [
      { q: 'Mit tanít Anna?', a: 'angolt egy kínai gyereknek', wrong: ['kínait egy magyar gyereknek', 'magyart egy kínai diáknak', 'zenét egy óvodában'], why: '{教一个中国孩子英语|jiāo yí ge Zhōngguó háizi Yīngyǔ}.' },
      { q: 'Ki közvetítette a munkát?', a: 'Zhang tanárnő', wrong: ['Wang Ming', 'Liu Fang', 'a gyerek apja'], why: '{是张老师帮她介绍的|shì Zhāng lǎoshī bāng tā jièshào de}.' },
      { q: 'Milyen volt Lele az első alkalommal?', a: 'nem akart beszélni', wrong: ['sokat nevetett', 'jól beszélt angolul', 'beteg volt'], why: '{乐乐不想说话|Lèle bù xiǎng shuō huà}.' },
      { q: 'Mire tanítja Lele Annát?', a: 'kínai dalokra', wrong: ['kínai írásjegyekre', 'főzni', 'kínai sakkra'], why: '{教安娜唱中国歌|jiāo Ān\'nà chàng Zhōngguó gē}.' }
    ]
  },
  quiz: [
    { q: '„Ezt az ételt anyám főzte."', a: '{这|zhè}{个|ge}{菜|cài}{是|shì}{我|wǒ}{妈妈|mā·ma}{做|zuò}{的|de}。', wrong: ['{这|zhè}{个|ge}{菜|cài}{我|wǒ}{妈妈|mā·ma}{是|shì}{做|zuò}{了|le}。', '{这|zhè}{个|ge}{菜|cài}{是|shì}{做|zuò}{我|wǒ}{妈妈|mā·ma}{的|de}。', '{我|wǒ}{妈妈|mā·ma}{的|de}{菜|cài}{是|shì}{做|zuò}{吗|ma}。'], why: '{是|shì} + ki + ige + {的|de}.', point: 1 },
    { q: 'Mit kérdez: {这是谁做的|zhè shì shéi zuò de}？', a: 'Ki csinálta ezt?', wrong: ['Mit csinálsz?', 'Mikor csináltad?', 'Kinek csinálod?'], why: '{谁|shéi} + {是|shì} … {的|de}: a cselekvőre kérdez.', point: 1 },
    { q: 'Melyik mondat emeli ki, hogy KI ajánlotta?', a: '{是|shì}{张|Zhāng}{老师|lǎo·shī}{介绍|jiè·shào}{的|de}。', wrong: ['{是|shì}{上|shàng}{个|ge}{月|yuè}{介绍|jiè·shào}{的|de}。', '{是|shì}{在|zài}{学校|xué·xiào}{介绍|jiè·shào}{的|de}。', '{是|shì}{打|dǎ}{电话|diàn·huà}{介绍|jiè·shào}{的|de}。'], why: 'A többi a mikor, hol, hogyan kérdésre felel.', point: 1 },
    { q: '„amikor először mentem"', a: '{我|wǒ}{第一|dì·yī}{次|cì}{去|qù}{的|de}{时候|shí·hou}', wrong: ['{的|de}{时候|shí·hou}{我|wǒ}{第一|dì·yī}{次|cì}{去|qù}', '{我|wǒ}{去|qù}{第一|dì·yī}{次|cì}{时候|shí·hou}{的|de}', '{时候|shí·hou}{我|wǒ}{去|qù}{的|de}{第一|dì·yī}{次|cì}'], why: 'A {的时候|de shíhou} a mellékmondat végére kerül.', point: 2 },
    { q: 'Mit jelent?', zh: '{吃|chī}{饭|fàn}{的|de}{时候|shí·hou}，{不要|bú yào}{看|kàn}{手机|shǒu·jī}。', a: 'Evés közben ne nézd a telefont!', wrong: ['Evés után nézd meg a telefonod!', 'Ne egyél, amikor telefonálsz!', 'Telefonon rendeltem ételt.'], why: '… {的时候|de shíhou} „amikor …".', point: 2 },
    { q: '„kiskoromban"', a: '{我|wǒ}{小|xiǎo}{的|de}{时候|shí·hou}', wrong: ['{的|de}{时候|shí·hou}{我|wǒ}{小|xiǎo}', '{我|wǒ}{时候|shí·hou}{小|xiǎo}{的|de}', '{小|xiǎo}{我|wǒ}{的|de}{时候|shí·hou}'], why: 'Melléknév + {的时候|de shíhou}.', point: 2 },
    { q: '„Már ettem."', a: '{我|wǒ}{已经|yǐ·jīng}{吃|chī}{饭|fàn}{了|le}。', wrong: ['{我|wǒ}{已经|yǐ·jīng}{吃|chī}{饭|fàn}{吗|ma}。', '{我|wǒ}{吃|chī}{饭|fàn}{已经|yǐ·jīng}{了|le}。', '{已经|yǐ·jīng}{了|le}{我|wǒ}{吃|chī}{饭|fàn}。'], why: '{已经|yǐjīng} + ige + {了|le}.', point: 3 },
    { q: 'Mit jelent: {他已经二十岁了|tā yǐjīng èrshí suì le}。', a: 'Már húszéves.', wrong: ['Húsz éve itt él.', 'Húszéves lesz.', 'Húszéves volt.'], why: '{已经|yǐjīng} … {了|le} „már".', point: 3 },
    { q: 'Mi kerül az {已经|yǐjīng}-es mondat végére?', a: '{了|le}', wrong: ['{吗|ma}', '{的|de}', '{呢|ne}'], why: '{已经|yǐjīng} … {了|le}.', point: 3 },
    { q: 'Mit jelent: {我已经去了四次了|wǒ yǐjīng qùle sì cì le}。', a: 'Már négyszer voltam ott.', wrong: ['Négy napja vagyok ott.', 'Négykor indulok oda.', 'Négy hónapig voltam ott.'], why: '{次|cì} „-szor, alkalom".', point: 3 },
    { q: '„Segítek neked."', a: '{我|wǒ}{帮|bāng}{你|nǐ}。', wrong: ['{我|wǒ}{给|gěi}{你|nǐ}{帮|bāng}。', '{我|wǒ}{帮|bāng}{给|gěi}{你|nǐ}。', '{你|nǐ}{帮|bāng}{我|wǒ}{给|gěi}。'], why: 'A {帮|bāng} után közvetlenül a személy áll.', point: 4 },
    { q: 'Mit jelent: {你能帮我拿一下吗|nǐ néng bāng wǒ ná yíxià ma}？', a: 'Megfognád nekem egy kicsit?', wrong: ['Odaadod nekem egy percre?', 'Megmutatod nekem egy kicsit?', 'Megvárnál itt egy kicsit?'], why: '{帮|bāng} + {我|wǒ} + {拿|ná}: „segíts fogni / vinni".', point: 4 },
    { q: '„Angolt tanítok neki."', a: '{我|wǒ}{教|jiāo}{他|tā}{英语|Yīng·yǔ}。', wrong: ['{我|wǒ}{教|jiāo}{英语|Yīng·yǔ}{他|tā}。', '{我|wǒ}{给|gěi}{他|tā}{英语|Yīng·yǔ}{教|jiāo}{了|le}。', '{他|tā}{英语|Yīng·yǔ}{我|wǒ}{教|jiāo}{吗|ma}。'], why: 'Ige + személy + dolog.', point: 5 },
    { q: '„Kérdezek tőled valamit."', a: '{我|wǒ}{问|wèn}{你|nǐ}{一|yí}{个|ge}{问题|wèn·tí}。', wrong: ['{我|wǒ}{问|wèn}{一|yí}{个|ge}{问题|wèn·tí}{你|nǐ}。', '{我|wǒ}{给|gěi}{你|nǐ}{问|wèn}{问题|wèn·tí}{一|yí}{个|ge}。', '{你|nǐ}{我|wǒ}{问|wèn}{一|yí}{个|ge}{问题|wèn·tí}。'], why: 'Ige + személy + dolog.', point: 5 },
    { q: '„Hadd mutassak be (neked valakit)."', a: '{我|wǒ}{给|gěi}{你|nǐ}{介绍|jiè·shào}{一下|yí·xià}。', wrong: ['{我|wǒ}{介绍|jiè·shào}{你|nǐ}{一下|yí·xià}{给|gěi}。', '{我|wǒ}{介绍|jiè·shào}{给|gěi}{一下|yí·xià}{你|nǐ}。', '{给|gěi}{我|wǒ}{介绍|jiè·shào}{你|nǐ}{一下|yí·xià}。'], why: 'A {介绍|jièshào} elé {给|gěi} + személy kerül.', point: 5 },
    { q: 'Mit jelent a {听说|tīngshuō}?', a: 'úgy hallottam, hogy', wrong: ['figyelj rám, kérlek', 'zenét hallgatni', 'hangosan beszélni'], why: '{听说你有新工作了|tīngshuō nǐ yǒu xīn gōngzuò le} „hallom, új munkád van".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 2 · 5. LECKE — 还, 就, 千, 有点儿 / 一点儿, 件 · 条 · 双
   ════════════════════════════════════════════════════ */
{
  id: 'l20', no: 20, badge: '5', kicker: 'HSK 2 · 5. lecke', label: 'HSK 2 · 5. lecke',
  title: 'Kicsit olcsóbban? — ruhavásárlás',
  lead: 'Ruhát veszel: árat kérdezel ezres nagyságrendben (一千二百块), alkudsz (能便宜一点儿吗？), panaszkodsz (有点儿贵), és még valamit kérsz (我还想买…).',
  cando: [
    'Még valamit kérsz vagy hozzáteszel: 还 + ige.',
    'Következményt vagy korai időpontot fejezel ki a 就 szóval.',
    'Ezres számokat mondasz: 一千二百, 一千零五十.',
    'Megkülönbözteted: 有点儿贵 (kissé drága) — 便宜一点儿 (kicsit olcsóbban).'
  ],
  intro: [
    'Közeleg a tél, Anna kabátot vesz egy ruhavásáron. Megtanulod, hogyan kérdezel árat, hogyan alkudsz udvariasan, és hogyan mondod az ezres összegeket.',
    'Két kis szó sokat dolgozik ebben a leckében: a {还|hái} „még, ráadásul" és a {就|jiù} „akkor; már". Mindkettő az ige (vagy a segédige) elé kerül.'
  ],
  dialogue: {
    title: 'A ruhavásáron',
    scene: 'Anna és Liu Fang egy ruhavásáron. Anna télikabátot keres.',
    lines: [
      { who: 'Eladó', zh: '{你|nǐ}{好|hǎo}，{你|nǐ}{想|xiǎng}{买|mǎi}{什么|shén·me}？', hu: 'Jó napot, mit szeretne venni?' },
      { who: 'Anna', zh: '{我|wǒ}{想|xiǎng}{买|mǎi}{一|yí}{件|jiàn}{大衣|dà·yī}。{这|zhè}{件|jiàn}{红色|hóng·sè}{的|de}{多少|duō·shao}{钱|qián}？', hu: 'Egy kabátot szeretnék venni. Mennyibe kerül ez a piros?' },
      { who: 'Eladó', zh: '{一千|yì·qiān}{二百|èr·bǎi}{块|kuài}。{你|nǐ}{可以|kě·yǐ}{试|shì}{一下|yí·xià}。', hu: 'Ezerkétszáz jüan. Felpróbálhatja.' },
      { who: 'Anna', zh: '{有点儿|yǒu·diǎnr}{贵|guì}。{能|néng}{便宜|pián·yi}{一点儿|yì·diǎnr}{吗|ma}？', hu: 'Kicsit drága. Nem lehetne kicsit olcsóbban?' },
      { who: 'Eladó', zh: '{那|nà}{就|jiù}{一千|yì·qiān}{吧|ba}。', hu: 'Akkor legyen ezer.' },
      { who: 'Liu Fang', zh: '{安娜|Ān·nà}，{这|zhè}{件|jiàn}{很|hěn}{漂亮|piào·liang}，{你|nǐ}{喜欢|xǐ·huan}{就|jiù}{买|mǎi}{吧|ba}！', hu: 'Anna, ez nagyon szép, ha tetszik, vedd meg!' },
      { who: 'Anna', zh: '{好|hǎo}，{我|wǒ}{要|yào}{这|zhè}{件|jiàn}。{我|wǒ}{还|hái}{想|xiǎng}{买|mǎi}{一|yì}{双|shuāng}{鞋|xié}。', hu: 'Jó, ezt kérem. Még egy pár cipőt is szeretnék venni.' },
      { who: 'Eladó', zh: '{鞋|xié}{在|zài}{右边|yòu·bian}，{你们|nǐ·men}{去|qù}{看|kàn}{一下|yí·xià}{吧|ba}。', hu: 'A cipők jobbra vannak, nézzenek körül.' }
    ],
    notes: [
      'A {大衣|dàyī} „kabát (hosszabb, télikabát)". A {漂亮|piàoliang} „szép, csinos".',
      'A {那就|nà jiù} … {吧|ba} „akkor legyen …" az alku végén gyakori: a {就|jiù} itt „akkor".',
      'Az eladó felé a {你|nǐ} is teljesen rendben van; a {您|nín} idősebbeknek, hivatalos helyzetben jár.'
    ]
  },
  points: [
    {
      title: '{还|hái}', sub: 'még, ráadásul',
      pattern: 'A + {还|hái} + (segédige +) ige',
      body: 'A {还|hái} „még, ráadásul" azt jelzi, hogy ugyanaz a személy <b>még valamit</b> tesz, akar vagy tud: {我还想买一双鞋|wǒ hái xiǎng mǎi yì shuāng xié} „még egy pár cipőt is szeretnék venni", {我还要一杯茶|wǒ hái yào yì bēi chá} „kérek még egy teát". Mindig az ige (vagy a segédige) elé kerül.',
      more: [
        'Boltban, étteremben a szokásos kérdés: {你还要别的吗|nǐ hái yào biéde ma}？ „Kér még valami mást?"',
        'A {还|hái} „még mindig" jelentését a HSK 2 7. leckéjében tanulod.'
      ],
      tables: [
        { caption: '{也|yě} vagy {还|hái}?',
          head: ['', 'Jelentés', 'Példa'],
          rows: [
            ['{也|yě}', 'is (más is ugyanezt)', '{她|tā}{会|huì}{说|shuō}{英语|Yīng·yǔ}，{我|wǒ}{也|yě}{会|huì}。'],
            ['{还|hái}', 'ráadásul (ő még ezt is)', '{她|tā}{会|huì}{说|shuō}{英语|Yīng·yǔ}，{还|hái}{会|huì}{说|shuō}{法语|Fǎ·yǔ}。']
          ] }
      ],
      examples: [
        { zh: '{我|wǒ}{还|hái}{要|yào}{一|yì}{杯|bēi}{茶|chá}。', hu: 'Kérek még egy teát.' },
        { zh: '{你|nǐ}{还|hái}{要|yào}{别|bié}{的|de}{吗|ma}？', hu: 'Kér még valami mást?' },
        { zh: '{他|tā}{会|huì}{说|shuō}{英语|Yīng·yǔ}，{还|hái}{会|huì}{说|shuō}{法语|Fǎ·yǔ}。', hu: 'Tud angolul, ráadásul franciául is.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{想|xiǎng}{买|mǎi}{还|hái}{一|yì}{双|shuāng}{鞋|xié}。', good: '{我|wǒ}{还|hái}{想|xiǎng}{买|mǎi}{一|yì}{双|shuāng}{鞋|xié}。', why: 'A {还|hái} a segédige és az ige elé kerül, nem a tárgy elé.' }
      ]
    },
    {
      title: '{就|jiù}', sub: 'akkor · már (korán) · rögtön',
      pattern: 'feltétel + {就|jiù} + ige · időpont + {就|jiù} + ige + {了|le}',
      body: 'A {就|jiù} mindig az ige előtt áll, és több dolgot jelenthet. (1) <b>Akkor</b>, egy feltétel után: {你喜欢就买吧|nǐ xǐhuan jiù mǎi ba} „ha tetszik, akkor vedd meg", {那就一千吧|nà jiù yìqiān ba} „akkor legyen ezer". (2) <b>Már</b> — korábban, gyorsabban a vártnál: {我七点就起床了|wǒ qī diǎn jiù qǐ chuáng le} „már hétkor felkeltem". (3) <b>Rögtön</b>: {我就来|wǒ jiù lái} „mindjárt jövök".',
      more: [
        'A „már (korán)" jelentésben a mondat végén {了|le} áll: {他八点就到了|tā bā diǎn jiù dào le} „már nyolckor odaért".',
        'A {就|jiù} az alany után kerül: {我就买|wǒ jiù mǎi}, nem *{就我买|jiù wǒ mǎi}.'
      ],
      examples: [
        { zh: '{你|nǐ}{喜欢|xǐ·huan}{就|jiù}{买|mǎi}{吧|ba}！', hu: 'Ha tetszik, vedd meg!' },
        { zh: '{我们|wǒ·men}{九|jiǔ}{点|diǎn}{就|jiù}{到|dào}{了|le}。', hu: 'Már kilenckor odaértünk.' },
        { zh: '{你|nǐ}{等|děng}{一下|yí·xià}，{我|wǒ}{就|jiù}{来|lái}！', hu: 'Várj egy kicsit, mindjárt jövök!' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{喜欢|xǐ·huan}{买|mǎi}{就|jiù}{吧|ba}。', good: '{你|nǐ}{喜欢|xǐ·huan}{就|jiù}{买|mǎi}{吧|ba}。', why: 'A {就|jiù} az ige elé kerül.' }
      ]
    },
    {
      title: '{百|bǎi} · {千|qiān} · {零|líng}', sub: 'számok tízezerig',
      pattern: 'szám + {千|qiān} + szám + {百|bǎi} + … · hiány: {零|líng}',
      body: 'A {百|bǎi} „száz" és a {千|qiān} „ezer" ugyanúgy épül, mint a tízesek: {一千二百|yìqiān èrbǎi} „1200", {三千五百|sānqiān wǔbǎi} „3500". A 2 a {百|bǎi} és a {千|qiān} előtt rendszerint {两|liǎng}: {两千|liǎng qiān} „2000". Ha egy helyiérték kimarad, {零|líng} „nulla" jelzi: {一千零五十|yìqiān líng wǔshí} „1050", {一千零五|yìqiān líng wǔ} „1005".',
      more: [
        'Rövidítés: ha a szám végén kerek érték áll, az utolsó egység elhagyható: {一千二|yìqiān èr} = 1200, {三百五|sānbǎi wǔ} = 350.',
        'Az {一|yī} a {百|bǎi} és a {千|qiān} előtt hangot vált: {一百|yìbǎi}, {一千|yìqiān}.'
      ],
      tables: [
        { caption: 'Nagyobb számok',
          head: ['Szám', 'Kínaiul'],
          rows: [
            ['300', '{三百|sān bǎi}'],
            ['1 200', '{一千二百|yì qiān èr bǎi}'],
            ['2 000', '{两千|liǎng qiān}'],
            ['1 050', '{一千零五十|yì qiān líng wǔ shí}'],
            ['1 005', '{一千零五|yì qiān líng wǔ}']
          ] }
      ],
      examples: [
        { zh: '{这|zhè}{件|jiàn}{大衣|dà·yī}{一千|yì·qiān}{二百|èr·bǎi}{块|kuài}。', hu: 'Ez a kabát ezerkétszáz jüan.' },
        { zh: '{我|wǒ}{的|de}{手机|shǒu·jī}{两千|liǎng qiān}{块|kuài}。', hu: 'A telefonom kétezer jüan volt.' }
      ],
      mistakes: [
        { bad: '{一千|yì·qiān}{五十|wǔ·shí}（= 1050）', good: '{一千|yì·qiān}{零|líng}{五十|wǔ·shí}', why: 'A kimaradt százas helyére {零|líng} kell; enélkül hibás, és könnyen 1500-nak értik.' }
      ]
    },
    {
      title: '{有点儿|yǒudiǎnr} vagy {一点儿|yìdiǎnr}?', sub: 'kissé drága — kicsit olcsóbban',
      pattern: '{有点儿|yǒu·diǎnr} + melléknév · melléknév + {一点儿|yì·diǎnr}',
      body: 'A kettő könnyen összekeverhető, pedig a helyük és a jelentésük is más. A {有点儿|yǒudiǎnr} a melléknév <b>előtt</b> áll, és általában elégedetlenséget fejez ki: {有点儿贵|yǒudiǎnr guì} „kicsit (túl) drága", {有点儿冷|yǒudiǎnr lěng} „kicsit hideg van". Az {一点儿|yìdiǎnr} a melléknév <b>után</b> áll, és összehasonlít vagy kér: {便宜一点儿|piányi yìdiǎnr} „kicsit olcsóbb(an)", {大一点儿的|dà yìdiǎnr de} „egy kicsit nagyobbat".',
      tables: [
        { caption: 'A két „kicsit"',
          head: ['', 'Hely', 'Jelentés', 'Példa'],
          rows: [
            ['{有点儿|yǒu·diǎnr}', 'mn. előtt', 'kissé (panasz)', '{有点儿|yǒu·diǎnr}{贵|guì}'],
            ['{一点儿|yì·diǎnr}', 'mn. után', 'kicsit -abb (kérés)', '{便宜|pián·yi}{一点儿|yì·diǎnr}']
          ] }
      ],
      examples: [
        { zh: '{这|zhè}{件|jiàn}{有点儿|yǒu·diǎnr}{贵|guì}。', hu: 'Ez kicsit drága.' },
        { zh: '{能|néng}{便宜|pián·yi}{一点儿|yì·diǎnr}{吗|ma}？', hu: 'Nem lehetne kicsit olcsóbban?' },
        { zh: '{有|yǒu}{大|dà}{一点儿|yì·diǎnr}{的|de}{吗|ma}？', hu: 'Van egy kicsit nagyobb?' }
      ],
      mistakes: [
        { bad: '{这|zhè}{件|jiàn}{一点儿|yì·diǎnr}{贵|guì}。', good: '{这|zhè}{件|jiàn}{有点儿|yǒu·diǎnr}{贵|guì}。', why: 'A melléknév előtt {有点儿|yǒudiǎnr} áll.' },
        { bad: '{能|néng}{一点儿|yì·diǎnr}{便宜|pián·yi}{吗|ma}？', good: '{能|néng}{便宜|pián·yi}{一点儿|yì·diǎnr}{吗|ma}？', why: 'Az {一点儿|yìdiǎnr} a melléknév után kerül.' }
      ]
    },
    {
      title: '{件|jiàn} · {条|tiáo} · {双|shuāng}', sub: 'ruhák mérőszavai, felpróbálás',
      pattern: 'szám + {件|jiàn} / {条|tiáo} / {双|shuāng} + ruhadarab',
      body: 'A ruhadaraboknak saját mérőszavuk van. A {件|jiàn} a felsőruháké: {一件大衣|yí jiàn dàyī} „egy kabát", {一件衣服|yí jiàn yīfu}. A {条|tiáo} a hosszú, keskeny dolgoké: {一条裤子|yì tiáo kùzi} „egy nadrág", {一条裙子|yì tiáo qúnzi} „egy szoknya". A {双|shuāng} „pár": {一双鞋|yì shuāng xié} „egy pár cipő", {一双筷子|yì shuāng kuàizi} „egy pár evőpálcika".',
      more: [
        'Felpróbálás: {我可以试一下吗|wǒ kěyǐ shì yíxià ma}？ „Felpróbálhatom?" — a {试|shì} „kipróbál".',
        'A {条|tiáo} más hosszú dolgokra is jó: {一条路|yì tiáo lù} „egy út", {一条鱼|yì tiáo yú} „egy hal".'
      ],
      tables: [
        { caption: 'Mérőszavak',
          head: ['Mérőszó', 'Mire', 'Példa'],
          rows: [
            ['{件|jiàn}', 'felsőruha', '{一|yí}{件|jiàn}{大衣|dà·yī}'],
            ['{条|tiáo}', 'nadrág, szoknya', '{一|yì}{条|tiáo}{裤子|kù·zi}'],
            ['{双|shuāng}', 'pár', '{一|yì}{双|shuāng}{鞋|xié}']
          ] }
      ],
      examples: [
        { zh: '{我|wǒ}{还|hái}{想|xiǎng}{买|mǎi}{一|yì}{双|shuāng}{鞋|xié}。', hu: 'Még egy pár cipőt is szeretnék venni.' },
        { zh: '{我|wǒ}{可以|kě·yǐ}{试|shì}{一下|yí·xià}{吗|ma}？', hu: 'Felpróbálhatom?' }
      ]
    }
  ],
  phrases: [
    { zh: '{多少|duō·shao}{钱|qián}？', hu: 'Mennyibe kerül?' },
    { zh: '{能|néng}{便宜|pián·yi}{一点儿|yì·diǎnr}{吗|ma}？', hu: 'Nem lehetne kicsit olcsóbban?' },
    { zh: '{我|wǒ}{可以|kě·yǐ}{试|shì}{一下|yí·xià}{吗|ma}？', hu: 'Felpróbálhatom?' },
    { zh: '{你|nǐ}{还|hái}{要|yào}{别|bié}{的|de}{吗|ma}？', hu: 'Kér még valami mást?' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{还|hái}', pinyin: 'hái', hu: 'még, ráadásul' },
        { zh: '{就|jiù}', pinyin: 'jiù', hu: 'akkor; már; rögtön' },
        { zh: '{千|qiān}', pinyin: 'qiān', hu: 'ezer' },
        { zh: '{便宜|pián·yi}', pinyin: 'piányi', hu: 'olcsó' },
        { zh: '{试|shì}', pinyin: 'shì', hu: 'kipróbálni, felpróbálni' },
        { zh: '{双|shuāng}', pinyin: 'shuāng', hu: 'pár (mérőszó)' },
        { zh: '{条|tiáo}', pinyin: 'tiáo', hu: 'mérőszó hosszú dolgokra' },
        { zh: '{鞋|xié}', pinyin: 'xié', hu: 'cipő' },
        { zh: '{大衣|dà·yī}', pinyin: 'dàyī', hu: 'kabát' },
        { zh: '{漂亮|piào·liang}', pinyin: 'piàoliang', hu: 'szép, csinos' },
        { zh: '{别的|bié·de}', pinyin: 'biéde', hu: 'más, egyéb' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{裤子|kù·zi}', pinyin: 'kùzi', hu: 'nadrág' },
        { zh: '{裙子|qún·zi}', pinyin: 'qúnzi', hu: 'szoknya' },
        { zh: '{零|líng}', pinyin: 'líng', hu: 'nulla' },
        { zh: '{法语|Fǎ·yǔ}', pinyin: 'Fǎyǔ', hu: 'francia nyelv' }
      ] }
  ],
  culture: [
    { title: 'Alkudni szabad?', text: 'Piacokon, kis üzletekben és a turistáknak szóló vásárokon az alku ({讲价|jiǎng jià}) természetes: az első ár gyakran jóval magasabb a reálisnál. Áruházakban, szupermarketekben viszont fix árak vannak, ott nem illik alkudni. Egy mosollyal és néhány kínai mondattal sokat lehet elérni.' },
    { title: 'Fizetés telefonnal', text: 'Kínában szinte mindenhol mobillal fizetnek: a pénztárnál, a piacon, még az utcai árusnál is ki van téve egy QR-kód ({二维码|èrwéimǎ}), amelyet a telefonnal beolvasol. Készpénzt egyre kevesebben hordanak — külföldiként érdemes előre beállítani egy fizetős alkalmazást.' }
  ],
  reading: {
    title: '{买|mǎi}{大衣|dà·yī}', titleHu: 'Kabátvásárlás',
    text: [
      { zh: '{星期六|xīng·qī·liù}{我|wǒ}{和|hé}{刘芳|Liú Fāng}{去|qù}{买|mǎi}{衣服|yī·fu}，{我们|wǒ·men}{九|jiǔ}{点|diǎn}{就|jiù}{到|dào}{了|le}。', hu: 'Szombaton Liu Fanggal ruhát venni mentünk, már kilenckor odaértünk.' },
      { zh: '{我|wǒ}{看|kàn}{了|le}{一|yí}{件|jiàn}{红色|hóng·sè}{的|de}{大衣|dà·yī}，{一千|yì·qiān}{二百|èr·bǎi}{块|kuài}，{有点儿|yǒu·diǎnr}{贵|guì}。', hu: 'Megnéztem egy piros kabátot, ezerkétszáz jüan volt, kicsit drága.' },
      { zh: '{我|wǒ}{问|wèn}{能|néng}{不|bu}{能|néng}{便宜|pián·yi}{一点儿|yì·diǎnr}，{最后|zuì·hòu}{一千|yì·qiān}{块|kuài}{买|mǎi}{了|le}。', hu: 'Megkérdeztem, lehetne-e kicsit olcsóbban; végül ezer jüanért megvettem.', par: true },
      { zh: '{我|wǒ}{还|hái}{买|mǎi}{了|le}{一|yì}{双|shuāng}{鞋|xié}，{三百|sān·bǎi}{块|kuài}。', hu: 'Vettem még egy pár cipőt is, háromszáz jüanért.' },
      { zh: '{刘芳|Liú Fāng}{买|mǎi}{了|le}{一|yì}{条|tiáo}{裙子|qún·zi}，{她|tā}{说|shuō}{很|hěn}{便宜|pián·yi}。', hu: 'Liu Fang egy szoknyát vett, azt mondta, nagyon olcsó volt.', par: true }
    ],
    words: [ { zh: '{最后|zuì·hòu}', hu: 'végül' } ],
    questions: [
      { q: 'Mikor értek oda?', a: 'már kilenckor', wrong: ['csak délben', 'tízkor', 'délután'], why: '{九点就到了|jiǔ diǎn jiù dào le}: a {就|jiù} itt „már (korán)".' },
      { q: 'Mennyiért vette meg Anna a kabátot?', a: 'ezer jüanért', wrong: ['ezerkétszáz jüanért', 'háromszáz jüanért', 'kétezer jüanért'], why: '{最后一千块买了|zuìhòu yìqiān kuài mǎi le}.' },
      { q: 'Mit vett még Anna?', a: 'egy pár cipőt', wrong: ['egy szoknyát', 'egy nadrágot', 'egy másik kabátot'], why: '{我还买了一双鞋|wǒ hái mǎile yì shuāng xié}.' },
      { q: 'Mit vett Liu Fang?', a: 'egy szoknyát', wrong: ['egy kabátot', 'egy pár cipőt', 'semmit'], why: '{刘芳买了一条裙子|Liú Fāng mǎile yì tiáo qúnzi}.' }
    ]
  },
  quiz: [
    { q: '„Kérek még egy teát."', a: '{我|wǒ}{还|hái}{要|yào}{一|yì}{杯|bēi}{茶|chá}。', wrong: ['{我|wǒ}{要|yào}{还|hái}{一|yì}{杯|bēi}{茶|chá}。', '{还|hái}{我|wǒ}{要|yào}{一|yì}{杯|bēi}{茶|chá}。', '{我|wǒ}{要|yào}{一|yì}{杯|bēi}{茶|chá}{还|hái}。'], why: 'A {还|hái} az ige elé kerül.', point: 1 },
    { q: 'Mit kérdez az eladó: {你还要别的吗|nǐ hái yào biéde ma}？', a: 'Kér még valami mást?', wrong: ['Kéri a blokkot is?', 'Kártyával fizet?', 'Becsomagoljam?'], why: '{还|hái} „még" + {别的|biéde} „más".', point: 1 },
    { q: 'Mi a különbség? {他也会说英语|tā yě huì shuō Yīngyǔ} · {他还会说英语|tā hái huì shuō Yīngyǔ}', a: '{也|yě}: ő is (mint más) · {还|hái}: ráadásul ezt is', wrong: ['{也|yě}: ráadásul ezt is · {还|hái}: ő is (mint más)', 'nincs különbség, a kettő mindig ugyanaz', '{也|yě}: múlt idejű · {还|hái}: jövő idejű'], why: 'A {还|hái} ugyanannak a személynek egy újabb tudását, tettét adja hozzá.', point: 1 },
    { q: '„Ha tetszik, (akkor) vedd meg!"', a: '{你|nǐ}{喜欢|xǐ·huan}{就|jiù}{买|mǎi}{吧|ba}！', wrong: ['{你|nǐ}{就|jiù}{喜欢|xǐ·huan}{买|mǎi}{吧|ba}！', '{就|jiù}{你|nǐ}{喜欢|xǐ·huan}{买|mǎi}{吧|ba}！', '{你|nǐ}{喜欢|xǐ·huan}{买|mǎi}{吧|ba}{就|jiù}！'], why: 'Feltétel + {就|jiù} + ige.', point: 2 },
    { q: 'Mit jelent: {我七点就起床了|wǒ qī diǎn jiù qǐ chuáng le}。', a: 'Már hétkor felkeltem.', wrong: ['Csak hétkor keltem fel.', 'Hétkor fogok felkelni.', 'Hét órát aludtam.'], why: 'Időpont + {就|jiù} + ige + {了|le}: korábban a vártnál.', point: 2 },
    { q: 'Mit jelent: {我就来|wǒ jiù lái}！', a: 'Mindjárt jövök!', wrong: ['Csak én jövök!', 'Már itt voltam!', 'Nem jövök!'], why: '{就|jiù} „rögtön".', point: 2 },
    { q: '„Akkor legyen ezer." (alkunál)', a: '{那|nà}{就|jiù}{一千|yì·qiān}{吧|ba}。', wrong: ['{那|nà}{一千|yì·qiān}{就|jiù}{吗|ma}。', '{就|jiù}{那|nà}{吧|ba}{一千|yì·qiān}。', '{一千|yì·qiān}{那|nà}{吧|ba}{就|jiù}。'], why: '{那就|nà jiù} … {吧|ba} „akkor legyen …".', point: 2 },
    { q: 'Hogyan mondod: 1200?', a: '{一千|yì·qiān}{二百|èr·bǎi}', wrong: ['{十二|shí·èr}{百|bǎi}', '{一|yì}{二|èr}{百|bǎi}{千|qiān}', '{一千|yì·qiān}{二十|èr·shí}'], why: '{一千|yìqiān} + {二百|èrbǎi}.', point: 3 },
    { q: 'Hogyan mondod: 1050?', a: '{一千|yì·qiān}{零|líng}{五十|wǔ·shí}', wrong: ['{一千|yì·qiān}{五十|wǔ·shí}{零|líng}', '{一千|yì·qiān}{五|wǔ}', '{十|shí}{零|líng}{五十|wǔ·shí}'], why: 'A kimaradt százas helyén {零|líng} áll.', point: 3 },
    { q: 'Mit jelent: {两千块|liǎng qiān kuài}？', a: '2000 jüan', wrong: ['200 jüan', '20 000 jüan', '2 jüan'], why: '{两|liǎng} + {千|qiān} „ezer".', point: 3 },
    { q: '„Kicsit drága." (panaszként)', a: '{有点儿|yǒu·diǎnr}{贵|guì}。', wrong: ['{贵|guì}{有点儿|yǒu·diǎnr}。', '{一点儿|yì·diǎnr}{贵|guì}。', '{贵|guì}{一|yì}{有点儿|yǒu·diǎnr}。'], why: 'Panasz: {有点儿|yǒudiǎnr} + melléknév.', point: 4 },
    { q: '„Nem lehetne kicsit olcsóbban?"', a: '{能|néng}{便宜|pián·yi}{一点儿|yì·diǎnr}{吗|ma}？', wrong: ['{能|néng}{一点儿|yì·diǎnr}{便宜|pián·yi}{吗|ma}？', '{能|néng}{有点儿|yǒu·diǎnr}{便宜|pián·yi}{吗|ma}？', '{便宜|pián·yi}{能|néng}{吗|ma}{一点儿|yì·diǎnr}？'], why: 'Kérés: melléknév + {一点儿|yìdiǎnr}.', point: 4 },
    { q: 'Melyik mérőszó illik? {一|yì} ___ {鞋|xié} (egy pár cipő)', a: '{双|shuāng}', wrong: ['{件|jiàn}', '{条|tiáo}', '{个|ge}'], why: '{双|shuāng} „pár".', point: 5 },
    { q: 'Melyik mérőszó illik? {一|yì} ___ {裤子|kù·zi} (egy nadrág)', a: '{条|tiáo}', wrong: ['{件|jiàn}', '{双|shuāng}', '{本|běn}'], why: 'A {条|tiáo} a hosszú, keskeny dolgoké.', point: 5 },
    { q: '„Felpróbálhatom?"', a: '{我|wǒ}{可以|kě·yǐ}{试|shì}{一下|yí·xià}{吗|ma}？', wrong: ['{我|wǒ}{试|shì}{可以|kě·yǐ}{一下|yí·xià}{吗|ma}？', '{我|wǒ}{一下|yí·xià}{试|shì}{可以|kě·yǐ}{吗|ma}？', '{可以|kě·yǐ}{一下|yí·xià}{我|wǒ}{试|shì}{吗|ma}？'], why: '{可以|kěyǐ} + {试一下|shì yíxià}.', point: 5 },
    { q: 'Mit jelent a {便宜|piányi}?', a: 'olcsó', wrong: ['drága', 'szép', 'új'], why: 'Párja a {贵|guì} „drága".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 2 · 6. LECKE — 怎么 (hogyhogy), 因为…所以, 了 (változás), 不…了, 可以
   ════════════════════════════════════════════════════ */
{
  id: 'l21', no: 21, badge: '6', kicker: 'HSK 2 · 6. lecke', label: 'HSK 2 · 6. lecke',
  title: 'Hogyhogy nem jöttél? — okok és változások',
  lead: 'Számon kérsz (你怎么没来？), okot és következményt mondasz (因为…，所以…), változást jelzel (我饿了, 下雨了), és megmondod, mit nem csinálsz már (我不去了).',
  cando: [
    'Meglepődve kérdezel: 怎么 + 没 / 不 + ige.',
    'Okot és következményt kötsz össze: 因为…，所以….',
    'Új helyzetet, változást jelzel a mondatvégi 了-lal.',
    'Kifejezed, hogy már nem, mégsem: 不…了; engedélyt kérsz: 可以吗？'
  ],
  intro: [
    'David tegnap nem ment el Wang Ming születésnapi vacsorájára. Ma magyarázkodik: miért nem, és mi történt vele. A lecke a magyarázkodás eszközeit adja: a számonkérő {怎么|zěnme}-t, az okot és következményt összekötő {因为|yīnwèi} … {所以|suǒyǐ} … párt, és a változást jelző mondatvégi {了|le}-t.',
    'A mondatvégi {了|le} a kínai egyik legfontosabb szava: nemcsak azt mondja, hogy valami megtörtént, hanem azt is, hogy <b>új helyzet</b> állt elő — „megéheztem", „esni kezdett", „már nem megyek".'
  ],
  dialogue: {
    title: 'Magyarázkodás',
    scene: 'Wang Ming és David a kollégium előtt. David tegnap este nem ment el Wang Ming születésnapi vacsorájára.',
    lines: [
      { who: 'Wang Ming', zh: '{大卫|Dà·wèi}，{你|nǐ}{昨天|zuó·tiān}{晚上|wǎn·shang}{怎么|zěn·me}{没|méi}{来|lái}？{我们|wǒ·men}{等|děng}{了|le}{你|nǐ}{半|bàn}{个|ge}{小时|xiǎo·shí}。', hu: 'David, hogyhogy nem jöttél tegnap este? Fél órát vártunk rád.' },
      { who: 'David', zh: '{对不起|duì·bu·qǐ}！{因为|yīn·wèi}{下午|xià·wǔ}{我|wǒ}{打|dǎ}{篮球|lán·qiú}，{太|tài}{累|lèi}{了|le}，{所以|suǒ·yǐ}{在|zài}{家|jiā}{睡|shuì}{着|zháo}{了|le}。', hu: 'Bocsánat! Délután kosaraztam, nagyon elfáradtam, ezért otthon elaludtam.', note: 'A {睡着|shuìzháo} „elalszik": a {着|zháo} azt jelzi, hogy az alvás „sikerült". Az ilyen eredményt jelölő tagokról a HSK 2 9. leckéjében lesz szó.' },
      { who: 'Wang Ming', zh: '{你|nǐ}{现在|xiàn·zài}{还|hái}{累|lèi}{吗|ma}？', hu: 'Most is fáradt vagy még?' },
      { who: 'David', zh: '{不|bú}{累|lèi}{了|le}，{但是|dàn·shì}{我|wǒ}{饿|è}{了|le}。{你|nǐ}{吃|chī}{饭|fàn}{了|le}{吗|ma}？', hu: 'Már nem vagyok fáradt, de megéheztem. Ettél már?' },
      { who: 'Wang Ming', zh: '{没有|méi·yǒu}。{我们|wǒ·men}{一起|yì·qǐ}{去|qù}{食堂|shí·táng}{吧|ba}！', hu: 'Nem. Menjünk együtt a menzára!' },
      { who: 'David', zh: '{今天|jīn·tiān}{食堂|shí·táng}{人|rén}{太|tài}{多|duō}{了|le}，{我|wǒ}{不|bú}{去|qù}{食堂|shí·táng}{了|le}。{我们|wǒ·men}{去|qù}{外边|wài·bian}{吃|chī}，{可以|kě·yǐ}{吗|ma}？', hu: 'Ma túl sokan vannak a menzán, oda már nem megyek. Együnk inkább kint, jó?' },
      { who: 'Wang Ming', zh: '{可以|kě·yǐ}！{我|wǒ}{知道|zhī·dào}{一|yí}{个|ge}{饭馆儿|fàn·guǎnr}，{菜|cài}{很|hěn}{好吃|hǎo·chī}。', hu: 'Jó! Tudok egy éttermet, nagyon finom ott a koszt.' }
    ],
    notes: [
      'Az {对不起|duìbuqǐ} „bocsánat" a {不|bu} miatt semleges tónusú közepű szó.',
      'A {饭馆儿|fànguǎnr} „vendéglő, kifőzde"; nagyobb, elegánsabb étterem: {饭店|fàndiàn}.',
      'A {好吃|hǎochī} „finom (étel)"; italra: {好喝|hǎohē}.'
    ]
  },
  points: [
    {
      title: '{怎么|zěnme}', sub: 'hogyhogy? — meglepődés, számonkérés',
      pattern: 'A + {怎么|zěn·me} + {没|méi} / {不|bù} + ige？',
      body: 'A HSK 1-ben a {怎么|zěnme} + ige „hogyan?" volt: {你怎么去|nǐ zěnme qù}？ „Hogyan mész?" Ha viszont a {怎么|zěnme} egy tagadás vagy váratlan helyzet előtt áll, <b>meglepődést</b>, enyhe szemrehányást fejez ki: {你怎么没来|nǐ zěnme méi lái}？ „Hogyhogy nem jöttél?", {你怎么不吃了|nǐ zěnme bù chī le}？ „Hogyhogy nem eszel tovább?"',
      more: [
        'A {为什么|wèishénme} „miért" semleges kérdés, tényleg az okot kérdezi. A {怎么|zěnme} érzelmesebb: „ez meglep, magyarázd meg".',
        'A {怎么了|zěnme le}？ „mi történt, mi van veled?" is ebbe a családba tartozik.'
      ],
      tables: [
        { caption: 'A {怎么|zěnme} két arca',
          head: ['Példa', 'Jelentés'],
          rows: [
            ['{你|nǐ}{怎么|zěn·me}{去|qù}？', 'Hogyan mész? (mód)'],
            ['{你|nǐ}{怎么|zěn·me}{没|méi}{去|qù}？', 'Hogyhogy nem mentél? (meglepődés)']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{昨天|zuó·tiān}{怎么|zěn·me}{没|méi}{来|lái}？', hu: 'Hogyhogy nem jöttél tegnap?' },
        { zh: '{你|nǐ}{怎么|zěn·me}{不|bù}{吃|chī}{了|le}？', hu: 'Hogyhogy nem eszel tovább?' },
        { zh: '{他|tā}{怎么|zěn·me}{还|hái}{不|bù}{来|lái}？', hu: 'Hogyhogy még mindig nem jön?' }
      ]
    },
    {
      title: '{因为|yīnwèi} … {所以|suǒyǐ} …', sub: 'mivel …, ezért …',
      pattern: '{因为|yīn·wèi} + ok，{所以|suǒ·yǐ} + következmény',
      body: 'A kínai mondat rendszerint előbb az okot mondja, aztán a következményt: {因为太累了，所以我没去|yīnwèi tài lèi le, suǒyǐ wǒ méi qù} „mivel nagyon fáradt voltam, (ezért) nem mentem el". A {因为|yīnwèi} „mivel, mert" az okot, a {所以|suǒyǐ} „ezért" a következményt vezeti be.',
      more: [
        'Bármelyik el is maradhat: {太累了，所以没去|tài lèi le, suǒyǐ méi qù} vagy {因为太累了，我没去|yīnwèi tài lèi le, wǒ méi qù}.',
        'Ha előbb a következményt mondod, az ok {因为|yīnwèi}-vel utána jöhet — ahogy a {为什么|wèishénme}-re adott válaszban (HSK 2 1. lecke): {我没去，因为太累了|wǒ méi qù, yīnwèi tài lèi le}.'
      ],
      examples: [
        { zh: '{因为|yīn·wèi}{下|xià}{雨|yǔ}{了|le}，{所以|suǒ·yǐ}{我们|wǒ·men}{没|méi}{去|qù}{公园|gōng·yuán}。', hu: 'Mivel esni kezdett, nem mentünk a parkba.' },
        { zh: '{因为|yīn·wèi}{我|wǒ}{喜欢|xǐ·huan}{中国|Zhōng·guó}{菜|cài}，{所以|suǒ·yǐ}{学|xué}{了|le}{做|zuò}{饭|fàn}。', hu: 'Mivel szeretem a kínai konyhát, megtanultam főzni.' }
      ],
      mistakes: [
        { bad: '{所以|suǒ·yǐ}{太|tài}{累|lèi}{了|le}，{因为|yīn·wèi}{我|wǒ}{没|méi}{去|qù}。', good: '{因为|yīn·wèi}{太|tài}{累|lèi}{了|le}，{所以|suǒ·yǐ}{我|wǒ}{没|méi}{去|qù}。', why: 'A {所以|suǒyǐ} a következmény elé kerül, a {因为|yīnwèi} az ok elé.' }
      ]
    },
    {
      title: 'mondatvégi {了|le}', sub: 'változás, új helyzet',
      pattern: 'állítmány + {了|le}',
      body: 'A mondat végén álló {了|le} azt jelzi, hogy <b>új helyzet</b> állt elő, valami megváltozott: {我饿了|wǒ è le} „megéheztem", {我累了|wǒ lèi le} „elfáradtam", {下雨了|xià yǔ le} „esni kezdett (esik az eső)", {他二十岁了|tā èrshí suì le} „már húszéves", {秋天了|qiūtiān le} „ősz lett".',
      more: [
        'A HSK 1 14. leckéjében az ige utáni {了|le} a cselekvés befejezettségét jelölte ({我买了两件衣服|wǒ mǎile liǎng jiàn yīfu}). A mondatvégi {了|le} a helyzetről szól: „most már így van".',
        'Melléknév után nincs {很|hěn}, ha változást mondasz: {天黑了|tiān hēi le} „besötétedett".'
      ],
      examples: [
        { zh: '{我|wǒ}{饿|è}{了|le}，{我们|wǒ·men}{去|qù}{吃|chī}{饭|fàn}{吧|ba}。', hu: 'Megéheztem, menjünk enni.' },
        { zh: '{下|xià}{雨|yǔ}{了|le}！', hu: 'Esik az eső! (Esni kezdett.)' },
        { zh: '{我|wǒ}{妹妹|mèi·mei}{今年|jīn·nián}{十八|shí·bā}{岁|suì}{了|le}。', hu: 'A húgom idén (már) tizennyolc éves.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{很|hěn}{饿|è}{了|le}。（= megéheztem）', good: '{我|wǒ}{饿|è}{了|le}。', why: 'Változásnál a melléknév elé nem kell {很|hěn}.' }
      ]
    },
    {
      title: '{不|bù} … {了|le}', sub: 'már nem, mégsem',
      pattern: 'A + {不|bù} + ige / mn. + {了|le} · {没|méi} + főnév + {了|le}',
      body: 'A {不|bù} + {了|le} együtt azt jelenti, hogy valami <b>már nem</b> úgy van, vagy meggondoltad magad: {我不去了|wǒ bú qù le} „mégsem megyek", {我不累了|wǒ bú lèi le} „már nem vagyok fáradt", {他不在这儿工作了|tā bú zài zhèr gōngzuò le} „már nem itt dolgozik".',
      more: [
        'Főnévvel {没|méi}: {没钱了|méi qián le} „elfogyott a pénz", {没有了|méi yǒu le} „elfogyott, nincs több".',
        'Boltban, ha valamiből kifogytak: {对不起，没有了|duìbuqǐ, méi yǒu le} „sajnos elfogyott".'
      ],
      examples: [
        { zh: '{今天|jīn·tiān}{人|rén}{太|tài}{多|duō}{了|le}，{我|wǒ}{不|bú}{去|qù}{了|le}。', hu: 'Ma túl sokan vannak, mégsem megyek.' },
        { zh: '{他|tā}{不|bú}{在|zài}{这儿|zhèr}{工作|gōng·zuò}{了|le}。', hu: 'Már nem itt dolgozik.' },
        { zh: '{我|wǒ}{没|méi}{钱|qián}{了|le}。', hu: 'Elfogyott a pénzem.' }
      ]
    },
    {
      title: '{可以|kěyǐ}', sub: 'szabad, lehet — engedély',
      pattern: 'A + {可以|kě·yǐ} + ige · …，{可以|kě·yǐ}{吗|ma}？',
      body: 'A {可以|kěyǐ} „szabad, lehet" engedélyt ad vagy kér: {你可以试一下|nǐ kěyǐ shì yíxià} „felpróbálhatja", {我可以坐这儿吗|wǒ kěyǐ zuò zhèr ma}？ „Leülhetek ide?" Javaslat után a …，{可以吗|kěyǐ ma}？ „…, jó így?" kérdés. Igenlő válasz: {可以|kěyǐ}.',
      more: [
        'Tiltásként a {不可以|bù kěyǐ} „nem szabad" kissé hivatalos; beszédben gyakoribb a {不能|bù néng} vagy a {别|bié} (HSK 2 10. lecke).',
        'A három „tud" összefoglalva: {会|huì} — megtanulta, {能|néng} — képes, módja van rá, {可以|kěyǐ} — szabad, megengedett.'
      ],
      tables: [
        { caption: '{会|huì}, {能|néng}, {可以|kěyǐ}',
          head: ['', 'Jelentés', 'Példa'],
          rows: [
            ['{会|huì}', 'tud (megtanulta)', '{我|wǒ}{会|huì}{游泳|yóu yǒng}。'],
            ['{能|néng}', 'képes, tud (körülmény)', '{今天|jīn·tiān}{我|wǒ}{不|bù}{能|néng}{去|qù}。'],
            ['{可以|kě·yǐ}', 'szabad, lehet', '{这儿|zhèr}{可以|kě·yǐ}{坐|zuò}{吗|ma}？']
          ] }
      ],
      examples: [
        { zh: '{我们|wǒ·men}{去|qù}{外边|wài·bian}{吃|chī}，{可以|kě·yǐ}{吗|ma}？', hu: 'Együnk kint, jó?' },
        { zh: '{这儿|zhèr}{不|bù}{可以|kě·yǐ}{抽|chōu}{烟|yān}。', hu: 'Itt nem szabad dohányozni.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{怎么|zěn·me}{没|méi}{来|lái}？', hu: 'Hogyhogy nem jöttél?' },
    { zh: '{对不起|duì·bu·qǐ}！', hu: 'Bocsánat!' },
    { zh: '{我|wǒ}{饿|è}{了|le}。', hu: 'Megéheztem.' },
    { zh: '{可以|kě·yǐ}{吗|ma}？', hu: 'Lehet? Jó így?' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{所以|suǒ·yǐ}', pinyin: 'suǒyǐ', hu: 'ezért' },
        { zh: '{累|lèi}', pinyin: 'lèi', hu: 'fáradt' },
        { zh: '{饿|è}', pinyin: 'è', hu: 'éhes' },
        { zh: '{可以|kě·yǐ}', pinyin: 'kěyǐ', hu: 'szabad, lehet' },
        { zh: '{篮球|lán·qiú}', pinyin: 'lánqiú', hu: 'kosárlabda' },
        { zh: '{但是|dàn·shì}', pinyin: 'dànshì', hu: 'de' },
        { zh: '{食堂|shí·táng}', pinyin: 'shítáng', hu: 'menza' },
        { zh: '{饭馆儿|fàn·guǎnr}', pinyin: 'fànguǎnr', hu: 'vendéglő' },
        { zh: '{好吃|hǎo·chī}', pinyin: 'hǎochī', hu: 'finom (étel)' },
        { zh: '{对不起|duì·bu·qǐ}', pinyin: 'duìbuqǐ', hu: 'bocsánat' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{睡着|shuì·zháo}', pinyin: 'shuìzháo', hu: 'elaludni' },
        { zh: '{抽烟|chōu yān}', pinyin: 'chōu yān', hu: 'dohányozni' },
        { zh: '{一定|yí·dìng}', pinyin: 'yídìng', hu: 'biztosan, mindenképp' },
        { zh: '{没关系|méi guān·xi}', pinyin: 'méi guānxi', hu: 'semmi baj' }
      ] }
  ],
  culture: [
    { title: 'Kollégium és menza', text: 'A kínai egyetemisták többsége kollégiumban ({宿舍|sùshè}) lakik, gyakran négyen-hatan egy szobában. A menza ({食堂|shítáng}) olcsó és változatos: egy egyetemnek több menzája is lehet, emeletenként más-más konyhával. A külföldi diákoknak általában külön kollégiumuk van.' },
    { title: 'Kosárlabda és pingpong', text: 'A kosárlabda ({篮球|lánqiú}) a kínai fiatalok egyik legnépszerűbb sportja: minden egyetemen sorban állnak a pályák, és délutánonként tele vannak. A pingpong ({乒乓球|pīngpāngqiú}) és a tollaslabda ({羽毛球|yǔmáoqiú}) is nagyon kedvelt, ezekhez parkokban, lakótelepeken is van hely.' }
  ],
  reading: {
    title: '{大卫|Dà·wèi}{为什么|wèi·shén·me}{没|méi}{来|lái}？', titleHu: 'Miért nem jött David?',
    text: [
      { zh: '{昨天|zuó·tiān}{是|shì}{王明|Wáng Míng}{的|de}{生日|shēng·rì}，{晚上|wǎn·shang}{我们|wǒ·men}{在|zài}{饭馆儿|fàn·guǎnr}{吃|chī}{饭|fàn}。', hu: 'Tegnap volt Wang Ming születésnapja, este egy vendéglőben vacsoráztunk.' },
      { zh: '{大卫|Dà·wèi}{没|méi}{来|lái}，{我们|wǒ·men}{都|dōu}{觉得|jué·de}{很|hěn}{奇怪|qí·guài}。', hu: 'David nem jött el, mindannyian furcsállottuk.' },
      { zh: '{今天|jīn·tiān}{他|tā}{说|shuō}：“{因为|yīn·wèi}{我|wǒ}{打|dǎ}{篮球|lán·qiú}{打|dǎ}{了|le}{三|sān}{个|ge}{小时|xiǎo·shí}，{太|tài}{累|lèi}{了|le}，{所以|suǒ·yǐ}{睡|shuì}{着|zháo}{了|le}。”', hu: 'Ma azt mondta: „Három órát kosaraztam, nagyon elfáradtam, ezért elaludtam."', par: true },
      { zh: '{他|tā}{说|shuō}{以后|yǐ·hòu}{不|bú}{在|zài}{晚饭|wǎn·fàn}{以前|yǐ·qián}{打|dǎ}{篮球|lán·qiú}{了|le}。', hu: 'Azt mondta, ezentúl vacsora előtt már nem kosarazik.' },
      { zh: '{王明|Wáng Míng}{说|shuō}：“{没|méi}{关系|guān·xi}，{明年|míng·nián}{的|de}{生日|shēng·rì}{你|nǐ}{一定|yí·dìng}{要|yào}{来|lái}！”', hu: 'Wang Ming azt mondta: „Semmi baj, a jövő évi születésnapomra mindenképp gyere el!"', par: true }
    ],
    words: [ { zh: '{奇怪|qí·guài}', hu: 'furcsa' }, { zh: '{晚饭|wǎn·fàn}', hu: 'vacsora' }, { zh: '{以前|yǐ·qián}', hu: 'előtt' } ],
    questions: [
      { q: 'Mi volt tegnap?', a: 'Wang Ming születésnapja', wrong: ['egy kosárlabdameccs', 'David születésnapja', 'egy nehéz vizsga'], why: '{昨天是王明的生日|zuótiān shì Wáng Míng de shēngrì}.' },
      { q: 'Mennyi ideig kosarazott David?', a: 'három órát', wrong: ['fél órát', 'egész nap', 'egy órát'], why: '{打了三个小时|dǎle sān ge xiǎoshí}.' },
      { q: 'Miért nem ment el David?', a: 'mert elfáradt és elaludt', wrong: ['mert beteg lett', 'mert nem tudott róla', 'mert dolgoznia kellett'], why: '{太累了，所以睡着了|tài lèi le, suǒyǐ shuìzháo le}.' },
      { q: 'Mit kér Wang Ming?', a: 'hogy jövőre mindenképp jöjjön el', wrong: ['hogy kérjen tőle bocsánatot', 'hogy ne kosarazzon többet', 'hogy hívja fel holnap este'], why: '{明年的生日你一定要来|míngnián de shēngrì nǐ yídìng yào lái}.' }
    ]
  },
  quiz: [
    { q: '„Hogyhogy nem jöttél?"', a: '{你|nǐ}{怎么|zěn·me}{没|méi}{来|lái}？', wrong: ['{你|nǐ}{没|méi}{怎么|zěn·me}{来|lái}？', '{怎么|zěn·me}{你|nǐ}{来|lái}{没|méi}{吗|ma}？', '{你|nǐ}{来|lái}{怎么|zěn·me}{没|méi}？'], why: '{怎么|zěnme} + {没|méi} + ige: meglepődés.', point: 1 },
    { q: 'Mi a különbség? {你怎么去|nǐ zěnme qù}？ · {你怎么没去|nǐ zěnme méi qù}？', a: 'hogyan mész? · hogyhogy nem mentél?', wrong: ['miért mész? · hogyan nem mentél?', 'hová mész? · hová nem mentél?', 'nincs különbség, csak nyomaték'], why: 'Tagadással a {怎么|zěnme} meglepődést fejez ki.', point: 1 },
    { q: 'Mit jelent: {你怎么不吃了|nǐ zěnme bù chī le}？', a: 'Hogyhogy nem eszel tovább?', wrong: ['Miért nem ettél tegnap?', 'Hogyan kell ezt megenni?', 'Mit nem eszel meg?'], why: '{怎么|zěnme} + {不|bù} … {了|le}.', point: 1 },
    { q: '„Mivel fáradt voltam, nem mentem el."', a: '{因为|yīn·wèi}{太|tài}{累|lèi}{了|le}，{所以|suǒ·yǐ}{我|wǒ}{没|méi}{去|qù}。', wrong: ['{所以|suǒ·yǐ}{太|tài}{累|lèi}{了|le}，{因为|yīn·wèi}{我|wǒ}{没|méi}{去|qù}。', '{因为|yīn·wèi}{我|wǒ}{没|méi}{去|qù}，{所以|suǒ·yǐ}{太|tài}{累|lèi}{了|le}。', '{我|wǒ}{没|méi}{去|qù}{所以|suǒ·yǐ}，{因为|yīn·wèi}{太|tài}{累|lèi}{了|le}。'], why: '{因为|yīnwèi} + ok, {所以|suǒyǐ} + következmény.', point: 2 },
    { q: 'Mit jelent a {所以|suǒyǐ}?', a: 'ezért', wrong: ['mert', 'de', 'ha'], why: '{因为|yīnwèi} „mert" — {所以|suǒyǐ} „ezért".', point: 2 },
    { q: 'Mit jelent?', zh: '{因为|yīn·wèi}{下|xià}{雨|yǔ}{了|le}，{所以|suǒ·yǐ}{我们|wǒ·men}{不|bú}{去|qù}{了|le}。', a: 'Mivel esni kezdett, mégsem megyünk.', wrong: ['Mivel nem megyünk, esni kezdett.', 'Ha esik, akkor is megyünk.', 'Esett, de elmentünk.'], why: 'Ok ({因为|yīnwèi}) → következmény ({所以|suǒyǐ}).', point: 2 },
    { q: 'Mit jelent: {我饿了|wǒ è le}。', a: 'Megéheztem.', wrong: ['Ettem.', 'Nem vagyok éhes.', 'Éhes voltam tegnap.'], why: 'Mondatvégi {了|le}: új helyzet.', point: 3 },
    { q: 'Mit jelent: {下雨了|xià yǔ le}！', a: 'Esni kezdett!', wrong: ['Tegnap esett.', 'Esni fog.', 'Elállt az eső.'], why: 'Mondatvégi {了|le}: változás.', point: 3 },
    { q: 'Mit fejez ki a {了|le}? {他二十岁了|tā èrshí suì le}', a: 'változást: „már húszéves"', wrong: ['múltat: „húszéves volt"', 'kérdést: „húszéves?"', 'tagadást: „nem húszéves"'], why: 'A mondatvégi {了|le} új helyzetet jelez.', point: 3 },
    { q: '„Elfáradtam."', a: '{我|wǒ}{累|lèi}{了|le}。', wrong: ['{我|wǒ}{了|le}{累|lèi}。', '{我|wǒ}{是|shì}{累|lèi}{了|le}{吗|ma}。', '{累|lèi}{我|wǒ}{了|le}。'], why: 'Melléknév + {了|le}.', point: 3 },
    { q: '„Mégsem megyek."', a: '{我|wǒ}{不|bú}{去|qù}{了|le}。', wrong: ['{我|wǒ}{没|méi}{去|qù}{了|le}{吗|ma}。', '{我|wǒ}{了|le}{不|bú}{去|qù}。', '{我|wǒ}{不|bú}{了|le}{去|qù}。'], why: '{不|bù} + ige + {了|le}: meggondolta magát.', point: 4 },
    { q: 'Mit jelent: {他不在这儿工作了|tā bú zài zhèr gōngzuò le}。', a: 'Már nem itt dolgozik.', wrong: ['Soha nem dolgozott itt.', 'Ma nincs bent a munkahelyén.', 'Itt fog dolgozni.'], why: '{不|bù} … {了|le} „már nem".', point: 4 },
    { q: 'Mit jelent: {没钱了|méi qián le}。', a: 'Elfogyott a pénz.', wrong: ['Pénzt kapott.', 'Sok pénze van.', 'Pénzt váltott.'], why: '{没|méi} + főnév + {了|le}: elfogyott.', point: 4 },
    { q: '„Lehet? Jó így?" (javaslat után)', a: '{可以|kě·yǐ}{吗|ma}？', wrong: ['{会|huì}{吗|ma}？', '{要|yào}{吗|ma}？', '{想|xiǎng}{吗|ma}？'], why: '{可以|kěyǐ} „szabad, lehet".', point: 5 },
    { q: 'Melyik segédige kell? „Tud úszni." (megtanulta)', a: '{会|huì}', wrong: ['{可以|kě·yǐ}', '{要|yào}', '{想|xiǎng}'], why: 'Megtanult tudás: {会|huì}.', point: 5 },
    { q: 'Mit jelent: {这儿不可以抽烟|zhèr bù kěyǐ chōu yān}。', a: 'Itt nem szabad dohányozni.', wrong: ['Itt nem tudok dohányozni.', 'Itt nem akarok dohányozni.', 'Itt senki nem dohányzik.'], why: '{不可以|bù kěyǐ} „nem szabad".', point: 5 }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 2 · 7. LECKE — 离, 从…到, 要 + időtartam, 还 (még mindig), 吧 (sejtés)
   ════════════════════════════════════════════════════ */
{
  id: 'l22', no: 22, badge: '7', kicker: 'HSK 2 · 7. lecke', label: 'HSK 2 · 7. lecke',
  title: 'Messze laksz? — távolság és közlekedés',
  lead: 'Megmondod, mi milyen messze van (我家离学校很远), honnan hová mész (从我家到学校), mennyi időbe telik (要五十分钟), és sejtésedre megerősítést kérsz (…吧？).',
  cando: [
    'Távolságot fejezel ki a 离 szóval: 离这儿很近.',
    'Kezdő- és végpontot adsz meg: 从…到….',
    'Elmondod, mennyi időbe telik az út: 坐公共汽车要五十分钟.',
    'Tartós állapotot jelzel a 还 szóval (még mindig), és sejtést a mondatvégi 吧-val.'
  ],
  intro: [
    'Wang Ming minden reggel majdnem egy órát buszozik az iskoláig, Anna tíz perc alatt odaér gyalog. Ebben a leckében a távolságról és az utazásról beszélsz: mi milyen messze van, honnan hová mész, mennyi időbe telik.',
    'Két ismerős szó új jelentést kap: a {要|yào} itt „kell, igényel (időt)", a {还|hái} pedig „még mindig". A mondatvégi {吧|ba} pedig nemcsak javasol, hanem sejtést is kifejez: „ugye…?"'
  ],
  dialogue: {
    title: 'Reggeli út',
    scene: 'Reggel nyolc óra. Wang Ming fáradtan ér be az órára; Anna kérdezi, honnan jön.',
    lines: [
      { who: 'Anna', zh: '{王明|Wáng Míng}，{你|nǐ}{家|jiā}{离|lí}{学校|xué·xiào}{很|hěn}{远|yuǎn}{吧|ba}？', hu: 'Wang Ming, ugye messze laksz az iskolától?' },
      { who: 'Wang Ming', zh: '{很|hěn}{远|yuǎn}。{从|cóng}{我|wǒ}{家|jiā}{到|dào}{学校|xué·xiào}，{坐|zuò}{公共汽车|gōng·gòng qì·chē}{要|yào}{五十|wǔ·shí}{分钟|fēn·zhōng}。', hu: 'Nagyon. A házunktól az iskoláig busszal ötven perc.' },
      { who: 'Anna', zh: '{你|nǐ}{每天|měi·tiān}{几|jǐ}{点|diǎn}{出|chū}{门|mén}？', hu: 'Hánykor indulsz el otthonról minden nap?' },
      { who: 'Wang Ming', zh: '{六|liù}{点|diǎn}{半|bàn}。{我|wǒ}{走|zǒu}{的|de}{时候|shí·hou}，{我|wǒ}{弟弟|dì·di}{还|hái}{在|zài}{睡|shuì}{觉|jiào}{呢|ne}。', hu: 'Fél hétkor. Amikor elindulok, az öcsém még alszik.' },
      { who: 'Anna', zh: '{我|wǒ}{住|zhù}{的|de}{地方|dì·fang}{离|lí}{这儿|zhèr}{很|hěn}{近|jìn}，{走|zǒu}{路|lù}{只|zhǐ}{要|yào}{十|shí}{分钟|fēn·zhōng}。', hu: 'Ahol én lakom, az nagyon közel van ide, gyalog csak tíz perc.' },
      { who: 'Wang Ming', zh: '{真|zhēn}{好|hǎo}！{离|lí}{考试|kǎo·shì}{还|hái}{有|yǒu}{两|liǎng}{个|ge}{星期|xīng·qī}，{我|wǒ}{想|xiǎng}{住|zhù}{在|zài}{学校|xué·xiào}{旁边|páng·biān}。', hu: 'Jó neked! Még két hét van a vizsgáig, szeretnék az iskola mellett lakni.' },
      { who: 'Anna', zh: '{我们|wǒ·men}{宿舍|sù·shè}{还|hái}{有|yǒu}{一|yí}{个|ge}{房间|fáng·jiān}，{你|nǐ}{去|qù}{问|wèn}{一下|yí·xià}{吧|ba}！', hu: 'A kollégiumunkban még van egy szabad szoba, kérdezz rá!' }
    ],
    notes: [
      'Az {出门|chū mén} „elindul otthonról, kimegy a házból" (szó szerint „kilép az ajtón").',
      'A {只|zhǐ} „csak" az ige elé kerül: {只要十分钟|zhǐ yào shí fēnzhōng} „csak tíz perc kell".',
      'A {宿舍|sùshè} „kollégium, szállás", a {房间|fángjiān} „szoba".'
    ]
  },
  points: [
    {
      title: '{离|lí}', sub: 'milyen messze? — távolság',
      pattern: 'A + {离|lí} + B + ({很|hěn}) {远|yuǎn} / {近|jìn}',
      body: 'A {离|lí} két hely távolságát viszonyítja: {我家离学校很远|wǒ jiā lí xuéxiào hěn yuǎn} „messze lakom az iskolától" (szó szerint: „a házam az iskolától nagyon messze"). Kérdés: {离这儿多远|lí zhèr duō yuǎn}？ „Milyen messze van innen?", vagy igen-nem kérdéssel: {银行离这儿远不远|yínháng lí zhèr yuǎn bu yuǎn}？',
      more: [
        'Időre is: {离考试还有两个星期|lí kǎoshì hái yǒu liǎng ge xīngqī} „még két hét van a vizsgáig".',
        'A {离|lí} a <b>távolságot</b> adja meg, a {从|cóng} a <b>kiindulópontot</b> (mozgásnál) — ld. a következő pontot.'
      ],
      examples: [
        { zh: '{我|wǒ}{住|zhù}{的|de}{地方|dì·fang}{离|lí}{这儿|zhèr}{很|hěn}{近|jìn}。', hu: 'Ahol lakom, az nagyon közel van ide.' },
        { zh: '{银行|yín·háng}{离|lí}{这儿|zhèr}{远|yuǎn}{不|bu}{远|yuǎn}？', hu: 'Messze van innen a bank?' },
        { zh: '{离|lí}{新年|xīn·nián}{还|hái}{有|yǒu}{十|shí}{天|tiān}。', hu: 'Még tíz nap van újévig.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{家|jiā}{从|cóng}{学校|xué·xiào}{很|hěn}{远|yuǎn}。', good: '{我|wǒ}{家|jiā}{离|lí}{学校|xué·xiào}{很|hěn}{远|yuǎn}。', why: 'Távolságnál {离|lí} kell, nem {从|cóng}.' }
      ]
    },
    {
      title: '{从|cóng} … {到|dào} …', sub: '-tól -ig — térben és időben',
      pattern: '{从|cóng} + A + {到|dào} + B + ige',
      body: 'Kiindulópont és végpont, térben és időben: {从我家到学校|cóng wǒ jiā dào xuéxiào} „a házamtól az iskoláig", {从八点到十二点|cóng bā diǎn dào shí\'èr diǎn} „nyolctól tizenkettőig". Az egész az ige <b>elé</b> kerül: {我们从星期一到星期五上课|wǒmen cóng xīngqīyī dào xīngqīwǔ shàng kè} „hétfőtől péntekig vannak óráink".',
      more: [
        'A {从|cóng} egymagában „-ból, -tól": {我从上海来|wǒ cóng Shànghǎi lái} „Sanghajból jövök", {你是从哪儿来的|nǐ shì cóng nǎr lái de}？ „Honnan jöttél?"'
      ],
      examples: [
        { zh: '{从|cóng}{我|wǒ}{家|jiā}{到|dào}{学校|xué·xiào}{要|yào}{五十|wǔ·shí}{分钟|fēn·zhōng}。', hu: 'A házunktól az iskoláig ötven perc.' },
        { zh: '{我们|wǒ·men}{从|cóng}{星期一|xīng·qī·yī}{到|dào}{星期五|xīng·qī·wǔ}{上|shàng}{课|kè}。', hu: 'Hétfőtől péntekig vannak óráink.' },
        { zh: '{你|nǐ}{是|shì}{从|cóng}{哪儿|nǎr}{来|lái}{的|de}？', hu: 'Honnan jöttél?' }
      ],
      mistakes: [
        { bad: '{我们|wǒ·men}{上|shàng}{课|kè}{从|cóng}{八|bā}{点|diǎn}{到|dào}{十二|shí·èr}{点|diǎn}。', good: '{我们|wǒ·men}{从|cóng}{八|bā}{点|diǎn}{到|dào}{十二|shí·èr}{点|diǎn}{上|shàng}{课|kè}。', why: 'Az időhatározó (a {从|cóng} … {到|dào} … is) az ige elé kerül.' }
      ]
    },
    {
      title: '{要|yào} + időtartam', sub: 'mennyi időbe telik?',
      pattern: '(út / jármű) + {要|yào} + időtartam',
      body: 'A {要|yào} itt azt jelenti: „kell, igényel (időt, pénzt)". {坐公共汽车要五十分钟|zuò gōnggòng qìchē yào wǔshí fēnzhōng} „busszal ötven perc (kell)", {走路只要十分钟|zǒu lù zhǐ yào shí fēnzhōng} „gyalog csak tíz perc". Kérdés: {要多长时间|yào duō cháng shíjiān}？ „Mennyi idő kell?"',
      more: [
        'A {只|zhǐ} „csak" a {要|yào} elé kerül.',
        'Pénzre is: {这个要多少钱|zhège yào duōshao qián}？ „Ez mennyibe kerül?"'
      ],
      tables: [
        { caption: 'Hogyan mész?',
          head: ['Kínaiul', 'Magyarul'],
          rows: [
            ['{走|zǒu}{路|lù}', 'gyalog'],
            ['{坐|zuò}{公共汽车|gōng·gòng qì·chē}', 'busszal'],
            ['{坐|zuò}{地铁|dì·tiě}', 'metróval'],
            ['{坐|zuò}{出租车|chū·zū·chē}', 'taxival'],
            ['{骑|qí}{自行车|zì·xíng·chē}', 'biciklivel']
          ] }
      ],
      examples: [
        { zh: '{坐|zuò}{地铁|dì·tiě}{要|yào}{多|duō}{长|cháng}{时间|shí·jiān}？', hu: 'Metróval mennyi idő?' },
        { zh: '{走|zǒu}{路|lù}{只|zhǐ}{要|yào}{十|shí}{分钟|fēn·zhōng}。', hu: 'Gyalog csak tíz perc.' }
      ]
    },
    {
      title: '{还|hái}', sub: 'még mindig, még',
      pattern: 'A + {还|hái} + ige / melléknév (+ {呢|ne})',
      body: 'A {还|hái} (HSK 2 5. lecke: „még, ráadásul") másik jelentése: „<b>még mindig</b>" — egy állapot tart: {弟弟还在睡觉呢|dìdi hái zài shuì jiào ne} „az öcsém még alszik", {时间还早|shíjiān hái zǎo} „még korán van", {你还累吗|nǐ hái lèi ma}？ „Még mindig fáradt vagy?"',
      more: [
        'A mondatvégi {呢|ne} gyakran kíséri: az állapot most is tart.',
        'Mennyiséggel: {还有两个星期|hái yǒu liǎng ge xīngqī} „még két hét van", {还有一个房间|hái yǒu yí ge fángjiān} „még van egy szoba".'
      ],
      examples: [
        { zh: '{我|wǒ}{走|zǒu}{的|de}{时候|shí·hou}，{弟弟|dì·di}{还|hái}{在|zài}{睡|shuì}{觉|jiào}{呢|ne}。', hu: 'Amikor elindulok, az öcsém még alszik.' },
        { zh: '{时间|shí·jiān}{还|hái}{早|zǎo}，{我们|wǒ·men}{喝|hē}{杯|bēi}{茶|chá}{吧|ba}。', hu: 'Még korán van, igyunk meg egy teát.' },
        { zh: '{他|tā}{还|hái}{在|zài}{北京|Běi·jīng}{工作|gōng·zuò}。', hu: 'Még mindig Pekingben dolgozik.' }
      ]
    },
    {
      title: '…{吧|ba}？', sub: 'sejtés: „ugye…?"',
      pattern: 'állítás + {吧|ba}？',
      body: 'A HSK 1-ben a mondatvégi {吧|ba} javaslatot tett: {我们走吧|wǒmen zǒu ba} „menjünk". Kérdő hanglejtéssel viszont <b>sejtést</b> fejez ki, amelyre megerősítést vársz: {你家离学校很远吧|nǐ jiā lí xuéxiào hěn yuǎn ba}？ „Ugye messze laksz az iskolától?", {你是大卫吧|nǐ shì Dàwèi ba}？ „Te vagy David, ugye?"',
      tables: [
        { caption: 'Három kérdés',
          head: ['', 'Mit jelez?', 'Példa'],
          rows: [
            ['{吗|ma}', 'semleges kérdés', '{你|nǐ}{是|shì}{老师|lǎo·shī}{吗|ma}？'],
            ['{吧|ba}', 'sejtés: „ugye…?"', '{你|nǐ}{是|shì}{老师|lǎo·shī}{吧|ba}？'],
            ['{是不是|shì bu shì}', 'megerősítés: „igaz, hogy…?"', '{你|nǐ}{是|shì}{不|bu}{是|shì}{老师|lǎo·shī}？']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{家|jiā}{离|lí}{学校|xué·xiào}{很|hěn}{远|yuǎn}{吧|ba}？', hu: 'Ugye messze laksz az iskolától?' },
        { zh: '{你|nǐ}{是|shì}{大卫|Dà·wèi}{吧|ba}？', hu: 'Te vagy David, ugye?' },
        { zh: '{你|nǐ}{饿|è}{了|le}{吧|ba}？', hu: 'Megéheztél, ugye?' }
      ]
    }
  ],
  phrases: [
    { zh: '{离|lí}{这儿|zhèr}{远|yuǎn}{吗|ma}？', hu: 'Messze van innen?' },
    { zh: '{要|yào}{多|duō}{长|cháng}{时间|shí·jiān}？', hu: 'Mennyi idő kell?' },
    { zh: '{走|zǒu}{路|lù}{十|shí}{分钟|fēn·zhōng}。', hu: 'Gyalog tíz perc.' },
    { zh: '{时间|shí·jiān}{还|hái}{早|zǎo}。', hu: 'Még korán van.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{离|lí}', pinyin: 'lí', hu: '-tól (távolság)' },
        { zh: '{近|jìn}', pinyin: 'jìn', hu: 'közel' },
        { zh: '{远|yuǎn}', pinyin: 'yuǎn', hu: 'messze' },
        { zh: '{从|cóng}', pinyin: 'cóng', hu: '-ból, -tól' },
        { zh: '{公共汽车|gōng·gòng qì·chē}', pinyin: 'gōnggòng qìchē', hu: 'busz' },
        { zh: '{分钟|fēn·zhōng}', pinyin: 'fēnzhōng', hu: 'perc (időtartam)' },
        { zh: '{走路|zǒu lù}', pinyin: 'zǒu lù', hu: 'gyalogolni' },
        { zh: '{只|zhǐ}', pinyin: 'zhǐ', hu: 'csak' },
        { zh: '{考试|kǎo·shì}', pinyin: 'kǎoshì', hu: 'vizsga, dolgozat' },
        { zh: '{房间|fáng·jiān}', pinyin: 'fángjiān', hu: 'szoba' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{出门|chū mén}', pinyin: 'chū mén', hu: 'elindulni otthonról' },
        { zh: '{宿舍|sù·shè}', pinyin: 'sùshè', hu: 'kollégium' },
        { zh: '{地铁|dì·tiě}', pinyin: 'dìtiě', hu: 'metró' },
        { zh: '{自行车|zì·xíng·chē}', pinyin: 'zìxíngchē', hu: 'kerékpár' }
      ] }
  ],
  culture: [
    { title: 'Ingázás a nagyvárosban', text: 'Peking és Sanghaj hatalmas városok: sokan napi egy-két órát töltenek utazással. A metróhálózat óriási és olcsó, de csúcsidőben zsúfolt — a peronon őrök terelik az utasokat. Ezért a fiatalok közül sokan a munkahelyük vagy az egyetem közelében bérelnek kis szobát, még ha drágább is.' },
    { title: 'Megosztott biciklik', text: 'A kínai városok utcáin mindenütt színes közösségi biciklik ({共享单车|gòngxiǎng dānchē}) állnak. A kormányon lévő QR-kódot beolvasod a telefonnal, és már indulhatsz is; a célnál bárhol letehető. Rövid utakra — a metrótól az egyetemig — ez a leggyorsabb és legolcsóbb megoldás.' }
  ],
  reading: {
    title: '{王明|Wáng Míng}{的|de}{早上|zǎo·shang}', titleHu: 'Wang Ming reggele',
    text: [
      { zh: '{王明|Wáng Míng}{家|jiā}{离|lí}{学校|xué·xiào}{很|hěn}{远|yuǎn}。', hu: 'Wang Ming messze lakik az iskolától.' },
      { zh: '{他|tā}{每天|měi·tiān}{六|liù}{点|diǎn}{半|bàn}{出|chū}{门|mén}，{那|nà}{时候|shí·hou}{他|tā}{弟弟|dì·di}{还|hái}{在|zài}{睡|shuì}{觉|jiào}。', hu: 'Minden nap fél hétkor indul el, akkor az öccse még alszik.' },
      { zh: '{从|cóng}{他|tā}{家|jiā}{到|dào}{学校|xué·xiào}，{坐|zuò}{公共汽车|gōng·gòng qì·chē}{要|yào}{五十|wǔ·shí}{分钟|fēn·zhōng}。', hu: 'A házuktól az iskoláig busszal ötven perc az út.', par: true },
      { zh: '{安娜|Ān·nà}{住|zhù}{的|de}{地方|dì·fang}{离|lí}{学校|xué·xiào}{很|hěn}{近|jìn}，{走|zǒu}{路|lù}{只|zhǐ}{要|yào}{十|shí}{分钟|fēn·zhōng}。', hu: 'Ahol Anna lakik, az nagyon közel van az iskolához, gyalog csak tíz perc.' },
      { zh: '{离|lí}{考试|kǎo·shì}{还|hái}{有|yǒu}{两|liǎng}{个|ge}{星期|xīng·qī}，{王明|Wáng Míng}{想|xiǎng}{住|zhù}{在|zài}{学校|xué·xiào}{的|de}{宿舍|sù·shè}。', hu: 'Még két hét van a vizsgáig, Wang Ming az iskola kollégiumában szeretne lakni.', par: true }
    ],
    words: [ { zh: '{宿舍|sù·shè}', hu: 'kollégium' } ],
    questions: [
      { q: 'Hánykor indul el otthonról Wang Ming?', a: 'fél hétkor', wrong: ['hatkor', 'hétkor', 'fél nyolckor'], why: '{六点半出门|liù diǎn bàn chū mén}.' },
      { q: 'Mit csinál ilyenkor az öccse?', a: 'még alszik', wrong: ['reggelizik', 'már iskolában van', 'busszal utazik'], why: '{还在睡觉|hái zài shuì jiào}.' },
      { q: 'Mennyi idő Wang Mingnak az út busszal?', a: 'ötven perc', wrong: ['tíz perc', 'egy óra', 'fél óra'], why: '{要五十分钟|yào wǔshí fēnzhōng}.' },
      { q: 'Mit szeretne Wang Ming?', a: 'az iskola kollégiumában lakni', wrong: ['Anna szomszédságában lakni', 'biciklivel járni iskolába', 'otthon tanulni a vizsgára'], why: '{想住在学校的宿舍|xiǎng zhù zài xuéxiào de sùshè}.' }
    ]
  },
  quiz: [
    { q: '„Messze lakom az iskolától."', a: '{我|wǒ}{家|jiā}{离|lí}{学校|xué·xiào}{很|hěn}{远|yuǎn}。', wrong: ['{我|wǒ}{家|jiā}{从|cóng}{学校|xué·xiào}{很|hěn}{远|yuǎn}。', '{我|wǒ}{家|jiā}{很|hěn}{远|yuǎn}{离|lí}{学校|xué·xiào}。', '{离|lí}{我|wǒ}{家|jiā}{学校|xué·xiào}{远|yuǎn}{很|hěn}。'], why: 'A + {离|lí} + B + {远|yuǎn}.', point: 1 },
    { q: '„Messze van innen a bank?"', a: '{银行|yín·háng}{离|lí}{这儿|zhèr}{远|yuǎn}{不|bu}{远|yuǎn}？', wrong: ['{银行|yín·háng}{从|cóng}{这儿|zhèr}{远|yuǎn}{吗|ma}{不|bu}？', '{这儿|zhèr}{离|lí}{远|yuǎn}{银行|yín·háng}{吗|ma}？', '{银行|yín·háng}{远|yuǎn}{离|lí}{这儿|zhèr}{不|bu}{远|yuǎn}？'], why: 'A + {离|lí} + B + {远不远|yuǎn bu yuǎn}.', point: 1 },
    { q: 'Mit jelent: {离考试还有两个星期|lí kǎoshì hái yǒu liǎng ge xīngqī}。', a: 'Még két hét van a vizsgáig.', wrong: ['Két hete volt a vizsga.', 'A vizsga két hétig tart.', 'Két hétig tanulok a vizsgára.'], why: '{离|lí} időre is: „-ig még …".', point: 1 },
    { q: 'Mit jelent a {近|jìn}?', a: 'közel', wrong: ['messze', 'gyors', 'lassú'], why: '{近|jìn} „közel" — {远|yuǎn} „messze".', point: 1 },
    { q: '„a házamtól az iskoláig"', a: '{从|cóng}{我|wǒ}{家|jiā}{到|dào}{学校|xué·xiào}', wrong: ['{离|lí}{我|wǒ}{家|jiā}{到|dào}{学校|xué·xiào}', '{到|dào}{我|wǒ}{家|jiā}{从|cóng}{学校|xué·xiào}', '{从|cóng}{学校|xué·xiào}{我|wǒ}{家|jiā}{到|dào}'], why: '{从|cóng} + kezdőpont + {到|dào} + végpont.', point: 2 },
    { q: '„Hétfőtől péntekig vannak óráink."', a: '{我们|wǒ·men}{从|cóng}{星期一|xīng·qī·yī}{到|dào}{星期五|xīng·qī·wǔ}{上|shàng}{课|kè}。', wrong: ['{我们|wǒ·men}{上|shàng}{课|kè}{从|cóng}{星期一|xīng·qī·yī}{星期五|xīng·qī·wǔ}{到|dào}。', '{从|cóng}{我们|wǒ·men}{星期一|xīng·qī·yī}{上|shàng}{课|kè}{到|dào}{星期五|xīng·qī·wǔ}。', '{我们|wǒ·men}{到|dào}{星期一|xīng·qī·yī}{从|cóng}{星期五|xīng·qī·wǔ}{上|shàng}{课|kè}。'], why: 'A {从|cóng} … {到|dào} … az ige elé kerül.', point: 2 },
    { q: 'Mit jelent: {你是从哪儿来的|nǐ shì cóng nǎr lái de}？', a: 'Honnan jöttél?', wrong: ['Hová mész?', 'Hol laksz?', 'Mikor jöttél?'], why: '{从|cóng} „-ból, -tól".', point: 2 },
    { q: '„Busszal ötven perc."', a: '{坐|zuò}{公共汽车|gōng·gòng qì·chē}{要|yào}{五十|wǔ·shí}{分钟|fēn·zhōng}。', wrong: ['{坐|zuò}{公共汽车|gōng·gòng qì·chē}{五十|wǔ·shí}{分钟|fēn·zhōng}{要|yào}。', '{要|yào}{五十|wǔ·shí}{分钟|fēn·zhōng}{坐|zuò}{的|de}{公共汽车|gōng·gòng qì·chē}。', '{公共汽车|gōng·gòng qì·chē}{坐|zuò}{要|yào}{分钟|fēn·zhōng}{五十|wǔ·shí}。'], why: 'Jármű + {要|yào} + időtartam.', point: 3 },
    { q: 'Mit jelent a {要|yào} itt: {走路只要十分钟|zǒu lù zhǐ yào shí fēnzhōng}?', a: 'kell, igényel (időt)', wrong: ['akar, szándékozik', 'kér valamit', 'fog (jövő idő)'], why: '{要|yào} + időtartam: ennyi idő kell.', point: 3 },
    { q: '„Mennyi idő kell?"', a: '{要|yào}{多|duō}{长|cháng}{时间|shí·jiān}？', wrong: ['{要|yào}{几|jǐ}{点|diǎn}？', '{要|yào}{什么|shén·me}{时候|shí·hou}？', '{时间|shí·jiān}{要|yào}{多|duō}{远|yuǎn}？'], why: '{多长时间|duō cháng shíjiān} „mennyi idő".', point: 3 },
    { q: '„Gyalog csak tíz perc."', a: '{走|zǒu}{路|lù}{只|zhǐ}{要|yào}{十|shí}{分钟|fēn·zhōng}。', wrong: ['{走|zǒu}{路|lù}{要|yào}{只|zhǐ}{十|shí}{分钟|fēn·zhōng}。', '{只|zhǐ}{走|zǒu}{路|lù}{十|shí}{分钟|fēn·zhōng}{要|yào}。', '{走|zǒu}{只|zhǐ}{路|lù}{十|shí}{要|yào}{分钟|fēn·zhōng}。'], why: 'A {只|zhǐ} a {要|yào} elé kerül.', point: 3 },
    { q: '„Még alszik."', a: '{他|tā}{还|hái}{在|zài}{睡|shuì}{觉|jiào}{呢|ne}。', wrong: ['{他|tā}{在|zài}{睡|shuì}{觉|jiào}{还|hái}{呢|ne}。', '{他|tā}{睡|shuì}{觉|jiào}{还|hái}{在|zài}{呢|ne}。', '{还|hái}{他|tā}{呢|ne}{在|zài}{睡|shuì}{觉|jiào}。'], why: '{还|hái} + {在|zài} + ige + {呢|ne}.', point: 4 },
    { q: 'Mit jelent: {时间还早|shíjiān hái zǎo}。', a: 'Még korán van.', wrong: ['Már késő van.', 'Nincs időm.', 'Korán keltem.'], why: '{还|hái} „még (mindig)".', point: 4 },
    { q: 'Mit jelent a {还|hái} itt: {你还累吗|nǐ hái lèi ma}？', a: 'még mindig', wrong: ['ráadásul', 'is', 'már'], why: 'Tartós állapot: „még mindig fáradt vagy?"', point: 4 },
    { q: '„Te vagy David, ugye?"', a: '{你|nǐ}{是|shì}{大卫|Dà·wèi}{吧|ba}？', wrong: ['{你|nǐ}{是|shì}{大卫|Dà·wèi}{呢|ne}？', '{你|nǐ}{吧|ba}{是|shì}{大卫|Dà·wèi}？', '{吧|ba}{你|nǐ}{是|shì}{大卫|Dà·wèi}？'], why: 'Mondatvégi {吧|ba}: sejtés.', point: 5 },
    { q: 'Mi a különbség? {你是老师吗|nǐ shì lǎoshī ma}？ · {你是老师吧|nǐ shì lǎoshī ba}？', a: 'semleges kérdés · sejtés: „ugye tanár vagy?"', wrong: ['sejtés · semleges kérdés: „tanár vagy?"', 'kérdés · felszólítás: „legyél tanár!"', 'nincs különbség, csak más a hangsúly'], why: 'A {吧|ba} azt jelzi: „szerintem így van".', point: 5 }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 2 · 8. LECKE — 让, igekettőzés, 再 / 又, 告诉, 先…再…
   ════════════════════════════════════════════════════ */
{
  id: 'l23', no: 23, badge: '8', kicker: 'HSK 2 · 8. lecke', label: 'HSK 2 · 8. lecke',
  title: 'Hadd gondolkodjak — tanács és program',
  lead: 'Tanácsot kérsz és adsz: hagyod vagy kéred, hogy valaki tegyen valamit (让我想想), könnyedén javasolsz (看看, 休息休息), sorrendet adsz (先…再…), és megkérsz valakit, hogy mondja el még egyszer (再说一遍).',
  cando: [
    'Kifejezed, hogy valaki hagyja vagy kéri, hogy más tegyen valamit: 让 + személy + ige.',
    'Az ige megkettőzésével könnyed, rövid cselekvést mondasz: 看看, 想一想, 休息休息.',
    'Jövőbeli ismétlést (再) és múltbelit (又) megkülönböztetsz.',
    'Közölsz valamit valakivel (告诉), és sorrendet adsz meg: 先…再….'
  ],
  intro: [
    'Anna anyukája Pekingbe látogat, és Anna Zhang tanárnőtől kér tanácsot: hová vigye? A tanárnő gondolkodik, javasol, sorrendet ad. Közben megtanulod a {让|ràng} szót, amellyel azt mondod, hogy valaki <b>hagyja vagy kéri</b>, hogy más tegyen valamit.',
    'A kínai beszédet nagyon jellemzi az ige megkettőzése: {看看|kànkan}, {想想|xiǎngxiang}. Ettől a kérés, javaslat könnyedebb, barátságosabb lesz — „nézz csak körül", „gondold át egy kicsit".'
  ],
  dialogue: {
    title: 'Programterv',
    scene: 'Anna édesanyja jövő héten Pekingbe látogat. Anna óra után Zhang tanárnőtől kér tanácsot.',
    lines: [
      { who: 'Anna', zh: '{张|Zhāng}{老师|lǎo·shī}，{我|wǒ}{妈妈|mā·ma}{下|xià}{个|ge}{星期|xīng·qī}{来|lái}{北京|Běi·jīng}。{您|nín}{觉得|jué·de}{我|wǒ}{应该|yīng·gāi}{带|dài}{她|tā}{去|qù}{哪儿|nǎr}？', hu: 'Zhang tanárnő, anyukám jövő héten Pekingbe jön. Ön szerint hová vigyem?' },
      { who: 'Zhang tanárnő', zh: '{让|ràng}{我|wǒ}{想|xiǎng}{想|xiang}……{你|nǐ}{妈妈|mā·ma}{喜欢|xǐ·huan}{什么|shén·me}？', hu: 'Hadd gondolkodjak… Mit szeret az anyukád?' },
      { who: 'Anna', zh: '{她|tā}{喜欢|xǐ·huan}{喝|hē}{茶|chá}，{也|yě}{喜欢|xǐ·huan}{看|kàn}{老|lǎo}{房子|fáng·zi}。', hu: 'Szereti a teát, és szívesen nézi a régi házakat.' },
      { who: 'Zhang tanárnő', zh: '{那|nà}{你们|nǐ·men}{先|xiān}{去|qù}{胡同|hú·tòng}{看|kàn}{看|kan}，{再|zài}{去|qù}{茶馆|chá·guǎn}{喝|hē}{茶|chá}，{休息|xiū·xi}{休息|xiū·xi}。', hu: 'Akkor először nézzetek körül a hutongokban, aztán menjetek el egy teaházba, és pihenjetek egy kicsit.' },
      { who: 'Anna', zh: '{太|tài}{好|hǎo}{了|le}！{您|nín}{能|néng}{告诉|gào·su}{我|wǒ}{哪|nǎ}{个|ge}{茶馆|chá·guǎn}{好|hǎo}{吗|ma}？', hu: 'Nagyszerű! Meg tudná mondani, melyik teaház jó?' },
      { who: 'Zhang tanárnő', zh: '{我|wǒ}{一会儿|yí·huìr}{给|gěi}{你|nǐ}{发|fā}{一|yí}{个|ge}{地址|dì·zhǐ}。{你|nǐ}{妈妈|mā·ma}{来|lái}{了|le}{以后|yǐ·hòu}，{让|ràng}{她|tā}{也|yě}{来|lái}{学校|xué·xiào}{看|kàn}{看|kan}{吧|ba}！', hu: 'Mindjárt küldök egy címet. Ha az anyukád megérkezett, hozd el az iskolába is!' },
      { who: 'Anna', zh: '{好|hǎo}，{谢谢|xiè·xie}{您|nín}！{我|wǒ}{再|zài}{问|wèn}{问|wen}{她|tā}{想|xiǎng}{去|qù}{哪儿|nǎr}。', hu: 'Rendben, köszönöm! Majd megkérdezem tőle is, hová szeretne menni.' }
    ],
    notes: [
      'Az {应该|yīnggāi} „kell(ene), illik"; a {带|dài} „magával visz, elvisz".',
      'A {胡同|hútòng} a régi Peking keskeny sikátora; a {茶馆|cháguǎn} „teaház".',
      'Az {一会儿|yíhuìr} „egy kis idő (múlva)"; a {发|fā} „küld (üzenetet)", az {地址|dìzhǐ} „cím".'
    ]
  },
  points: [
    {
      title: '{让|ràng}', sub: 'hagy, kér, ráveszi, hogy …',
      pattern: 'A + {让|ràng} + B + ige',
      body: 'A {让|ràng} azt jelenti: A <b>hagyja, kéri vagy ráveszi</b> B-t, hogy tegyen valamit. {让我想想|ràng wǒ xiǎngxiang} „hadd gondolkodjak", {妈妈让我多穿衣服|māma ràng wǒ duō chuān yīfu} „anya azt mondja, öltözzek melegebben", {老师让我们写汉字|lǎoshī ràng wǒmen xiě Hànzì} „a tanár írásjegyeket írat velünk".',
      more: [
        'Engedélykérésként: {让我试试|ràng wǒ shìshi} „hadd próbáljam meg".',
        'A tagadás a {让|ràng} elé kerül: {妈妈不让我去|māma bú ràng wǒ qù} „anya nem enged el".'
      ],
      examples: [
        { zh: '{让|ràng}{我|wǒ}{想|xiǎng}{想|xiang}。', hu: 'Hadd gondolkodjak.' },
        { zh: '{老师|lǎo·shī}{让|ràng}{我们|wǒ·men}{写|xiě}{汉字|Hàn·zì}。', hu: 'A tanár írásjegyeket írat velünk.' },
        { zh: '{妈妈|mā·ma}{不|bú}{让|ràng}{我|wǒ}{喝|hē}{咖啡|kā·fēi}。', hu: 'Anya nem engedi, hogy kávét igyak.' }
      ],
      mistakes: [
        { bad: '{让|ràng}{想|xiǎng}{想|xiang}{我|wǒ}。', good: '{让|ràng}{我|wǒ}{想|xiǎng}{想|xiang}。', why: 'A {让|ràng} után előbb a személy, aztán az ige.' }
      ]
    },
    {
      title: 'Igekettőzés', sub: 'könnyed, rövid cselekvés',
      pattern: 'A + A · A + {一|yi} + A · AB + AB',
      body: 'Ha az igét megkettőzöd, a cselekvés <b>rövid, könnyed, próbálgató</b> lesz — hasonlóan az {一下|yíxià}-hez (HSK 2 3. lecke): {看看|kànkan} „nézz csak körül", {想想|xiǎngxiang} „gondold át", {试试|shìshi} „próbáld ki". Egy szótagú igénél közé {一|yi} is kerülhet: {想一想|xiǎng yi xiǎng}. Két szótagú igénél az egész szót ismételjük: {休息休息|xiūxi xiūxi} „pihenj egy kicsit", {介绍介绍|jièshào jièshào}.',
      more: [
        'A második tag (és a közbülső {一|yi}) semleges tónusú: <i>kànkan</i>, <i>xiǎng yi xiǎng</i>.',
        'Múltban {了|le} kerül a két tag közé: {他看了看|tā kànle kàn} „megnézte (röviden)".'
      ],
      tables: [
        { caption: 'Kettőzött igék',
          head: ['Alap', 'Kettőzve', 'Jelentés'],
          rows: [
            ['{看|kàn}', '{看|kàn}{看|kan}', 'nézz körül, nézd meg'],
            ['{想|xiǎng}', '{想|xiǎng}{一|yi}{想|xiang}', 'gondold át'],
            ['{休息|xiū·xi}', '{休息|xiū·xi}{休息|xiū·xi}', 'pihenj egy kicsit'],
            ['{介绍|jiè·shào}', '{介绍|jiè·shào}{介绍|jiè·shào}', 'mutasd be röviden']
          ] }
      ],
      examples: [
        { zh: '{你们|nǐ·men}{先|xiān}{去|qù}{胡同|hú·tòng}{看|kàn}{看|kan}。', hu: 'Először nézzetek körül a hutongokban.' },
        { zh: '{你|nǐ}{累|lèi}{了|le}，{休息|xiū·xi}{休息|xiū·xi}{吧|ba}。', hu: 'Elfáradtál, pihenj egy kicsit.' },
        { zh: '{这|zhè}{件|jiàn}{衣服|yī·fu}{你|nǐ}{试|shì}{试|shi}。', hu: 'Ezt a ruhát próbáld fel.' }
      ],
      mistakes: [
        { bad: '{休|xiū}{休|xiū}{息|xi}{息|xi}', good: '{休息|xiū·xi}{休息|xiū·xi}', why: 'Két szótagú igénél az egész szó ismétlődik: AB AB.' }
      ]
    },
    {
      title: '{再|zài} · {又|yòu}', sub: 'újra — a jövőben és a múltban',
      pattern: '{再|zài} + ige (jövő) · {又|yòu} + ige + {了|le} (múlt)',
      body: 'A {再|zài} „újra, még egyszer" <b>jövőbeli</b> ismétlés: {请再说一遍|qǐng zài shuō yí biàn} „kérem, mondja el még egyszer", {欢迎再来|huānyíng zài lái} „jöjjön máskor is". Jelentése „majd, (csak) később" is lehet: {明天再说|míngtiān zài shuō} „majd holnap megbeszéljük", {我再问问她|wǒ zài wènwen tā} „majd megkérdezem". A már <b>megtörtént</b> ismétlésre a {又|yòu} „megint" való: {他又来了|tā yòu lái le} „megint eljött".',
      more: [
        'A {遍|biàn} „egyszer (elejétől végéig)": {说一遍|shuō yí biàn} „elmondja egyszer", {再听一遍|zài tīng yí biàn} „meghallgatja még egyszer".'
      ],
      tables: [
        { caption: '{再|zài} vagy {又|yòu}?',
          head: ['', 'Idő', 'Példa'],
          rows: [
            ['{再|zài}', 'jövő', '{明天|míng·tiān}{再|zài}{来|lái}。'],
            ['{又|yòu}', 'múlt', '{他|tā}{昨天|zuó·tiān}{又|yòu}{来|lái}{了|le}。']
          ] }
      ],
      examples: [
        { zh: '{请|qǐng}{再|zài}{说|shuō}{一|yí}{遍|biàn}。', hu: 'Kérem, mondja el még egyszer.' },
        { zh: '{我|wǒ}{再|zài}{问|wèn}{问|wen}{她|tā}。', hu: 'Majd megkérdezem tőle.' },
        { zh: '{他|tā}{又|yòu}{没|méi}{来|lái}。', hu: 'Megint nem jött el.' }
      ],
      mistakes: [
        { bad: '{他|tā}{昨天|zuó·tiān}{再|zài}{来|lái}{了|le}。', good: '{他|tā}{昨天|zuó·tiān}{又|yòu}{来|lái}{了|le}。', why: 'Megtörtént ismétlés: {又|yòu}.' }
      ]
    },
    {
      title: '{告诉|gàosu}', sub: 'megmond, közöl valakivel',
      pattern: 'A + {告诉|gào·su} + személy + dolog',
      body: 'A {告诉|gàosu} „megmond, közöl" két tárgyas ige (HSK 2 4. lecke): előbb a személy, aztán az, amit közlünk — akár egy egész mondat. {请告诉我你的电话|qǐng gàosu wǒ nǐ de diànhuà} „mondd meg a telefonszámodat", {他告诉我他明天不来|tā gàosu wǒ tā míngtiān bù lái} „azt mondta nekem, hogy holnap nem jön".',
      more: [
        'A {说|shuō} „mond" után nem állhat közvetlenül a személy. „Megmondtam neki" = {我告诉他了|wǒ gàosu tā le} vagy {我跟他说了|wǒ gēn tā shuō le}.'
      ],
      examples: [
        { zh: '{您|nín}{能|néng}{告诉|gào·su}{我|wǒ}{哪|nǎ}{个|ge}{茶馆|chá·guǎn}{好|hǎo}{吗|ma}？', hu: 'Meg tudná mondani, melyik teaház jó?' },
        { zh: '{他|tā}{告诉|gào·su}{我|wǒ}{他|tā}{明天|míng·tiān}{不|bù}{来|lái}。', hu: 'Azt mondta nekem, hogy holnap nem jön.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{说|shuō}{他|tā}{了|le}。（= megmondtam neki）', good: '{我|wǒ}{告诉|gào·su}{他|tā}{了|le}。', why: 'Személy közvetlenül a {告诉|gàosu} után állhat, a {说|shuō} után nem.' }
      ]
    },
    {
      title: '{先|xiān} … {再|zài} …', sub: 'először …, aztán …',
      pattern: 'A + {先|xiān} + ige₁，{再|zài} + ige₂',
      body: 'Sorrend megadása: {先|xiān} „először, előbb", {再|zài} „aztán (majd)": {你们先去胡同看看，再去茶馆|nǐmen xiān qù hútòng kànkan, zài qù cháguǎn} „először nézzetek körül a hutongokban, aztán menjetek teaházba", {我先吃饭，再做作业|wǒ xiān chī fàn, zài zuò zuòyè} „előbb eszem, aztán leckét írok".',
      more: [
        'Megtörtént eseményeknél a második tag inkább {然后|ránhòu} „azután": {我先吃了饭，然后去了图书馆|wǒ xiān chīle fàn, ránhòu qùle túshūguǎn}.',
        'A {先|xiān} egymagában is gyakori: {你先走吧|nǐ xiān zǒu ba} „menj csak előre".'
      ],
      examples: [
        { zh: '{我|wǒ}{先|xiān}{吃|chī}{饭|fàn}，{再|zài}{做|zuò}{作业|zuò·yè}。', hu: 'Előbb eszem, aztán leckét írok.' },
        { zh: '{你|nǐ}{先|xiān}{走|zǒu}{吧|ba}，{我|wǒ}{一会儿|yí·huìr}{去|qù}。', hu: 'Menj csak előre, én kicsit később megyek.' }
      ]
    }
  ],
  phrases: [
    { zh: '{让|ràng}{我|wǒ}{想|xiǎng}{想|xiang}。', hu: 'Hadd gondolkodjak.' },
    { zh: '{请|qǐng}{再|zài}{说|shuō}{一|yí}{遍|biàn}。', hu: 'Kérem, mondja el még egyszer.' },
    { zh: '{你|nǐ}{能|néng}{告诉|gào·su}{我|wǒ}……{吗|ma}？', hu: 'Meg tudnád mondani, …?' },
    { zh: '{你|nǐ}{先|xiān}{休息|xiū·xi}{休息|xiū·xi}{吧|ba}。', hu: 'Pihenj előbb egy kicsit.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{让|ràng}', pinyin: 'ràng', hu: 'hagy, kér, ráveszi' },
        { zh: '{告诉|gào·su}', pinyin: 'gàosu', hu: 'megmondani, közölni' },
        { zh: '{再|zài}', pinyin: 'zài', hu: 'újra; majd' },
        { zh: '{又|yòu}', pinyin: 'yòu', hu: 'megint' },
        { zh: '{先|xiān}', pinyin: 'xiān', hu: 'először, előbb' },
        { zh: '{休息|xiū·xi}', pinyin: 'xiūxi', hu: 'pihenni' },
        { zh: '{应该|yīng·gāi}', pinyin: 'yīnggāi', hu: 'kell(ene), illik' },
        { zh: '{带|dài}', pinyin: 'dài', hu: 'magával vinni' },
        { zh: '{遍|biàn}', pinyin: 'biàn', hu: '-szor (elejétől végéig)' },
        { zh: '{一会儿|yí·huìr}', pinyin: 'yíhuìr', hu: 'egy kis idő' },
        { zh: '{房子|fáng·zi}', pinyin: 'fángzi', hu: 'ház' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{胡同|hú·tòng}', pinyin: 'hútòng', hu: 'pekingi sikátor' },
        { zh: '{茶馆|chá·guǎn}', pinyin: 'cháguǎn', hu: 'teaház' },
        { zh: '{地址|dì·zhǐ}', pinyin: 'dìzhǐ', hu: 'cím' },
        { zh: '{作业|zuò·yè}', pinyin: 'zuòyè', hu: 'házi feladat' }
      ] }
  ],
  culture: [
    { title: 'Hutongok', text: 'A {胡同|hútòng} a régi Peking keskeny sikátora, két oldalán zárt, belső udvaros házakkal ({四合院|sìhéyuàn}). Sok hutongot lebontottak, de a belváros több negyedében ma is állnak: kis boltok, kávézók, biciklik és szomszédok sakkozó csoportjai között az ember a régi városban sétálhat.' },
    { title: 'A teaház', text: 'A teaházban ({茶馆|cháguǎn}) nem sietnek: kis csészékből, többször felöntve isszák a teát, mellé magokat, aprósüteményt esznek. A tea töltésénél a fiatalabb tölt az idősebbnek; aki kap, két ujjal finoman megkocogtatja az asztalt — ez a „köszönöm" néma jele.' }
  ],
  reading: {
    title: '{妈妈|mā·ma}{来|lái}{北京|Běi·jīng}', titleHu: 'Anya Pekingbe jön',
    text: [
      { zh: '{下|xià}{个|ge}{星期|xīng·qī}{安娜|Ān·nà}{的|de}{妈妈|mā·ma}{要|yào}{来|lái}{北京|Běi·jīng}。', hu: 'Jövő héten Anna anyukája Pekingbe jön.' },
      { zh: '{张|Zhāng}{老师|lǎo·shī}{让|ràng}{安娜|Ān·nà}{先|xiān}{带|dài}{妈妈|mā·ma}{去|qù}{胡同|hú·tòng}{看|kàn}{看|kan}，{再|zài}{去|qù}{茶馆|chá·guǎn}{喝|hē}{茶|chá}。', hu: 'Zhang tanárnő azt tanácsolta, hogy Anna először vigye el az anyját a hutongokba, aztán egy teaházba.' },
      { zh: '{老师|lǎo·shī}{还|hái}{告诉|gào·su}{安娜|Ān·nà}{一|yí}{个|ge}{好|hǎo}{茶馆|chá·guǎn}{的|de}{地址|dì·zhǐ}。', hu: 'A tanárnő egy jó teaház címét is megadta Annának.', par: true },
      { zh: '{安娜|Ān·nà}{的|de}{妈妈|mā·ma}{不|bú}{会|huì}{说|shuō}{汉语|Hàn·yǔ}，{安娜|Ān·nà}{想|xiǎng}{教|jiāo}{她|tā}{几|jǐ}{句|jù}{简单|jiǎn·dān}{的|de}{话|huà}。', hu: 'Anna anyukája nem tud kínaiul, Anna megtanít neki néhány egyszerű mondatot.' },
      { zh: '{妈妈|mā·ma}{说|shuō}：“{我|wǒ}{先|xiān}{学|xué}‘{你好|nǐ hǎo}’{和|hé}‘{谢谢|xiè·xie}’，{别|bié}{的|de}{到|dào}{北京|Běi·jīng}{再|zài}{学|xué}！”', hu: 'Az anyukája azt mondta: „Előbb megtanulom a köszönést meg azt, hogy köszönöm, a többit majd Pekingben!"', par: true }
    ],
    words: [ { zh: '{句|jù}', hu: 'mondat (mérőszó)' }, { zh: '{简单|jiǎn·dān}', hu: 'egyszerű' } ],
    questions: [
      { q: 'Ki jön Pekingbe?', a: 'Anna anyukája', wrong: ['Zhang tanárnő anyja', 'Anna húga', 'Wang Ming anyukája'], why: '{安娜的妈妈要来北京|Ān\'nà de māma yào lái Běijīng}.' },
      { q: 'Hová menjenek először?', a: 'a hutongokba', wrong: ['egy teaházba', 'az iskolába', 'a Nagy Falhoz'], why: '{先带妈妈去胡同看看|xiān dài māma qù hútòng kànkan}.' },
      { q: 'Mit adott meg a tanárnő Annának?', a: 'egy teaház címét', wrong: ['a telefonszámát', 'egy szálloda címét', 'egy tankönyvet'], why: '{一个好茶馆的地址|yí ge hǎo cháguǎn de dìzhǐ}.' },
      { q: 'Mit tanul meg az anyukája először?', a: 'a köszönést és a „köszönömöt"', wrong: ['a számokat egytől tízig', 'néhány írásjegyet', 'a négy tónust'], why: '{我先学你好和谢谢|wǒ xiān xué nǐ hǎo hé xièxie}.' }
    ]
  },
  quiz: [
    { q: '„Hadd gondolkodjak."', a: '{让|ràng}{我|wǒ}{想|xiǎng}{想|xiang}。', wrong: ['{我|wǒ}{让|ràng}{想|xiǎng}{想|xiang}。', '{让|ràng}{想|xiǎng}{想|xiang}{我|wǒ}。', '{想|xiǎng}{想|xiang}{让|ràng}{我|wǒ}。'], why: '{让|ràng} + személy + ige.', point: 1 },
    { q: 'Mit jelent: {妈妈不让我去|māma bú ràng wǒ qù}。', a: 'Anya nem enged el.', wrong: ['Anya nem akar elmenni.', 'Anya nem jön velem.', 'Nem engedem el anyát.'], why: '{不让|bú ràng} „nem hagyja, nem engedi".', point: 1 },
    { q: 'Mit jelent: {老师让我们写汉字|lǎoshī ràng wǒmen xiě Hànzì}。', a: 'A tanár írásjegyeket írat velünk.', wrong: ['A tanár írásjegyeket ír nekünk.', 'Írásjegyeket írunk a tanárnak.', 'A tanár nem engedi, hogy írjunk.'], why: 'A + {让|ràng} + B + ige: A ráveszi B-t.', point: 1 },
    { q: 'Mit jelent: {让我试试|ràng wǒ shìshi}。', a: 'Hadd próbáljam meg.', wrong: ['Próbáld meg te!', 'Ne próbáld meg!', 'Már kipróbáltam.'], why: '{让我|ràng wǒ} … „hadd …".', point: 1 },
    { q: 'Mit fejez ki az igekettőzés: {看看|kànkan}?', a: 'rövid, könnyed cselekvést: „nézz körül"', wrong: ['többes számot: „sok nézelődés"', 'múlt időt: „körülnézett már"', 'tagadást: „ne nézz oda"'], why: 'A kettőzés lágyítja, rövidíti a cselekvést.', point: 2 },
    { q: '„Pihenj egy kicsit!"', a: '{你|nǐ}{休息|xiū·xi}{休息|xiū·xi}{吧|ba}！', wrong: ['{你|nǐ}{休|xiū}{休|xiū}{息|xi}{息|xi}{吧|ba}！', '{你|nǐ}{休息|xiū·xi}{息|xi}{吧|ba}！', '{你|nǐ}{休|xiū}{息|xi}{一|yi}{息|xi}{吧|ba}！'], why: 'Két szótagú igénél: AB AB.', point: 2 },
    { q: 'Melyik NEM helyes kettőzés?', a: '{想|xiǎng}{想|xiang}{一|yi}', wrong: ['{想|xiǎng}{想|xiang}', '{想|xiǎng}{一|yi}{想|xiang}', '{试|shì}{试|shi}'], why: 'A minták: AA vagy A {一|yi} A.', point: 2 },
    { q: '„Kérem, mondja el még egyszer."', a: '{请|qǐng}{再|zài}{说|shuō}{一|yí}{遍|biàn}。', wrong: ['{请|qǐng}{又|yòu}{说|shuō}{一|yí}{遍|biàn}。', '{请|qǐng}{说|shuō}{再|zài}{一|yí}{遍|biàn}。', '{再|zài}{请|qǐng}{一|yí}{遍|biàn}{说|shuō}。'], why: 'Jövőbeli ismétlés: {再|zài} + ige.', point: 3 },
    { q: '„Tegnap megint eljött." — melyik szó kell?', a: '{又|yòu}', wrong: ['{再|zài}', '{还|hái}', '{就|jiù}'], why: 'Megtörtént ismétlés: {又|yòu}.', point: 3 },
    { q: 'Mit jelent: {明天再说|míngtiān zài shuō}。', a: 'Majd holnap megbeszéljük.', wrong: ['Holnap újra elmondta.', 'Holnap is beszélt.', 'Holnap ne beszélj!'], why: '{再|zài} „majd, később".', point: 3 },
    { q: 'Mit jelent: {欢迎再来|huānyíng zài lái}！', a: 'Jöjjön máskor is!', wrong: ['Köszönjük, hogy itt volt!', 'Ne jöjjön többet!', 'Megint itt van?'], why: '{再来|zài lái} „újra eljön (a jövőben)".', point: 3 },
    { q: '„Mondd meg a telefonszámodat."', a: '{请|qǐng}{告诉|gào·su}{我|wǒ}{你|nǐ}{的|de}{电话|diàn·huà}。', wrong: ['{请|qǐng}{说|shuō}{我|wǒ}{你|nǐ}{的|de}{电话|diàn·huà}。', '{请|qǐng}{告诉|gào·su}{你|nǐ}{的|de}{电话|diàn·huà}{我|wǒ}。', '{请|qǐng}{我|wǒ}{告诉|gào·su}{你|nǐ}{的|de}{电话|diàn·huà}。'], why: '{告诉|gàosu} + személy + dolog.', point: 4 },
    { q: '„Megmondtam neki."', a: '{我|wǒ}{告诉|gào·su}{他|tā}{了|le}。', wrong: ['{我|wǒ}{说|shuō}{他|tā}{了|le}。', '{我|wǒ}{告诉|gào·su}{了|le}{给|gěi}{他|tā}。', '{他|tā}{我|wǒ}{告诉|gào·su}{了|le}。'], why: 'A {说|shuō} után nem állhat a személy.', point: 4 },
    { q: '„Előbb eszem, aztán leckét írok."', a: '{我|wǒ}{先|xiān}{吃|chī}{饭|fàn}，{再|zài}{做|zuò}{作业|zuò·yè}。', wrong: ['{我|wǒ}{再|zài}{吃|chī}{饭|fàn}，{先|xiān}{做|zuò}{作业|zuò·yè}。', '{先|xiān}{我|wǒ}{吃|chī}{饭|fàn}{再|zài}，{做|zuò}{作业|zuò·yè}。', '{我|wǒ}{吃|chī}{饭|fàn}{先|xiān}，{作业|zuò·yè}{再|zài}{做|zuò}。'], why: '{先|xiān} + ige₁, {再|zài} + ige₂.', point: 5 },
    { q: 'Mit jelent a {先|xiān}?', a: 'először, előbb', wrong: ['később, majd', 'már, máris', 'még mindig'], why: '{先|xiān} … {再|zài} … „először …, aztán …".', point: 5 },
    { q: 'Mit jelent az {应该|yīnggāi}?', a: 'kell(ene), illik', wrong: ['szabad, lehet', 'tud, képes', 'szeretne'], why: '{我应该带她去哪儿|wǒ yīnggāi dài tā qù nǎr}？ „Hová kellene vinnem?"' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 2 · 9. LECKE — eredménykiegészítők: 完, 懂, 见, 到, 好, 错, 对 · 没 + ige + kieg. · 第
   ════════════════════════════════════════════════════ */
{
  id: 'l24', no: 24, badge: '9', kicker: 'HSK 2 · 9. lecke', label: 'HSK 2 · 9. lecke',
  title: 'Megértetted? — a cselekvés eredménye',
  lead: 'Elmondod, mi lett a cselekvés eredménye: befejezted (做完了), megértetted (听懂了), megtaláltad (找到了), elrontottad (写错了) — vagy épp nem (没听懂), és sorszámot mondasz (第三题).',
  cando: [
    'Eredménykiegészítővel mondod a cselekvés eredményét: 做完, 听懂, 看见, 找到.',
    'Megkülönbözteted a cselekvést és az eredményt: 看 — 看见, 找 — 找到.',
    'Tagadod az eredményt: 没 + ige + kiegészítő (没听懂, 没找到).',
    'Sorszámot mondasz: 第一, 第三题, 第二次.'
  ],
  intro: [
    'A magyar igekötő („meg-, el-, végig-") megmutatja, hogy a cselekvésnek eredménye is lett: „olvas" — „kiolvas", „keres" — „megtalál". A kínai erre egy második szótagot tesz az ige mögé: ez az <b>eredménykiegészítő</b>. {做|zuò} „csinál" → {做完|zuòwán} „befejez", {找|zhǎo} „keres" → {找到|zhǎodào} „megtalál".',
    'David és Anna a könyvtárban tanulnak: van, amit már megcsináltak, van, amit nem értenek, és van, amit nem találnak. Közben a sorszámokat is megtanulod.'
  ],
  dialogue: {
    title: 'A könyvtárban',
    scene: 'Este a könyvtárban. David és Anna együtt készülnek a holnapi órára.',
    lines: [
      { who: 'David', zh: '{安娜|Ān·nà}，{今天|jīn·tiān}{的|de}{作业|zuò·yè}{你|nǐ}{做|zuò}{完|wán}{了|le}{吗|ma}？', hu: 'Anna, megcsináltad a mai leckét?' },
      { who: 'Anna', zh: '{还|hái}{没|méi}{做|zuò}{完|wán}。{第|dì}{三|sān}{题|tí}{我|wǒ}{没|méi}{看|kàn}{懂|dǒng}。', hu: 'Még nem fejeztem be. A harmadik feladatot nem értem.' },
      { who: 'David', zh: '{我|wǒ}{看|kàn}{看|kan}……{这|zhè}{个|ge}{字|zì}{你|nǐ}{看|kàn}{错|cuò}{了|le}，{不|bú}{是|shì}“{大|dà}”，{是|shì}“{太|tài}”。', hu: 'Hadd nézzem… Ezt az írásjegyet rosszul olvastad: nem a „nagy", hanem a „túl".' },
      { who: 'Anna', zh: '{哦|ò}，{我|wǒ}{懂|dǒng}{了|le}！{谢谢|xiè·xie}。{你|nǐ}{的|de}{汉语|Hàn·yǔ}{书|shū}{找|zhǎo}{到|dào}{了|le}{吗|ma}？', hu: 'Ó, már értem! Köszi. Megtaláltad a kínai könyvedet?' },
      { who: 'David', zh: '{没|méi}{找|zhǎo}{到|dào}。{我|wǒ}{今天|jīn·tiān}{去|qù}{书店|shū·diàn}，{也|yě}{没|méi}{买|mǎi}{到|dào}。', hu: 'Nem találtam meg. Ma elmentem a könyvesboltba, de ott sem kaptam.' },
      { who: 'Anna', zh: '{我|wǒ}{刚才|gāng·cái}{在|zài}{教室|jiào·shì}{看|kàn}{见|jiàn}{一|yì}{本|běn}，{是|shì}{不|bu}{是|shì}{你|nǐ}{的|de}？', hu: 'Az előbb láttam egyet a tanteremben, nem a tiéd?' },
      { who: 'David', zh: '{太|tài}{好|hǎo}{了|le}！{我|wǒ}{马上|mǎ·shàng}{去|qù}{拿|ná}！', hu: 'Nagyszerű! Rögtön megyek érte!' }
    ],
    notes: [
      'A {作业|zuòyè} „házi feladat", a {题|tí} „feladat, kérdés (dolgozatban)".',
      'A {刚才|gāngcái} „az előbb, épp most"; a {马上|mǎshàng} „azonnal, rögtön".',
      'A {还没|hái méi} … „még nem …" — részletesen a HSK 2 14. leckéjében.'
    ]
  },
  points: [
    {
      title: 'ige + {完|wán}', sub: 'befejez — az első eredménykiegészítő',
      pattern: 'ige + {完|wán} (+ tárgy) + {了|le}',
      body: 'A kínai ige gyakran csak a cselekvést nevezi meg; az <b>eredményt</b> egy második tag adja, amely közvetlenül az ige mögé kerül. A {完|wán} „vége, kész": {做完|zuòwán} „megcsinál, befejez", {吃完|chīwán} „megeszik (mindet)", {看完|kànwán} „végigolvas, végignéz". A magyar igekötő hasonló szerepű.',
      more: [
        'A tárgy a kiegészítő után jön: {我看完这本书了|wǒ kànwán zhè běn shū le} „kiolvastam ezt a könyvet" — vagy előre kerül témaként: {作业你做完了吗|zuòyè nǐ zuòwán le ma}？',
        'Az ige és a kiegészítő közé semmi nem kerülhet.'
      ],
      examples: [
        { zh: '{作业|zuò·yè}{你|nǐ}{做|zuò}{完|wán}{了|le}{吗|ma}？', hu: 'Megcsináltad a leckét?' },
        { zh: '{我|wǒ}{看|kàn}{完|wán}{这|zhè}{本|běn}{书|shū}{了|le}。', hu: 'Kiolvastam ezt a könyvet.' },
        { zh: '{吃|chī}{完|wán}{饭|fàn}{我们|wǒ·men}{去|qù}{散步|sàn bù}{吧|ba}。', hu: 'Ha megettük az ebédet, menjünk sétálni.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{做|zuò}{作业|zuò·yè}{完|wán}{了|le}。', good: '{我|wǒ}{做|zuò}{完|wán}{作业|zuò·yè}{了|le}。', why: 'A kiegészítő közvetlenül az ige mögé kerül, a tárgy utánuk.' }
      ]
    },
    {
      title: '{懂|dǒng} · {见|jiàn}', sub: 'megért, meghall, meglát',
      pattern: '{听|tīng} / {看|kàn} + {懂|dǒng} / {见|jiàn}',
      body: 'A {听|tīng} „hallgat" és a {看|kàn} „néz" csak a figyelmet jelenti — nem biztos, hogy eredménye is van. Ha <b>megvan</b> az eredmény: {听见|tīngjiàn} „meghall", {看见|kànjiàn} „meglát", {听懂|tīngdǒng} „(hallva) megért", {看懂|kàndǒng} „(olvasva) megért".',
      tables: [
        { caption: 'Cselekvés és eredmény',
          head: ['Cselekvés', 'Eredmény: érzékelés', 'Eredmény: megértés'],
          rows: [
            ['{听|tīng} hallgat', '{听|tīng}{见|jiàn} meghall', '{听|tīng}{懂|dǒng} megért'],
            ['{看|kàn} néz, olvas', '{看|kàn}{见|jiàn} meglát', '{看|kàn}{懂|dǒng} megért']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{听|tīng}{懂|dǒng}{了|le}{吗|ma}？', hu: 'Megértetted (amit hallottál)?' },
        { zh: '{我|wǒ}{刚才|gāng·cái}{在|zài}{教室|jiào·shì}{看|kàn}{见|jiàn}{他|tā}{了|le}。', hu: 'Az előbb láttam őt a tanteremben.' },
        { zh: '{这|zhè}{本|běn}{书|shū}{我|wǒ}{看|kàn}{懂|dǒng}{了|le}。', hu: 'Ezt a könyvet megértettem.' }
      ]
    },
    {
      title: '{到|dào} · {好|hǎo} · {错|cuò} · {对|duì}', sub: 'siker, elkészülés, hiba, helyesség',
      pattern: 'ige + {到|dào} / {好|hǎo} / {错|cuò} / {对|duì}',
      body: 'További gyakori kiegészítők. {到|dào} — <b>elérés, siker</b>: {找到|zhǎodào} „megtalál", {买到|mǎidào} „sikerül megvenni". {好|hǎo} — <b>rendben elkészült</b>: {做好|zuòhǎo} „elkészít", {准备好|zhǔnbèi hǎo} „felkészül". {错|cuò} — <b>rosszul</b>: {写错|xiěcuò} „elír", {看错|kàncuò} „rosszul olvas, félrenéz". {对|duì} — <b>helyesen</b>: {说对|shuōduì} „jól mond", {做对|zuòduì} „jól old meg".',
      more: [
        'A {找|zhǎo} „keres" és a {找到|zhǎodào} „megtalál" különbsége pontosan a magyar „keres" — „megtalál": {我找了很长时间，没找到|wǒ zhǎole hěn cháng shíjiān, méi zhǎodào} „sokáig kerestem, de nem találtam".'
      ],
      tables: [
        { caption: 'Kiegészítők',
          head: ['Kieg.', 'Jelentés', 'Példa'],
          rows: [
            ['{到|dào}', 'elérés, siker', '{找|zhǎo}{到|dào} megtalál'],
            ['{好|hǎo}', 'rendben kész', '{做|zuò}{好|hǎo} elkészít'],
            ['{错|cuò}', 'rosszul', '{写|xiě}{错|cuò} elír'],
            ['{对|duì}', 'helyesen', '{说|shuō}{对|duì} jól mond']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{的|de}{书|shū}{找|zhǎo}{到|dào}{了|le}{吗|ma}？', hu: 'Megtaláltad a könyvedet?' },
        { zh: '{这|zhè}{个|ge}{字|zì}{你|nǐ}{写|xiě}{错|cuò}{了|le}。', hu: 'Ezt az írásjegyet elírtad.' },
        { zh: '{饭|fàn}{做|zuò}{好|hǎo}{了|le}，{来|lái}{吃|chī}{吧|ba}！', hu: 'Kész az étel, gyertek enni!' }
      ]
    },
    {
      title: '{没|méi} + ige + kiegészítő', sub: 'az eredmény elmaradt',
      pattern: '{没|méi}({有|yǒu}) + ige + kiegészítő (nincs {了|le})',
      body: 'Ha az eredmény elmaradt, {没|méi} (vagy {没有|méiyǒu}) kerül az ige elé, és ilyenkor <b>nincs {了|le}</b>: {我没听懂|wǒ méi tīngdǒng} „nem értettem", {我没找到|wǒ méi zhǎodào} „nem találtam meg", {他没买到|tā méi mǎidào} „nem sikerült megvennie". Kérdés: … {了吗|le ma}？ vagy … {了没有|le méiyǒu}？',
      more: [
        'Válasz egy szóval: {找到了|zhǎodào le} „megvan" — {没找到|méi zhǎodào} „nincs meg".',
        'A „nem értem (nem tudom megérteni)" gyakori formája {听不懂|tīng bu dǒng}: a {不|bu} a két tag közé kerül. Ezt a lehetőséget kifejező alakot később tanulod részletesen.'
      ],
      examples: [
        { zh: '{我|wǒ}{没|méi}{听|tīng}{懂|dǒng}，{请|qǐng}{再|zài}{说|shuō}{一|yí}{遍|biàn}。', hu: 'Nem értettem, kérem, mondja el még egyszer.' },
        { zh: '{我|wǒ}{去|qù}{书店|shū·diàn}，{也|yě}{没|méi}{买|mǎi}{到|dào}。', hu: 'Elmentem a könyvesboltba, de ott sem kaptam.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{没|méi}{找|zhǎo}{到|dào}{了|le}。', good: '{我|wǒ}{没|méi}{找|zhǎo}{到|dào}。', why: 'Tagadásban nincs {了|le}.' },
        { bad: '{我|wǒ}{不|bù}{听|tīng}{懂|dǒng}。', good: '{我|wǒ}{没|méi}{听|tīng}{懂|dǒng}。', why: 'Az eredmény elmaradását {没|méi} tagadja.' }
      ]
    },
    {
      title: '{第|dì} + szám', sub: 'sorszámok: első, második, harmadik',
      pattern: '{第|dì} + szám + (mérőszó) + főnév',
      body: 'A sorszámnév a {第|dì} + szám: {第一|dì-yī} „első", {第三题|dì-sān tí} „a harmadik feladat", {第二课|dì-èr kè} „a második lecke", {第一次|dì-yī cì} „első alkalommal". A mérőszó a szám után jön: {第三个人|dì-sān ge rén} „a harmadik ember".',
      more: [
        'Dátumoknál és emeleteknél nem kell {第|dì}: {三月|sānyuè} „március", {三楼|sān lóu} „a harmadik szint". Figyelem: Kínában a földszint az {一楼|yī lóu}, így a {三楼|sān lóu} magyarul a második emelet!',
        'A {第二|dì-èr} „második": itt sosem {两|liǎng}.'
      ],
      examples: [
        { zh: '{第|dì}{三|sān}{题|tí}{我|wǒ}{没|méi}{看|kàn}{懂|dǒng}。', hu: 'A harmadik feladatot nem értem.' },
        { zh: '{这|zhè}{是|shì}{我|wǒ}{第一|dì·yī}{次|cì}{来|lái}{中国|Zhōng·guó}。', hu: 'Most vagyok először Kínában.' },
        { zh: '{我们|wǒ·men}{的|de}{教室|jiào·shì}{在|zài}{三|sān}{楼|lóu}。', hu: 'A tantermünk a harmadik szinten (magyarul: a második emeleten) van.' }
      ],
      mistakes: [
        { bad: '{三|sān}{第|dì}{题|tí}', good: '{第|dì}{三|sān}{题|tí}', why: 'A {第|dì} a szám elé kerül.' }
      ]
    }
  ],
  phrases: [
    { zh: '{我|wǒ}{听|tīng}{懂|dǒng}{了|le}。', hu: 'Értem. (Megértettem.)' },
    { zh: '{我|wǒ}{没|méi}{听|tīng}{懂|dǒng}。', hu: 'Nem értettem.' },
    { zh: '{你|nǐ}{找|zhǎo}{到|dào}{了|le}{吗|ma}？', hu: 'Megtaláltad?' },
    { zh: '{饭|fàn}{做|zuò}{好|hǎo}{了|le}！', hu: 'Kész az étel!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{完|wán}', pinyin: 'wán', hu: 'befejezni; vége' },
        { zh: '{懂|dǒng}', pinyin: 'dǒng', hu: 'érteni' },
        { zh: '{错|cuò}', pinyin: 'cuò', hu: 'hibás, rossz' },
        { zh: '{找到|zhǎo·dào}', pinyin: 'zhǎodào', hu: 'megtalálni' },
        { zh: '{看见|kàn·jiàn}', pinyin: 'kànjiàn', hu: 'meglátni' },
        { zh: '{第|dì}', pinyin: 'dì', hu: 'sorszám előtagja' },
        { zh: '{题|tí}', pinyin: 'tí', hu: 'feladat, kérdés' },
        { zh: '{准备|zhǔn·bèi}', pinyin: 'zhǔnbèi', hu: 'készülni, előkészít' },
        { zh: '{刚才|gāng·cái}', pinyin: 'gāngcái', hu: 'az előbb' },
        { zh: '{马上|mǎ·shàng}', pinyin: 'mǎshàng', hu: 'azonnal' },
        { zh: '{教室|jiào·shì}', pinyin: 'jiàoshì', hu: 'tanterem' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{书店|shū·diàn}', pinyin: 'shūdiàn', hu: 'könyvesbolt' },
        { zh: '{楼|lóu}', pinyin: 'lóu', hu: 'emelet; épület' },
        { zh: '{散步|sàn bù}', pinyin: 'sàn bù', hu: 'sétálni' },
        { zh: '{听见|tīng·jiàn}', pinyin: 'tīngjiàn', hu: 'meghallani' }
      ] }
  ],
  culture: [
    { title: 'Hogyan gépelnek kínaiul?', text: 'A kínaiak telefonon és számítógépen pinyinnel gépelnek: beírják a kiejtést (például „hanzi"), és a felkínált írásjegyek közül kiválasztják a helyeset. Mivel sok írásjegynek azonos a kiejtése, gyakori hiba, hogy valaki rossz írásjegyet választ — ilyenkor mondják: {打错字了|dǎcuò zì le} „elgépeltem".' },
    { title: 'Az emeletek számozása', text: 'Kínában az utcaszint az első emelet ({一楼|yī lóu}), a magyar „első emelet" tehát ott a {二楼|èr lóu}. Sok épületben hiányzik a 4. és a 14. emelet: a {四|sì} „négy" kiejtése hasonlít a {死|sǐ} „halál" szóéhoz, ezért szerencsétlen számnak tartják.' }
  ],
  reading: {
    title: '{第一|dì·yī}{次|cì}{考试|kǎo·shì}', titleHu: 'Az első dolgozat',
    text: [
      { zh: '{今天|jīn·tiān}{我们|wǒ·men}{有|yǒu}{第一|dì·yī}{次|cì}{汉语|Hàn·yǔ}{考试|kǎo·shì}。', hu: 'Ma volt az első kínai dolgozatunk.' },
      { zh: '{王|Wáng}{老师|lǎo·shī}{说|shuō}{的|de}{话|huà}，{我|wǒ}{都|dōu}{听|tīng}{懂|dǒng}{了|le}。', hu: 'Amit Wang tanár mondott, mindent megértettem.' },
      { zh: '{但是|dàn·shì}{第|dì}{五|wǔ}{题|tí}{我|wǒ}{写|xiě}{错|cuò}{了|le}{两|liǎng}{个|ge}{字|zì}。', hu: 'De az ötödik feladatban két írásjegyet elírtam.', par: true },
      { zh: '{大卫|Dà·wèi}{第一|dì·yī}{个|ge}{做|zuò}{完|wán}，{他|tā}{的|de}{题|tí}{都|dōu}{做|zuò}{对|duì}{了|le}。', hu: 'David végzett elsőként, és minden feladatot jól oldott meg.' },
      { zh: '{考试|kǎo·shì}{以后|yǐ·hòu}，{我|wǒ}{没|méi}{找|zhǎo}{到|dào}{我|wǒ}{的|de}{笔|bǐ}，{是|shì}{大卫|Dà·wèi}{帮|bāng}{我|wǒ}{找|zhǎo}{到|dào}{的|de}。', hu: 'A dolgozat után nem találtam a tollamat; David segített megtalálni.', par: true }
    ],
    words: [ { zh: '{笔|bǐ}', hu: 'toll' } ],
    questions: [
      { q: 'Mennyit értett meg Anna a tanár szavaiból?', a: 'mindent', wrong: ['semmit', 'a felét', 'csak a számokat'], why: '{我都听懂了|wǒ dōu tīngdǒng le}.' },
      { q: 'Mit rontott el Anna?', a: 'két írásjegyet az ötödik feladatban', wrong: ['két írásjegyet az első feladatban', 'öt írásjegyet a második feladatban', 'a harmadik feladatot egészében'], why: '{第五题我写错了两个字|dì-wǔ tí wǒ xiěcuò le liǎng ge zì}.' },
      { q: 'Hogy sikerült David dolgozata?', a: 'elsőként végzett, mindent jól csinált', wrong: ['utolsóként végzett, sok hibával', 'nem tudta időben befejezni', 'nem értette a feladatokat'], why: '{第一个做完，都做对了|dì-yī ge zuòwán, dōu zuòduì le}.' },
      { q: 'Ki segített megtalálni Anna tollát?', a: 'David', wrong: ['Wang tanár', 'Liu Fang', 'senki'], why: '{是大卫帮我找到的|shì Dàwèi bāng wǒ zhǎodào de}.' }
    ]
  },
  quiz: [
    { q: '„Megcsináltad a leckét?"', a: '{作业|zuò·yè}{你|nǐ}{做|zuò}{完|wán}{了|le}{吗|ma}？', wrong: ['{作业|zuò·yè}{你|nǐ}{完|wán}{做|zuò}{了|le}{吗|ma}？', '{你|nǐ}{做|zuò}{作业|zuò·yè}{完|wán}{吗|ma}{了|le}？', '{完|wán}{作业|zuò·yè}{你|nǐ}{做|zuò}{了|le}{吗|ma}？'], why: 'Ige + {完|wán} + {了|le}.', point: 1 },
    { q: '„Kiolvastam ezt a könyvet."', a: '{我|wǒ}{看|kàn}{完|wán}{这|zhè}{本|běn}{书|shū}{了|le}。', wrong: ['{我|wǒ}{看|kàn}{这|zhè}{本|běn}{书|shū}{完|wán}{了|le}。', '{我|wǒ}{完|wán}{看|kàn}{这|zhè}{本|běn}{书|shū}{了|le}。', '{这|zhè}{本|běn}{完|wán}{书|shū}{我|wǒ}{看|kàn}{了|le}。'], why: 'A kiegészítő az ige mögé, a tárgy utánuk kerül.', point: 1 },
    { q: 'Mi a különbség: {看|kàn} · {看见|kànjiàn}?', a: 'néz · meglát (eredmény)', wrong: ['meglát · néz (eredmény nélkül)', 'olvas · leír', 'néz · megért'], why: 'A {见|jiàn} az érzékelés eredménye.', point: 2 },
    { q: 'Mit jelent: {你听懂了吗|nǐ tīngdǒng le ma}？', a: 'Megértetted (amit hallottál)?', wrong: ['Meghallgattad már a felvételt?', 'Hallottad a zenét a szomszédban?', 'Hallasz engem, vagy halkan beszélek?'], why: '{听懂|tīngdǒng} „hallva megért".', point: 2 },
    { q: '„Megláttam őt."', a: '{我|wǒ}{看|kàn}{见|jiàn}{他|tā}{了|le}。', wrong: ['{我|wǒ}{看|kàn}{他|tā}{见|jiàn}{了|le}。', '{我|wǒ}{见|jiàn}{看|kàn}{他|tā}{了|le}。', '{他|tā}{我|wǒ}{看|kàn}{了|le}{见|jiàn}。'], why: '{看见|kànjiàn} együtt marad.', point: 2 },
    { q: 'Mit jelent a {找到|zhǎodào}?', a: 'megtalál', wrong: ['keres', 'elveszít', 'megérkezik'], why: '{找|zhǎo} „keres" + {到|dào} „elér".', point: 3 },
    { q: 'Mit jelent: {这个字你写错了|zhège zì nǐ xiěcuò le}。', a: 'Ezt az írásjegyet elírtad.', wrong: ['Ezt az írásjegyet jól írtad.', 'Ezt az írásjegyet nem írtad le.', 'Ezt az írásjegyet nem ismered.'], why: '{错|cuò} „rosszul".', point: 3 },
    { q: 'Melyik kiegészítő jelenti: „rendben elkészült"?', a: '{好|hǎo}', wrong: ['{错|cuò}', '{见|jiàn}', '{懂|dǒng}'], why: '{做好|zuòhǎo} „elkészít".', point: 3 },
    { q: '„Jól mondtad!"', a: '{你|nǐ}{说|shuō}{对|duì}{了|le}！', wrong: ['{你|nǐ}{对|duì}{说|shuō}{了|le}！', '{你|nǐ}{说|shuō}{错|cuò}{了|le}！', '{对|duì}{你|nǐ}{说|shuō}{了|le}！'], why: '{说对|shuōduì} „jól mond".', point: 3 },
    { q: '„Nem értettem." (amit hallottam)', a: '{我|wǒ}{没|méi}{听|tīng}{懂|dǒng}。', wrong: ['{我|wǒ}{不|bù}{听|tīng}{懂|dǒng}{了|le}。', '{我|wǒ}{没|méi}{听|tīng}{懂|dǒng}{了|le}。', '{我|wǒ}{听|tīng}{没|méi}{懂|dǒng}。'], why: '{没|méi} + ige + kiegészítő, {了|le} nélkül.', point: 4 },
    { q: '„Nem találtam meg."', a: '{我|wǒ}{没|méi}{找|zhǎo}{到|dào}。', wrong: ['{我|wǒ}{不|bù}{找|zhǎo}{到|dào}。', '{我|wǒ}{没|méi}{找|zhǎo}{到|dào}{了|le}。', '{我|wǒ}{找|zhǎo}{没|méi}{到|dào}。'], why: '{没|méi} + ige + kiegészítő.', point: 4 },
    { q: 'Miért hibás: {我没买到了|wǒ méi mǎidào le}?', a: 'tagadásban nem kell {了|le}', wrong: ['a {没|méi} helyett {不|bù} kell', 'a {到|dào} a {买|mǎi} elé kerül', 'nem hibás, ez a helyes alak'], why: '{我没买到|wǒ méi mǎidào}.', point: 4 },
    { q: '„a harmadik feladat"', a: '{第|dì}{三|sān}{题|tí}', wrong: ['{三|sān}{第|dì}{题|tí}', '{题|tí}{第|dì}{三|sān}', '{第|dì}{题|tí}{三|sān}'], why: '{第|dì} + szám + főnév.', point: 5 },
    { q: '„a harmadik ember"', a: '{第|dì}{三|sān}{个|ge}{人|rén}', wrong: ['{第|dì}{三|sān}{人|rén}{个|ge}', '{三|sān}{个|ge}{第|dì}{人|rén}', '{个|ge}{第|dì}{三|sān}{人|rén}'], why: '{第|dì} + szám + mérőszó + főnév.', point: 5 },
    { q: 'Kínában a {三楼|sān lóu} — magyar szóhasználattal melyik szint?', a: 'a második emelet', wrong: ['a harmadik emelet', 'a földszint', 'a negyedik emelet'], why: 'Kínában a földszint az {一楼|yī lóu}.', point: 5 },
    { q: 'Mit jelent a {马上|mǎshàng}?', a: 'azonnal, rögtön', wrong: ['lóháton, gyorsan', 'holnap reggel', 'az előbb'], why: 'Szó szerint „lóháton" — de jelentése „azonnal".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 2 · 10. LECKE — 别, 别…了, 正在…呢, testrész + 疼, gyakoriság
   ════════════════════════════════════════════════════ */
{
  id: 'l25', no: 25, badge: '10', kicker: 'HSK 2 · 10. lecke', label: 'HSK 2 · 10. lecke',
  title: 'Ne aggódj! — betegség és orvos',
  lead: 'Orvosnál elmondod, mi a bajod (我头疼, 我感冒了), megérted, hányszor kell bevenni a gyógyszert (一天三次), tiltasz és nyugtatsz (别担心, 别看手机了), és jelzed, hogy épp csinálsz valamit (我正在睡觉呢).',
  cando: [
    'Tiltasz vagy nyugtatsz: 别 + ige (别担心, 别着急).',
    'Megkéred valakit, hogy hagyja abba: 别…了.',
    'Kifejezed, hogy épp most csinálsz valamit: 正在…呢.',
    'Orvosnál elmondod, mi fáj, és megérted a gyakoriságot: 一天三次.'
  ],
  intro: [
    'Anna megbetegedett: fáj a feje, lázas. Liu Fang orvoshoz viszi, az orvos megvizsgálja és gyógyszert ír fel. Megtanulod, hogyan mondod el, mi a bajod, és hogyan érted meg az orvos utasításait.',
    'Nyelvtanilag a tiltásé a főszerep: a {别|bié} „ne!" — és a {别|bié} … {了|le}, amellyel azt kéred, hogy valaki hagyjon abba valamit, amit már csinál.'
  ],
  dialogue: {
    title: 'Orvosnál',
    scene: 'Reggel a kollégiumban Anna rosszul érzi magát; Liu Fang orvoshoz viszi. Este Wang Ming telefonál.',
    lines: [
      { who: 'Liu Fang', zh: '{安娜|Ān·nà}，{你|nǐ}{怎么|zěn·me}{了|le}？{哪儿|nǎr}{不|bù}{舒服|shū·fu}？', hu: 'Anna, mi van veled? Hol érzed rosszul magad?' },
      { who: 'Anna', zh: '{我|wǒ}{头|tóu}{疼|téng}，{好像|hǎo·xiàng}{发烧|fā shāo}{了|le}。', hu: 'Fáj a fejem, és mintha lázas lennék.' },
      { who: 'Liu Fang', zh: '{别|bié}{去|qù}{上|shàng}{课|kè}{了|le}，{我|wǒ}{带|dài}{你|nǐ}{去|qù}{医院|yī·yuàn}{看|kàn}{医生|yī·shēng}{吧|ba}。', hu: 'Ne menj órára, elviszlek orvoshoz.' },
      { who: 'Orvos', zh: '{你|nǐ}{感冒|gǎn·mào}{了|le}，{不|bú}{是|shì}{大|dà}{问题|wèn·tí}，{别|bié}{担心|dān·xīn}。', hu: 'Megfázott, nem nagy baj, ne aggódjon.' },
      { who: 'Anna', zh: '{医生|yī·shēng}，{我|wǒ}{要|yào}{吃|chī}{药|yào}{吗|ma}？', hu: 'Doktor úr, kell gyógyszert szednem?' },
      { who: 'Orvos', zh: '{这|zhè}{个|ge}{药|yào}{一|yì}{天|tiān}{吃|chī}{三|sān}{次|cì}，{一|yí}{次|cì}{两|liǎng}{片|piàn}。{多|duō}{喝|hē}{水|shuǐ}，{多|duō}{休息|xiū·xi}。', hu: 'Ebből naponta háromszor vegyen be, egyszerre két szemet. Igyon sokat, és pihenjen sokat.' },
      { who: 'Wang Ming', zh: '{喂|wèi}，{安娜|Ān·nà}，{你|nǐ}{在|zài}{做|zuò}{什么|shén·me}{呢|ne}？', hu: 'Halló, Anna, mit csinálsz?' },
      { who: 'Anna', zh: '{我|wǒ}{正在|zhèng·zài}{睡|shuì}{觉|jiào}{呢|ne}……{别|bié}{给|gěi}{我|wǒ}{打|dǎ}{电话|diàn·huà}{了|le}，{明天|míng·tiān}{再|zài}{说|shuō}{吧|ba}！', hu: 'Épp alszom… Ne hívogass most, majd holnap beszélünk!' }
    ],
    notes: [
      'A {舒服|shūfu} „kényelmes, jó érzés"; a {不舒服|bù shūfu} „rosszul érzi magát".',
      'A {好像|hǎoxiàng} „mintha, úgy tűnik"; a {发烧|fā shāo} „lázas" (szó szerint „lázat ad ki").',
      'A {片|piàn} „szem, tabletta" (lapos dolgok mérőszava).'
    ]
  },
  points: [
    {
      title: '{别|bié} + ige', sub: 'ne …! — tiltás és nyugtatás',
      pattern: '({请|qǐng}) + {别|bié} + ige',
      body: 'A {别|bié} „ne!" tilt, vagy kéri, hogy valaki ne tegyen valamit: {别去|bié qù} „ne menj", {别担心|bié dānxīn} „ne aggódj", {别着急|bié zháojí} „ne izgulj, ráérünk". Ugyanezt jelenti a {不要|bú yào} (HSK 2 1. lecke), amely kicsit nyomatékosabb.',
      more: [
        'Udvariasabb, ha {请|qǐng} kerül elé: {请别在这儿抽烟|qǐng bié zài zhèr chōu yān} „kérem, ne dohányozzon itt".',
        'A {别|bié} mindig a másiknak szól. Magadról: {我不去|wǒ bú qù} „nem megyek".'
      ],
      examples: [
        { zh: '{别|bié}{担心|dān·xīn}，{不|bú}{是|shì}{大|dà}{问题|wèn·tí}。', hu: 'Ne aggódj, nem nagy baj.' },
        { zh: '{别|bié}{着急|zháo·jí}，{我们|wǒ·men}{还|hái}{有|yǒu}{时间|shí·jiān}。', hu: 'Ne izgulj, még van időnk.' },
        { zh: '{请|qǐng}{别|bié}{在|zài}{这儿|zhèr}{抽|chōu}{烟|yān}。', hu: 'Kérem, ne dohányozzon itt.' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{没|méi}{去|qù}！（= ne menj!）', good: '{你|nǐ}{别|bié}{去|qù}！', why: 'Tiltásra {别|bié} vagy {不要|bú yào} kell; a {没|méi} múltbeli tagadás.' }
      ]
    },
    {
      title: '{别|bié} … {了|le}', sub: 'ne … tovább, hagyd abba',
      pattern: '{别|bié} + ige + {了|le}',
      body: 'Ha valaki <b>már csinál</b> valamit, és azt kéred, hagyja abba — vagy meggondoltatod vele —, a mondat végére {了|le} kerül: {别看手机了|bié kàn shǒujī le} „ne nézd már a telefont", {别说了|bié shuō le} „elég, ne mondd tovább", {别去上课了|bié qù shàng kè le} „inkább ne menj órára".',
      more: [
        'Ez a {不|bù} … {了|le} „már nem" (HSK 2 6. lecke) felszólító párja: a helyzet megváltoztatását kéri.',
        'Ugyanígy: {不要|bú yào} … {了|le}: {不要哭了|bú yào kū le} „ne sírj már".'
      ],
      tables: [
        { caption: '{别|bié} vagy {别|bié} … {了|le}?',
          head: ['', 'Jelentés'],
          rows: [
            ['{别|bié}{去|qù}！', 'Ne menj! (még nem indult el)'],
            ['{别|bié}{去|qù}{了|le}！', 'Inkább mégse menj! / Ne menj már!']
          ] }
      ],
      examples: [
        { zh: '{别|bié}{给|gěi}{我|wǒ}{打|dǎ}{电话|diàn·huà}{了|le}。', hu: 'Ne hívogass már.' },
        { zh: '{别|bié}{玩儿|wánr}{手机|shǒu·jī}{了|le}，{快|kuài}{睡|shuì}{觉|jiào}{吧|ba}。', hu: 'Elég a telefonozásból, aludj már!' }
      ]
    },
    {
      title: '{正在|zhèngzài} … {呢|ne}', sub: 'éppen most',
      pattern: 'A + {正在|zhèng·zài} + ige (+ {呢|ne})',
      body: 'A HSK 1 13. leckéjében a {在|zài} … {呢|ne} azt jelezte, hogy valami folyamatban van. A {正在|zhèngzài} még erősebben hangsúlyozza: <b>éppen most</b>, ebben a pillanatban: {我正在睡觉呢|wǒ zhèngzài shuì jiào ne} „épp alszom", {他们正在开会|tāmen zhèngzài kāi huì} „épp értekezleten vannak". Elég a {正|zhèng} is: {我正吃饭呢|wǒ zhèng chī fàn ne}.',
      more: [
        'Múltbeli pillanatra is: {你打电话的时候，我正在洗澡|nǐ dǎ diànhuà de shíhou, wǒ zhèngzài xǐ zǎo} „amikor telefonáltál, épp zuhanyoztam".',
        'Tagadás: {没在|méi zài} + ige: {我没在睡觉|wǒ méi zài shuì jiào} „nem alszom".'
      ],
      examples: [
        { zh: '{我|wǒ}{正在|zhèng·zài}{睡|shuì}{觉|jiào}{呢|ne}。', hu: 'Épp alszom.' },
        { zh: '{你|nǐ}{来|lái}{的|de}{时候|shí·hou}，{我|wǒ}{正在|zhèng·zài}{做|zuò}{饭|fàn}。', hu: 'Amikor jöttél, épp főztem.' },
        { zh: '{老师|lǎo·shī}{正在|zhèng·zài}{上|shàng}{课|kè}，{你|nǐ}{等|děng}{一下|yí·xià}。', hu: 'A tanár épp órát tart, várj egy kicsit.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{正在|zhèng·zài}{睡|shuì}{觉|jiào}{了|le}。', good: '{我|wǒ}{正在|zhèng·zài}{睡|shuì}{觉|jiào}{呢|ne}。', why: 'Folyamatban lévő cselekvés mellé {呢|ne} illik, nem {了|le}.' }
      ]
    },
    {
      title: 'testrész + {疼|téng}', sub: 'mi fáj? — orvosnál',
      pattern: '(A +) testrész + {疼|téng} · {哪儿不舒服|nǎr bù shū·fu}？',
      body: 'Az orvos első kérdése: {哪儿不舒服|nǎr bù shūfu}？ „Hol érzi rosszul magát?" A fájdalmat a testrész + {疼|téng} „fáj" fejezi ki: {我头疼|wǒ tóu téng} „fáj a fejem" (szó szerint: „nekem a fejem fáj" — téma-megjegyzés szerkezet, HSK 1 12. lecke), {肚子疼|dùzi téng} „fáj a hasam", {嗓子疼|sǎngzi téng} „fáj a torkom".',
      more: [
        'A {发烧|fā shāo} „lázas" és a {感冒|gǎnmào} „megfázik" után {了|le} jelzi, hogy most lett beteg: {我感冒了|wǒ gǎnmào le} „megfáztam".',
        'A gyógyszert kínaiul „eszik": {吃药|chī yào} „gyógyszert szed".'
      ],
      tables: [
        { caption: 'Mi fáj?',
          head: ['Kínaiul', 'Magyarul'],
          rows: [
            ['{头|tóu}{疼|téng}', 'fáj a fej'],
            ['{肚子|dù·zi}{疼|téng}', 'fáj a has'],
            ['{嗓子|sǎng·zi}{疼|téng}', 'fáj a torok'],
            ['{牙|yá}{疼|téng}', 'fáj a fog'],
            ['{发烧|fā shāo}', 'lázas'],
            ['{感冒|gǎn·mào}', 'megfázott']
          ] }
      ],
      examples: [
        { zh: '{我|wǒ}{头|tóu}{疼|téng}，{好像|hǎo·xiàng}{发烧|fā shāo}{了|le}。', hu: 'Fáj a fejem, mintha lázas lennék.' },
        { zh: '{你|nǐ}{哪儿|nǎr}{不|bù}{舒服|shū·fu}？', hu: 'Hol érzed rosszul magad?' }
      ]
    },
    {
      title: 'Gyakoriság: {一天三次|yì tiān sān cì}', sub: 'naponta háromszor',
      pattern: 'időegység + (ige) + szám + {次|cì}',
      body: '„Naponta háromszor": {一天三次|yì tiān sān cì} — előbb az időegység, aztán hányszor. Az ige a kettő közé kerül: {这个药一天吃三次|zhège yào yì tiān chī sān cì} „ebből a gyógyszerből naponta háromszor kell bevenni". Adag: {一次两片|yí cì liǎng piàn} „egyszerre két szemet".',
      more: [
        '{一个星期两次|yí ge xīngqī liǎng cì} „hetente kétszer", {一年一次|yì nián yí cì} „évente egyszer".'
      ],
      examples: [
        { zh: '{这|zhè}{个|ge}{药|yào}{一|yì}{天|tiān}{吃|chī}{三|sān}{次|cì}。', hu: 'Ebből a gyógyszerből naponta háromszor kell bevenni.' },
        { zh: '{我|wǒ}{一|yí}{个|ge}{星期|xīng·qī}{游|yóu}{两|liǎng}{次|cì}{泳|yǒng}。', hu: 'Hetente kétszer úszom.' }
      ],
      mistakes: [
        { bad: '{三|sān}{次|cì}{一|yì}{天|tiān}', good: '{一|yì}{天|tiān}{三|sān}{次|cì}', why: 'Előbb az időegység, aztán a szám + {次|cì}.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{哪儿|nǎr}{不|bù}{舒服|shū·fu}？', hu: 'Hol érzed rosszul magad?' },
    { zh: '{我|wǒ}{头|tóu}{疼|téng}。', hu: 'Fáj a fejem.' },
    { zh: '{别|bié}{担心|dān·xīn}！', hu: 'Ne aggódj!' },
    { zh: '{多|duō}{喝|hē}{水|shuǐ}，{多|duō}{休息|xiū·xi}。', hu: 'Igyál sokat, és pihenj sokat.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{别|bié}', pinyin: 'bié', hu: 'ne (tiltás)' },
        { zh: '{舒服|shū·fu}', pinyin: 'shūfu', hu: 'kényelmes, jól van' },
        { zh: '{疼|téng}', pinyin: 'téng', hu: 'fáj' },
        { zh: '{头|tóu}', pinyin: 'tóu', hu: 'fej' },
        { zh: '{发烧|fā shāo}', pinyin: 'fā shāo', hu: 'lázas' },
        { zh: '{感冒|gǎn·mào}', pinyin: 'gǎnmào', hu: 'megfázás; megfázik' },
        { zh: '{药|yào}', pinyin: 'yào', hu: 'gyógyszer' },
        { zh: '{担心|dān·xīn}', pinyin: 'dānxīn', hu: 'aggódni' },
        { zh: '{正在|zhèng·zài}', pinyin: 'zhèngzài', hu: 'éppen (most)' },
        { zh: '{医院|yī·yuàn}', pinyin: 'yīyuàn', hu: 'kórház' },
        { zh: '{好像|hǎo·xiàng}', pinyin: 'hǎoxiàng', hu: 'mintha, úgy tűnik' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{着急|zháo·jí}', pinyin: 'zháojí', hu: 'izgul, siet' },
        { zh: '{肚子|dù·zi}', pinyin: 'dùzi', hu: 'has' },
        { zh: '{嗓子|sǎng·zi}', pinyin: 'sǎngzi', hu: 'torok' },
        { zh: '{片|piàn}', pinyin: 'piàn', hu: 'szem (tabletta)' }
      ] }
  ],
  culture: [
    { title: 'Kínai és nyugati orvoslás', text: 'A kínai kórházakban rendszerint két irány működik egymás mellett: a nyugati orvoslás ({西医|xīyī}) és a hagyományos kínai orvoslás ({中医|zhōngyī}), amely gyógynövényekkel, akupunktúrával, köpölyözéssel dolgozik. Sokan náthára is gyógyteát vagy főzetet isznak, komolyabb bajra pedig nyugati orvoshoz fordulnak.' },
    { title: 'Igyál forró vizet!', text: 'Ha egy kínai barátodnak elmondod, hogy beteg vagy, szinte biztosan ezt tanácsolja: {多喝热水|duō hē rèshuǐ} „igyál sok forró vizet". Kínában a hideg italt sokan egészségtelennek tartják, betegen pedig különösen kerülik; az éttermekben is gyakran meleg vizet szolgálnak fel.' }
  ],
  reading: {
    title: '{安娜|Ān·nà}{感冒|gǎn·mào}{了|le}', titleHu: 'Anna megfázott',
    text: [
      { zh: '{昨天|zuó·tiān}{安娜|Ān·nà}{头|tóu}{疼|téng}，{还|hái}{发烧|fā shāo}{了|le}。', hu: 'Tegnap Annának fájt a feje, és lázas is volt.' },
      { zh: '{刘芳|Liú Fāng}{让|ràng}{她|tā}{别|bié}{去|qù}{上|shàng}{课|kè}，{带|dài}{她|tā}{去|qù}{了|le}{医院|yī·yuàn}。', hu: 'Liu Fang azt mondta, ne menjen órára, és elvitte a kórházba.' },
      { zh: '{医生|yī·shēng}{说|shuō}{她|tā}{感冒|gǎn·mào}{了|le}，{让|ràng}{她|tā}{一|yì}{天|tiān}{吃|chī}{三|sān}{次|cì}{药|yào}，{多|duō}{喝|hē}{热|rè}{水|shuǐ}。', hu: 'Az orvos azt mondta, megfázott; naponta háromszor vegyen be gyógyszert, és igyon sok meleg vizet.', par: true },
      { zh: '{晚上|wǎn·shang}{王明|Wáng Míng}{打|dǎ}{电话|diàn·huà}{的|de}{时候|shí·hou}，{安娜|Ān·nà}{正在|zhèng·zài}{睡|shuì}{觉|jiào}。', hu: 'Este, amikor Wang Ming telefonált, Anna épp aludt.' },
      { zh: '{今天|jīn·tiān}{她|tā}{已经|yǐ·jīng}{不|bù}{发烧|fā shāo}{了|le}，{但是|dàn·shì}{刘芳|Liú Fāng}{说|shuō}：“{别|bié}{着急|zháo·jí}，{再|zài}{休息|xiū·xi}{一|yì}{天|tiān}{吧|ba}！”', hu: 'Ma már nem lázas, de Liu Fang azt mondta: „Ne siess, pihenj még egy napot!"', par: true }
    ],
    words: [ { zh: '{热水|rè·shuǐ}', hu: 'meleg víz' } ],
    questions: [
      { q: 'Mi baja volt Annának tegnap?', a: 'fájt a feje és lázas volt', wrong: ['fájt a hasa és hányt', 'fájt a foga és a torka', 'eltörte a kezét'], why: '{头疼，还发烧了|tóu téng, hái fā shāo le}.' },
      { q: 'Mit mondott az orvos?', a: 'megfázott, igyon sok meleg vizet', wrong: ['semmi baja, mehet órára', 'kórházban kell maradnia', 'többet kell sportolnia'], why: '{她感冒了……多喝热水|tā gǎnmào le … duō hē rèshuǐ}.' },
      { q: 'Mit csinált Anna, amikor Wang Ming telefonált?', a: 'épp aludt', wrong: ['épp evett', 'épp tanult', 'épp orvosnál volt'], why: '{安娜正在睡觉|Ān\'nà zhèngzài shuì jiào}.' },
      { q: 'Mit tanácsol ma Liu Fang?', a: 'pihenjen még egy napot', wrong: ['menjen el órára', 'menjen újra orvoshoz', 'hívja fel Wang Minget'], why: '{再休息一天吧|zài xiūxi yì tiān ba}.' }
    ]
  },
  quiz: [
    { q: '„Ne aggódj!"', a: '{别|bié}{担心|dān·xīn}！', wrong: ['{没|méi}{担心|dān·xīn}！', '{担心|dān·xīn}{别|bié}！', '{不|bù}{担心|dān·xīn}{了|le}{吗|ma}！'], why: '{别|bié} + ige: tiltás, nyugtatás.', point: 1 },
    { q: 'Mit jelent: {别着急|bié zháojí}！', a: 'Ne izgulj, ráérünk!', wrong: ['Siess, késésben vagyunk!', 'Ne félj tőle!', 'Ne haragudj rám!'], why: '{着急|zháojí} „izgul, siet".', point: 1 },
    { q: '„Kérem, ne dohányozzon itt."', a: '{请|qǐng}{别|bié}{在|zài}{这儿|zhèr}{抽|chōu}{烟|yān}。', wrong: ['{请|qǐng}{在|zài}{这儿|zhèr}{别|bié}{抽|chōu}{烟|yān}{吗|ma}。', '{别|bié}{请|qǐng}{抽|chōu}{烟|yān}{在|zài}{这儿|zhèr}。', '{请|qǐng}{在|zài}{这儿|zhèr}{抽|chōu}{烟|yān}{别|bié}。'], why: '{请|qǐng} + {别|bié} + (hely) + ige.', point: 1 },
    { q: '„Ne menj!" — melyik NEM jó?', a: '{你|nǐ}{没|méi}{去|qù}！', wrong: ['{你|nǐ}{别|bié}{去|qù}！', '{你|nǐ}{不要|bú yào}{去|qù}！', '{别|bié}{去|qù}！'], why: 'A {没|méi} nem tilt, hanem múltat tagad.', point: 1 },
    { q: '„Ne nézd már a telefont!" (valaki épp nézi)', a: '{别|bié}{看|kàn}{手机|shǒu·jī}{了|le}！', wrong: ['{别|bié}{了|le}{看|kàn}{手机|shǒu·jī}！', '{看|kàn}{手机|shǒu·jī}{别|bié}{了|le}！', '{没|méi}{看|kàn}{手机|shǒu·jī}{了|le}！'], why: '{别|bié} + ige + {了|le}: hagyd abba.', point: 2 },
    { q: 'Mi a különbség? {别去|bié qù} · {别去了|bié qù le}', a: '„ne menj" · „inkább mégse menj"', wrong: ['„ne menj" · „nem mentél el"', '„mégse menj" · „ne menj"', 'nincs különbség, csak udvariasság'], why: 'A {了|le} a terv, a helyzet megváltoztatását kéri.', point: 2 },
    { q: 'Mit jelent: {别说了|bié shuō le}！', a: 'Elég, ne mondd tovább!', wrong: ['Ne mondd el senkinek!', 'Mondd el még egyszer!', 'Nem mondtam semmit!'], why: '{别|bié} … {了|le}: abbahagyásra kér.', point: 2 },
    { q: '„Épp alszom."', a: '{我|wǒ}{正在|zhèng·zài}{睡|shuì}{觉|jiào}{呢|ne}。', wrong: ['{我|wǒ}{睡|shuì}{觉|jiào}{正在|zhèng·zài}{呢|ne}。', '{正在|zhèng·zài}{我|wǒ}{呢|ne}{睡|shuì}{觉|jiào}。', '{我|wǒ}{正在|zhèng·zài}{睡|shuì}{觉|jiào}{了|le}{吗|ma}。'], why: '{正在|zhèngzài} + ige + {呢|ne}.', point: 3 },
    { q: 'Mit jelent?', zh: '{你|nǐ}{打|dǎ}{电话|diàn·huà}{的|de}{时候|shí·hou}，{我|wǒ}{正在|zhèng·zài}{洗|xǐ}{澡|zǎo}。', a: 'Amikor telefonáltál, épp zuhanyoztam.', wrong: ['Amikor zuhanyoztam, felhívtalak.', 'Telefonálj, amikor zuhanyozom!', 'Zuhany után felhívlak.'], why: '{正在|zhèngzài} múltbeli pillanatra is.', point: 3 },
    { q: '„Fáj a fejem."', a: '{我|wǒ}{头|tóu}{疼|téng}。', wrong: ['{我|wǒ}{疼|téng}{头|tóu}。', '{头|tóu}{我|wǒ}{的|de}{疼|téng}{了|le}{吗|ma}。', '{疼|téng}{我|wǒ}{头|tóu}。'], why: '(Alany +) testrész + {疼|téng}.', point: 4 },
    { q: 'Mit kérdez az orvos: {哪儿不舒服|nǎr bù shūfu}？', a: 'Hol érzi rosszul magát?', wrong: ['Hol lakik most?', 'Mikor jött ide?', 'Mit evett ma?'], why: '{不舒服|bù shūfu} „rosszul érzi magát".', point: 4 },
    { q: 'Mit jelent: {我感冒了|wǒ gǎnmào le}。', a: 'Megfáztam.', wrong: ['Lázas vagyok.', 'Meggyógyultam.', 'Fáj a hasam.'], why: '{感冒|gǎnmào} „megfázik".', point: 4 },
    { q: 'Mit jelent a {舒服|shūfu}?', a: 'kényelmes, jól érzi magát', wrong: ['beteg, rosszul van', 'fáradt, álmos', 'éhes, szomjas'], why: '{不舒服|bù shūfu} „rosszul van".', point: 4 },
    { q: '„naponta háromszor"', a: '{一|yì}{天|tiān}{三|sān}{次|cì}', wrong: ['{三|sān}{次|cì}{一|yì}{天|tiān}', '{一|yí}{次|cì}{三|sān}{天|tiān}', '{天|tiān}{一|yí}{次|cì}{三|sān}'], why: 'Időegység + szám + {次|cì}.', point: 5 },
    { q: 'Mit jelent: {一次两片|yí cì liǎng piàn}。', a: 'egyszerre két szemet', wrong: ['naponta kétszer', 'két napig', 'két dobozzal'], why: '{一次|yí cì} „egy alkalommal" + {两片|liǎng piàn} „két szem".', point: 5 },
    { q: 'Hogyan mondják kínaiul: „beveszi a gyógyszert"?', a: '{吃|chī}{药|yào}', wrong: ['{买|mǎi}{药|yào}', '{拿|ná}{药|yào}', '{看|kàn}{药|yào}'], why: 'A gyógyszert kínaiul „eszik".', point: 5 }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 2 · 11. LECKE — 比, különbség, 没有…那么, 更 / 还, 跟…一样
   ════════════════════════════════════════════════════ */
{
  id: 'l26', no: 26, badge: '11', kicker: 'HSK 2 · 11. lecke', label: 'HSK 2 · 11. lecke',
  title: 'Peking melegebb — összehasonlítás',
  lead: 'Összehasonlítasz: melyik nagyobb, melegebb, drágább (北京比布达佩斯热), mennyivel (热多了, 大三岁), mi nem olyan, mint a másik (没有北京那么热), és mi egyforma (跟…一样).',
  cando: [
    'Két dolgot összehasonlítasz: A 比 B + melléknév.',
    'Megmondod a különbséget: 大三岁, 便宜一点儿, 热多了.',
    'Tagadod az összehasonlítást: A 没有 B (那么) + melléknév.',
    'Fokozod (更, 还) és egyezést fejezel ki: 跟…一样.'
  ],
  intro: [
    'Nyár van, nagy a hőség Pekingben. Wang Ming kérdezi Annát: milyen a budapesti nyár, nagyobb-e Peking, hol hidegebb télen? A beszélgetés az összehasonlítás minden fontos eszközét felvonultatja.',
    'A kínai melléknévnek nincs középfoka („nagy — nagyobb"): a {比|bǐ} „-hoz képest" szó végzi az összehasonlítást, a melléknév pedig változatlan marad. Egy szabály a kezdetektől: a {比|bǐ}-s mondatban <b>nincs {很|hěn}</b>.'
  ],
  dialogue: {
    title: 'Fagylalt a hőségben',
    scene: 'Július, nagy hőség Pekingben. Anna és Wang Ming egy fagylaltozóban beszélgetnek.',
    lines: [
      { who: 'Wang Ming', zh: '{安娜|Ān·nà}，{布达佩斯|Bù·dá·pèi·sī}{的|de}{夏天|xià·tiān}{也|yě}{这么|zhè·me}{热|rè}{吗|ma}？', hu: 'Anna, Budapesten is ilyen meleg van nyáron?' },
      { who: 'Anna', zh: '{没有|méi·yǒu}{北京|Běi·jīng}{这么|zhè·me}{热|rè}。{北京|Běi·jīng}{比|bǐ}{布达佩斯|Bù·dá·pèi·sī}{热|rè}{多|duō}{了|le}！', hu: 'Nincs olyan meleg, mint Pekingben. Peking sokkal melegebb, mint Budapest!' },
      { who: 'Wang Ming', zh: '{北京|Běi·jīng}{也|yě}{比|bǐ}{布达佩斯|Bù·dá·pèi·sī}{大|dà}{吧|ba}？', hu: 'És Peking nagyobb is Budapestnél, ugye?' },
      { who: 'Anna', zh: '{当然|dāng·rán}！{北京|Běi·jīng}{有|yǒu}{两千|liǎng qiān}{多|duō}{万|wàn}{人|rén}，{布达佩斯|Bù·dá·pèi·sī}{只|zhǐ}{有|yǒu}{一百七十|yì·bǎi qī·shí}{万|wàn}。', hu: 'Persze! Pekingben húsz-egynéhány millió ember él, Budapesten csak 1,7 millió.', note: 'A {万|wàn} „tízezer": {两千多万|liǎng qiān duō wàn} = 2000 × 10 000, azaz húsz-egynéhány millió; {一百七十万|yìbǎi qīshí wàn} = 1,7 millió.' },
      { who: 'Wang Ming', zh: '{冬天|dōng·tiān}{呢|ne}？{哪儿|nǎr}{更|gèng}{冷|lěng}？', hu: 'És télen? Hol hidegebb?' },
      { who: 'Anna', zh: '{差不多|chà·bu·duō}。{布达佩斯|Bù·dá·pèi·sī}{的|de}{冬天|dōng·tiān}{跟|gēn}{北京|Běi·jīng}{一样|yí·yàng}{冷|lěng}，{但是|dàn·shì}{雪|xuě}{比|bǐ}{北京|Běi·jīng}{多|duō}{一点儿|yì·diǎnr}。', hu: 'Nagyjából egyforma. A budapesti tél ugyanolyan hideg, mint a pekingi, de egy kicsit több a hó.' },
      { who: 'Wang Ming', zh: '{我|wǒ}{真|zhēn}{想|xiǎng}{去|qù}{看|kàn}{看|kan}！{明年|míng·nián}{冬天|dōng·tiān}{我|wǒ}{可能|kě·néng}{去|qù}{欧洲|Ōu·zhōu}{旅游|lǚ·yóu}。', hu: 'Nagyon szeretném megnézni! Jövő télen talán Európába utazom.' }
    ],
    notes: [
      'A {这么|zhème} „ennyire, ilyen"; párja a {那么|nàme} „annyira, olyan".',
      'A {当然|dāngrán} „persze, természetesen"; a {差不多|chàbuduō} „nagyjából ugyanaz, majdnem".',
      'Budapest kínaiul hangutánzó név: {布达佩斯|Bùdápèisī}.'
    ]
  },
  points: [
    {
      title: 'A {比|bǐ} B + melléknév', sub: 'nagyobb, melegebb, drágább',
      pattern: 'A + {比|bǐ} + B + melléknév',
      body: 'Az összehasonlítás alapmondata: {北京比布达佩斯大|Běijīng bǐ Bùdápèisī dà} „Peking nagyobb, mint Budapest" (szó szerint: „Peking Budapesthez képest nagy"). A melléknév nem változik, és <b>nem kap {很|hěn}-t</b>: {今天比昨天冷|jīntiān bǐ zuótiān lěng} „ma hidegebb van, mint tegnap".',
      more: [
        'B helyén gyakran {的|de}-s szerkezet áll, főnév nélkül: {我的手机比你的新|wǒ de shǒujī bǐ nǐ de xīn} „az én telefonom újabb, mint a tiéd".',
        'A {比|bǐ}-s mondatot ritkán tagadják {不比|bù bǐ}-vel; a szokásos tagadás a {没有|méiyǒu} (3. pont).'
      ],
      examples: [
        { zh: '{今天|jīn·tiān}{比|bǐ}{昨天|zuó·tiān}{冷|lěng}。', hu: 'Ma hidegebb van, mint tegnap.' },
        { zh: '{我|wǒ}{哥哥|gē·ge}{比|bǐ}{我|wǒ}{高|gāo}。', hu: 'A bátyám magasabb nálam.' },
        { zh: '{这|zhè}{件|jiàn}{比|bǐ}{那|nà}{件|jiàn}{便宜|pián·yi}。', hu: 'Ez olcsóbb, mint az.' }
      ],
      mistakes: [
        { bad: '{北京|Běi·jīng}{比|bǐ}{布达佩斯|Bù·dá·pèi·sī}{很|hěn}{大|dà}。', good: '{北京|Běi·jīng}{比|bǐ}{布达佩斯|Bù·dá·pèi·sī}{大|dà}。', why: 'A {比|bǐ} után a melléknév elé nem kerül {很|hěn}.' }
      ]
    },
    {
      title: 'Mennyivel?', sub: 'sokkal, egy kicsit, három évvel',
      pattern: 'A + {比|bǐ} + B + melléknév + különbség',
      body: 'A különbség a melléknév <b>után</b> áll. „Sokkal": {热多了|rè duō le} vagy {热得多|rè de duō} „sokkal melegebb". „Egy kicsit": {大一点儿|dà yìdiǎnr} „egy kicsit nagyobb". Pontos mérték: {他比我大三岁|tā bǐ wǒ dà sān suì} „három évvel idősebb nálam", {高五厘米|gāo wǔ límǐ} „öt centivel magasabb".',
      more: [
        'A {很|hěn}, a {非常|fēicháng} „nagyon" itt nem állhat; a „sokkal" mindig {多了|duō le} vagy {得多|de duō}.'
      ],
      tables: [
        { caption: 'A különbség helye',
          head: ['Kínaiul', 'Magyarul'],
          rows: [
            ['{北京|Běi·jīng}{比|bǐ}{这儿|zhèr}{热|rè}{多|duō}{了|le}。', 'Pekingben sokkal melegebb van, mint itt.'],
            ['{雪|xuě}{比|bǐ}{北京|Běi·jīng}{多|duō}{一点儿|yì·diǎnr}。', 'Egy kicsit több a hó, mint Pekingben.'],
            ['{他|tā}{比|bǐ}{我|wǒ}{大|dà}{三|sān}{岁|suì}。', 'Három évvel idősebb nálam.']
          ] }
      ],
      examples: [
        { zh: '{北京|Běi·jīng}{比|bǐ}{布达佩斯|Bù·dá·pèi·sī}{热|rè}{多|duō}{了|le}。', hu: 'Peking sokkal melegebb, mint Budapest.' },
        { zh: '{这|zhè}{件|jiàn}{比|bǐ}{那|nà}{件|jiàn}{便宜|pián·yi}{一点儿|yì·diǎnr}。', hu: 'Ez egy kicsit olcsóbb, mint az.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{比|bǐ}{他|tā}{三|sān}{岁|suì}{大|dà}。', good: '{我|wǒ}{比|bǐ}{他|tā}{大|dà}{三|sān}{岁|suì}。', why: 'A különbség a melléknév után kerül.' }
      ]
    },
    {
      title: 'A {没有|méiyǒu} B ({那么|nàme}) + melléknév', sub: 'nem olyan …, mint',
      pattern: 'A + {没有|méi·yǒu} + B + ({那么|nà·me} / {这么|zhè·me}) + melléknév',
      body: '„A nem olyan …, mint B": {布达佩斯没有北京那么热|Bùdápèisī méiyǒu Běijīng nàme rè} „Budapest nem olyan meleg, mint Peking". A {那么|nàme} „annyira" (vagy a beszélő helyére mutató {这么|zhème} „ennyire") el is hagyható: {我没有他高|wǒ méiyǒu tā gāo} „nem vagyok olyan magas, mint ő".',
      more: [
        'Ez a {比|bǐ}-s mondat szokásos tagadása: {北京比布达佩斯热|Běijīng bǐ Bùdápèisī rè} ↔ {布达佩斯没有北京热|Bùdápèisī méiyǒu Běijīng rè}.'
      ],
      examples: [
        { zh: '{布达佩斯|Bù·dá·pèi·sī}{没有|méi·yǒu}{北京|Běi·jīng}{那么|nà·me}{热|rè}。', hu: 'Budapest nem olyan meleg, mint Peking.' },
        { zh: '{我|wǒ}{的|de}{汉语|Hàn·yǔ}{没有|méi·yǒu}{你|nǐ}{的|de}{好|hǎo}。', hu: 'Az én kínaim nem olyan jó, mint a tiéd.' }
      ],
      mistakes: [
        { bad: '{布达佩斯|Bù·dá·pèi·sī}{比|bǐ}{北京|Běi·jīng}{没有|méi·yǒu}{热|rè}。', good: '{布达佩斯|Bù·dá·pèi·sī}{没有|méi·yǒu}{北京|Běi·jīng}{热|rè}。', why: 'A {没有|méiyǒu} a {比|bǐ} helyére kerül, nem mellé.' }
      ]
    },
    {
      title: '{更|gèng} · {还|hái}', sub: 'még inkább, még -abb',
      pattern: '{更|gèng} + mn. / ige · A + {比|bǐ} + B + {还|hái} / {更|gèng} + mn.',
      body: 'A {更|gèng} „még inkább, -abb" a nagyobb fokot jelzi két dolog közül: {哪儿更冷|nǎr gèng lěng}？ „Hol hidegebb?", {我更喜欢夏天|wǒ gèng xǐhuan xiàtiān} „a nyarat jobban szeretem". {比|bǐ}-s mondatban a {还|hái} vagy a {更|gèng} a melléknév elé kerül, és azt jelzi, hogy B sem kevés: {今天比昨天还冷|jīntiān bǐ zuótiān hái lěng} „ma még hidegebb van, mint tegnap (pedig tegnap is hideg volt)".',
      tables: [
        { caption: 'Három fok',
          head: ['Alapfok', 'Középfok', 'Felsőfok'],
          rows: [
            ['{好|hǎo}', '{更|gèng}{好|hǎo}', '{最|zuì}{好|hǎo}'],
            ['{冷|lěng}', '{更|gèng}{冷|lěng}', '{最|zuì}{冷|lěng}']
          ] }
      ],
      examples: [
        { zh: '{冬天|dōng·tiān}{哪儿|nǎr}{更|gèng}{冷|lěng}？', hu: 'Hol hidegebb télen?' },
        { zh: '{今天|jīn·tiān}{比|bǐ}{昨天|zuó·tiān}{还|hái}{冷|lěng}。', hu: 'Ma még hidegebb van, mint tegnap.' },
        { zh: '{我|wǒ}{更|gèng}{喜欢|xǐ·huan}{喝|hē}{茶|chá}。', hu: 'Inkább a teát szeretem.' }
      ]
    },
    {
      title: 'A {跟|gēn} B {一样|yíyàng}', sub: 'ugyanolyan, mint',
      pattern: 'A + {跟|gēn} + B + {一样|yí·yàng} (+ melléknév)',
      body: 'Egyezés: A + {跟|gēn} + B + {一样|yíyàng} „A ugyanolyan, mint B": {我的手机跟你的一样|wǒ de shǒujī gēn nǐ de yíyàng} „a telefonom ugyanolyan, mint a tiéd". Melléknévvel: {布达佩斯的冬天跟北京一样冷|Bùdápèisī de dōngtiān gēn Běijīng yíyàng lěng} „a budapesti tél ugyanolyan hideg, mint a pekingi".',
      more: [
        'Tagadás: {不一样|bù yíyàng} „nem egyforma, más": {我们的想法不一样|wǒmen de xiǎngfǎ bù yíyàng} „másképp gondolkodunk".',
        'A {跟|gēn} helyett {和|hé} is állhat: {我和你一样|wǒ hé nǐ yíyàng}.'
      ],
      examples: [
        { zh: '{我|wǒ}{的|de}{手机|shǒu·jī}{跟|gēn}{你|nǐ}{的|de}{一样|yí·yàng}。', hu: 'A telefonom ugyanolyan, mint a tiéd.' },
        { zh: '{他|tā}{跟|gēn}{他|tā}{哥哥|gē·ge}{一样|yí·yàng}{高|gāo}。', hu: 'Ugyanolyan magas, mint a bátyja.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{的|de}{手机|shǒu·jī}{一样|yí·yàng}{跟|gēn}{你|nǐ}{的|de}。', good: '{我|wǒ}{的|de}{手机|shǒu·jī}{跟|gēn}{你|nǐ}{的|de}{一样|yí·yàng}。', why: 'Az {一样|yíyàng} a mondat végére, a B után kerül.' }
      ]
    }
  ],
  phrases: [
    { zh: '{哪|nǎ}{个|ge}{更|gèng}{好|hǎo}？', hu: 'Melyik a jobb?' },
    { zh: '{差不多|chà·bu·duō}。', hu: 'Nagyjából egyforma.' },
    { zh: '{一样|yí·yàng}{吗|ma}？', hu: 'Ugyanolyan?' },
    { zh: '{当然|dāng·rán}！', hu: 'Persze!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{比|bǐ}', pinyin: 'bǐ', hu: '-hoz képest (összehasonlítás)' },
        { zh: '{更|gèng}', pinyin: 'gèng', hu: 'még inkább, -abb' },
        { zh: '{跟|gēn}', pinyin: 'gēn', hu: '-val, -vel' },
        { zh: '{一样|yí·yàng}', pinyin: 'yíyàng', hu: 'ugyanolyan' },
        { zh: '{夏天|xià·tiān}', pinyin: 'xiàtiān', hu: 'nyár' },
        { zh: '{冬天|dōng·tiān}', pinyin: 'dōngtiān', hu: 'tél' },
        { zh: '{雪|xuě}', pinyin: 'xuě', hu: 'hó' },
        { zh: '{这么|zhè·me}', pinyin: 'zhème', hu: 'ennyire, ilyen' },
        { zh: '{那么|nà·me}', pinyin: 'nàme', hu: 'annyira, olyan' },
        { zh: '{当然|dāng·rán}', pinyin: 'dāngrán', hu: 'persze' },
        { zh: '{差不多|chà·bu·duō}', pinyin: 'chàbuduō', hu: 'majdnem, nagyjából' },
        { zh: '{万|wàn}', pinyin: 'wàn', hu: 'tízezer' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{欧洲|Ōu·zhōu}', pinyin: 'Ōuzhōu', hu: 'Európa' },
        { zh: '{非常|fēi·cháng}', pinyin: 'fēicháng', hu: 'nagyon, rendkívül' },
        { zh: '{厘米|lí·mǐ}', pinyin: 'límǐ', hu: 'centiméter' }
      ] }
  ],
  culture: [
    { title: 'Peking éghajlata', text: 'Pekingnek kontinentális éghajlata van: a nyár forró és párás, sokszor 35 fok fölött, a tél száraz és hideg, de kevés a hó. Tavasszal a Góbi felől érkező homokvihar ({沙尘暴|shāchénbào}) sárgára festheti az eget. A legkellemesebb évszak az ősz — a pekingiek szerint ilyenkor a legkékebb az ég.' },
    { title: 'Tízezres számolás', text: 'A kínai a nagy számokat tízezres egységekben ({万|wàn}) számolja: {一万|yí wàn} = 10 000, {十万|shí wàn} = 100 000, {一百万|yìbǎi wàn} = egymillió. A lakásárakat, fizetéseket is gyakran így mondják, ezért a magyar fülnek eleinte sok fejszámolást kíván — érdemes gyakorolni.' }
  ],
  reading: {
    title: '{北京|Běi·jīng}{和|hé}{布达佩斯|Bù·dá·pèi·sī}', titleHu: 'Peking és Budapest',
    text: [
      { zh: '{北京|Běi·jīng}{比|bǐ}{布达佩斯|Bù·dá·pèi·sī}{大|dà}{多|duō}{了|le}，{人|rén}{也|yě}{比|bǐ}{布达佩斯|Bù·dá·pèi·sī}{多|duō}。', hu: 'Peking sokkal nagyobb, mint Budapest, és több ember is él ott.' },
      { zh: '{北京|Běi·jīng}{的|de}{夏天|xià·tiān}{很|hěn}{热|rè}，{布达佩斯|Bù·dá·pèi·sī}{没有|méi·yǒu}{北京|Běi·jīng}{那么|nà·me}{热|rè}。', hu: 'A pekingi nyár nagyon meleg, Budapesten nincs olyan meleg, mint Pekingben.' },
      { zh: '{冬天|dōng·tiān}{两|liǎng}{个|ge}{城市|chéng·shì}{差不多|chà·bu·duō}{一样|yí·yàng}{冷|lěng}，{但是|dàn·shì}{布达佩斯|Bù·dá·pèi·sī}{的|de}{雪|xuě}{更|gèng}{多|duō}。', hu: 'Télen a két város nagyjából egyformán hideg, de Budapesten több a hó.', par: true },
      { zh: '{安娜|Ān·nà}{觉得|jué·de}{北京|Běi·jīng}{的|de}{菜|cài}{比|bǐ}{布达佩斯|Bù·dá·pèi·sī}{的|de}{便宜|pián·yi}，{也|yě}{更|gèng}{好吃|hǎo·chī}。', hu: 'Anna szerint a pekingi ételek olcsóbbak a budapestieknél, és finomabbak is.' },
      { zh: '{但是|dàn·shì}{她|tā}{说|shuō}，{布达佩斯|Bù·dá·pèi·sī}{的|de}{咖啡|kā·fēi}{比|bǐ}{北京|Běi·jīng}{的|de}{好|hǎo}{一点儿|yì·diǎnr}！', hu: 'De azt mondja, a budapesti kávé egy kicsit jobb a pekinginél!', par: true }
    ],
    words: [ { zh: '{城市|chéng·shì}', hu: 'város' } ],
    questions: [
      { q: 'Hol él több ember?', a: 'Pekingben', wrong: ['Budapesten', 'egyformán', 'nem derül ki'], why: '{人也比布达佩斯多|rén yě bǐ Bùdápèisī duō}.' },
      { q: 'Milyen a budapesti nyár?', a: 'nem olyan meleg, mint a pekingi', wrong: ['melegebb, mint a pekingi', 'ugyanolyan meleg, mint a pekingi', 'kifejezetten hideg és esős'], why: '{布达佩斯没有北京那么热|Bùdápèisī méiyǒu Běijīng nàme rè}.' },
      { q: 'Hol több a hó télen?', a: 'Budapesten', wrong: ['Pekingben', 'egyformán', 'sehol sincs hó'], why: '{布达佩斯的雪更多|Bùdápèisī de xuě gèng duō}.' },
      { q: 'Mi jobb Budapesten Anna szerint?', a: 'a kávé', wrong: ['az étel', 'az időjárás', 'a közlekedés'], why: '{布达佩斯的咖啡比北京的好一点儿|Bùdápèisī de kāfēi bǐ Běijīng de hǎo yìdiǎnr}.' }
    ]
  },
  quiz: [
    { q: '„Peking nagyobb, mint Budapest."', a: '{北京|Běi·jīng}{比|bǐ}{布达佩斯|Bù·dá·pèi·sī}{大|dà}。', wrong: ['{北京|Běi·jīng}{比|bǐ}{布达佩斯|Bù·dá·pèi·sī}{很|hěn}{大|dà}。', '{北京|Běi·jīng}{大|dà}{比|bǐ}{布达佩斯|Bù·dá·pèi·sī}。', '{比|bǐ}{北京|Běi·jīng}{布达佩斯|Bù·dá·pèi·sī}{大|dà}。'], why: 'A + {比|bǐ} + B + melléknév, {很|hěn} nélkül.', point: 1 },
    { q: 'Mit jelent: {今天比昨天冷|jīntiān bǐ zuótiān lěng}。', a: 'Ma hidegebb van, mint tegnap.', wrong: ['Tegnap hidegebb volt, mint ma.', 'Ma ugyanolyan hideg van, mint tegnap.', 'Ma nincs olyan hideg, mint tegnap.'], why: 'A ({今天|jīntiān}) + {比|bǐ} + B ({昨天|zuótiān}) + {冷|lěng}.', point: 1 },
    { q: 'Miért hibás: {我哥哥比我很高|wǒ gēge bǐ wǒ hěn gāo}?', a: 'a {比|bǐ}-s mondatban nem állhat {很|hěn}', wrong: ['a {比|bǐ} a mondat végére kerül', 'a {高|gāo} helyett {大|dà} kell', 'nem hibás, így helyes'], why: '{我哥哥比我高|wǒ gēge bǐ wǒ gāo}.', point: 1 },
    { q: '„Három évvel idősebb nálam."', a: '{他|tā}{比|bǐ}{我|wǒ}{大|dà}{三|sān}{岁|suì}。', wrong: ['{他|tā}{比|bǐ}{我|wǒ}{三|sān}{岁|suì}{大|dà}。', '{他|tā}{三|sān}{岁|suì}{比|bǐ}{我|wǒ}{大|dà}。', '{他|tā}{大|dà}{比|bǐ}{我|wǒ}{三|sān}{岁|suì}。'], why: 'A különbség a melléknév után.', point: 2 },
    { q: '„sokkal melegebb"', a: '{热|rè}{多|duō}{了|le}', wrong: ['{很|hěn}{多|duō}{热|rè}', '{多|duō}{热|rè}{了|le}', '{热|rè}{很|hěn}{多|duō}{了|le}'], why: 'Melléknév + {多了|duō le}.', point: 2 },
    { q: 'Mit jelent: {这件比那件便宜一点儿|zhè jiàn bǐ nà jiàn piányi yìdiǎnr}。', a: 'Ez egy kicsit olcsóbb, mint az.', wrong: ['Ez sokkal olcsóbb, mint az.', 'Ez ugyanolyan olcsó, mint az.', 'Ez nem olyan olcsó, mint az.'], why: '{一点儿|yìdiǎnr} „egy kicsit".', point: 2 },
    { q: '„Budapest nem olyan meleg, mint Peking."', a: '{布达佩斯|Bù·dá·pèi·sī}{没有|méi·yǒu}{北京|Běi·jīng}{那么|nà·me}{热|rè}。', wrong: ['{布达佩斯|Bù·dá·pèi·sī}{比|bǐ}{北京|Běi·jīng}{没有|méi·yǒu}{热|rè}。', '{布达佩斯|Bù·dá·pèi·sī}{没有|méi·yǒu}{热|rè}{北京|Běi·jīng}{那么|nà·me}。', '{北京|Běi·jīng}{没有|méi·yǒu}{布达佩斯|Bù·dá·pèi·sī}{那么|nà·me}{热|rè}。'], why: 'A + {没有|méiyǒu} + B + {那么|nàme} + melléknév.', point: 3 },
    { q: 'Hogyan tagadják leggyakrabban a {比|bǐ}-s mondatot?', a: 'A + {没有|méiyǒu} + B + melléknév', wrong: ['A + {比|bǐ} + B + {不|bù} + melléknév', 'A + {不|bù} + B + {比|bǐ} + melléknév', 'A + {比|bǐ} + {没|méi} + B + melléknév'], why: '{我没有他高|wǒ méiyǒu tā gāo}.', point: 3 },
    { q: '„Ma még hidegebb van, mint tegnap."', a: '{今天|jīn·tiān}{比|bǐ}{昨天|zuó·tiān}{还|hái}{冷|lěng}。', wrong: ['{今天|jīn·tiān}{比|bǐ}{昨天|zuó·tiān}{很|hěn}{冷|lěng}{还|hái}。', '{今天|jīn·tiān}{比|bǐ}{昨天|zuó·tiān}{冷|lěng}{还|hái}。', '{还|hái}{今天|jīn·tiān}{比|bǐ}{昨天|zuó·tiān}{冷|lěng}。'], why: '{比|bǐ} + B + {还|hái} + melléknév.', point: 4 },
    { q: '„A nyarat jobban szeretem."', a: '{我|wǒ}{更|gèng}{喜欢|xǐ·huan}{夏天|xià·tiān}。', wrong: ['{我|wǒ}{喜欢|xǐ·huan}{更|gèng}{夏天|xià·tiān}。', '{我|wǒ}{喜欢|xǐ·huan}{夏天|xià·tiān}{更|gèng}。', '{更|gèng}{我|wǒ}{夏天|xià·tiān}{喜欢|xǐ·huan}。'], why: 'A {更|gèng} az ige elé kerül.', point: 4 },
    { q: 'Melyik a helyes sor: jó → jobb → legjobb?', a: '{好|hǎo} → {更好|gèng hǎo} → {最好|zuì hǎo}', wrong: ['{好|hǎo} → {最好|zuì hǎo} → {更好|gèng hǎo}', '{更好|gèng hǎo} → {好|hǎo} → {最好|zuì hǎo}', '{很好|hěn hǎo} → {好|hǎo} → {更好|gèng hǎo}'], why: '{更|gèng} középfok, {最|zuì} felsőfok.', point: 4 },
    { q: '„A telefonom ugyanolyan, mint a tiéd."', a: '{我|wǒ}{的|de}{手机|shǒu·jī}{跟|gēn}{你|nǐ}{的|de}{一样|yí·yàng}。', wrong: ['{我|wǒ}{的|de}{手机|shǒu·jī}{一样|yí·yàng}{跟|gēn}{你|nǐ}{的|de}。', '{我|wǒ}{的|de}{手机|shǒu·jī}{比|bǐ}{你|nǐ}{的|de}{一样|yí·yàng}。', '{跟|gēn}{我|wǒ}{的|de}{手机|shǒu·jī}{你|nǐ}{的|de}{一样|yí·yàng}。'], why: 'A + {跟|gēn} + B + {一样|yíyàng}.', point: 5 },
    { q: 'Mit jelent: {不一样|bù yíyàng}？', a: 'nem egyforma, más', wrong: ['egyforma, azonos', 'nem egy darab', 'nem egyszer'], why: '{一样|yíyàng} „ugyanolyan" tagadva.', point: 5 },
    { q: 'Mit jelent a {差不多|chàbuduō}?', a: 'nagyjából ugyanaz, majdnem', wrong: ['nagyon különböző, más', 'egyáltalán nem, soha', 'sokkal több, rengeteg'], why: 'Szó szerint „nem sokban különbözik".', point: 5 },
    { q: 'Mit jelent a {万|wàn}?', a: 'tízezer', wrong: ['ezer', 'százezer', 'egymillió'], why: '{一百万|yìbǎi wàn} = egymillió.' },
    { q: 'Mit jelent: {明年我可能去欧洲|míngnián wǒ kěnéng qù Ōuzhōu}。', a: 'Jövőre talán Európába megyek.', wrong: ['Jövőre biztosan Európába megyek.', 'Jövőre nem mehetek Európába.', 'Tavaly Európában voltam.'], why: '{可能|kěnéng} „talán, lehet".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 2 · 12. LECKE — ige + 得 + melléknév, tárggyal, tagadás, 虽然…但是, dicséret
   ════════════════════════════════════════════════════ */
{
  id: 'l27', no: 27, badge: '12', kicker: 'HSK 2 · 12. lecke', label: 'HSK 2 · 12. lecke',
  title: 'Szépen énekelsz! — hogyan csinálod?',
  lead: 'Elmondod, hogyan, milyen jól csinál valaki valamit (你唱得真好, 他跑得很快), tárggyal is (她说汉语说得很好), összehasonlítasz (打得比我好), ellentétet fejezel ki (虽然…但是…), és szerényen fogadod a dicséretet (哪里哪里).',
  cando: [
    'Minősíted a cselekvést: ige + 得 + melléknév.',
    'Tárgyas igével is használod: 说汉语说得很好 / 汉语说得很好.',
    'Tagadsz és összehasonlítasz: 唱得不好, 打得比我好.',
    'Ellentétet fejezel ki: 虽然…，但是….'
  ],
  intro: [
    'Iskolai est volt, Anna kínai dalt énekelt. Liu Fang gratulál neki, Anna szerényen hárít — közben szóba kerül, ki milyen gyorsan beszél, ki kosarazik jobban.',
    'A lecke fő szerkezete az ige + {得|de} + minősítés: „szépen énekel", „gyorsan fut", „jól beszél kínaiul". A {得|de} semleges tónusú, ugyanúgy ejtjük, mint a {的|de}-t — de más írásjegy és más szerepű.'
  ],
  dialogue: {
    title: 'Az iskolai est után',
    scene: 'Iskolai est után. Liu Fang gratulál Annának, aki kínai dalt énekelt.',
    lines: [
      { who: 'Liu Fang', zh: '{安娜|Ān·nà}，{你|nǐ}{唱|chàng}{得|de}{真|zhēn}{好|hǎo}！', hu: 'Anna, nagyon szépen énekeltél!' },
      { who: 'Anna', zh: '{哪里|nǎ·li}{哪里|nǎ·li}。{我|wǒ}{唱|chàng}{得|de}{不|bú}{太|tài}{好|hǎo}，{有|yǒu}{几|jǐ}{个|ge}{字|zì}{唱|chàng}{错|cuò}{了|le}。', hu: 'Ugyan már. Nem énekeltem túl jól, néhány szót elrontottam.' },
      { who: 'Liu Fang', zh: '{你|nǐ}{汉语|Hàn·yǔ}{说|shuō}{得|de}{也|yě}{很|hěn}{好|hǎo}。{你|nǐ}{学|xué}{了|le}{多|duō}{长|cháng}{时间|shí·jiān}{了|le}？', hu: 'A kínaid is nagyon jó. Mióta tanulod?' },
      { who: 'Anna', zh: '{两|liǎng}{年|nián}{了|le}。{虽然|suī·rán}{我|wǒ}{每天|měi·tiān}{都|dōu}{学|xué}，{但是|dàn·shì}{我|wǒ}{说|shuō}{得|de}{很|hěn}{慢|màn}。', hu: 'Két éve. Bár minden nap tanulok, lassan beszélek.' },
      { who: 'Liu Fang', zh: '{慢|màn}{一点儿|yì·diǎnr}{没|méi}{关系|guān·xi}。{大卫|Dà·wèi}{说|shuō}{得|de}{很|hěn}{快|kuài}，{但是|dàn·shì}{常常|cháng·cháng}{说|shuō}{错|cuò}。', hu: 'Nem baj, ha kicsit lassabban. David gyorsan beszél, de gyakran hibázik.' },
      { who: 'Anna', zh: '{哈哈|hā·hā}，{但是|dàn·shì}{他|tā}{篮球|lán·qiú}{打|dǎ}{得|de}{比|bǐ}{我|wǒ}{好|hǎo}{多|duō}{了|le}！', hu: 'Haha, de kosárlabdában sokkal jobb nálam!' },
      { who: 'Liu Fang', zh: '{明天|míng·tiān}{的|de}{比赛|bǐ·sài}{你|nǐ}{去|qù}{看|kàn}{吗|ma}？{听说|tīng·shuō}{他|tā}{跑|pǎo}{得|de}{最|zuì}{快|kuài}。', hu: 'Eljössz holnap a meccsre? Azt mondják, ő fut a leggyorsabban.' }
    ],
    notes: [
      'A {哪里哪里|nǎli nǎli} „ugyan már" — szerény válasz dicséretre (szó szerint „hol? hol?").',
      'A {两年了|liǎng nián le} „két éve (már)": a mondatvégi {了|le} azt jelzi, hogy az állapot most is tart.',
      'A {比赛|bǐsài} „verseny, mérkőzés"; a {没关系|méi guānxi} „semmi baj".'
    ]
  },
  points: [
    {
      title: 'ige + {得|de} + melléknév', sub: 'hogyan, milyen jól?',
      pattern: 'A + ige + {得|de} + ({很|hěn} / {真|zhēn} …) + melléknév',
      body: 'Ha azt mondod, <b>hogyan, milyen jól</b> csinál valaki valamit, az ige után {得|de} áll, utána a minősítés: {你唱得真好|nǐ chàng de zhēn hǎo} „nagyon szépen énekelsz", {他跑得很快|tā pǎo de hěn kuài} „gyorsan fut", {你说得太快了|nǐ shuō de tài kuài le} „túl gyorsan beszélsz". A melléknév előtt rendszerint ott a {很|hěn} vagy más fokozó.',
      more: [
        'Kérdés: {他跑得快吗|tā pǎo de kuài ma}？ vagy {他跑得怎么样|tā pǎo de zěnmeyàng}？ „Hogy fut?"',
        'Három „de" van: {的|de} (birtok, jelző), {得|de} (ige után, minősítés) és {地|de} (határozó, az ige előtt — HSK 3). Kiejtésük azonos.'
      ],
      examples: [
        { zh: '{你|nǐ}{唱|chàng}{得|de}{真|zhēn}{好|hǎo}！', hu: 'Nagyon szépen énekelsz!' },
        { zh: '{他|tā}{跑|pǎo}{得|de}{很|hěn}{快|kuài}。', hu: 'Gyorsan fut.' },
        { zh: '{你|nǐ}{说|shuō}{得|de}{太|tài}{快|kuài}{了|le}，{请|qǐng}{慢|màn}{一点儿|yì·diǎnr}。', hu: 'Túl gyorsan beszélsz, kérlek, lassabban.' }
      ],
      mistakes: [
        { bad: '{他|tā}{跑|pǎo}{很|hěn}{快|kuài}。', good: '{他|tā}{跑|pǎo}{得|de}{很|hěn}{快|kuài}。', why: 'Az ige és a minősítés közé {得|de} kell.' }
      ]
    },
    {
      title: 'Tárggyal: {说汉语说得很好|shuō Hànyǔ shuō de hěn hǎo}', sub: 'az ige megismétlődik',
      pattern: 'A + ige + tárgy + ige + {得|de} + mn. · A + tárgy + ige + {得|de} + mn.',
      body: 'A {得|de}-nek közvetlenül az ige után kell állnia, ezért ha tárgy is van, az igét <b>megismétlik</b> — ugyanúgy, mint az időtartamnál (HSK 2 2. lecke): {她说汉语说得很好|tā shuō Hànyǔ shuō de hěn hǎo} „jól beszél kínaiul". Gyakoribb, rövidebb változat: az első ige elmarad, a tárgy előre kerül: {她汉语说得很好|tā Hànyǔ shuō de hěn hǎo}.',
      tables: [
        { caption: 'Ugyanaz háromféleképpen',
          head: ['Kínaiul', 'Megjegyzés'],
          rows: [
            ['{她|tā}{说|shuō}{得|de}{很|hěn}{好|hǎo}。', 'tárgy nélkül'],
            ['{她|tā}{说|shuō}{汉语|Hàn·yǔ}{说|shuō}{得|de}{很|hěn}{好|hǎo}。', 'az ige ismétlődik'],
            ['{她|tā}{汉语|Hàn·yǔ}{说|shuō}{得|de}{很|hěn}{好|hǎo}。', 'a tárgy előre kerül']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{汉语|Hàn·yǔ}{说|shuō}{得|de}{也|yě}{很|hěn}{好|hǎo}。', hu: 'A kínaid is nagyon jó.' },
        { zh: '{他|tā}{打|dǎ}{篮球|lán·qiú}{打|dǎ}{得|de}{很|hěn}{好|hǎo}。', hu: 'Jól kosarazik.' }
      ],
      mistakes: [
        { bad: '{她|tā}{说|shuō}{汉语|Hàn·yǔ}{得|de}{很|hěn}{好|hǎo}。', good: '{她|tā}{说|shuō}{汉语|Hàn·yǔ}{说|shuō}{得|de}{很|hěn}{好|hǎo}。', why: 'A {得|de} közvetlenül az ige után áll, ezért az ige ismétlődik.' }
      ]
    },
    {
      title: 'Tagadás és összehasonlítás', sub: 'nem jól · jobban, mint …',
      pattern: 'ige + {得|de} + {不|bù} + mn. · ige + {得|de} + {比|bǐ} + B + mn.',
      body: 'A tagadás a {得|de} <b>után</b> jön, a minősítés elé: {我唱得不好|wǒ chàng de bù hǎo} „nem éneklek jól", {他说得不太快|tā shuō de bú tài kuài} „nem beszél túl gyorsan". Összehasonlításnál a {比|bǐ} + B is a {得|de} után kerül: {他篮球打得比我好|tā lánqiú dǎ de bǐ wǒ hǎo} „jobban kosarazik, mint én". Felsőfok: {他跑得最快|tā pǎo de zuì kuài} „ő fut a leggyorsabban".',
      examples: [
        { zh: '{我|wǒ}{唱|chàng}{得|de}{不|bú}{太|tài}{好|hǎo}。', hu: 'Nem éneklek túl jól.' },
        { zh: '{他|tā}{篮球|lán·qiú}{打|dǎ}{得|de}{比|bǐ}{我|wǒ}{好|hǎo}{多|duō}{了|le}。', hu: 'Sokkal jobban kosarazik, mint én.' },
        { zh: '{听说|tīng·shuō}{他|tā}{跑|pǎo}{得|de}{最|zuì}{快|kuài}。', hu: 'Azt mondják, ő fut a leggyorsabban.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{不|bú}{唱|chàng}{得|de}{好|hǎo}。', good: '{我|wǒ}{唱|chàng}{得|de}{不|bù}{好|hǎo}。', why: 'A {不|bù} a {得|de} után, a minősítés elé kerül.' }
      ]
    },
    {
      title: '{虽然|suīrán} … {但是|dànshì} …', sub: 'bár …, (de) …',
      pattern: '{虽然|suī·rán} + ellentét，{但是|dàn·shì} / {可是|kě·shì} + mégis',
      body: '„Bár …": {虽然我每天都学，但是我说得很慢|suīrán wǒ měitiān dōu xué, dànshì wǒ shuō de hěn màn} „bár minden nap tanulok, lassan beszélek". A kínaiban a második rész elején akkor is ott a {但是|dànshì} vagy a {可是|kěshì} „de", ha a mondat {虽然|suīrán}-nal kezdődött — a magyarban a „de" ilyenkor elmarad.',
      more: [
        'A {虽然|suīrán} az alany előtt és után is állhat: {我虽然很累，但是很高兴|wǒ suīrán hěn lèi, dànshì hěn gāoxìng} „bár fáradt vagyok, örülök".',
        'Ne keverd: a {因为|yīnwèi} párja a {所以|suǒyǐ} (ok → következmény), a {虽然|suīrán} párja a {但是|dànshì} (ellentét).'
      ],
      examples: [
        { zh: '{虽然|suī·rán}{我|wǒ}{每天|měi·tiān}{都|dōu}{学|xué}，{但是|dàn·shì}{我|wǒ}{说|shuō}{得|de}{很|hěn}{慢|màn}。', hu: 'Bár minden nap tanulok, lassan beszélek.' },
        { zh: '{这|zhè}{件|jiàn}{衣服|yī·fu}{虽然|suī·rán}{很|hěn}{贵|guì}，{但是|dàn·shì}{很|hěn}{漂亮|piào·liang}。', hu: 'Ez a ruha ugyan drága, de nagyon szép.' }
      ],
      mistakes: [
        { bad: '{虽然|suī·rán}{很|hěn}{累|lèi}，{所以|suǒ·yǐ}{很|hěn}{高兴|gāo·xìng}。', good: '{虽然|suī·rán}{很|hěn}{累|lèi}，{但是|dàn·shì}{很|hěn}{高兴|gāo·xìng}。', why: 'A {虽然|suīrán} párja a {但是|dànshì}.' }
      ]
    },
    {
      title: 'Dicséret és szerénység', sub: 'hogyan fogadd a dicséretet?',
      pattern: '{真|zhēn} + melléknév！ · {哪里哪里|nǎ·li nǎ·li}',
      body: 'A {真|zhēn} „igazán" felkiáltásban erősít: {真好|zhēn hǎo}！ „de jó!", {你唱得真好|nǐ chàng de zhēn hǎo}！ Kínában a dicséretet illik szerényen hárítani: {哪里哪里|nǎli nǎli} „ugyan már" (szó szerint „hol? hol?"), {还可以|hái kěyǐ} „elmegy", {没有没有|méiyǒu méiyǒu} „dehogy". A fiatalok ma már gyakran egyszerűen {谢谢|xièxie}-t mondanak.',
      examples: [
        { zh: '{你|nǐ}{的|de}{汉语|Hàn·yǔ}{真|zhēn}{好|hǎo}！——{哪里|nǎ·li}{哪里|nǎ·li}。', hu: 'Milyen jó a kínaid! — Ugyan már.' },
        { zh: '{你|nǐ}{做|zuò}{的|de}{菜|cài}{真|zhēn}{好吃|hǎo·chī}！——{还|hái}{可以|kě·yǐ}{吧|ba}。', hu: 'Nagyon finom, amit főztél! — Elmegy.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{说|shuō}{得|de}{太|tài}{快|kuài}{了|le}。', hu: 'Túl gyorsan beszélsz.' },
    { zh: '{请|qǐng}{说|shuō}{得|de}{慢|màn}{一点儿|yì·diǎnr}。', hu: 'Kérlek, beszélj lassabban.' },
    { zh: '{哪里|nǎ·li}{哪里|nǎ·li}。', hu: 'Ugyan már.' },
    { zh: '{真|zhēn}{好|hǎo}！', hu: 'De jó!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{得|de}', pinyin: 'de', hu: 'minősítés jele (ige után)' },
        { zh: '{唱|chàng}', pinyin: 'chàng', hu: 'énekelni' },
        { zh: '{快|kuài}', pinyin: 'kuài', hu: 'gyors' },
        { zh: '{慢|màn}', pinyin: 'màn', hu: 'lassú' },
        { zh: '{虽然|suī·rán}', pinyin: 'suīrán', hu: 'bár, noha' },
        { zh: '{但是|dàn·shì}', pinyin: 'dànshì', hu: 'de' },
        { zh: '{比赛|bǐ·sài}', pinyin: 'bǐsài', hu: 'verseny, meccs' },
        { zh: '{真|zhēn}', pinyin: 'zhēn', hu: 'igazán, tényleg' },
        { zh: '{跳舞|tiào wǔ}', pinyin: 'tiào wǔ', hu: 'táncolni' },
        { zh: '{好听|hǎo·tīng}', pinyin: 'hǎotīng', hu: 'szép (hangzású)' },
        { zh: '{高兴|gāo·xìng}', pinyin: 'gāoxìng', hu: 'boldog, örül' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{可是|kě·shì}', pinyin: 'kěshì', hu: 'de, azonban' },
        { zh: '{哪里|nǎ·li}', pinyin: 'nǎli', hu: 'hol; ugyan már' },
        { zh: '{晚会|wǎn·huì}', pinyin: 'wǎnhuì', hu: 'esti rendezvény' },
        { zh: '{留学生|liú·xué·shēng}', pinyin: 'liúxuéshēng', hu: 'külföldi diák' }
      ] }
  ],
  culture: [
    { title: '„Milyen jól beszélsz kínaiul!"', text: 'Külföldiként Kínában gyakran megdicsérnek: {你的汉语说得真好|nǐ de Hànyǔ shuō de zhēn hǎo}！ — néha már egy {你好|nǐ hǎo} után is. Ez kedvesség és bátorítás, nem feltétlenül pontos értékelés. A legjobb válasz egy mosolygó {哪里哪里|nǎli nǎli} vagy {还差得远呢|hái chà de yuǎn ne} „még messze vagyok tőle".' },
    { title: 'Karaoke', text: 'A karaoke (kínaiul gyakran egyszerűen KTV) Kínában az egyik legnépszerűbb társasági program: baráti társaságok, kollégák külön kis termet bérelnek, és órákon át énekelnek. Ha meghívnak, érdemes egy kínai dalt megtanulni — nagy örömet szerez vele az ember.' }
  ],
  reading: {
    title: '{学校|xué·xiào}{的|de}{晚会|wǎn·huì}', titleHu: 'Az iskolai est',
    text: [
      { zh: '{昨天|zuó·tiān}{晚上|wǎn·shang}{学校|xué·xiào}{有|yǒu}{一|yí}{个|ge}{晚会|wǎn·huì}，{很|hěn}{多|duō}{留学生|liú·xué·shēng}{唱|chàng}{了|le}{中国|Zhōng·guó}{歌|gē}。', hu: 'Tegnap este iskolai est volt, sok külföldi diák kínai dalokat énekelt.' },
      { zh: '{安娜|Ān·nà}{唱|chàng}{得|de}{很|hěn}{好|hǎo}，{大家|dà·jiā}{都|dōu}{说|shuō}{好听|hǎo·tīng}。', hu: 'Anna nagyon szépen énekelt, mindenki azt mondta, gyönyörű volt.' },
      { zh: '{虽然|suī·rán}{她|tā}{唱|chàng}{错|cuò}{了|le}{几|jǐ}{个|ge}{字|zì}，{但是|dàn·shì}{大家|dà·jiā}{都|dōu}{很|hěn}{高兴|gāo·xìng}。', hu: 'Bár néhány szót elrontott, mindenki örült.', par: true },
      { zh: '{大卫|Dà·wèi}{跳|tiào}{舞|wǔ}{跳|tiào}{得|de}{不|bú}{太|tài}{好|hǎo}，{但是|dàn·shì}{大家|dà·jiā}{笑|xiào}{得|de}{很|hěn}{开心|kāi·xīn}。', hu: 'David nem táncolt túl jól, de mindenki jót nevetett.' },
      { zh: '{王明|Wáng Míng}{说|shuō}：“{明年|míng·nián}{我|wǒ}{也|yě}{要|yào}{唱|chàng}，{我|wǒ}{一定|yí·dìng}{唱|chàng}{得|de}{比|bǐ}{你们|nǐ·men}{都|dōu}{好|hǎo}！”', hu: 'Wang Ming azt mondta: „Jövőre én is énekelek, és biztosan mindenkinél jobban!"', par: true }
    ],
    words: [ { zh: '{大家|dà·jiā}', hu: 'mindenki' }, { zh: '{笑|xiào}', hu: 'nevetni' }, { zh: '{开心|kāi·xīn}', hu: 'vidám' } ],
    questions: [
      { q: 'Mit csinált sok külföldi diák az esten?', a: 'kínai dalokat énekelt', wrong: ['kosárlabdázott', 'kínai ételeket főzött', 'verseket olvasott fel'], why: '{很多留学生唱了中国歌|hěn duō liúxuéshēng chàngle Zhōngguó gē}.' },
      { q: 'Milyen volt Anna éneke?', a: 'szép, mindenkinek tetszett', wrong: ['rossz, senkinek sem tetszett', 'túl halk, nem hallották', 'túl gyors, nem értették'], why: '{唱得很好，大家都说好听|chàng de hěn hǎo, dàjiā dōu shuō hǎotīng}.' },
      { q: 'Hogyan táncolt David?', a: 'nem túl jól', wrong: ['nagyon jól', 'a legjobban', 'egyáltalán nem táncolt'], why: '{跳舞跳得不太好|tiào wǔ tiào de bú tài hǎo}.' },
      { q: 'Mit mond Wang Ming?', a: 'jövőre ő is énekel, mindenkinél jobban', wrong: ['jövőre táncolni fog a színpadon', 'soha többé nem megy ilyen estre', 'idén Anna énekelt a legjobban'], why: '{明年我也要唱……比你们都好|míngnián wǒ yě yào chàng … bǐ nǐmen dōu hǎo}.' }
    ]
  },
  quiz: [
    { q: '„Nagyon szépen énekelsz!"', a: '{你|nǐ}{唱|chàng}{得|de}{真|zhēn}{好|hǎo}！', wrong: ['{你|nǐ}{唱|chàng}{真|zhēn}{好|hǎo}{得|de}！', '{你|nǐ}{得|de}{唱|chàng}{真|zhēn}{好|hǎo}！', '{你|nǐ}{真|zhēn}{好|hǎo}{唱|chàng}{的|de}！'], why: 'Ige + {得|de} + minősítés.', point: 1 },
    { q: '„Gyorsan fut."', a: '{他|tā}{跑|pǎo}{得|de}{很|hěn}{快|kuài}。', wrong: ['{他|tā}{跑|pǎo}{很|hěn}{快|kuài}{得|de}。', '{他|tā}{得|de}{跑|pǎo}{很|hěn}{快|kuài}。', '{他|tā}{很|hěn}{快|kuài}{得|de}{跑|pǎo}。'], why: 'Ige + {得|de} + {很|hěn} + melléknév.', point: 1 },
    { q: 'Hogyan kérdezed: „Hogy fut?"', a: '{他|tā}{跑|pǎo}{得|de}{怎么样|zěn·me·yàng}？', wrong: ['{他|tā}{怎么样|zěn·me·yàng}{跑|pǎo}{得|de}？', '{他|tā}{跑|pǎo}{怎么样|zěn·me·yàng}{得|de}？', '{他|tā}{得|de}{跑|pǎo}{怎么|zěn·me}？'], why: 'Ige + {得|de} + {怎么样|zěnmeyàng}.', point: 1 },
    { q: 'Mit jelent: {你说得太快了|nǐ shuō de tài kuài le}。', a: 'Túl gyorsan beszélsz.', wrong: ['Túl sokat beszélsz.', 'Gyorsan mondd el!', 'Jól beszélsz.'], why: '{太|tài} … {了|le} „túl …".', point: 1 },
    { q: 'Melyik írásjegy kell? {他跑|tā pǎo} ___ {很快|hěn kuài}。', a: '{得|de}', wrong: ['{的|de}', '{地|de}', '{了|le}'], why: 'Ige utáni minősítés: {得|de}.', point: 1 },
    { q: '„Jól beszél kínaiul."', a: '{她|tā}{说|shuō}{汉语|Hàn·yǔ}{说|shuō}{得|de}{很|hěn}{好|hǎo}。', wrong: ['{她|tā}{说|shuō}{汉语|Hàn·yǔ}{得|de}{很|hěn}{好|hǎo}。', '{她|tā}{说|shuō}{得|de}{汉语|Hàn·yǔ}{很|hěn}{好|hǎo}。', '{她|tā}{很|hěn}{好|hǎo}{说|shuō}{汉语|Hàn·yǔ}{得|de}。'], why: 'Tárggyal az ige ismétlődik.', point: 2 },
    { q: 'Melyik alak helyes még? (= jól beszél kínaiul)', a: '{她|tā}{汉语|Hàn·yǔ}{说|shuō}{得|de}{很|hěn}{好|hǎo}。', wrong: ['{她|tā}{说|shuō}{得|de}{很|hěn}{好|hǎo}{汉语|Hàn·yǔ}。', '{汉语|Hàn·yǔ}{她|tā}{得|de}{说|shuō}{很|hěn}{好|hǎo}。', '{她|tā}{说|shuō}{汉语|Hàn·yǔ}{很|hěn}{好|hǎo}{得|de}。'], why: 'A tárgy előre kerülhet, az első ige elmarad.', point: 2 },
    { q: '„Nem éneklek jól."', a: '{我|wǒ}{唱|chàng}{得|de}{不|bù}{好|hǎo}。', wrong: ['{我|wǒ}{不|bú}{唱|chàng}{得|de}{好|hǎo}。', '{我|wǒ}{唱|chàng}{不|bù}{得|de}{好|hǎo}。', '{我|wǒ}{没|méi}{唱|chàng}{得|de}{好|hǎo}。'], why: 'A {不|bù} a {得|de} után áll.', point: 3 },
    { q: '„Nem beszél túl gyorsan."', a: '{他|tā}{说|shuō}{得|de}{不|bú}{太|tài}{快|kuài}。', wrong: ['{他|tā}{不|bú}{太|tài}{说|shuō}{得|de}{快|kuài}。', '{他|tā}{说|shuō}{不|bú}{太|tài}{得|de}{快|kuài}。', '{他|tā}{不|bù}{说|shuō}{得|de}{太|tài}{快|kuài}。'], why: 'Ige + {得|de} + {不太|bú tài} + melléknév.', point: 3 },
    { q: '„Jobban kosarazik, mint én."', a: '{他|tā}{篮球|lán·qiú}{打|dǎ}{得|de}{比|bǐ}{我|wǒ}{好|hǎo}。', wrong: ['{他|tā}{篮球|lán·qiú}{打|dǎ}{比|bǐ}{我|wǒ}{得|de}{好|hǎo}。', '{他|tā}{比|bǐ}{我|wǒ}{篮球|lán·qiú}{好|hǎo}{打|dǎ}{得|de}。', '{他|tā}{打|dǎ}{篮球|lán·qiú}{得|de}{好|hǎo}{比|bǐ}{我|wǒ}。'], why: 'Ige + {得|de} + {比|bǐ} + B + melléknév.', point: 3 },
    { q: 'Mit jelent: {他跑得最快|tā pǎo de zuì kuài}。', a: 'Ő fut a leggyorsabban.', wrong: ['Ő is gyorsan fut.', 'Gyorsabban fut, mint én.', 'Nem fut gyorsan.'], why: '{最|zuì} „leg-".', point: 3 },
    { q: '„Bár fáradt vagyok, (de) örülök."', a: '{虽然|suī·rán}{我|wǒ}{很|hěn}{累|lèi}，{但是|dàn·shì}{很|hěn}{高兴|gāo·xìng}。', wrong: ['{虽然|suī·rán}{我|wǒ}{很|hěn}{累|lèi}，{所以|suǒ·yǐ}{很|hěn}{高兴|gāo·xìng}。', '{因为|yīn·wèi}{我|wǒ}{很|hěn}{累|lèi}，{但是|dàn·shì}{很|hěn}{高兴|gāo·xìng}。', '{但是|dàn·shì}{我|wǒ}{很|hěn}{累|lèi}，{虽然|suī·rán}{很|hěn}{高兴|gāo·xìng}。'], why: '{虽然|suīrán} … {但是|dànshì} ….', point: 4 },
    { q: 'Mi a {虽然|suīrán} párja a mondat második felében?', a: '{但是|dàn·shì}', wrong: ['{所以|suǒ·yǐ}', '{因为|yīn·wèi}', '{就|jiù}'], why: 'Ellentét: {虽然|suīrán} … {但是|dànshì} ….', point: 4 },
    { q: 'Mit jelent: {哪里哪里|nǎli nǎli}。', a: 'Ugyan már! (dicséretre)', wrong: ['Hol? Hol van, nem látom?', 'Mindenhol, ahol csak lehet!', 'Bárhová mehetsz, nem baj!'], why: 'Szerény válasz dicséretre.', point: 5 },
    { q: 'Mit jelent a {慢|màn}?', a: 'lassú', wrong: ['gyors', 'korai', 'késő'], why: '{快|kuài} „gyors" — {慢|màn} „lassú".' },
    { q: 'Mit jelent a {比赛|bǐsài}?', a: 'verseny, mérkőzés', wrong: ['összehasonlítás', 'edzés', 'belépőjegy'], why: '{明天的比赛|míngtiān de bǐsài} „a holnapi meccs".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 2 · 13. LECKE — ige + 着, hely + ige + 着, ige₁ + 着 + ige₂, 往, 来 / 去 irány
   ════════════════════════════════════════════════════ */
{
  id: 'l28', no: 28, badge: '13', kicker: 'HSK 2 · 13. lecke', label: 'HSK 2 · 13. lecke',
  title: 'Fehér ruha van rajtam — állapot és irány',
  lead: 'Leírod, mi milyen állapotban van (门开着, 她穿着白衣服), mi hol van (桌子上放着一本书), hogyan csinál valaki valamit (笑着说), és útbaigazítasz (往左走, 进来).',
  cando: [
    'Tartós állapotot írsz le: ige + 着 (门开着, 穿着白衣服).',
    'Elmondod, mi hol van és hogyan: hely + ige + 着 + dolog.',
    'Két egyidejű cselekvést kötsz össze: 笑着说, 坐着吃.',
    'Irányt mutatsz (往左走) és jelzed a mozgás irányát: 进来, 出去, 过来.'
  ],
  intro: [
    'Anna egy kávézóban találkozik Liu Fang barátnőjével, Xiao Yuval, akit még sosem látott. Telefonon írják le egymásnak, hol ülnek, mi van rajtuk, mi van az asztalon — és Xiao Yu útbaigazítja Annát.',
    'A lecke kulcsszava a {着|zhe}: az ige után azt jelzi, hogy egy <b>állapot fennáll</b> — az ajtó nyitva van, a könyv az asztalon fekszik, valaki ül. Ez más, mint a {正在|zhèngzài}, amely egy épp zajló <b>cselekvést</b> jelöl.'
  ],
  dialogue: {
    title: 'A kávézóban',
    scene: 'Anna egy kávézó előtt áll, és felhívja Xiao Yut, akivel itt beszéltek meg találkozót.',
    lines: [
      { who: 'Anna', zh: '{喂|wèi}，{小雨|Xiǎo Yǔ}，{我|wǒ}{到|dào}{咖啡馆|kā·fēi·guǎn}{了|le}。{你|nǐ}{在|zài}{哪儿|nǎr}？', hu: 'Halló, Xiao Yu, megérkeztem a kávézóhoz. Hol vagy?' },
      { who: 'Xiao Yu', zh: '{我|wǒ}{在|zài}{里边|lǐ·bian}{坐|zuò}{着|zhe}{呢|ne}。{你|nǐ}{进|jìn}{来|lai}{吧|ba}，{往|wǎng}{左|zuǒ}{走|zǒu}。', hu: 'Bent ülök. Gyere be, és menj balra.' },
      { who: 'Anna', zh: '{好|hǎo}……{这儿|zhèr}{人|rén}{很|hěn}{多|duō}。{你|nǐ}{穿|chuān}{着|zhe}{什么|shén·me}{衣服|yī·fu}？', hu: 'Jó… Sokan vannak itt. Milyen ruha van rajtad?' },
      { who: 'Xiao Yu', zh: '{我|wǒ}{穿|chuān}{着|zhe}{白色|bái·sè}{的|de}{衣服|yī·fu}，{桌子|zhuō·zi}{上|shang}{放|fàng}{着|zhe}{一|yì}{本|běn}{红色|hóng·sè}{的|de}{书|shū}。', hu: 'Fehér ruha van rajtam, és egy piros könyv van az asztalon.' },
      { who: 'Anna', zh: '{窗户|chuāng·hu}{旁边|páng·biān}{那|nà}{个|ge}{笑|xiào}{着|zhe}{看|kàn}{手机|shǒu·jī}{的|de}{人|rén}{是|shì}{你|nǐ}{吗|ma}？', hu: 'Az ott az ablak mellett, aki mosolyogva nézi a telefonját, te vagy?' },
      { who: 'Xiao Yu', zh: '{对|duì}！{我|wǒ}{看|kàn}{见|jiàn}{你|nǐ}{了|le}！{快|kuài}{过|guò}{来|lai}{吧|ba}！', hu: 'Igen! Már látlak! Gyere gyorsan ide!' },
      { who: 'Anna', zh: '{你好|nǐ hǎo}！{外边|wài·bian}{下|xià}{着|zhe}{雨|yǔ}，{我们|wǒ·men}{就|jiù}{在|zài}{这儿|zhèr}{聊|liáo}{聊|liao}{吧|ba}。', hu: 'Szia! Kint esik, beszélgessünk itt.' }
    ],
    notes: [
      'A {小雨|Xiǎo Yǔ} „Kis Eső" — becenév; a {小|xiǎo} gyakori a barátok nevei előtt.',
      'A {咖啡馆|kāfēiguǎn} „kávézó", a {桌子|zhuōzi} „asztal", a {窗户|chuānghu} „ablak".',
      'A {聊聊|liáoliao} „beszélgessünk egy kicsit": a {聊天|liáo tiān} „beszélget" igéből, kettőzve.'
    ]
  },
  points: [
    {
      title: 'ige + {着|zhe}', sub: 'tartós állapot',
      pattern: 'A + ige + {着|zhe} (+ tárgy)',
      body: 'A semleges tónusú {着|zhe} az ige után azt jelzi, hogy egy cselekvés eredményeként <b>állapot áll fenn</b>, és tart: {门开着|mén kāizhe} „az ajtó nyitva van", {她穿着白衣服|tā chuānzhe bái yīfu} „fehér ruha van rajta", {我在里边坐着呢|wǒ zài lǐbian zuòzhe ne} „bent ülök". A {正在|zhèngzài} egy zajló <b>cselekvést</b> mutat, a {着|zhe} az <b>állapotot</b>.',
      more: [
        'Tagadás: {没|méi} + ige + {着|zhe}: {门没开着|mén méi kāizhe} „az ajtó nincs nyitva".',
        'Időjárásra is: {外边下着雨|wàibian xiàzhe yǔ} „kint esik az eső".'
      ],
      tables: [
        { caption: '{正在|zhèngzài} vagy {着|zhe}?',
          head: ['Kínaiul', 'Magyarul'],
          rows: [
            ['{他|tā}{正在|zhèng·zài}{穿|chuān}{衣服|yī·fu}。', 'Épp öltözik. (cselekvés)'],
            ['{他|tā}{穿|chuān}{着|zhe}{白|bái}{衣服|yī·fu}。', 'Fehér ruha van rajta. (állapot)']
          ] }
      ],
      examples: [
        { zh: '{门|mén}{开|kāi}{着|zhe}，{你|nǐ}{进|jìn}{来|lai}{吧|ba}。', hu: 'Nyitva az ajtó, gyere be.' },
        { zh: '{我|wǒ}{穿|chuān}{着|zhe}{白色|bái·sè}{的|de}{衣服|yī·fu}。', hu: 'Fehér ruha van rajtam.' },
        { zh: '{外边|wài·bian}{下|xià}{着|zhe}{雨|yǔ}。', hu: 'Kint esik az eső.' }
      ],
      mistakes: [
        { bad: '{门|mén}{不|bù}{开|kāi}{着|zhe}。', good: '{门|mén}{没|méi}{开|kāi}{着|zhe}。', why: 'A {着|zhe}-s állapotot {没|méi} tagadja.' }
      ]
    },
    {
      title: 'hely + ige + {着|zhe} + dolog', sub: 'mi hol van — és hogyan',
      pattern: 'hely + ige + {着|zhe} + (szám + mérőszó +) dolog',
      body: 'Leírásban gyakori: a mondat a <b>hellyel</b> kezdődik, a végén áll a dolog, közöttük az ige mondja meg, <b>hogyan</b> van ott: {桌子上放着一本书|zhuōzi shang fàngzhe yì běn shū} „az asztalon egy könyv fekszik", {墙上挂着一张画|qiáng shang guàzhe yì zhāng huà} „a falon egy kép lóg", {门口站着一个人|ménkǒu zhànzhe yí ge rén} „az ajtóban áll valaki".',
      more: [
        'A {有|yǒu} (HSK 1 10. lecke) csak azt mondja, hogy van ott valami ({桌子上有一本书|zhuōzi shang yǒu yì běn shū}); a {着|zhe}-s ige azt is, milyen módon.',
        'A dolog itt új információ, ezért gyakran számnév + mérőszó áll előtte.'
      ],
      examples: [
        { zh: '{桌子|zhuō·zi}{上|shang}{放|fàng}{着|zhe}{一|yì}{本|běn}{红色|hóng·sè}{的|de}{书|shū}。', hu: 'Az asztalon egy piros könyv van.' },
        { zh: '{墙|qiáng}{上|shang}{挂|guà}{着|zhe}{一|yì}{张|zhāng}{照片|zhào·piàn}。', hu: 'A falon egy fénykép lóg.' },
        { zh: '{门口|mén·kǒu}{站|zhàn}{着|zhe}{一|yí}{个|ge}{人|rén}。', hu: 'Az ajtóban áll valaki.' }
      ],
      mistakes: [
        { bad: '{一|yì}{本|běn}{书|shū}{放|fàng}{着|zhe}{桌子|zhuō·zi}{上|shang}。', good: '{桌子|zhuō·zi}{上|shang}{放|fàng}{着|zhe}{一|yì}{本|běn}{书|shū}。', why: 'Ebben a szerkezetben a hely kerül előre, a dolog a végére.' }
      ]
    },
    {
      title: 'ige₁ + {着|zhe} + ige₂', sub: 'mosolyogva mondja, ülve eszik',
      pattern: 'A + ige₁ + {着|zhe} + ige₂',
      body: 'Ha két cselekvés egyszerre zajlik, és az első a második <b>módját</b> adja meg, az első ige kapja a {着|zhe}-t: {笑着说|xiàozhe shuō} „mosolyogva mondja", {坐着吃|zuòzhe chī} „ülve eszik", {站着等|zhànzhe děng} „állva vár", {走着去|zǒuzhe qù} „gyalog megy". A magyarban ilyenkor „-va, -ve" határozói igenév áll.',
      examples: [
        { zh: '{她|tā}{笑|xiào}{着|zhe}{看|kàn}{手机|shǒu·jī}。', hu: 'Mosolyogva nézi a telefonját.' },
        { zh: '{我们|wǒ·men}{坐|zuò}{着|zhe}{聊|liáo}{吧|ba}。', hu: 'Üljünk le beszélgetni.' },
        { zh: '{不|bù}{远|yuǎn}，{我们|wǒ·men}{走|zǒu}{着|zhe}{去|qù}{吧|ba}。', hu: 'Nincs messze, menjünk gyalog.' }
      ]
    },
    {
      title: '{往|wǎng} + irány', sub: 'balra, előre — útbaigazítás',
      pattern: '{往|wǎng} + irány / hely + ige',
      body: 'A {往|wǎng} „felé, irányába" az ige <b>előtt</b> adja meg az irányt: {往左走|wǎng zuǒ zǒu} „menj balra", {往前走|wǎng qián zǒu} „menj előre", {往右拐|wǎng yòu guǎi} „fordulj jobbra", {往里走|wǎng lǐ zǒu} „menj beljebb". Útbaigazításban ez a leggyakoribb szerkezet.',
      more: [
        '{一直往前走|yìzhí wǎng qián zǒu} „menj egyenesen előre", {到了路口往右拐|dàole lùkǒu wǎng yòu guǎi} „a kereszteződésnél fordulj jobbra".'
      ],
      tables: [
        { caption: 'Irányok',
          head: ['Kínaiul', 'Magyarul'],
          rows: [
            ['{往|wǎng}{前|qián}{走|zǒu}', 'menj előre'],
            ['{往|wǎng}{后|hòu}{看|kàn}', 'nézz hátra'],
            ['{往|wǎng}{左|zuǒ}{拐|guǎi}', 'fordulj balra'],
            ['{往|wǎng}{右|yòu}{拐|guǎi}', 'fordulj jobbra'],
            ['{往|wǎng}{里|lǐ}{走|zǒu}', 'menj beljebb']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{进|jìn}{来|lai}{以后|yǐ·hòu}{往|wǎng}{左|zuǒ}{走|zǒu}。', hu: 'Ha bejöttél, menj balra.' },
        { zh: '{一直|yì·zhí}{往|wǎng}{前|qián}{走|zǒu}，{银行|yín·háng}{在|zài}{右边|yòu·bian}。', hu: 'Menj egyenesen előre, a bank jobbra van.' }
      ],
      mistakes: [
        { bad: '{走|zǒu}{往|wǎng}{左|zuǒ}。', good: '{往|wǎng}{左|zuǒ}{走|zǒu}。', why: 'A {往|wǎng} + irány az ige elé kerül.' }
      ]
    },
    {
      title: 'ige + {来|lai} / {去|qu}', sub: 'felém vagy tőlem el',
      pattern: '{进|jìn} / {出|chū} / {过|guò} / {回|huí} + {来|lai} / {去|qu}',
      body: 'A {来|lái} „jön" és a {去|qù} „megy" más igék után a mozgás <b>irányát</b> jelzi a beszélőhöz képest: {来|lai} — felém, {去|qu} — tőlem el. {进来|jìnlai} „bejön (ide)", {进去|jìnqu} „bemegy (oda)", {出来|chūlai} „kijön", {出去|chūqu} „kimegy", {过来|guòlai} „idejön (hozzám)", {回来|huílai} „visszajön".',
      more: [
        'Ha a beszélő bent van, ezt mondja: {请进来|qǐng jìnlai} — rövidebben {请进|qǐng jìn}！ „Tessék, jöjjön be!"',
        'A {来|lai} / {去|qu} ilyenkor semleges tónusú: <i>jìnlai</i>, <i>chūqu</i>.'
      ],
      tables: [
        { caption: 'Irány a beszélőhöz képest',
          head: ['', '+ {来|lai} (felém)', '+ {去|qu} (tőlem el)'],
          rows: [
            ['{进|jìn} be', '{进|jìn}{来|lai} bejön', '{进|jìn}{去|qu} bemegy'],
            ['{出|chū} ki', '{出|chū}{来|lai} kijön', '{出|chū}{去|qu} kimegy'],
            ['{回|huí} vissza', '{回|huí}{来|lai} visszajön', '{回|huí}{去|qu} visszamegy']
          ] }
      ],
      examples: [
        { zh: '{快|kuài}{过|guò}{来|lai}{吧|ba}！', hu: 'Gyere gyorsan ide!' },
        { zh: '{外边|wài·bian}{下|xià}{雨|yǔ}，{别|bié}{出|chū}{去|qu}{了|le}。', hu: 'Kint esik, ne menj ki.' },
        { zh: '{请|qǐng}{进|jìn}！', hu: 'Tessék, jöjjön be!' }
      ]
    }
  ],
  phrases: [
    { zh: '{请|qǐng}{进|jìn}！', hu: 'Tessék, jöjjön be!' },
    { zh: '{往|wǎng}{左|zuǒ}{走|zǒu}。', hu: 'Menj balra.' },
    { zh: '{快|kuài}{过|guò}{来|lai}{吧|ba}！', hu: 'Gyere gyorsan ide!' },
    { zh: '{我们|wǒ·men}{聊|liáo}{聊|liao}{吧|ba}。', hu: 'Beszélgessünk egy kicsit.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{着|zhe}', pinyin: 'zhe', hu: 'tartós állapot jele' },
        { zh: '{往|wǎng}', pinyin: 'wǎng', hu: 'felé, irányába' },
        { zh: '{穿|chuān}', pinyin: 'chuān', hu: 'visel, felvesz (ruhát)' },
        { zh: '{放|fàng}', pinyin: 'fàng', hu: 'tesz, helyez' },
        { zh: '{站|zhàn}', pinyin: 'zhàn', hu: 'áll' },
        { zh: '{笑|xiào}', pinyin: 'xiào', hu: 'nevet, mosolyog' },
        { zh: '{进|jìn}', pinyin: 'jìn', hu: 'be(megy)' },
        { zh: '{出|chū}', pinyin: 'chū', hu: 'ki(megy)' },
        { zh: '{门|mén}', pinyin: 'mén', hu: 'ajtó' },
        { zh: '{开|kāi}', pinyin: 'kāi', hu: 'nyit; nyitva van' },
        { zh: '{桌子|zhuō·zi}', pinyin: 'zhuōzi', hu: 'asztal' },
        { zh: '{窗户|chuāng·hu}', pinyin: 'chuānghu', hu: 'ablak' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{咖啡馆|kā·fēi·guǎn}', pinyin: 'kāfēiguǎn', hu: 'kávézó' },
        { zh: '{拐|guǎi}', pinyin: 'guǎi', hu: 'befordul' },
        { zh: '{挂|guà}', pinyin: 'guà', hu: 'lóg, felakaszt' },
        { zh: '{聊天|liáo tiān}', pinyin: 'liáo tiān', hu: 'beszélgetni' }
      ] }
  ],
  culture: [
    { title: 'Útbaigazítás égtájakkal', text: 'Pekingben sokan nem jobbra-balra igazítanak útba, hanem égtájakkal: {往北走|wǎng běi zǒu} „menj észak felé", {在东边|zài dōngbian} „keleten van". A régi város utcái ugyanis pontosan észak–déli és kelet–nyugati irányúak. Érdemes megtanulni: {东|dōng} kelet, {南|nán} dél, {西|xī} nyugat, {北|běi} észak.' },
    { title: 'A kávé hódítása', text: 'A tea hazájában a fiatalok egyre több kávét isznak: a nagyvárosokban szinte minden sarkon van kávézó, és a hazai kávézóláncok gyorsan nőnek. Rendelni többnyire telefonos alkalmazással szokás, a kész kávét pedig a pultnál kell felvenni — vagy kiszállítják.' }
  ],
  reading: {
    title: '{一|yì}{张|zhāng}{照片|zhào·piàn}', titleHu: 'Egy fénykép',
    text: [
      { zh: '{这|zhè}{是|shì}{我|wǒ}{和|hé}{小雨|Xiǎo Yǔ}{在|zài}{咖啡馆|kā·fēi·guǎn}{的|de}{照片|zhào·piàn}。', hu: 'Ez egy fénykép rólam és Xiao Yuról a kávézóban.' },
      { zh: '{我们|wǒ·men}{坐|zuò}{在|zài}{窗户|chuāng·hu}{旁边|páng·biān}，{外边|wài·bian}{下|xià}{着|zhe}{雨|yǔ}。', hu: 'Az ablak mellett ülünk, kint esik az eső.' },
      { zh: '{小雨|Xiǎo Yǔ}{穿|chuān}{着|zhe}{白色|bái·sè}{的|de}{衣服|yī·fu}，{笑|xiào}{着|zhe}{看|kàn}{我|wǒ}。', hu: 'Xiao Yun fehér ruha van, és mosolyogva néz rám.', par: true },
      { zh: '{桌子|zhuō·zi}{上|shang}{放|fàng}{着|zhe}{两|liǎng}{杯|bēi}{咖啡|kā·fēi}{和|hé}{一|yì}{本|běn}{红色|hóng·sè}{的|de}{书|shū}。', hu: 'Az asztalon két kávé és egy piros könyv van.' },
      { zh: '{墙|qiáng}{上|shang}{挂|guà}{着|zhe}{一|yì}{张|zhāng}{北京|Běi·jīng}{的|de}{老|lǎo}{照片|zhào·piàn}。', hu: 'A falon egy régi pekingi fénykép lóg.', par: true }
    ],
    words: [ { zh: '{照片|zhào·piàn}', hu: 'fénykép' }, { zh: '{墙|qiáng}', hu: 'fal' } ],
    questions: [
      { q: 'Hol ülnek?', a: 'az ablak mellett', wrong: ['az ajtó mellett', 'kint a teraszon', 'a pult előtt'], why: '{坐在窗户旁边|zuò zài chuānghu pángbiān}.' },
      { q: 'Milyen idő van kint?', a: 'esik az eső', wrong: ['süt a nap', 'havazik', 'fúj a szél'], why: '{外边下着雨|wàibian xiàzhe yǔ}.' },
      { q: 'Mi van az asztalon?', a: 'két kávé és egy piros könyv', wrong: ['két tea és egy telefon', 'egy kávé és két könyv', 'egy virág és egy fénykép'], why: '{放着两杯咖啡和一本红色的书|fàngzhe liǎng bēi kāfēi hé yì běn hóngsè de shū}.' },
      { q: 'Mi lóg a falon?', a: 'egy régi pekingi fénykép', wrong: ['egy nagy térkép', 'egy fali óra', 'egy kalligráfia'], why: '{挂着一张北京的老照片|guàzhe yì zhāng Běijīng de lǎo zhàopiàn}.' }
    ]
  },
  quiz: [
    { q: '„Az ajtó nyitva van."', a: '{门|mén}{开|kāi}{着|zhe}。', wrong: ['{门|mén}{着|zhe}{开|kāi}。', '{开|kāi}{着|zhe}{门|mén}{了|le}{吗|ma}。', '{门|mén}{正在|zhèng·zài}{开|kāi}{着|zhe}{了|le}。'], why: 'Ige + {着|zhe}: tartós állapot.', point: 1 },
    { q: 'Mit jelent: {他穿着白衣服|tā chuānzhe bái yīfu}。', a: 'Fehér ruha van rajta.', wrong: ['Épp felveszi a fehér ruhát.', 'Fehér ruhát vett.', 'Leveszi a fehér ruhát.'], why: 'A {着|zhe} állapotot jelöl.', point: 1 },
    { q: 'Mi a különbség? {他正在穿衣服|tā zhèngzài chuān yīfu} · {他穿着白衣服|tā chuānzhe bái yīfu}', a: 'épp öltözik · fehér ruha van rajta', wrong: ['fehér ruha van rajta · épp öltözik', 'ruhát vesz · ruhát mos', 'nincs különbség, csak a szórend'], why: '{正在|zhèngzài}: cselekvés · {着|zhe}: állapot.', point: 1 },
    { q: '„Az ajtó nincs nyitva."', a: '{门|mén}{没|méi}{开|kāi}{着|zhe}。', wrong: ['{门|mén}{不|bù}{开|kāi}{着|zhe}{了|le}。', '{门|mén}{开|kāi}{没|méi}{着|zhe}。', '{没|méi}{门|mén}{开|kāi}{着|zhe}。'], why: '{没|méi} + ige + {着|zhe}.', point: 1 },
    { q: 'Mit jelent: {外边下着雨|wàibian xiàzhe yǔ}。', a: 'Kint esik az eső.', wrong: ['Kint elállt az eső.', 'Kint esni fog.', 'Kint nem esik.'], why: '{下着雨|xiàzhe yǔ} „esik (tart az eső)".', point: 1 },
    { q: '„Az asztalon egy könyv fekszik."', a: '{桌子|zhuō·zi}{上|shang}{放|fàng}{着|zhe}{一|yì}{本|běn}{书|shū}。', wrong: ['{一|yì}{本|běn}{书|shū}{放|fàng}{着|zhe}{桌子|zhuō·zi}{上|shang}。', '{桌子|zhuō·zi}{上|shang}{一|yì}{本|běn}{书|shū}{放|fàng}{着|zhe}。', '{放|fàng}{着|zhe}{桌子|zhuō·zi}{上|shang}{一|yì}{本|běn}{书|shū}。'], why: 'Hely + ige + {着|zhe} + dolog.', point: 2 },
    { q: 'Mit jelent: {门口站着一个人|ménkǒu zhànzhe yí ge rén}。', a: 'Az ajtóban áll valaki.', wrong: ['Valaki kiment az ajtón.', 'Valaki becsukta az ajtót.', 'Az ajtó előtt nincs senki.'], why: 'Hely + {站着|zhànzhe} + személy.', point: 2 },
    { q: '„Mosolyogva mondja."', a: '{笑|xiào}{着|zhe}{说|shuō}', wrong: ['{说|shuō}{着|zhe}{笑|xiào}', '{笑|xiào}{说|shuō}{着|zhe}', '{着|zhe}{笑|xiào}{说|shuō}'], why: 'Ige₁ + {着|zhe} + ige₂: az első a módot adja.', point: 3 },
    { q: 'Mit jelent: {我们走着去吧|wǒmen zǒuzhe qù ba}。', a: 'Menjünk gyalog.', wrong: ['Menjünk el most rögtön.', 'Menjünk busszal.', 'Ne menjünk sehová.'], why: '{走着|zǒuzhe} „gyalogolva".', point: 3 },
    { q: '„Menj balra!"', a: '{往|wǎng}{左|zuǒ}{走|zǒu}！', wrong: ['{走|zǒu}{往|wǎng}{左|zuǒ}！', '{左|zuǒ}{往|wǎng}{走|zǒu}！', '{往|wǎng}{走|zǒu}{左|zuǒ}！'], why: '{往|wǎng} + irány + ige.', point: 4 },
    { q: 'Mit jelent: {一直往前走|yìzhí wǎng qián zǒu}。', a: 'Menj egyenesen előre.', wrong: ['Fordulj vissza.', 'Menj mindig balra.', 'Várj itt egy kicsit.'], why: '{往前|wǎng qián} „előre".', point: 4 },
    { q: '„Fordulj jobbra!"', a: '{往|wǎng}{右|yòu}{拐|guǎi}！', wrong: ['{往|wǎng}{左|zuǒ}{拐|guǎi}！', '{往|wǎng}{前|qián}{走|zǒu}！', '{往|wǎng}{后|hòu}{看|kàn}！'], why: '{右|yòu} „jobb", {拐|guǎi} „befordul".', point: 4 },
    { q: 'Bent vagy a szobában, kopognak. Mit mondasz?', a: '{请|qǐng}{进|jìn}！', wrong: ['{请|qǐng}{出|chū}{去|qu}！', '{请|qǐng}{回|huí}{去|qu}！', '{请|qǐng}{下|xià}{去|qu}！'], why: '{请进|qǐng jìn} „tessék, jöjjön be".', point: 5 },
    { q: 'Mi a különbség: {进来|jìnlai} · {进去|jìnqu}?', a: 'bejön (felém) · bemegy (tőlem el)', wrong: ['bemegy (tőlem el) · bejön (felém)', 'kijön (felém) · kimegy (tőlem el)', 'nincs köztük semmi különbség'], why: '{来|lai}: a beszélő felé · {去|qu}: tőle el.', point: 5 },
    { q: 'Mit jelent: {快过来吧|kuài guòlai ba}！', a: 'Gyere gyorsan ide!', wrong: ['Menj gyorsan oda!', 'Gyere vissza holnap!', 'Menj el gyorsan!'], why: '{过来|guòlai} „idejön (hozzám)".', point: 5 },
    { q: 'Mit jelent a {放|fàng}?', a: 'tesz, helyez', wrong: ['vesz, emel', 'visz, hoz', 'lát, néz'], why: '{桌子上放着一本书|zhuōzi shang fàngzhe yì běn shū}.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 2 · 14. LECKE — ige + 过, 没 + ige + 过, 过 + szám + 次, 过 vagy 了, 还没…呢
   ════════════════════════════════════════════════════ */
{
  id: 'l29', no: 29, badge: '14', kicker: 'HSK 2 · 14. lecke', label: 'HSK 2 · 14. lecke',
  title: 'Voltál már a Nagy Falon? — tapasztalatok',
  lead: 'Tapasztalatról beszélsz: mit csináltál már valaha (我吃过北京烤鸭), mit még soha (没去过长城), hányszor (去过两次), és mi az, ami még nem történt meg, de várható (还没…呢).',
  cando: [
    'Tapasztalatot fejezel ki: ige + 过 (吃过, 去过).',
    'Tagadod: 没 + ige + 过 („még nem, soha").',
    'Megmondod, hányszor: 去过两次, 见过他一次.',
    'Megkülönbözteted a 过-t és a 了-t, és azt mondod: 还没…呢 („még nem").'
  ],
  intro: [
    'David már egy éve Pekingben él, de a Nagy Falon még nem járt. Wang Ming nem akar hinni a fülének — és elhatározza, hogy elviszi. A beszélgetésből megtanulod, hogyan beszélsz a tapasztalataidról.',
    'A {过|guo} (semleges tónusú) az ige után azt jelzi, hogy valami <b>valaha, az életed során</b> megtörtént. A magyar ezt a „már", „valaha", „volt már" szavakkal fejezi ki.'
  ],
  dialogue: {
    title: 'A Nagy Fal',
    scene: 'Wang Ming és David a menzán ebédelnek, és arról beszélgetnek, mit látott már David Kínában.',
    lines: [
      { who: 'Wang Ming', zh: '{大卫|Dà·wèi}，{你|nǐ}{吃|chī}{过|guo}{北京|Běi·jīng}{烤鸭|kǎo·yā}{吗|ma}？', hu: 'David, ettél már pekingi kacsát?' },
      { who: 'David', zh: '{吃|chī}{过|guo}，{我|wǒ}{吃|chī}{过|guo}{两|liǎng}{次|cì}。{但是|dàn·shì}{我|wǒ}{还|hái}{没|méi}{去|qù}{过|guo}{长城|Cháng·chéng}{呢|ne}。', hu: 'Ettem, már kétszer. De a Nagy Falnál még nem jártam.' },
      { who: 'Wang Ming', zh: '{真|zhēn}{的|de}？{你|nǐ}{来|lái}{北京|Běi·jīng}{一|yì}{年|nián}{了|le}，{还|hái}{没|méi}{去|qù}{过|guo}{长城|Cháng·chéng}？', hu: 'Tényleg? Egy éve vagy Pekingben, és még nem voltál a Nagy Falnál?' },
      { who: 'David', zh: '{没|méi}{去|qù}{过|guo}。{上|shàng}{个|ge}{月|yuè}{我|wǒ}{想|xiǎng}{去|qù}，{但是|dàn·shì}{那|nà}{天|tiān}{下|xià}{雨|yǔ}{了|le}。', hu: 'Nem. Múlt hónapban akartam menni, de aznap esett.' },
      { who: 'Wang Ming', zh: '{你|nǐ}{听|tīng}{过|guo}{这|zhè}{句|jù}{话|huà}{吗|ma}？“{不|bú}{到|dào}{长城|Cháng·chéng}{非|fēi}{好汉|hǎo·hàn}。”', hu: 'Hallottad már ezt a mondást? „Aki nem járt a Nagy Falon, nem igazi legény."' },
      { who: 'David', zh: '{听|tīng}{过|guo}！{那|nà}{我|wǒ}{这|zhè}{个|ge}{星期六|xīng·qī·liù}{就|jiù}{去|qù}。{你|nǐ}{去|qù}{过|guo}{几|jǐ}{次|cì}？', hu: 'Hallottam! Akkor ezen a szombaton megyek. Te hányszor voltál már?' },
      { who: 'Wang Ming', zh: '{我|wǒ}{去|qù}{过|guo}{很|hěn}{多|duō}{次|cì}{了|le}。{这|zhè}{次|cì}{我|wǒ}{带|dài}{你|nǐ}{去|qù}！', hu: 'Már sokszor. Most én viszlek el!' }
    ],
    notes: [
      'A {北京烤鸭|Běijīng kǎoyā} „pekingi kacsa" a város leghíresebb étele.',
      'A {不到长城非好汉|bú dào Chángchéng fēi hǎohàn} közismert mondás; a {非|fēi} „nem", a {好汉|hǎohàn} „derék legény, hős".',
      'A {这次|zhè cì} „ezúttal, most".'
    ]
  },
  points: [
    {
      title: 'ige + {过|guo}', sub: 'tapasztalat: valaha megtörtént',
      pattern: 'A + ige + {过|guo} (+ tárgy)',
      body: 'A {过|guo} az ige után azt jelzi, hogy valami <b>valaha megtörtént</b> — tapasztalat: {我吃过北京烤鸭|wǒ chīguo Běijīng kǎoyā} „ettem már pekingi kacsát", {你去过上海吗|nǐ qùguo Shànghǎi ma}？ „Voltál már Sanghajban?" Az ige és a {过|guo} közé semmi nem kerül; a tárgy utánuk jön.',
      more: [
        'Kérdés: … {过吗|guo ma}？ vagy … {过没有|guo méiyǒu}？ Rövid válasz: {吃过|chīguo} „ettem már" / {没吃过|méi chīguo} „még nem ettem".',
        'A {过|guò} 4. tónussal önálló ige is: „átmegy, eltölt (időt)": {过春节|guò Chūnjié} „megüli a tavaszünnepet".'
      ],
      examples: [
        { zh: '{我|wǒ}{吃|chī}{过|guo}{北京|Běi·jīng}{烤鸭|kǎo·yā}。', hu: 'Ettem már pekingi kacsát.' },
        { zh: '{你|nǐ}{去|qù}{过|guo}{上海|Shàng·hǎi}{吗|ma}？', hu: 'Voltál már Sanghajban?' },
        { zh: '{你|nǐ}{听|tīng}{过|guo}{这|zhè}{句|jù}{话|huà}{吗|ma}？', hu: 'Hallottad már ezt a mondást?' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{吃|chī}{北京|Běi·jīng}{烤鸭|kǎo·yā}{过|guo}。', good: '{我|wǒ}{吃|chī}{过|guo}{北京|Běi·jīng}{烤鸭|kǎo·yā}。', why: 'A {过|guo} közvetlenül az ige után áll, a tárgy előtt.' }
      ]
    },
    {
      title: '{没|méi} + ige + {过|guo}', sub: 'még nem, még soha',
      pattern: '{没|méi}({有|yǒu}) + ige + {过|guo}',
      body: 'Tagadás: {没|méi} + ige + {过|guo} „még nem (soha) …": {我没去过长城|wǒ méi qùguo Chángchéng} „még nem voltam a Nagy Falnál". Fontos: tagadásban a {过|guo} <b>megmarad</b> — szemben a {了|le}-lel, amely tagadásban eltűnik ({我没去|wǒ méi qù} „nem mentem el").',
      more: [
        '„Még soha": {从来没|cónglái méi} + ige + {过|guo}: {我从来没吃过|wǒ cónglái méi chīguo} „még soha nem ettem".'
      ],
      examples: [
        { zh: '{我|wǒ}{没|méi}{去|qù}{过|guo}{长城|Cháng·chéng}。', hu: 'Még nem voltam a Nagy Falnál.' },
        { zh: '{我|wǒ}{从来|cóng·lái}{没|méi}{看|kàn}{过|guo}{熊猫|xióng·māo}。', hu: 'Még soha nem láttam pandát.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{不|bú}{去|qù}{过|guo}。', good: '{我|wǒ}{没|méi}{去|qù}{过|guo}。', why: 'A {过|guo}-t {没|méi} tagadja, nem {不|bù}.' }
      ]
    },
    {
      title: 'ige + {过|guo} + szám + {次|cì}', sub: 'hányszor?',
      pattern: 'ige + {过|guo} + szám + {次|cì} (+ tárgy)',
      body: 'Hogy hányszor történt meg: {我吃过两次|wǒ chīguo liǎng cì} „kétszer ettem már", {你去过几次|nǐ qùguo jǐ cì}？ „Hányszor voltál már?" Főnévi tárgy a {次|cì} után jön: {我去过两次上海|wǒ qùguo liǎng cì Shànghǎi}. Ha viszont a tárgy személy(névmás), az a {次|cì} elé kerül: {我见过他一次|wǒ jiànguo tā yí cì} „egyszer találkoztam vele".',
      more: [
        'A {次|cì} a gyakoriságnál (HSK 2 10. lecke) is szerepelt: {一天三次|yì tiān sān cì}.',
        'A {很多次|hěn duō cì} „sokszor", a {一次也没|yí cì yě méi} … „egyszer sem".'
      ],
      examples: [
        { zh: '{我|wǒ}{吃|chī}{过|guo}{两|liǎng}{次|cì}{北京|Běi·jīng}{烤鸭|kǎo·yā}。', hu: 'Kétszer ettem már pekingi kacsát.' },
        { zh: '{我|wǒ}{见|jiàn}{过|guo}{他|tā}{一|yí}{次|cì}。', hu: 'Egyszer találkoztam vele.' },
        { zh: '{我|wǒ}{去|qù}{过|guo}{很|hěn}{多|duō}{次|cì}{了|le}。', hu: 'Már sokszor voltam ott.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{两|liǎng}{次|cì}{吃|chī}{过|guo}。', good: '{我|wǒ}{吃|chī}{过|guo}{两|liǎng}{次|cì}。', why: 'A szám + {次|cì} az ige után áll.' }
      ]
    },
    {
      title: '{过|guo} vagy {了|le}?', sub: 'tapasztalat vagy megtörtént esemény',
      pattern: 'ige + {过|guo}: valaha · ige + {了|le}: (akkor) megtörtént',
      body: 'Az ige utáni {了|le} egy <b>konkrét</b>, megtörtént cselekvést jelöl („elmentem", „megettem"). A {过|guo} azt, hogy valami <b>az életed során</b> előfordult, és ma már tapasztalatként van meg. {他去了上海|tā qùle Shànghǎi} „elment Sanghajba (lehet, hogy most is ott van)" — {他去过上海|tā qùguo Shànghǎi} „járt már Sanghajban (de már nincs ott)".',
      tables: [
        { caption: 'A kettő összevetve',
          head: ['', 'Jelentés', 'Tagadás'],
          rows: [
            ['{去|qù}{了|le}', 'elment (akkor, ott)', '{没|méi}{去|qù}'],
            ['{去|qù}{过|guo}', 'járt már ott (valaha)', '{没|méi}{去|qù}{过|guo}']
          ] }
      ],
      examples: [
        { zh: '{他|tā}{去|qù}{了|le}{上海|Shàng·hǎi}。', hu: 'Elment Sanghajba.' },
        { zh: '{他|tā}{去|qù}{过|guo}{上海|Shàng·hǎi}。', hu: 'Járt már Sanghajban.' }
      ]
    },
    {
      title: '{还没|hái méi} … {呢|ne}', sub: 'még nem — de majd igen',
      pattern: 'A + {还没|hái méi} + ige (+ {过|guo}) + {呢|ne}',
      body: 'A „még nem (de várhatóan majd megtörténik)" kifejezése: {我还没吃饭呢|wǒ hái méi chī fàn ne} „még nem ettem", {我还没去过长城呢|wǒ hái méi qùguo Chángchéng ne} „még nem jártam a Nagy Falnál". Ez az {已经|yǐjīng} … {了|le} „már" (HSK 2 4. lecke) tagadó párja.',
      more: [
        'Rövid válaszként: {吃饭了吗|chī fàn le ma}？ — {还没呢|hái méi ne}. „Ettél már? — Még nem."'
      ],
      tables: [
        { caption: 'Már — még nem',
          head: ['Kínaiul', 'Magyarul'],
          rows: [
            ['{我|wǒ}{已经|yǐ·jīng}{吃|chī}{饭|fàn}{了|le}。', 'Már ettem.'],
            ['{我|wǒ}{还|hái}{没|méi}{吃|chī}{饭|fàn}{呢|ne}。', 'Még nem ettem.']
          ] }
      ],
      examples: [
        { zh: '{我|wǒ}{还|hái}{没|méi}{去|qù}{过|guo}{长城|Cháng·chéng}{呢|ne}。', hu: 'Még nem jártam a Nagy Falnál.' },
        { zh: '{作业|zuò·yè}{你|nǐ}{做|zuò}{完|wán}{了|le}{吗|ma}？——{还|hái}{没|méi}{呢|ne}。', hu: 'Megcsináltad a leckét? — Még nem.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{还|hái}{没|méi}{吃|chī}{饭|fàn}{了|le}。', good: '{我|wǒ}{还|hái}{没|méi}{吃|chī}{饭|fàn}{呢|ne}。', why: 'A {还没|hái méi} mellé {呢|ne} illik, {了|le} nem.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{去|qù}{过|guo}{吗|ma}？', hu: 'Voltál már ott?' },
    { zh: '{没|méi}{去|qù}{过|guo}。', hu: 'Még nem voltam.' },
    { zh: '{还|hái}{没|méi}{呢|ne}。', hu: 'Még nem.' },
    { zh: '{真|zhēn}{的|de}？', hu: 'Tényleg?' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{过|guo}', pinyin: 'guo', hu: 'tapasztalat jele (ige után)' },
        { zh: '{烤鸭|kǎo·yā}', pinyin: 'kǎoyā', hu: 'sült kacsa' },
        { zh: '{长城|Cháng·chéng}', pinyin: 'Chángchéng', hu: 'a Nagy Fal' },
        { zh: '{从来|cóng·lái}', pinyin: 'cónglái', hu: 'mindig (tagadva: soha)' },
        { zh: '{爬|pá}', pinyin: 'pá', hu: 'mászni' },
        { zh: '{句|jù}', pinyin: 'jù', hu: 'mondat (mérőszó)' },
        { zh: '{话|huà}', pinyin: 'huà', hu: 'beszéd, szavak' },
        { zh: '{见|jiàn}', pinyin: 'jiàn', hu: 'lát, találkozik' },
        { zh: '{真的|zhēn·de}', pinyin: 'zhēnde', hu: 'tényleg, igazán' },
        { zh: '{熊猫|xióng·māo}', pinyin: 'xióngmāo', hu: 'panda' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{好汉|hǎo·hàn}', pinyin: 'hǎohàn', hu: 'derék legény, hős' },
        { zh: '{春天|chūn·tiān}', pinyin: 'chūntiān', hu: 'tavasz' },
        { zh: '{机会|jī·huì}', pinyin: 'jīhuì', hu: 'alkalom, lehetőség' }
      ] }
  ],
  culture: [
    { title: 'A Nagy Fal', text: 'A {长城|Chángchéng} több ezer kilométer hosszan kanyarog hegyeken át. Pekinghez legközelebb a Badaling-szakasz van — ez a legzsúfoltabb —, a Mutianyu-szakasz csendesebb és szebb. A falra kínaiul „felmászni" szokás: {爬长城|pá Chángchéng}. Az a hiedelem, hogy az űrből szabad szemmel is látszik, csak mítosz.' },
    { title: 'A pekingi kacsa', text: 'A {北京烤鸭|Běijīng kǎoyā} ropogós bőrű, kemencében sült kacsa. A szakács az asztalnál szeleteli fel; vékony palacsintába tekerve eszik, édes szójaszósszal, újhagymával és uborkával. A hagyomány szerint a kacsa többi részéből levest főznek, így semmi nem vész kárba.' }
  ],
  reading: {
    title: '{我|wǒ}{去|qù}{过|guo}{的|de}{地方|dì·fang}', titleHu: 'Ahol már jártam',
    text: [
      { zh: '{我|wǒ}{来|lái}{中国|Zhōng·guó}{一|yì}{年|nián}{了|le}，{去|qù}{过|guo}{上海|Shàng·hǎi}{和|hé}{西安|Xī\'ān}。', hu: 'Egy éve vagyok Kínában, jártam már Sanghajban és Hszianban.' },
      { zh: '{北京|Běi·jīng}{烤鸭|kǎo·yā}{我|wǒ}{吃|chī}{过|guo}{两|liǎng}{次|cì}，{很|hěn}{好吃|hǎo·chī}。', hu: 'Pekingi kacsát kétszer ettem már, nagyon finom.' },
      { zh: '{但是|dàn·shì}{我|wǒ}{还|hái}{没|méi}{去|qù}{过|guo}{长城|Cháng·chéng}{呢|ne}，{也|yě}{没|méi}{看|kàn}{过|guo}{熊猫|xióng·māo}。', hu: 'De a Nagy Falnál még nem jártam, és pandát sem láttam még.', par: true },
      { zh: '{这|zhè}{个|ge}{星期六|xīng·qī·liù}{王明|Wáng Míng}{带|dài}{我|wǒ}{去|qù}{爬|pá}{长城|Cháng·chéng}，{他|tā}{已经|yǐ·jīng}{去|qù}{过|guo}{很|hěn}{多|duō}{次|cì}{了|le}。', hu: 'Ezen a szombaton Wang Ming elvisz a Nagy Falra, ő már sokszor járt ott.' },
      { zh: '{明年|míng·nián}{春天|chūn·tiān}{我|wǒ}{想|xiǎng}{去|qù}{成都|Chéng·dū}{看|kàn}{熊猫|xióng·māo}！', hu: 'Jövő tavasszal Csengtuba szeretnék menni pandát nézni!', par: true }
    ],
    words: [ { zh: '{成都|Chéng·dū}', hu: 'Csengtu (város)' } ],
    questions: [
      { q: 'Mely városokban járt már David?', a: 'Sanghajban és Hszianban', wrong: ['Csengtuban és Sanghajban', 'csak Pekingben', 'Hszianban és Csengtuban'], why: '{去过上海和西安|qùguo Shànghǎi hé Xī\'ān}.' },
      { q: 'Hányszor evett pekingi kacsát?', a: 'kétszer', wrong: ['egyszer sem', 'egyszer', 'sokszor'], why: '{我吃过两次|wǒ chīguo liǎng cì}.' },
      { q: 'Mit nem látott még a Nagy Falon kívül?', a: 'pandát', wrong: ['tigrist', 'pekingi operát', 'tengert'], why: '{也没看过熊猫|yě méi kànguo xióngmāo}.' },
      { q: 'Hová szeretne menni jövő tavasszal?', a: 'Csengtuba, pandát nézni', wrong: ['Sanghajba, dolgozni', 'Hszianba, kacsát enni', 'haza, Amerikába'], why: '{我想去成都看熊猫|wǒ xiǎng qù Chéngdū kàn xióngmāo}.' }
    ]
  },
  quiz: [
    { q: '„Ettem már pekingi kacsát."', a: '{我|wǒ}{吃|chī}{过|guo}{北京|Běi·jīng}{烤鸭|kǎo·yā}。', wrong: ['{我|wǒ}{过|guo}{吃|chī}{北京|Běi·jīng}{烤鸭|kǎo·yā}。', '{我|wǒ}{吃|chī}{北京|Běi·jīng}{烤鸭|kǎo·yā}{过|guo}{了|le}{吗|ma}。', '{北京|Běi·jīng}{烤鸭|kǎo·yā}{过|guo}{我|wǒ}{吃|chī}。'], why: 'Ige + {过|guo} + tárgy.', point: 1 },
    { q: '„Voltál már Sanghajban?"', a: '{你|nǐ}{去|qù}{过|guo}{上海|Shàng·hǎi}{吗|ma}？', wrong: ['{你|nǐ}{过|guo}{去|qù}{上海|Shàng·hǎi}{吗|ma}？', '{你|nǐ}{去|qù}{上海|Shàng·hǎi}{过|guo}{呢|ne}？', '{上海|Shàng·hǎi}{你|nǐ}{过|guo}{吗|ma}{去|qù}？'], why: 'Ige + {过|guo} + hely + {吗|ma}.', point: 1 },
    { q: 'Mit fejez ki a {过|guo}?', a: 'tapasztalatot: valaha megtörtént', wrong: ['folyamatot: épp most történik', 'jövőt: majd megtörténik', 'tiltást: ne történjen meg'], why: '{我去过|wǒ qùguo} „jártam már ott".', point: 1 },
    { q: 'Mit jelent: {这句话你听过吗|zhè jù huà nǐ tīngguo ma}？', a: 'Hallottad már ezt a mondást?', wrong: ['Meghallgatod ezt a mondatot?', 'Érted ezt a mondatot?', 'Ki mondta ezt neked?'], why: '{听过|tīngguo} „hallott már".', point: 1 },
    { q: '„Még nem voltam a Nagy Falnál."', a: '{我|wǒ}{没|méi}{去|qù}{过|guo}{长城|Cháng·chéng}。', wrong: ['{我|wǒ}{不|bú}{去|qù}{过|guo}{长城|Cháng·chéng}。', '{我|wǒ}{没|méi}{去|qù}{长城|Cháng·chéng}{过|guo}。', '{我|wǒ}{去|qù}{没|méi}{过|guo}{长城|Cháng·chéng}。'], why: '{没|méi} + ige + {过|guo}.', point: 2 },
    { q: 'Mi marad meg tagadásban?', a: 'a {过|guo} (a {了|le} viszont eltűnik)', wrong: ['a {了|le} (a {过|guo} viszont eltűnik)', 'mindkettő megmarad', 'egyik sem marad meg'], why: '{没去过|méi qùguo} — de {没去|méi qù}.', point: 2 },
    { q: 'Mit jelent: {我从来没吃过|wǒ cónglái méi chīguo}。', a: 'Még soha nem ettem.', wrong: ['Mindig ezt eszem.', 'Már ettem belőle.', 'Nem akarok enni.'], why: '{从来没|cónglái méi} … {过|guo} „még soha".', point: 2 },
    { q: '„Kétszer ettem már."', a: '{我|wǒ}{吃|chī}{过|guo}{两|liǎng}{次|cì}。', wrong: ['{我|wǒ}{两|liǎng}{次|cì}{吃|chī}{过|guo}。', '{我|wǒ}{吃|chī}{两|liǎng}{过|guo}{次|cì}。', '{我|wǒ}{过|guo}{吃|chī}{两|liǎng}{次|cì}。'], why: 'Ige + {过|guo} + szám + {次|cì}.', point: 3 },
    { q: '„Hányszor voltál már ott?"', a: '{你|nǐ}{去|qù}{过|guo}{几|jǐ}{次|cì}？', wrong: ['{你|nǐ}{几|jǐ}{次|cì}{去|qù}{过|guo}？', '{你|nǐ}{去|qù}{几|jǐ}{过|guo}{次|cì}？', '{你|nǐ}{过|guo}{去|qù}{几|jǐ}{次|cì}？'], why: 'Ige + {过|guo} + {几次|jǐ cì}.', point: 3 },
    { q: '„Egyszer találkoztam vele."', a: '{我|wǒ}{见|jiàn}{过|guo}{他|tā}{一|yí}{次|cì}。', wrong: ['{我|wǒ}{见|jiàn}{过|guo}{一|yí}{次|cì}{他|tā}。', '{我|wǒ}{一|yí}{次|cì}{见|jiàn}{他|tā}{过|guo}。', '{我|wǒ}{见|jiàn}{他|tā}{过|guo}{一|yí}{次|cì}。'], why: 'A személyes névmás a {次|cì} elé kerül.', point: 3 },
    { q: 'Mi a különbség? {他去了上海|tā qùle Shànghǎi} · {他去过上海|tā qùguo Shànghǎi}', a: 'elment Sanghajba · járt már Sanghajban', wrong: ['járt már Sanghajban · elment Sanghajba', 'Sanghajba megy · Sanghajba ment', 'nincs köztük semmi különbség'], why: '{了|le}: konkrét esemény · {过|guo}: tapasztalat.', point: 4 },
    { q: '„Még nem ettem."', a: '{我|wǒ}{还|hái}{没|méi}{吃|chī}{饭|fàn}{呢|ne}。', wrong: ['{我|wǒ}{还|hái}{不|bù}{吃|chī}{饭|fàn}{了|le}。', '{我|wǒ}{已经|yǐ·jīng}{没|méi}{吃|chī}{饭|fàn}{了|le}。', '{我|wǒ}{没|méi}{还|hái}{吃|chī}{饭|fàn}{呢|ne}。'], why: '{还没|hái méi} + ige + {呢|ne}.', point: 5 },
    { q: '{你吃饭了吗|nǐ chī fàn le ma}？ — „Még nem."', a: '{还|hái}{没|méi}{呢|ne}。', wrong: ['{已经|yǐ·jīng}{了|le}。', '{不|bù}{吃|chī}{了|le}。', '{没|méi}{过|guo}{呢|ne}。'], why: 'Rövid válasz: {还没呢|hái méi ne}.', point: 5 },
    { q: 'Mi az {已经|yǐjīng} … {了|le} „már" tagadó párja?', a: '{还没|hái méi} … {呢|ne} „még nem"', wrong: ['{不|bù} … {了|le} „már nem"', '{别|bié} … {了|le} „ne már"', '{没|méi} … {过|guo} „soha"'], why: '{已经吃了|yǐjīng chī le} ↔ {还没吃呢|hái méi chī ne}.', point: 5 },
    { q: 'Mit jelent a {爬|pá}?', a: 'mászni, felmászni', wrong: ['repülni', 'úszni', 'futni'], why: '{爬长城|pá Chángchéng} „felmászik a Nagy Falra".' },
    { q: 'Mit jelent: {这次我带你去|zhè cì wǒ dài nǐ qù}！', a: 'Most én viszlek el!', wrong: ['Most te viszel el engem!', 'Most nem mehetünk.', 'Legközelebb majd elviszlek.'], why: '{这次|zhè cì} „ezúttal", {带|dài} „magával visz".', point: 3 }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 2 · 15. LECKE — (快 / 就)要…了, 都…了, 祝, 送, ünnepek
   ════════════════════════════════════════════════════ */
{
  id: 'l30', no: 30, badge: '15', kicker: 'HSK 2 · 15. lecke', label: 'HSK 2 · 15. lecke',
  title: 'Boldog új évet! — búcsú és jókívánságok',
  lead: 'Jelzed, hogy valami hamarosan bekövetkezik (新年快要到了, 我明天就要走了), meglepődve mondod, hogy már mennyi idő telt el (都一年了), jókívánságot mondasz (祝你新年快乐), és ajándékot adsz (送你一盒茶).',
  cando: [
    'Közeli jövőt fejezel ki: 要…了, 快要…了, 就要…了.',
    'Nyomatékosan mondod, hogy „már": 都…了.',
    'Jókívánságot mondasz: 祝你 + kívánság.',
    'Ajándékot adsz (送 + személy + dolog), és megnevezed a fő ünnepeket.'
  ],
  intro: [
    'A HSK 2 utolsó leckéje: december vége van, Anna hazautazik Budapestre az ünnepekre. Wang Ming és Liu Fang elbúcsúznak tőle, ajándékot adnak, jó utat és boldog új évet kívánnak.',
    'Megtanulod, hogyan mondod, hogy valami <b>mindjárt</b> bekövetkezik ({快要|kuài yào} … {了|le}), és hogyan fogalmazol meg jókívánságokat. Gratulálunk: ezzel a leckével a HSK 2 teljes nyelvtanát végigvetted!'
  ],
  dialogue: {
    title: 'Búcsú',
    scene: 'December vége. Holnap kezdődik a téli szünet, Anna hazautazik Budapestre. Wang Ming és Liu Fang elbúcsúznak tőle.',
    lines: [
      { who: 'Wang Ming', zh: '{安娜|Ān·nà}，{新年|xīn·nián}{快要|kuài yào}{到|dào}{了|le}，{你|nǐ}{回|huí}{国|guó}{吗|ma}？', hu: 'Anna, mindjárt itt az újév — hazautazol?' },
      { who: 'Anna', zh: '{对|duì}，{我|wǒ}{明天|míng·tiān}{就|jiù}{要|yào}{走|zǒu}{了|le}。{飞机|fēi·jī}{是|shì}{早上|zǎo·shang}{八|bā}{点|diǎn}{的|de}。', hu: 'Igen, holnap már indulok. Reggel nyolckor megy a gépem.' },
      { who: 'Liu Fang', zh: '{时间|shí·jiān}{过|guò}{得|de}{真|zhēn}{快|kuài}！{你|nǐ}{来|lái}{中国|Zhōng·guó}{都|dōu}{一|yì}{年|nián}{了|le}。', hu: 'Milyen gyorsan repül az idő! Már egy éve vagy Kínában.' },
      { who: 'Wang Ming', zh: '{这|zhè}{是|shì}{我们|wǒ·men}{送|sòng}{你|nǐ}{的|de}{新年|xīn·nián}{礼物|lǐ·wù}，{一|yì}{盒|hé}{中国|Zhōng·guó}{茶|chá}。', hu: 'Ez az újévi ajándékunk neked: egy doboz kínai tea.' },
      { who: 'Anna', zh: '{太|tài}{谢谢|xiè·xie}{你们|nǐ·men}{了|le}！{我|wǒ}{妈妈|mā·ma}{最|zuì}{喜欢|xǐ·huan}{喝|hē}{茶|chá}。', hu: 'Nagyon szépen köszönöm! Anyukám imádja a teát.' },
      { who: 'Liu Fang', zh: '{祝|zhù}{你|nǐ}{新年|xīn·nián}{快乐|kuài·lè}，{一路|yí·lù}{平安|píng\'ān}！', hu: 'Boldog új évet, és jó utat!' },
      { who: 'Anna', zh: '{也|yě}{祝|zhù}{你们|nǐ·men}{新年|xīn·nián}{快乐|kuài·lè}！{二月|èr·yuè}{我|wǒ}{就|jiù}{回|huí}{来|lai}，{到|dào}{时候|shí·hou}{见|jiàn}！', hu: 'Nektek is boldog új évet! Februárban visszajövök, akkor találkozunk!' }
    ],
    notes: [
      'A {回国|huí guó} „hazautazik (a saját országába)"; a {盒|hé} „doboz".',
      'Az {一路平安|yílù píng\'ān} „jó utat" (szó szerint „az egész út legyen békés").',
      'A {到时候|dào shíhou} „akkor (majd, ha eljön az ideje)".'
    ]
  },
  points: [
    {
      title: '({快|kuài} / {就|jiù}) {要|yào} … {了|le}', sub: 'mindjárt, hamarosan',
      pattern: '({快|kuài} / {就|jiù}) + {要|yào} + ige + {了|le}',
      body: 'Ha valami <b>hamarosan</b> bekövetkezik, az ige elé {要|yào}, a mondat végére {了|le} kerül: {要下雨了|yào xià yǔ le} „mindjárt esni fog". A {快要|kuài yào} még közelebbit jelez: {新年快要到了|xīnnián kuài yào dào le} „mindjárt itt az újév". A {就要|jiù yào} mellé konkrét időpont is állhat: {我明天就要走了|wǒ míngtiān jiù yào zǒu le} „holnap már indulok".',
      more: [
        '🔴 A {快要|kuài yào} … {了|le} mellé nem kerülhet időpont: *{明天快要走了|míngtiān kuài yào zǒu le} helytelen — időponttal {就要|jiù yào} kell.',
        'Elég a {快|kuài} … {了|le} is: {快到了|kuài dào le} „mindjárt odaérünk".'
      ],
      tables: [
        { caption: 'Közeli jövő',
          head: ['Kínaiul', 'Magyarul'],
          rows: [
            ['{要|yào}{下|xià}{雨|yǔ}{了|le}。', 'Mindjárt esni fog.'],
            ['{新年|xīn·nián}{快要|kuài yào}{到|dào}{了|le}。', 'Mindjárt itt az újév.'],
            ['{我|wǒ}{明天|míng·tiān}{就要|jiù yào}{走|zǒu}{了|le}。', 'Holnap már indulok.']
          ] }
      ],
      examples: [
        { zh: '{新年|xīn·nián}{快要|kuài yào}{到|dào}{了|le}。', hu: 'Mindjárt itt az újév.' },
        { zh: '{我|wǒ}{明天|míng·tiān}{就|jiù}{要|yào}{走|zǒu}{了|le}。', hu: 'Holnap már indulok.' },
        { zh: '{快|kuài}{到|dào}{了|le}，{你|nǐ}{准备|zhǔn·bèi}{一下|yí·xià}。', hu: 'Mindjárt ott vagyunk, készülj.' }
      ],
      mistakes: [
        { bad: '{明天|míng·tiān}{快要|kuài yào}{走|zǒu}{了|le}。', good: '{明天|míng·tiān}{就要|jiù yào}{走|zǒu}{了|le}。', why: 'Időponttal {就要|jiù yào} kell, nem {快要|kuài yào}.' }
      ]
    },
    {
      title: '{都|dōu} … {了|le}', sub: '„már!" — nyomatékkal',
      pattern: '{都|dōu} + idő / mennyiség + {了|le}',
      body: 'A {都|dōu} itt nem „mind", hanem „<b>már</b>" — meglepődést, nyomatékot fejez ki: {你来中国都一年了|nǐ lái Zhōngguó dōu yì nián le} „már egy éve vagy Kínában!", {都十二点了|dōu shí\'èr diǎn le} „már éjfél van!", {都八点了，快起床|dōu bā diǎn le, kuài qǐ chuáng} „már nyolc óra, kelj fel!"',
      more: [
        'Az {已经|yǐjīng} … {了|le} semleges „már"; a {都|dōu} … {了|le} érzelmesebb: „már ennyi!"',
        'A {时间过得真快|shíjiān guò de zhēn kuài} „milyen gyorsan repül az idő" (szó szerint „az idő nagyon gyorsan telik") — a {过|guò} itt ige.'
      ],
      examples: [
        { zh: '{你|nǐ}{来|lái}{中国|Zhōng·guó}{都|dōu}{一|yì}{年|nián}{了|le}。', hu: 'Már egy éve vagy Kínában!' },
        { zh: '{都|dōu}{十二|shí·èr}{点|diǎn}{了|le}，{快|kuài}{睡|shuì}{觉|jiào}{吧|ba}！', hu: 'Már éjfél van, aludj már!' }
      ]
    },
    {
      title: '{祝|zhù} + jókívánság', sub: 'boldog új évet, jó utat',
      pattern: '{祝|zhù} + (személy +) jókívánság',
      body: 'A {祝|zhù} „kíván" után a személy, aztán a jókívánság áll: {祝你新年快乐|zhù nǐ xīnnián kuàilè} „boldog új évet (kívánok)", {祝你生日快乐|zhù nǐ shēngrì kuàilè} „boldog születésnapot", {祝你一路平安|zhù nǐ yílù píng\'ān} „jó utat". A {快乐|kuàilè} „boldog, vidám" az ünnepi jókívánságok szokásos szava. Válasz: {也祝你|yě zhù nǐ} … „neked is …".',
      tables: [
        { caption: 'Jókívánságok',
          head: ['Kínaiul', 'Magyarul'],
          rows: [
            ['{新年|xīn·nián}{快乐|kuài·lè}', 'boldog új évet'],
            ['{生日|shēng·rì}{快乐|kuài·lè}', 'boldog születésnapot'],
            ['{一路|yí·lù}{平安|píng\'ān}', 'jó utat'],
            ['{身体|shēn·tǐ}{健康|jiàn·kāng}', 'jó egészséget'],
            ['{工作|gōng·zuò}{顺利|shùn·lì}', 'sikeres munkát']
          ] }
      ],
      examples: [
        { zh: '{祝|zhù}{你|nǐ}{新年|xīn·nián}{快乐|kuài·lè}！', hu: 'Boldog új évet!' },
        { zh: '{也|yě}{祝|zhù}{你们|nǐ·men}{新年|xīn·nián}{快乐|kuài·lè}！', hu: 'Nektek is boldog új évet!' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{祝|zhù}{新年|xīn·nián}{你|nǐ}{快乐|kuài·lè}。', good: '{我|wǒ}{祝|zhù}{你|nǐ}{新年|xīn·nián}{快乐|kuài·lè}。', why: 'A {祝|zhù} után előbb a személy jön.' }
      ]
    },
    {
      title: '{送|sòng}', sub: 'ajándékoz; elkísér',
      pattern: '{送|sòng} + személy + dolog · {送|sòng}{给|gěi} + személy',
      body: 'A {送|sòng} „ajándékoz" két tárgyas ige (HSK 2 4. lecke): {我们送你一盒茶|wǒmen sòng nǐ yì hé chá} „egy doboz teát ajándékozunk neked". Jelzőként: {这是我们送你的礼物|zhè shì wǒmen sòng nǐ de lǐwù} „ez a mi ajándékunk neked". Ha a dolog már ismert, gyakori a {送给|sònggěi} + személy: {我想送给妈妈|wǒ xiǎng sònggěi māma} „anyának szeretném adni (ezt)".',
      more: [
        'A {送|sòng} másik jelentése „elkísér": {我送你去机场|wǒ sòng nǐ qù jīchǎng} „kikísérlek a reptérre".'
      ],
      examples: [
        { zh: '{这|zhè}{是|shì}{我们|wǒ·men}{送|sòng}{你|nǐ}{的|de}{新年|xīn·nián}{礼物|lǐ·wù}。', hu: 'Ez az újévi ajándékunk neked.' },
        { zh: '{明天|míng·tiān}{我|wǒ}{送|sòng}{你|nǐ}{去|qù}{机场|jī·chǎng}。', hu: 'Holnap kikísérlek a reptérre.' }
      ]
    },
    {
      title: 'Ünnepek: …{节|jié}', sub: 'tavaszünnep, holdünnep, nemzeti ünnep',
      pattern: 'név + {节|jié} · ünnep + {快|kuài}({要|yào}) + {到|dào} + {了|le}',
      body: 'Az ünnepnevek gyakori utótagja a {节|jié} „ünnep": {春节|Chūnjié} „tavaszünnep (kínai újév)", {中秋节|Zhōngqiūjié} „holdünnep", {国庆节|Guóqìngjié} „nemzeti ünnep (október 1.)". A {新年|xīnnián} „újév" a január elsejét jelenti. Az ünnep közeledtét a lecke szerkezetével mondod: {春节快到了|Chūnjié kuài dào le} „közeleg a tavaszünnep". Az ünneplés igéje a {过|guò}: {过春节|guò Chūnjié} „megüli a tavaszünnepet".',
      tables: [
        { caption: 'Fő ünnepek',
          head: ['Kínaiul', 'Magyarul', 'Mikor?'],
          rows: [
            ['{新年|xīn·nián}', 'újév', 'január 1.'],
            ['{春节|Chūn·jié}', 'tavaszünnep', 'január–február (holdnaptár)'],
            ['{中秋节|Zhōng·qiū·jié}', 'holdünnep', 'szeptember–október'],
            ['{国庆节|Guó·qìng·jié}', 'nemzeti ünnep', 'október 1.']
          ] }
      ],
      examples: [
        { zh: '{春节|Chūn·jié}{快|kuài}{到|dào}{了|le}，{我|wǒ}{要|yào}{回|huí}{家|jiā}。', hu: 'Közeleg a tavaszünnep, hazamegyek.' },
        { zh: '{你|nǐ}{在|zài}{中国|Zhōng·guó}{过|guò}{过|guo}{春节|Chūn·jié}{吗|ma}？', hu: 'Ünnepelted már a tavaszünnepet Kínában?' }
      ]
    }
  ],
  phrases: [
    { zh: '{祝|zhù}{你|nǐ}{新年|xīn·nián}{快乐|kuài·lè}！', hu: 'Boldog új évet!' },
    { zh: '{一路|yí·lù}{平安|píng\'ān}！', hu: 'Jó utat!' },
    { zh: '{时间|shí·jiān}{过|guò}{得|de}{真|zhēn}{快|kuài}！', hu: 'Milyen gyorsan repül az idő!' },
    { zh: '{到|dào}{时候|shí·hou}{见|jiàn}！', hu: 'Akkor találkozunk!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{快要|kuài yào}', pinyin: 'kuài yào', hu: 'mindjárt, hamarosan' },
        { zh: '{祝|zhù}', pinyin: 'zhù', hu: 'kívánni' },
        { zh: '{快乐|kuài·lè}', pinyin: 'kuàilè', hu: 'boldog, vidám' },
        { zh: '{送|sòng}', pinyin: 'sòng', hu: 'ajándékoz; elkísér' },
        { zh: '{礼物|lǐ·wù}', pinyin: 'lǐwù', hu: 'ajándék' },
        { zh: '{新年|xīn·nián}', pinyin: 'xīnnián', hu: 'újév' },
        { zh: '{春节|Chūn·jié}', pinyin: 'Chūnjié', hu: 'tavaszünnep' },
        { zh: '{节|jié}', pinyin: 'jié', hu: 'ünnep' },
        { zh: '{回国|huí guó}', pinyin: 'huí guó', hu: 'hazautazik' },
        { zh: '{盒|hé}', pinyin: 'hé', hu: 'doboz' },
        { zh: '{平安|píng\'ān}', pinyin: 'píng\'ān', hu: 'békés, biztonságos' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{健康|jiàn·kāng}', pinyin: 'jiànkāng', hu: 'egészség, egészséges' },
        { zh: '{顺利|shùn·lì}', pinyin: 'shùnlì', hu: 'zökkenőmentes, sikeres' },
        { zh: '{到时候|dào shí·hou}', pinyin: 'dào shíhou', hu: 'akkor (majd)' },
        { zh: '{中秋节|Zhōng·qiū·jié}', pinyin: 'Zhōngqiūjié', hu: 'holdünnep' }
      ] }
  ],
  culture: [
    { title: 'A tavaszünnep', text: 'A {春节|Chūnjié} Kína legnagyobb ünnepe: a holdnaptár szerinti újév, január vége és február közepe között. A családok összegyűlnek, a holdújév előestéjén közös vacsorát esznek ({年夜饭|niányèfàn}), a gyerekek piros borítékban pénzt kapnak, éjfélkor tűzijáték szól. Az ünnep előtti hetekben százmilliók utaznak haza — ez a világ legnagyobb éves népvándorlása.' },
    { title: 'Ajándékozás illemtana', text: 'Órát ({钟|zhōng}) nem illik ajándékozni: a {送钟|sòng zhōng} „órát ad" úgy hangzik, mint a {送终|sòngzhōng} „utolsó útjára kísér". Párnak nem adnak körtét ({梨|lí}), mert a {离|lí} „elválik" szóra emlékeztet. Az ajándékot a kínaiak gyakran nem bontják ki az ajándékozó előtt, és udvariasságból először el is hárítják.' }
  ],
  reading: {
    title: '{再见|zài·jiàn}，{北京|Běi·jīng}！', titleHu: 'Viszlát, Peking!',
    text: [
      { zh: '{明天|míng·tiān}{我|wǒ}{就|jiù}{要|yào}{回|huí}{国|guó}{了|le}。{我|wǒ}{来|lái}{北京|Běi·jīng}{都|dōu}{一|yì}{年|nián}{了|le}！', hu: 'Holnap már hazautazom. Már egy éve vagyok Pekingben!' },
      { zh: '{这|zhè}{一|yì}{年|nián}，{我|wǒ}{认识|rèn·shi}{了|le}{很|hěn}{多|duō}{朋友|péng·you}，{汉语|Hàn·yǔ}{也|yě}{说|shuō}{得|de}{比|bǐ}{以前|yǐ·qián}{好|hǎo}{多|duō}{了|le}。', hu: 'Ebben az évben sok barátot szereztem, és sokkal jobban beszélek kínaiul, mint korábban.' },
      { zh: '{王明|Wáng Míng}{和|hé}{刘芳|Liú Fāng}{送|sòng}{了|le}{我|wǒ}{一|yì}{盒|hé}{中国|Zhōng·guó}{茶|chá}，{我|wǒ}{想|xiǎng}{送|sòng}{给|gěi}{妈妈|mā·ma}。', hu: 'Wang Ming és Liu Fang egy doboz kínai teát adott nekem, anyukámnak szeretném adni.', par: true },
      { zh: '{春节|Chūn·jié}{快|kuài}{到|dào}{了|le}，{二月|èr·yuè}{我|wǒ}{就|jiù}{回|huí}{来|lai}，{和|hé}{朋友|péng·you}{们|men}{一起|yì·qǐ}{过|guò}{春节|Chūn·jié}。', hu: 'Közeleg a tavaszünnep: februárban visszajövök, és a barátaimmal együtt ünnepelem.' },
      { zh: '{祝|zhù}{我|wǒ}{的|de}{中国|Zhōng·guó}{朋友|péng·you}{们|men}{新年|xīn·nián}{快乐|kuài·lè}！', hu: 'Boldog új évet kívánok a kínai barátaimnak!', par: true }
    ],
    words: [ { zh: '{以前|yǐ·qián}', hu: 'korábban, régen' }, { zh: '{朋友们|péng·you·men}', hu: 'barátok' } ],
    questions: [
      { q: 'Mióta van Anna Pekingben?', a: 'már egy éve', wrong: ['két éve', 'egy hónapja', 'fél éve'], why: '{我来北京都一年了|wǒ lái Běijīng dōu yì nián le}.' },
      { q: 'Mit kapott ajándékba?', a: 'egy doboz kínai teát', wrong: ['egy kínai könyvet', 'egy piros kabátot', 'egy fényképalbumot'], why: '{送了我一盒中国茶|sòngle wǒ yì hé Zhōngguó chá}.' },
      { q: 'Kinek akarja adni az ajándékot?', a: 'az anyukájának', wrong: ['Zhang tanárnőnek', 'Davidnek', 'a húgának'], why: '{我想送给妈妈|wǒ xiǎng sònggěi māma}.' },
      { q: 'Mikor jön vissza?', a: 'februárban, a tavaszünnepre', wrong: ['jövő nyáron, a szünetben', 'csak jövő ősszel', 'jövő decemberben'], why: '{二月我就回来，和朋友们一起过春节|èryuè wǒ jiù huílai, hé péngyoumen yìqǐ guò Chūnjié}.' }
    ]
  },
  quiz: [
    { q: '„Mindjárt esni fog."', a: '{要|yào}{下|xià}{雨|yǔ}{了|le}。', wrong: ['{下|xià}{雨|yǔ}{要|yào}{了|le}。', '{要|yào}{了|le}{下|xià}{雨|yǔ}。', '{下|xià}{要|yào}{雨|yǔ}{了|le}。'], why: '{要|yào} + ige + {了|le}: közeli jövő.', point: 1 },
    { q: '„Mindjárt itt az újév."', a: '{新年|xīn·nián}{快要|kuài yào}{到|dào}{了|le}。', wrong: ['{新年|xīn·nián}{到|dào}{快要|kuài yào}{了|le}。', '{快要|kuài yào}{新年|xīn·nián}{了|le}{到|dào}。', '{新年|xīn·nián}{快要|kuài yào}{到|dào}{吗|ma}。'], why: '{快要|kuài yào} + ige + {了|le}.', point: 1 },
    { q: '„Holnap már indulok." — melyik helyes?', a: '{我|wǒ}{明天|míng·tiān}{就|jiù}{要|yào}{走|zǒu}{了|le}。', wrong: ['{我|wǒ}{明天|míng·tiān}{快要|kuài yào}{走|zǒu}{了|le}。', '{我|wǒ}{就|jiù}{要|yào}{明天|míng·tiān}{走|zǒu}{了|le}。', '{我|wǒ}{明天|míng·tiān}{要|yào}{就|jiù}{走|zǒu}{了|le}。'], why: 'Időponttal {就要|jiù yào} … {了|le}.', point: 1 },
    { q: 'Miért hibás: {明天快要走了|míngtiān kuài yào zǒu le}?', a: 'a {快要|kuài yào} mellé nem állhat időpont', wrong: ['a {了|le} helyett {过|guo} kell', 'a {明天|míngtiān} a mondat végére kerül', 'nem hibás, így helyes'], why: 'Időponttal: {明天就要走了|míngtiān jiù yào zǒu le}.', point: 1 },
    { q: 'Mit jelent: {都十二点了|dōu shí\'èr diǎn le}！', a: 'Már éjfél van!', wrong: ['Mind a tizenkét óra!', 'Tizenkettőkor találkozunk!', 'Még csak tizenkettő van.'], why: '{都|dōu} … {了|le} „már!"', point: 2 },
    { q: 'Mit fejez ki a {都|dōu}: {你来中国都一年了|nǐ lái Zhōngguó dōu yì nián le}?', a: '„már" (nyomatékkal, meglepődve)', wrong: ['„mind, mindenki" (az összes)', '„is, szintén" (más is)', '„még nem" (várható)'], why: 'Itt a {都|dōu} nem „mind", hanem „már".', point: 2 },
    { q: 'Mit jelent: {时间过得真快|shíjiān guò de zhēn kuài}！', a: 'Milyen gyorsan repül az idő!', wrong: ['Nincs elég időm!', 'Siess, késésben vagyunk!', 'Az óra siet!'], why: '{过|guò} „telik" + {得真快|de zhēn kuài}.', point: 2 },
    { q: '„Boldog új évet!"', a: '{祝|zhù}{你|nǐ}{新年|xīn·nián}{快乐|kuài·lè}！', wrong: ['{你|nǐ}{祝|zhù}{新年|xīn·nián}{快乐|kuài·lè}{了|le}！', '{新年|xīn·nián}{祝|zhù}{快乐|kuài·lè}{你|nǐ}！', '{祝|zhù}{新年|xīn·nián}{你|nǐ}{快乐|kuài·lè}{吗|ma}！'], why: '{祝|zhù} + személy + jókívánság.', point: 3 },
    { q: 'Mit jelent: {一路平安|yílù píng\'ān}！', a: 'Jó utat!', wrong: ['Isten hozott!', 'Jó étvágyat!', 'Jó éjszakát!'], why: 'Szó szerint „az egész út legyen békés".', point: 3 },
    { q: 'Mit válaszolsz: {祝你新年快乐|zhù nǐ xīnnián kuàilè}！', a: '{也|yě}{祝|zhù}{你|nǐ}{新年|xīn·nián}{快乐|kuài·lè}！', wrong: ['{不客气|bú kè·qi}，{新年|xīn·nián}{快乐|kuài·lè}{吗|ma}？', '{对不起|duì·bu·qǐ}，{新年|xīn·nián}！', '{新年|xīn·nián}{我|wǒ}{不|bú}{快乐|kuài·lè}。'], why: '{也祝你|yě zhù nǐ} … „neked is …".', point: 3 },
    { q: 'Mit jelent a {快乐|kuàilè}?', a: 'boldog, vidám', wrong: ['gyors, sietős', 'fáradt, álmos', 'gazdag, sikeres'], why: '{新年快乐|xīnnián kuàilè} „boldog új évet".', point: 3 },
    { q: '„Egy doboz teát ajándékozunk neked."', a: '{我们|wǒ·men}{送|sòng}{你|nǐ}{一|yì}{盒|hé}{茶|chá}。', wrong: ['{我们|wǒ·men}{送|sòng}{一|yì}{盒|hé}{茶|chá}{你|nǐ}。', '{我们|wǒ·men}{给|gěi}{你|nǐ}{送|sòng}{了|le}{吗|ma}{茶|chá}。', '{你|nǐ}{我们|wǒ·men}{送|sòng}{一|yì}{盒|hé}{茶|chá}。'], why: '{送|sòng} + személy + dolog.', point: 4 },
    { q: 'Mit jelent: {我送你去机场|wǒ sòng nǐ qù jīchǎng}。', a: 'Kikísérlek a reptérre.', wrong: ['Elküldelek a reptérre.', 'Ajándékot viszek a reptérre.', 'Elviszem a csomagodat.'], why: '{送|sòng} „elkísér".', point: 4 },
    { q: 'Mit jelent: {这是我们送你的礼物|zhè shì wǒmen sòng nǐ de lǐwù}。', a: 'Ez a mi ajándékunk neked.', wrong: ['Ez az ajándék, amit tőled kaptunk.', 'Ezt az ajándékot küldtük el.', 'Ez a te ajándékod nekünk.'], why: '{我们送你的|wǒmen sòng nǐ de} „amit mi adunk neked".', point: 4 },
    { q: 'Mit jelent a {春节|Chūnjié}?', a: 'a tavaszünnep (kínai újév)', wrong: ['a holdünnep (ősszel)', 'a nemzeti ünnep (októberben)', 'január elseje, az újév napja'], why: 'A holdnaptár szerinti újév.', point: 5 },
    { q: 'Mi az ünnepnevek gyakori utótagja?', a: '{节|jié}', wrong: ['{年|nián}', '{天|tiān}', '{月|yuè}'], why: '{春节|Chūnjié}, {中秋节|Zhōngqiūjié}, {国庆节|Guóqìngjié}.', point: 5 }
  ]
}

);
