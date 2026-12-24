/* ====================================================
   HANZIFLOW — a HSK 5 leckéi (l71–l90)
   ----------------------------------------------------
   A leckék sémája és a jelölés: js/course.js. Csak akkor töltődik be, ha a szint kell (HanziFlowCourse.need).
   🔴 A lecke `id`-je és a quiz tömb sorrendje azonosító: új kérdés csak a tömb végére.
   ==================================================== */

HANZIFLOW_COURSE.push(

/* ════════════════════════════════════════════════════
   HSK 5 · 1. LECKE — 以…为…, 在…下, 由…组成, 其中, 之所以…是因为
   ════════════════════════════════════════════════════ */
{
  id: 'l71', no: 71, badge: '1', kicker: 'HSK 5 · 1. lecke', label: 'HSK 5 · 1. lecke',
  title: 'Második év, új projekt — azért, mert…',
  lead: 'Új projekt indul a cégnél: megmondod, mi a fő szempont (以…为…), milyen feltételek mellett történt valami (在…下), miből áll egy csapat (由…组成), kiemelsz egy részt (其中), és a következményből indulva adsz okot (之所以…是因为…).',
  cando: [
    'Megnevezed a fő szempontot, a középpontot: 以 A 为 B.',
    'Elmondod, milyen körülmények, kinek a segítsége mellett történt valami: 在…下.',
    'Leírod, miből áll valami (由…组成), és kiemelsz belőle egy részt (其中).',
    'Előbb a tényt mondod, aztán az okát: 之所以…，是因为….'
  ],
  intro: [
    'Üdv a HSK 5-ben! Anna második éve dolgozik Sanghajban. Az év első értekezletén Chen igazgató bejelenti: a cég szerződést kötött egy magyar vállalattal, és a közös projektet Anna fogja vezetni.',
    'A HSK 5 nyelve egyre inkább írott, választékos: hivatalos közleményekben, hírekben, beszámolókban gyakori szerkezetekkel kezdünk, amelyek a mondatot tömörebbé és pontosabbá teszik.'
  ],
  dialogue: {
    title: 'Az év első értekezlete',
    scene: 'Január eleje, a cég tárgyalójában. Chen igazgató, Anna és Zhou Jie.',
    lines: [
      { who: 'Chen', zh: '{今年|jīn·nián}{公司|gōng·sī}{的|de}{工作|gōng·zuò}{以|yǐ}{欧洲|Ōu·zhōu}{市场|shì·chǎng}{为|wéi}{主|zhǔ}。{在|zài}{大家|dà·jiā}{的|de}{努力|nǔ lì}{下|xià}，{我们|wǒ·men}{和|hé}{一|yì}{家|jiā}{匈牙利|Xiōng·yá·lì}{公司|gōng·sī}{签|qiān}{了|le}{合同|hé·tong}。', hu: 'Idén a cég munkájának középpontjában az európai piac áll. Mindannyiotok erőfeszítésének köszönhetően szerződést kötöttünk egy magyar céggel.' },
      { who: 'Anna', zh: '{太|tài}{好|hǎo}{了|le}！{这|zhè}{个|ge}{项目|xiàng·mù}{由|yóu}{谁|shéi}{负责|fù zé}？', hu: 'Nagyszerű! Ki lesz a projekt felelőse?' },
      { who: 'Chen', zh: '{由|yóu}{你|nǐ}{负责|fù zé}。{项目|xiàng·mù}{组|zǔ}{由|yóu}{六|liù}{个|ge}{人|rén}{组成|zǔ chéng}，{其中|qí zhōng}{两|liǎng}{个|ge}{是|shì}{新|xīn}{同事|tóng·shì}。', hu: 'Te. A projektcsapat hat főből áll, közülük kettő új kolléga.' },
      { who: 'Zhou Jie', zh: '{我|wǒ}{想|xiǎng}{问|wèn}{一下|yí xià}，{为什么|wèi shén·me}{选|xuǎn}{安娜|Ān·nà}？', hu: 'Hadd kérdezzem meg: miért éppen Annát választották?' },
      { who: 'Chen', zh: '{之所以|zhī suǒ yǐ}{选|xuǎn}{她|tā}，{是|shì}{因为|yīn·wèi}{她|tā}{既|jì}{懂|dǒng}{匈牙利|Xiōng·yá·lì}{语|yǔ}，{又|yòu}{了解|liǎo·jiě}{中国|Zhōng·guó}{市场|shì·chǎng}。', hu: 'Azért őt, mert egyszerre tud magyarul és ismeri a kínai piacot.' },
      { who: 'Anna', zh: '{谢谢|xiè·xie}{您|nín}{的|de}{信任|xìn·rèn}。{在|zài}{您|nín}{的|de}{支持|zhī·chí}{下|xià}，{我|wǒ}{一定|yí dìng}{尽|jìn}{力|lì}。', hu: 'Köszönöm a bizalmát. Az ön támogatásával mindent megteszek.' },
      { who: 'Zhou Jie', zh: '{那|nà}{我们|wǒ·men}{以后|yǐ·hòu}{就|jiù}{叫|jiào}{你|nǐ}“{安娜|Ān·nà}{经理|jīng·lǐ}”{了|le}！', hu: 'Akkor mostantól „Anna igazgató asszonynak" szólítunk!' }
    ],
    notes: [
      'A {项目|xiàngmù} „projekt", a {项目组|xiàngmùzǔ} „projektcsapat"; a {签合同|qiān hétong} „szerződést köt (aláír)".',
      'A {尽力|jìnlì} „minden tőle telhetőt megtesz": {我一定尽力|wǒ yídìng jìnlì}.',
      'A {既|jì}…{又|yòu}… „is…, is…" a HSK 4 első leckéjéből ismerős.'
    ]
  },
  points: [
    {
      title: '{以|yǐ} … {为|wéi} …', sub: '… -t … -nak tekint; … a fő, a középpont',
      pattern: '{以|yǐ} + A + {为|wéi} + B',
      body: 'Írott, tömör szerkezet: „A-t B-nek tekintve", „A a B". Leggyakoribb alakjai: {以|yǐ}…{为主|wéi zhǔ} „főleg …", {以|yǐ}…{为中心|wéi zhōngxīn} „… áll a középpontban", {以|yǐ}…{为例|wéi lì} „…-t véve példának". A {为|wéi} itt második hangú, és „-nak, -vé" jelentésű, nem a „számára" {为|wèi}.',
      tables: [
        { caption: 'Gyakori alakok',
          head: ['Szerkezet', 'Jelentés', 'Példa'],
          rows: [
            ['{以|yǐ}…{为主|wéi zhǔ}', 'főleg …', '{以|yǐ}{欧洲|Ōu·zhōu}{市场|shì·chǎng}{为|wéi}{主|zhǔ}'],
            ['{以|yǐ}…{为|wéi}{中心|zhōng xīn}', '… áll a középpontban', '{以|yǐ}{学生|xué·sheng}{为|wéi}{中心|zhōng xīn}'],
            ['{以|yǐ}…{为例|wéi lì}', '…-t véve példának', '{以|yǐ}{上海|Shàng·hǎi}{为|wéi}{例|lì}']
          ] }
      ],
      examples: [
        { zh: '{今年|jīn·nián}{公司|gōng·sī}{的|de}{工作|gōng·zuò}{以|yǐ}{欧洲|Ōu·zhōu}{市场|shì·chǎng}{为|wéi}{主|zhǔ}。', hu: 'Idén a cég munkájának középpontjában az európai piac áll.' },
        { zh: '{这|zhè}{所|suǒ}{学校|xué·xiào}{的|de}{教学|jiào xué}{以|yǐ}{学生|xué·sheng}{为|wéi}{中心|zhōng xīn}。', hu: 'Ebben az iskolában a tanításban a diák áll a középpontban.' }
      ]
    },
    {
      title: '{在|zài} … {下|xià}', sub: '… mellett, … hatására, … feltételével',
      pattern: '{在|zài} + (valaki {的|de}) + főnév + {下|xià}，…',
      body: 'Azt a feltételt, körülményt vagy támogatást adja meg, amely mellett valami történt: {在大家的努力下|zài dàjiā de nǔlì xià} „mindenki erőfeszítésének köszönhetően", {在老师的帮助下|zài lǎoshī de bāngzhù xià} „a tanár segítségével", {在这种情况下|zài zhè zhǒng qíngkuàng xià} „ilyen helyzetben". Gyakran a mondat elején áll.',
      examples: [
        { zh: '{在|zài}{大家|dà·jiā}{的|de}{努力|nǔ lì}{下|xià}，{我们|wǒ·men}{签|qiān}{了|le}{合同|hé·tong}。', hu: 'Mindenki erőfeszítésének köszönhetően megkötöttük a szerződést.' },
        { zh: '{在|zài}{这|zhè}{种|zhǒng}{情况|qíng·kuàng}{下|xià}，{我们|wǒ·men}{只好|zhǐ·hǎo}{推迟|tuī·chí}{会议|huì·yì}。', hu: 'Ilyen helyzetben kénytelenek vagyunk elhalasztani az értekezletet.' }
      ],
      mistakes: [
        { bad: '{在|zài}{老师|lǎo·shī}{的|de}{帮助|bāng·zhù}，{我|wǒ}{通过|tōng·guò}{了|le}{考试|kǎo shì}。', good: '{在|zài}{老师|lǎo·shī}{的|de}{帮助|bāng·zhù}{下|xià}，{我|wǒ}{通过|tōng·guò}{了|le}{考试|kǎo shì}。', why: 'A {在|zài} … szerkezet végéről nem maradhat el a {下|xià}.' }
      ]
    },
    {
      title: '{由|yóu} … {组成|zǔchéng}', sub: '… -ból/-ből áll',
      pattern: 'A + {由|yóu} + részek + {组成|zǔ chéng}',
      body: 'Azt mondja meg, <b>miből, kikből áll</b> valami: {项目组由六个人组成|xiàngmùzǔ yóu liù ge rén zǔchéng} „a projektcsapat hat főből áll", {这个词由两个字组成|zhège cí yóu liǎng ge zì zǔchéng} „ez a szó két írásjegyből áll". A HSK 4-ben tanult {由|yóu} + valaki + ige („… intézi") rokona; itt a {由|yóu} az alkotóelemeket vezeti be.',
      examples: [
        { zh: '{项目|xiàng·mù}{组|zǔ}{由|yóu}{六|liù}{个|ge}{人|rén}{组成|zǔ chéng}。', hu: 'A projektcsapat hat főből áll.' },
        { zh: '“{电脑|diàn·nǎo}”{这|zhè}{个|ge}{词|cí}{由|yóu}“{电|diàn}”{和|hé}“{脑|nǎo}”{组成|zǔ chéng}。', hu: 'A „számítógép" szó az „áram" és az „agy" írásjegyből áll.' }
      ]
    },
    {
      title: '{其中|qízhōng}', sub: 'közülük, ezek között',
      pattern: '(csoport)，{其中|qí zhōng} + egy része …',
      body: 'Az {其中|qízhōng} egy előbb említett csoportra mutat vissza, és annak egy részéről mond valamit: {项目组由六个人组成，其中两个是新同事|xiàngmùzǔ yóu liù ge rén zǔchéng, qízhōng liǎng ge shì xīn tóngshì} „hat főből áll, közülük kettő új kolléga". Mindig a második tagmondat elején áll; önálló mondatban, előzmény nélkül nem használjuk.',
      examples: [
        { zh: '{项目|xiàng·mù}{组|zǔ}{有|yǒu}{六|liù}{个|ge}{人|rén}，{其中|qí zhōng}{两|liǎng}{个|ge}{是|shì}{新|xīn}{同事|tóng·shì}。', hu: 'A projektcsapatban hatan vannak, közülük ketten új kollégák.' },
        { zh: '{我|wǒ}{去|qù}{过|guo}{很|hěn}{多|duō}{城市|chéng·shì}，{其中|qí zhōng}{我|wǒ}{最|zuì}{喜欢|xǐ·huan}{杭州|Háng·zhōu}。', hu: 'Sok városban jártam, ezek közül Hangcsou tetszik a legjobban.' }
      ]
    },
    {
      title: '{之所以|zhīsuǒyǐ} … {是因为|shì yīnwèi} …', sub: 'azért …, mert …',
      pattern: '(A) + {之所以|zhī suǒ yǐ} + következmény，{是|shì}{因为|yīn·wèi} + ok',
      body: 'A szokásos sorrend megfordítása: előbb a <b>tény</b> (amit már tudunk), aztán az <b>oka</b>, nyomatékkal. {之所以选她，是因为她既懂匈牙利语，又了解中国市场|zhīsuǒyǐ xuǎn tā, shì yīnwèi tā jì dǒng Xiōngyálìyǔ, yòu liǎojiě Zhōngguó shìchǎng} „azért őt választottuk, mert…". A {因为|yīnwèi} … {所以|suǒyǐ} … az okkal kezd, ez a következménnyel.',
      examples: [
        { zh: '{之所以|zhī suǒ yǐ}{选|xuǎn}{她|tā}，{是|shì}{因为|yīn·wèi}{她|tā}{了解|liǎo·jiě}{中国|Zhōng·guó}{市场|shì·chǎng}。', hu: 'Azért őt választottuk, mert ismeri a kínai piacot.' },
        { zh: '{我|wǒ}{之所以|zhī suǒ yǐ}{学|xué}{汉语|Hàn·yǔ}，{是|shì}{因为|yīn·wèi}{对|duì}{中国|Zhōng·guó}{文化|wén·huà}{感|gǎn}{兴趣|xìng·qù}。', hu: 'Azért tanulok kínaiul, mert érdekel a kínai kultúra.' }
      ],
      mistakes: [
        { bad: '{之所以|zhī suǒ yǐ}{迟到|chí dào}，{所以|suǒ·yǐ}{路|lù}{上|shang}{堵|dǔ}{车|chē}。', good: '{之所以|zhī suǒ yǐ}{迟到|chí dào}，{是|shì}{因为|yīn·wèi}{路|lù}{上|shang}{堵|dǔ}{车|chē}。', why: 'Az {之所以|zhīsuǒyǐ} párja a {是因为|shì yīnwèi}, nem a {所以|suǒyǐ}.' }
      ]
    }
  ],
  phrases: [
    { zh: '{我|wǒ}{一定|yí dìng}{尽|jìn}{力|lì}。', hu: 'Mindent megteszek.' },
    { zh: '{合作|hé zuò}{愉快|yú kuài}！', hu: 'Jó együttműködést!' },
    { zh: '{有|yǒu}{什么|shén·me}{问题|wèn·tí}{随时|suí shí}{找|zhǎo}{我|wǒ}。', hu: 'Ha bármi kérdés van, bármikor szólj.' },
    { zh: '{万事|wàn shì}{开头|kāi tóu}{难|nán}。', hu: 'Minden kezdet nehéz.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{以|yǐ}', pinyin: 'yǐ', hu: '(yǐ … wéi …) …-t …-nak tekintve' },
        { zh: '{为|wéi}', pinyin: 'wéi', hu: '…-nak, …-vé (lesz, tekint)' },
        { zh: '{组成|zǔ chéng}', pinyin: 'zǔchéng', hu: 'alkot, -ból/-ből áll' },
        { zh: '{其中|qí zhōng}', pinyin: 'qízhōng', hu: 'közülük, ezek között' },
        { zh: '{之所以|zhī suǒ yǐ}', pinyin: 'zhīsuǒyǐ', hu: 'azért (…, mert)' },
        { zh: '{项目|xiàng·mù}', pinyin: 'xiàngmù', hu: 'projekt' },
        { zh: '{签|qiān}', pinyin: 'qiān', hu: 'aláír' },
        { zh: '{支持|zhī·chí}', pinyin: 'zhīchí', hu: 'támogat; támogatás' },
        { zh: '{中心|zhōng xīn}', pinyin: 'zhōngxīn', hu: 'központ, középpont' },
        { zh: '{主要|zhǔ·yào}', pinyin: 'zhǔyào', hu: 'fő, legfontosabb' },
        { zh: '{产品|chǎn pǐn}', pinyin: 'chǎnpǐn', hu: 'termék' },
        { zh: '{尽力|jìn lì}', pinyin: 'jìnlì', hu: 'minden tőle telhetőt megtesz' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{情况|qíng·kuàng}', pinyin: 'qíngkuàng', hu: 'helyzet' },
        { zh: '{签约|qiān yuē}', pinyin: 'qiānyuē', hu: 'szerződést köt' },
        { zh: '{葡萄酒|pú·tao jiǔ}', pinyin: 'pútaojiǔ', hu: 'bor' },
        { zh: '{负责人|fù zé rén}', pinyin: 'fùzérén', hu: 'felelős (személy)' }
      ] }
  ],
  culture: [
    { title: 'Kapcsolatok és bizalom', text: 'A kínai üzleti életben a személyes kapcsolatok ({关系|guānxi}) és a kölcsönös bizalom sokszor fontosabbak, mint maga a szerződés. Az együttműködés gyakran közös vacsorákkal, látogatásokkal kezdődik, és évek alatt erősödik meg.' },
    { title: 'Magyarország és Kína', text: 'Budapest és több kínai nagyváros között közvetlen repülőjárat közlekedik, és a két ország cégei között egyre több az együttműködés. Kínában a magyar bor, a paprika és a gyógyfürdők is ismertek — a {匈牙利|Xiōngyálì} név jól cseng.' }
  ],
  reading: {
    title: '{新|xīn}{项目|xiàng·mù}', titleHu: 'Az új projekt',
    text: [
      { zh: '{今年|jīn·nián}{安娜|Ān·nà}{的|de}{公司|gōng·sī}{以|yǐ}{发展|fā·zhǎn}{欧洲|Ōu·zhōu}{市场|shì·chǎng}{为|wéi}{主要|zhǔ·yào}{目标|mù biāo}。', hu: 'Idén Anna cégének fő célja az európai piac fejlesztése.' },
      { zh: '{在|zài}{陈|Chén}{经理|jīng·lǐ}{的|de}{支持|zhī·chí}{下|xià}，{安娜|Ān·nà}{成|chéng}{了|le}{新|xīn}{项目|xiàng·mù}{的|de}{负责人|fù zé rén}。', hu: 'Chen igazgató támogatásával Anna lett az új projekt felelőse.' },
      { zh: '{项目|xiàng·mù}{组|zǔ}{由|yóu}{六|liù}{个|ge}{人|rén}{组成|zǔ chéng}，{其中|qí zhōng}{有|yǒu}{一|yí}{个|ge}{是|shì}{会|huì}{说|shuō}{法语|Fǎ yǔ}{的|de}{小|Xiǎo}{李|Lǐ}。', hu: 'A projektcsapat hat főből áll, köztük van Xiao Li, aki franciául is beszél.', par: true },
      { zh: '{他们|tā·men}{的|de}{第一|dì yī}{个|ge}{产品|chǎn pǐn}{是|shì}{匈牙利|Xiōng·yá·lì}{的|de}{葡萄酒|pú·tao jiǔ}。', hu: 'Első termékük a magyar bor.' },
      { zh: '{安娜|Ān·nà}{说|shuō}：“{我|wǒ}{之所以|zhī suǒ yǐ}{这么|zhè·me}{高兴|gāo·xìng}，{是|shì}{因为|yīn·wèi}{能|néng}{把|bǎ}{家乡|jiā xiāng}{的|de}{好|hǎo}{东西|dōng·xi}{介绍|jiè·shào}{给|gěi}{中国|Zhōng·guó}{朋友|péng·you}。”', hu: 'Anna azt mondja: „Azért örülök ennyire, mert bemutathatom a kínai barátaimnak a szülőföldem jó dolgait."', par: true }
    ],
    words: [ { zh: '{目标|mù biāo}', hu: 'cél' } ],
    questions: [
      { q: 'Mi a cég fő célja idén?', a: 'az európai piac fejlesztése', wrong: ['új iroda nyitása Pekingben', 'új kollégák felvétele', 'a kínai piac elhagyása'], why: '{以发展欧洲市场为主要目标|yǐ fāzhǎn Ōuzhōu shìchǎng wéi zhǔyào mùbiāo}.' },
      { q: 'Ki lett a projekt felelőse?', a: 'Anna', wrong: ['Chen igazgató', 'Zhou Jie', 'Xiao Li'], why: '{安娜成了新项目的负责人|Ānnà chéng le xīn xiàngmù de fùzérén}.' },
      { q: 'Hány főből áll a csapat?', a: 'hatból', wrong: ['négyből', 'tízből', 'kettőből'], why: '{由六个人组成|yóu liù ge rén zǔchéng}.' },
      { q: 'Miért örül Anna ennyire?', a: 'bemutathatja a szülőföldje jó dolgait', wrong: ['magasabb lett a fizetése', 'hazamehet Magyarországra', 'kevesebbet kell dolgoznia'], why: '{之所以这么高兴，是因为能把家乡的好东西介绍给中国朋友|zhīsuǒyǐ zhème gāoxìng, shì yīnwèi néng bǎ jiāxiāng de hǎo dōngxi jièshào gěi Zhōngguó péngyou}.' }
    ]
  },
  quiz: [
    { q: '„Idén a munkánk középpontjában az európai piac áll."', a: '{今年|jīn·nián}{我们|wǒ·men}{的|de}{工作|gōng·zuò}{以|yǐ}{欧洲|Ōu·zhōu}{市场|shì·chǎng}{为|wéi}{主|zhǔ}。', wrong: ['{今年|jīn·nián}{我们|wǒ·men}{的|de}{工作|gōng·zuò}{为|wéi}{欧洲|Ōu·zhōu}{市场|shì·chǎng}{以|yǐ}{主|zhǔ}。', '{今年|jīn·nián}{以|yǐ}{我们|wǒ·men}{的|de}{工作|gōng·zuò}{主|zhǔ}{为|wéi}{欧洲|Ōu·zhōu}{市场|shì·chǎng}。', '{今年|jīn·nián}{我们|wǒ·men}{的|de}{工作|gōng·zuò}{主|zhǔ}{以|yǐ}{为|wéi}{欧洲|Ōu·zhōu}{市场|shì·chǎng}。'], why: '{以|yǐ} A {为主|wéi zhǔ}.', point: 1 },
    { q: 'Mit jelent: {以上海为例|yǐ Shànghǎi wéi lì}?', a: 'Sanghajt véve példának', wrong: ['Sanghaj helyett', 'Sanghajban dolgozva', 'Sanghaj miatt'], why: '{以|yǐ}…{为例|wéi lì} „…-t véve példának".', point: 1 },
    { q: '„A tanár segítségével átmentem a vizsgán."', a: '{在|zài}{老师|lǎo·shī}{的|de}{帮助|bāng·zhù}{下|xià}，{我|wǒ}{通过|tōng·guò}{了|le}{考试|kǎo shì}。', wrong: ['{在|zài}{老师|lǎo·shī}{的|de}{帮助|bāng·zhù}，{我|wǒ}{通过|tōng·guò}{了|le}{考试|kǎo shì}{下|xià}。', '{下|xià}{老师|lǎo·shī}{的|de}{帮助|bāng·zhù}{在|zài}，{我|wǒ}{通过|tōng·guò}{了|le}{考试|kǎo shì}。', '{在|zài}{下|xià}{老师|lǎo·shī}{的|de}{帮助|bāng·zhù}，{我|wǒ}{通过|tōng·guò}{了|le}{考试|kǎo shì}。'], why: '{在|zài} + … + {下|xià}.', point: 2 },
    { q: 'Mit jelent: {在这种情况下|zài zhè zhǒng qíngkuàng xià}?', a: 'ilyen helyzetben', wrong: ['ez alatt a ház alatt', 'ezen a napon', 'ebben az évben'], why: '{在|zài}…{下|xià} „… körülmények között".', point: 2 },
    { q: '„A csapat hat főből áll."', a: '{这|zhè}{个|ge}{组|zǔ}{由|yóu}{六|liù}{个|ge}{人|rén}{组成|zǔ chéng}。', wrong: ['{这|zhè}{个|ge}{组|zǔ}{组成|zǔ chéng}{由|yóu}{六|liù}{个|ge}{人|rén}。', '{由|yóu}{这|zhè}{个|ge}{组|zǔ}{六|liù}{个|ge}{人|rén}{组成|zǔ chéng}。', '{这|zhè}{个|ge}{组|zǔ}{六|liù}{个|ge}{人|rén}{由|yóu}{组成|zǔ chéng}。'], why: 'A + {由|yóu} + részek + {组成|zǔchéng}.', point: 3 },
    { q: 'Mit jelent: {这个词由两个字组成|zhège cí yóu liǎng ge zì zǔchéng}。', a: 'Ez a szó két írásjegyből áll.', wrong: ['Ezt a szót két ember alkotta.', 'Ez a szó két jelentésű.', 'Ezt a szót kétszer írtam le.'], why: '{由|yóu}…{组成|zǔchéng} „…-ból áll".', point: 3 },
    { q: '„Hatan vagyunk, közülünk kettő új."', a: '{我们|wǒ·men}{有|yǒu}{六|liù}{个|ge}{人|rén}，{其中|qí zhōng}{两|liǎng}{个|ge}{是|shì}{新|xīn}{来|lái}{的|de}。', wrong: ['{其中|qí zhōng}{我们|wǒ·men}{有|yǒu}{六|liù}{个|ge}{人|rén}，{两|liǎng}{个|ge}{是|shì}{新|xīn}{来|lái}{的|de}。', '{我们|wǒ·men}{有|yǒu}{六|liù}{个|ge}{人|rén}，{两|liǎng}{个|ge}{其中|qí zhōng}{是|shì}{新|xīn}{来|lái}{的|de}。', '{我们|wǒ·men}{其中|qí zhōng}{有|yǒu}{六|liù}{个|ge}{人|rén}，{两|liǎng}{个|ge}{新|xīn}{来|lái}{是|shì}{的|de}。'], why: 'Csoport, {其中|qízhōng} + rész.', point: 4 },
    { q: 'Mire utal az {其中|qízhōng}?', a: 'egy előbb említett csoportra', wrong: ['a beszélőre', 'egy későbbi eseményre', 'egy helyre a szobában'], why: '„Közülük, ezek között".', point: 4 },
    { q: '„Azért késtem el, mert dugó volt."', a: '{我|wǒ}{之所以|zhī suǒ yǐ}{迟到|chí dào}，{是|shì}{因为|yīn·wèi}{路|lù}{上|shang}{堵|dǔ}{车|chē}。', wrong: ['{我|wǒ}{之所以|zhī suǒ yǐ}{迟到|chí dào}，{所以|suǒ·yǐ}{路|lù}{上|shang}{堵|dǔ}{车|chē}。', '{因为|yīn·wèi}{我|wǒ}{之所以|zhī suǒ yǐ}{迟到|chí dào}，{是|shì}{路|lù}{上|shang}{堵|dǔ}{车|chē}。', '{我|wǒ}{是|shì}{因为|yīn·wèi}{迟到|chí dào}，{之所以|zhī suǒ yǐ}{路|lù}{上|shang}{堵|dǔ}{车|chē}。'], why: '{之所以|zhīsuǒyǐ} + következmény, {是因为|shì yīnwèi} + ok.', point: 5 },
    { q: 'Mi az {之所以|zhīsuǒyǐ} … {是因为|shì yīnwèi} … sorrendje?', a: 'előbb a következmény, aztán az ok', wrong: ['előbb az ok, aztán a következmény', 'csak az okot mondja', 'két okot sorol fel'], why: 'A {因为|yīnwèi}…{所以|suǒyǐ} fordítottja.', point: 5 },
    { q: 'Mit jelent: {之所以选她，是因为她了解中国市场|zhīsuǒyǐ xuǎn tā, shì yīnwèi tā liǎojiě Zhōngguó shìchǎng}。', a: 'Azért őt választották, mert ismeri a kínai piacot.', wrong: ['Mivel őt választották, ismeri a kínai piacot.', 'Őt választották, de nem ismeri a kínai piacot.', 'Ha őt választják, megismeri a kínai piacot.'], why: '„Azért …, mert …".', point: 5 },
    { q: 'Mit jelent a {项目|xiàngmù}?', a: 'projekt', wrong: ['szerződés', 'termék', 'értekezlet'], why: '{项目组|xiàngmùzǔ} „projektcsapat".' },
    { q: 'Mit jelent a {支持|zhīchí}?', a: 'támogatás', wrong: ['bizalom', 'felelősség', 'siker'], why: '{在您的支持下|zài nín de zhīchí xià} „az ön támogatásával".' },
    { q: 'Mit jelent: {我一定尽力|wǒ yídìng jìnlì}。', a: 'Mindent megteszek.', wrong: ['Biztosan nem megy.', 'Majd meglátjuk.', 'Ezt már megcsináltam.'], why: '{尽力|jìnlì} „minden tőle telhetőt megtesz".' },
    { q: 'Mit jelent a {产品|chǎnpǐn}?', a: 'termék', wrong: ['piac', 'gyár', 'ár'], why: '{第一个产品|dì yī ge chǎnpǐn} „az első termék".' },
    { q: 'Mit jelent: {万事开头难|wàn shì kāitóu nán}。', a: 'Minden kezdet nehéz.', wrong: ['Minden jó, ha a vége jó.', 'Ki korán kel, aranyat lel.', 'Lassan járj, tovább érsz.'], why: 'Szó szerint „tízezer dolog eleje nehéz".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 5 · 2. LECKE — 与其…不如, 宁可…也不, 何况, 毕竟, 未必 · 不见得
   ════════════════════════════════════════════════════ */
{
  id: 'l72', no: 72, badge: '2', kicker: 'HSK 5 · 2. lecke', label: 'HSK 5 · 2. lecke',
  title: 'Maradjak vagy menjek? — inkább…, mint…',
  lead: 'Nehéz döntés előtt állsz: két lehetőséget mérlegelsz (与其…不如…), elmondod, mit vállalsz inkább (宁可…也不…), újabb nyomós érvet teszel hozzá (何况), arra hivatkozol, ami végül is döntő (毕竟), és óvatosan cáfolsz (未必 · 不见得).',
  cando: [
    'Két lehetőség közül a jobbat választod: 与其 A，不如 B.',
    'Elmondod, mit vállalsz inkább, hogy elkerülj valamit: 宁可 A，也不 B.',
    'Nyomós érvet teszel hozzá: …，何况…；hivatkozol a döntő tényre: 毕竟….',
    'Óvatosan cáfolsz: 未必 · 不见得 („nem feltétlenül").'
  ],
  intro: [
    'Wang Ming felhívja Annát: a pekingi cége szívesen alkalmazná, sokkal magasabb fizetésért. Anna este Lin Jinggel beszéli meg, mit tegyen.',
    'Ebben a leckében a mérlegelés és az érvelés nyelvét tanulod: hogyan hasonlítasz össze két lehetőséget, hogyan teszel hozzá érvet, és hogyan cáfolsz udvariasan.'
  ],
  dialogue: {
    title: 'Egy csábító ajánlat',
    scene: 'Péntek este Anna és Lin Jing lakásában.',
    lines: [
      { who: 'Anna', zh: '{王明|Wáng Míng}{的|de}{公司|gōng·sī}{想|xiǎng}{请|qǐng}{我|wǒ}{去|qù}{北京|Běi·jīng}{工作|gōng·zuò}，{工资|gōng·zī}{比|bǐ}{现在|xiàn·zài}{高|gāo}{不|bù}{少|shǎo}。', hu: 'Wang Ming cége szívesen alkalmazna Pekingben, jóval magasabb fizetéssel.' },
      { who: 'Lin Jing', zh: '{那|nà}{你|nǐ}{打算|dǎ·suàn}{去|qù}{吗|ma}？{工资|gōng·zī}{高|gāo}{未必|wèi bì}{就|jiù}{好|hǎo}，{何况|hé kuàng}{你|nǐ}{在|zài}{这儿|zhèr}{刚|gāng}{当|dāng}{上|shang}{经理|jīng·lǐ}。', hu: 'És elmész? A magas fizetés nem feltétlenül jó, ráadásul itt most lettél vezető.' },
      { who: 'Anna', zh: '{我|wǒ}{也|yě}{这么|zhè·me}{想|xiǎng}。{与其|yǔ qí}{每天|měi tiān}{加班|jiā bān}{挣|zhèng}{钱|qián}，{不如|bù rú}{在|zài}{上海|Shàng·hǎi}{做|zuò}{自己|zì·jǐ}{喜欢|xǐ·huan}{的|de}{事|shì}。', hu: 'Én is így gondolom. Ahelyett, hogy minden nap túlórázva pénzt keresnék, inkább azt csinálom Sanghajban, amit szeretek.' },
      { who: 'Lin Jing', zh: '{不过|bú·guò}{北京|Běi·jīng}{的|de}{机会|jī·huì}{也|yě}{不|bú}{见|jiàn}{得|de}{比|bǐ}{上海|Shàng·hǎi}{少|shǎo}。{你|nǐ}{再|zài}{好好|hǎo hǎo}{想|xiǎng}{想|xiang}。', hu: 'Bár Pekingben sem feltétlenül kevesebbek a lehetőségek. Gondold át még alaposan.' },
      { who: 'Anna', zh: '{毕竟|bì jìng}{我|wǒ}{在|zài}{上海|Shàng·hǎi}{有|yǒu}{这么|zhè·me}{多|duō}{朋友|péng·you}。{我|wǒ}{宁可|nìng kě}{少|shǎo}{挣|zhèng}{一点儿|yì diǎnr}，{也|yě}{不|bù}{想|xiǎng}{离开|lí kāi}{大家|dà·jiā}。', hu: 'Végül is Sanghajban rengeteg barátom van. Inkább keresek kevesebbet, de nem akarom itthagyni mindenkit.' },
      { who: 'Lin Jing', zh: '{好|hǎo}{吧|ba}，{我|wǒ}{支持|zhī·chí}{你|nǐ}。{那|nà}{你|nǐ}{怎么|zěn·me}{跟|gēn}{王明|Wáng Míng}{说|shuō}？', hu: 'Rendben, melletted állok. És hogyan mondod meg Wang Mingnek?' },
      { who: 'Anna', zh: '{实话|shí huà}{实|shí}{说|shuō}{吧|ba}。{他|tā}{是|shì}{我|wǒ}{的|de}{老|lǎo}{朋友|péng·you}，{一定|yí dìng}{能|néng}{理解|lǐ jiě}。', hu: 'Megmondom őszintén. Régi barátom, biztosan megérti.' }
    ],
    notes: [
      'A {挣钱|zhèng qián} „pénzt keres", a {当上经理|dāng shang jīnglǐ} „vezető lett" (a {上|shang} a célba érést jelöli, HSK 4 14. lecke).',
      'Az {实话实说|shíhuà shí shuō} „kerek perec megmondja az igazat".',
      'A {好好想想|hǎohǎo xiǎngxiang} „gondold át alaposan": a {好好|hǎohǎo} kettőzve „rendesen, alaposan".'
    ]
  },
  points: [
    {
      title: '{与其|yǔqí} … {不如|bùrú} …', sub: 'ahelyett, hogy …, inkább …',
      pattern: '{与其|yǔ qí} + A，({还|hái} / {倒|dào}) + {不如|bù rú} + B',
      body: 'Két lehetőséget mérlegel, és a <b>másodikat</b> tartja jobbnak: {与其每天加班挣钱，不如做自己喜欢的事|yǔqí měitiān jiābān zhèng qián, bùrú zuò zìjǐ xǐhuan de shì} „ahelyett, hogy túlórázva pénzt keresnék, inkább azt csinálom, amit szeretek". A {不如|bùrú} elé kerülhet {还|hái} vagy {倒|dào} a nyomaték kedvéért.',
      examples: [
        { zh: '{与其|yǔ qí}{在|zài}{家|jiā}{等|děng}{消息|xiāo·xi}，{不如|bù rú}{自己|zì·jǐ}{去|qù}{问|wèn}{问|wen}。', hu: 'Ahelyett, hogy otthon várnánk a hírt, inkább kérdezzük meg magunk.' },
        { zh: '{与其|yǔ qí}{坐|zuò}{出租车|chū·zū·chē}，{还|hái}{不如|bù rú}{坐|zuò}{地铁|dì·tiě}，{又|yòu}{快|kuài}{又|yòu}{便宜|pián·yi}。', hu: 'Taxi helyett inkább metróval menjünk, gyorsabb és olcsóbb is.' }
      ]
    },
    {
      title: '{宁可|nìngkě} … {也不|yě bù} …', sub: 'inkább …, mint hogy …',
      pattern: '{宁可|nìng kě} + A (amit vállalunk)，{也|yě} + {不|bù} + B (amit elkerülünk)',
      body: 'A beszélő <b>vállal egy hátrányt</b> (A), hogy elkerüljön valamit (B): {我宁可少挣一点儿，也不想离开大家|wǒ nìngkě shǎo zhèng yìdiǎnr, yě bù xiǎng líkāi dàjiā} „inkább keresek kevesebbet, de nem hagyok itt mindenkit". Állító párja: {宁可|nìngkě}…{也要|yě yào}… „inkább …, csak hogy …". Különbség: a {与其|yǔqí}…{不如|bùrú} a jobb választást mondja meg, a {宁可|nìngkě} a vállalt áldozatot.',
      tables: [
        { caption: 'Mérlegelés két szerkezettel',
          head: ['', 'Mit hangsúlyoz?', 'Példa'],
          rows: [
            ['{与其|yǔ qí} A {不如|bù rú} B', 'B a jobb választás', '{与其|yǔ qí}{等|děng}，{不如|bù rú}{走|zǒu}'],
            ['{宁可|nìng kě} A {也不|yě bù} B', 'A-t vállalom, csak B ne', '{宁可|nìng kě}{走|zǒu}{路|lù}，{也|yě}{不|bù}{等|děng}']
          ] }
      ],
      examples: [
        { zh: '{我|wǒ}{宁可|nìng kě}{少|shǎo}{挣|zhèng}{一点儿|yì diǎnr}，{也|yě}{不|bù}{想|xiǎng}{离开|lí kāi}{大家|dà·jiā}。', hu: 'Inkább keresek kevesebbet, de nem akarom itthagyni mindenkit.' },
        { zh: '{他|tā}{宁可|nìng kě}{走|zǒu}{路|lù}{回|huí}{家|jiā}，{也|yě}{不|bú}{坐|zuò}{这么|zhè·me}{挤|jǐ}{的|de}{公共汽车|gōng·gòng·qì·chē}。', hu: 'Inkább gyalog megy haza, mint hogy ilyen zsúfolt buszra szálljon.' }
      ]
    },
    {
      title: '{何况|hékuàng}', sub: 'hát még; ráadásul',
      pattern: '…，{何况|hé kuàng} + (nyomósabb) érv · {连|lián}…{都|dōu}…，{何况|hé kuàng}…{呢|ne}？',
      body: 'Két használata van. <b>1. Újabb, nyomósabb érv:</b> {工资高未必就好，何况你刚当上经理|gōngzī gāo wèibì jiù hǎo, hékuàng nǐ gāng dāng shang jīnglǐ} „ráadásul most lettél vezető". <b>2. Szónoki „hát még":</b> {这个问题连老师都不会，何况我们呢|zhège wèntí lián lǎoshī dōu bú huì, hékuàng wǒmen ne} „ezt még a tanár sem tudja, hát még mi!".',
      examples: [
        { zh: '{工资|gōng·zī}{高|gāo}{未必|wèi bì}{就|jiù}{好|hǎo}，{何况|hé kuàng}{你|nǐ}{刚|gāng}{当|dāng}{上|shang}{经理|jīng·lǐ}。', hu: 'A magas fizetés nem feltétlenül jó, ráadásul most lettél vezető.' },
        { zh: '{这|zhè}{个|ge}{字|zì}{连|lián}{中国|Zhōng·guó}{人|rén}{都|dōu}{不|bú}{认识|rèn·shi}，{何况|hé kuàng}{我们|wǒ·men}{呢|ne}？', hu: 'Ezt az írásjegyet még a kínaiak sem ismerik, hát még mi!' }
      ]
    },
    {
      title: '{毕竟|bìjìng}', sub: 'végül is, mégiscsak',
      pattern: '({毕竟|bì jìng}) + A + {毕竟|bì jìng} + döntő tény',
      body: 'A {毕竟|bìjìng} arra a <b>tényre</b> hivatkozik, amely végső soron eldönti a dolgot, minden más ellenére: {毕竟我在上海有这么多朋友|bìjìng wǒ zài Shànghǎi yǒu zhème duō péngyou} „végül is Sanghajban rengeteg barátom van", {他毕竟是新来的，别怪他|tā bìjìng shì xīn lái de, bié guài tā} „mégiscsak új, ne hibáztasd". Kijelentő mondatban áll; kérdésben a HSK 4-ben tanult {到底|dàodǐ} kell.',
      examples: [
        { zh: '{毕竟|bì jìng}{我|wǒ}{在|zài}{上海|Shàng·hǎi}{有|yǒu}{这么|zhè·me}{多|duō}{朋友|péng·you}。', hu: 'Végül is Sanghajban rengeteg barátom van.' },
        { zh: '{他|tā}{毕竟|bì jìng}{是|shì}{新|xīn}{来|lái}{的|de}，{你|nǐ}{别|bié}{怪|guài}{他|tā}。', hu: 'Mégiscsak új, ne hibáztasd.' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{毕竟|bì jìng}{去|qù}{不|bu}{去|qù}？', good: '{你|nǐ}{到底|dào·dǐ}{去|qù}{不|bu}{去|qù}？', why: 'Kérdésben {到底|dàodǐ} áll; a {毕竟|bìjìng} csak kijelentésben.' }
      ]
    },
    {
      title: '{未必|wèibì} · {不见得|bújiànde}', sub: 'nem feltétlenül',
      pattern: 'A + {未必|wèi bì} / {不见得|bú jiàn de} + állítmány',
      body: 'Óvatos, udvarias cáfolat: „nem biztos, hogy …, nem feltétlenül". {工资高未必就好|gōngzī gāo wèibì jiù hǎo} „a magas fizetés nem feltétlenül jó", {贵的东西不见得质量好|guì de dōngxi bújiànde zhìliàng hǎo} „a drága holmi nem feltétlenül jó minőségű". A {未必|wèibì} írottabb, a {不见得|bújiànde} beszéltebb; a kategorikus {不|bù}-nál sokkal enyhébb.',
      examples: [
        { zh: '{贵|guì}{的|de}{东西|dōng·xi}{不|bú}{见|jiàn}{得|de}{质量|zhì·liàng}{好|hǎo}。', hu: 'A drága holmi nem feltétlenül jó minőségű.' },
        { zh: '{他|tā}{说|shuō}{的|de}{未必|wèi bì}{是|shì}{真|zhēn}{的|de}。', hu: 'Nem biztos, hogy igaz, amit mond.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{再|zài}{好好|hǎo hǎo}{想|xiǎng}{想|xiang}。', hu: 'Gondold át még alaposan.' },
    { zh: '{我|wǒ}{支持|zhī·chí}{你|nǐ}。', hu: 'Melletted állok.' },
    { zh: '{实话|shí huà}{实|shí}{说|shuō}。', hu: 'Őszintén megmondom.' },
    { zh: '{这|zhè}{事|shì}{不|bù}{急|jí}，{慢慢|màn màn}{来|lái}。', hu: 'Ez nem sürgős, ráérünk.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{与其|yǔ qí}', pinyin: 'yǔqí', hu: 'ahelyett, hogy' },
        { zh: '{宁可|nìng kě}', pinyin: 'nìngkě', hu: 'inkább (vállalja)' },
        { zh: '{何况|hé kuàng}', pinyin: 'hékuàng', hu: 'hát még; ráadásul' },
        { zh: '{毕竟|bì jìng}', pinyin: 'bìjìng', hu: 'végül is, mégiscsak' },
        { zh: '{未必|wèi bì}', pinyin: 'wèibì', hu: 'nem feltétlenül' },
        { zh: '{不见得|bú jiàn de}', pinyin: 'bújiànde', hu: 'nem feltétlenül' },
        { zh: '{挣|zhèng}', pinyin: 'zhèng', hu: '(pénzt) keres' },
        { zh: '{选择|xuǎn zé}', pinyin: 'xuǎnzé', hu: 'választ; választás' },
        { zh: '{犹豫|yóu yù}', pinyin: 'yóuyù', hu: 'habozik' },
        { zh: '{理解|lǐ jiě}', pinyin: 'lǐjiě', hu: 'megért' },
        { zh: '{留|liú}', pinyin: 'liú', hu: 'marad; megtart' },
        { zh: '{稳定|wěn dìng}', pinyin: 'wěndìng', hu: 'stabil, biztos' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{猎头|liè tóu}', pinyin: 'liètóu', hu: 'fejvadász' },
        { zh: '{后悔|hòu huǐ}', pinyin: 'hòuhuǐ', hu: 'megbán' },
        { zh: '{首都|shǒu dū}', pinyin: 'shǒudū', hu: 'főváros' },
        { zh: '{怪|guài}', pinyin: 'guài', hu: 'hibáztat' }
      ] }
  ],
  culture: [
    { title: 'Peking, Sanghaj, Kanton', text: 'A {北上广|Běi-Shàng-Guǎng} (Peking, Sanghaj, Kanton) a legnagyobb lehetőségeket kínáló városok rövid neve. Sok fiatal ide költözik karrierért, de a magas lakbér és a hosszú munkaidő miatt egyesek később kisebb városokba térnek vissza — erről szól a „menekülés a nagyvárosokból" kifejezés.' },
    { title: 'Arcvesztés nélküli nem', text: 'Kínában egy ajánlatot ritkán utasítanak el kerek „nem"-mel. Inkább megköszönik, elmondják az okukat, és a jövőre hivatkoznak: {以后有机会再合作|yǐhòu yǒu jīhuì zài hézuò} „legközelebb, ha lesz rá alkalom, dolgozzunk együtt". Így senki sem veszíti el az arcát.' }
  ],
  reading: {
    title: '{留|liú}{还是|hái·shi}{走|zǒu}', titleHu: 'Maradni vagy menni?',
    text: [
      { zh: '{王明|Wáng Míng}{的|de}{公司|gōng·sī}{给|gěi}{安娜|Ān·nà}{一|yí}{个|ge}{很|hěn}{好|hǎo}{的|de}{工作|gōng·zuò}{机会|jī·huì}，{工资|gōng·zī}{比|bǐ}{现在|xiàn·zài}{高|gāo}{一|yí}{倍|bèi}。', hu: 'Wang Ming cége nagyon jó állást ajánlott Annának, a mostani fizetése kétszereséért.' },
      { zh: '{安娜|Ān·nà}{犹豫|yóu yù}{了|le}{好|hǎo}{几|jǐ}{天|tiān}。{她|tā}{知道|zhī·dào}，{高|gāo}{工资|gōng·zī}{未必|wèi bì}{能|néng}{带|dài}{来|lái}{快乐|kuài·lè}。', hu: 'Anna napokig habozott. Tudta, hogy a magas fizetés nem feltétlenül hoz boldogságot.' },
      { zh: '{何况|hé kuàng}{她|tā}{在|zài}{上海|Shàng·hǎi}{的|de}{生活|shēng·huó}{很|hěn}{稳定|wěn dìng}，{工作|gōng·zuò}{也|yě}{越来越|yuè lái yuè}{有|yǒu}{意思|yì·si}。', hu: 'Ráadásul az élete Sanghajban stabil, a munkája pedig egyre érdekesebb.', par: true },
      { zh: '{最后|zuì·hòu}{她|tā}{决定|jué·dìng}{留|liú}{下|xià}{来|lái}：“{与其|yǔ qí}{换|huàn}{一|yí}{个|ge}{新|xīn}{城市|chéng·shì}{重新|chóng xīn}{开始|kāi·shǐ}，{不如|bù rú}{在|zài}{这儿|zhèr}{做|zuò}{好|hǎo}{现在|xiàn·zài}{的|de}{项目|xiàng·mù}。”', hu: 'Végül úgy döntött, marad: „Ahelyett, hogy új városban kezdenék elölről, inkább jól végigviszem a mostani projektet."' },
      { zh: '{王明|Wáng Míng}{说|shuō}：“{虽然|suī·rán}{有|yǒu}{点儿|diǎnr}{可惜|kě·xī}，{但是|dàn·shì}{我|wǒ}{理解|lǐ jiě}{你|nǐ}。{毕竟|bì jìng}{朋友|péng·you}{比|bǐ}{钱|qián}{重要|zhòng·yào}。”', hu: 'Wang Ming azt mondta: „Kicsit kár, de megértelek. Végül is a barátok fontosabbak a pénznél."', par: true }
    ],
    words: [ { zh: '{倍|bèi}', hu: '-szoros (kétszeres stb.)' } ],
    questions: [
      { q: 'Mennyivel magasabb fizetést ajánlottak?', a: 'kétszer annyit', wrong: ['tíz százalékkal többet', 'ugyanannyit', 'háromszor annyit'], why: '{高一倍|gāo yí bèi} „kétszeres".' },
      { q: 'Mit tudott Anna a magas fizetésről?', a: 'nem feltétlenül hoz boldogságot', wrong: ['mindent megold', 'csak Pekingben van', 'nem lehet megkapni'], why: '{未必能带来快乐|wèibì néng dàilái kuàilè}.' },
      { q: 'Miért nem ment el Anna?', a: 'végig akarja vinni a mostani projektet', wrong: ['nem szereti Pekinget', 'Wang Ming nem hívta', 'túl alacsony volt a fizetés'], why: '{不如在这儿做好现在的项目|bùrú zài zhèr zuò hǎo xiànzài de xiàngmù}.' },
      { q: 'Hogyan fogadta Wang Ming a döntést?', a: 'megértette', wrong: ['megsértődött', 'nem válaszolt', 'újabb ajánlatot tett'], why: '{我理解你|wǒ lǐjiě nǐ}.' }
    ]
  },
  quiz: [
    { q: '„Ahelyett, hogy otthon várnánk, inkább kérdezzük meg magunk."', a: '{与其|yǔ qí}{在|zài}{家|jiā}{等|děng}，{不如|bù rú}{自己|zì·jǐ}{去|qù}{问|wèn}。', wrong: ['{不如|bù rú}{在|zài}{家|jiā}{等|děng}，{与其|yǔ qí}{自己|zì·jǐ}{去|qù}{问|wèn}。', '{与其|yǔ qí}{在|zài}{家|jiā}{等|děng}，{也|yě}{不|bú}{自己|zì·jǐ}{去|qù}{问|wèn}。', '{在|zài}{家|jiā}{等|děng}{与其|yǔ qí}，{自己|zì·jǐ}{去|qù}{问|wèn}{不如|bù rú}。'], why: '{与其|yǔqí} A, {不如|bùrú} B.', point: 1 },
    { q: 'Melyik lehetőséget tartja jobbnak a beszélő a {与其|yǔqí} A {不如|bùrú} B szerkezetben?', a: 'B-t', wrong: ['A-t', 'mindkettőt', 'egyiket sem'], why: 'A {不如|bùrú} utáni a jobb választás.', point: 1 },
    { q: '„Inkább gyalog megyek, mint hogy ilyen zsúfolt buszra szálljak."', a: '{我|wǒ}{宁可|nìng kě}{走|zǒu}{路|lù}，{也|yě}{不|bú}{坐|zuò}{这么|zhè·me}{挤|jǐ}{的|de}{车|chē}。', wrong: ['{我|wǒ}{宁可|nìng kě}{走|zǒu}{路|lù}，{不如|bù rú}{坐|zuò}{这么|zhè·me}{挤|jǐ}{的|de}{车|chē}。', '{我|wǒ}{也|yě}{不|bù}{走|zǒu}{路|lù}，{宁可|nìng kě}{坐|zuò}{这么|zhè·me}{挤|jǐ}{的|de}{车|chē}。', '{宁可|nìng kě}{我|wǒ}{坐|zuò}{这么|zhè·me}{挤|jǐ}{的|de}{车|chē}，{也|yě}{走|zǒu}{路|lù}。'], why: '{宁可|nìngkě} A, {也不|yě bù} B.', point: 2 },
    { q: 'Mit fejez ki a {宁可|nìngkě}?', a: 'egy vállalt hátrányt', wrong: ['egy feltételt', 'egy időpontot', 'egy kérdést'], why: '„Inkább …, mint hogy …".', point: 2 },
    { q: '„Ezt még a tanár sem tudja, hát még mi!"', a: '{这|zhè}{个|ge}{连|lián}{老师|lǎo·shī}{都|dōu}{不|bú}{会|huì}，{何况|hé kuàng}{我们|wǒ·men}{呢|ne}？', wrong: ['{这|zhè}{个|ge}{连|lián}{老师|lǎo·shī}{都|dōu}{不|bú}{会|huì}，{毕竟|bì jìng}{我们|wǒ·men}{呢|ne}？', '{何况|hé kuàng}{这|zhè}{个|ge}{老师|lǎo·shī}{都|dōu}{不|bú}{会|huì}，{连|lián}{我们|wǒ·men}{呢|ne}？', '{这|zhè}{个|ge}{老师|lǎo·shī}{何况|hé kuàng}{都|dōu}{不|bú}{会|huì}，{连|lián}{我们|wǒ·men}{呢|ne}？'], why: '{连|lián}…{都|dōu}…，{何况|hékuàng}…{呢|ne}.', point: 3 },
    { q: 'Mit jelent: {何况你刚当上经理|hékuàng nǐ gāng dāng shang jīnglǐ}。', a: 'ráadásul most lettél vezető', wrong: ['mivel régóta vezető vagy', 'mielőtt vezető lettél', 'bár nem vagy vezető'], why: '{何况|hékuàng} „ráadásul".', point: 3 },
    { q: '„Végül is Sanghajban sok barátom van."', a: '{毕竟|bì jìng}{我|wǒ}{在|zài}{上海|Shàng·hǎi}{有|yǒu}{很|hěn}{多|duō}{朋友|péng·you}。', wrong: ['{到底|dào·dǐ}{我|wǒ}{在|zài}{上海|Shàng·hǎi}{有|yǒu}{很|hěn}{多|duō}{朋友|péng·you}{吗|ma}。', '{我|wǒ}{在|zài}{上海|Shàng·hǎi}{毕竟|bì jìng}{很|hěn}{多|duō}{有|yǒu}{朋友|péng·you}。', '{我|wǒ}{有|yǒu}{毕竟|bì jìng}{在|zài}{上海|Shàng·hǎi}{朋友|péng·you}{很|hěn}{多|duō}。'], why: '{毕竟|bìjìng} + döntő tény.', point: 4 },
    { q: 'Melyik mondat helyes?', a: '{你|nǐ}{到底|dào·dǐ}{去|qù}{不|bu}{去|qù}？', wrong: ['{你|nǐ}{毕竟|bì jìng}{去|qù}{不|bu}{去|qù}？', '{你|nǐ}{毕竟|bì jìng}{去|qù}{吗|ma}？', '{毕竟|bì jìng}{你|nǐ}{去|qù}{哪儿|nǎr}？'], why: 'Kérdésben {到底|dàodǐ}, nem {毕竟|bìjìng}.', point: 4 },
    { q: '„A drága holmi nem feltétlenül jó minőségű."', a: '{贵|guì}{的|de}{东西|dōng·xi}{不|bú}{见|jiàn}{得|de}{质量|zhì·liàng}{好|hǎo}。', wrong: ['{贵|guì}{的|de}{东西|dōng·xi}{质量|zhì·liàng}{一定|yí dìng}{不|bù}{好|hǎo}。', '{贵|guì}{的|de}{东西|dōng·xi}{质量|zhì·liàng}{都|dōu}{很|hěn}{好|hǎo}。', '{不|bú}{见|jiàn}{得|de}{贵|guì}{的|de}{质量|zhì·liàng}{东西|dōng·xi}{好|hǎo}。'], why: 'A + {不见得|bújiànde} + állítmány.', point: 5 },
    { q: 'Mit jelent: {他说的未必是真的|tā shuō de wèibì shì zhēn de}。', a: 'Nem biztos, hogy igaz, amit mond.', wrong: ['Biztosan hazudik.', 'Mindig igazat mond.', 'Még nem mondott semmit.'], why: '{未必|wèibì} „nem feltétlenül".', point: 5 },
    { q: 'Miben más a {未必|wèibì}, mint a {不|bù}?', a: 'óvatosabb, enyhébb tagadás', wrong: ['erősebb tagadás', 'a múltat tagadja', 'csak kérdésben áll'], why: '„Nem feltétlenül" ↔ „nem".', point: 5 },
    { q: 'Mit jelent a {挣|zhèng}?', a: '(pénzt) keres', wrong: ['költ', 'kölcsönad', 'megtakarít'], why: '{挣钱|zhèng qián} „pénzt keres".' },
    { q: 'Mit jelent a {犹豫|yóuyù}?', a: 'habozik', wrong: ['dönt', 'megbán', 'elutasít'], why: '{犹豫了好几天|yóuyù le hǎo jǐ tiān} „napokig habozott".' },
    { q: 'Mit jelent a {稳定|wěndìng}?', a: 'stabil', wrong: ['unalmas', 'veszélyes', 'drága'], why: '{生活很稳定|shēnghuó hěn wěndìng} „stabil élet".' },
    { q: 'Mit jelent: {我支持你|wǒ zhīchí nǐ}。', a: 'Melletted állok.', wrong: ['Nem értek veled egyet.', 'Majd felhívlak.', 'Hiányzol.'], why: '{支持|zhīchí} „támogat".' },
    { q: 'Mit jelent a {理解|lǐjiě}?', a: 'megért', wrong: ['megbocsát', 'elfelejt', 'meglátogat'], why: '{他一定能理解|tā yídìng néng lǐjiě}.' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 5 · 3. LECKE — 似乎, 仿佛, 难免, 以免 · 免得, 尽量
   ════════════════════════════════════════════════════ */
{
  id: 'l73', no: 73, badge: '3', kicker: 'HSK 5 · 3. lecke', label: 'HSK 5 · 3. lecke',
  title: 'A kínai orvosnál — mintha tíz évvel fiatalabb lennék',
  lead: 'A hagyományos kínai orvosnál vagy: óvatosan feltételezel (似乎), szemléletesen hasonlítasz (仿佛), elmondod, mi óhatatlan (难免), mit kell tenni, hogy elkerülj valamit (以免 · 免得), és mit tegyél, amennyire csak lehet (尽量).',
  cando: [
    'Óvatos, választékos feltevést mondasz: 似乎….',
    'Szemléletes hasonlatot használsz: 仿佛…(一样).',
    'Elmondod, mi óhatatlan: 难免….',
    'Megelőzésről beszélsz (以免 · 免得), és tanácsot adsz: 尽量….'
  ],
  intro: [
    'Anna hetek óta fájlalja a derekát a sok számítógépes munkától. Zhou Jie azt javasolja, menjen el egy hagyományos kínai orvoshoz, Sun doktorhoz, akinél ő is volt már.',
    'Ebben a leckében a választékos, árnyalt fogalmazás eszközeit tanulod: a {好像|hǎoxiàng} írottabb párjait, az óhatatlan dolgok és a megelőzés nyelvét.'
  ],
  dialogue: {
    title: 'Sun doktor rendelőjében',
    scene: 'Szombat délelőtt egy hagyományos kínai orvosi rendelőben. Sun doktor és Anna.',
    lines: [
      { who: 'Anna', zh: '{大夫|dài·fu}，{我|wǒ}{最近|zuì·jìn}{腰|yāo}{一直|yì zhí}{疼|téng}，{似乎|sì hū}{是|shì}{坐|zuò}{得|de}{太|tài}{久|jiǔ}{了|le}。', hu: 'Doktor úr, mostanában folyton fáj a derekam, úgy tűnik, túl sokat ülök.' },
      { who: 'Sun doktor', zh: '{我|wǒ}{看|kàn}{看|kan}……{你|nǐ}{的|de}{肩膀|jiān bǎng}{和|hé}{腰|yāo}{都|dōu}{很|hěn}{紧|jǐn}。{长|cháng}{时间|shí·jiān}{用|yòng}{电脑|diàn·nǎo}，{难免|nán miǎn}{会|huì}{这样|zhè·yàng}。', hu: 'Lássuk csak… a vállad és a derekad is nagyon merev. Ha valaki sokáig dolgozik számítógépen, óhatatlanul ez lesz.' },
      { who: 'Anna', zh: '{要|yào}{吃|chī}{中药|zhōng yào}{吗|ma}？{听说|tīng·shuō}{中药|zhōng yào}{很|hěn}{苦|kǔ}。', hu: 'Kell gyógyfüvet szednem? Azt hallottam, nagyon keserű.' },
      { who: 'Sun doktor', zh: '{先|xiān}{给|gěi}{你|nǐ}{做|zuò}{一|yí}{次|cì}{推拿|tuī ná}{吧|ba}。{可能|kě·néng}{有|yǒu}{点儿|diǎnr}{疼|téng}，{你|nǐ}{尽量|jǐn liàng}{放松|fàng sōng}。', hu: 'Először csinálunk egy masszázst. Kicsit fájhat, próbálj meg minél jobban ellazulni.' },
      { who: 'Anna', zh: '{哇|wa}，{做|zuò}{完|wán}{以后|yǐ·hòu}{我|wǒ}{觉得|jué·de}{仿佛|fǎng fú}{年轻|nián·qīng}{了|le}{十|shí}{岁|suì}！', hu: 'Hű, a végére olyan, mintha tíz évvel fiatalabb lennék!' },
      { who: 'Sun doktor', zh: '{哈哈|hā·hā}。{以后|yǐ·hòu}{每|měi}{工作|gōng·zuò}{一|yí}{个|ge}{小时|xiǎo·shí}，{就|jiù}{站|zhàn}{起|qǐ}{来|lái}{活动|huó·dòng}{活动|huó·dong}，{以免|yǐ miǎn}{腰|yāo}{再|zài}{疼|téng}。', hu: 'Haha. Ezentúl minden munkaóra után állj fel és mozogj egy kicsit, nehogy megint fájjon a derekad.' },
      { who: 'Anna', zh: '{好|hǎo}{的|de}。{我|wǒ}{也|yě}{要|yào}{少|shǎo}{看|kàn}{手机|shǒu·jī}，{免得|miǎn·de}{眼睛|yǎn·jing}{也|yě}{累|lèi}{坏|huài}{了|le}。', hu: 'Rendben. A telefont is kevesebbet nézem, nehogy a szemem is tönkremenjen.' }
    ],
    notes: [
      'A {大夫|dàifu} az orvos hétköznapi megszólítása (a {医生|yīshēng} hivatalosabb); a {中医|zhōngyī} a hagyományos kínai orvoslás és orvosa.',
      'A {推拿|tuīná} a kínai gyógymasszázs, a {中药|zhōngyào} a hagyományos gyógyfű-keverék.',
      'Az {活动活动|huódòng huódong} „mozogj egy kicsit": a kétszótagú ige kettőzése ABAB alakú.'
    ]
  },
  points: [
    {
      title: '{似乎|sìhū}', sub: 'úgy tűnik, mintha (választékos)',
      pattern: 'A + {似乎|sì hū} + állítmány',
      body: 'A {似乎|sìhū} a {好像|hǎoxiàng} írottabb párja: óvatos feltevés, a beszélő nem biztos benne. {似乎是坐得太久了|sìhū shì zuò de tài jiǔ le} „úgy tűnik, túl sokat ülök", {他似乎不太高兴|tā sìhū bú tài gāoxìng} „mintha nem lenne túl vidám". Az alany után, az állítmány előtt áll.',
      examples: [
        { zh: '{我|wǒ}{的|de}{腰|yāo}{疼|téng}{似乎|sì hū}{是|shì}{坐|zuò}{得|de}{太|tài}{久|jiǔ}{了|le}。', hu: 'Úgy tűnik, azért fáj a derekam, mert túl sokat ülök.' },
        { zh: '{他|tā}{今天|jīn·tiān}{似乎|sì hū}{不|bú}{太|tài}{高兴|gāo·xìng}。', hu: 'Ma mintha nem lenne túl vidám.' }
      ]
    },
    {
      title: '{仿佛|fǎngfú}', sub: 'mintha, akárcsak',
      pattern: 'A + {仿佛|fǎng fú} + hasonlat (+ {一样|yí yàng} / {似的|shì de})',
      body: 'A {仿佛|fǎngfú} élénk, szemléletes <b>hasonlatot</b> vezet be, gyakran nem szó szerint igazat: {我觉得仿佛年轻了十岁|wǒ juéde fǎngfú niánqīng le shí suì} „mintha tíz évvel fiatalabb lennék". Írott, irodalmi színezetű; a végére kerülhet {一样|yíyàng} vagy {似的|shìde}.',
      tables: [
        { caption: '„Mintha" háromféleképpen',
          head: ['', 'Mit fejez ki?', 'Stílus'],
          rows: [
            ['{好像|hǎo·xiàng}', 'feltevés és hasonlat is', 'beszélt'],
            ['{似乎|sì hū}', 'óvatos feltevés', 'írott'],
            ['{仿佛|fǎng fú}', 'szemléletes hasonlat', 'írott, irodalmi']
          ] }
      ],
      examples: [
        { zh: '{做|zuò}{完|wán}{推拿|tuī ná}，{我|wǒ}{仿佛|fǎng fú}{年轻|nián·qīng}{了|le}{十|shí}{岁|suì}。', hu: 'A masszázs után olyan, mintha tíz évvel fiatalabb lennék.' },
        { zh: '{站|zhàn}{在|zài}{山|shān}{上|shang}，{仿佛|fǎng fú}{站|zhàn}{在|zài}{云|yún}{里|li}{一样|yí yàng}。', hu: 'A hegyen állva olyan, mintha a felhők közt állnál.' }
      ]
    },
    {
      title: '{难免|nánmiǎn}', sub: 'óhatatlan(ul), elkerülhetetlen',
      pattern: '(körülmény)，A + {难免|nán miǎn} + ({会|huì}) + ige · …{是|shì}{难免|nán miǎn}{的|de}',
      body: 'Azt mondja: bizonyos körülmények között valami <b>szinte elkerülhetetlen</b>: {长时间用电脑，难免会这样|cháng shíjiān yòng diànnǎo, nánmiǎn huì zhèyàng} „aki sokat ül a gép előtt, annál óhatatlanul ez lesz", {第一次做，出错是难免的|dì yī cì zuò, chū cuò shì nánmiǎn de} „elsőre óhatatlan a hiba". Gyakran vigasztalásként hangzik el.',
      examples: [
        { zh: '{长|cháng}{时间|shí·jiān}{用|yòng}{电脑|diàn·nǎo}，{难免|nán miǎn}{会|huì}{腰|yāo}{疼|téng}。', hu: 'Ha valaki sokáig ül a gép előtt, óhatatlanul fájni fog a dereka.' },
        { zh: '{第一|dì yī}{次|cì}{做|zuò}，{出|chū}{错|cuò}{是|shì}{难免|nán miǎn}{的|de}。', hu: 'Elsőre óhatatlan, hogy hibázik az ember.' }
      ]
    },
    {
      title: '{以免|yǐmiǎn} · {免得|miǎnde}', sub: 'nehogy …, hogy elkerüljük',
      pattern: 'teendő，{以免|yǐ miǎn} / {免得|miǎn·de} + elkerülendő eredmény',
      body: 'A második tagmondat elején azt mondja meg, <b>mit akarunk elkerülni</b>: {每工作一个小时就站起来活动活动，以免腰再疼|měi gōngzuò yí ge xiǎoshí jiù zhàn qǐlai huódòng huódong, yǐmiǎn yāo zài téng} „…, nehogy megint fájjon a derekad". A {以免|yǐmiǎn} írott, a {免得|miǎnde} beszélt. Utánuk mindig a nem kívánt eredmény áll.',
      examples: [
        { zh: '{多|duō}{穿|chuān}{点儿|diǎnr}{衣服|yī·fu}，{以免|yǐ miǎn}{感冒|gǎn·mào}。', hu: 'Öltözz fel melegebben, nehogy megfázz.' },
        { zh: '{你|nǐ}{先|xiān}{给|gěi}{他|tā}{打|dǎ}{个|ge}{电话|diàn·huà}，{免得|miǎn·de}{他|tā}{白|bái}{等|děng}。', hu: 'Előbb hívd fel, nehogy hiába várjon.' }
      ],
      mistakes: [
        { bad: '{多|duō}{穿|chuān}{点儿|diǎnr}{衣服|yī·fu}，{以免|yǐ miǎn}{暖和|nuǎn·huo}。', good: '{多|duō}{穿|chuān}{点儿|diǎnr}{衣服|yī·fu}，{以免|yǐ miǎn}{感冒|gǎn·mào}。', why: 'Az {以免|yǐmiǎn} után a nem kívánt eredmény áll, nem a cél.' }
      ]
    },
    {
      title: '{尽量|jǐnliàng}', sub: 'amennyire csak lehet, lehetőleg',
      pattern: 'A + {尽量|jǐn liàng} + ige / melléknév',
      body: 'A {尽量|jǐnliàng} „amennyire csak lehet, lehetőleg": {你尽量放松|nǐ jǐnliàng fàngsōng} „próbálj meg minél jobban ellazulni", {明天尽量早点儿来|míngtiān jǐnliàng zǎo diǎnr lái} „holnap lehetőleg gyere korábban", {我会尽量帮你|wǒ huì jǐnliàng bāng nǐ} „amennyire tudok, segítek". Vigyázz: a {尽|jǐn} itt harmadik hangú, nem úgy, mint az előző leckében tanult {尽力|jìnlì}-ben.',
      examples: [
        { zh: '{可能|kě·néng}{有|yǒu}{点儿|diǎnr}{疼|téng}，{你|nǐ}{尽量|jǐn liàng}{放松|fàng sōng}。', hu: 'Kicsit fájhat, próbálj meg minél jobban ellazulni.' },
        { zh: '{明天|míng·tiān}{的|de}{会|huì}{很|hěn}{重要|zhòng·yào}，{大家|dà·jiā}{尽量|jǐn liàng}{早|zǎo}{点儿|diǎnr}{来|lái}。', hu: 'A holnapi értekezlet nagyon fontos, lehetőleg mindenki jöjjön korábban.' }
      ]
    }
  ],
  phrases: [
    { zh: '{您|nín}{哪儿|nǎr}{不|bù}{舒服|shū·fu}？', hu: 'Mi a panasza?' },
    { zh: '{放松|fàng sōng}{一点儿|yì diǎnr}。', hu: 'Lazíts egy kicsit.' },
    { zh: '{身体|shēn·tǐ}{是|shì}{革命|gé mìng}{的|de}{本钱|běn·qián}。', hu: 'Az egészség a legfontosabb tőke.' },
    { zh: '{多|duō}{注意|zhù yì}{休息|xiū·xi}。', hu: 'Vigyázz, hogy eleget pihenj.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{似乎|sì hū}', pinyin: 'sìhū', hu: 'úgy tűnik, mintha' },
        { zh: '{仿佛|fǎng fú}', pinyin: 'fǎngfú', hu: 'mintha, akárcsak' },
        { zh: '{难免|nán miǎn}', pinyin: 'nánmiǎn', hu: 'óhatatlan(ul)' },
        { zh: '{以免|yǐ miǎn}', pinyin: 'yǐmiǎn', hu: 'nehogy' },
        { zh: '{免得|miǎn·de}', pinyin: 'miǎnde', hu: 'nehogy (beszélt)' },
        { zh: '{尽量|jǐn liàng}', pinyin: 'jǐnliàng', hu: 'amennyire csak lehet' },
        { zh: '{腰|yāo}', pinyin: 'yāo', hu: 'derék' },
        { zh: '{肩膀|jiān bǎng}', pinyin: 'jiānbǎng', hu: 'váll' },
        { zh: '{放松|fàng sōng}', pinyin: 'fàngsōng', hu: 'ellazul; lazít' },
        { zh: '{中医|zhōng yī}', pinyin: 'zhōngyī', hu: 'hagyományos kínai orvoslás, orvos' },
        { zh: '{活动|huó·dòng}', pinyin: 'huódòng', hu: 'mozog; tevékenység' },
        { zh: '{苦|kǔ}', pinyin: 'kǔ', hu: 'keserű' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{推拿|tuī ná}', pinyin: 'tuīná', hu: 'kínai gyógymasszázs' },
        { zh: '{针灸|zhēn jiǔ}', pinyin: 'zhēnjiǔ', hu: 'akupunktúra' },
        { zh: '{大夫|dài·fu}', pinyin: 'dàifu', hu: 'orvos (megszólítás)' },
        { zh: '{中药|zhōng yào}', pinyin: 'zhōngyào', hu: 'kínai gyógyfű-keverék' }
      ] }
  ],
  culture: [
    { title: 'Kétféle orvoslás', text: 'Kínában a nagy kórházakban a nyugati orvoslás ({西医|xīyī}) mellett hagyományos kínai osztály ({中医|zhōngyī}) is működik. A kínai orvos négy módszerrel vizsgál: néz, hallgat és szagol, kérdez, végül megtapintja a pulzust ({望闻问切|wàng wén wèn qiè}).' },
    { title: 'Az egészség megőrzése', text: 'A {养生|yǎngshēng} „az élet ápolása" a mindennapok része: sokan kerülik a hideg italokat, este forró vízben áztatják a lábukat ({泡脚|pào jiǎo}), és az évszakhoz illő ételeket esznek. A parkokban reggel tornázó idősek is ezt a szemléletet követik.' }
  ],
  reading: {
    title: '{看|kàn}{中医|zhōng yī}', titleHu: 'A kínai orvosnál',
    text: [
      { zh: '{安娜|Ān·nà}{每天|měi tiān}{用|yòng}{电脑|diàn·nǎo}{工作|gōng·zuò}{十|shí}{个|ge}{小时|xiǎo·shí}，{最近|zuì·jìn}{腰|yāo}{和|hé}{肩膀|jiān bǎng}{都|dōu}{很|hěn}{疼|téng}。', hu: 'Anna naponta tíz órát dolgozik számítógépen, és mostanában fáj a dereka és a válla.' },
      { zh: '{周杰|Zhōu Jié}{说|shuō}{中医|zhōng yī}{似乎|sì hū}{对|duì}{这|zhè}{种|zhǒng}{病|bìng}{很|hěn}{有|yǒu}{办法|bàn·fǎ}，{就|jiù}{带|dài}{她|tā}{去|qù}{看|kàn}{孙|Sūn}{大夫|dài·fu}。', hu: 'Zhou Jie szerint a kínai orvoslás mintha jól kezelné az ilyen bajt, ezért elvitte Sun doktorhoz.' },
      { zh: '{孙|Sūn}{大夫|dài·fu}{说|shuō}，{现在|xiàn·zài}{的|de}{年轻人|nián·qīng·rén}{整天|zhěng tiān}{坐|zuò}{着|zhe}，{难免|nán miǎn}{会|huì}{有|yǒu}{这样|zhè·yàng}{的|de}{问题|wèn·tí}。', hu: 'Sun doktor szerint a mai fiatalok egész nap ülnek, így óhatatlanul jelentkezik ez a gond.', par: true },
      { zh: '{做|zuò}{完|wán}{推拿|tuī ná}，{安娜|Ān·nà}{觉得|jué·de}{全身|quán shēn}{轻松|qīng sōng}，{仿佛|fǎng fú}{换|huàn}{了|le}{一|yí}{个|ge}{人|rén}。', hu: 'A masszázs után Anna egész teste könnyűnek érezte magát, mintha kicserélték volna.' },
      { zh: '{现在|xiàn·zài}{她|tā}{尽量|jǐn liàng}{每|měi}{个|ge}{小时|xiǎo·shí}{站|zhàn}{起|qǐ}{来|lái}{活动|huó·dòng}{一下|yí xià}，{以免|yǐ miǎn}{腰|yāo}{又|yòu}{疼|téng}。', hu: 'Most lehetőleg óránként feláll és mozog egy kicsit, nehogy megint fájjon a dereka.', par: true }
    ],
    words: [ { zh: '{轻松|qīng sōng}', hu: 'könnyű, laza' } ],
    questions: [
      { q: 'Miért fáj Anna dereka?', a: 'naponta tíz órát ül a gép előtt', wrong: ['leesett a bicikliről', 'sokat fut', 'nehéz dobozokat emelt'], why: '{每天用电脑工作十个小时|měitiān yòng diànnǎo gōngzuò shí ge xiǎoshí}.' },
      { q: 'Ki vitte el Annát Sun doktorhoz?', a: 'Zhou Jie', wrong: ['Lin Jing', 'Chen igazgató', 'Wang Li'], why: '{周杰|Zhōu Jié}…{就带她去看孙大夫|jiù dài tā qù kàn Sūn dàifu}.' },
      { q: 'Milyennek érezte magát Anna a masszázs után?', a: 'mintha kicserélték volna', wrong: ['még fáradtabbnak', 'betegnek', 'éhesnek'], why: '{仿佛换了一个人|fǎngfú huàn le yí ge rén}.' },
      { q: 'Mit csinál most Anna?', a: 'óránként feláll és mozog', wrong: ['minden nap jár masszázsra', 'gyógyfüvet szed', 'otthonról dolgozik'], why: '{尽量每个小时站起来活动一下|jǐnliàng měi ge xiǎoshí zhàn qǐlai huódòng yíxià}.' }
    ]
  },
  quiz: [
    { q: '„Úgy tűnik, ma nem túl vidám." (választékos)', a: '{他|tā}{今天|jīn·tiān}{似乎|sì hū}{不|bú}{太|tài}{高兴|gāo·xìng}。', wrong: ['{他|tā}{今天|jīn·tiān}{不|bú}{太|tài}{似乎|sì hū}{高兴|gāo·xìng}。', '{似乎|sì hū}{他|tā}{今天|jīn·tiān}{高兴|gāo·xìng}{不|bú}{太|tài}。', '{他|tā}{今天|jīn·tiān}{高兴|gāo·xìng}{似乎|sì hū}{不|bú}{太|tài}。'], why: 'A + {似乎|sìhū} + állítmány.', point: 1 },
    { q: 'Melyik a {似乎|sìhū} beszélt nyelvi párja?', a: '{好像|hǎoxiàng}', wrong: ['{果然|guǒrán}', '{毕竟|bìjìng}', '{尽量|jǐnliàng}'], why: 'Mindkettő „úgy tűnik".', point: 1 },
    { q: '„Olyan, mintha tíz évvel fiatalabb lennék."', a: '{我|wǒ}{觉得|jué·de}{仿佛|fǎng fú}{年轻|nián·qīng}{了|le}{十|shí}{岁|suì}。', wrong: ['{我|wǒ}{觉得|jué·de}{年轻|nián·qīng}{仿佛|fǎng fú}{了|le}{十|shí}{岁|suì}。', '{仿佛|fǎng fú}{我|wǒ}{十|shí}{岁|suì}{年轻|nián·qīng}{觉得|jué·de}{了|le}。', '{我|wǒ}{仿佛|fǎng fú}{觉得|jué·de}{十|shí}{岁|suì}{了|le}{年轻|nián·qīng}。'], why: '{仿佛|fǎngfú} + hasonlat.', point: 2 },
    { q: 'Mit fejez ki leginkább a {仿佛|fǎngfú}?', a: 'hasonlatot', wrong: ['biztos tényt', 'tiltást', 'okot'], why: '„Mintha, akárcsak" — gyakran nem szó szerint.', point: 2 },
    { q: '„Elsőre óhatatlan, hogy hibázik az ember."', a: '{第一|dì yī}{次|cì}{做|zuò}，{出|chū}{错|cuò}{是|shì}{难免|nán miǎn}{的|de}。', wrong: ['{第一|dì yī}{次|cì}{做|zuò}，{出|chū}{错|cuò}{是|shì}{以免|yǐ miǎn}{的|de}。', '{第一|dì yī}{次|cì}{做|zuò}，{难免|nán miǎn}{出|chū}{错|cuò}{不|bú}{会|huì}。', '{难免|nán miǎn}{第一|dì yī}{次|cì}{出|chū}{错|cuò}{做|zuò}{的|de}{是|shì}。'], why: '… {是难免的|shì nánmiǎn de}.', point: 3 },
    { q: 'Mit jelent: {长时间用电脑，难免会腰疼|cháng shíjiān yòng diànnǎo, nánmiǎn huì yāo téng}。', a: 'Aki sokáig ül a gép előtt, annak óhatatlanul fájni fog a dereka.', wrong: ['Aki sokáig ül a gép előtt, annak sosem fáj a dereka.', 'Hogy ne fájjon a derekad, ülj sokat a gép előtt.', 'A derékfájás miatt nem tudok a gép előtt ülni.'], why: '{难免|nánmiǎn} „óhatatlanul".', point: 3 },
    { q: '„Öltözz fel melegebben, nehogy megfázz."', a: '{多|duō}{穿|chuān}{点儿|diǎnr}{衣服|yī·fu}，{以免|yǐ miǎn}{感冒|gǎn·mào}。', wrong: ['{多|duō}{穿|chuān}{点儿|diǎnr}{衣服|yī·fu}，{以免|yǐ miǎn}{暖和|nuǎn·huo}。', '{以免|yǐ miǎn}{多|duō}{穿|chuān}{点儿|diǎnr}{衣服|yī·fu}，{感冒|gǎn·mào}{了|le}。', '{多|duō}{穿|chuān}{点儿|diǎnr}{衣服|yī·fu}，{难免|nán miǎn}{感冒|gǎn·mào}。'], why: '…, {以免|yǐmiǎn} + nem kívánt eredmény.', point: 4 },
    { q: 'Mi áll az {以免|yǐmiǎn} / {免得|miǎnde} után?', a: 'amit el akarunk kerülni', wrong: ['amit el akarunk érni', 'az időpont', 'a cselekvő'], why: '„Nehogy …".', point: 4 },
    { q: 'Melyik a beszéltebb: {以免|yǐmiǎn} vagy {免得|miǎnde}?', a: '{免得|miǎnde}', wrong: ['{以免|yǐmiǎn}', 'egyforma', 'egyik sem használatos'], why: 'Az {以免|yǐmiǎn} írott, a {免得|miǎnde} beszélt.', point: 4 },
    { q: '„Próbálj meg minél jobban ellazulni."', a: '{你|nǐ}{尽量|jǐn liàng}{放松|fàng sōng}。', wrong: ['{你|nǐ}{尽力|jìn lì}{放松|fàng sōng}{了|le}。', '{尽量|jǐn liàng}{你|nǐ}{放松|fàng sōng}{吗|ma}。', '{你|nǐ}{放松|fàng sōng}{尽量|jǐn liàng}。'], why: 'A + {尽量|jǐnliàng} + ige.', point: 5 },
    { q: 'Mit jelent: {我会尽量帮你|wǒ huì jǐnliàng bāng nǐ}。', a: 'Amennyire tudok, segítek.', wrong: ['Nem tudok segíteni.', 'Már segítettem neked.', 'Segíts nekem!'], why: '{尽量|jǐnliàng} „amennyire csak lehet".', point: 5 },
    { q: 'Mit jelent a {腰|yāo}?', a: 'derék', wrong: ['váll', 'térd', 'nyak'], why: '{腰疼|yāo téng} „fáj a derekam".' },
    { q: 'Mit jelent a {放松|fàngsōng}?', a: 'ellazul', wrong: ['megfeszül', 'elalszik', 'felkel'], why: '{你尽量放松|nǐ jǐnliàng fàngsōng}.' },
    { q: 'Mit jelent a {苦|kǔ}?', a: 'keserű', wrong: ['édes', 'csípős', 'savanyú'], why: '{中药很苦|zhōngyào hěn kǔ}.' },
    { q: 'Mit jelent a {中医|zhōngyī}?', a: 'kínai orvoslás', wrong: ['nyugati orvoslás', 'gyógyszertár', 'kórházi ápoló'], why: 'Ellentéte: {西医|xīyī}.' },
    { q: 'Mit jelent: {多注意休息|duō zhùyì xiūxi}。', a: 'Vigyázz, hogy eleget pihenj.', wrong: ['Most ne pihenj.', 'Sokat dolgozz.', 'Figyelj a tanárra.'], why: 'Gondoskodó jókívánság.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 5 · 4. LECKE — 果然, 居然, 偏偏, 恰好, 总算
   ════════════════════════════════════════════════════ */
{
  id: 'l74', no: 74, badge: '4', kicker: 'HSK 5 · 4. lecke', label: 'HSK 5 · 4. lecke',
  title: 'Váratlan vendég — pont ma!',
  lead: 'Meglepetés ér: elmondod, hogy bejött, amire számítottál (果然), vagy épp ellenkezőleg (居然), hogy bosszantóan pont akkor történt valami (偏偏), hogy szerencsésen épp alkalmas volt (恰好), és hogy végre, nagy nehezen sikerült (总算).',
  cando: [
    'Megerősíted a várakozásodat (果然), vagy meglepetést fejezel ki (居然).',
    'Kifejezed, hogy valami bosszantóan épp akkor történt: 偏偏….',
    'Szerencsés egybeesést mondasz: 恰好….',
    'Megkönnyebbülten mondod, hogy végre sikerült: 总算….'
  ],
  intro: [
    'Anna bátyja, Péter, előre szólás nélkül Sanghajba repül, hogy meglepje a húgát. Csakhogy Anna épp aznap délután fontos tárgyaláson vesz részt egy ügyféllel.',
    'Ebben a leckében a várakozás és a meglepetés finom árnyalatait tanulod: ugyanaz az esemény lehet „ahogy vártam", „képzeld", „pont most" vagy „szerencsére épp".'
  ],
  dialogue: {
    title: 'Valaki keres lent',
    scene: 'Kedd délelőtt az irodában. Zhou Jie és Anna, később Anna bátyja is.',
    lines: [
      { who: 'Zhou Jie', zh: '{安娜|Ān·nà}，{楼|lóu}{下|xià}{有|yǒu}{人|rén}{找|zhǎo}{你|nǐ}，{说|shuō}{是|shì}{你|nǐ}{哥哥|gē·ge}。', hu: 'Anna, lent keres valaki, azt mondja, a bátyád.' },
      { who: 'Anna', zh: '{我|wǒ}{哥哥|gē·ge}？{他|tā}{居然|jū rán}{一|yí}{个|ge}{电话|diàn·huà}{也|yě}{没|méi}{打|dǎ}{就|jiù}{来|lái}{了|le}！', hu: 'A bátyám? Képzeld, egy telefon nélkül egyszerűen idejött!' },
      { who: 'Zhou Jie', zh: '{你|nǐ}{一点儿|yì diǎnr}{都|dōu}{不|bù}{知道|zhī·dào}？', hu: 'Egyáltalán nem tudtál róla?' },
      { who: 'Anna', zh: '{上|shàng}{周|zhōu}{他|tā}{突然|tū·rán}{问|wèn}{我|wǒ}{公司|gōng·sī}{在|zài}{哪儿|nǎr}，{我|wǒ}{就|jiù}{猜|cāi}{他|tā}{要|yào}{来|lái}，{果然|guǒ rán}{来|lái}{了|le}。{可是|kě·shì}{偏偏|piān piān}{是|shì}{今天|jīn·tiān}，{下午|xià·wǔ}{我|wǒ}{要|yào}{见|jiàn}{客户|kè·hù}！', hu: 'Múlt héten hirtelen megkérdezte, hol a cégem, már akkor gyanítottam, hogy jönni akar — és tényleg jött. De pont ma, amikor délután ügyféllel találkozom!' },
      { who: 'Zhou Jie', zh: '{别|bié}{着急|zháo jí}，{我|wǒ}{恰好|qià hǎo}{下午|xià·wǔ}{没|méi}{事|shì}，{可以|kě·yǐ}{先|xiān}{带|dài}{你|nǐ}{哥哥|gē·ge}{去|qù}{外滩|Wài·tān}{转|zhuàn}{转|zhuan}。', hu: 'Ne izgulj, nekem épp nincs délután dolgom, elvihetem a bátyádat körbenézni a Bundra.' },
      { who: 'Anna', zh: '{太|tài}{谢谢|xiè·xie}{你|nǐ}{了|le}！{不|bù}{好意思|hǎo yì·si}，{打扰|dǎ rǎo}{你|nǐ}{了|le}。', hu: 'Nagyon köszönöm! Bocs, hogy zavarlak.' },
      { who: 'Anna', zh: '（{晚上|wǎn·shang}）{哥|gē}，{客户|kè·hù}{的|de}{事|shì}{总算|zǒng suàn}{谈|tán}{完|wán}{了|le}！{走|zǒu}，{我|wǒ}{请|qǐng}{你|nǐ}{吃|chī}{上海|Shàng·hǎi}{菜|cài}！', hu: '(Este) Tesó, végre megvan a tárgyalás! Gyere, meghívlak egy sanghaji vacsorára!' }
    ],
    notes: [
      'A {转转|zhuànzhuan} „körülnéz, sétál egyet" ({转|zhuàn} „körbejár").',
      'Az {打扰你了|dǎrǎo nǐ le} „bocs, hogy zavarlak" — udvarias köszönet a segítségért is.',
      'A {哥|gē} a {哥哥|gēge} „báty" rövid, bizalmas megszólítása.'
    ]
  },
  points: [
    {
      title: '{果然|guǒrán}', sub: 'ahogy vártuk, valóban',
      pattern: '(várakozás)，(A) + {果然|guǒ rán} + ige',
      body: 'A {果然|guǒrán} azt jelzi, hogy <b>bejött, amire számítottunk</b>: {我就猜他要来，果然来了|wǒ jiù cāi tā yào lái, guǒrán lái le} „gyanítottam, hogy jön — és tényleg jött", {天气预报说有雨，果然下雨了|tiānqì yùbào shuō yǒu yǔ, guǒrán xià yǔ le} „az előrejelzés esőt mondott, és valóban esett". Az előzményben ott a várakozás.',
      examples: [
        { zh: '{我|wǒ}{就|jiù}{猜|cāi}{他|tā}{要|yào}{来|lái}，{他|tā}{果然|guǒ rán}{来|lái}{了|le}。', hu: 'Gyanítottam, hogy jönni fog — és tényleg jött.' },
        { zh: '{天气|tiān·qì}{预报|yù bào}{说|shuō}{有|yǒu}{雨|yǔ}，{下午|xià·wǔ}{果然|guǒ rán}{下|xià}{起|qǐ}{雨|yǔ}{来|lái}{了|le}。', hu: 'Az előrejelzés esőt mondott, és délután valóban eleredt.' }
      ]
    },
    {
      title: '{居然|jūrán}', sub: 'képzeld; meglepő módon',
      pattern: 'A + {居然|jū rán} + váratlan esemény',
      body: 'A {居然|jūrán} a HSK 4-ben tanult {竟然|jìngrán} szinonimája: valami <b>váratlan, meglepő</b>: {他居然一个电话也没打就来了|tā jūrán yí ge diànhuà yě méi dǎ jiù lái le} „képzeld, egy telefon nélkül idejött". A {果然|guǒrán} épp az ellentéte: az a várakozás teljesülése.',
      tables: [
        { caption: 'Várt vagy váratlan?',
          head: ['', 'Jelentés', 'Példa'],
          rows: [
            ['{果然|guǒ rán}', 'ahogy vártuk', '{果然|guǒ rán}{下|xià}{雨|yǔ}{了|le}'],
            ['{居然|jū rán} · {竟然|jìng·rán}', 'meglepő módon', '{居然|jū rán}{下|xià}{雪|xuě}{了|le}']
          ] }
      ],
      examples: [
        { zh: '{他|tā}{居然|jū rán}{一|yí}{个|ge}{电话|diàn·huà}{也|yě}{没|méi}{打|dǎ}{就|jiù}{来|lái}{了|le}。', hu: 'Képzeld, egy telefon nélkül egyszerűen idejött.' },
        { zh: '{四月|sì yuè}{了|le}，{北京|Běi·jīng}{居然|jū rán}{还|hái}{下|xià}{雪|xuě}。', hu: 'Április van, és Pekingben — képzeld — még mindig havazik.' }
      ]
    },
    {
      title: '{偏偏|piānpiān}', sub: 'pont, éppen (bosszantóan); csak azért is',
      pattern: '{偏偏|piān piān} + (rosszkor jött) tény · A + {偏偏|piān piān} + {要|yào} + ige',
      body: 'Két jelentése van. <b>1. Bosszantó egybeesés:</b> valami épp a legrosszabbkor történik: {偏偏是今天|piānpiān shì jīntiān} „pont ma!", {我要出门，偏偏下起雨来|wǒ yào chū mén, piānpiān xià qǐ yǔ lái} „indulnék, erre pont eleredt az eső". <b>2. Dacos szándék:</b> {我让他别去，他偏偏要去|wǒ ràng tā bié qù, tā piānpiān yào qù} „mondtam, hogy ne menjen, ő csak azért is megy".',
      examples: [
        { zh: '{下午|xià·wǔ}{我|wǒ}{要|yào}{见|jiàn}{客户|kè·hù}，{他|tā}{偏偏|piān piān}{今天|jīn·tiān}{来|lái}{了|le}。', hu: 'Délután ügyféllel találkozom, és ő pont ma jött.' },
        { zh: '{大家|dà·jiā}{都|dōu}{让|ràng}{他|tā}{休息|xiū·xi}，{他|tā}{偏偏|piān piān}{要|yào}{去|qù}{上班|shàng bān}。', hu: 'Mindenki mondta neki, hogy pihenjen, ő csak azért is bemegy dolgozni.' }
      ]
    },
    {
      title: '{恰好|qiàhǎo}', sub: 'épp, véletlenül éppen (szerencsésen)',
      pattern: 'A + {恰好|qià hǎo} + ige / állapot',
      body: 'A {恰好|qiàhǎo} szerencsés, épp alkalmas egybeesést jelöl: {我恰好下午没事|wǒ qiàhǎo xiàwǔ méi shì} „nekem épp nincs dolgom délután", {我到车站的时候，车恰好来了|wǒ dào chēzhàn de shíhou, chē qiàhǎo lái le} „mire a megállóhoz értem, épp jött a busz". Jelentése közel áll a HSK 4-ben tanult {正好|zhènghǎo}-hoz, de írottabb.',
      examples: [
        { zh: '{我|wǒ}{恰好|qià hǎo}{下午|xià·wǔ}{没|méi}{事|shì}，{可以|kě·yǐ}{陪|péi}{你|nǐ}{哥哥|gē·ge}。', hu: 'Nekem épp nincs dolgom délután, elkísérhetem a bátyádat.' },
        { zh: '{我|wǒ}{到|dào}{车站|chē zhàn}{的|de}{时候|shí·hou}，{车|chē}{恰好|qià hǎo}{来|lái}{了|le}。', hu: 'Mire a megállóhoz értem, épp megjött a busz.' }
      ]
    },
    {
      title: '{总算|zǒngsuàn}', sub: 'végre (megkönnyebbülten); azért elég …',
      pattern: 'A + {总算|zǒng suàn} + ige + ({了|le}) · {总算|zǒng suàn} + {不错|bú cuò}',
      body: 'A {总算|zǒngsuàn} megkönnyebbülést fejez ki: hosszú várakozás vagy nehézség után <b>végre</b> sikerült: {客户的事总算谈完了|kèhù de shì zǒngsuàn tán wán le} „végre megvan a tárgyalás". Másik jelentése „azért elég …, végül is": {这次考得总算不错|zhè cì kǎo de zǒngsuàn búcuò} „ez a vizsga azért elég jól sikerült". A {终于|zhōngyú}-hoz képest erősebben benne van a megkönnyebbülés.',
      examples: [
        { zh: '{客户|kè·hù}{的|de}{事|shì}{总算|zǒng suàn}{谈|tán}{完|wán}{了|le}！', hu: 'Végre megvan a tárgyalás az ügyféllel!' },
        { zh: '{等|děng}{了|le}{一|yí}{个|ge}{小时|xiǎo·shí}，{车|chē}{总算|zǒng suàn}{来|lái}{了|le}。', hu: 'Egy órát vártunk, végre megjött a busz.' }
      ]
    }
  ],
  phrases: [
    { zh: '{不|bù}{好意思|hǎo yì·si}，{打扰|dǎ rǎo}{你|nǐ}{了|le}。', hu: 'Bocs, hogy zavarlak.' },
    { zh: '{真|zhēn}{是|shì}{太|tài}{巧|qiǎo}{了|le}！', hu: 'Micsoda szerencsés véletlen!' },
    { zh: '{你|nǐ}{怎么|zěn·me}{来|lái}{了|le}？', hu: 'Hát te hogy kerülsz ide?' },
    { zh: '{一路|yí lù}{辛苦|xīn·kǔ}{了|le}！', hu: 'Fárasztó utad lehetett!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{果然|guǒ rán}', pinyin: 'guǒrán', hu: 'ahogy vártuk, valóban' },
        { zh: '{居然|jū rán}', pinyin: 'jūrán', hu: 'meglepő módon, képzeld' },
        { zh: '{偏偏|piān piān}', pinyin: 'piānpiān', hu: 'pont (rosszkor); csak azért is' },
        { zh: '{恰好|qià hǎo}', pinyin: 'qiàhǎo', hu: 'épp (szerencsésen)' },
        { zh: '{总算|zǒng suàn}', pinyin: 'zǒngsuàn', hu: 'végre (megkönnyebbülten)' },
        { zh: '{猜|cāi}', pinyin: 'cāi', hu: 'kitalál, sejt' },
        { zh: '{打扰|dǎ rǎo}', pinyin: 'dǎrǎo', hu: 'zavar (valakit)' },
        { zh: '{意外|yì wài}', pinyin: 'yìwài', hu: 'váratlan; baleset' },
        { zh: '{转|zhuàn}', pinyin: 'zhuàn', hu: 'körbejár, sétál' },
        { zh: '{碰到|pèng dào}', pinyin: 'pèngdào', hu: 'összefut valakivel' },
        { zh: '{行李|xíng·li}', pinyin: 'xíngli', hu: 'csomag, poggyász' },
        { zh: '{时差|shí chā}', pinyin: 'shíchā', hu: 'időeltolódás' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{签证|qiān zhèng}', pinyin: 'qiānzhèng', hu: 'vízum' },
        { zh: '{接待|jiē dài}', pinyin: 'jiēdài', hu: 'fogad (vendéget)' },
        { zh: '{夜景|yè jǐng}', pinyin: 'yèjǐng', hu: 'éjszakai látkép' },
        { zh: '{游船|yóu chuán}', pinyin: 'yóuchuán', hu: 'sétahajó' }
      ] }
  ],
  culture: [
    { title: 'Sanghaj éjjel', text: 'A Huangpu folyó partján, a Bundon este kigyúlnak a fények: a nyugati parton a régi, európai stílusú paloták, a keleti parton Pudong toronyházai. A legszebb kilátás egy esti sétahajóról ({游船|yóuchuán}) nyílik a folyón.' },
    { title: 'A vendég az első', text: 'Ha messziről érkezik egy barát vagy családtag, a kínai házigazda mindent félretesz: kimegy elé, megvendégeli, körbevezeti. Az {一路辛苦了|yílù xīnkǔ le} „fárasztó utad lehetett" az érkező vendég szokásos üdvözlése.' }
  ],
  reading: {
    title: '{哥哥|gē·ge}{的|de}{惊喜|jīng xǐ}', titleHu: 'A báty meglepetése',
    text: [
      { zh: '{安娜|Ān·nà}{的|de}{哥哥|gē·ge}{彼得|Bǐ dé}{一直|yì zhí}{想|xiǎng}{来|lái}{中国|Zhōng·guó}{看|kàn}{看|kan}{妹妹|mèi·mei}。', hu: 'Anna bátyja, Péter, régóta szerette volna meglátogatni a húgát Kínában.' },
      { zh: '{他|tā}{想|xiǎng}{给|gěi}{安娜|Ān·nà}{一|yí}{个|ge}{惊喜|jīng xǐ}，{居然|jū rán}{一|yí}{个|ge}{人|rén}{坐|zuò}{飞机|fēi·jī}{就|jiù}{来|lái}{了|le}。', hu: 'Meg akarta lepni Annát, és képzeld, egyszerűen repülőre ült és eljött.' },
      { zh: '{可是|kě·shì}{他|tā}{偏偏|piān piān}{选|xuǎn}{了|le}{安娜|Ān·nà}{最|zuì}{忙|máng}{的|de}{一|yì}{天|tiān}。', hu: 'Csakhogy éppen Anna legzsúfoltabb napját választotta.', par: true },
      { zh: '{幸亏|xìng·kuī}{周杰|Zhōu Jié}{恰好|qià hǎo}{有|yǒu}{空|kòng}，{带|dài}{他|tā}{去|qù}{外滩|Wài·tān}{看|kàn}{了|le}{看|kan}，{还|hái}{坐|zuò}{了|le}{游船|yóu chuán}。', hu: 'Szerencsére Zhou Jie-nek épp volt ideje, megmutatta neki a Bundot, és sétahajóztak is.' },
      { zh: '{晚上|wǎn·shang}{安娜|Ān·nà}{总算|zǒng suàn}{忙|máng}{完|wán}{了|le}，{兄妹|xiōng mèi}{俩|liǎ}{一起|yì·qǐ}{吃|chī}{了|le}{一|yí}{顿|dùn}{丰富|fēng fù}{的|de}{晚饭|wǎn fàn}。', hu: 'Este Anna végre végzett, és a két testvér együtt költött el egy bőséges vacsorát.', par: true }
    ],
    words: [ { zh: '{丰富|fēng fù}', hu: 'bőséges, gazdag' } ],
    questions: [
      { q: 'Miért nem szólt Péter előre?', a: 'meg akarta lepni Annát', wrong: ['elfelejtette', 'nem volt telefonja', 'Anna nem vette fel'], why: '{他想给安娜一个惊喜|tā xiǎng gěi Ānnà yí ge jīngxǐ}.' },
      { q: 'Milyen napot választott Péter?', a: 'Anna legzsúfoltabb napját', wrong: ['Anna születésnapját', 'egy ünnepnapot', 'egy szabad hétvégét'], why: '{偏偏选了安娜最忙的一天|piānpiān xuǎn le Ānnà zuì máng de yì tiān}.' },
      { q: 'Ki vitte el Pétert városnézésre?', a: 'Zhou Jie', wrong: ['Anna', 'Lin Jing', 'Chen igazgató'], why: '{周杰恰好有空|Zhōu Jié qiàhǎo yǒu kòng}.' },
      { q: 'Mit csináltak este?', a: 'együtt vacsoráztak', wrong: ['moziba mentek', 'Péter hazarepült', 'Anna tovább dolgozott'], why: '{兄妹俩一起吃了一顿丰富的晚饭|xiōngmèi liǎ yìqǐ chī le yí dùn fēngfù de wǎnfàn}.' }
    ]
  },
  quiz: [
    { q: '„Gyanítottam, hogy jön — és tényleg jött."', a: '{我|wǒ}{就|jiù}{猜|cāi}{他|tā}{要|yào}{来|lái}，{他|tā}{果然|guǒ rán}{来|lái}{了|le}。', wrong: ['{我|wǒ}{就|jiù}{猜|cāi}{他|tā}{要|yào}{来|lái}，{他|tā}{居然|jū rán}{来|lái}{了|le}。', '{我|wǒ}{就|jiù}{猜|cāi}{他|tā}{要|yào}{来|lái}，{果然|guǒ rán}{他|tā}{不|bù}{来|lái}{了|le}。', '{果然|guǒ rán}{我|wǒ}{猜|cāi}{他|tā}{要|yào}{来|lái}，{他|tā}{来|lái}{了|le}{就|jiù}。'], why: 'Várakozás teljesül: {果然|guǒrán}.', point: 1 },
    { q: 'Mit jelez a {果然|guǒrán}?', a: 'beigazolódott várakozást', wrong: ['hirtelen meglepetést', 'bosszúságot', 'tiltást'], why: '„Ahogy vártuk, valóban".', point: 1 },
    { q: '„Képzeld, egy telefon nélkül idejött!"', a: '{他|tā}{居然|jū rán}{一|yí}{个|ge}{电话|diàn·huà}{也|yě}{没|méi}{打|dǎ}{就|jiù}{来|lái}{了|le}！', wrong: ['{他|tā}{果然|guǒ rán}{一|yí}{个|ge}{电话|diàn·huà}{也|yě}{没|méi}{打|dǎ}{就|jiù}{来|lái}{了|le}！', '{居然|jū rán}{他|tā}{来|lái}{了|le}{一|yí}{个|ge}{电话|diàn·huà}{也|yě}{打|dǎ}{没|méi}！', '{他|tā}{一|yí}{个|ge}{电话|diàn·huà}{居然|jū rán}{打|dǎ}{也|yě}{没|méi}{就|jiù}{来|lái}{了|le}！'], why: 'Váratlan: {居然|jūrán}.', point: 2 },
    { q: 'Melyik szó szinonimája a {居然|jūrán}?', a: '{竟然|jìngrán}', wrong: ['{果然|guǒrán}', '{当然|dāngrán}', '{虽然|suīrán}'], why: 'Mindkettő „meglepő módon".', point: 2 },
    { q: '„Indulnék, erre pont eleredt az eső."', a: '{我|wǒ}{要|yào}{出|chū}{门|mén}，{偏偏|piān piān}{下|xià}{起|qǐ}{雨|yǔ}{来|lái}{了|le}。', wrong: ['{我|wǒ}{要|yào}{出|chū}{门|mén}，{恰好|qià hǎo}{下|xià}{起|qǐ}{雨|yǔ}{来|lái}{了|le}，{太|tài}{好|hǎo}{了|le}。', '{偏偏|piān piān}{我|wǒ}{出|chū}{门|mén}{要|yào}，{下|xià}{雨|yǔ}{起|qǐ}{来|lái}。', '{我|wǒ}{偏偏|piān piān}{要|yào}{出|chū}{门|mén}{下|xià}{雨|yǔ}，{起|qǐ}{来|lái}{了|le}。'], why: 'Bosszantó egybeesés: {偏偏|piānpiān}.', point: 3 },
    { q: 'Mit jelent: {我让他别去，他偏偏要去|wǒ ràng tā bié qù, tā piānpiān yào qù}。', a: 'Mondtam, hogy ne menjen, ő csak azért is megy.', wrong: ['Mondtam, hogy ne menjen, ezért nem megy.', 'Megkértem, hogy menjen, de nem ment.', 'Ő mondta, hogy ne menjek.'], why: 'Dacos szándék: {偏偏要|piānpiān yào}.', point: 3 },
    { q: '„Nekem épp nincs dolgom délután." (szerencsésen)', a: '{我|wǒ}{恰好|qià hǎo}{下午|xià·wǔ}{没|méi}{事|shì}。', wrong: ['{我|wǒ}{偏偏|piān piān}{下午|xià·wǔ}{没|méi}{事|shì}。', '{恰好|qià hǎo}{我|wǒ}{没|méi}{下午|xià·wǔ}{事|shì}。', '{我|wǒ}{下午|xià·wǔ}{没|méi}{恰好|qià hǎo}{事|shì}。'], why: 'Szerencsés egybeesés: {恰好|qiàhǎo}.', point: 4 },
    { q: 'Melyik szóhoz áll közel a {恰好|qiàhǎo}?', a: '{正好|zhènghǎo}', wrong: ['{偏偏|piānpiān}', '{难免|nánmiǎn}', '{毕竟|bìjìng}'], why: 'Mindkettő „épp (alkalmasan)".', point: 4 },
    { q: '„Egy órát vártunk, végre megjött a busz."', a: '{等|děng}{了|le}{一|yí}{个|ge}{小时|xiǎo·shí}，{车|chē}{总算|zǒng suàn}{来|lái}{了|le}。', wrong: ['{等|děng}{了|le}{一|yí}{个|ge}{小时|xiǎo·shí}，{车|chē}{来|lái}{总算|zǒng suàn}{了|le}。', '{总算|zǒng suàn}{等|děng}{车|chē}{一|yí}{个|ge}{小时|xiǎo·shí}{来|lái}{了|le}。', '{等|děng}{了|le}{总算|zǒng suàn}{一|yí}{个|ge}{小时|xiǎo·shí}，{车|chē}{来|lái}{了|le}。'], why: 'A + {总算|zǒngsuàn} + ige + {了|le}.', point: 5 },
    { q: 'Mit fejez ki a {总算|zǒngsuàn}?', a: 'megkönnyebbülést', wrong: ['meglepetést', 'félelmet', 'kérést'], why: '„Végre, nagy nehezen".', point: 5 },
    { q: 'Mit jelent a {猜|cāi}?', a: 'kitalál, sejt', wrong: ['elfelejt', 'megígér', 'bevall'], why: '{我就猜他要来|wǒ jiù cāi tā yào lái}.' },
    { q: 'Mit jelent: {不好意思，打扰你了|bù hǎoyìsi, dǎrǎo nǐ le}。', a: 'Bocs, hogy zavarlak.', wrong: ['Örülök, hogy találkoztunk.', 'Bocs, elkéstem.', 'Nincs mit.'], why: '{打扰|dǎrǎo} „zavar".' },
    { q: 'Mit jelent a {行李|xíngli}?', a: 'poggyász', wrong: ['jegy', 'útlevél', 'térkép'], why: 'Utazáskor a csomag.' },
    { q: 'Mit jelent a {时差|shíchā}?', a: 'időeltolódás', wrong: ['késés', 'menetrend', 'határidő'], why: 'Budapest és Sanghaj között 6–7 óra.' },
    { q: 'Mit jelent: {一路辛苦了|yílù xīnkǔ le}！', a: 'Fárasztó utad lehetett!', wrong: ['Jó utat!', 'Siess haza!', 'Nem volt nehéz az út.'], why: 'Az érkező vendég üdvözlése.' },
    { q: 'Mit jelent: {真是太巧了|zhēn shì tài qiǎo le}！', a: 'Micsoda véletlen!', wrong: ['Milyen ügyes vagy!', 'Milyen nagy kár!', 'Ez túl nehéz!'], why: 'A {巧|qiǎo} itt „szerencsés egybeesés".' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 5 · 5. LECKE — 逐渐, 不断, 始终, 一律, 从而
   ════════════════════════════════════════════════════ */
{
  id: 'l75', no: 75, badge: '5', kicker: 'HSK 5 · 5. lecke', label: 'HSK 5 · 5. lecke',
  title: 'Egy város változik — harminc év a volán mögött',
  lead: 'Változásokról beszélsz: lépésről lépésre zajló folyamatról (逐渐), szüntelen alakulásról (不断), arról, ami mindvégig ugyanaz maradt (始终), a kivétel nélküli szabályról (一律), és arról, mi lett az eredmény (从而).',
  cando: [
    'Fokozatos, lépésenkénti változást írsz le: 逐渐 + ige.',
    'Szüntelen, folyamatos alakulásról beszélsz: 不断….',
    'Kifejezed, hogy valami mindvégig változatlan: 始终….',
    'Kivétel nélküli szabályt mondasz (一律), és megnevezed az eredményt (从而).'
  ],
  intro: [
    'Anna taxival megy egy ügyfélhez. A sofőr, egy idősebb sanghaji „mester", harminc éve vezet taxit, és útközben elmeséli, mennyit változott a város.',
    'Ebben a leckében a változás és a folyamatok írott nyelvét tanulod: ezek a szavak hírekben, beszámolókban, statisztikák leírásában is gyakoriak.'
  ],
  dialogue: {
    title: 'Beszélgetés a taxiban',
    scene: 'Hétfő délelőtt egy sanghaji taxiban. A taxisofőr és Anna.',
    lines: [
      { who: 'Sofőr', zh: '{我|wǒ}{在|zài}{上海|Shàng·hǎi}{开|kāi}{了|le}{三十|sān shí}{年|nián}{出租车|chū·zū·chē}，{这|zhè}{个|ge}{城市|chéng·shì}{一直|yì zhí}{在|zài}{不断|bú duàn}{地|de}{变化|biàn·huà}。', hu: 'Harminc éve taxizom Sanghajban, ez a város szüntelenül változik.' },
      { who: 'Anna', zh: '{师傅|shī·fu}，{您|nín}{觉得|jué·de}{最|zuì}{大|dà}{的|de}{变化|biàn·huà}{是|shì}{什么|shén·me}？', hu: 'Mester, ön szerint mi a legnagyobb változás?' },
      { who: 'Sofőr', zh: '{地铁|dì·tiě}！{以前|yǐ·qián}{只|zhǐ}{有|yǒu}{一|yì}{条|tiáo}{线|xiàn}，{后来|hòu·lái}{逐渐|zhú jiàn}{增加|zēng jiā}{到|dào}{二十|èr shí}{多|duō}{条|tiáo}。{很|hěn}{多|duō}{人|rén}{不|bú}{再|zài}{开|kāi}{车|chē}，{从而|cóng ér}{路|lù}{上|shang}{也|yě}{没|méi}{那么|nà·me}{堵|dǔ}{了|le}。', hu: 'A metró! Régen csak egy vonal volt, aztán fokozatosan húsznál is több lett. Sokan már nem autóval járnak, így az utakon sincs akkora dugó.' },
      { who: 'Anna', zh: '{现在|xiàn·zài}{共享|gòng xiǎng}{单车|dān chē}{也|yě}{很|hěn}{方便|fāng·biàn}。', hu: 'Most a közösségi bicikli is nagyon kényelmes.' },
      { who: 'Sofőr', zh: '{对|duì}。{还|hái}{有|yǒu}，{现在|xiàn·zài}{出租车|chū·zū·chē}{里|li}{一律|yí lǜ}{不|bù}{准|zhǔn}{抽|chōu}{烟|yān}，{我|wǒ}{干脆|gān cuì}{把|bǎ}{烟|yān}{戒|jiè}{了|le}。', hu: 'Úgy van. És most a taxikban kivétel nélkül tilos a dohányzás, úgyhogy inkább leszoktam.' },
      { who: 'Anna', zh: '{那|nà}{对|duì}{身体|shēn·tǐ}{是|shì}{好|hǎo}{事|shì}{啊|a}！', hu: 'Az aztán jót tesz az egészségnek!' },
      { who: 'Sofőr', zh: '{是|shì}{啊|a}。{城市|chéng·shì}{变|biàn}{了|le}{这么|zhè·me}{多|duō}，{可|kě}{我|wǒ}{始终|shǐ zhōng}{觉得|jué·de}，{上海|Shàng·hǎi}{人|rén}{的|de}{热情|rè qíng}{没|méi}{变|biàn}。', hu: 'Bizony. A város rengeteget változott, de én mindvégig úgy érzem, a sanghajiak szívélyessége nem változott.' }
    ],
    notes: [
      'A {师傅|shīfu} „mester": így szólítják tisztelettel a sofőröket, szakmunkásokat, szakácsokat.',
      'A {共享单车|gòngxiǎng dānchē} „közösségi bicikli": telefonos alkalmazással bárhol felvehető és letehető.',
      'A {干脆|gāncuì} „inkább egyszerűen, minden teketória nélkül": {我干脆把烟戒了|wǒ gāncuì bǎ yān jiè le} „hát leszoktam".'
    ]
  },
  points: [
    {
      title: '{逐渐|zhújiàn}', sub: 'fokozatosan, lépésről lépésre',
      pattern: 'A + {逐渐|zhú jiàn} + ige (+ {了|le})',
      body: 'A {逐渐|zhújiàn} egyenletes, <b>lépésenkénti</b> változást ír le, írott stílusban: {后来逐渐增加到二十多条|hòulái zhújiàn zēngjiā dào èrshí duō tiáo} „aztán fokozatosan húsznál is több lett". Gyakran áll {增加|zēngjiā} „nő", {减少|jiǎnshǎo} „csökken", {提高|tígāo} „emelkedik" előtt. A HSK 4-ben tanult {渐渐|jiànjiàn} közelebbi, természetesebb hangulatú, és melléknév elé is kerülhet ({天渐渐黑了|tiān jiànjiàn hēi le}).',
      tables: [
        { caption: 'Lassanként',
          head: ['', 'Jelleg', 'Példa'],
          rows: [
            ['{渐渐|jiàn·jiàn}', 'természetes, észrevétlen', '{天|tiān}{渐渐|jiàn·jiàn}{黑|hēi}{了|le}'],
            ['{逐渐|zhú jiàn}', 'lépésről lépésre, írott', '{逐渐|zhú jiàn}{增加|zēng jiā}']
          ] }
      ],
      examples: [
        { zh: '{地铁|dì·tiě}{线|xiàn}{逐渐|zhú jiàn}{增加|zēng jiā}{到|dào}{二十|èr shí}{多|duō}{条|tiáo}。', hu: 'A metróvonalak száma fokozatosan húsznál is többre nőtt.' },
        { zh: '{来|lái}{上海|Shàng·hǎi}{以后|yǐ·hòu}，{她|tā}{逐渐|zhú jiàn}{适应|shì·yìng}{了|le}{这里|zhè·lǐ}{的|de}{生活|shēng·huó}。', hu: 'Sanghajba érkezése után fokozatosan alkalmazkodott az itteni élethez.' }
      ]
    },
    {
      title: '{不断|búduàn}', sub: 'szüntelenül, folyamatosan',
      pattern: 'A + {不断|bú duàn} (+ {地|de}) + ige',
      body: 'A {不断|búduàn} szó szerint „nem szakad meg": a cselekvés <b>újra és újra, megállás nélkül</b> zajlik: {这个城市一直在不断地变化|zhège chéngshì yìzhí zài búduàn de biànhuà} „ez a város szüntelenül változik", {不断努力|búduàn nǔlì} „folyamatosan igyekszik", {不断提高|búduàn tígāo} „folyamatosan javul".',
      examples: [
        { zh: '{这|zhè}{个|ge}{城市|chéng·shì}{一直|yì zhí}{在|zài}{不断|bú duàn}{地|de}{变化|biàn·huà}。', hu: 'Ez a város szüntelenül változik.' },
        { zh: '{只要|zhǐ yào}{不断|bú duàn}{练习|liàn·xí}，{你|nǐ}{的|de}{汉语|Hàn·yǔ}{一定|yí dìng}{会|huì}{提高|tí gāo}。', hu: 'Ha folyamatosan gyakorolsz, a kínaid biztosan javulni fog.' }
      ]
    },
    {
      title: '{始终|shǐzhōng}', sub: 'mindvégig, végig ugyanúgy',
      pattern: 'A + {始终|shǐ zhōng} + ige / ({没|méi} / {不|bù}) + ige',
      body: 'A {始终|shǐzhōng} szó szerint „kezdettől végig": egy egész időszakon át <b>változatlanul</b> így volt: {我始终觉得，上海人的热情没变|wǒ shǐzhōng juéde, Shànghǎi rén de rèqíng méi biàn} „mindvégig úgy éreztem…", {他始终没有放弃|tā shǐzhōng méiyǒu fàngqì} „egyszer sem adta fel". A {一直|yìzhí} „folyamatosan" a jövőre is vonatkozhat ({一直往前走|yìzhí wǎng qián zǒu}), a {始终|shǐzhōng} nem.',
      examples: [
        { zh: '{城市|chéng·shì}{变|biàn}{了|le}{很|hěn}{多|duō}，{可|kě}{我|wǒ}{始终|shǐ zhōng}{觉得|jué·de}{人|rén}{没|méi}{变|biàn}。', hu: 'A város sokat változott, de én mindvégig úgy érzem, az emberek nem változtak.' },
        { zh: '{遇到|yù·dào}{了|le}{很|hěn}{多|duō}{困难|kùn·nan}，{他|tā}{始终|shǐ zhōng}{没有|méi·yǒu}{放弃|fàng qì}。', hu: 'Sok nehézségbe ütközött, de egyszer sem adta fel.' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{始终|shǐ zhōng}{往|wǎng}{前|qián}{走|zǒu}，{就|jiù}{到|dào}{了|le}。', good: '{你|nǐ}{一直|yì zhí}{往|wǎng}{前|qián}{走|zǒu}，{就|jiù}{到|dào}{了|le}。', why: 'Útbaigazításnál, a jövőre {一直|yìzhí} áll; a {始终|shǐzhōng} egy lezajlott időszakra vonatkozik.' }
      ]
    },
    {
      title: '{一律|yílǜ}', sub: 'kivétel nélkül (szabályban)',
      pattern: '(szabály) + {一律|yí lǜ} + ige / állítmány',
      body: 'Az {一律|yílǜ} hivatalos, szabályszerű „kivétel nélkül, egytől egyig": {出租车里一律不准抽烟|chūzūchē li yílǜ bù zhǔn chōu yān} „a taxikban kivétel nélkül tilos dohányozni", {全部商品一律八折|quánbù shāngpǐn yílǜ bā zhé} „minden árura egységesen 20% kedvezmény". Táblákon, közleményekben gyakori.',
      examples: [
        { zh: '{出租车|chū·zū·chē}{里|li}{一律|yí lǜ}{不|bù}{准|zhǔn}{抽|chōu}{烟|yān}。', hu: 'A taxikban kivétel nélkül tilos dohányozni.' },
        { zh: '{这|zhè}{家|jiā}{店|diàn}{的|de}{衣服|yī·fu}{今天|jīn·tiān}{一律|yí lǜ}{打|dǎ}{八|bā}{折|zhé}。', hu: 'Ebben a boltban ma minden ruha egységesen 20%-kal olcsóbb.' }
      ]
    },
    {
      title: '{从而|cóng\'ér}', sub: 'ezáltal, így (az eredmény)',
      pattern: 'ok / módszer，{从而|cóng ér} + eredmény',
      body: 'Az {从而|cóng\'ér} a második tagmondat elején azt az <b>eredményt</b> vezeti be, amelyet az első rész (ok, módszer) előidézett: {很多人不再开车，从而路上也没那么堵了|hěn duō rén bú zài kāi chē, cóng\'ér lù shang yě méi nàme dǔ le} „sokan nem autóznak, így kisebb a dugó". Írott stílusú; a beszédben inkább {所以|suǒyǐ}.',
      examples: [
        { zh: '{很|hěn}{多|duō}{人|rén}{改|gǎi}{坐|zuò}{地铁|dì·tiě}，{从而|cóng ér}{减少|jiǎn shǎo}{了|le}{空气|kōng qì}{污染|wū·rǎn}。', hu: 'Sokan átálltak a metróra, ezáltal csökkent a légszennyezés.' },
        { zh: '{他|tā}{每天|měi tiān}{坚持|jiān·chí}{练习|liàn·xí}，{从而|cóng ér}{很|hěn}{快|kuài}{提高|tí gāo}{了|le}{水平|shuǐ píng}。', hu: 'Minden nap kitartóan gyakorolt, és így gyorsan fejlődött.' }
      ]
    }
  ],
  phrases: [
    { zh: '{师傅|shī·fu}，{去|qù}{南京路|Nán·jīng Lù}。', hu: 'Mester, a Nanjing útra legyen szíves.' },
    { zh: '{前面|qián·miàn}{停|tíng}{一下|yí xià}{就|jiù}{行|xíng}。', hu: 'Elöl megállhat.' },
    { zh: '{现在|xiàn·zài}{是|shì}{高峰|gāo fēng}{时间|shí·jiān}。', hu: 'Most csúcsforgalom van.' },
    { zh: '{变化|biàn·huà}{真|zhēn}{大|dà}{啊|a}！', hu: 'Mekkora változás!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{逐渐|zhú jiàn}', pinyin: 'zhújiàn', hu: 'fokozatosan' },
        { zh: '{不断|bú duàn}', pinyin: 'búduàn', hu: 'szüntelenül' },
        { zh: '{始终|shǐ zhōng}', pinyin: 'shǐzhōng', hu: 'mindvégig' },
        { zh: '{一律|yí lǜ}', pinyin: 'yílǜ', hu: 'kivétel nélkül' },
        { zh: '{从而|cóng ér}', pinyin: 'cóng\'ér', hu: 'ezáltal, így' },
        { zh: '{增加|zēng jiā}', pinyin: 'zēngjiā', hu: 'növekszik; növel' },
        { zh: '{减少|jiǎn shǎo}', pinyin: 'jiǎnshǎo', hu: 'csökken; csökkent' },
        { zh: '{司机|sī jī}', pinyin: 'sījī', hu: 'sofőr' },
        { zh: '{戒|jiè}', pinyin: 'jiè', hu: 'leszokik (valamiről)' },
        { zh: '{准|zhǔn}', pinyin: 'zhǔn', hu: 'megenged (bù zhǔn: tilos)' },
        { zh: '{停车|tíng chē}', pinyin: 'tíng chē', hu: 'parkol, megáll' },
        { zh: '{线|xiàn}', pinyin: 'xiàn', hu: 'vonal' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{共享单车|gòng xiǎng dān chē}', pinyin: 'gòngxiǎng dānchē', hu: 'közösségi bicikli' },
        { zh: '{师傅|shī·fu}', pinyin: 'shīfu', hu: 'mester (megszólítás)' },
        { zh: '{市中心|shì zhōng xīn}', pinyin: 'shìzhōngxīn', hu: 'belváros' },
        { zh: '{高峰|gāo fēng}', pinyin: 'gāofēng', hu: 'csúcs (forgalomban)' }
      ] }
  ],
  culture: [
    { title: 'A metró városa', text: 'Sanghajban az 1990-es évek elején nyílt meg az első metróvonal; azóta a hálózat a világ egyik leghosszabbja lett. Reggel és este csúcsidőben ({高峰|gāofēng}) a kocsik zsúfoltak, de a metró gyors, olcsó és pontos.' },
    { title: 'Mester, hova vigyem?', text: 'A {师傅|shīfu} „mester" szóval a szakmájukat gyakorló embereket szólítják meg: taxisofőrt, szerelőt, szakácsot. Udvarias és barátságos — sokkal természetesebb, mint a „sofőr úr".' }
  ],
  reading: {
    title: '{城市|chéng·shì}{的|de}{变化|biàn·huà}', titleHu: 'A város változásai',
    text: [
      { zh: '{王|Wáng}{师傅|shī·fu}{在|zài}{上海|Shàng·hǎi}{开|kāi}{了|le}{三十|sān shí}{年|nián}{出租车|chū·zū·chē}，{亲|qīn}{眼|yǎn}{看|kàn}{到|dào}{了|le}{城市|chéng·shì}{的|de}{不断|bú duàn}{发展|fā·zhǎn}。', hu: 'Wang mester harminc éve taxizik Sanghajban, és saját szemével látta a város szüntelen fejlődését.' },
      { zh: '{随着|suí·zhe}{地铁|dì·tiě}{逐渐|zhú jiàn}{发展|fā·zhǎn}，{坐|zuò}{出租车|chū·zū·chē}{的|de}{人|rén}{比|bǐ}{以前|yǐ·qián}{少|shǎo}{了|le}。', hu: 'Ahogy a metró fokozatosan fejlődött, kevesebben taxiznak, mint korábban.' },
      { zh: '{可是|kě·shì}{他|tā}{始终|shǐ zhōng}{没有|méi·yǒu}{换|huàn}{工作|gōng·zuò}，{因为|yīn·wèi}{他|tā}{喜欢|xǐ·huan}{跟|gēn}{乘客|chéng kè}{聊天儿|liáo tiānr}。', hu: 'Ő mégsem váltott soha munkát, mert szeret az utasokkal beszélgetni.', par: true },
      { zh: '{几|jǐ}{年|nián}{前|qián}，{出租车|chū·zū·chē}{里|li}{开始|kāi·shǐ}{一律|yí lǜ}{不|bù}{准|zhǔn}{抽|chōu}{烟|yān}，{他|tā}{就|jiù}{把|bǎ}{烟|yān}{戒|jiè}{了|le}，{从而|cóng ér}{身体|shēn·tǐ}{也|yě}{好|hǎo}{了|le}{很|hěn}{多|duō}。', hu: 'Néhány éve a taxikban kivétel nélkül megtiltották a dohányzást; ő leszokott, és így az egészsége is sokat javult.' },
      { zh: '{王|Wáng}{师傅|shī·fu}{说|shuō}：“{城市|chéng·shì}{在|zài}{变|biàn}，{我|wǒ}{也|yě}{在|zài}{变|biàn}，{可|kě}{我|wǒ}{对|duì}{这|zhè}{个|ge}{城市|chéng·shì}{的|de}{爱|ài}{没|méi}{变|biàn}。”', hu: 'Wang mester azt mondja: „A város változik, én is változom, de a szeretetem e város iránt nem változott."', par: true }
    ],
    words: [ { zh: '{乘客|chéng kè}', hu: 'utas' } ],
    questions: [
      { q: 'Mióta taxizik Wang mester?', a: 'harminc éve', wrong: ['tíz éve', 'két éve', 'ötven éve'], why: '{开了三十年出租车|kāi le sānshí nián chūzūchē}.' },
      { q: 'Miért taxiznak kevesebben, mint régen?', a: 'fejlődött a metró', wrong: ['drágább lett a taxi', 'kevesebb a turista', 'betiltották a taxikat'], why: '{随着地铁逐渐发展|suízhe dìtiě zhújiàn fāzhǎn}.' },
      { q: 'Miért nem váltott munkát?', a: 'szeret az utasokkal beszélgetni', wrong: ['nem talált mást', 'jól keres', 'a családja kérte'], why: '{他喜欢跟乘客聊天儿|tā xǐhuan gēn chéngkè liáo tiānr}.' },
      { q: 'Mi lett a dohányzási tilalom eredménye?', a: 'leszokott, és javult az egészsége', wrong: ['kevesebb utasa lett', 'más városba költözött', 'abbahagyta a taxizást'], why: '{从而身体也好了很多|cóng\'ér shēntǐ yě hǎo le hěn duō}.' }
    ]
  },
  quiz: [
    { q: '„A metróvonalak száma fokozatosan nőtt." (írott)', a: '{地铁|dì·tiě}{线|xiàn}{逐渐|zhú jiàn}{增加|zēng jiā}{了|le}。', wrong: ['{地铁|dì·tiě}{线|xiàn}{增加|zēng jiā}{逐渐|zhú jiàn}{了|le}。', '{逐渐|zhú jiàn}{地铁|dì·tiě}{了|le}{增加|zēng jiā}{线|xiàn}。', '{地铁|dì·tiě}{逐渐|zhú jiàn}{线|xiàn}{了|le}{增加|zēng jiā}。'], why: 'A + {逐渐|zhújiàn} + ige.', point: 1 },
    { q: 'Melyik illik? {天|tiān}___{黑|hēi}{了|le}。 („Lassan besötétedett.")', a: '{渐渐|jiàn·jiàn}', wrong: ['{一律|yí lǜ}', '{从而|cóng ér}', '{始终|shǐ zhōng}'], why: 'Melléknév előtt, természetes változás: {渐渐|jiànjiàn}.', point: 1 },
    { q: '„Ez a város szüntelenül változik."', a: '{这|zhè}{个|ge}{城市|chéng·shì}{在|zài}{不断|bú duàn}{地|de}{变化|biàn·huà}。', wrong: ['{这|zhè}{个|ge}{城市|chéng·shì}{在|zài}{变化|biàn·huà}{不断|bú duàn}{地|de}。', '{不断|bú duàn}{这|zhè}{个|ge}{城市|chéng·shì}{地|de}{在|zài}{变化|biàn·huà}。', '{这|zhè}{个|ge}{城市|chéng·shì}{变化|biàn·huà}{地|de}{在|zài}{不断|bú duàn}。'], why: '{不断|búduàn} ({地|de}) + ige.', point: 2 },
    { q: 'Mit jelent: {不断提高|búduàn tígāo}?', a: 'folyamatosan javul', wrong: ['hirtelen javul', 'nem javul', 'egyszer javult'], why: '{不断|búduàn} „szüntelenül".', point: 2 },
    { q: '„Sok nehézség volt, de egyszer sem adta fel."', a: '{困难|kùn·nan}{很|hěn}{多|duō}，{他|tā}{始终|shǐ zhōng}{没有|méi·yǒu}{放弃|fàng qì}。', wrong: ['{困难|kùn·nan}{很|hěn}{多|duō}，{他|tā}{没有|méi·yǒu}{始终|shǐ zhōng}{放弃|fàng qì}。', '{始终|shǐ zhōng}{困难|kùn·nan}{很|hěn}{多|duō}，{他|tā}{放弃|fàng qì}{没有|méi·yǒu}。', '{困难|kùn·nan}{很|hěn}{多|duō}，{他|tā}{放弃|fàng qì}{始终|shǐ zhōng}{了|le}。'], why: '{始终|shǐzhōng} + {没有|méiyǒu} + ige.', point: 3 },
    { q: 'Melyik illik? {你|nǐ}___{往|wǎng}{前|qián}{走|zǒu}，{就|jiù}{到|dào}{了|le}。', a: '{一直|yì zhí}', wrong: ['{始终|shǐ zhōng}', '{一律|yí lǜ}', '{逐渐|zhú jiàn}'], why: 'Útbaigazítás, jövő: {一直|yìzhí}.', point: 3 },
    { q: '„A taxikban kivétel nélkül tilos dohányozni."', a: '{出租车|chū·zū·chē}{里|li}{一律|yí lǜ}{不|bù}{准|zhǔn}{抽|chōu}{烟|yān}。', wrong: ['{出租车|chū·zū·chē}{里|li}{不|bù}{准|zhǔn}{一律|yí lǜ}{抽|chōu}{烟|yān}。', '{一律|yí lǜ}{出租车|chū·zū·chē}{里|li}{抽|chōu}{烟|yān}{不|bù}{准|zhǔn}。', '{出租车|chū·zū·chē}{里|li}{抽|chōu}{烟|yān}{一律|yí lǜ}{准|zhǔn}{不|bù}。'], why: '{一律|yílǜ} + {不准|bù zhǔn} + ige.', point: 4 },
    { q: 'Hol gyakori az {一律|yílǜ}?', a: 'szabályokban, közleményekben', wrong: ['szerelmes levelekben', 'gyerekmesékben', 'kérdő mondatokban'], why: '„Kivétel nélkül" — hivatalos stílus.', point: 4 },
    { q: '„Sokan metróra váltottak, ezáltal csökkent a szennyezés."', a: '{很|hěn}{多|duō}{人|rén}{改|gǎi}{坐|zuò}{地铁|dì·tiě}，{从而|cóng ér}{减少|jiǎn shǎo}{了|le}{污染|wū·rǎn}。', wrong: ['{从而|cóng ér}{很|hěn}{多|duō}{人|rén}{改|gǎi}{坐|zuò}{地铁|dì·tiě}，{减少|jiǎn shǎo}{了|le}{污染|wū·rǎn}。', '{很|hěn}{多|duō}{人|rén}{从而|cóng ér}{改|gǎi}{坐|zuò}{地铁|dì·tiě}，{污染|wū·rǎn}{减少|jiǎn shǎo}{从而|cóng ér}。', '{很|hěn}{多|duō}{人|rén}{改|gǎi}{坐|zuò}{地铁|dì·tiě}，{减少|jiǎn shǎo}{从而|cóng ér}{了|le}{污染|wū·rǎn}。'], why: 'ok, {从而|cóng\'ér} + eredmény.', point: 5 },
    { q: 'Mit vezet be az {从而|cóng\'ér}?', a: 'az eredményt', wrong: ['az okot', 'a feltételt', 'az ellentétet'], why: '„Ezáltal, így".', point: 5 },
    { q: 'Mit jelent a {增加|zēngjiā}?', a: 'növekszik', wrong: ['csökken', 'megszűnik', 'változatlan'], why: 'Ellentéte: {减少|jiǎnshǎo}.' },
    { q: 'Mit jelent: {他把烟戒了|tā bǎ yān jiè le}。', a: 'Leszokott a dohányzásról.', wrong: ['Rágyújtott egy cigarettára.', 'Vett egy doboz cigarettát.', 'Füstös lett a kocsi.'], why: '{戒|jiè} „leszokik".' },
    { q: 'Mit jelent: {师傅|shīfu}?', a: 'mester', wrong: ['tanítvány', 'főnök', 'szomszéd'], why: 'Sofőrök, szakmunkások megszólítása.' },
    { q: 'Mit jelent: {现在是高峰时间|xiànzài shì gāofēng shíjiān}。', a: 'Most csúcsforgalom van.', wrong: ['Most éjszaka van.', 'Most ünnepnap van.', 'Most zárva vagyunk.'], why: '{高峰|gāofēng} „csúcs".' },
    { q: 'Mit jelent a {司机|sījī}?', a: 'sofőr', wrong: ['utas', 'rendőr', 'kalauz'], why: 'Taxi vagy busz vezetője.' },
    { q: 'Mit jelent: {不准停车|bù zhǔn tíng chē}。', a: 'Tilos parkolni.', wrong: ['Itt lehet parkolni.', 'Lassíts!', 'Kötelező megállni.'], why: '{不准|bù zhǔn} „tilos".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 5 · 6. LECKE — 一向 · 向来, 照样, 至今, 从此, 万一
   ════════════════════════════════════════════════════ */
{
  id: 'l76', no: 76, badge: '6', kicker: 'HSK 5 · 6. lecke', label: 'HSK 5 · 6. lecke',
  title: 'Nagymama nyolcvanéves — ha esetleg esne…',
  lead: 'Születésnapra készülsz: elmondod, mi volt mindig is így (一向 · 向来), mi folytatódik változatlanul (照样), mi tart a mai napig (至今), mitől kezdve változott meg valami (从此), és mi lesz, ha esetleg rosszul alakul (万一).',
  cando: [
    'Régóta fennálló szokásról, állapotról beszélsz: 一向 · 向来….',
    'Kifejezed, hogy valami a változás ellenére ugyanúgy folytatódik: 照样….',
    'Elmondod, mi tart a mai napig (至今), és mitől kezdve lett más valami (从此).',
    'Számolsz egy kellemetlen eshetőséggel: 万一…，就….'
  ],
  intro: [
    'Zhou Jie nagymamája — akit Anna a Holdünnepen ismert meg — nyolcvanéves lesz. A család nagy születésnapi ünnepséget rendez, és Anna is meghívást kap.',
    'Ebben a leckében az idő és az állandóság határozószóit tanulod: mi volt mindig, mi tart ma is, mi mióta van így.'
  ],
  dialogue: {
    title: 'Nyolcvanadik születésnap',
    scene: 'Csütörtök délután az iroda konyhájában. Zhou Jie és Anna.',
    lines: [
      { who: 'Zhou Jie', zh: '{下|xià}{周|zhōu}{六|liù}{是|shì}{我|wǒ}{奶奶|nǎi·nai}{八十|bā shí}{大|dà}{寿|shòu}，{你|nǐ}{一定|yí dìng}{要|yào}{来|lái}！', hu: 'Jövő szombaton lesz a nagymamám nyolcvanadik születésnapja, mindenképp gyere el!' },
      { who: 'Anna', zh: '{当然|dāng·rán}！{奶奶|nǎi·nai}{身体|shēn·tǐ}{还|hái}{那么|nà·me}{好|hǎo}{吗|ma}？', hu: 'Persze! Még mindig olyan jó egészségben van a nagymamád?' },
      { who: 'Zhou Jie', zh: '{她|tā}{身体|shēn·tǐ}{一向|yí xiàng}{很|hěn}{好|hǎo}，{现在|xiàn·zài}{照样|zhào yàng}{每天|měi tiān}{早上|zǎo·shang}{去|qù}{公园|gōng·yuán}{打|dǎ}{太极拳|tài·jí·quán}。', hu: 'Mindig is jó egészségnek örvendett, most is ugyanúgy minden reggel elmegy a parkba tajcsizni.' },
      { who: 'Anna', zh: '{真|zhēn}{了不起|liǎo·bu·qǐ}！{她|tā}{年轻|nián·qīng}{的|de}{时候|shí·hou}{做|zuò}{什么|shén·me}{工作|gōng·zuò}？', hu: 'Ez igazán nagyszerű! Mivel foglalkozott fiatalon?' },
      { who: 'Zhou Jie', zh: '{她|tā}{当|dāng}{了|le}{四十|sì shí}{年|nián}{老师|lǎo·shī}，{至今|zhì jīn}{还|hái}{有|yǒu}{学生|xué·sheng}{来|lái}{看|kàn}{她|tā}。{退休|tuì xiū}{那|nà}{年|nián}{她|tā}{开始|kāi·shǐ}{学|xué}{画|huà}{画儿|huàr}，{从此|cóng cǐ}{每天|měi tiān}{都|dōu}{画|huà}。', hu: 'Negyven évig tanított, a mai napig látogatják a régi diákjai. Abban az évben, amikor nyugdíjba ment, elkezdett festeni tanulni, és azóta minden nap fest.' },
      { who: 'Anna', zh: '{那|nà}{我|wǒ}{送|sòng}{她|tā}{一|yí}{套|tào}{画笔|huà bǐ}{吧|ba}。{生日会|shēng·rì huì}{在|zài}{哪儿|nǎr}{办|bàn}？', hu: 'Akkor egy ecsetkészletet adok neki ajándékba. Hol lesz az ünnepség?' },
      { who: 'Zhou Jie', zh: '{在|zài}{饭店|fàn diàn}{的|de}{院子|yuàn·zi}{里|li}。{不过|bú·guò}{万一|wàn yī}{下|xià}{雨|yǔ}，{就|jiù}{改|gǎi}{到|dào}{里面|lǐ·miàn}。', hu: 'Egy étterem udvarán. De ha esetleg esne, bevonulunk.' }
    ],
    notes: [
      'A {大寿|dàshòu} az idősek kerek születésnapja (60, 70, 80…); az ünnepelt neve ilyenkor {寿星|shòuxing}.',
      'Az {一套画笔|yí tào huàbǐ} „egy ecsetkészlet": a {套|tào} készletek, garnitúrák mérőszava.',
      'Az {办|bàn} itt „rendez, megtart": {生日会在哪儿办|shēngrì huì zài nǎr bàn} „hol lesz az ünnepség?".'
    ]
  },
  points: [
    {
      title: '{一向|yíxiàng} · {向来|xiànglái}', sub: 'mindig is (régóta így van)',
      pattern: 'A + {一向|yí xiàng} / {向来|xiàng lái} + állítmány',
      body: 'Azt mondja, hogy valami <b>régóta, mindig is</b> így van — szokás, tulajdonság, állapot: {她身体一向很好|tā shēntǐ yíxiàng hěn hǎo} „mindig is jó egészségnek örvendett", {他向来不喝酒|tā xiànglái bù hē jiǔ} „sosem ivott". A {向来|xiànglái} kissé írottabb, és gyakran tagadással áll. Egyszeri eseményre nem használjuk.',
      examples: [
        { zh: '{我|wǒ}{奶奶|nǎi·nai}{身体|shēn·tǐ}{一向|yí xiàng}{很|hěn}{好|hǎo}。', hu: 'A nagymamám mindig is jó egészségnek örvendett.' },
        { zh: '{他|tā}{向来|xiàng lái}{不|bù}{喜欢|xǐ·huan}{热闹|rè·nao}{的|de}{地方|dì·fang}。', hu: 'Sosem szerette a zajos, nyüzsgő helyeket.' }
      ]
    },
    {
      title: '{照样|zhàoyàng}', sub: 'ugyanúgy, továbbra is (a változás ellenére)',
      pattern: '(megváltozott körülmény)，A + {照样|zhào yàng} + ige',
      body: 'A {照样|zhàoyàng} szó szerint „a régi minta szerint": valami a körülmények változása ellenére <b>ugyanúgy folytatódik</b>: {她现在照样每天早上打太极拳|tā xiànzài zhàoyàng měitiān zǎoshang dǎ tàijíquán} „most is ugyanúgy minden reggel tajcsizik", {下雨了，他照样去跑步|xià yǔ le, tā zhàoyàng qù pǎobù} „esik, de ő ugyanúgy elmegy futni".',
      examples: [
        { zh: '{八十|bā shí}{岁|suì}{了|le}，{她|tā}{照样|zhào yàng}{每天|měi tiān}{去|qù}{公园|gōng·yuán}{打|dǎ}{太极拳|tài·jí·quán}。', hu: 'Nyolcvanéves, de ugyanúgy minden nap elmegy a parkba tajcsizni.' },
        { zh: '{下|xià}{雨|yǔ}{了|le}，{他|tā}{照样|zhào yàng}{去|qù}{跑|pǎo}{步|bù}。', hu: 'Esik, de ő ugyanúgy elmegy futni.' }
      ]
    },
    {
      title: '{至今|zhìjīn}', sub: 'a mai napig',
      pattern: 'A + {至今|zhì jīn} + ({还|hái} / {仍然|réng·rán}) + ige',
      body: 'A {至今|zhìjīn} „mostanáig, a mai napig" azt jelzi, hogy egy régen kezdődött állapot <b>ma is tart</b>: {至今还有学生来看她|zhìjīn hái yǒu xuésheng lái kàn tā} „a mai napig látogatják a diákjai", {这件事我至今还记得|zhè jiàn shì wǒ zhìjīn hái jìde} „erre a mai napig emlékszem". Mellette gyakran {还|hái} vagy {仍然|réngrán}.',
      examples: [
        { zh: '{她|tā}{当|dāng}{了|le}{四十|sì shí}{年|nián}{老师|lǎo·shī}，{至今|zhì jīn}{还|hái}{有|yǒu}{学生|xué·sheng}{来|lái}{看|kàn}{她|tā}。', hu: 'Negyven évig tanított, a mai napig látogatják a diákjai.' },
        { zh: '{第一|dì yī}{次|cì}{来|lái}{中国|Zhōng·guó}{的|de}{那|nà}{天|tiān}，{我|wǒ}{至今|zhì jīn}{还|hái}{记得|jì·de}。', hu: 'Arra a napra, amikor először jöttem Kínába, a mai napig emlékszem.' }
      ]
    },
    {
      title: '{从此|cóngcǐ}', sub: 'attól kezdve, azóta',
      pattern: 'esemény，{从此|cóng cǐ} + (új) állapot',
      body: 'A {从此|cóngcǐ} egy fordulópontra mutat vissza, <b>amelytől kezdve</b> valami másképp van: {退休那年她开始学画画儿，从此每天都画|tuìxiū nà nián tā kāishǐ xué huà huàr, cóngcǐ měitiān dōu huà} „…azóta minden nap fest", {他们从此成了好朋友|tāmen cóngcǐ chéng le hǎo péngyou} „attól kezdve jó barátok lettek". Elbeszélésben gyakori.',
      examples: [
        { zh: '{退休|tuì xiū}{以后|yǐ·hòu}{她|tā}{开始|kāi·shǐ}{学|xué}{画|huà}{画儿|huàr}，{从此|cóng cǐ}{每天|měi tiān}{都|dōu}{画|huà}。', hu: 'Nyugdíjba vonulása után elkezdett festeni, és azóta minden nap fest.' },
        { zh: '{那|nà}{次|cì}{旅行|lǚ·xíng}{以后|yǐ·hòu}，{他们|tā·men}{从此|cóng cǐ}{成|chéng}{了|le}{好|hǎo}{朋友|péng·you}。', hu: 'Attól az utazástól kezdve jó barátok lettek.' }
      ]
    },
    {
      title: '{万一|wànyī}', sub: 'ha esetleg (rossz eset)',
      pattern: '{万一|wàn yī} + kellemetlen eshetőség，({就|jiù}) + teendő · {以防万一|yǐ fáng wàn yī}',
      body: 'A {万一|wànyī} szó szerint „tízezerből egy": egy <b>nem valószínű, de kellemetlen</b> eshetőség: {万一下雨，就改到里面|wànyī xià yǔ, jiù gǎi dào lǐmiàn} „ha esetleg esne, bevonulunk". Kérdésben aggodalom: {万一迟到了怎么办|wànyī chídào le zěnme bàn} „és ha elkésünk?". Főnévként: {以防万一|yǐ fáng wànyī} „biztos, ami biztos".',
      examples: [
        { zh: '{万一|wàn yī}{下|xià}{雨|yǔ}，{生日会|shēng·rì huì}{就|jiù}{改|gǎi}{到|dào}{里面|lǐ·miàn}。', hu: 'Ha esetleg esne, az ünnepséget bent tartjuk.' },
        { zh: '{带|dài}{把|bǎ}{伞|sǎn}{吧|ba}，{以|yǐ}{防|fáng}{万一|wàn yī}。', hu: 'Vigyél esernyőt, biztos, ami biztos.' }
      ],
      mistakes: [
        { bad: '{万一|wàn yī}{明天|míng·tiān}{天气|tiān·qì}{好|hǎo}，{我们|wǒ·men}{就|jiù}{去|qù}{爬|pá}{山|shān}。', good: '{如果|rú·guǒ}{明天|míng·tiān}{天气|tiān·qì}{好|hǎo}，{我们|wǒ·men}{就|jiù}{去|qù}{爬|pá}{山|shān}。', why: 'A {万一|wànyī} kellemetlen eshetőségre vonatkozik; kívánatos feltételre {如果|rúguǒ} kell.' }
      ]
    }
  ],
  phrases: [
    { zh: '{祝|zhù}{您|nín}{福|fú}{如|rú}{东|dōng}{海|hǎi}，{寿|shòu}{比|bǐ}{南|nán}{山|shān}！', hu: 'Boldogságot, hosszú életet kívánok!' },
    { zh: '{生日|shēng·rì}{快乐|kuài·lè}！', hu: 'Boldog születésnapot!' },
    { zh: '{您|nín}{一点儿|yì diǎnr}{也|yě}{不|bú}{像|xiàng}{八十|bā shí}{岁|suì}！', hu: 'Egyáltalán nem néz ki nyolcvannak!' },
    { zh: '{以|yǐ}{防|fáng}{万一|wàn yī}。', hu: 'Biztos, ami biztos.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{一向|yí xiàng}', pinyin: 'yíxiàng', hu: 'mindig is' },
        { zh: '{向来|xiàng lái}', pinyin: 'xiànglái', hu: 'mindig is (írott)' },
        { zh: '{照样|zhào yàng}', pinyin: 'zhàoyàng', hu: 'ugyanúgy, továbbra is' },
        { zh: '{至今|zhì jīn}', pinyin: 'zhìjīn', hu: 'a mai napig' },
        { zh: '{从此|cóng cǐ}', pinyin: 'cóngcǐ', hu: 'attól kezdve, azóta' },
        { zh: '{万一|wàn yī}', pinyin: 'wànyī', hu: 'ha esetleg' },
        { zh: '{大寿|dà shòu}', pinyin: 'dàshòu', hu: 'kerek születésnap (idősé)' },
        { zh: '{退休|tuì xiū}', pinyin: 'tuìxiū', hu: 'nyugdíjba megy' },
        { zh: '{太极拳|tài·jí·quán}', pinyin: 'tàijíquán', hu: 'tajcsi' },
        { zh: '{画笔|huà bǐ}', pinyin: 'huàbǐ', hu: 'ecset' },
        { zh: '{记得|jì·de}', pinyin: 'jìde', hu: 'emlékszik' },
        { zh: '{孙子|sūn·zi}', pinyin: 'sūnzi', hu: 'unoka (fiú)' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{长寿面|cháng shòu miàn}', pinyin: 'chángshòumiàn', hu: 'hosszú élet tésztája' },
        { zh: '{祝寿|zhù shòu}', pinyin: 'zhù shòu', hu: 'születésnapot köszönt (idősnek)' },
        { zh: '{寿星|shòu·xing}', pinyin: 'shòuxing', hu: 'az ünnepelt' },
        { zh: '{寿桃|shòu táo}', pinyin: 'shòutáo', hu: 'barack alakú süti' }
      ] }
  ],
  culture: [
    { title: 'Hosszú élet tésztája', text: 'Születésnapon, főleg az idősek kerek születésnapján, {长寿面|chángshòumiàn} „hosszú élet tésztája" kerül az asztalra: a tésztaszálat nem szabad elvágni, mert a hosszú életet jelképezi. Mellé barack alakú gőzölt süteményt ({寿桃|shòutáo}) is szolgálnak fel.' },
    { title: 'Nagyszülők a családban', text: 'Kínában a nagyszülők gyakran részt vesznek az unokák nevelésében, sokszor egy háztartásban élnek a fiatalokkal. Az idősek tisztelete ({尊老|zūn lǎo}) mélyen gyökerező érték: az ünnepeken az unokák köszöntik elsőként a nagyszülőket.' }
  ],
  reading: {
    title: '{奶奶|nǎi·nai}{的|de}{八十|bā shí}{大|dà}{寿|shòu}', titleHu: 'Nagymama nyolcvanadik születésnapja',
    text: [
      { zh: '{周杰|Zhōu Jié}{的|de}{奶奶|nǎi·nai}{一向|yí xiàng}{喜欢|xǐ·huan}{热闹|rè·nao}，{所以|suǒ·yǐ}{全|quán}{家|jiā}{人|rén}{给|gěi}{她|tā}{办|bàn}{了|le}{一|yí}{个|ge}{大|dà}{生日会|shēng·rì huì}。', hu: 'Zhou Jie nagymamája mindig is szerette a vidám nyüzsgést, ezért a család nagy születésnapi ünnepséget rendezett neki.' },
      { zh: '{那|nà}{天|tiān}{来|lái}{了|le}{五十|wǔ shí}{多|duō}{个|ge}{客人|kè·rén}，{其中|qí zhōng}{有|yǒu}{十|shí}{几|jǐ}{个|ge}{是|shì}{她|tā}{以前|yǐ·qián}{的|de}{学生|xué·sheng}。', hu: 'Aznap több mint ötven vendég jött el, közülük több mint tíz a régi tanítványa volt.' },
      { zh: '{一|yí}{个|ge}{学生|xué·sheng}{说|shuō}，{奶奶|nǎi·nai}{当年|dāng nián}{的|de}{一|yí}{句|jù}{话|huà}{他|tā}{至今|zhì jīn}{还|hái}{记得|jì·de}，{从此|cóng cǐ}{他|tā}{爱|ài}{上|shang}{了|le}{读|dú}{书|shū}。', hu: 'Az egyik diák elmondta, hogy a nagymama egyik akkori mondatára a mai napig emlékszik — attól kezdve szerette meg az olvasást.', par: true },
      { zh: '{奶奶|nǎi·nai}{听|tīng}{了|le}{很|hěn}{感动|gǎn·dòng}。{虽然|suī·rán}{八十|bā shí}{岁|suì}{了|le}，{她|tā}{照样|zhào yàng}{和|hé}{大家|dà·jiā}{一起|yì·qǐ}{唱|chàng}{歌|gē}{跳|tiào}{舞|wǔ}。', hu: 'A nagymamát ez nagyon meghatotta. Bár nyolcvanéves, ugyanúgy együtt énekelt és táncolt mindenkivel.' },
      { zh: '{那|nà}{天|tiān}{天气|tiān·qì}{很|hěn}{好|hǎo}，{大家|dà·jiā}{准备|zhǔn·bèi}{的|de}{伞|sǎn}{一|yì}{把|bǎ}{也|yě}{没|méi}{用|yòng}{上|shang}。', hu: 'Aznap szép idő volt, a „biztos, ami biztos" esernyőkre egyáltalán nem volt szükség.', par: true }
    ],
    words: [ { zh: '{当年|dāng nián}', hu: 'abban az időben, akkoriban' } ],
    questions: [
      { q: 'Miért rendeztek nagy ünnepséget?', a: 'a nagymama mindig szerette a nyüzsgést', wrong: ['a nagymama kérte', 'a cég fizette', 'Anna javasolta'], why: '{奶奶一向喜欢热闹|nǎinai yíxiàng xǐhuan rènao}.' },
      { q: 'Hány régi diák jött el?', a: 'több mint tíz', wrong: ['egy sem', 'pontosan öt', 'mind az ötven vendég'], why: '{其中有十几个是她以前的学生|qízhōng yǒu shí jǐ ge shì tā yǐqián de xuésheng}.' },
      { q: 'Mit mesélt az egyik diák?', a: 'a nagymama egy mondata miatt szerette meg az olvasást', wrong: ['a nagymama sokszor megszidta', 'ő is tanár lett', 'elveszített egy könyvet'], why: '{从此他爱上了读书|cóngcǐ tā ài shang le dú shū}.' },
      { q: 'Kellett esernyő?', a: 'nem, szép idő volt', wrong: ['igen, egész nap esett', 'csak este', 'csak a nagymamának'], why: '{伞一把也没用上|sǎn yì bǎ yě méi yòng shang}.' }
    ]
  },
  quiz: [
    { q: '„A nagymamám mindig is jó egészségnek örvendett."', a: '{我|wǒ}{奶奶|nǎi·nai}{身体|shēn·tǐ}{一向|yí xiàng}{很|hěn}{好|hǎo}。', wrong: ['{我|wǒ}{奶奶|nǎi·nai}{身体|shēn·tǐ}{很|hěn}{好|hǎo}{一向|yí xiàng}。', '{一向|yí xiàng}{我|wǒ}{奶奶|nǎi·nai}{很|hěn}{身体|shēn·tǐ}{好|hǎo}。', '{我|wǒ}{奶奶|nǎi·nai}{一向|yí xiàng}{身体|shēn·tǐ}{好|hǎo}{很|hěn}。'], why: 'A + {一向|yíxiàng} + állítmány.', point: 1 },
    { q: 'Mire NEM használjuk az {一向|yíxiàng}-t?', a: 'egyszeri eseményre', wrong: ['régi szokásra', 'tartós tulajdonságra', 'állandó állapotra'], why: '„Mindig is" — tartós dolgokra.', point: 1 },
    { q: '„Esik, de ő ugyanúgy elmegy futni."', a: '{下|xià}{雨|yǔ}{了|le}，{他|tā}{照样|zhào yàng}{去|qù}{跑|pǎo}{步|bù}。', wrong: ['{下|xià}{雨|yǔ}{了|le}，{他|tā}{去|qù}{跑|pǎo}{步|bù}{照样|zhào yàng}。', '{照样|zhào yàng}{下|xià}{雨|yǔ}{了|le}，{他|tā}{不|bú}{去|qù}{跑|pǎo}{步|bù}。', '{下|xià}{雨|yǔ}{照样|zhào yàng}{了|le}，{跑|pǎo}{步|bù}{他|tā}{去|qù}。'], why: '(változás), A + {照样|zhàoyàng} + ige.', point: 2 },
    { q: 'Mit fejez ki a {照样|zhàoyàng}?', a: 'változatlan folytatást', wrong: ['hirtelen változást', 'egy feltételt', 'egy tiltást'], why: '„A régi minta szerint".', point: 2 },
    { q: '„Erre a mai napig emlékszem."', a: '{这|zhè}{件|jiàn}{事|shì}{我|wǒ}{至今|zhì jīn}{还|hái}{记得|jì·de}。', wrong: ['{这|zhè}{件|jiàn}{事|shì}{我|wǒ}{还|hái}{记得|jì·de}{至今|zhì jīn}。', '{至今|zhì jīn}{这|zhè}{件|jiàn}{事|shì}{记得|jì·de}{还|hái}{我|wǒ}。', '{这|zhè}{件|jiàn}{事|shì}{从此|cóng cǐ}{我|wǒ}{还|hái}{记得|jì·de}。'], why: 'A + {至今|zhìjīn} + {还|hái} + ige.', point: 3 },
    { q: 'Mit jelent: {至今还有学生来看她|zhìjīn hái yǒu xuésheng lái kàn tā}。', a: 'A mai napig látogatják a diákjai.', wrong: ['Ma látogatták meg először a diákjai.', 'A diákjai már nem látogatják.', 'Holnap jönnek a diákjai.'], why: '{至今|zhìjīn} „a mai napig".', point: 3 },
    { q: '„Attól kezdve jó barátok lettek."', a: '{他们|tā·men}{从此|cóng cǐ}{成|chéng}{了|le}{好|hǎo}{朋友|péng·you}。', wrong: ['{他们|tā·men}{成|chéng}{了|le}{从此|cóng cǐ}{好|hǎo}{朋友|péng·you}。', '{从此|cóng cǐ}{好|hǎo}{朋友|péng·you}{他们|tā·men}{了|le}{成|chéng}。', '{他们|tā·men}{好|hǎo}{朋友|péng·you}{从此|cóng cǐ}{成|chéng}{了|le}。'], why: '{从此|cóngcǐ} + új állapot.', point: 4 },
    { q: 'Mire mutat vissza a {从此|cóngcǐ}?', a: 'egy fordulópontra', wrong: ['a jövő egy napjára', 'egy helyre', 'egy személyre'], why: '„Attól kezdve".', point: 4 },
    { q: '„Ha esetleg esne, bent tartjuk az ünnepséget."', a: '{万一|wàn yī}{下|xià}{雨|yǔ}，{生日会|shēng·rì huì}{就|jiù}{在|zài}{里面|lǐ·miàn}{办|bàn}。', wrong: ['{万一|wàn yī}{下|xià}{雨|yǔ}，{生日会|shēng·rì huì}{就|jiù}{在|zài}{外面|wài·miàn}{办|bàn}{吧|ba}，{太|tài}{好|hǎo}{了|le}。', '{下|xià}{雨|yǔ}{万一|wàn yī}{就|jiù}，{生日会|shēng·rì huì}{在|zài}{里面|lǐ·miàn}{办|bàn}。', '{生日会|shēng·rì huì}{万一|wàn yī}{就|jiù}{下|xià}{雨|yǔ}{在|zài}{里面|lǐ·miàn}{办|bàn}。'], why: '{万一|wànyī} + eshetőség, {就|jiù} + teendő.', point: 5 },
    { q: 'Melyik mondat helyes?', a: '{如果|rú·guǒ}{明天|míng·tiān}{天气|tiān·qì}{好|hǎo}，{我们|wǒ·men}{就|jiù}{去|qù}{爬|pá}{山|shān}。', wrong: ['{万一|wàn yī}{明天|míng·tiān}{天气|tiān·qì}{好|hǎo}，{我们|wǒ·men}{就|jiù}{去|qù}{爬|pá}{山|shān}。', '{万一|wàn yī}{明天|míng·tiān}{天气|tiān·qì}{好|hǎo}{极|jí}{了|le}，{太|tài}{棒|bàng}{了|le}。', '{明天|míng·tiān}{万一|wàn yī}{好|hǎo}{天气|tiān·qì}，{爬|pá}{山|shān}{就|jiù}{去|qù}。'], why: 'Kívánatos feltétel: {如果|rúguǒ}; a {万一|wànyī} rossz eshetőségre.', point: 5 },
    { q: 'Mit jelent: {以防万一|yǐ fáng wànyī}。', a: 'Biztos, ami biztos.', wrong: ['Ezerből egy.', 'Soha többé.', 'Mindenki egyért.'], why: 'Óvatossági fordulat.' },
    { q: 'Mit jelent a {退休|tuìxiū}?', a: 'nyugdíjba megy', wrong: ['felmond', 'előléptetik', 'szabadságra megy'], why: '{退休那年|tuìxiū nà nián} „a nyugdíjba vonulás évében".' },
    { q: 'Mit jelent a {大寿|dàshòu}?', a: 'kerek születésnap', wrong: ['esküvő', 'temetés', 'diplomaosztó'], why: '{八十大寿|bāshí dàshòu} „nyolcvanadik születésnap".' },
    { q: 'Mit jelent: {您一点儿也不像八十岁|nín yìdiǎnr yě bú xiàng bāshí suì}！', a: 'Egyáltalán nem néz ki nyolcvannak!', wrong: ['Ön nem nyolcvanéves.', 'Ön nyolcvanévesnek látszik.', 'Nem tudom, hány éves.'], why: 'Udvarias bók.' },
    { q: 'Mit jelent a {记得|jìde}?', a: 'emlékszik', wrong: ['elfelejt', 'feljegyez', 'megtanul'], why: '{我至今还记得|wǒ zhìjīn hái jìde}.' },
    { q: 'Mit jelent: {长寿面|chángshòumiàn}?', a: 'hosszú élet tésztája', wrong: ['születésnapi torta', 'rizsgombóc', 'holdsütemény'], why: 'A szálat nem szabad elvágni.' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 5 · 7. LECKE — 凡是, 所谓, 各自, 彼此, 纷纷
   ════════════════════════════════════════════════════ */
{
  id: 'l77', no: 77, badge: '7', kicker: 'HSK 5 · 7. lecke', label: 'HSK 5 · 7. lecke',
  title: 'A tavaszi ünnep — mindenki, aki betér hozzánk…',
  lead: 'Kínai családnál ünnepled a holdújévet: kivétel nélküli szabályt mondasz (凡是…都…), megmagyarázol egy fogalmat (所谓…就是…), elmondod, ki-ki mit csinál (各自), mit tesznek egymásért (彼此), és mi történik sokfelől, egymás után (纷纷).',
  cando: [
    'Mindenkire érvényes szabályt mondasz: 凡是…，都….',
    'Megmagyarázol egy kifejezést: 所谓 A，就是 B.',
    'Elmondod, ki-ki mit csinál (各自), és mit tesznek egymással (彼此).',
    'Leírod, hogy sokan, egymás után tesznek valamit: 纷纷….'
  ],
  intro: [
    'Lin Jing meghívja Annát a szüleihez Suzhouba a tavaszi ünnepre. A holdújév előestéjén a nagy családi vacsora, a „holdújévi lakoma" mellett Lin Jing apja és Lin Jing magyarázza el a szokásokat.',
    'Ebben a leckében a szokások és fogalmak magyarázatának nyelvét tanulod: hogyan mondod el, mi mindenkire érvényes, mit jelent egy kifejezés, és mit tesznek az emberek egymásért.'
  ],
  dialogue: {
    title: 'Holdújévi lakoma',
    scene: 'A holdújév előestéje Lin Jing szüleinél, Suzhouban. Lin Jing apja, Lin Jing és Anna.',
    lines: [
      { who: 'Lin apuka', zh: '{安娜|Ān·nà}，{欢迎|huān·yíng}{你|nǐ}{来|lái}{我们|wǒ·men}{家|jiā}{过|guò}{年|nián}！{凡是|fán shì}{来|lái}{我|wǒ}{家|jiā}{的|de}{客人|kè·rén}，{都|dōu}{要|yào}{先|xiān}{喝|hē}{一|yì}{杯|bēi}{我们|wǒ·men}{自己|zì·jǐ}{做|zuò}{的|de}{米酒|mǐ jiǔ}。', hu: 'Anna, isten hozott nálunk az ünnepre! Aki csak betér hozzánk, először megiszik egy pohár házi rizsbort.' },
      { who: 'Anna', zh: '{谢谢|xiè·xie}{叔叔|shū·shu}！{我|wǒ}{早|zǎo}{就|jiù}{听|tīng}{说|shuō}{过|guo}“{年夜饭|nián yè fàn}”，{今天|jīn·tiān}{终于|zhōng·yú}{吃|chī}{到|dào}{了|le}。', hu: 'Köszönöm, bácsi! Régóta hallok a „holdújévi lakomáról", ma végre megkóstolhatom.' },
      { who: 'Lin Jing', zh: '{所谓|suǒ wèi}“{年夜饭|nián yè fàn}”，{就|jiù}{是|shì}{除夕|chú xī}{晚上|wǎn·shang}{全|quán}{家|jiā}{人|rén}{一起|yì·qǐ}{吃|chī}{的|de}{饭|fàn}。', hu: 'A „holdújévi lakoma" az a vacsora, amit a holdújév előestéjén az egész család együtt eszik.' },
      { who: 'Anna', zh: '{这|zhè}{条|tiáo}{鱼|yú}{为什么|wèi shén·me}{不|bù}{吃|chī}{完|wán}？', hu: 'Ezt a halat miért nem esszük meg egészen?' },
      { who: 'Lin Jing', zh: '“{鱼|yú}”{和|hé}“{余|yú}”{同|tóng}{音|yīn}，{留|liú}{一点儿|yì diǎnr}{代表|dài biǎo}“{年年|nián nián}{有|yǒu}{余|yú}”。{吃|chī}{完|wán}{饭|fàn}，{大家|dà·jiā}{还|hái}{要|yào}{彼此|bǐ cǐ}{说|shuō}{几|jǐ}{句|jù}{吉利|jí lì}{话|huà}。', hu: 'A „hal" és a „többlet" szó ugyanúgy hangzik; ha hagyunk belőle, az azt jelenti: „minden évben jusson bőven". Vacsora után pedig egymásnak mondunk néhány jókívánságot.' },
      { who: 'Lin apuka', zh: '{然后|rán·hòu}{大家|dà·jiā}{各自|gè zì}{给|gěi}{孩子|hái·zi}{们|men}{发|fā}{红包|hóng bāo}。{安娜|Ān·nà}，{这|zhè}{个|ge}{是|shì}{给|gěi}{你|nǐ}{的|de}！', hu: 'Aztán ki-ki piros borítékot ad a gyerekeknek. Anna, ez a tiéd!' },
      { who: 'Lin Jing', zh: '{你|nǐ}{听|tīng}，{十二|shí èr}{点|diǎn}{了|le}！{邻居|lín·jū}{们|men}{纷纷|fēn fēn}{走|zǒu}{出|chū}{门|mén}{去|qù}{看|kàn}{烟花|yān huā}{了|le}。', hu: 'Hallod? Éjfél van! A szomszédok sorra kijönnek tűzijátékot nézni.' }
    ],
    notes: [
      'A {除夕|chúxī} a kínai holdújév előestéje (a holdnaptár szerinti év utolsó napja, nem december 31.), a {年夜饭|niányèfàn} az aznap esti holdújévi családi lakoma.',
      'Az {年年有余|niánnián yǒu yú} „minden évben jusson bőven" jókívánság: a {鱼|yú} „hal" és a {余|yú} „többlet" egyforma kiejtésű.',
      'A {吉利话|jílì huà} „szerencsét hozó szavak, jókívánságok".'
    ]
  },
  points: [
    {
      title: '{凡是|fánshì} … {都|dōu} …', sub: 'minden, ami / aki … (kivétel nélkül)',
      pattern: '{凡是|fán shì} + (jelző +) főnév，{都|dōu} + ige',
      body: 'A {凡是|fánshì} egy egész csoportot fog át, és kijelenti, hogy <b>mindegyik tagjára</b> igaz valami: {凡是来我家的客人，都要先喝一杯米酒|fánshì lái wǒ jiā de kèrén, dōu yào xiān hē yì bēi mǐjiǔ} „aki csak betér hozzánk, először megiszik egy pohár rizsbort". A második részben szinte mindig ott a {都|dōu}.',
      examples: [
        { zh: '{凡是|fán shì}{来|lái}{我|wǒ}{家|jiā}{的|de}{客人|kè·rén}，{都|dōu}{要|yào}{喝|hē}{一|yì}{杯|bēi}{米酒|mǐ jiǔ}。', hu: 'Aki csak betér hozzánk, megiszik egy pohár rizsbort.' },
        { zh: '{凡是|fán shì}{学|xué}{过|guo}{汉语|Hàn·yǔ}{的|de}{人|rén}，{都|dōu}{知道|zhī·dào}{声调|shēng diào}{很|hěn}{重要|zhòng·yào}。', hu: 'Aki valaha tanult kínaiul, mind tudja, hogy a tónusok nagyon fontosak.' }
      ],
      mistakes: [
        { bad: '{凡是|fán shì}{来|lái}{的|de}{人|rén}{要|yào}{签|qiān}{名|míng}。', good: '{凡是|fán shì}{来|lái}{的|de}{人|rén}{都|dōu}{要|yào}{签|qiān}{名|míng}。', why: 'A {凡是|fánshì} után a második részben {都|dōu} kell.' }
      ]
    },
    {
      title: '{所谓|suǒwèi}', sub: 'az úgynevezett …; amit … -nak hívnak',
      pattern: '{所谓|suǒ wèi} + A，{就|jiù}{是|shì} + magyarázat · {所谓|suǒ wèi}{的|de} + A',
      body: '<b>1. Fogalom magyarázata:</b> {所谓“年夜饭”，就是除夕晚上全家人一起吃的饭|suǒwèi „niányèfàn", jiù shì chúxī wǎnshang quán jiā rén yìqǐ chī de fàn} „a holdújévi lakoma az a vacsora, amit…". <b>2. Kétkedés:</b> {所谓的专家|suǒwèi de zhuānjiā} „az úgynevezett szakértő" — azt jelzi, hogy a beszélő nem hiszi el egészen a címkét.',
      examples: [
        { zh: '{所谓|suǒ wèi}“{年夜饭|nián yè fàn}”，{就|jiù}{是|shì}{除夕|chú xī}{晚上|wǎn·shang}{全|quán}{家|jiā}{人|rén}{一起|yì·qǐ}{吃|chī}{的|de}{饭|fàn}。', hu: 'A „holdújévi lakoma" az a vacsora, amit a holdújév előestéjén az egész család együtt eszik.' },
        { zh: '{他|tā}{这|zhè}{个|ge}{所谓|suǒ wèi}{的|de}{好|hǎo}{办法|bàn·fǎ}，{其实|qí shí}{一点儿|yì diǎnr}{用|yòng}{也|yě}{没有|méi·yǒu}。', hu: 'Ez az úgynevezett jó módszere valójában semmit sem ér.' }
      ]
    },
    {
      title: '{各自|gèzì}', sub: 'ki-ki a maga …; külön-külön',
      pattern: '(többes alany) + {各自|gè zì} + ige',
      body: 'Az {各自|gèzì} azt mondja, hogy egy csoport tagjai <b>külön-külön, mindegyik a sajátját</b> csinálja: {大家各自给孩子们发红包|dàjiā gèzì gěi háizimen fā hóngbāo} „ki-ki piros borítékot ad a gyerekeknek", {吃完饭，大家各自回家了|chī wán fàn, dàjiā gèzì huí jiā le} „vacsora után mindenki hazament a maga útján". Főnév előtt is állhat: {各自的想法|gèzì de xiǎngfǎ} „ki-ki saját elképzelése".',
      examples: [
        { zh: '{吃|chī}{完|wán}{饭|fàn}，{大家|dà·jiā}{各自|gè zì}{给|gěi}{孩子|hái·zi}{们|men}{发|fā}{红包|hóng bāo}。', hu: 'Vacsora után ki-ki piros borítékot ad a gyerekeknek.' },
        { zh: '{会|huì}{后|hòu}{大家|dà·jiā}{各自|gè zì}{回|huí}{到|dào}{了|le}{办公室|bàn gōng shì}。', hu: 'Az értekezlet után mindenki visszament a saját irodájába.' }
      ]
    },
    {
      title: '{彼此|bǐcǐ}', sub: 'egymás; kölcsönösen',
      pattern: '(többes alany) + {彼此|bǐ cǐ} + ige · {彼此|bǐ cǐ}{的|de} + főnév',
      body: 'A {彼此|bǐcǐ} „ez és az", azaz <b>egymás</b>: {大家彼此说几句吉利话|dàjiā bǐcǐ shuō jǐ jù jílì huà} „egymásnak mondunk jókívánságokat", {我们彼此很了解|wǒmen bǐcǐ hěn liǎojiě} „jól ismerjük egymást". A HSK 3-ban tanult {互相|hùxiāng} csak határozószó, a {彼此|bǐcǐ} névmásként is állhat: {彼此的关系|bǐcǐ de guānxi} „egymáshoz való viszonyuk". A {彼此彼此|bǐcǐ bǐcǐ} „ugyanúgy, kölcsönösen" — szerény válasz bókra.',
      tables: [
        { caption: 'Egymás',
          head: ['', 'Szófaj', 'Példa'],
          rows: [
            ['{互相|hù xiāng}', 'csak határozószó', '{互相|hù xiāng}{帮助|bāng·zhù}'],
            ['{彼此|bǐ cǐ}', 'határozó és névmás', '{彼此|bǐ cǐ}{帮助|bāng·zhù} · {彼此|bǐ cǐ}{的|de}{关系|guān·xi}']
          ] }
      ],
      examples: [
        { zh: '{大家|dà·jiā}{彼此|bǐ cǐ}{说|shuō}{几|jǐ}{句|jù}{吉利|jí lì}{话|huà}。', hu: 'Mindenki mond egymásnak néhány jókívánságot.' },
        { zh: '{我们|wǒ·men}{认识|rèn·shi}{很|hěn}{多|duō}{年|nián}{了|le}，{彼此|bǐ cǐ}{都|dōu}{很|hěn}{了解|liǎo·jiě}。', hu: 'Sok éve ismerjük egymást, jól ismerjük egymást.' }
      ]
    },
    {
      title: '{纷纷|fēnfēn}', sub: 'sorra, egymás után, sokfelől',
      pattern: '(többes alany) + {纷纷|fēn fēn} + ige',
      body: 'A {纷纷|fēnfēn} azt írja le, hogy <b>sokan, egymás után</b> tesznek valamit, vagy sok dolog sorra történik: {邻居们纷纷走出门去看烟花|línjūmen fēnfēn zǒu chū mén qù kàn yānhuā} „a szomszédok sorra kijönnek tűzijátékot nézni", {树叶纷纷落下|shùyè fēnfēn luò xià} „hullanak a falevelek". Az alany mindig többes: egyetlen személyről nem mondjuk.',
      examples: [
        { zh: '{十二|shí èr}{点|diǎn}{了|le}，{邻居|lín·jū}{们|men}{纷纷|fēn fēn}{走|zǒu}{出|chū}{门|mén}{去|qù}{看|kàn}{烟花|yān huā}。', hu: 'Éjfél van, a szomszédok sorra kijönnek tűzijátékot nézni.' },
        { zh: '{听|tīng}{了|le}{这|zhè}{个|ge}{消息|xiāo·xi}，{大家|dà·jiā}{纷纷|fēn fēn}{给|gěi}{她|tā}{发|fā}{短信|duǎn·xìn}。', hu: 'A hír hallatán sorra írtak neki üzenetet.' }
      ],
      mistakes: [
        { bad: '{他|tā}{纷纷|fēn fēn}{走|zǒu}{出|chū}{了|le}{门|mén}。', good: '{大家|dà·jiā}{纷纷|fēn fēn}{走|zǒu}{出|chū}{了|le}{门|mén}。', why: 'A {纷纷|fēnfēn} többes alanyt kíván.' }
      ]
    }
  ],
  phrases: [
    { zh: '{过|guò}{年|nián}{好|hǎo}！', hu: 'Boldog ünnepeket!' },
    { zh: '{恭喜|gōng·xǐ}{发财|fā cái}！', hu: 'Bőséget, gazdagságot!' },
    { zh: '{年年|nián nián}{有|yǒu}{余|yú}！', hu: 'Minden évben jusson bőven!' },
    { zh: '{身体|shēn·tǐ}{健康|jiàn kāng}，{万事|wàn shì}{如意|rú yì}！', hu: 'Jó egészséget, minden jót!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{凡是|fán shì}', pinyin: 'fánshì', hu: 'minden (ami, aki)' },
        { zh: '{所谓|suǒ wèi}', pinyin: 'suǒwèi', hu: 'úgynevezett' },
        { zh: '{各自|gè zì}', pinyin: 'gèzì', hu: 'ki-ki a maga' },
        { zh: '{彼此|bǐ cǐ}', pinyin: 'bǐcǐ', hu: 'egymás' },
        { zh: '{纷纷|fēn fēn}', pinyin: 'fēnfēn', hu: 'sorra, egymás után' },
        { zh: '{除夕|chú xī}', pinyin: 'chúxī', hu: 'a holdújév előestéje' },
        { zh: '{年夜饭|nián yè fàn}', pinyin: 'niányèfàn', hu: 'holdújévi családi lakoma' },
        { zh: '{烟花|yān huā}', pinyin: 'yānhuā', hu: 'tűzijáték' },
        { zh: '{吉利|jí lì}', pinyin: 'jílì', hu: 'szerencsés, szerencsét hozó' },
        { zh: '{代表|dài biǎo}', pinyin: 'dàibiǎo', hu: 'jelképez; képviselő' },
        { zh: '{邻居|lín·jū}', pinyin: 'línjū', hu: 'szomszéd' },
        { zh: '{米酒|mǐ jiǔ}', pinyin: 'mǐjiǔ', hu: 'rizsbor' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{春联|chūn lián}', pinyin: 'chūnlián', hu: 'tavaszi szerencsefelirat (ajtón)' },
        { zh: '{守岁|shǒu suì}', pinyin: 'shǒu suì', hu: 'virraszt a holdújév előestéjén' },
        { zh: '{拜年|bài nián}', pinyin: 'bài nián', hu: 'újévi jókívánságot mond' },
        { zh: '{同音|tóng yīn}', pinyin: 'tóngyīn', hu: 'azonos hangzású' }
      ] }
  ],
  culture: [
    { title: 'A legnagyobb hazautazás', text: 'A tavaszi ünnep előtti hetekben százmilliók utaznak haza a családjukhoz: ez a {春运|chūnyùn} „tavaszi utazási időszak", a világ legnagyobb éves népmozgása. A vonatjegyekért hetekkel előre versenyt futnak, mert a holdújévi lakomáról senki sem akar lemaradni.' },
    { title: 'Fejjel lefelé a szerencse', text: 'Az ajtókra piros papíron jókívánságpárok ({春联|chūnlián}) kerülnek, és gyakran a {福|fú} „szerencse" írásjegy is — sokszor fejjel lefelé. A „fordítva van" ({倒|dào}) ugyanis úgy hangzik, mint a „megérkezett" ({到|dào}): {福到了|fú dào le} „megérkezett a szerencse".' }
  ],
  reading: {
    title: '{在|zài}{苏州|Sū·zhōu}{过|guò}{年|nián}', titleHu: 'Ünnep Suzhouban',
    text: [
      { zh: '{今年|jīn·nián}{春节|chūn jié}，{安娜|Ān·nà}{跟|gēn}{林静|Lín Jìng}{回|huí}{了|le}{她|tā}{的|de}{老家|lǎo jiā}{苏州|Sū·zhōu}。', hu: 'Idén a tavaszi ünnepre Anna Lin Jinggel hazautazott Lin Jing szülővárosába, Suzhouba.' },
      { zh: '{凡是|fán shì}{林|Lín}{家|jiā}{的|de}{亲戚|qīn·qi}，{除夕|chú xī}{那|nà}{天|tiān}{都|dōu}{从|cóng}{各|gè}{地|dì}{回|huí}{来|lái}{吃|chī}{年夜饭|nián yè fàn}。', hu: 'Lin Jing családjának minden tagja hazajött a holdújév előestéjén a lakomára, az ország minden részéből.' },
      { zh: '{饭|fàn}{桌|zhuō}{上|shang}{有|yǒu}{十|shí}{几|jǐ}{道|dào}{菜|cài}，{每|měi}{道|dào}{菜|cài}{都|dōu}{有|yǒu}{一|yí}{个|ge}{吉利|jí lì}{的|de}{名字|míng·zi}。', hu: 'Az asztalon több mint tíz fogás volt, mindegyiknek szerencsét hozó neve.', par: true },
      { zh: '{吃|chī}{完|wán}{饭|fàn}，{大家|dà·jiā}{彼此|bǐ cǐ}{拜|bài}{年|nián}，{长辈|zhǎng bèi}{们|men}{各自|gè zì}{给|gěi}{孩子|hái·zi}{们|men}{红包|hóng bāo}。', hu: 'Vacsora után egymásnak kívántak boldog új évet, az idősebbek pedig ki-ki piros borítékot adtak a gyerekeknek.' },
      { zh: '{半夜|bàn yè}{十二|shí èr}{点|diǎn}，{人们|rén·men}{纷纷|fēn fēn}{走|zǒu}{到|dào}{河|hé}{边|biān}{看|kàn}{烟花|yān huā}。{安娜|Ān·nà}{说|shuō}，{这|zhè}{是|shì}{她|tā}{过|guò}{得|de}{最|zuì}{热闹|rè·nao}{的|de}{一|yí}{个|ge}{新年|xīn nián}。', hu: 'Éjfélkor az emberek sorra kimentek a folyópartra tűzijátékot nézni. Anna azt mondta, ez volt élete legvidámabb újéve.', par: true }
    ],
    words: [ { zh: '{长辈|zhǎng bèi}', hu: 'idősebb rokon' } ],
    questions: [
      { q: 'Hol töltötte Anna a tavaszi ünnepet?', a: 'Suzhouban, Lin Jing családjánál', wrong: ['Sanghajban, egyedül', 'Pekingben, Wang Mingnél', 'Budapesten, a családjánál'], why: '{回了她的老家苏州|huí le tā de lǎojiā Sūzhōu}.' },
      { q: 'Kik jöttek haza a lakomára?', a: 'a család minden tagja', wrong: ['csak a szülők', 'csak a gyerekek', 'a szomszédok'], why: '{凡是林家的亲戚|fánshì Lín jiā de qīnqi}…{都|dōu}…{回来|huílai}.' },
      { q: 'Mi volt különleges a fogásokban?', a: 'mindegyiknek szerencsét hozó neve volt', wrong: ['mind nagyon csípős volt', 'mind hal volt', 'mind Annának készült'], why: '{每道菜都有一个吉利的名字|měi dào cài dōu yǒu yí ge jílì de míngzi}.' },
      { q: 'Mit csináltak éjfélkor?', a: 'kimentek tűzijátékot nézni', wrong: ['lefeküdtek aludni', 'gombócot főztek', 'elutaztak'], why: '{人们纷纷走到河边看烟花|rénmen fēnfēn zǒu dào hé biān kàn yānhuā}.' }
    ]
  },
  quiz: [
    { q: '„Aki csak betér hozzánk, megiszik egy pohár rizsbort."', a: '{凡是|fán shì}{来|lái}{我|wǒ}{家|jiā}{的|de}{客人|kè·rén}，{都|dōu}{要|yào}{喝|hē}{一|yì}{杯|bēi}{米酒|mǐ jiǔ}。', wrong: ['{凡是|fán shì}{来|lái}{我|wǒ}{家|jiā}{的|de}{客人|kè·rén}，{要|yào}{喝|hē}{都|dōu}{一|yì}{杯|bēi}{米酒|mǐ jiǔ}。', '{来|lái}{我|wǒ}{家|jiā}{凡是|fán shì}{的|de}{客人|kè·rén}，{一|yì}{杯|bēi}{都|dōu}{喝|hē}{米酒|mǐ jiǔ}。', '{都|dōu}{来|lái}{我|wǒ}{家|jiā}{的|de}{客人|kè·rén}，{凡是|fán shì}{喝|hē}{一|yì}{杯|bēi}{米酒|mǐ jiǔ}。'], why: '{凡是|fánshì} …, {都|dōu} ….', point: 1 },
    { q: 'Mi kell a {凡是|fánshì} mondatának második részébe?', a: '{都|dōu}', wrong: ['{才|cái}', '{却|què}', '{吗|ma}'], why: '„Mind, kivétel nélkül".', point: 1 },
    { q: '„A holdújévi lakoma az a vacsora, amit az egész család együtt eszik."', a: '{所谓|suǒ wèi}“{年夜饭|nián yè fàn}”，{就|jiù}{是|shì}{全|quán}{家|jiā}{人|rén}{一起|yì·qǐ}{吃|chī}{的|de}{饭|fàn}。', wrong: ['“{年夜饭|nián yè fàn}”{所谓|suǒ wèi}，{是|shì}{就|jiù}{全|quán}{家|jiā}{人|rén}{一起|yì·qǐ}{吃|chī}{的|de}{饭|fàn}。', '{所谓|suǒ wèi}{全|quán}{家|jiā}{人|rén}{一起|yì·qǐ}{吃|chī}{的|de}{饭|fàn}{就|jiù}{是|shì}“{年夜饭|nián yè fàn}”{吗|ma}。', '“{年夜饭|nián yè fàn}”{就|jiù}{所谓|suǒ wèi}{全|quán}{家|jiā}{人|rén}{一起|yì·qǐ}{吃|chī}{饭|fàn}{的|de}。'], why: '{所谓|suǒwèi} A, {就是|jiù shì} B.', point: 2 },
    { q: 'Mit sugall: {他所谓的好办法|tā suǒwèi de hǎo bànfǎ}?', a: 'kétkedést', wrong: ['őszinte dicséretet', 'pontos meghatározást', 'udvarias kérést'], why: '„Az úgynevezett…".', point: 2 },
    { q: '„Vacsora után ki-ki piros borítékot ad a gyerekeknek."', a: '{吃|chī}{完|wán}{饭|fàn}，{大家|dà·jiā}{各自|gè zì}{给|gěi}{孩子|hái·zi}{们|men}{发|fā}{红包|hóng bāo}。', wrong: ['{吃|chī}{完|wán}{饭|fàn}，{各自|gè zì}{大家|dà·jiā}{发|fā}{孩子|hái·zi}{们|men}{给|gěi}{红包|hóng bāo}。', '{吃|chī}{完|wán}{饭|fàn}，{大家|dà·jiā}{给|gěi}{孩子|hái·zi}{们|men}{各自|gè zì}{的|de}{发|fā}{红包|hóng bāo}{了|le}{吗|ma}。', '{各自|gè zì}{吃|chī}{完|wán}{饭|fàn}{大家|dà·jiā}，{红包|hóng bāo}{给|gěi}{发|fā}{孩子|hái·zi}{们|men}。'], why: 'Többes alany + {各自|gèzì} + ige.', point: 3 },
    { q: 'Mit jelent az {各自|gèzì}?', a: 'ki-ki a maga', wrong: ['mind együtt', 'senki sem', 'egymásnak'], why: '{各自回家|gèzì huí jiā} „mindenki hazament a maga útján".', point: 3 },
    { q: '„Jól ismerjük egymást."', a: '{我们|wǒ·men}{彼此|bǐ cǐ}{很|hěn}{了解|liǎo·jiě}。', wrong: ['{我们|wǒ·men}{很|hěn}{了解|liǎo·jiě}{彼此|bǐ cǐ}{了|le}{吗|ma}。', '{彼此|bǐ cǐ}{我们|wǒ·men}{了解|liǎo·jiě}{很|hěn}。', '{我们|wǒ·men}{了解|liǎo·jiě}{很|hěn}{彼此|bǐ cǐ}。'], why: 'Többes alany + {彼此|bǐcǐ} + állítmány.', point: 4 },
    { q: 'Miben más a {彼此|bǐcǐ}, mint a {互相|hùxiāng}?', a: 'névmásként is állhat', wrong: ['csak egy emberre vonatkozik', 'csak kérdésben áll', 'csak tagadásban áll'], why: '{彼此的关系|bǐcǐ de guānxi} — {互相|hùxiāng}-gal nem megy.', point: 4 },
    { q: '„Éjfélkor a szomszédok sorra kijöttek tűzijátékot nézni."', a: '{半夜|bàn yè}{十二|shí èr}{点|diǎn}，{邻居|lín·jū}{们|men}{纷纷|fēn fēn}{出|chū}{来|lái}{看|kàn}{烟花|yān huā}。', wrong: ['{半夜|bàn yè}{十二|shí èr}{点|diǎn}，{邻居|lín·jū}{们|men}{出|chū}{来|lái}{纷纷|fēn fēn}{看|kàn}{烟花|yān huā}{吗|ma}。', '{纷纷|fēn fēn}{半夜|bàn yè}{十二|shí èr}{点|diǎn}，{烟花|yān huā}{看|kàn}{邻居|lín·jū}{们|men}{出|chū}{来|lái}。', '{半夜|bàn yè}{十二|shí èr}{点|diǎn}，{他|tā}{纷纷|fēn fēn}{出|chū}{来|lái}{看|kàn}{烟花|yān huā}{了|le}{吗|ma}。'], why: 'Többes alany + {纷纷|fēnfēn} + ige.', point: 5 },
    { q: 'Melyik mondat helyes?', a: '{大家|dà·jiā}{纷纷|fēn fēn}{表示|biǎo shì}{同意|tóng yì}。', wrong: ['{他|tā}{纷纷|fēn fēn}{表示|biǎo shì}{同意|tóng yì}。', '{纷纷|fēn fēn}{我|wǒ}{表示|biǎo shì}{同意|tóng yì}。', '{她|tā}{一|yí}{个|ge}{人|rén}{纷纷|fēn fēn}{同意|tóng yì}{了|le}。'], why: 'A {纷纷|fēnfēn} többes alanyt kíván.', point: 5 },
    { q: 'Mit jelent a {除夕|chúxī}?', a: 'a holdújév előestéje', wrong: ['a holdújév első napja', 'a Holdünnep', 'a lampionünnep'], why: '{除夕晚上|chúxī wǎnshang} „a holdújév előestéjén".' },
    { q: 'Miért hagynak meg a halból egy kicsit?', a: 'a hangzása miatt', wrong: ['mert túl sok volt', 'mert nem finom', 'a gyerekeknek marad'], why: '{鱼|yú} = {余|yú}: {年年有余|niánnián yǒu yú}.' },
    { q: 'Mit jelent a {烟花|yānhuā}?', a: 'tűzijáték', wrong: ['lampion', 'virágcsokor', 'gyertya'], why: '{看烟花|kàn yānhuā} „tűzijátékot néz".' },
    { q: 'Mit jelent: {过年好|guò nián hǎo}！', a: 'Boldog ünnepeket!', wrong: ['Jó éjszakát!', 'Jó étvágyat!', 'Jó utat!'], why: 'Holdújévi köszöntés.' },
    { q: 'Mit jelent a {邻居|línjū}?', a: 'szomszéd', wrong: ['rokon', 'vendég', 'kolléga'], why: '{邻居们|línjūmen} „a szomszédok".' },
    { q: 'Mit jelent a {吉利|jílì}?', a: 'szerencsés', wrong: ['drága', 'hagyományos', 'régi'], why: '{吉利话|jílì huà} „jókívánság".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 5 · 8. LECKE — 以便, 进而, 以及, 并且, 由此可见
   ════════════════════════════════════════════════════ */
{
  id: 'l78', no: 78, badge: '8', kicker: 'HSK 5 · 8. lecke', label: 'HSK 5 · 8. lecke',
  title: 'Kalligráfia a neten — ebből látható, hogy…',
  lead: 'Online tanulásról beszélsz: célt adsz meg (以便), lépésről lépésre haladsz tovább (进而), írott stílusban sorolsz (以及), cselekvéseket kapcsolsz össze (并且), és következtetést vonsz le (由此可见).',
  cando: [
    'Célt adsz meg írott stílusban: …，以便….',
    'Továbblépést fejezel ki: 先…，进而….',
    'Megkülönbözteted a 和, 以及 és 并且 használatát.',
    'Következtetést vonsz le: 由此可见，….'
  ],
  intro: [
    'Anna munka után online kalligráfiaórákra jár: a tanár videón tanít, a házi feladatot pedig fényképen kell elküldeni. Xiao Li kíváncsian kérdezi, hogy lehet ecsettel írni tanulni a képernyő előtt.',
    'Ebben a leckében az írott, érvelő szövegek kötőszavait tanulod: célhatározás, felsorolás, továbblépés és következtetés.'
  ],
  dialogue: {
    title: 'Ecset és képernyő',
    scene: 'Csütörtök este, munkaidő vége az irodában. Xiao Li és Anna.',
    lines: [
      { who: 'Xiao Li', zh: '{安娜|Ān·nà}，{你|nǐ}{最近|zuì·jìn}{下|xià}{班|bān}{后|hòu}{总是|zǒng·shì}{急|jí}{着|zhe}{回|huí}{家|jiā}，{做|zuò}{什么|shén·me}{呢|ne}？', hu: 'Anna, mostanában munka után mindig sietsz haza. Mit csinálsz?' },
      { who: 'Anna', zh: '{我|wǒ}{在|zài}{网上|wǎng shàng}{学|xué}{书法|shū fǎ}。{老师|lǎo·shī}{把|bǎ}{课|kè}{都|dōu}{录|lù}{成|chéng}{视频|shì pín}，{以便|yǐ biàn}{学生|xué·sheng}{随时|suí shí}{复习|fù·xí}。', hu: 'Online kalligráfiát tanulok. A tanár minden órát videóra vesz, hogy a diákok bármikor ismételhessenek.' },
      { who: 'Xiao Li', zh: '{在|zài}{网上|wǎng shàng}{学|xué}{得|de}{会|huì}{吗|ma}？{写|xiě}{字|zì}{不|bú}{是|shì}{需要|xū·yào}{老师|lǎo·shī}{在|zài}{旁边|páng·biān}{看|kàn}{吗|ma}？', hu: 'Lehet ezt neten megtanulni? Írástanuláshoz nem kell, hogy a tanár ott álljon melletted?' },
      { who: 'Anna', zh: '{可以|kě·yǐ}{把|bǎ}{作业|zuò·yè}{拍|pāi}{照|zhào}{发|fā}{给|gěi}{老师|lǎo·shī}，{老师|lǎo·shī}{会|huì}{指|zhǐ}{出|chū}{问题|wèn·tí}，{并且|bìng qiě}{给|gěi}{你|nǐ}{示范|shì fàn}。', hu: 'A házi feladatot lefényképezve elküldöd a tanárnak, ő megmutatja a hibákat, és be is mutatja, hogyan kell.' },
      { who: 'Xiao Li', zh: '{听|tīng}{起|qǐ}{来|lai}{不错|bú cuò}。{你|nǐ}{学|xué}{了|le}{多|duō}{久|jiǔ}{了|le}？', hu: 'Jól hangzik. Mióta tanulod?' },
      { who: 'Anna', zh: '{三|sān}{个|ge}{月|yuè}。{我|wǒ}{先|xiān}{学|xué}{了|le}{基本|jī běn}{笔画|bǐ huà}，{进而|jìn ér}{学|xué}{写|xiě}{简单|jiǎn·dān}{的|de}{字|zì}。{现在|xiàn·zài}{能|néng}{写|xiě}“{春|chūn}”“{福|fú}”{以及|yǐ jí}{自己|zì·jǐ}{的|de}{中文|Zhōng·wén}{名字|míng·zi}{了|le}。', hu: 'Három hónapja. Először az alapvonásokat tanultam, aztán erre építve egyszerű írásjegyeket. Most már le tudom írni a „tavasz", a „szerencse" jegyet, valamint a saját kínai nevemet.' },
      { who: 'Xiao Li', zh: '{由此可见|yóu cǐ kě jiàn}，{只要|zhǐ yào}{方法|fāng·fǎ}{对|duì}，{在|zài}{网上|wǎng shàng}{也|yě}{能|néng}{学|xué}{好|hǎo}。', hu: 'Ebből látszik, hogy ha jó a módszer, a neten is jól meg lehet tanulni.' }
    ],
    notes: [
      'A {书法|shūfǎ} „kalligráfia, szépírás", a {笔画|bǐhuà} „vonás" (az írásjegy egy-egy tolltörlése).',
      'A {示范|shìfàn} „bemutat (mintát ad)", az {指出|zhǐchū} „rámutat, megmutat (hibát)".',
      'Az {急着回家|jízhe huí jiā} „siet haza": az ige + {着|zhe} + ige szerkezetben az első ige a módot adja meg.'
    ]
  },
  points: [
    {
      title: '{以便|yǐbiàn}', sub: 'azért, hogy (könnyebben); hogy … tudjon',
      pattern: 'teendő，{以便|yǐ biàn} + elérendő cél',
      body: 'Az {以便|yǐbiàn} a második tagmondat elején a <b>célt</b> adja meg, amit az első rész lehetővé tesz: {老师把课录成视频，以便学生随时复习|lǎoshī bǎ kè lù chéng shìpín, yǐbiàn xuésheng suíshí fùxí} „…, hogy a diákok bármikor ismételhessenek". Írott stílusú. Az előző leckékben tanult {以免|yǐmiǎn} épp az ellenkezője: azt adja meg, amit el akarunk kerülni.',
      tables: [
        { caption: 'Cél vagy elkerülés?',
          head: ['', 'Mit vezet be?', 'Példa'],
          rows: [
            ['{以便|yǐ biàn}', 'az elérendő célt', '{以便|yǐ biàn}{复习|fù·xí}'],
            ['{以免|yǐ miǎn}', 'az elkerülendő bajt', '{以免|yǐ miǎn}{忘|wàng}{了|le}']
          ] }
      ],
      examples: [
        { zh: '{老师|lǎo·shī}{把|bǎ}{课|kè}{录|lù}{成|chéng}{视频|shì pín}，{以便|yǐ biàn}{学生|xué·sheng}{随时|suí shí}{复习|fù·xí}。', hu: 'A tanár videóra veszi az órákat, hogy a diákok bármikor ismételhessenek.' },
        { zh: '{请|qǐng}{留|liú}{下|xià}{您|nín}{的|de}{电话|diàn·huà}，{以便|yǐ biàn}{我们|wǒ·men}{联系|lián·xì}{您|nín}。', hu: 'Kérjük, hagyja meg a telefonszámát, hogy kapcsolatba léphessünk önnel.' }
      ]
    },
    {
      title: '{进而|jìn\'ér}', sub: 'majd erre építve, ezután továbblépve',
      pattern: '(elsőként) A，{进而|jìn ér} + B (a következő, magasabb lépés)',
      body: 'Az {进而|jìn\'ér} a <b>következő, magasabb lépést</b> vezeti be, amely az előzőre épül: {先学了基本笔画，进而学写简单的字|xiān xué le jīběn bǐhuà, jìn\'ér xué xiě jiǎndān de zì} „előbb az alapvonásokat tanultam, aztán erre építve egyszerű jegyeket", {了解中国文化，进而爱上中国|liǎojiě Zhōngguó wénhuà, jìn\'ér ài shang Zhōngguó} „megismeri a kínai kultúrát, majd meg is szereti Kínát". Írott, érvelő szövegekben gyakori.',
      examples: [
        { zh: '{我|wǒ}{先|xiān}{学|xué}{了|le}{基本|jī běn}{笔画|bǐ huà}，{进而|jìn ér}{学|xué}{写|xiě}{简单|jiǎn·dān}{的|de}{字|zì}。', hu: 'Előbb az alapvonásokat tanultam, aztán erre építve egyszerű írásjegyeket.' },
        { zh: '{很|hěn}{多|duō}{人|rén}{先|xiān}{了解|liǎo·jiě}{中国|Zhōng·guó}{文化|wén·huà}，{进而|jìn ér}{开始|kāi·shǐ}{学|xué}{汉语|Hàn·yǔ}。', hu: 'Sokan előbb a kínai kultúrát ismerik meg, aztán ebből kiindulva elkezdenek kínaiul tanulni.' }
      ]
    },
    {
      title: '{以及|yǐjí}', sub: 'valamint, és (írott felsorolás)',
      pattern: 'A、B {以及|yǐ jí} C',
      body: 'Az {以及|yǐjí} a felsorolás utolsó tagja elé kerül, írott stílusban: {能写“春”“福”以及自己的名字|néng xiě „chūn" „fú" yǐjí zìjǐ de míngzi} „a tavasz és a szerencse jegyét, valamint a nevemet". Gyakran kissé elkülöníti az utolsó tagot, mint egy új csoportot: {时间、地点以及参加的人|shíjiān, dìdiǎn yǐjí cānjiā de rén} „az idő, a hely, valamint a résztvevők".',
      examples: [
        { zh: '{我|wǒ}{能|néng}{写|xiě}“{春|chūn}”“{福|fú}”{以及|yǐ jí}{自己|zì·jǐ}{的|de}{名字|míng·zi}。', hu: 'Le tudom írni a „tavasz" és a „szerencse" jegyet, valamint a saját nevemet.' },
        { zh: '{请|qǐng}{写|xiě}{清楚|qīng·chu}{时间|shí·jiān}、{地点|dì diǎn}{以及|yǐ jí}{参加|cān·jiā}{的|de}{人|rén}。', hu: 'Kérjük, írja le pontosan az időt, a helyet, valamint a résztvevőket.' }
      ]
    },
    {
      title: '{并且|bìngqiě}', sub: 'és (ráadásul) — igék, mondatok között',
      pattern: 'ige 1 / tagmondat 1，{并且|bìng qiě} + ige 2 / tagmondat 2',
      body: 'A {并且|bìngqiě} <b>cselekvéseket, tagmondatokat</b> kapcsol össze, gyakran fokozással: {老师会指出问题，并且给你示范|lǎoshī huì zhǐchū wèntí, bìngqiě gěi nǐ shìfàn} „a tanár rámutat a hibákra, és be is mutatja, hogyan kell". Főneveket nem köt össze: azokhoz {和|hé} vagy írottan {以及|yǐjí} kell.',
      tables: [
        { caption: '„És" háromféleképpen',
          head: ['', 'Mit köt össze?', 'Példa'],
          rows: [
            ['{和|hé}', 'főneveket', '{苹果|píng·guǒ}{和|hé}{香蕉|xiāng jiāo}'],
            ['{以及|yǐ jí}', 'főneveket (írott, felsorolás vége)', 'A、B{以及|yǐ jí}C'],
            ['{并且|bìng qiě}', 'igéket, tagmondatokat', '{指出|zhǐ chū}{问题|wèn·tí}，{并且|bìng qiě}{示范|shì fàn}']
          ] }
      ],
      examples: [
        { zh: '{老师|lǎo·shī}{会|huì}{指|zhǐ}{出|chū}{问题|wèn·tí}，{并且|bìng qiě}{给|gěi}{你|nǐ}{示范|shì fàn}。', hu: 'A tanár rámutat a hibákra, és be is mutatja, hogyan kell.' },
        { zh: '{他|tā}{同意|tóng yì}{了|le}{我们|wǒ·men}{的|de}{计划|jì·huà}，{并且|bìng qiě}{马上|mǎ·shàng}{开始|kāi·shǐ}{准备|zhǔn·bèi}。', hu: 'Jóváhagyta a tervünket, és azonnal hozzá is látott az előkészítéshez.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{买|mǎi}{了|le}{苹果|píng·guǒ}{并且|bìng qiě}{香蕉|xiāng jiāo}。', good: '{我|wǒ}{买|mǎi}{了|le}{苹果|píng·guǒ}{和|hé}{香蕉|xiāng jiāo}。', why: 'Főneveket {和|hé} köt össze, nem {并且|bìngqiě}.' }
      ]
    },
    {
      title: '{由此可见|yóucǐ kějiàn}', sub: 'ebből látható, hogy …',
      pattern: '(tények)，{由此可见|yóu cǐ kě jiàn}，+ következtetés',
      body: 'Az {由此可见|yóucǐ kějiàn} szó szerint „ebből látható": az előbb felsorolt tényekből <b>következtetést</b> von le: {由此可见，只要方法对，在网上也能学好|yóucǐ kějiàn, zhǐyào fāngfǎ duì, zài wǎng shang yě néng xué hǎo} „ebből látszik, hogy ha jó a módszer, a neten is meg lehet tanulni". Fogalmazásokban, beszámolókban kedvelt fordulat; rövidebb párja a {可见|kějiàn}.',
      examples: [
        { zh: '{由此可见|yóu cǐ kě jiàn}，{只要|zhǐ yào}{方法|fāng·fǎ}{对|duì}，{在|zài}{网上|wǎng shàng}{也|yě}{能|néng}{学|xué}{好|hǎo}。', hu: 'Ebből látszik, hogy ha jó a módszer, a neten is jól meg lehet tanulni.' },
        { zh: '{这|zhè}{家|jiā}{店|diàn}{每天|měi tiān}{都|dōu}{有|yǒu}{很|hěn}{多|duō}{人|rén}{排|pái}{队|duì}，{由此可见|yóu cǐ kě jiàn}{他们|tā·men}{的|de}{菜|cài}{很|hěn}{受|shòu}{欢迎|huān·yíng}。', hu: 'Ennél az étteremnél minden nap sorban állnak, ebből látható, hogy az ételeik nagyon népszerűek.' }
      ]
    }
  ],
  phrases: [
    { zh: '{熟能生巧|shú néng shēng qiǎo}。', hu: 'Gyakorlat teszi a mestert.' },
    { zh: '{请|qǐng}{您|nín}{指|zhǐ}{点|diǎn}{一下|yí xià}。', hu: 'Kérem, adjon tanácsot.' },
    { zh: '{这|zhè}{个|ge}{字|zì}{写|xiě}{得|de}{很|hěn}{漂亮|piào·liang}！', hu: 'Ez az írásjegy nagyon szépen sikerült!' },
    { zh: '{慢慢|màn màn}{来|lái}，{别|bié}{着急|zháo jí}。', hu: 'Csak lassan, ne siess.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{以便|yǐ biàn}', pinyin: 'yǐbiàn', hu: 'azért, hogy (könnyebben)' },
        { zh: '{进而|jìn ér}', pinyin: 'jìn\'ér', hu: 'ezután, erre építve' },
        { zh: '{以及|yǐ jí}', pinyin: 'yǐjí', hu: 'valamint' },
        { zh: '{并且|bìng qiě}', pinyin: 'bìngqiě', hu: 'és (ráadásul)' },
        { zh: '{由此可见|yóu cǐ kě jiàn}', pinyin: 'yóucǐ kějiàn', hu: 'ebből látható' },
        { zh: '{书法|shū fǎ}', pinyin: 'shūfǎ', hu: 'kalligráfia' },
        { zh: '{视频|shì pín}', pinyin: 'shìpín', hu: 'videó' },
        { zh: '{录|lù}', pinyin: 'lù', hu: 'rögzít, felvesz' },
        { zh: '{示范|shì fàn}', pinyin: 'shìfàn', hu: 'bemutat (mintát ad)' },
        { zh: '{指出|zhǐ chū}', pinyin: 'zhǐchū', hu: 'rámutat' },
        { zh: '{笔画|bǐ huà}', pinyin: 'bǐhuà', hu: 'vonás (írásjegyben)' },
        { zh: '{基本|jī běn}', pinyin: 'jīběn', hu: 'alapvető, alap-' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{网课|wǎng kè}', pinyin: 'wǎngkè', hu: 'online óra' },
        { zh: '{毛笔|máo bǐ}', pinyin: 'máobǐ', hu: 'ecset (íráshoz)' },
        { zh: '{墨|mò}', pinyin: 'mò', hu: 'tus' },
        { zh: '{字帖|zì tiè}', pinyin: 'zìtiè', hu: 'írásminta-füzet' }
      ] }
  ],
  culture: [
    { title: 'A dolgozószoba négy kincse', text: 'A kalligráfia eszközeit {文房四宝|wénfáng sìbǎo} „a dolgozószoba négy kincse" néven ismerik: ecset ({笔|bǐ}), tus ({墨|mò}), papír ({纸|zhǐ}) és dörzskő ({砚|yàn}). A kínai kalligráfia nemcsak szép írás, hanem önálló művészet: a vonások ereje és ritmusa az író jellemét is tükrözi.' },
    { title: 'Tanulás a képernyőn', text: 'Kínában rendkívül népszerűek az online kurzusok ({网课|wǎngkè}): diákok, dolgozók és nyugdíjasok is tanulnak esténként nyelvet, programozást, festést vagy kalligráfiát. A tanárok gyakran élőben közvetítik az órát, a diákok pedig közben kérdezhetnek.' }
  ],
  reading: {
    title: '{在|zài}{网上|wǎng shàng}{学|xué}{书法|shū fǎ}', titleHu: 'Kalligráfia a neten',
    text: [
      { zh: '{安娜|Ān·nà}{一直|yì zhí}{想|xiǎng}{学|xué}{书法|shū fǎ}，{可是|kě·shì}{工作|gōng·zuò}{太|tài}{忙|máng}，{没|méi}{时间|shí·jiān}{去|qù}{上|shàng}{课|kè}。', hu: 'Anna régóta szeretett volna kalligráfiát tanulni, de túl sok volt a munkája, nem volt ideje órákra járni.' },
      { zh: '{后来|hòu·lái}{她|tā}{找|zhǎo}{到|dào}{了|le}{一|yí}{个|ge}{网课|wǎng kè}，{老师|lǎo·shī}{每|měi}{周|zhōu}{上|shàng}{两|liǎng}{次|cì}{课|kè}，{并且|bìng qiě}{把|bǎ}{课|kè}{录|lù}{下|xià}{来|lái}，{以便|yǐ biàn}{学生|xué·sheng}{复习|fù·xí}。', hu: 'Aztán talált egy online kurzust: a tanár hetente kétszer tart órát, és fel is veszi, hogy a diákok ismételhessenek.' },
      { zh: '{她|tā}{先|xiān}{练|liàn}{了|le}{一|yí}{个|ge}{月|yuè}{笔画|bǐ huà}，{进而|jìn ér}{开始|kāi·shǐ}{写|xiě}{完整|wán zhěng}{的|de}{字|zì}。', hu: 'Egy hónapig a vonásokat gyakorolta, aztán erre építve teljes írásjegyeket kezdett írni.', par: true },
      { zh: '{现在|xiàn·zài}{她|tā}{能|néng}{写|xiě}“{春|chūn}”“{福|fú}”“{和|hé}”{以及|yǐ jí}{十|shí}{几|jǐ}{个|ge}{常用|cháng yòng}{的|de}{字|zì}。', hu: 'Most már le tudja írni a „tavasz", a „szerencse", a „harmónia" jegyet, valamint még tucatnyi gyakori írásjegyet.' },
      { zh: '{春节|chūn jié}{的|de}{时候|shí·hou}，{她|tā}{把|bǎ}{自己|zì·jǐ}{写|xiě}{的|de}“{福|fú}”{送|sòng}{给|gěi}{了|le}{林静|Lín Jìng}{的|de}{父母|fù·mǔ}。{由此可见|yóu cǐ kě jiàn}，{坚持|jiān·chí}{就|jiù}{会|huì}{有|yǒu}{收获|shōu·huò}。', hu: 'A tavaszi ünnepen a saját kezűleg írt „szerencse" jegyet ajándékozta Lin Jing szüleinek. Ebből látszik: aki kitart, az eredményt ér el.', par: true }
    ],
    words: [ { zh: '{完整|wán zhěng}', hu: 'teljes, egész' } ],
    questions: [
      { q: 'Miért nem járt Anna kalligráfiaórára?', a: 'túl sok volt a munkája', wrong: ['nem érdekelte', 'túl drága volt', 'nem talált tanárt'], why: '{工作太忙，没时间去上课|gōngzuò tài máng, méi shíjiān qù shàng kè}.' },
      { q: 'Miért veszi fel a tanár az órákat?', a: 'hogy a diákok ismételhessenek', wrong: ['hogy eladja őket', 'mert nem tud élőben tanítani', 'hogy a szülők lássák'], why: '{以便学生复习|yǐbiàn xuésheng fùxí}.' },
      { q: 'Mit gyakorolt Anna az első hónapban?', a: 'a vonásokat', wrong: ['a nevét', 'a „szerencse" jegyet', 'a tónusokat'], why: '{先练了一个月笔画|xiān liàn le yí ge yuè bǐhuà}.' },
      { q: 'Mit ajándékozott Anna Lin Jing szüleinek?', a: 'egy saját kezűleg írt „szerencse" jegyet', wrong: ['egy ecsetkészletet', 'egy könyvet', 'egy piros borítékot'], why: '{把自己写的“福”送给了林静的父母|bǎ zìjǐ xiě de „fú" sòng gěi le Lín Jìng de fùmǔ}.' }
    ]
  },
  quiz: [
    { q: '„A tanár videóra veszi az órákat, hogy a diákok ismételhessenek."', a: '{老师|lǎo·shī}{把|bǎ}{课|kè}{录|lù}{成|chéng}{视频|shì pín}，{以便|yǐ biàn}{学生|xué·sheng}{复习|fù·xí}。', wrong: ['{老师|lǎo·shī}{把|bǎ}{课|kè}{录|lù}{成|chéng}{视频|shì pín}，{以免|yǐ miǎn}{学生|xué·sheng}{复习|fù·xí}。', '{以便|yǐ biàn}{老师|lǎo·shī}{把|bǎ}{课|kè}{录|lù}{成|chéng}{视频|shì pín}，{学生|xué·sheng}{复习|fù·xí}{了|le}。', '{老师|lǎo·shī}{以便|yǐ biàn}{把|bǎ}{课|kè}{视频|shì pín}{录|lù}{成|chéng}，{学生|xué·sheng}{复习|fù·xí}。'], why: 'Teendő, {以便|yǐbiàn} + cél.', point: 1 },
    { q: 'Mi a különbség az {以便|yǐbiàn} és az {以免|yǐmiǎn} között?', a: 'az egyik célt, a másik elkerülendőt vezet be', wrong: ['semmi, szinonimák', 'az egyik múlt, a másik jövő', 'az egyik kérdés, a másik felelet'], why: '{以便|yǐbiàn} „hogy", {以免|yǐmiǎn} „nehogy".', point: 1 },
    { q: '„Előbb az alapvonásokat tanultam, aztán erre építve egyszerű jegyeket."', a: '{我|wǒ}{先|xiān}{学|xué}{了|le}{基本|jī běn}{笔画|bǐ huà}，{进而|jìn ér}{学|xué}{写|xiě}{简单|jiǎn·dān}{的|de}{字|zì}。', wrong: ['{我|wǒ}{进而|jìn ér}{学|xué}{了|le}{基本|jī běn}{笔画|bǐ huà}，{先|xiān}{学|xué}{写|xiě}{简单|jiǎn·dān}{的|de}{字|zì}。', '{进而|jìn ér}{我|wǒ}{先|xiān}{基本|jī běn}{笔画|bǐ huà}，{简单|jiǎn·dān}{的|de}{字|zì}{学|xué}{写|xiě}。', '{我|wǒ}{先|xiān}{学|xué}{了|le}{基本|jī běn}{笔画|bǐ huà}，{以免|yǐ miǎn}{学|xué}{写|xiě}{简单|jiǎn·dān}{的|de}{字|zì}。'], why: '{先|xiān} A, {进而|jìn\'ér} B.', point: 2 },
    { q: 'Mit vezet be az {进而|jìn\'ér}?', a: 'a következő lépést', wrong: ['a cselekvés okát', 'egy ellentétet', 'egy feltételt'], why: '„Erre építve, továbblépve".', point: 2 },
    { q: '„Az idő, a hely, valamint a résztvevők." (írott)', a: '{时间|shí·jiān}、{地点|dì diǎn}{以及|yǐ jí}{参加|cān·jiā}{的|de}{人|rén}', wrong: ['{时间|shí·jiān}、{地点|dì diǎn}{并且|bìng qiě}{参加|cān·jiā}{的|de}{人|rén}', '{以及|yǐ jí}{时间|shí·jiān}、{地点|dì diǎn}{参加|cān·jiā}{的|de}{人|rén}', '{时间|shí·jiān}{以及|yǐ jí}、{地点|dì diǎn}{参加|cān·jiā}{以及|yǐ jí}{的|de}{人|rén}'], why: 'A、B {以及|yǐjí} C.', point: 3 },
    { q: 'Hová kerül az {以及|yǐjí} a felsorolásban?', a: 'az utolsó tag elé', wrong: ['az első tag elé', 'minden tag közé', 'a felsorolás végére'], why: 'A、B {以及|yǐjí} C.', point: 3 },
    { q: 'Melyik mondat helyes?', a: '{我|wǒ}{买|mǎi}{了|le}{苹果|píng·guǒ}{和|hé}{香蕉|xiāng jiāo}。', wrong: ['{我|wǒ}{买|mǎi}{了|le}{苹果|píng·guǒ}{并且|bìng qiě}{香蕉|xiāng jiāo}。', '{我|wǒ}{买|mǎi}{了|le}{并且|bìng qiě}{苹果|píng·guǒ}{香蕉|xiāng jiāo}。', '{并且|bìng qiě}{我|wǒ}{苹果|píng·guǒ}{买|mǎi}{了|le}{香蕉|xiāng jiāo}。'], why: 'Főneveket {和|hé} köt össze.', point: 4 },
    { q: '„Rámutat a hibákra, és be is mutatja, hogyan kell."', a: '{他|tā}{指|zhǐ}{出|chū}{问题|wèn·tí}，{并且|bìng qiě}{给|gěi}{你|nǐ}{示范|shì fàn}。', wrong: ['{他|tā}{指|zhǐ}{出|chū}{问题|wèn·tí}，{以及|yǐ jí}{给|gěi}{你|nǐ}{示范|shì fàn}{了|le}{吗|ma}。', '{并且|bìng qiě}{他|tā}{问题|wèn·tí}{指|zhǐ}{出|chū}，{示范|shì fàn}{给|gěi}{你|nǐ}。', '{他|tā}{并且|bìng qiě}{指|zhǐ}{出|chū}{给|gěi}{你|nǐ}{问题|wèn·tí}{示范|shì fàn}。'], why: 'Cselekvések között {并且|bìngqiě}.', point: 4 },
    { q: '„Ebből látszik, hogy ha jó a módszer, a neten is meg lehet tanulni."', a: '{由此可见|yóu cǐ kě jiàn}，{只要|zhǐ yào}{方法|fāng·fǎ}{对|duì}，{在|zài}{网上|wǎng shàng}{也|yě}{能|néng}{学|xué}{好|hǎo}。', wrong: ['{只要|zhǐ yào}{由此可见|yóu cǐ kě jiàn}{方法|fāng·fǎ}{对|duì}，{在|zài}{网上|wǎng shàng}{也|yě}{能|néng}{学|xué}{好|hǎo}。', '{由此可见|yóu cǐ kě jiàn}{方法|fāng·fǎ}，{在|zài}{网上|wǎng shàng}{只要|zhǐ yào}{对|duì}{学|xué}{好|hǎo}{能|néng}。', '{在|zài}{网上|wǎng shàng}{由此|yóu cǐ}{学|xué}{好|hǎo}，{可见|kě jiàn}{方法|fāng·fǎ}{只要|zhǐ yào}{对|duì}{能|néng}。'], why: '{由此可见|yóucǐ kějiàn}, + következtetés.', point: 5 },
    { q: 'Mit jelent az {由此可见|yóucǐ kějiàn}?', a: 'ebből látható', wrong: ['ennek ellenére', 'ettől kezdve', 'emiatt nem'], why: 'Következtetést vezet be.', point: 5 },
    { q: 'Mit jelent a {书法|shūfǎ}?', a: 'kalligráfia', wrong: ['könyvtár', 'helyesírás', 'nyomtatás'], why: '{在网上学书法|zài wǎng shang xué shūfǎ}.' },
    { q: 'Mit jelent a {笔画|bǐhuà}?', a: 'vonás (írásjegyben)', wrong: ['festmény', 'ceruza', 'kézírás'], why: '{基本笔画|jīběn bǐhuà} „alapvonások".' },
    { q: 'Mit jelent a {视频|shìpín}?', a: 'videó', wrong: ['fénykép', 'hangfelvétel', 'üzenet'], why: '{录成视频|lù chéng shìpín} „videóra vesz".' },
    { q: 'Mit jelent: {熟能生巧|shú néng shēng qiǎo}。', a: 'Gyakorlat teszi a mestert.', wrong: ['Lassan járj, tovább érsz.', 'Minden kezdet nehéz.', 'Aki keres, talál.'], why: 'Szó szerint „a jártasságból ügyesség születik".' },
    { q: 'Mit jelent a {示范|shìfàn}?', a: 'bemutat (mintát ad)', wrong: ['kijavít', 'értékel', 'megtilt'], why: '{给你示范|gěi nǐ shìfàn} „megmutatja neked".' },
    { q: 'Mit jelent a {基本|jīběn}?', a: 'alapvető', wrong: ['bonyolult', 'különleges', 'új'], why: '{基本笔画|jīběn bǐhuà} „alapvonások".' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 5 · 9. LECKE — 不至于, 何必, 说不定, 一旦, 哪怕…也
   ════════════════════════════════════════════════════ */
{
  id: 'l79', no: 79, badge: '9', kicker: 'HSK 5 · 9. lecke', label: 'HSK 5 · 9. lecke',
  title: 'Feszültség a csapatban — minek kellett ezt mindenki előtt?',
  lead: 'Konfliktust simítasz el: enyhíted a helyzetet (不至于), szónokian kérdezed, mi szükség volt rá (何必), felveted, hogy talán másképp áll a dolog (说不定), figyelmeztetsz, mi kell, ha egyszer baj van (一旦…就…), és hangsúlyozod, hogy még a legkisebb dolog is számít (哪怕…也…).',
  cando: [
    'Enyhíted a helyzetet: 不至于… („azért nem olyan vészes").',
    'Szónokian megkérdezed, mi szükség volt rá: 何必…呢？',
    'Felveted, hogy talán másképp van: 说不定….',
    'Feltételről beszélsz (一旦…就…), és nyomatékosítasz: 哪怕…也….'
  ],
  intro: [
    'Egy csapatmegbeszélésen Zhou Jie mindenki előtt bírálta Xiao Li jelentését. Xiao Li megbántódott, és Annához fordul — Anna, a csapat vezetőjeként, mindkettőjükkel beszél.',
    'Ebben a leckében a konfliktuskezelés nyelvét tanulod: hogyan enyhíted a helyzetet, hogyan kérdezel rá szelíden, és hogyan adsz tanácsot.'
  ],
  dialogue: {
    title: 'Egy rossz pillanat',
    scene: 'Kedd délután, Anna irodájában, előbb Xiao Livel, aztán Zhou Jie-vel.',
    lines: [
      { who: 'Xiao Li', zh: '{周杰|Zhōu Jié}{今天|jīn·tiān}{在|zài}{会|huì}{上|shang}{说|shuō}{我|wǒ}{的|de}{报告|bào gào}{有|yǒu}{问题|wèn·tí}，{当着|dāng zhe}{那么|nà·me}{多|duō}{人|rén}，{我|wǒ}{真|zhēn}{受|shòu}{不|bu}{了|liǎo}。', hu: 'Zhou Jie ma az értekezleten azt mondta, hogy hibás a jelentésem — ennyi ember előtt! Ezt nem bírom elviselni.' },
      { who: 'Anna', zh: '{别|bié}{生气|shēng qì}。{他|tā}{说|shuō}{话|huà}{一向|yí xiàng}{比较|bǐ·jiào}{直|zhí}，{不至于|bú zhì yú}{是|shì}{故意|gù yì}{的|de}。', hu: 'Ne haragudj. Mindig is elég egyenesen beszél, azért szándékosan biztosan nem akart megbántani.' },
      { who: 'Xiao Li', zh: '{可是|kě·shì}{他|tā}{何必|hé bì}{当着|dāng zhe}{大家|dà·jiā}{的|de}{面|miàn}{说|shuō}{呢|ne}？{私下|sī xià}{告诉|gào·su}{我|wǒ}{不|bú}{就|jiù}{行|xíng}{了|le}？', hu: 'De minek kellett ezt mindenki előtt mondania? Négyszemközt is megmondhatta volna, nem?' },
      { who: 'Anna', zh: '{你|nǐ}{说|shuō}{得|de}{有|yǒu}{道理|dào·lǐ}。{说不定|shuō bu dìng}{他|tā}{根本|gēn běn}{没|méi}{想|xiǎng}{那么|nà·me}{多|duō}。{我|wǒ}{去|qù}{跟|gēn}{他|tā}{聊|liáo}{聊|liao}。', hu: 'Ebben igazad van. Lehet, hogy egyszerűen bele sem gondolt. Beszélek vele.' },
      { who: 'Anna', zh: '{周杰|Zhōu Jié}，{同事|tóng·shì}{之间|zhī jiān}{一旦|yí dàn}{有|yǒu}{了|le}{误会|wù·huì}，{就|jiù}{要|yào}{早|zǎo}{点儿|diǎnr}{解决|jiě jué}。{哪怕|nǎ pà}{只|zhǐ}{是|shì}{一|yí}{句|jù}{话|huà}，{也|yě}{可能|kě·néng}{让|ràng}{人|rén}{难过|nán guò}。', hu: 'Zhou Jie, ha egyszer félreértés támad a kollégák között, minél hamarabb meg kell oldani. Akár egyetlen mondat is fájhat valakinek.' },
      { who: 'Zhou Jie', zh: '{你|nǐ}{说|shuō}{得|de}{对|duì}，{是|shì}{我|wǒ}{考虑|kǎo lǜ}{得|de}{不|bù}{周到|zhōu·dao}。{我|wǒ}{现在|xiàn·zài}{就|jiù}{去|qù}{跟|gēn}{小|Xiǎo}{李|Lǐ}{道|dào}{个|ge}{歉|qiàn}。', hu: 'Igazad van, nem gondoltam végig. Most rögtön megyek, és bocsánatot kérek Xiao Litől.' },
      { who: 'Anna', zh: '{好|hǎo}。{其实|qí shí}{他|tā}{的|de}{报告|bào gào}{写|xiě}{得|de}{不错|bú cuò}，{只|zhǐ}{是|shì}{有|yǒu}{几|jǐ}{个|ge}{数字|shù zì}{要|yào}{改|gǎi}。', hu: 'Jó. Egyébként a jelentése nem rossz, csak néhány számot kell javítani benne.' }
    ],
    notes: [
      'Az {当着|dāngzhe}…{的面|de miàn} „valaki szeme láttára, nyilvánosan"; ellentéte a {私下|sīxià} „négyszemközt".',
      'A {受不了|shòu bu liǎo} „nem bírja elviselni"; az {道个歉|dào ge qiàn} „bocsánatot kér" — a szétválasztható igébe {个|ge} ékelődik.',
      'A {周到|zhōudao} „figyelmes, mindenre kiterjedő": {考虑得不周到|kǎolǜ de bù zhōudao} „nem gondolt mindenre".'
    ]
  },
  points: [
    {
      title: '{不至于|búzhìyú}', sub: 'azért nem (olyan súlyos, hogy) …',
      pattern: 'A + {不至于|bú zhì yú} + (túlzó) következmény · {不至于|bú zhì yú}{吧|ba}',
      body: 'A {不至于|búzhìyú} azt mondja, hogy a dolog <b>nem jut el egy túlzó, súlyos fokig</b>: {不至于是故意的|búzhìyú shì gùyì de} „azért szándékosan biztosan nem csinálta", {这点儿小问题，不至于影响整个项目|zhè diǎnr xiǎo wèntí, búzhìyú yǐngxiǎng zhěnggè xiàngmù} „ez a kis hiba azért nem veszélyezteti az egész projektet". Önállóan: {不至于吧|búzhìyú ba} „azért nem olyan vészes".',
      examples: [
        { zh: '{他|tā}{说|shuō}{话|huà}{比较|bǐ·jiào}{直|zhí}，{不至于|bú zhì yú}{是|shì}{故意|gù yì}{的|de}。', hu: 'Elég egyenesen beszél, azért szándékosan biztosan nem csinálta.' },
        { zh: '{这|zhè}{点儿|diǎnr}{小|xiǎo}{问题|wèn·tí}，{不至于|bú zhì yú}{影响|yǐng xiǎng}{整个|zhěng·gè}{项目|xiàng·mù}。', hu: 'Ez a kis gond azért nem befolyásolja az egész projektet.' }
      ]
    },
    {
      title: '{何必|hébì}', sub: 'minek …? nem kell …',
      pattern: '(A) + {何必|hé bì} + ige + ({呢|ne})？',
      body: 'A {何必|hébì} szónoki kérdés: „<b>mi szükség van rá?</b>" — azaz nem kellene. {他何必当着大家的面说呢|tā hébì dāngzhe dàjiā de miàn shuō ne} „minek kellett ezt mindenki előtt mondania?", {何必生气呢|hébì shēngqì ne} „minek mérgelődni?". A végén gyakran {呢|ne} áll; önállóan: {何必呢|hébì ne} „ugyan minek?".',
      examples: [
        { zh: '{他|tā}{何必|hé bì}{当着|dāng zhe}{大家|dà·jiā}{的|de}{面|miàn}{说|shuō}{呢|ne}？', hu: 'Minek kellett ezt mindenki előtt mondania?' },
        { zh: '{只|zhǐ}{是|shì}{一|yí}{件|jiàn}{小|xiǎo}{事|shì}，{你|nǐ}{何必|hé bì}{这么|zhè·me}{生气|shēng qì}？', hu: 'Csak apróság, minek mérgelődsz ennyire?' }
      ]
    },
    {
      title: '{说不定|shuōbudìng}', sub: 'lehet, hogy; talán',
      pattern: '{说不定|shuō bu dìng} + feltevés · A + {说不定|shuō bu dìng} + ige',
      body: 'A {说不定|shuōbudìng} szó szerint „nem lehet biztosan megmondani": egy <b>lehetőséget</b> vet fel, amely talán igaz: {说不定他根本没想那么多|shuōbudìng tā gēnběn méi xiǎng nàme duō} „lehet, hogy egyszerűen bele sem gondolt", {说不定明天会下雨|shuōbudìng míngtiān huì xià yǔ} „lehet, hogy holnap esni fog". Beszélt nyelvi, a mondat elején vagy az alany után áll.',
      examples: [
        { zh: '{说不定|shuō bu dìng}{他|tā}{根本|gēn běn}{没|méi}{想|xiǎng}{那么|nà·me}{多|duō}。', hu: 'Lehet, hogy egyszerűen bele sem gondolt.' },
        { zh: '{带|dài}{上|shang}{伞|sǎn}{吧|ba}，{下午|xià·wǔ}{说不定|shuō bu dìng}{会|huì}{下|xià}{雨|yǔ}。', hu: 'Vigyél esernyőt, lehet, hogy délután esni fog.' }
      ]
    },
    {
      title: '{一旦|yídàn} … {就|jiù} …', sub: 'ha egyszer …, akkor …',
      pattern: '{一旦|yí dàn} + (bekövetkező) helyzet，(A) + {就|jiù} + következmény / teendő',
      body: 'Az {一旦|yídàn} „ha egyszer, amint" olyan helyzetet vezet be, amely <b>bekövetkezhet</b>, és ha bekövetkezik, következménye van: {一旦有了误会，就要早点儿解决|yídàn yǒu le wùhuì, jiù yào zǎo diǎnr jiějué} „ha egyszer félreértés támad, minél hamarabb meg kell oldani", {一旦决定了，就不要后悔|yídàn juédìng le, jiù bú yào hòuhuǐ} „ha egyszer döntöttél, ne bánd meg".',
      examples: [
        { zh: '{同事|tóng·shì}{之间|zhī jiān}{一旦|yí dàn}{有|yǒu}{了|le}{误会|wù·huì}，{就|jiù}{要|yào}{早|zǎo}{点儿|diǎnr}{解决|jiě jué}。', hu: 'Ha egyszer félreértés támad a kollégák között, minél hamarabb meg kell oldani.' },
        { zh: '{一旦|yí dàn}{决定|jué·dìng}{了|le}，{就|jiù}{不|bú}{要|yào}{后悔|hòu huǐ}。', hu: 'Ha egyszer döntöttél, ne bánd meg.' }
      ]
    },
    {
      title: '{哪怕|nǎpà} … {也|yě} …', sub: 'akár …, még ha … is',
      pattern: '{哪怕|nǎ pà} + (szélsőséges) feltevés，(A) + {也|yě} + …',
      body: 'A {哪怕|nǎpà} … {也|yě} … a HSK 4-ben tanult {即使|jíshǐ} … {也|yě} … beszéltebb, nyomatékosabb párja: még a <b>legszélsőségesebb</b> esetben is igaz marad valami. {哪怕只是一句话，也可能让人难过|nǎpà zhǐ shì yí jù huà, yě kěnéng ràng rén nánguò} „akár egyetlen mondat is fájhat", {哪怕再忙，也要吃早饭|nǎpà zài máng, yě yào chī zǎofàn} „akármilyen elfoglalt vagy, reggelizz".',
      examples: [
        { zh: '{哪怕|nǎ pà}{只|zhǐ}{是|shì}{一|yí}{句|jù}{话|huà}，{也|yě}{可能|kě·néng}{让|ràng}{人|rén}{难过|nán guò}。', hu: 'Akár egyetlen mondat is fájhat valakinek.' },
        { zh: '{哪怕|nǎ pà}{明天|míng·tiān}{下|xià}{大|dà}{雨|yǔ}，{我|wǒ}{也|yě}{要|yào}{去|qù}。', hu: 'Még ha holnap zuhog is, akkor is elmegyek.' }
      ],
      mistakes: [
        { bad: '{哪怕|nǎ pà}{很|hěn}{忙|máng}，{我|wǒ}{就|jiù}{来|lái}。', good: '{哪怕|nǎ pà}{很|hěn}{忙|máng}，{我|wǒ}{也|yě}{来|lái}。', why: 'A {哪怕|nǎpà} párja a {也|yě}, nem a {就|jiù}.' }
      ]
    }
  ],
  phrases: [
    { zh: '{别|bié}{往|wǎng}{心|xīn}{里|li}{去|qù}。', hu: 'Ne vedd a szívedre.' },
    { zh: '{有|yǒu}{话|huà}{好好|hǎo hǎo}{说|shuō}。', hu: 'Beszéljük meg nyugodtan.' },
    { zh: '{是|shì}{我|wǒ}{考虑|kǎo lǜ}{得|de}{不|bù}{周到|zhōu·dao}。', hu: 'Nem gondoltam végig, az én hibám.' },
    { zh: '{和|hé}{为|wéi}{贵|guì}。', hu: 'A békesség a legfontosabb.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{不至于|bú zhì yú}', pinyin: 'búzhìyú', hu: 'azért nem (olyan súlyos)' },
        { zh: '{何必|hé bì}', pinyin: 'hébì', hu: 'minek? nem kell' },
        { zh: '{说不定|shuō bu dìng}', pinyin: 'shuōbudìng', hu: 'lehet, hogy' },
        { zh: '{一旦|yí dàn}', pinyin: 'yídàn', hu: 'ha egyszer' },
        { zh: '{哪怕|nǎ pà}', pinyin: 'nǎpà', hu: 'akár, még ha' },
        { zh: '{报告|bào gào}', pinyin: 'bàogào', hu: 'jelentés, beszámoló' },
        { zh: '{故意|gù yì}', pinyin: 'gùyì', hu: 'szándékosan' },
        { zh: '{直|zhí}', pinyin: 'zhí', hu: 'egyenes, nyílt' },
        { zh: '{私下|sī xià}', pinyin: 'sīxià', hu: 'négyszemközt' },
        { zh: '{解决|jiě jué}', pinyin: 'jiějué', hu: 'megold' },
        { zh: '{周到|zhōu·dao}', pinyin: 'zhōudao', hu: 'figyelmes, alapos' },
        { zh: '{冲突|chōng tū}', pinyin: 'chōngtū', hu: 'konfliktus' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{当面|dāng miàn}', pinyin: 'dāngmiàn', hu: 'szemtől szemben' },
        { zh: '{受不了|shòu bu liǎo}', pinyin: 'shòubuliǎo', hu: 'nem bírja elviselni' },
        { zh: '{沟通|gōu tōng}', pinyin: 'gōutōng', hu: 'kommunikál; kommunikáció' },
        { zh: '{面子|miàn·zi}', pinyin: 'miànzi', hu: 'arc, tekintély' }
      ] }
  ],
  culture: [
    { title: 'Ne nyilvánosan', text: 'A kínai munkahelyeken a bírálatot ritkán mondják el mindenki előtt, mert az a másik fél arcvesztését ({丢面子|diū miànzi}) okozhatja. Inkább négyszemközt ({私下|sīxià}) beszélnek, és a kritikát dicsérettel kezdik: „jó munka, csak néhány apróságot javítanék".' },
    { title: 'A béke a legdrágább', text: 'A {和为贵|hé wéi guì} „a harmónia a legértékesebb" régi mondás, és a mai munkahelyi kultúrában is érvényes. A vezetőtől azt várják, hogy elsimítsa a konfliktusokat, mielőtt nyílt vitává válnának.' }
  ],
  reading: {
    title: '{一|yì}{场|chǎng}{误会|wù·huì}', titleHu: 'Egy félreértés',
    text: [
      { zh: '{小|Xiǎo}{李|Lǐ}{写|xiě}{了|le}{一|yí}{份|fèn}{报告|bào gào}，{周杰|Zhōu Jié}{在|zài}{会|huì}{上|shang}{当着|dāng zhe}{大家|dà·jiā}{的|de}{面|miàn}{指|zhǐ}{出|chū}{了|le}{几|jǐ}{个|ge}{错误|cuò wù}。', hu: 'Xiao Li írt egy jelentést, Zhou Jie pedig az értekezleten mindenki előtt rámutatott néhány hibájára.' },
      { zh: '{小|Xiǎo}{李|Lǐ}{觉得|jué·de}{很|hěn}{没|méi}{面子|miàn·zi}，{一|yì}{整|zhěng}{天|tiān}{都|dōu}{不|bù}{说|shuō}{话|huà}。', hu: 'Xiao Li nagyon megszégyenülve érezte magát, egész nap nem szólt egy szót sem.' },
      { zh: '{安娜|Ān·nà}{知道|zhī·dào}，{同事|tóng·shì}{之间|zhī jiān}{一旦|yí dàn}{有|yǒu}{了|le}{冲突|chōng tū}，{就|jiù}{会|huì}{影响|yǐng xiǎng}{整个|zhěng·gè}{团队|tuán duì}。', hu: 'Anna tudta: ha egyszer konfliktus támad a kollégák között, az az egész csapatra kihat.', par: true },
      { zh: '{她|tā}{分别|fēn bié}{跟|gēn}{两|liǎng}{个|ge}{人|rén}{聊|liáo}{了|le}{聊|liao}。{原来|yuán·lái}{周杰|Zhōu Jié}{根本|gēn běn}{不|bú}{是|shì}{故意|gù yì}{的|de}，{他|tā}{只|zhǐ}{是|shì}{想|xiǎng}{帮|bāng}{忙|máng}。', hu: 'Mindkettőjükkel külön beszélt. Kiderült, hogy Zhou Jie egyáltalán nem szándékosan tette, csak segíteni akart.' },
      { zh: '{第二|dì èr}{天|tiān}，{周杰|Zhōu Jié}{请|qǐng}{小|Xiǎo}{李|Lǐ}{喝|hē}{了|le}{一|yì}{杯|bēi}{咖啡|kā·fēi}，{两|liǎng}{个|ge}{人|rén}{又|yòu}{有|yǒu}{说|shuō}{有|yǒu}{笑|xiào}{了|le}。', hu: 'Másnap Zhou Jie meghívta Xiao Lit egy kávéra, és újra jókedvűen beszélgettek.', par: true }
    ],
    words: [ { zh: '{分别|fēn bié}', hu: 'külön-külön' } ],
    questions: [
      { q: 'Miért érezte magát rosszul Xiao Li?', a: 'mindenki előtt bírálták', wrong: ['elvesztette az állását', 'beteg lett', 'elfelejtette a jelentést'], why: '{当着大家的面指出了几个错误|dāngzhe dàjiā de miàn zhǐchū le jǐ ge cuòwù}.' },
      { q: 'Mit tudott Anna a konfliktusokról?', a: 'az egész csapatra kihatnak', wrong: ['mindig maguktól megoldódnak', 'csak a vezetőt érintik', 'nem fontosak'], why: '{就会影响整个团队|jiù huì yǐngxiǎng zhěnggè tuánduì}.' },
      { q: 'Mi derült ki Zhou Jie-ről?', a: 'csak segíteni akart', wrong: ['haragudott Xiao Lire', 'ő akarta a projektet', 'nem olvasta el a jelentést'], why: '{他只是想帮忙|tā zhǐ shì xiǎng bāngmáng}.' },
      { q: 'Hogyan végződött a történet?', a: 'kibékültek egy kávé mellett', wrong: ['Xiao Li felmondott', 'Anna megszidta Zhou Jie-t', 'Zhou Jie másik csapatba ment'], why: '{请小李喝了一杯咖啡，两个人又有说有笑了|qǐng Xiǎo Lǐ hē le yì bēi kāfēi, liǎng ge rén yòu yǒu shuō yǒu xiào le}.' }
    ]
  },
  quiz: [
    { q: '„Azért szándékosan biztosan nem csinálta."', a: '{他|tā}{不至于|bú zhì yú}{是|shì}{故意|gù yì}{的|de}。', wrong: ['{他|tā}{是|shì}{不至于|bú zhì yú}{故意|gù yì}{的|de}{吗|ma}。', '{不至于|bú zhì yú}{他|tā}{的|de}{是|shì}{故意|gù yì}。', '{他|tā}{故意|gù yì}{的|de}{是|shì}{不至于|bú zhì yú}。'], why: 'A + {不至于|búzhìyú} + túlzó következmény.', point: 1 },
    { q: 'Mit jelent: {不至于吧|búzhìyú ba}？', a: 'Azért nem olyan vészes, nem?', wrong: ['Biztosan így van!', 'Ez nagyon súlyos.', 'Mikor lesz kész?'], why: 'Enyhítő válasz.', point: 1 },
    { q: '„Minek kellett ezt mindenki előtt mondania?"', a: '{他|tā}{何必|hé bì}{当着|dāng zhe}{大家|dà·jiā}{的|de}{面|miàn}{说|shuō}{呢|ne}？', wrong: ['{他|tā}{必须|bì·xū}{当着|dāng zhe}{大家|dà·jiā}{的|de}{面|miàn}{说|shuō}{呢|ne}？', '{何必|hé bì}{他|tā}{说|shuō}{当着|dāng zhe}{的|de}{面|miàn}{大家|dà·jiā}？', '{他|tā}{当着|dāng zhe}{何必|hé bì}{大家|dà·jiā}{面|miàn}{的|de}{说|shuō}{呢|ne}？'], why: '{何必|hébì} + ige + {呢|ne}？', point: 2 },
    { q: 'Mit jelent valójában: {你何必这么生气|nǐ hébì zhème shēngqì}？', a: 'Nem kell ennyire mérgelődnöd.', wrong: ['Miért nem mérgelődsz?', 'Mérgelődj csak nyugodtan!', 'Mikor lettél ilyen mérges?'], why: 'Szónoki kérdés: „minek?".', point: 2 },
    { q: '„Lehet, hogy holnap esni fog."', a: '{说不定|shuō bu dìng}{明天|míng·tiān}{会|huì}{下|xià}{雨|yǔ}。', wrong: ['{明天|míng·tiān}{会|huì}{下|xià}{雨|yǔ}{说不定|shuō bu dìng}{了|le}{吗|ma}。', '{不定|bú dìng}{说|shuō}{明天|míng·tiān}{会|huì}{下|xià}{雨|yǔ}。', '{明天|míng·tiān}{说|shuō}{会|huì}{不|bu}{定|dìng}{下|xià}{雨|yǔ}。'], why: '{说不定|shuōbudìng} + feltevés.', point: 3 },
    { q: 'Mit fejez ki a {说不定|shuōbudìng}?', a: 'egy lehetőséget', wrong: ['egy tiltást', 'biztos tudást', 'egy kérést'], why: '„Lehet, hogy, talán".', point: 3 },
    { q: '„Ha egyszer döntöttél, ne bánd meg."', a: '{一旦|yí dàn}{决定|jué·dìng}{了|le}，{就|jiù}{不|bú}{要|yào}{后悔|hòu huǐ}。', wrong: ['{一旦|yí dàn}{决定|jué·dìng}{了|le}，{也|yě}{不|bú}{要|yào}{后悔|hòu huǐ}{吗|ma}。', '{决定|jué·dìng}{一旦|yí dàn}{就|jiù}{了|le}，{后悔|hòu huǐ}{不|bú}{要|yào}。', '{就|jiù}{决定|jué·dìng}{了|le}，{一旦|yí dàn}{不|bú}{要|yào}{后悔|hòu huǐ}。'], why: '{一旦|yídàn} …, {就|jiù} ….', point: 4 },
    { q: 'Melyik illik? ___{有|yǒu}{了|le}{问题|wèn·tí}，{就|jiù}{马上|mǎ·shàng}{告诉|gào·su}{我|wǒ}。', a: '{一旦|yí dàn}', wrong: ['{何必|hé bì}', '{不至于|bú zhì yú}', '{哪怕|nǎ pà}'], why: '„Ha egyszer …, akkor": {一旦|yídàn} … {就|jiù}.', point: 4 },
    { q: '„Akár egyetlen mondat is fájhat valakinek."', a: '{哪怕|nǎ pà}{只|zhǐ}{是|shì}{一|yí}{句|jù}{话|huà}，{也|yě}{可能|kě·néng}{让|ràng}{人|rén}{难过|nán guò}。', wrong: ['{哪怕|nǎ pà}{只|zhǐ}{是|shì}{一|yí}{句|jù}{话|huà}，{就|jiù}{可能|kě·néng}{让|ràng}{人|rén}{难过|nán guò}。', '{只|zhǐ}{是|shì}{哪怕|nǎ pà}{一|yí}{句|jù}{话|huà}，{让|ràng}{人|rén}{也|yě}{难过|nán guò}{可能|kě·néng}。', '{一|yí}{句|jù}{话|huà}{哪怕|nǎ pà}{也|yě}，{只|zhǐ}{是|shì}{让|ràng}{人|rén}{难过|nán guò}。'], why: '{哪怕|nǎpà} …, {也|yě} ….', point: 5 },
    { q: 'Melyik HSK 4-es szerkezet rokona a {哪怕|nǎpà} … {也|yě}?', a: '{即使|jíshǐ} … {也|yě}', wrong: ['{因为|yīnwèi} … {所以|suǒyǐ}', '{一边|yìbiān} … {一边|yìbiān}', '{先|xiān} … {再|zài}'], why: 'Mindkettő „még ha … is".', point: 5 },
    { q: 'Mit jelent a {故意|gùyì}?', a: 'szándékosan', wrong: ['véletlenül', 'gyorsan', 'csendben'], why: '{不是故意的|bú shì gùyì de} „nem szándékosan".' },
    { q: 'Mit jelent a {私下|sīxià}?', a: 'négyszemközt', wrong: ['mindenki előtt', 'telefonon', 'írásban'], why: 'Ellentéte: {当面|dāngmiàn}, {当着大家的面|dāngzhe dàjiā de miàn}.' },
    { q: 'Mit jelent: {别往心里去|bié wǎng xīn li qù}。', a: 'Ne vedd a szívedre.', wrong: ['Ne menj haza.', 'Ne felejtsd el.', 'Ne szólj senkinek.'], why: 'Vigasztaló fordulat.' },
    { q: 'Mit jelent a {解决|jiějué}?', a: 'megold', wrong: ['elhalaszt', 'elfelejt', 'megbeszél'], why: '{早点儿解决|zǎo diǎnr jiějué}.' },
    { q: 'Mit jelent a {冲突|chōngtū}?', a: 'konfliktus', wrong: ['megállapodás', 'értekezlet', 'beszámoló'], why: '{同事之间的冲突|tóngshì zhījiān de chōngtū}.' },
    { q: 'Mit jelent: {和为贵|hé wéi guì}。', a: 'A békesség a legfontosabb.', wrong: ['A pénz a legfontosabb.', 'Az idő pénz.', 'A család az első.'], why: 'Régi mondás.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 5 · 10. LECKE — 非…不可, kettős tagadás, 把…当作 · 看作, ige + 个 + kiegészítő, 只不过
   ════════════════════════════════════════════════════ */
{
  id: 'l80', no: 80, badge: '10', kicker: 'HSK 5 · 10. lecke', label: 'HSK 5 · 10. lecke',
  title: 'Hogyan tanuljunk nyelvet? — muszáj sokat beszélni',
  lead: 'Nyelvtanulási tanácsokat adsz: kifejezed, hogy valami elengedhetetlen (非…不可), kettős tagadással nyomatékosítasz (不能不 · 没有…不), elmondod, minek tekintesz valamit (把…当作 · 看作), színesen mondod, hogy kedvedre csináltál valamit (玩儿个痛快), és szerényen kicsinyítesz (只不过).',
  cando: [
    'Elengedhetetlen dolgot vagy elszántságot fejezel ki: 非…不可.',
    'Kettős tagadással nyomatékosítasz: 不能不…, 没有…不….',
    'Elmondod, minek tekintesz valamit: 把 A 当作 / 看作 B.',
    'Színesen beszélsz (ige + 个 + kiegészítő), és szerényen kicsinyítesz (只不过).'
  ],
  intro: [
    'Xiao Li magyarul szeretne tanulni, és Annát kérdezi: hogyan tanult meg ő ilyen jól kínaiul? Anna megosztja a módszereit, és nyelvcserét ajánl.',
    'Ebben a leckében a nyomatékos beszéd eszközeit tanulod: a kettős tagadást, a „muszáj" erős formáját és a színes, beszélt nyelvi szerkezeteket.'
  ],
  dialogue: {
    title: 'Nyelvcsere',
    scene: 'Péntek délben az iroda közelében, egy tésztázóban. Xiao Li és Anna.',
    lines: [
      { who: 'Xiao Li', zh: '{我|wǒ}{想|xiǎng}{学|xué}{匈牙利|Xiōng·yá·lì}{语|yǔ}，{可是|kě·shì}{听|tīng}{说|shuō}{非常|fēi·cháng}{难|nán}。', hu: 'Szeretnék magyarul tanulni, de azt hallottam, nagyon nehéz.' },
      { who: 'Anna', zh: '{难|nán}{是|shì}{难|nán}，{只不过|zhǐ bú guò}{需要|xū·yào}{多|duō}{花|huā}{点儿|diǎnr}{时间|shí·jiān}。{想|xiǎng}{学|xué}{好|hǎo}{一|yì}{门|mén}{语言|yǔ yán}，{非|fēi}{多|duō}{听|tīng}{多|duō}{说|shuō}{不可|bù kě}。', hu: 'Nehéz, az igaz, csak több időt kell rászánni. Ha valaki jól meg akar tanulni egy nyelvet, annak muszáj sokat hallgatnia és beszélnie.' },
      { who: 'Xiao Li', zh: '{你|nǐ}{当初|dāng chū}{是|shì}{怎么|zěn·me}{学|xué}{汉语|Hàn·yǔ}{的|de}？', hu: 'Te annak idején hogyan tanultál kínaiul?' },
      { who: 'Anna', zh: '{我|wǒ}{把|bǎ}{每|měi}{个|ge}{中国|Zhōng·guó}{朋友|péng·you}{都|dōu}{当作|dàng zuò}{老师|lǎo·shī}，{每天|měi tiān}{跟|gēn}{他们|tā·men}{聊|liáo}{天儿|tiānr}。{我|wǒ}{不能不|bù néng bù}{说|shuō}，{这|zhè}{个|ge}{办法|bàn·fǎ}{真|zhēn}{有|yǒu}{用|yòng}。', hu: 'Minden kínai barátomat tanárnak tekintettem, és minden nap beszélgettem velük. El kell ismernem, ez a módszer tényleg működik.' },
      { who: 'Xiao Li', zh: '{那|nà}{语法|yǔ fǎ}{呢|ne}？', hu: 'És a nyelvtan?' },
      { who: 'Anna', zh: '{我|wǒ}{把|bǎ}{语法|yǔ fǎ}{看作|kàn zuò}{工具|gōng jù}，{用|yòng}{多|duō}{了|le}{自然|zì rán}{就|jiù}{会|huì}{了|le}。{没有|méi·yǒu}{人|rén}{不|bú}{会|huì}{犯|fàn}{错|cuò}{的|de}。', hu: 'A nyelvtant eszköznek tekintem: ha sokat használod, magától rögzül. Nincs ember, aki ne hibázna.' },
      { who: 'Xiao Li', zh: '{那|nà}{从|cóng}{明天|míng·tiān}{起|qǐ}，{你|nǐ}{教|jiāo}{我|wǒ}{匈牙利|Xiōng·yá·lì}{语|yǔ}，{我|wǒ}{陪|péi}{你|nǐ}{练|liàn}{汉语|Hàn·yǔ}。{等|děng}{我|wǒ}{学|xué}{会|huì}{了|le}，{我们|wǒ·men}{去|qù}{布达佩斯|Bù·dá·pèi·sī}{玩儿|wánr}{个|ge}{痛快|tòng·kuai}！', hu: 'Akkor holnaptól te tanítasz magyarul, én pedig gyakorlok veled kínaiul. Ha megtanultam, elmegyünk Budapestre, és kiélvezzük!' }
    ],
    notes: [
      'A {一门语言|yì mén yǔyán} „egy nyelv": a {门|mén} a tantárgyak, nyelvek, mesterségek mérőszava.',
      'Az {难是难|nán shì nán} „nehéz, az igaz (de…)": az A {是|shì} A szerkezet elismer valamit, utána ellenvetés jön.',
      'A {犯错|fàn cuò} „hibát vét", az {当初|dāngchū} „annak idején, kezdetben".'
    ]
  },
  points: [
    {
      title: '{非|fēi} … {不可|bùkě}', sub: 'muszáj …; mindenképp …',
      pattern: 'A + {非|fēi} + ige(kifejezés) + {不可|bù kě}',
      body: 'Szó szerint „ha nem …, nem lehet": erős <b>szükségszerűség</b> vagy <b>elszántság</b>. {想学好一门语言，非多听多说不可|xiǎng xué hǎo yì mén yǔyán, fēi duō tīng duō shuō bùkě} „aki jól meg akar tanulni egy nyelvet, annak muszáj sokat hallgatnia és beszélnie", {这个电影我非看不可|zhège diànyǐng wǒ fēi kàn bùkě} „ezt a filmet mindenképp megnézem". Erősebb, mint a {必须|bìxū}.',
      examples: [
        { zh: '{想|xiǎng}{学|xué}{好|hǎo}{一|yì}{门|mén}{语言|yǔ yán}，{非|fēi}{多|duō}{听|tīng}{多|duō}{说|shuō}{不可|bù kě}。', hu: 'Aki jól meg akar tanulni egy nyelvet, annak muszáj sokat hallgatnia és beszélnie.' },
        { zh: '{这|zhè}{个|ge}{电影|diàn·yǐng}{大家|dà·jiā}{都|dōu}{说|shuō}{好|hǎo}，{我|wǒ}{非|fēi}{看|kàn}{不可|bù kě}。', hu: 'Ezt a filmet mindenki dicséri, mindenképp megnézem.' }
      ]
    },
    {
      title: 'Kettős tagadás', sub: '{不能不|bù néng bù} · {没有|méi·yǒu}…{不|bù} · {不是不|bú shì bù}',
      pattern: '{不能不|bù néng bù} + ige · {没有|méi·yǒu} + A + {不|bù} + ige · {不是|bú shì}{不|bù} + ige',
      body: 'Két tagadás együtt <b>nyomatékos állítás</b>: {我不能不说，这个办法真有用|wǒ bù néng bù shuō, zhège bànfǎ zhēn yǒuyòng} „el kell ismernem (nem mondhatom, hogy nem), ez működik", {没有人不会犯错|méiyǒu rén bú huì fàn cuò} „nincs ember, aki ne hibázna" = mindenki hibázik. A {不是不|bú shì bù} viszont tompít: {我不是不想去|wǒ bú shì bù xiǎng qù} „nem arról van szó, hogy nem akarok menni (de…)".',
      tables: [
        { caption: 'Két tagadás, egy állítás',
          head: ['Szerkezet', 'Jelentés', 'Példa'],
          rows: [
            ['{不能不|bù néng bù}', 'muszáj, el kell', '{不能不|bù néng bù}{承认|chéng rèn}'],
            ['{没有|méi·yǒu}…{不|bù}…', 'mindenki, minden', '{没有|méi·yǒu}{人|rén}{不|bù}{喜欢|xǐ·huan}'],
            ['{不是|bú shì}{不|bù}…', 'nem arról van szó, hogy nem', '{不是|bú shì}{不|bù}{想|xiǎng}{去|qù}']
          ] }
      ],
      examples: [
        { zh: '{我|wǒ}{不能不|bù néng bù}{说|shuō}，{这|zhè}{个|ge}{办法|bàn·fǎ}{真|zhēn}{有|yǒu}{用|yòng}。', hu: 'El kell ismernem, ez a módszer tényleg működik.' },
        { zh: '{没有|méi·yǒu}{人|rén}{不|bù}{喜欢|xǐ·huan}{她|tā}{做|zuò}{的|de}{菜|cài}。', hu: 'Mindenki szereti a főztjét.' }
      ]
    },
    {
      title: '{把|bǎ} … {当作|dàngzuò} · {看作|kànzuò}', sub: '… -t … -nak tekint',
      pattern: 'A + {把|bǎ} + B + {当作|dàng zuò} / {看作|kàn zuò} / {当成|dàng chéng} + C',
      body: 'Azt mondja meg, hogy valaki <b>valamit valaminek tekint, valamiként kezel</b>: {我把每个中国朋友都当作老师|wǒ bǎ měi ge Zhōngguó péngyou dōu dàngzuò lǎoshī} „minden kínai barátomat tanárnak tekintettem", {我把语法看作工具|wǒ bǎ yǔfǎ kànzuò gōngjù} „a nyelvtant eszköznek tekintem". A {当作|dàngzuò} inkább „úgy bánik vele", a {看作|kànzuò} inkább „úgy látja"; a {当成|dàngchéng} beszéltebb. Figyelj: a {当|dàng} itt negyedik hangú.',
      examples: [
        { zh: '{我|wǒ}{把|bǎ}{每|měi}{个|ge}{中国|Zhōng·guó}{朋友|péng·you}{都|dōu}{当作|dàng zuò}{老师|lǎo·shī}。', hu: 'Minden kínai barátomat tanárnak tekintettem.' },
        { zh: '{她|tā}{把|bǎ}{这|zhè}{份|fèn}{工作|gōng·zuò}{看作|kàn zuò}{一|yí}{次|cì}{学习|xué·xí}{的|de}{机会|jī·huì}。', hu: 'Ezt a munkát tanulási lehetőségnek tekinti.' }
      ]
    },
    {
      title: 'ige + {个|ge} + kiegészítő', sub: 'alaposan, kedvére (beszélt)',
      pattern: 'ige + {个|ge} + melléknév / kiegészítő',
      body: 'Beszélt nyelvben az ige és az eredményt kifejező szó közé {个|ge} ékelődhet, és ez a cselekvést <b>teljes, alapos, kiadós</b> színezetűvé teszi: {玩儿个痛快|wánr ge tòngkuai} „kiélvezi, kedvére szórakozik", {吃个饱|chī ge bǎo} „jóllakik rendesen", {问个清楚|wèn ge qīngchu} „pontosan megkérdezi", {睡个好觉|shuì ge hǎo jiào} „jól kialussza magát".',
      examples: [
        { zh: '{我们|wǒ·men}{去|qù}{布达佩斯|Bù·dá·pèi·sī}{玩儿|wánr}{个|ge}{痛快|tòng·kuai}！', hu: 'Elmegyünk Budapestre, és kiélvezzük!' },
        { zh: '{这|zhè}{件|jiàn}{事|shì}{我|wǒ}{一定|yí dìng}{要|yào}{问|wèn}{个|ge}{清楚|qīng·chu}。', hu: 'Ezt mindenképp pontosan meg kell kérdeznem.' }
      ]
    },
    {
      title: '{只不过|zhǐbúguò}', sub: 'csak éppen, mindössze',
      pattern: '…，{只不过|zhǐ bú guò} + (kisebb) megszorítás · A + {只不过|zhǐ bú guò} + ige',
      body: 'Az {只不过|zhǐbúguò} <b>kicsinyít, tompít</b>: valami nem olyan nagy dolog, „csak éppen…". {难是难，只不过需要多花点儿时间|nán shì nán, zhǐbúguò xūyào duō huā diǎnr shíjiān} „nehéz, az igaz, csak több időt kell rászánni", {我只不过开个玩笑|wǒ zhǐbúguò kāi ge wánxiào} „csak vicceltem". Gyakran {而已|éryǐ} „és ennyi" zárja.',
      examples: [
        { zh: '{难|nán}{是|shì}{难|nán}，{只不过|zhǐ bú guò}{需要|xū·yào}{多|duō}{花|huā}{点儿|diǎnr}{时间|shí·jiān}。', hu: 'Nehéz, az igaz, csak több időt kell rászánni.' },
        { zh: '{别|bié}{生气|shēng qì}，{我|wǒ}{只不过|zhǐ bú guò}{开|kāi}{个|ge}{玩笑|wán xiào}。', hu: 'Ne haragudj, csak vicceltem.' }
      ]
    }
  ],
  phrases: [
    { zh: '{一言为定|yì yán wéi dìng}！', hu: 'Áll az alku!' },
    { zh: '{活|huó}{到|dào}{老|lǎo}，{学|xué}{到|dào}{老|lǎo}。', hu: 'Tanulni sosem késő.' },
    { zh: '{我|wǒ}{只不过|zhǐ bú guò}{开|kāi}{个|ge}{玩笑|wán xiào}。', hu: 'Csak vicceltem.' },
    { zh: '{慢慢|màn màn}{就|jiù}{习惯|xí·guàn}{了|le}。', hu: 'Lassan megszokod.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{只不过|zhǐ bú guò}', pinyin: 'zhǐbúguò', hu: 'csak éppen, mindössze' },
        { zh: '{当作|dàng zuò}', pinyin: 'dàngzuò', hu: '…-nak tekint, …-ként kezel' },
        { zh: '{看作|kàn zuò}', pinyin: 'kànzuò', hu: '…-nak tekint' },
        { zh: '{痛快|tòng·kuai}', pinyin: 'tòngkuai', hu: 'kedvére való; felszabadult' },
        { zh: '{语法|yǔ fǎ}', pinyin: 'yǔfǎ', hu: 'nyelvtan' },
        { zh: '{工具|gōng jù}', pinyin: 'gōngjù', hu: 'eszköz' },
        { zh: '{自然|zì rán}', pinyin: 'zìrán', hu: 'természetes(en)' },
        { zh: '{当初|dāng chū}', pinyin: 'dāngchū', hu: 'annak idején, kezdetben' },
        { zh: '{发音|fā yīn}', pinyin: 'fāyīn', hu: 'kiejtés' },
        { zh: '{词汇|cí huì}', pinyin: 'cíhuì', hu: 'szókincs' },
        { zh: '{掌握|zhǎng wò}', pinyin: 'zhǎngwò', hu: 'elsajátít, birtokol' },
        { zh: '{母语|mǔ yǔ}', pinyin: 'mǔyǔ', hu: 'anyanyelv' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{一言为定|yì yán wéi dìng}', pinyin: 'yì yán wéi dìng', hu: 'áll az alku' },
        { zh: '{外语|wài yǔ}', pinyin: 'wàiyǔ', hu: 'idegen nyelv' },
        { zh: '{交换|jiāo huàn}', pinyin: 'jiāohuàn', hu: 'csere; kicserél' },
        { zh: '{犯|fàn}', pinyin: 'fàn', hu: '(hibát) elkövet' }
      ] }
  ],
  culture: [
    { title: 'Nyelvcsere-partner', text: 'Kínában sok fiatal keres {语伴|yǔbàn} „nyelvpartnert": egy külföldivel váltott időben gyakorolják egymás anyanyelvét. A nagyvárosokban nyelvcsere-esteket is rendeznek kávézókban, ahol asztalonként más-más nyelven folyik a beszélgetés.' },
    { title: 'Magyar a kínai szemével', text: 'A kínai anyanyelvűeknek a magyarban főleg a ragozás és a hosszú, toldalékos szavak nehezek, a kiejtés viszont meglepően könnyen megy. Fordítva: a magyaroknak a tónusok és az írásjegyek a legnagyobb kihívás — a nyelvtan viszont sok szempontból egyszerűbb.' }
  ],
  reading: {
    title: '{我|wǒ}{的|de}{学习|xué·xí}{方法|fāng·fǎ}', titleHu: 'Az én tanulási módszerem',
    text: [
      { zh: '{安娜|Ān·nà}{刚|gāng}{来|lái}{中国|Zhōng·guó}{的|de}{时候|shí·hou}，{只|zhǐ}{会|huì}{说|shuō}{几|jǐ}{句|jù}{简单|jiǎn·dān}{的|de}{汉语|Hàn·yǔ}。', hu: 'Amikor Anna Kínába érkezett, csak néhány egyszerű mondatot tudott kínaiul.' },
      { zh: '{她|tā}{发现|fā·xiàn}，{想|xiǎng}{提高|tí gāo}{口语|kǒu yǔ}，{非|fēi}{跟|gēn}{中国|Zhōng·guó}{人|rén}{多|duō}{交流|jiāo·liú}{不可|bù kě}。', hu: 'Rájött, hogy ha fejleszteni akarja a beszédkészségét, muszáj sokat beszélgetnie kínaiakkal.' },
      { zh: '{于是|yú·shì}{她|tā}{把|bǎ}{每|měi}{一|yí}{次|cì}{聊|liáo}{天儿|tiānr}{都|dōu}{看作|kàn zuò}{一|yì}{节|jié}{课|kè}，{把|bǎ}{新|xīn}{学|xué}{的|de}{词|cí}{记|jì}{在|zài}{本子|běn·zi}{上|shang}。', hu: 'Ezért minden beszélgetést tanórának tekintett, és a tanult új szavakat felírta egy füzetbe.', par: true },
      { zh: '{她|tā}{说|shuō}：“{没有|méi·yǒu}{一|yí}{个|ge}{人|rén}{学|xué}{外语|wài yǔ}{不|bú}{犯|fàn}{错|cuò}，{只不过|zhǐ bú guò}{有|yǒu}{的|de}{人|rén}{怕|pà}{说|shuō}，{有|yǒu}{的|de}{人|rén}{不|bú}{怕|pà}。”', hu: 'Azt mondja: „Nincs olyan nyelvtanuló, aki ne hibázna — csak van, aki fél megszólalni, és van, aki nem."' },
      { zh: '{现在|xiàn·zài}{她|tā}{和|hé}{小|Xiǎo}{李|Lǐ}{每|měi}{周|zhōu}{见|jiàn}{两|liǎng}{次|cì}{面|miàn}，{一|yí}{个|ge}{学|xué}{匈牙利|Xiōng·yá·lì}{语|yǔ}，{一|yí}{个|ge}{练|liàn}{汉语|Hàn·yǔ}。', hu: 'Most Xiao Livel hetente kétszer találkoznak: egyikük magyarul tanul, a másik kínaiul gyakorol.', par: true }
    ],
    words: [ { zh: '{口语|kǒu yǔ}', hu: 'beszélt nyelv, beszédkészség' } ],
    questions: [
      { q: 'Mennyit tudott Anna kínaiul az elején?', a: 'csak néhány egyszerű mondatot', wrong: ['már folyékonyan beszélt', 'semmit', 'csak írni tudott'], why: '{只会说几句简单的汉语|zhǐ huì shuō jǐ jù jiǎndān de Hànyǔ}.' },
      { q: 'Mire jött rá Anna?', a: 'muszáj sokat beszélgetnie kínaiakkal', wrong: ['elég könyvből tanulni', 'tanárra nincs szükség', 'a nyelvtan a legfontosabb'], why: '{非跟中国人多交流不可|fēi gēn Zhōngguó rén duō jiāoliú bùkě}.' },
      { q: 'Minek tekintett minden beszélgetést?', a: 'tanórának', wrong: ['vizsgának', 'szórakozásnak', 'munkának'], why: '{把每一次聊天儿都看作一节课|bǎ měi yí cì liáo tiānr dōu kànzuò yì jié kè}.' },
      { q: 'Mi a különbség Anna szerint a nyelvtanulók között?', a: 'van, aki fél megszólalni', wrong: ['van, aki sosem hibázik', 'van, aki tehetségtelen', 'van, aki nem tanul nyelvtant'], why: '{只不过有的人怕说，有的人不怕|zhǐbúguò yǒude rén pà shuō, yǒude rén bú pà}.' }
    ]
  },
  quiz: [
    { q: '„Aki jól meg akar tanulni egy nyelvet, annak muszáj sokat beszélnie."', a: '{想|xiǎng}{学|xué}{好|hǎo}{语言|yǔ yán}，{非|fēi}{多|duō}{说|shuō}{不可|bù kě}。', wrong: ['{想|xiǎng}{学|xué}{好|hǎo}{语言|yǔ yán}，{不可|bù kě}{多|duō}{说|shuō}{非|fēi}。', '{非|fēi}{想|xiǎng}{学|xué}{好|hǎo}{语言|yǔ yán}，{多|duō}{说|shuō}{不|bù}{可以|kě·yǐ}。', '{想|xiǎng}{学|xué}{好|hǎo}{语言|yǔ yán}，{多|duō}{非|fēi}{说|shuō}{可|kě}{不|bù}。'], why: '{非|fēi} + ige + {不可|bùkě}.', point: 1 },
    { q: 'Mit jelent: {这个电影我非看不可|zhège diànyǐng wǒ fēi kàn bùkě}。', a: 'Ezt a filmet mindenképp megnézem.', wrong: ['Ezt a filmet nem szabad megnéznem.', 'Ezt a filmet nem tudom megnézni.', 'Ezt a filmet már láttam.'], why: '{非|fēi}…{不可|bùkě} „mindenképp".', point: 1 },
    { q: 'Mit jelent: {没有人不会犯错|méiyǒu rén bú huì fàn cuò}。', a: 'Mindenki hibázik.', wrong: ['Senki sem hibázik.', 'Senki sem tudja, mi a hiba.', 'Nem szabad hibázni.'], why: 'Kettős tagadás = állítás.', point: 2 },
    { q: '„El kell ismernem, ez a módszer működik."', a: '{我|wǒ}{不能不|bù néng bù}{说|shuō}，{这|zhè}{个|ge}{办法|bàn·fǎ}{有|yǒu}{用|yòng}。', wrong: ['{我|wǒ}{不能|bù néng}{说|shuō}，{这|zhè}{个|ge}{办法|bàn·fǎ}{有|yǒu}{用|yòng}。', '{我|wǒ}{不|bù}{说|shuō}{不能|bù néng}，{这|zhè}{个|ge}{办法|bàn·fǎ}{有|yǒu}{用|yòng}。', '{不能|bù néng}{我|wǒ}{不|bù}{说|shuō}{这|zhè}{个|ge}{有|yǒu}{用|yòng}{办法|bàn·fǎ}。'], why: '{不能不|bù néng bù} „muszáj".', point: 2 },
    { q: 'Mit jelent: {我不是不想去|wǒ bú shì bù xiǎng qù}。', a: 'Nem az, hogy nem akarok menni.', wrong: ['Egyáltalán nem akarok elmenni.', 'Nagyon szeretnék elmenni oda.', 'Már tegnap elmentem oda.'], why: 'A {不是不|bú shì bù} tompít.', point: 2 },
    { q: '„Minden barátomat tanárnak tekintettem."', a: '{我|wǒ}{把|bǎ}{每|měi}{个|ge}{朋友|péng·you}{都|dōu}{当作|dàng zuò}{老师|lǎo·shī}。', wrong: ['{我|wǒ}{当作|dàng zuò}{每|měi}{个|ge}{朋友|péng·you}{都|dōu}{把|bǎ}{老师|lǎo·shī}。', '{我|wǒ}{把|bǎ}{老师|lǎo·shī}{都|dōu}{当作|dàng zuò}{每|měi}{个|ge}{朋友|péng·you}{了|le}{吗|ma}。', '{把|bǎ}{我|wǒ}{每|měi}{个|ge}{朋友|péng·you}{老师|lǎo·shī}{都|dōu}{当作|dàng zuò}。'], why: 'A + {把|bǎ} B + {当作|dàngzuò} + C.', point: 3 },
    { q: 'Hogyan ejtjük a {当作|dàngzuò} {当|dāng}-jét?', a: 'negyedik hangon: dàng', wrong: ['első hangon: dāng', 'harmadik hangon: dǎng', 'semleges hangon: dang'], why: '„…-nak tekint" jelentésben {当|dàng}.', point: 3 },
    { q: '„Elmegyünk Budapestre, és kiélvezzük!"', a: '{我们|wǒ·men}{去|qù}{布达佩斯|Bù·dá·pèi·sī}{玩儿|wánr}{个|ge}{痛快|tòng·kuai}！', wrong: ['{我们|wǒ·men}{去|qù}{布达佩斯|Bù·dá·pèi·sī}{痛快|tòng·kuai}{个|ge}{玩儿|wánr}！', '{我们|wǒ·men}{个|ge}{去|qù}{布达佩斯|Bù·dá·pèi·sī}{玩儿|wánr}{痛快|tòng·kuai}！', '{我们|wǒ·men}{去|qù}{个|ge}{布达佩斯|Bù·dá·pèi·sī}{痛快|tòng·kuai}{玩儿|wánr}！'], why: 'Ige + {个|ge} + kiegészítő.', point: 4 },
    { q: 'Mit jelent: {今天晚上我要睡个好觉|jīntiān wǎnshang wǒ yào shuì ge hǎo jiào}。', a: 'Ma este jól kialszom magam.', wrong: ['Ma este nem tudok aludni.', 'Ma este korán kelek.', 'Ma este egy órát alszom.'], why: '{睡个好觉|shuì ge hǎo jiào} „jót alszik".', point: 4 },
    { q: '„Ne haragudj, csak vicceltem."', a: '{别|bié}{生气|shēng qì}，{我|wǒ}{只不过|zhǐ bú guò}{开|kāi}{个|ge}{玩笑|wán xiào}。', wrong: ['{别|bié}{生气|shēng qì}，{我|wǒ}{开|kāi}{个|ge}{玩笑|wán xiào}{只不过|zhǐ bú guò}{了|le}。', '{只不过|zhǐ bú guò}{别|bié}{生气|shēng qì}，{我|wǒ}{开|kāi}{玩笑|wán xiào}{个|ge}。', '{别|bié}{只不过|zhǐ bú guò}{生气|shēng qì}，{我|wǒ}{开|kāi}{个|ge}{玩笑|wán xiào}。'], why: 'A + {只不过|zhǐbúguò} + ige.', point: 5 },
    { q: 'Mit fejez ki az {只不过|zhǐbúguò}?', a: 'kicsinyítést', wrong: ['fokozást', 'feltételt', 'tiltást'], why: '„Csak éppen, mindössze".', point: 5 },
    { q: 'Mit jelent a {语法|yǔfǎ}?', a: 'nyelvtan', wrong: ['szókincs', 'kiejtés', 'helyesírás'], why: '{把语法看作工具|bǎ yǔfǎ kànzuò gōngjù}.' },
    { q: 'Mit jelent a {母语|mǔyǔ}?', a: 'anyanyelv', wrong: ['idegen nyelv', 'nyelvjárás', 'írott nyelv'], why: '{母|mǔ} „anya" + {语|yǔ} „nyelv".' },
    { q: 'Mit jelent: {一言为定|yì yán wéi dìng}！', a: 'Áll az alku!', wrong: ['Egy szót se!', 'Majd meglátjuk!', 'Nem értem!'], why: 'Megállapodás megerősítése.' },
    { q: 'Mit jelent a {掌握|zhǎngwò}?', a: 'elsajátít', wrong: ['elfelejt', 'kiejt', 'lefordít'], why: '{掌握一门语言|zhǎngwò yì mén yǔyán} „elsajátít egy nyelvet".' },
    { q: 'Mit jelent a {当初|dāngchū}?', a: 'annak idején', wrong: ['manapság', 'hamarosan', 'mindig'], why: '{你当初是怎么学的|nǐ dāngchū shì zěnme xué de}？' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 5 · 11. LECKE — 相当, 极其, 格外, 得很 · 得不得了, 简直
   ════════════════════════════════════════════════════ */
{
  id: 'l81', no: 81, badge: '11', kicker: 'HSK 5 · 11. lecke', label: 'HSK 5 · 11. lecke',
  title: 'Vásárlási láz — valóságos raktár!',
  lead: 'Túlzásba vitt vásárlásról beszélsz: fokozod a mértéket (相当, 极其), összeveted a szokásossal (格外), színesen nyomatékosítasz (…得很 · …得不得了), és túlzással élsz (简直).',
  cando: [
    'Megkülönbözteted a fokozó határozókat: 相当 („elég nagyon"), 极其 („rendkívül").',
    'Kifejezed, hogy valami a szokásosnál jobban áll fenn: 格外….',
    'Színes fokhatározót használsz: …得很, …得不得了.',
    'Túlzással nyomatékosítasz: 简直….'
  ],
  intro: [
    'November közepe van, a nagy akciós napok után. Anna hazaér, és az ajtó előtt egy halom dobozt talál — mind Lin Jingéi.',
    'Ebben a leckében a mérték és a fokozás finom eszközeit tanulod: a {很|hěn} és a {非常|fēicháng} mellé árnyaltabb, választékosabb és színesebb formákat.'
  ],
  dialogue: {
    title: 'Dobozhegy az előszobában',
    scene: 'November, este Anna és Lin Jing lakásában.',
    lines: [
      { who: 'Anna', zh: '{林静|Lín Jìng}，{门口|mén kǒu}{这些|zhè·xiē}{箱子|xiāng·zi}{都|dōu}{是|shì}{你|nǐ}{的|de}？{简直|jiǎn·zhí}{像|xiàng}{个|ge}{小|xiǎo}{仓库|cāng kù}！', hu: 'Lin Jing, ezek a dobozok az ajtó előtt mind a tieid? Valóságos kis raktár!' },
      { who: 'Lin Jing', zh: '{哈哈|hā·hā}，{这|zhè}{几|jǐ}{天|tiān}{打|dǎ}{折|zhé}{打|dǎ}{得|de}{厉害|lì·hai}，{东西|dōng·xi}{便宜|pián·yi}{得|de}{不得了|bù dé liǎo}，{我|wǒ}{就|jiù}{忍不住|rěn bu zhù}{多|duō}{买|mǎi}{了|le}{一些|yì xiē}。', hu: 'Haha, ezekben a napokban óriási akciók voltak, minden hihetetlenül olcsó volt, nem bírtam ki, és vettem egy keveset.' },
      { who: 'Anna', zh: '{一些|yì xiē}？{你|nǐ}{这|zhè}{次|cì}{花|huā}{了|le}{多少|duō·shao}{钱|qián}？', hu: 'Egy keveset? Mennyit költöttél?' },
      { who: 'Lin Jing', zh: '{相当|xiāng dāng}{多|duō}……{差不多|chà·bu·duō}{是|shì}{一|yí}{个|ge}{月|yuè}{的|de}{工资|gōng·zī}。', hu: 'Elég sokat… nagyjából egy havi fizetést.' },
      { who: 'Anna', zh: '{这|zhè}{也|yě}{太|tài}{夸张|kuā zhāng}{了|le}！{你|nǐ}{真|zhēn}{的|de}{需要|xū·yào}{这么|zhè·me}{多|duō}{东西|dōng·xi}{吗|ma}？', hu: 'Ez azért túlzás! Tényleg szükséged van ennyi mindenre?' },
      { who: 'Lin Jing', zh: '{极其|jí qí}{需要|xū·yào}！{你|nǐ}{看|kàn}{这|zhè}{件|jiàn}{大衣|dà·yī}，{今年|jīn·nián}{冬天|dōng·tiān}{格外|gé wài}{冷|lěng}，{正好|zhèng hǎo}{穿|chuān}。', hu: 'Rendkívül nagy szükségem van rá! Nézd ezt a kabátot: idén a tél szokatlanul hideg, épp jó lesz.' },
      { who: 'Lin Jing', zh: '{不过|bú·guò}{说|shuō}{实话|shí huà}，{我|wǒ}{现在|xiàn·zài}{后悔|hòu huǐ}{得|de}{很|hěn}……{下|xià}{次|cì}{一定|yí dìng}{理性|lǐ xìng}{消费|xiāo fèi}！', hu: 'De őszintén szólva most nagyon bánom… legközelebb biztosan átgondoltabban vásárolok!' }
    ],
    notes: [
      'Az {打折打得厉害|dǎ zhé dǎ de lìhai} „nagyon nagy az árengedmény": a {厉害|lìhai} „heves, erős; nagyon".',
      'A {理性消费|lǐxìng xiāofèi} „átgondolt, észszerű vásárlás" — gyakori jelszó a nagy akciók idején.',
      'Az {大衣|dàyī} „hosszú télikabát" (HSK 1-es szó).'
    ]
  },
  points: [
    {
      title: '{相当|xiāngdāng}', sub: 'elég (nagyon), meglehetősen',
      pattern: '{相当|xiāng dāng} + melléknév / ige · A {相当于|xiāng dāng yú} B',
      body: 'A {相当|xiāngdāng} „meglehetősen, elég" magas fokot jelöl, de visszafogottabban, mint a {非常|fēicháng}: {相当多|xiāngdāng duō} „elég sok", {相当不错|xiāngdāng búcuò} „egész jó". A {相当于|xiāngdāngyú} „megfelel valaminek, annyi, mint": {一百块相当于十二欧元|yì bǎi kuài xiāngdāngyú shí\'èr ōuyuán} „száz jüan nagyjából tizenkét euró".',
      examples: [
        { zh: '{这|zhè}{次|cì}{我|wǒ}{花|huā}{的|de}{钱|qián}{相当|xiāng dāng}{多|duō}。', hu: 'Ezúttal elég sok pénzt költöttem.' },
        { zh: '{你|nǐ}{的|de}{汉语|Hàn·yǔ}{已经|yǐ·jīng}{相当|xiāng dāng}{不错|bú cuò}{了|le}。', hu: 'A kínaid már egészen jó.' }
      ]
    },
    {
      title: '{极其|jíqí}', sub: 'rendkívül (írott)',
      pattern: '{极其|jí qí} + kétszótagú melléknév / ige',
      body: 'A {极其|jíqí} „rendkívül, a legnagyobb mértékben" írott, ünnepélyes fokozó, főleg <b>kétszótagú</b> melléknevek és igék előtt: {极其重要|jíqí zhòngyào} „rendkívül fontos", {极其需要|jíqí xūyào} „rendkívül szükséges". Egyszótagú melléknév elé inkább {非常|fēicháng} vagy {极了|jí le} kell. Lin Jing a beszélgetésben tréfásan, túlzó stílusban használja.',
      examples: [
        { zh: '{这|zhè}{次|cì}{会议|huì·yì}{极其|jí qí}{重要|zhòng·yào}，{大家|dà·jiā}{一定|yí dìng}{要|yào}{准时|zhǔn shí}{参加|cān·jiā}。', hu: 'Ez az értekezlet rendkívül fontos, mindenki pontosan jelenjen meg.' },
        { zh: '{山|shān}{里|li}{的|de}{生活|shēng·huó}{极其|jí qí}{简单|jiǎn·dān}。', hu: 'Az élet a hegyekben rendkívül egyszerű.' }
      ],
      mistakes: [
        { bad: '{这|zhè}{个|ge}{菜|cài}{极其|jí qí}{好|hǎo}。', good: '{这|zhè}{个|ge}{菜|cài}{好吃|hǎo chī}{极|jí}{了|le}。', why: 'A {极其|jíqí} kétszótagú szó elé illik; egyszótagúnál {极了|jí le} vagy {非常|fēicháng}.' }
      ]
    },
    {
      title: '{格外|géwài}', sub: 'különösen, a szokásosnál jobban',
      pattern: 'A + {格外|gé wài} + melléknév / ige',
      body: 'A {格外|géwài} azt jelzi, hogy valami <b>a szokásosnál, a vártnál</b> erősebb: {今年冬天格外冷|jīnnián dōngtiān géwài lěng} „idén a tél szokatlanul hideg", {雨后的空气格外新鲜|yǔ hòu de kōngqì géwài xīnxiān} „eső után a levegő különösen friss". Mindig ott van mögötte egy összehasonlítás a megszokottal.',
      examples: [
        { zh: '{今年|jīn·nián}{冬天|dōng·tiān}{格外|gé wài}{冷|lěng}。', hu: 'Idén a tél szokatlanul hideg.' },
        { zh: '{下|xià}{过|guo}{雨|yǔ}{以后|yǐ·hòu}，{空气|kōng qì}{格外|gé wài}{新鲜|xīn·xiān}。', hu: 'Eső után a levegő különösen friss.' }
      ]
    },
    {
      title: '…{得很|de hěn} · …{得不得了|de bùdéliǎo}', sub: 'nagyon · hihetetlenül (beszélt)',
      pattern: 'melléknév / érzelmet jelentő ige + {得很|de hěn} / {得不得了|de bù dé liǎo}',
      body: 'A melléknév vagy érzelmet kifejező ige után álló fokhatározó: {后悔得很|hòuhuǐ de hěn} „nagyon bánja", {便宜得不得了|piányi de bùdéliǎo} „hihetetlenül olcsó", {高兴得不得了|gāoxìng de bùdéliǎo} „nem fér a bőrébe". A {得不得了|de bùdéliǎo} erősebb és színesebb, mint a {得很|de hěn}. Beszélt nyelvi; a fokozó itt az állítmány <b>után</b> áll.',
      examples: [
        { zh: '{双十一|Shuāng Shí yī}{的|de}{时候|shí·hou}，{东西|dōng·xi}{便宜|pián·yi}{得|de}{不得了|bù dé liǎo}。', hu: 'A „Szinglik napján" minden hihetetlenül olcsó.' },
        { zh: '{买|mǎi}{了|le}{这么|zhè·me}{多|duō}{东西|dōng·xi}，{我|wǒ}{现在|xiàn·zài}{后悔|hòu huǐ}{得|de}{很|hěn}。', hu: 'Ennyi mindent vettem, most nagyon bánom.' }
      ]
    },
    {
      title: '{简直|jiǎnzhí}', sub: 'egyenesen, valósággal (túlzás)',
      pattern: 'A + {简直|jiǎn·zhí} + ({像|xiàng} / {是|shì} / {太|tài}…{了|le})',
      body: 'A {简直|jiǎnzhí} <b>túlzással</b> nyomatékosít: „egyenesen, szinte, valósággal". {简直像个小仓库|jiǎnzhí xiàng ge xiǎo cāngkù} „valóságos kis raktár", {这简直太好了|zhè jiǎnzhí tài hǎo le} „ez egyenesen fantasztikus". A HSK 4-ben a {简直不敢相信|jiǎnzhí bù gǎn xiāngxìn} „alig merem elhinni" fordulatban már találkoztál vele.',
      examples: [
        { zh: '{门口|mén kǒu}{的|de}{箱子|xiāng·zi}{简直|jiǎn·zhí}{像|xiàng}{个|ge}{小|xiǎo}{仓库|cāng kù}。', hu: 'Az ajtó előtti dobozok valóságos kis raktárt alkotnak.' },
        { zh: '{他|tā}{做|zuò}{的|de}{菜|cài}{简直|jiǎn·zhí}{比|bǐ}{饭馆|fàn guǎn}{的|de}{还|hái}{好吃|hǎo chī}。', hu: 'A főztje egyenesen finomabb, mint az étteremé.' }
      ]
    }
  ],
  phrases: [
    { zh: '{太|tài}{夸张|kuā zhāng}{了|le}！', hu: 'Ez túlzás!' },
    { zh: '{买|mǎi}{买|mǎi}{买|mǎi}！', hu: 'Vegyük, vegyük, vegyük! (tréfás)' },
    { zh: '{我|wǒ}{要|yào}{剁|duò}{手|shǒu}{了|le}。', hu: 'Abbahagyom a vásárlást! (tréfás)' },
    { zh: '{理性|lǐ xìng}{消费|xiāo fèi}。', hu: 'Átgondolt vásárlás.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{相当|xiāng dāng}', pinyin: 'xiāngdāng', hu: 'meglehetősen, elég' },
        { zh: '{极其|jí qí}', pinyin: 'jíqí', hu: 'rendkívül' },
        { zh: '{格外|gé wài}', pinyin: 'géwài', hu: 'különösen, szokatlanul' },
        { zh: '{仓库|cāng kù}', pinyin: 'cāngkù', hu: 'raktár' },
        { zh: '{夸张|kuā zhāng}', pinyin: 'kuāzhāng', hu: 'túlzó; túloz' },
        { zh: '{浪费|làng fèi}', pinyin: 'làngfèi', hu: 'pazarol; pazarlás' },
        { zh: '{消费|xiāo fèi}', pinyin: 'xiāofèi', hu: 'fogyaszt, költ; fogyasztás' },
        { zh: '{优惠|yōu huì}', pinyin: 'yōuhuì', hu: 'kedvezményes; kedvezmény' },
        { zh: '{理性|lǐ xìng}', pinyin: 'lǐxìng', hu: 'észszerű, átgondolt' },
        { zh: '{收货|shōu huò}', pinyin: 'shōu huò', hu: 'átveszi a küldeményt' },
        { zh: '{购物车|gòu wù chē}', pinyin: 'gòuwùchē', hu: 'bevásárlókocsi, kosár' },
        { zh: '{快递员|kuài dì yuán}', pinyin: 'kuàidìyuán', hu: 'futár' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{剁手|duò shǒu}', pinyin: 'duò shǒu', hu: '(tréfás) leszokik a vásárlásról' },
        { zh: '{直播|zhí bō}', pinyin: 'zhíbō', hu: 'élő közvetítés' },
        { zh: '{冲动|chōng dòng}', pinyin: 'chōngdòng', hu: 'hirtelen késztetés; meggondolatlan' },
        { zh: '{退款|tuì kuǎn}', pinyin: 'tuì kuǎn', hu: 'visszatéríti az árat' }
      ] }
  ],
  culture: [
    { title: '„Levágom a kezem"', text: 'A {剁手|duò shǒu} „levágja a kezét" tréfás internetes szó: aki túl sokat költött a neten, azt fogadja meg, hogy „levágja a kezét", hogy ne tudjon többet kattintani. A nagy vásárlók tréfás neve {剁手党|duòshǒudǎng} „a kézlevágók pártja".' },
    { title: 'Vásárlás élő adásban', text: 'Kínában rendkívül népszerű az élő közvetítéses vásárlás ({直播带货|zhíbō dài huò}): egy műsorvezető élőben mutatja be a termékeket, a nézők pedig azonnal megrendelhetik őket. A legismertebb műsorvezetők egy este alatt hatalmas forgalmat bonyolítanak.' }
  ],
  reading: {
    title: '{林静|Lín Jìng}{的|de}“{双十一|Shuāng Shí yī}”', titleHu: 'Lin Jing „Szinglik napja"',
    text: [
      { zh: '{每|měi}{年|nián}{的|de}“{双十一|Shuāng Shí yī}”，{网上|wǎng shàng}{的|de}{东西|dōng·xi}{都|dōu}{便宜|pián·yi}{得|de}{不得了|bù dé liǎo}。', hu: 'Minden évben a „Szinglik napján" a neten hihetetlenül olcsó minden.' },
      { zh: '{今年|jīn·nián}{林静|Lín Jìng}{一|yì}{口|kǒu}{气|qì}{买|mǎi}{了|le}{二十|èr shí}{多|duō}{样|yàng}{东西|dōng·xi}，{快递员|kuài dì yuán}{来|lái}{了|le}{好|hǎo}{几|jǐ}{次|cì}。', hu: 'Idén Lin Jing egy szuszra több mint húszféle dolgot vett, a futár többször is fordult.' },
      { zh: '{安娜|Ān·nà}{说|shuō}{她|tā}{的|de}{房间|fáng·jiān}{简直|jiǎn·zhí}{成|chéng}{了|le}{仓库|cāng kù}，{林静|Lín Jìng}{自己|zì·jǐ}{也|yě}{觉得|jué·de}{相当|xiāng dāng}{不|bù}{好意思|hǎo yì·si}。', hu: 'Anna szerint a szobája valóságos raktár lett, és Lin Jing maga is elég kínosan érezte magát.', par: true },
      { zh: '{她|tā}{发现|fā·xiàn}，{有|yǒu}{一|yí}{半|bàn}{的|de}{东西|dōng·xi}{其实|qí shí}{根本|gēn běn}{用|yòng}{不|bu}{上|shàng}，{这|zhè}{是|shì}{极其|jí qí}{严重|yán·zhòng}{的|de}{浪费|làng fèi}。', hu: 'Rájött, hogy a holmik felét valójában egyáltalán nem fogja használni — ez rendkívül nagy pazarlás.' },
      { zh: '{她|tā}{把|bǎ}{用|yòng}{不|bu}{上|shàng}{的|de}{东西|dōng·xi}{都|dōu}{退|tuì}{了|le}，{还|hái}{在|zài}{手机|shǒu·jī}{上|shang}{写|xiě}{了|le}{四|sì}{个|ge}{字|zì}：“{理性|lǐ xìng}{消费|xiāo fèi}”。', hu: 'Mindent visszaküldött, amire nem volt szüksége, és a telefonjára felírta: „Átgondolt vásárlás".', par: true }
    ],
    words: [ { zh: '{一口气|yì kǒu qì}', hu: 'egy szuszra' } ],
    questions: [
      { q: 'Milyenek az árak a „Szinglik napján"?', a: 'hihetetlenül alacsonyak', wrong: ['különösen magasak', 'ugyanolyanok', 'mindig változnak'], why: '{便宜得不得了|piányi de bùdéliǎo}.' },
      { q: 'Hányféle dolgot vett Lin Jing?', a: 'több mint húszfélét', wrong: ['kettőt', 'pontosan tízet', 'egyetlen kabátot'], why: '{买了二十多样东西|mǎi le èrshí duō yàng dōngxi}.' },
      { q: 'Mire jött rá Lin Jing?', a: 'a holmik felére nincs szüksége', wrong: ['mindent olcsón vett', 'a futár hibázott', 'Anna is vásárolt'], why: '{有一半的东西其实根本用不上|yǒu yí bàn de dōngxi qíshí gēnběn yòng bu shàng}.' },
      { q: 'Mit csinált végül?', a: 'visszaküldte a felesleges holmikat', wrong: ['még többet vásárolt', 'mindent elajándékozott', 'eladta a telefonját'], why: '{把用不上的东西都退了|bǎ yòng bu shàng de dōngxi dōu tuì le}.' }
    ]
  },
  quiz: [
    { q: '„Elég sok pénzt költöttem."', a: '{我|wǒ}{花|huā}{的|de}{钱|qián}{相当|xiāng dāng}{多|duō}。', wrong: ['{我|wǒ}{花|huā}{的|de}{钱|qián}{多|duō}{相当|xiāng dāng}。', '{相当|xiāng dāng}{我|wǒ}{的|de}{钱|qián}{花|huā}{多|duō}。', '{我|wǒ}{相当|xiāng dāng}{花|huā}{钱|qián}{的|de}{多|duō}{了|le}。'], why: '{相当|xiāngdāng} + melléknév.', point: 1 },
    { q: 'Mit jelent: {一百块相当于十二欧元|yì bǎi kuài xiāngdāngyú shí\'èr ōuyuán}。', a: 'Száz jüan nagyjából tizenkét euró.', wrong: ['Száz jüan több, mint tizenkét euró.', 'Száz jüanért tizenkét eurót kapsz ingyen.', 'Tizenkét jüan száz euró.'], why: '{相当于|xiāngdāngyú} „megfelel valaminek".', point: 1 },
    { q: 'Melyik mondat helyes?', a: '{这|zhè}{次|cì}{会议|huì·yì}{极其|jí qí}{重要|zhòng·yào}。', wrong: ['{这|zhè}{个|ge}{菜|cài}{极其|jí qí}{好|hǎo}。', '{这|zhè}{次|cì}{会议|huì·yì}{重要|zhòng·yào}{极其|jí qí}。', '{极其|jí qí}{这|zhè}{次|cì}{会议|huì·yì}{重要|zhòng·yào}{了|le}。'], why: 'A {极其|jíqí} kétszótagú szó elé áll.', point: 2 },
    { q: 'Milyen stílusú a {极其|jíqí}?', a: 'írott, ünnepélyes', wrong: ['bizalmas, szleng', 'gyereknyelvi', 'csak kérdésben használatos'], why: '„Rendkívül".', point: 2 },
    { q: '„Idén a tél szokatlanul hideg."', a: '{今年|jīn·nián}{冬天|dōng·tiān}{格外|gé wài}{冷|lěng}。', wrong: ['{今年|jīn·nián}{冬天|dōng·tiān}{冷|lěng}{格外|gé wài}。', '{格外|gé wài}{今年|jīn·nián}{冷|lěng}{冬天|dōng·tiān}{了|le}。', '{今年|jīn·nián}{格外|gé wài}{的|de}{冬天|dōng·tiān}{冷|lěng}{吗|ma}。'], why: 'A + {格外|géwài} + melléknév.', point: 3 },
    { q: 'Mihez viszonyít a {格外|géwài}?', a: 'a megszokotthoz', wrong: ['egy másik személyhez', 'a jövőhöz', 'egy kérdéshez'], why: '„A szokásosnál jobban".', point: 3 },
    { q: '„Minden hihetetlenül olcsó volt."', a: '{东西|dōng·xi}{便宜|pián·yi}{得|de}{不得了|bù dé liǎo}。', wrong: ['{东西|dōng·xi}{不得了|bù dé liǎo}{便宜|pián·yi}{得|de}。', '{东西|dōng·xi}{得|de}{便宜|pián·yi}{不得了|bù dé liǎo}。', '{不得了|bù dé liǎo}{东西|dōng·xi}{得|de}{便宜|pián·yi}。'], why: 'Melléknév + {得不得了|de bùdéliǎo}.', point: 4 },
    { q: 'Hová kerül a {得很|de hěn}?', a: 'a melléknév vagy ige után', wrong: ['a melléknév elé', 'a mondat elejére', 'az alany elé'], why: '{后悔得很|hòuhuǐ de hěn}.', point: 4 },
    { q: '„Valóságos kis raktár!"', a: '{简直|jiǎn·zhí}{像|xiàng}{个|ge}{小|xiǎo}{仓库|cāng kù}！', wrong: ['{像|xiàng}{简直|jiǎn·zhí}{个|ge}{小|xiǎo}{仓库|cāng kù}！', '{个|ge}{小|xiǎo}{仓库|cāng kù}{简直|jiǎn·zhí}{像|xiàng}{了|le}！', '{简直|jiǎn·zhí}{小|xiǎo}{像|xiàng}{个|ge}{仓库|cāng kù}{吗|ma}！'], why: '{简直|jiǎnzhí} + {像|xiàng} ….', point: 5 },
    { q: 'Mit fejez ki a {简直|jiǎnzhí}?', a: 'túlzó nyomatékot', wrong: ['bizonytalanságot', 'tiltást', 'okot'], why: '„Egyenesen, valósággal".', point: 5 },
    { q: 'Mit jelent a {浪费|làngfèi}?', a: 'pazarlás', wrong: ['megtakarítás', 'kedvezmény', 'befektetés'], why: '{极其严重的浪费|jíqí yánzhòng de làngfèi}.' },
    { q: 'Mit jelent a {夸张|kuāzhāng}?', a: 'túlzó', wrong: ['unalmas', 'olcsó', 'pontos'], why: '{这也太夸张了|zhè yě tài kuāzhāng le}！' },
    { q: 'Mit jelent: {理性消费|lǐxìng xiāofèi}?', a: 'átgondolt vásárlás', wrong: ['akciós vásárlás', 'online vásárlás', 'közös vásárlás'], why: '{理性|lǐxìng} „észszerű".' },
    { q: 'Mit jelent a {快递员|kuàidìyuán}?', a: 'futár', wrong: ['pénztáros', 'eladó', 'raktáros'], why: '{快递员来了好几次|kuàidìyuán lái le hǎo jǐ cì}.' },
    { q: 'Mit jelent a {优惠|yōuhuì}?', a: 'kedvezmény', wrong: ['minőség', 'szállítás', 'garancia'], why: '{优惠价|yōuhuì jià} „kedvezményes ár".' },
    { q: 'Mit jelent: {我要剁手了|wǒ yào duò shǒu le}。', a: 'Nem vásárolok többet!', wrong: ['Megsérült a kezem.', 'Kezet mosok most.', 'Segíts nekem, kérlek!'], why: 'Internetes tréfás fordulat.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 5 · 12. LECKE — 就…而言, 可见, 以至于, 被…所, 除非…否则
   ════════════════════════════════════════════════════ */
{
  id: 'l82', no: 82, badge: '12', kicker: 'HSK 5 · 12. lecke', label: 'HSK 5 · 12. lecke',
  title: 'Kék ég Sanghaj felett — csak ha mindenki részt vesz',
  lead: 'Környezetvédelemről beszélsz írott, választékos stílusban: megadod a szempontot (就…而言), következtetsz (可见), elmondod, milyen súlyos volt valami (以至于), írott szenvedő szerkezetet használsz (被…所), és kizáró feltételt szabsz (除非…否则…).',
  cando: [
    'Megadod, milyen szempontból beszélsz: 就…而言.',
    'Rövid következtetést vonsz le: 可见….',
    'Elmondod, milyen fokig jutott valami: …，以至于….',
    'Írott szenvedő szerkezetet (被…所) és kizáró feltételt (除非…否则…) használsz.'
  ],
  intro: [
    'Ragyogó, kék égű nap van Sanghajban. Chen igazgató az irodaablakból nézi a várost, és elmeséli Annának, milyen volt a levegő tíz évvel ezelőtt — és mi múlik ma a cégen.',
    'Ebben a leckében a hírek, cikkek, beszámolók írott nyelvét tanulod: szempont megadása, következtetés, következmény és kizáró feltétel.'
  ],
  dialogue: {
    title: 'Az ablaknál',
    scene: 'Szerda délelőtt Chen igazgató irodájában. Chen igazgató és Anna.',
    lines: [
      { who: 'Chen', zh: '{你|nǐ}{看|kàn}，{今天|jīn·tiān}{的|de}{天空|tiān kōng}{多|duō}{蓝|lán}{啊|a}！{十|shí}{年|nián}{前|qián}{上海|Shàng·hǎi}{的|de}{雾霾|wù mái}{严重|yán·zhòng}{得|de}{很|hěn}，{以至于|yǐ zhì yú}{很|hěn}{多|duō}{人|rén}{出|chū}{门|mén}{都|dōu}{要|yào}{戴|dài}{口罩|kǒu zhào}。', hu: 'Nézd, milyen kék ma az ég! Tíz éve olyan súlyos volt a szmog Sanghajban, hogy sokan csak maszkban mentek ki az utcára.' },
      { who: 'Anna', zh: '{真|zhēn}{的|de}{吗|ma}？{现在|xiàn·zài}{空气|kōng qì}{这么|zhè·me}{好|hǎo}，{可见|kě jiàn}{这些|zhè·xiē}{年|nián}{的|de}{努力|nǔ lì}{没有|méi·yǒu}{白费|bái fèi}。', hu: 'Tényleg? Most ilyen jó a levegő — ebből látszik, hogy az elmúlt évek erőfeszítései nem voltak hiábavalók.' },
      { who: 'Chen', zh: '{就|jiù}{空气|kōng qì}{而言|ér yán}，{变化|biàn·huà}{确实|què·shí}{很|hěn}{大|dà}。{不过|bú·guò}{就|jiù}{整个|zhěng·gè}{环境|huán·jìng}{而言|ér yán}，{还|hái}{有|yǒu}{很|hěn}{多|duō}{问题|wèn·tí}。', hu: 'Ami a levegőt illeti, valóban nagy a változás. De ha az egész környezetet nézzük, még sok a gond.' },
      { who: 'Anna', zh: '{比如|bǐ·rú}{塑料|sù·liào}{垃圾|lā·jī}？', hu: 'Például a műanyag szemét?' },
      { who: 'Chen', zh: '{对|duì}。{很|hěn}{多|duō}{人|rén}{已经|yǐ·jīng}{被|bèi}{环保|huán bǎo}{意识|yì·shi}{所|suǒ}{改变|gǎi biàn}，{开始|kāi·shǐ}{自己|zì·jǐ}{带|dài}{购物袋|gòu wù dài}。{但是|dàn·shì}{除非|chú fēi}{每|měi}{个|ge}{人|rén}{都|dōu}{参与|cān yù}，{否则|fǒu·zé}{问题|wèn·tí}{解决|jiě jué}{不|bù}{了|liǎo}。', hu: 'Igen. Sokakat már megváltoztatott a környezettudatosság, saját bevásárlótáskát visznek. De csak ha mindenki részt vesz, akkor oldható meg a probléma — különben nem.' },
      { who: 'Anna', zh: '{我们|wǒ·men}{公司|gōng·sī}{也|yě}{可以|kě·yǐ}{做|zuò}{点儿|diǎnr}{什么|shén·me}，{比如|bǐ·rú}{少|shǎo}{用|yòng}{一次性|yí cì xìng}{杯子|bēi·zi}。', hu: 'A cégünk is tehetne valamit, például kevesebb eldobható poharat használhatnánk.' },
      { who: 'Chen', zh: '{好|hǎo}{主意|zhǔ·yi}！{这|zhè}{件|jiàn}{事|shì}{就|jiù}{由|yóu}{你|nǐ}{来|lái}{负责|fù zé}{吧|ba}。', hu: 'Jó ötlet! Akkor ezért te leszel a felelős.' }
    ],
    notes: [
      'A {雾霾|wùmái} „szmog (köd és por keveréke)", a {戴口罩|dài kǒuzhào} „maszkot visel".',
      'Az {白费|báifèi} „hiábavaló, kárba vész": {努力没有白费|nǔlì méiyǒu báifèi} „az erőfeszítés nem volt hiábavaló".',
      'Az {一次性|yícìxìng} „egyszer használatos, eldobható": {一次性杯子|yícìxìng bēizi} „eldobható pohár".'
    ]
  },
  points: [
    {
      title: '{就|jiù} … {而言|éryán}', sub: '… -t illetően, … szempontjából',
      pattern: '{就|jiù} + szempont + {而言|ér yán}，…',
      body: 'A {就|jiù}…{而言|éryán} írott szerkezet megadja, <b>melyik szempontból</b> igaz az állítás: {就空气而言，变化确实很大|jiù kōngqì éryán, biànhuà quèshí hěn dà} „ami a levegőt illeti, nagy a változás", {就我而言|jiù wǒ éryán} „ami engem illet". Jó két szempont szembeállítására is. Beszéltebb párja a {对|duì}…{来说|lái shuō}.',
      examples: [
        { zh: '{就|jiù}{空气|kōng qì}{而言|ér yán}，{变化|biàn·huà}{确实|què·shí}{很|hěn}{大|dà}。', hu: 'Ami a levegőt illeti, valóban nagy a változás.' },
        { zh: '{就|jiù}{价格|jià·gé}{而言|ér yán}，{这|zhè}{家|jiā}{比|bǐ}{那|nà}{家|jiā}{便宜|pián·yi}；{就|jiù}{质量|zhì·liàng}{而言|ér yán}，{那|nà}{家|jiā}{更|gèng}{好|hǎo}。', hu: 'Árban ez a bolt olcsóbb, minőségben az a jobb.' }
      ]
    },
    {
      title: '{可见|kějiàn}', sub: 'látható tehát, ebből látszik',
      pattern: '(tény)，{可见|kě jiàn} + következtetés',
      body: 'A {可见|kějiàn} a HSK 5 8. leckéjében tanult {由此可见|yóucǐ kějiàn} rövidebb párja: egy tényből <b>következtetést</b> von le. {现在空气这么好，可见这些年的努力没有白费|xiànzài kōngqì zhème hǎo, kějiàn zhèxiē nián de nǔlì méiyǒu báifèi} „ilyen jó a levegő, ebből látszik, hogy az erőfeszítések nem voltak hiábavalók".',
      examples: [
        { zh: '{现在|xiàn·zài}{空气|kōng qì}{这么|zhè·me}{好|hǎo}，{可见|kě jiàn}{努力|nǔ lì}{没有|méi·yǒu}{白费|bái fèi}。', hu: 'Most ilyen jó a levegő, ebből látszik, hogy az erőfeszítés nem volt hiábavaló.' },
        { zh: '{他|tā}{连|lián}{饭|fàn}{都|dōu}{忘|wàng}{了|le}{吃|chī}，{可见|kě jiàn}{工作|gōng·zuò}{有|yǒu}{多|duō}{忙|máng}。', hu: 'Még enni is elfelejtett — látható tehát, mennyire elfoglalt.' }
      ]
    },
    {
      title: '{以至于|yǐzhìyú}', sub: 'olyannyira, hogy …',
      pattern: '(nagy fokú) állapot，{以至于|yǐ zhì yú} + (súlyos) következmény',
      body: 'Az {以至于|yǐzhìyú} azt mondja meg, <b>milyen fokig jutott</b> valami, milyen (gyakran kellemetlen) következménnyel: {雾霾严重得很，以至于很多人出门都要戴口罩|wùmái yánzhòng de hěn, yǐzhìyú hěn duō rén chū mén dōu yào dài kǒuzhào} „olyan súlyos volt a szmog, hogy sokan csak maszkban mentek ki", {他太忙了，以至于忘了吃饭|tā tài máng le, yǐzhìyú wàng le chī fàn} „annyira elfoglalt volt, hogy elfelejtett enni".',
      examples: [
        { zh: '{雾霾|wù mái}{严重|yán·zhòng}{得|de}{很|hěn}，{以至于|yǐ zhì yú}{很|hěn}{多|duō}{人|rén}{出|chū}{门|mén}{都|dōu}{要|yào}{戴|dài}{口罩|kǒu zhào}。', hu: 'Olyan súlyos volt a szmog, hogy sokan csak maszkban mentek ki.' },
        { zh: '{他|tā}{工作|gōng·zuò}{太|tài}{忙|máng}，{以至于|yǐ zhì yú}{忘|wàng}{了|le}{吃|chī}{午饭|wǔ fàn}。', hu: 'Annyira elfoglalt volt, hogy elfelejtett ebédelni.' }
      ]
    },
    {
      title: '{被|bèi} / {为|wéi} … {所|suǒ} + ige', sub: 'írott szenvedő szerkezet',
      pattern: 'A + {被|bèi} / {为|wéi} + cselekvő + {所|suǒ} + (kétszótagú) ige',
      body: 'A HSK 3-ban tanult {被|bèi}-s szenvedő szerkezet írott, ünnepélyes változata: a cselekvő után {所|suǒ} áll, utána többnyire kétszótagú ige: {很多人已经被环保意识所改变|hěn duō rén yǐjīng bèi huánbǎo yìshi suǒ gǎibiàn} „sokakat megváltoztatott a környezettudatosság", {这本书为大家所喜爱|zhè běn shū wéi dàjiā suǒ xǐ\'ài} „ezt a könyvet mindenki szereti". Az ige után nem áll kiegészítő.',
      examples: [
        { zh: '{很|hěn}{多|duō}{人|rén}{已经|yǐ·jīng}{被|bèi}{环保|huán bǎo}{意识|yì·shi}{所|suǒ}{改变|gǎi biàn}。', hu: 'Sokakat már megváltoztatott a környezettudatosság.' },
        { zh: '{这|zhè}{位|wèi}{作家|zuò jiā}{的|de}{小说|xiǎo·shuō}{为|wéi}{很|hěn}{多|duō}{年轻人|nián·qīng·rén}{所|suǒ}{喜爱|xǐ ài}。', hu: 'Ennek az írónak a regényeit sok fiatal szereti.' }
      ]
    },
    {
      title: '{除非|chúfēi} … {否则|fǒuzé} …', sub: 'csak ha …, különben …',
      pattern: '{除非|chú fēi} + (egyetlen) feltétel，{否则|fǒu·zé} / {不然|bù rán} + (nem) …',
      body: 'A {除非|chúfēi} az <b>egyetlen</b> feltételt adja meg, amely nélkül valami nem következik be: {除非每个人都参与，否则问题解决不了|chúfēi měi ge rén dōu cānyù, fǒuzé wèntí jiějué bu liǎo} „csak ha mindenki részt vesz, akkor oldható meg — különben nem". Gyakori alakja még: {除非|chúfēi}…{才|cái}…: {除非你去，他才会去|chúfēi nǐ qù, tā cái huì qù} „csak akkor megy, ha te is mész".',
      examples: [
        { zh: '{除非|chú fēi}{每|měi}{个|ge}{人|rén}{都|dōu}{参与|cān yù}，{否则|fǒu·zé}{问题|wèn·tí}{解决|jiě jué}{不|bù}{了|liǎo}。', hu: 'Csak ha mindenki részt vesz, akkor oldható meg a probléma.' },
        { zh: '{除非|chú fēi}{下|xià}{大|dà}{雨|yǔ}，{否则|fǒu·zé}{比赛|bǐ·sài}{照常|zhào cháng}{进行|jìn xíng}。', hu: 'Hacsak nem zuhog, a meccset a szokott módon megtartják.' }
      ]
    }
  ],
  phrases: [
    { zh: '{今天|jīn·tiān}{是|shì}{个|ge}{蓝天|lán tiān}！', hu: 'Ma tiszta, kék az ég!' },
    { zh: '{保护|bǎo·hù}{环境|huán·jìng}，{人人|rén rén}{有|yǒu}{责|zé}。', hu: 'A környezet védelme mindenki dolga.' },
    { zh: '{请|qǐng}{自|zì}{带|dài}{购物袋|gòu wù dài}。', hu: 'Kérjük, hozza saját bevásárlótáskáját.' },
    { zh: '{从|cóng}{我|wǒ}{做|zuò}{起|qǐ}。', hu: 'Kezdjük magunkon.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{而言|ér yán}', pinyin: 'éryán', hu: '(jiù … éryán) …-t illetően' },
        { zh: '{可见|kě jiàn}', pinyin: 'kějiàn', hu: 'látható tehát' },
        { zh: '{以至于|yǐ zhì yú}', pinyin: 'yǐzhìyú', hu: 'olyannyira, hogy' },
        { zh: '{除非|chú fēi}', pinyin: 'chúfēi', hu: 'csak ha, hacsak nem' },
        { zh: '{雾霾|wù mái}', pinyin: 'wùmái', hu: 'szmog' },
        { zh: '{口罩|kǒu zhào}', pinyin: 'kǒuzhào', hu: 'maszk' },
        { zh: '{天空|tiān kōng}', pinyin: 'tiānkōng', hu: 'égbolt' },
        { zh: '{意识|yì·shi}', pinyin: 'yìshi', hu: 'tudatosság, tudat' },
        { zh: '{参与|cān yù}', pinyin: 'cānyù', hu: 'részt vesz' },
        { zh: '{白费|bái fèi}', pinyin: 'báifèi', hu: 'hiábavaló, kárba vész' },
        { zh: '{一次性|yí cì xìng}', pinyin: 'yícìxìng', hu: 'eldobható, egyszer használatos' },
        { zh: '{改善|gǎi shàn}', pinyin: 'gǎishàn', hu: 'javít; javul' }
      ] },
    { title: 'Ráadás', note: 'A {新能源|xīn néng·yuán} tágabb fogalom, mint a megújuló energiaforrások: a szél- és a napenergia mellett a szenet és a kőolajat kiváltó más új forrásokat is jelentheti, például a hidrogént.',
      items: [
        { zh: '{购物袋|gòu wù dài}', pinyin: 'gòuwùdài', hu: 'bevásárlótáska' },
        { zh: '{蓝天|lán tiān}', pinyin: 'lántiān', hu: 'kék ég' },
        { zh: '{新能源|xīn néng yuán}', pinyin: 'xīn néngyuán', hu: 'új (alternatív) energiaforrások' },
        { zh: '{节约|jié yuē}', pinyin: 'jiéyuē', hu: 'takarékoskodik' }
      ] }
  ],
  culture: [
    { title: 'Harc a kék égért', text: 'A 2010-es évek elején több kínai nagyvárosban súlyos volt a szmog. Azóta szigorú intézkedések születtek: gyárakat költöztettek ki, a széntüzelést gázra cserélték, és rengeteg elektromos autó, busz és robogó jelent meg az utakon. A „kék égű napok" száma azóta jelentősen nőtt.' },
    { title: 'Fizetős szatyor', text: 'Kínában 2008 óta a szupermarketekben pénzt kell fizetni a műanyag zacskóért. Azóta sokan saját bevásárlótáskával járnak, és a nagyvárosokban egyre több üzlet kínál újrahasznosítható csomagolást.' }
  ],
  reading: {
    title: '{蓝天|lán tiān}{回来|huí·lái}{了|le}', titleHu: 'Visszatért a kék ég',
    text: [
      { zh: '{十|shí}{几|jǐ}{年|nián}{前|qián}，{中国|Zhōng·guó}{很|hěn}{多|duō}{大|dà}{城市|chéng·shì}{的|de}{雾霾|wù mái}{都|dōu}{很|hěn}{严重|yán·zhòng}，{以至于|yǐ zhì yú}{人们|rén·men}{常常|cháng·cháng}{看|kàn}{不|bú}{见|jiàn}{太阳|tài·yáng}。', hu: 'Bő tíz éve Kína sok nagyvárosában olyan súlyos volt a szmog, hogy az emberek gyakran nem látták a napot.' },
      { zh: '{后来|hòu·lái}{政府|zhèng fǔ}{和|hé}{市民|shì mín}{一起|yì·qǐ}{努力|nǔ lì}，{空气|kōng qì}{逐渐|zhú jiàn}{改善|gǎi shàn}{了|le}。', hu: 'Aztán a kormány és a lakosok közös erőfeszítésével a levegő fokozatosan javult.' },
      { zh: '{就|jiù}{上海|Shàng·hǎi}{而言|ér yán}，{现在|xiàn·zài}{一|yì}{年|nián}{里|li}{大|dà}{部分|bù·fen}{时间|shí·jiān}{都|dōu}{能|néng}{看|kàn}{到|dào}{蓝天|lán tiān}，{可见|kě jiàn}{变化|biàn·huà}{之|zhī}{大|dà}。', hu: 'Sanghajban ma az év nagy részében kék az ég — ebből látszik, mekkora a változás.', par: true },
      { zh: '{不过|bú·guò}{陈|Chén}{经理|jīng·lǐ}{认为|rèn·wéi}，{除非|chú fēi}{每|měi}{个|ge}{人|rén}{都|dōu}{改变|gǎi biàn}{生活|shēng·huó}{习惯|xí·guàn}，{否则|fǒu·zé}{环境|huán·jìng}{问题|wèn·tí}{不|bú}{会|huì}{真正|zhēn zhèng}{解决|jiě jué}。', hu: 'Chen igazgató szerint azonban a környezeti gondok csak akkor oldódnak meg igazán, ha mindenki megváltoztatja a szokásait.' },
      { zh: '{于是|yú·shì}{安娜|Ān·nà}{在|zài}{公司|gōng·sī}{里|li}{发起|fā qǐ}{了|le}“{不|bú}{用|yòng}{一次性|yí cì xìng}{杯子|bēi·zi}”{的|de}{活动|huó·dòng}，{很|hěn}{快|kuài}{就|jiù}{为|wéi}{大家|dà·jiā}{所|suǒ}{接受|jiē·shòu}。', hu: 'Ezért Anna kampányt indított a cégnél „Ne használjunk eldobható poharat!" jelszóval, amit hamar mindenki elfogadott.', par: true }
    ],
    words: [ { zh: '{发起|fā qǐ}', hu: 'kezdeményez, elindít' } ],
    questions: [
      { q: 'Milyen volt a helyzet bő tíz éve?', a: 'gyakran nem látszott a nap', wrong: ['mindig kék volt az ég', 'sokat esett a hó', 'nem voltak autók'], why: '{以至于人们常常看不见太阳|yǐzhìyú rénmen chángcháng kàn bu jiàn tàiyáng}.' },
      { q: 'Kik dolgoztak együtt a változásért?', a: 'a kormány és a lakosok', wrong: ['csak a gyárak', 'csak a külföldiek', 'csak az iskolák'], why: '{政府和市民一起努力|zhèngfǔ hé shìmín yìqǐ nǔlì}.' },
      { q: 'Mit gondol Chen igazgató?', a: 'mindenkinek változtatnia kell a szokásain', wrong: ['már minden probléma megoldódott', 'a levegő romlik', 'csak a kormány dolga'], why: '{除非每个人都改变生活习惯|chúfēi měi ge rén dōu gǎibiàn shēnghuó xíguàn}.' },
      { q: 'Milyen kampányt indított Anna?', a: 'ne használjanak eldobható poharat', wrong: ['járjanak biciklivel dolgozni', 'ne nyomtassanak papírt', 'ültessenek fát'], why: '“{不用一次性杯子|bú yòng yícìxìng bēizi}”.' }
    ]
  },
  quiz: [
    { q: '„Ami a levegőt illeti, nagy a változás."', a: '{就|jiù}{空气|kōng qì}{而言|ér yán}，{变化|biàn·huà}{很|hěn}{大|dà}。', wrong: ['{而言|ér yán}{空气|kōng qì}{就|jiù}，{变化|biàn·huà}{很|hěn}{大|dà}。', '{就|jiù}{而言|ér yán}{空气|kōng qì}，{很|hěn}{大|dà}{变化|biàn·huà}。', '{空气|kōng qì}{就|jiù}{变化|biàn·huà}{而言|ér yán}{很|hěn}{大|dà}{吗|ma}。'], why: '{就|jiù} + szempont + {而言|éryán}.', point: 1 },
    { q: 'Melyik a {就|jiù}…{而言|éryán} beszéltebb párja?', a: '{对|duì}…{来说|lái shuō}', wrong: ['{一|yī}…{就|jiù}', '{越|yuè}…{越|yuè}', '{先|xiān}…{再|zài}'], why: 'Mindkettő „… szempontjából".', point: 1 },
    { q: '„Még enni is elfelejtett — látható tehát, mennyire elfoglalt."', a: '{他|tā}{连|lián}{饭|fàn}{都|dōu}{忘|wàng}{了|le}{吃|chī}，{可见|kě jiàn}{有|yǒu}{多|duō}{忙|máng}。', wrong: ['{可见|kě jiàn}{他|tā}{连|lián}{饭|fàn}{都|dōu}{忘|wàng}{了|le}{吃|chī}，{有|yǒu}{多|duō}{忙|máng}{可见|kě jiàn}。', '{他|tā}{连|lián}{饭|fàn}{可见|kě jiàn}{都|dōu}{忘|wàng}{了|le}，{吃|chī}{多|duō}{忙|máng}。', '{他|tā}{可见|kě jiàn}{连|lián}{忙|máng}{都|dōu}{忘|wàng}{了|le}{吃|chī}{饭|fàn}。'], why: 'Tény, {可见|kějiàn} + következtetés.', point: 2 },
    { q: '„Annyira elfoglalt volt, hogy elfelejtett ebédelni."', a: '{他|tā}{太|tài}{忙|máng}{了|le}，{以至于|yǐ zhì yú}{忘|wàng}{了|le}{吃|chī}{午饭|wǔ fàn}。', wrong: ['{以至于|yǐ zhì yú}{他|tā}{太|tài}{忙|máng}{了|le}，{忘|wàng}{了|le}{吃|chī}{午饭|wǔ fàn}。', '{他|tā}{太|tài}{忙|máng}{以至于|yǐ zhì yú}{了|le}，{午饭|wǔ fàn}{吃|chī}{忘|wàng}。', '{他|tā}{以至于|yǐ zhì yú}{太|tài}{忙|máng}，{忘|wàng}{了|le}{午饭|wǔ fàn}{吃|chī}{了|le}。'], why: 'Állapot, {以至于|yǐzhìyú} + következmény.', point: 3 },
    { q: 'Mit vezet be az {以至于|yǐzhìyú}?', a: 'a súlyos következményt', wrong: ['egy feltételt', 'egy elérendő célt', 'egy ellentétet'], why: '„Olyannyira, hogy…".', point: 3 },
    { q: '„Sokakat megváltoztatott a környezettudatosság." (írott)', a: '{很|hěn}{多|duō}{人|rén}{被|bèi}{环保|huán bǎo}{意识|yì·shi}{所|suǒ}{改变|gǎi biàn}。', wrong: ['{很|hěn}{多|duō}{人|rén}{所|suǒ}{环保|huán bǎo}{意识|yì·shi}{被|bèi}{改变|gǎi biàn}。', '{被|bèi}{很|hěn}{多|duō}{人|rén}{环保|huán bǎo}{意识|yì·shi}{改变|gǎi biàn}{所|suǒ}。', '{很|hěn}{多|duō}{人|rén}{被|bèi}{所|suǒ}{改变|gǎi biàn}{环保|huán bǎo}{意识|yì·shi}。'], why: 'A + {被|bèi} + cselekvő + {所|suǒ} + ige.', point: 4 },
    { q: 'Mit jelent: {这本书为大家所喜爱|zhè běn shū wéi dàjiā suǒ xǐ\'ài}。', a: 'Ezt a könyvet mindenki szereti.', wrong: ['Ezt a könyvet mindenkinek megvették.', 'Ez a könyv mindenkit szeret.', 'Ezt a könyvet senki sem szereti.'], why: 'Írott szenvedő szerkezet.', point: 4 },
    { q: '„Csak ha mindenki részt vesz, oldható meg a probléma."', a: '{除非|chú fēi}{每|měi}{个|ge}{人|rén}{都|dōu}{参与|cān yù}，{否则|fǒu·zé}{问题|wèn·tí}{解决|jiě jué}{不|bù}{了|liǎo}。', wrong: ['{除非|chú fēi}{每|měi}{个|ge}{人|rén}{都|dōu}{参与|cān yù}，{所以|suǒ·yǐ}{问题|wèn·tí}{解决|jiě jué}{了|le}。', '{否则|fǒu·zé}{每|měi}{个|ge}{人|rén}{都|dōu}{参与|cān yù}，{除非|chú fēi}{问题|wèn·tí}{解决|jiě jué}{不|bù}{了|liǎo}。', '{每|měi}{个|ge}{人|rén}{除非|chú fēi}{参与|cān yù}{都|dōu}，{问题|wèn·tí}{否则|fǒu·zé}{解决|jiě jué}。'], why: '{除非|chúfēi} A, {否则|fǒuzé} nem B.', point: 5 },
    { q: 'Mit jelent: {除非下大雨，否则比赛照常进行|chúfēi xià dà yǔ, fǒuzé bǐsài zhàocháng jìnxíng}。', a: 'Hacsak nem zuhog, a meccset megtartják.', wrong: ['Ha zuhog, a meccset megtartják.', 'A meccs csak esőben lesz.', 'Esik, ezért elmarad a meccs.'], why: '{除非|chúfēi} „hacsak nem".', point: 5 },
    { q: 'Mit jelent a {雾霾|wùmái}?', a: 'szmog', wrong: ['eső', 'szél', 'hó'], why: '{雾霾严重|wùmái yánzhòng} „súlyos a szmog".' },
    { q: 'Mit jelent az {一次性|yícìxìng}?', a: 'eldobható', wrong: ['újrahasznosított', 'drága', 'kézzel készült'], why: '{一次性杯子|yícìxìng bēizi} „eldobható pohár".' },
    { q: 'Mit jelent a {白费|báifèi}?', a: 'hiábavaló', wrong: ['ingyenes', 'fehér', 'sikeres'], why: '{努力没有白费|nǔlì méiyǒu báifèi}.' },
    { q: 'Mit jelent a {参与|cānyù}?', a: 'részt vesz', wrong: ['megtilt', 'megfigyel', 'elkerül'], why: '{每个人都参与|měi ge rén dōu cānyù}.' },
    { q: 'Mit jelent: {保护环境，人人有责|bǎohù huánjìng, rénrén yǒu zé}。', a: 'A környezet védelme mindenki dolga.', wrong: ['A környezetet senki sem védi.', 'Csak a kormány védheti a környezetet.', 'A környezet mindenkit megvéd.'], why: '{人人有责|rénrén yǒu zé} „mindenkinek kötelessége".' },
    { q: 'Mit jelent a {改善|gǎishàn}?', a: 'javul', wrong: ['romlik', 'eltűnik', 'változatlan'], why: '{空气逐渐改善了|kōngqì zhújiàn gǎishàn le}.' },
    { q: 'Mit jelent a {口罩|kǒuzhào}?', a: 'maszk', wrong: ['sál', 'kesztyű', 'szemüveg'], why: '{戴口罩|dài kǒuzhào} „maszkot visel".' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 5 · 13. LECKE — 陆续, 连续, 接着, 临时, 随时
   ════════════════════════════════════════════════════ */
{
  id: 'l83', no: 83, badge: '13', kicker: 'HSK 5 · 13. lecke', label: 'HSK 5 · 13. lecke',
  title: 'Utazás Jünnanba — terv B a hegy lábánál',
  lead: 'Utazáson vagy: elmondod, kik érkeznek egymás után (陆续), mi tart megszakítás nélkül (连续), mi jön ezután (接着), mi változott meg hirtelen (临时), és hogy bármikor szólhatsz (随时).',
  cando: [
    'Egymás utáni érkezést, történést írsz le: 陆续….',
    'Megszakítás nélküli ismétlést, folytonosságot fejezel ki: 连续 + ige + idő.',
    'Elmondod, mi jön ezután, vagy hogy valaki folytatja: 接着….',
    'Hirtelen változásról (临时) és arról beszélsz, hogy bármikor lehet valamit (随时).'
  ],
  intro: [
    'Anna és Wang Li egy hosszú hétvégére Jünnanba utaznak, Lijiangba, a hegyek közti régi városba. Három napig esett, de végre kisüt a nap — a hegyi kirándulás viszont nem úgy alakul, ahogy tervezték.',
    'Ebben a leckében az idő múlásának és a változó terveknek a nyelvét tanulod: egymás után, folyamatosan, aztán, hirtelen, bármikor.'
  ],
  dialogue: {
    title: 'A vendégház udvarán',
    scene: 'Reggel egy lijiangi vendégház udvarán. Wang Li és Anna.',
    lines: [
      { who: 'Wang Li', zh: '{连续|lián xù}{下|xià}{了|le}{三|sān}{天|tiān}{雨|yǔ}，{今天|jīn·tiān}{总算|zǒng suàn}{晴|qíng}{了|le}！', hu: 'Három napig egyfolytában esett, ma végre kisütött a nap!' },
      { who: 'Anna', zh: '{是|shì}{啊|a}，{你|nǐ}{看|kàn}，{游客|yóu·kè}{们|men}{陆续|lù xù}{从|cóng}{客栈|kè zhàn}{里|li}{出|chū}{来|lái}{了|le}。', hu: 'Igen, nézd, a vendégek sorban kijönnek a vendégházakból.' },
      { who: 'Wang Li', zh: '{我们|wǒ·men}{先|xiān}{去|qù}{古城|gǔ chéng}{转|zhuàn}{转|zhuan}，{接着|jiē zhe}{坐|zuò}{车|chē}{去|qù}{雪山|xuě shān}。', hu: 'Előbb körbejárjuk az óvárost, utána busszal megyünk a havas hegyre.' },
      { who: 'Anna', zh: '{不过|bú·guò}{我|wǒ}{有|yǒu}{点儿|diǎnr}{担心|dān xīn}{高原|gāo yuán}{反应|fǎn yìng}。', hu: 'Kicsit aggódom a magaslati betegség miatt.' },
      { who: 'Wang Li', zh: '{别|bié}{担心|dān xīn}，{导游|dǎo yóu}{说|shuō}{有|yǒu}{什么|shén·me}{不|bù}{舒服|shū·fu}，{随时|suí shí}{告诉|gào·su}{他|tā}。', hu: 'Ne aggódj, az idegenvezető azt mondta, ha bármi rosszullét van, bármikor szóljunk neki.' },
      { who: 'Anna', zh: '（{中午|zhōng·wǔ}）{糟糕|zāo gāo}，{导游|dǎo yóu}{刚才|gāng cái}{临时|lín shí}{通知|tōng zhī}，{上|shàng}{山|shān}{的|de}{路|lù}{封|fēng}{了|le}，{下午|xià·wǔ}{不能|bù néng}{上|shàng}{去|qu}{了|le}。', hu: '(Délben) A fenébe, az idegenvezető az imént váratlanul szólt, hogy lezárták a hegyre vezető utat, délután nem mehetünk fel.' },
      { who: 'Wang Li', zh: '{没|méi}{关系|guān·xi}，{那|nà}{我们|wǒ·men}{改|gǎi}{去|qù}{拉市海|Lā·shì Hǎi}{骑|qí}{马|mǎ}{吧|ba}！{旅行|lǚ·xíng}{嘛|ma}，{计划|jì·huà}{随时|suí shí}{会|huì}{变|biàn}。', hu: 'Semmi baj, akkor menjünk inkább a Lashi-tóhoz lovagolni! Utazáskor a terv bármikor változhat.' }
    ],
    notes: [
      'A {客栈|kèzhàn} „vendégház, fogadó" — régi szó, ma a hangulatos kis szállásokat hívják így.',
      'A {高原反应|gāoyuán fǎnyìng} „magaslati betegség" (fejfájás, szédülés nagy magasságban).',
      'A {糟糕|zāogāo} „a fenébe, de kár" — kellemetlen meglepetésre mondjuk; a {封路|fēng lù} „lezárja az utat".'
    ]
  },
  points: [
    {
      title: '{陆续|lùxù}', sub: 'egymás után, sorban (idővel)',
      pattern: '(többes alany) + {陆续|lù xù} + ige',
      body: 'A {陆续|lùxù} azt írja le, hogy többen vagy több dolog <b>egymás után, időben elnyújtva</b> történik: {游客们陆续从客栈里出来了|yóukèmen lùxù cóng kèzhàn li chūlai le} „a vendégek sorban kijönnek", {客人陆续到了|kèrén lùxù dào le} „sorra megérkeztek a vendégek". A HSK 5 7. leckéjében tanult {纷纷|fēnfēn} inkább a sokaságot, a nagyjából egyszerre történést hangsúlyozza, a {陆续|lùxù} az egymásutániságot.',
      tables: [
        { caption: 'Sokan, egymás után',
          head: ['', 'Mit hangsúlyoz?', 'Példa'],
          rows: [
            ['{纷纷|fēn fēn}', 'sokan, sokfelől, nagyjából egyszerre', '{大家|dà·jiā}{纷纷|fēn fēn}{鼓掌|gǔ zhǎng}'],
            ['{陆续|lù xù}', 'egymás után, időben elnyújtva', '{客人|kè·rén}{陆续|lù xù}{到|dào}{了|le}']
          ] }
      ],
      examples: [
        { zh: '{雨|yǔ}{停|tíng}{了|le}，{游客|yóu·kè}{们|men}{陆续|lù xù}{从|cóng}{客栈|kè zhàn}{里|li}{出|chū}{来|lái}{了|le}。', hu: 'Elállt az eső, a vendégek sorban kijönnek a vendégházakból.' },
        { zh: '{七|qī}{点|diǎn}{以后|yǐ·hòu}，{客人|kè·rén}{陆续|lù xù}{到|dào}{了|le}。', hu: 'Hét óra után sorra megérkeztek a vendégek.' }
      ]
    },
    {
      title: '{连续|liánxù}', sub: 'egyfolytában, egymás után (megszakítás nélkül)',
      pattern: '{连续|lián xù} + ige + időtartam / szám',
      body: 'A {连续|liánxù} azt jelenti, hogy valami <b>megszakítás nélkül</b> ismétlődik vagy tart: {连续下了三天雨|liánxù xià le sān tiān yǔ} „három napig egyfolytában esett", {他连续工作了十个小时|tā liánxù gōngzuò le shí ge xiǎoshí} „tíz órát dolgozott megállás nélkül", {连续三年得第一|liánxù sān nián dé dì yī} „három egymást követő évben lett első".',
      examples: [
        { zh: '{连续|lián xù}{下|xià}{了|le}{三|sān}{天|tiān}{雨|yǔ}，{今天|jīn·tiān}{总算|zǒng suàn}{晴|qíng}{了|le}。', hu: 'Három napig egyfolytában esett, ma végre kisütött a nap.' },
        { zh: '{他|tā}{连续|lián xù}{三|sān}{年|nián}{得|dé}{了|le}{第一|dì yī}{名|míng}。', hu: 'Három egymást követő évben lett első.' }
      ]
    },
    {
      title: '{接着|jiēzhe}', sub: 'aztán, utána; folytatja',
      pattern: '{先|xiān} A，{接着|jiē zhe} B · A + {接着|jiē zhe} + ige',
      body: 'Két jelentése van. <b>1. Ezután, utána</b> — eseménysorban: {先去古城转转，接着坐车去雪山|xiān qù gǔchéng zhuànzhuan, jiēzhe zuò chē qù xuěshān} „előbb az óváros, utána a hegy". <b>2. Folytatja</b> (ahol abbahagyta): {你接着说|nǐ jiēzhe shuō} „folytasd csak", {吃完饭我们接着讨论|chī wán fàn wǒmen jiēzhe tǎolùn} „evés után folytatjuk a megbeszélést".',
      examples: [
        { zh: '{我们|wǒ·men}{先|xiān}{去|qù}{古城|gǔ chéng}，{接着|jiē zhe}{坐|zuò}{车|chē}{去|qù}{雪山|xuě shān}。', hu: 'Előbb az óvárosba megyünk, utána busszal a havas hegyre.' },
        { zh: '{对|duì}{不|bu}{起|qǐ}，{打|dǎ}{断|duàn}{你|nǐ}{了|le}，{你|nǐ}{接着|jiē zhe}{说|shuō}。', hu: 'Bocs, hogy félbeszakítottalak, folytasd csak.' }
      ]
    },
    {
      title: '{临时|línshí}', sub: 'hirtelen, az utolsó pillanatban; ideiglenes',
      pattern: '{临时|lín shí} + ige · {临时|lín shí}{的|de} + főnév',
      body: 'A {临时|línshí} határozóként azt jelzi, hogy valami <b>hirtelen, az utolsó pillanatban</b> történik: {导游临时通知|dǎoyóu línshí tōngzhī} „az idegenvezető váratlanul szólt", {临时改变计划|línshí gǎibiàn jìhuà} „az utolsó pillanatban megváltoztatja a tervet". Jelzőként „ideiglenes": {临时工作|línshí gōngzuò} „alkalmi munka".',
      examples: [
        { zh: '{导游|dǎo yóu}{临时|lín shí}{通知|tōng zhī}，{上|shàng}{山|shān}{的|de}{路|lù}{封|fēng}{了|le}。', hu: 'Az idegenvezető váratlanul szólt, hogy lezárták a hegyi utat.' },
        { zh: '{会议|huì·yì}{临时|lín shí}{改|gǎi}{到|dào}{了|le}{明天|míng·tiān}{下午|xià·wǔ}。', hu: 'Az értekezletet az utolsó pillanatban holnap délutánra tették át.' }
      ]
    },
    {
      title: '{随时|suíshí}', sub: 'bármikor',
      pattern: 'A + {随时|suí shí} + ige',
      body: 'A {随时|suíshí} „bármikor, amikor csak szükséges": {有什么不舒服，随时告诉他|yǒu shénme bù shūfu, suíshí gàosu tā} „ha bármi rosszullét van, bármikor szóljunk neki", {欢迎随时来玩儿|huānyíng suíshí lái wánr} „bármikor szívesen látunk". Azt is jelentheti, hogy valami bármelyik pillanatban bekövetkezhet: {计划随时会变|jìhuà suíshí huì biàn} „a terv bármikor változhat".',
      examples: [
        { zh: '{有|yǒu}{什么|shén·me}{不|bù}{舒服|shū·fu}，{随时|suí shí}{告诉|gào·su}{我|wǒ}。', hu: 'Ha bármi rosszullét van, bármikor szólj nekem.' },
        { zh: '{旅行|lǚ·xíng}{的|de}{时候|shí·hou}，{计划|jì·huà}{随时|suí shí}{会|huì}{变|biàn}。', hu: 'Utazás közben a terv bármikor megváltozhat.' }
      ]
    }
  ],
  phrases: [
    { zh: '{糟糕|zāo gāo}！', hu: 'A fenébe!' },
    { zh: '{计划|jì·huà}{赶|gǎn}{不|bu}{上|shàng}{变化|biàn·huà}。', hu: 'A terv sosem tart lépést a változással.' },
    { zh: '{一路|yí lù}{平安|píng ān}！', hu: 'Jó utat!' },
    { zh: '{这儿|zhèr}{的|de}{风景|fēng jǐng}{美|měi}{极|jí}{了|le}！', hu: 'Csodálatos itt a táj!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{陆续|lù xù}', pinyin: 'lùxù', hu: 'egymás után, sorban' },
        { zh: '{连续|lián xù}', pinyin: 'liánxù', hu: 'egyfolytában' },
        { zh: '{接着|jiē zhe}', pinyin: 'jiēzhe', hu: 'aztán; folytatja' },
        { zh: '{临时|lín shí}', pinyin: 'línshí', hu: 'hirtelen; ideiglenes' },
        { zh: '{随时|suí shí}', pinyin: 'suíshí', hu: 'bármikor' },
        { zh: '{客栈|kè zhàn}', pinyin: 'kèzhàn', hu: 'vendégház, fogadó' },
        { zh: '{古城|gǔ chéng}', pinyin: 'gǔchéng', hu: 'óváros' },
        { zh: '{雪山|xuě shān}', pinyin: 'xuěshān', hu: 'havas hegy' },
        { zh: '{高原|gāo yuán}', pinyin: 'gāoyuán', hu: 'fennsík' },
        { zh: '{导游|dǎo yóu}', pinyin: 'dǎoyóu', hu: 'idegenvezető' },
        { zh: '{通知|tōng zhī}', pinyin: 'tōngzhī', hu: 'értesít; értesítés' },
        { zh: '{晴|qíng}', pinyin: 'qíng', hu: 'derült, napos' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{高原反应|gāo yuán fǎn yìng}', pinyin: 'gāoyuán fǎnyìng', hu: 'magaslati betegség' },
        { zh: '{少数民族|shǎo shù mín zú}', pinyin: 'shǎoshù mínzú', hu: 'nemzetiségi kisebbség' },
        { zh: '{骑马|qí mǎ}', pinyin: 'qí mǎ', hu: 'lovagol' },
        { zh: '{糟糕|zāo gāo}', pinyin: 'zāogāo', hu: 'a fenébe; rossz' }
      ] }
  ],
  culture: [
    { title: 'Népek és nyelvek Jünnanban', text: 'Jünnan Kína egyik legváltozatosabb tartománya: itt él az ország nemzetiségi kisebbségeinek ({少数民族|shǎoshù mínzú}) nagy része. Lijiangban a naxi nép ({纳西族|Nàxīzú}) otthona van, akiknek saját képírása, a {东巴文|Dōngbāwén}, a világ kevés ma is ismert képírásainak egyike.' },
    { title: 'Magasan a felhők felett', text: 'A Lijiang melletti {玉龙雪山|Yùlóng Xuěshān} „Jáde Sárkány Havas-hegy" csúcsai jóval 4000 méter fölé emelkednek. A turisták libegővel jutnak fel a magasba, és sokan vesznek magukkal oxigénpalackot a magaslati betegség ellen.' }
  ],
  reading: {
    title: '{丽江|Lì·jiāng}{之|zhī}{旅|lǚ}', titleHu: 'Utazás Lijiangba',
    text: [
      { zh: '{五一|Wǔ Yī}{假期|jià qī}，{安娜|Ān·nà}{和|hé}{王丽|Wáng Lì}{去|qù}{了|le}{云南|Yún·nán}{丽江|Lì·jiāng}。', hu: 'A május elsejei szünetben Anna és Wang Li a jünnani Lijiangba utaztak.' },
      { zh: '{她们|tā·men}{到|dào}{的|de}{时候|shí·hou}{连续|lián xù}{下|xià}{了|le}{几|jǐ}{天|tiān}{雨|yǔ}，{只好|zhǐ·hǎo}{在|zài}{客栈|kè zhàn}{里|li}{喝|hē}{茶|chá}{聊|liáo}{天儿|tiānr}。', hu: 'Amikor megérkeztek, napokig egyfolytában esett, így a vendégházban teáztak és beszélgettek.' },
      { zh: '{天|tiān}{晴|qíng}{以后|yǐ·hòu}，{她们|tā·men}{先|xiān}{逛|guàng}{了|le}{古城|gǔ chéng}，{接着|jiē zhe}{准备|zhǔn·bèi}{去|qù}{雪山|xuě shān}。', hu: 'Amikor kitisztult, előbb bejárták az óvárost, aztán a havas hegyre készültek.', par: true },
      { zh: '{可是|kě·shì}{山|shān}{上|shang}{临时|lín shí}{封|fēng}{了|le}{路|lù}，{她们|tā·men}{只好|zhǐ·hǎo}{改|gǎi}{去|qù}{湖|hú}{边|biān}{骑|qí}{马|mǎ}。', hu: 'A hegyen azonban váratlanul lezárták az utat, így inkább a tóparton lovagoltak.' },
      { zh: '{晚上|wǎn·shang}，{游客|yóu·kè}{们|men}{陆续|lù xù}{回|huí}{到|dào}{古城|gǔ chéng}，{安娜|Ān·nà}{说|shuō}：“{虽然|suī·rán}{没|méi}{上|shàng}{雪山|xuě shān}，{可是|kě·shì}{这|zhè}{次|cì}{旅行|lǚ·xíng}{一点儿|yì diǎnr}{也|yě}{不|bù}{遗憾|yí hàn}。”', hu: 'Este a turisták sorra visszatértek az óvárosba, Anna pedig azt mondta: „Bár nem jutottunk fel a hegyre, egyáltalán nem bánom ezt az utat."', par: true }
    ],
    words: [ { zh: '{遗憾|yí hàn}', hu: 'sajnálat; kár' } ],
    questions: [
      { q: 'Mikor utaztak Jünnanba?', a: 'a május elsejei szünetben', wrong: ['a tavaszi ünnepen', 'nyári szabadságon', 'a Holdünnepen'], why: '{五一假期|Wǔ Yī jiàqī}.' },
      { q: 'Mit csináltak, amíg esett?', a: 'teáztak és beszélgettek', wrong: ['hegyet másztak', 'hazautaztak', 'vásárolni mentek'], why: '{只好在客栈里喝茶聊天儿|zhǐhǎo zài kèzhàn li hē chá liáo tiānr}.' },
      { q: 'Miért nem mentek fel a hegyre?', a: 'váratlanul lezárták az utat', wrong: ['Anna rosszul lett', 'elfogyott a pénzük', 'elkéstek a buszról'], why: '{山上临时封了路|shān shang línshí fēng le lù}.' },
      { q: 'Hogyan érezte magát Anna az út végén?', a: 'egyáltalán nem bánta', wrong: ['nagyon csalódott volt', 'beteg lett', 'soha többé nem akar utazni'], why: '{这次旅行一点儿也不遗憾|zhè cì lǚxíng yìdiǎnr yě bù yíhàn}.' }
    ]
  },
  quiz: [
    { q: '„A vendégek sorban kijönnek a vendégházakból."', a: '{游客|yóu·kè}{们|men}{陆续|lù xù}{从|cóng}{客栈|kè zhàn}{里|li}{出|chū}{来|lái}{了|le}。', wrong: ['{游客|yóu·kè}{们|men}{从|cóng}{客栈|kè zhàn}{里|li}{出|chū}{来|lái}{陆续|lù xù}{了|le}。', '{陆续|lù xù}{游客|yóu·kè}{们|men}{客栈|kè zhàn}{从|cóng}{出|chū}{来|lái}。', '{游客|yóu·kè}{们|men}{从|cóng}{陆续|lù xù}{客栈|kè zhàn}{里|li}{来|lái}{出|chū}。'], why: 'Többes alany + {陆续|lùxù} + ige.', point: 1 },
    { q: 'Mit hangsúlyoz a {陆续|lùxù}?', a: 'az egymásutániságot', wrong: ['a hirtelenséget', 'az okot', 'a feltételt'], why: '„Egymás után, időben elnyújtva".', point: 1 },
    { q: '„Három napig egyfolytában esett."', a: '{连续|lián xù}{下|xià}{了|le}{三|sān}{天|tiān}{雨|yǔ}。', wrong: ['{下|xià}{了|le}{连续|lián xù}{雨|yǔ}{三|sān}{天|tiān}。', '{三|sān}{天|tiān}{连续|lián xù}{雨|yǔ}{下|xià}{了|le}{吗|ma}。', '{连续|lián xù}{三|sān}{天|tiān}{了|le}{下|xià}{雨|yǔ}{吗|ma}。'], why: '{连续|liánxù} + ige + időtartam.', point: 2 },
    { q: 'Mit jelent: {他连续三年得了第一名|tā liánxù sān nián dé le dì yī míng}。', a: 'Három egymást követő évben lett első.', wrong: ['Három év után lett először első.', 'Harmadik lett az első évben.', 'Három évig nem nyert.'], why: '{连续|liánxù} „egymás után".', point: 2 },
    { q: '„Előbb az óvárosba megyünk, utána a hegyre."', a: '{我们|wǒ·men}{先|xiān}{去|qù}{古城|gǔ chéng}，{接着|jiē zhe}{去|qù}{雪山|xuě shān}。', wrong: ['{我们|wǒ·men}{接着|jiē zhe}{去|qù}{古城|gǔ chéng}，{先|xiān}{去|qù}{雪山|xuě shān}。', '{接着|jiē zhe}{我们|wǒ·men}{去|qù}{古城|gǔ chéng}{先|xiān}，{雪山|xuě shān}{去|qù}。', '{我们|wǒ·men}{先|xiān}{去|qù}{接着|jiē zhe}{古城|gǔ chéng}，{去|qù}{雪山|xuě shān}。'], why: '{先|xiān} A, {接着|jiēzhe} B.', point: 3 },
    { q: 'Mit jelent: {你接着说|nǐ jiēzhe shuō}。', a: 'Folytasd csak.', wrong: ['Hallgass!', 'Mondd el újra az elejétől!', 'Később mondd el!'], why: 'A {接着|jiēzhe} itt „folytat".', point: 3 },
    { q: '„Az idegenvezető váratlanul szólt, hogy lezárták az utat."', a: '{导游|dǎo yóu}{临时|lín shí}{通知|tōng zhī}，{路|lù}{封|fēng}{了|le}。', wrong: ['{导游|dǎo yóu}{通知|tōng zhī}{临时|lín shí}，{路|lù}{封|fēng}{了|le}{吗|ma}。', '{临时|lín shí}{导游|dǎo yóu}{封|fēng}{了|le}{通知|tōng zhī}{路|lù}。', '{导游|dǎo yóu}{随时|suí shí}{通知|tōng zhī}{路|lù}{封|fēng}{过|guo}。'], why: '{临时|línshí} + ige.', point: 4 },
    { q: 'Mit jelent: {临时工作|línshí gōngzuò}?', a: 'alkalmi munka', wrong: ['állandó állás', 'éjszakai műszak', 'otthoni munka'], why: 'Jelzőként „ideiglenes".', point: 4 },
    { q: '„Ha bármi rosszullét van, bármikor szólj."', a: '{有|yǒu}{什么|shén·me}{不|bù}{舒服|shū·fu}，{随时|suí shí}{告诉|gào·su}{我|wǒ}。', wrong: ['{有|yǒu}{什么|shén·me}{不|bù}{舒服|shū·fu}，{随便|suí biàn}{告诉|gào·su}{我|wǒ}{吧|ba}。', '{随时|suí shí}{有|yǒu}{什么|shén·me}，{不|bù}{舒服|shū·fu}{告诉|gào·su}{我|wǒ}。', '{有|yǒu}{什么|shén·me}{随时|suí shí}{不|bù}{舒服|shū·fu}，{我|wǒ}{告诉|gào·su}。'], why: '{随时|suíshí} + ige.', point: 5 },
    { q: 'Mit jelent: {计划随时会变|jìhuà suíshí huì biàn}。', a: 'A terv bármikor változhat.', wrong: ['A terv sosem változik.', 'A tervet mindig követjük.', 'A terv már megváltozott.'], why: '{随时|suíshí} „bármikor".', point: 5 },
    { q: 'Mit jelent a {导游|dǎoyóu}?', a: 'idegenvezető', wrong: ['sofőr', 'szállásadó', 'turista'], why: '{导游临时通知|dǎoyóu línshí tōngzhī}.' },
    { q: 'Mit jelent a {古城|gǔchéng}?', a: 'óváros', wrong: ['várrom', 'fővárosi negyed', 'falu'], why: '{逛古城|guàng gǔchéng} „bejárja az óvárost".' },
    { q: 'Mit jelent a {晴|qíng}?', a: 'derült', wrong: ['felhős', 'esős', 'havas'], why: '{今天总算晴了|jīntiān zǒngsuàn qíng le}.' },
    { q: 'Mit jelent: {糟糕|zāogāo}！', a: 'A fenébe!', wrong: ['Nagyszerű!', 'Gyerünk!', 'Pihenjünk!'], why: 'Kellemetlen meglepetésre.' },
    { q: 'Mit jelent: {计划赶不上变化|jìhuà gǎn bu shàng biànhuà}。', a: 'A terv sosem tart lépést a változással.', wrong: ['Mindig mindent előre tervezz.', 'A változás jó terv.', 'Nincs időnk tervezni.'], why: 'Népszerű mondás.' },
    { q: 'Mit jelent a {客栈|kèzhàn}?', a: 'vendégház', wrong: ['vendéglő', 'buszmegálló', 'turistairoda'], why: 'Kis, hangulatos szállás.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 5 · 14. LECKE — 要么…要么, 一来…二来, 至于, 不但不…反而, 反正
   ════════════════════════════════════════════════════ */
{
  id: 'l84', no: 84, badge: '14', kicker: 'HSK 5 · 14. lecke', label: 'HSK 5 · 14. lecke',
  title: 'Saját lakás? — vagy kicsi, vagy messze',
  lead: 'Egy nagy döntésről beszélsz: két lehetőség közül választasz (要么…要么…), okokat sorolsz (一来…二来…), új szempontra térsz (至于), elmondod, hogy épp az ellenkezője történt (不但不…反而…), és megnyugtatsz: úgyis… (反正).',
  cando: [
    'Két lehetőség közül választást írsz le: 要么…，要么….',
    'Okokat sorolsz beszélt stílusban: 一来…，二来….',
    'Új, kapcsolódó témára térsz: 至于….',
    'Ellenkező eredményt fejezel ki (不但不…反而…), és megnyugtatsz (反正…).'
  ],
  intro: [
    'Wang Ming videóhívásban meséli Annának, hogy lakást akar venni Pekingben — de a lakásárak hatalmasak, és a döntés nemcsak az övé.',
    'Ebben a leckében a mérlegelés beszélt nyelvi eszközeit tanulod: választás, okok felsorolása, témaváltás, váratlan ellenkező eredmény és megnyugtatás.'
  ],
  dialogue: {
    title: 'Videóhívás Pekinggel',
    scene: 'Vasárnap este, videóhívás. Wang Ming Pekingben, Anna Sanghajban.',
    lines: [
      { who: 'Wang Ming', zh: '{安娜|Ān·nà}，{我|wǒ}{在|zài}{考虑|kǎo lǜ}{买|mǎi}{房子|fáng·zi}。{北京|Běi·jīng}{的|de}{房价|fáng jià}{太|tài}{高|gāo}{了|le}，{要么|yào·me}{买|mǎi}{个|ge}{小|xiǎo}{的|de}，{要么|yào·me}{去|qù}{郊区|jiāo qū}{买|mǎi}{个|ge}{大|dà}{的|de}。', hu: 'Anna, azon gondolkodom, hogy lakást veszek. Pekingben nagyon magasak az árak: vagy egy kicsit veszek, vagy egy nagyot az elővárosban.' },
      { who: 'Anna', zh: '{你|nǐ}{为什么|wèi shén·me}{非|fēi}{要|yào}{买|mǎi}{呢|ne}？{租|zū}{房子|fáng·zi}{不|bù}{行|xíng}{吗|ma}？', hu: 'Miért ragaszkodsz a vásárláshoz? Bérelni nem jó?' },
      { who: 'Wang Ming', zh: '{一来|yī lái}{租|zū}{房子|fáng·zi}{不|bù}{稳定|wěn dìng}，{二来|èr lái}{我|wǒ}{女朋友|nǚ péng·you}{家|jiā}{希望|xī·wàng}{我们|wǒ·men}{结婚|jié hūn}{前|qián}{有|yǒu}{自己|zì·jǐ}{的|de}{房子|fáng·zi}。', hu: 'Egyrészt a bérlés nem biztos, másrészt a barátnőm családja azt szeretné, ha az esküvő előtt lenne saját lakásunk.' },
      { who: 'Anna', zh: '{原来|yuán·lái}{是|shì}{这样|zhè·yàng}。{至于|zhì yú}{在|zài}{哪儿|nǎr}{买|mǎi}，{你们|nǐ·men}{最好|zuì hǎo}{一起|yì·qǐ}{商量|shāng·liang}。', hu: 'Szóval így áll a helyzet. Ami azt illeti, hol vegyetek, azt jobb, ha együtt beszélitek meg.' },
      { who: 'Wang Ming', zh: '{我|wǒ}{父母|fù·mǔ}{说|shuō}{可以|kě·yǐ}{帮|bāng}{我|wǒ}{付|fù}{首付|shǒu fù}，{可是|kě·shì}{这样|zhè·yàng}{我|wǒ}{不但|bú dàn}{不|bù}{轻松|qīng sōng}，{反而|fǎn ér}{压力|yā·lì}{更|gèng}{大|dà}{了|le}。', hu: 'A szüleim azt mondják, segítenek kifizetni az önrészt, de így nemhogy megkönnyebbülnék, hanem még nagyobb a nyomás rajtam.' },
      { who: 'Anna', zh: '{我|wǒ}{明白|míng·bai}。{别|bié}{想|xiǎng}{太|tài}{多|duō}，{反正|fǎn zhèng}{这|zhè}{是|shì}{一|yí}{件|jiàn}{大|dà}{事|shì}，{慢慢|màn màn}{来|lái}。', hu: 'Értem. Ne gondolkodj túl sokat — úgyis nagy dolog ez, ráérsz.' },
      { who: 'Wang Ming', zh: '{你|nǐ}{说|shuō}{得|de}{对|duì}。{反正|fǎn zhèng}{我们|wǒ·men}{明年|míng·nián}{才|cái}{结婚|jié hūn}，{还|hái}{有|yǒu}{时间|shí·jiān}。', hu: 'Igazad van. Úgyis csak jövőre házasodunk, van még időnk.' }
    ],
    notes: [
      'A {首付|shǒufù} „önrész (az első részlet lakásvásárláskor)", a {房价|fángjià} „lakásár", a {郊区|jiāoqū} „külváros, elővárosi rész".',
      'A {非要|fēi yào} „mindenáron, ragaszkodik hozzá" a HSK 5 10. leckéjében tanult {非|fēi}…{不可|bùkě} rövid, beszélt alakja.',
      'A {慢慢来|màn màn lái} „csak lassan, ráérünk" — megnyugtató fordulat.'
    ]
  },
  points: [
    {
      title: '{要么|yàome} … {要么|yàome} …', sub: 'vagy …, vagy … (választani kell)',
      pattern: '{要么|yào·me} + A，{要么|yào·me} + B',
      body: 'Két lehetőséget állít egymás mellé, amelyek közül <b>választani kell</b>: {要么买个小的，要么去郊区买个大的|yàome mǎi ge xiǎo de, yàome qù jiāoqū mǎi ge dà de} „vagy kicsit veszek, vagy nagyot az elővárosban". A HSK 4-ben tanult {不是|bú shì}…{就是|jiù shì}… ezzel szemben tényt állapít meg (a kettő közül valamelyik igaz), nem döntést.',
      tables: [
        { caption: 'Vagy-vagy',
          head: ['', 'Jelentés', 'Példa'],
          rows: [
            ['{要么|yào·me}…{要么|yào·me}', 'választás, döntés', '{要么|yào·me}{今天|jīn·tiān}{去|qù}，{要么|yào·me}{明天|míng·tiān}{去|qù}'],
            ['{不是|bú shì}…{就是|jiù shì}', 'tény: a kettő egyike igaz', '{他|tā}{不是|bú shì}{在|zài}{家|jiā}，{就是|jiù shì}{在|zài}{公司|gōng·sī}']
          ] }
      ],
      examples: [
        { zh: '{要么|yào·me}{买|mǎi}{个|ge}{小|xiǎo}{的|de}，{要么|yào·me}{去|qù}{郊区|jiāo qū}{买|mǎi}{个|ge}{大|dà}{的|de}。', hu: 'Vagy egy kicsit veszek, vagy egy nagyot az elővárosban.' },
        { zh: '{要么|yào·me}{你|nǐ}{来|lái}{上海|Shàng·hǎi}，{要么|yào·me}{我|wǒ}{去|qù}{北京|Běi·jīng}，{我们|wǒ·men}{见|jiàn}{个|ge}{面|miàn}{吧|ba}。', hu: 'Vagy te jössz Sanghajba, vagy én megyek Pekingbe — de találkozzunk.' }
      ]
    },
    {
      title: '{一来|yīlái} … {二来|èrlái} …', sub: 'egyrészt …, másrészt …',
      pattern: '{一来|yī lái} + 1. ok，{二来|èr lái} + 2. ok',
      body: 'Beszélt nyelvi felsorolás, többnyire <b>okokat</b> vezet be: {一来租房子不稳定，二来女朋友家希望有自己的房子|yīlái zū fángzi bù wěndìng, èrlái nǚpéngyou jiā xīwàng yǒu zìjǐ de fángzi} „egyrészt a bérlés nem biztos, másrészt…". Folytatható {三来|sānlái}-val is. Írottabb párja a HSK 4-ben tanult {一方面|yì fāngmiàn}…{另一方面|lìng yì fāngmiàn}….',
      examples: [
        { zh: '{一来|yī lái}{租|zū}{房子|fáng·zi}{不|bù}{稳定|wěn dìng}，{二来|èr lái}{我|wǒ}{们|men}{想|xiǎng}{有|yǒu}{自己|zì·jǐ}{的|de}{家|jiā}。', hu: 'Egyrészt a bérlés nem biztos, másrészt saját otthont szeretnénk.' },
        { zh: '{我|wǒ}{喜欢|xǐ·huan}{骑|qí}{车|chē}{上|shàng}{班|bān}，{一来|yī lái}{锻炼|duàn·liàn}{身体|shēn·tǐ}，{二来|èr lái}{不|bú}{用|yòng}{挤|jǐ}{地铁|dì·tiě}。', hu: 'Szeretek biciklivel járni dolgozni: egyrészt mozgok, másrészt nem kell tolongani a metrón.' }
      ]
    },
    {
      title: '{至于|zhìyú}', sub: 'ami … illeti (témaváltás)',
      pattern: '…。{至于|zhì yú} + új (kapcsolódó) téma，…',
      body: 'A {至于|zhìyú} egy <b>kapcsolódó, új témára</b> vezet át: „ami pedig … illeti". {至于在哪儿买，你们最好一起商量|zhìyú zài nǎr mǎi, nǐmen zuìhǎo yìqǐ shāngliang} „ami azt illeti, hol vegyetek, beszéljétek meg együtt". Gyakran jelzi, hogy erről a beszélő nem dönt, vagy kevésbé fontos.',
      examples: [
        { zh: '{房子|fáng·zi}{一定|yí dìng}{要|yào}{买|mǎi}，{至于|zhì yú}{在|zài}{哪儿|nǎr}{买|mǎi}，{以后|yǐ·hòu}{再|zài}{说|shuō}。', hu: 'Lakást mindenképp veszünk; hogy hol, azt majd később megbeszéljük.' },
        { zh: '{我|wǒ}{同意|tóng yì}{去|qù}{旅行|lǚ·xíng}，{至于|zhì yú}{去|qù}{哪儿|nǎr}，{你|nǐ}{来|lái}{决定|jué·dìng}。', hu: 'Benne vagyok az utazásban; hogy hová, azt te döntsd el.' }
      ]
    },
    {
      title: '{不但不|búdàn bù} … {反而|fǎn\'ér} …', sub: 'nemhogy …, hanem épp ellenkezőleg …',
      pattern: 'A + {不但|bú dàn}{不|bù} / {没|méi} + várt eredmény，{反而|fǎn ér} + ellenkezője',
      body: 'Azt fejezi ki, hogy a várt eredmény <b>nemcsak elmaradt, hanem az ellenkezője</b> következett be: {我不但不轻松，反而压力更大了|wǒ búdàn bù qīngsōng, fǎn\'ér yālì gèng dà le} „nemhogy megkönnyebbülnék, hanem még nagyobb a nyomás", {吃了药，病不但没好，反而更重了|chī le yào, bìng búdàn méi hǎo, fǎn\'ér gèng zhòng le} „bevette a gyógyszert, de nemhogy jobban lett volna, még rosszabb lett". A {反而|fǎn\'ér} egyedül is állhat: „épp ellenkezőleg".',
      examples: [
        { zh: '{父母|fù·mǔ}{帮|bāng}{我|wǒ}，{我|wǒ}{不但|bú dàn}{不|bù}{轻松|qīng sōng}，{反而|fǎn ér}{压力|yā·lì}{更|gèng}{大|dà}{了|le}。', hu: 'A szüleim segítenek, de nemhogy megkönnyebbülnék, még nagyobb a nyomás rajtam.' },
        { zh: '{雨|yǔ}{不但|bú dàn}{没|méi}{停|tíng}，{反而|fǎn ér}{越|yuè}{下|xià}{越|yuè}{大|dà}{了|le}。', hu: 'Az eső nemhogy elállt volna, egyre jobban esett.' }
      ]
    },
    {
      title: '{反正|fǎnzhèng}', sub: 'úgyis, akárhogy is',
      pattern: '{反正|fǎn zhèng} + (változatlan) tény / ok，…',
      body: 'A {反正|fǎnzhèng} egy olyan tényre utal, amely <b>minden körülmények között igaz</b>, ezért nem kell aggódni vagy sokat mérlegelni: {反正这是一件大事，慢慢来|fǎnzhèng zhè shì yí jiàn dà shì, màn màn lái} „úgyis nagy dolog ez, ráérsz", {你去不去都行，反正我去|nǐ qù bu qù dōu xíng, fǎnzhèng wǒ qù} „akár jössz, akár nem, én úgyis megyek". Beszélt nyelvi.',
      examples: [
        { zh: '{别|bié}{着急|zháo jí}，{反正|fǎn zhèng}{我们|wǒ·men}{明年|míng·nián}{才|cái}{结婚|jié hūn}。', hu: 'Ne siess, úgyis csak jövőre házasodunk.' },
        { zh: '{你|nǐ}{去|qù}{不|bu}{去|qù}{都|dōu}{行|xíng}，{反正|fǎn zhèng}{我|wǒ}{要|yào}{去|qù}。', hu: 'Akár jössz, akár nem, én úgyis megyek.' }
      ]
    }
  ],
  phrases: [
    { zh: '{慢慢|màn màn}{来|lái}。', hu: 'Csak lassan, ráérünk.' },
    { zh: '{原来|yuán·lái}{是|shì}{这样|zhè·yàng}。', hu: 'Szóval így áll a dolog.' },
    { zh: '{压力|yā·lì}{山|shān}{大|dà}！', hu: 'Hatalmas rajtam a nyomás! (tréfás)' },
    { zh: '{这|zhè}{事|shì}{你们|nǐ·men}{商量|shāng·liang}{着|zhe}{办|bàn}。', hu: 'Ezt beszéljétek meg egymás közt.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{要么|yào·me}', pinyin: 'yàome', hu: 'vagy (… vagy)' },
        { zh: '{一来|yī lái}', pinyin: 'yīlái', hu: 'egyrészt (először is)' },
        { zh: '{二来|èr lái}', pinyin: 'èrlái', hu: 'másrészt (másodszor)' },
        { zh: '{至于|zhì yú}', pinyin: 'zhìyú', hu: 'ami … illeti' },
        { zh: '{反而|fǎn ér}', pinyin: 'fǎn\'ér', hu: 'épp ellenkezőleg' },
        { zh: '{反正|fǎn zhèng}', pinyin: 'fǎnzhèng', hu: 'úgyis, akárhogy is' },
        { zh: '{郊区|jiāo qū}', pinyin: 'jiāoqū', hu: 'külváros, előváros' },
        { zh: '{首付|shǒu fù}', pinyin: 'shǒufù', hu: 'önrész (első részlet)' },
        { zh: '{欠|qiàn}', pinyin: 'qiàn', hu: 'tartozik' },
        { zh: '{房价|fáng jià}', pinyin: 'fángjià', hu: 'lakásár' },
        { zh: '{贷款|dài kuǎn}', pinyin: 'dàikuǎn', hu: 'hitel; hitelt vesz fel' },
        { zh: '{装修|zhuāng xiū}', pinyin: 'zhuāngxiū', hu: 'felújít, berendez' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{丈母娘|zhàng·mu niáng}', pinyin: 'zhàngmuniáng', hu: 'anyós (a feleség anyja)' },
        { zh: '{学区房|xué qū fáng}', pinyin: 'xuéqūfáng', hu: 'jó iskola körzetébe tartozó lakás' },
        { zh: '{轻松|qīng sōng}', pinyin: 'qīngsōng', hu: 'könnyű, felszabadult' },
        { zh: '{买房|mǎi fáng}', pinyin: 'mǎi fáng', hu: 'lakást vesz' }
      ] }
  ],
  culture: [
    { title: 'Lakás nélkül nincs esküvő?', text: 'Kínában sok családban elvárás, hogy a vőlegénynek legyen saját lakása az esküvő előtt — ezt tréfásan {丈母娘经济|zhàngmuniáng jīngjì} „anyós-gazdaságnak" is nevezik. A fiatalok gyakran a szüleik megtakarításából fizetik az önrészt, a többit pedig hosszú lejáratú hitelből.' },
    { title: 'Az iskola miatt', text: 'A gyerekek sokszor a lakóhelyük szerinti körzeti iskolába járhatnak, ezért a jó iskolák körzetébe eső lakások ({学区房|xuéqūfáng}) sokkal drágábbak — néha egy régi, kicsi lakás is többe kerül, mint egy új, nagy máshol.' }
  ],
  reading: {
    title: '{王明|Wáng Míng}{买|mǎi}{房|fáng}', titleHu: 'Wang Ming lakást vesz',
    text: [
      { zh: '{王明|Wáng Míng}{和|hé}{女朋友|nǚ péng·you}{打算|dǎ·suàn}{明年|míng·nián}{结婚|jié hūn}，{最近|zuì·jìn}{一直|yì zhí}{在|zài}{看|kàn}{房子|fáng·zi}。', hu: 'Wang Ming és a barátnője jövőre tervezik az esküvőt, és mostanában folyton lakást néznek.' },
      { zh: '{市|shì}{中心|zhōng xīn}{的|de}{房子|fáng·zi}{太|tài}{贵|guì}，{他们|tā·men}{要么|yào·me}{买|mǎi}{一|yí}{套|tào}{小|xiǎo}{的|de}，{要么|yào·me}{去|qù}{郊区|jiāo qū}。', hu: 'A belvárosi lakások túl drágák: vagy egy kicsit vesznek, vagy kiköltöznek az elővárosba.' },
      { zh: '{最后|zuì·hòu}{他们|tā·men}{选|xuǎn}{了|le}{郊区|jiāo qū}，{一来|yī lái}{房子|fáng·zi}{大|dà}，{二来|èr lái}{离|lí}{地铁|dì·tiě}{站|zhàn}{不|bù}{远|yuǎn}。', hu: 'Végül az elővárost választották: egyrészt nagyobb a lakás, másrészt nincs messze a metrómegálló.', par: true },
      { zh: '{王明|Wáng Míng}{本来|běn·lái}{很|hěn}{担心|dān xīn}{贷款|dài kuǎn}，{可是|kě·shì}{买|mǎi}{了|le}{房子|fáng·zi}{以后|yǐ·hòu}，{他|tā}{不但|bú dàn}{没有|méi·yǒu}{后悔|hòu huǐ}，{反而|fǎn ér}{觉得|jué·de}{生活|shēng·huó}{更|gèng}{有|yǒu}{目标|mù biāo}{了|le}。', hu: 'Wang Ming eredetileg nagyon aggódott a hitel miatt, de a vásárlás után nemhogy megbánta volna, hanem úgy érzi, céltudatosabb lett az élete.' },
      { zh: '{至于|zhì yú}{装修|zhuāng xiū}，{他|tā}{说|shuō}{反正|fǎn zhèng}{不|bù}{着急|zháo jí}，{可以|kě·yǐ}{慢慢|màn màn}{来|lái}。', hu: 'Ami a felújítást illeti, azt mondja: úgysem sürgős, ráérnek.', par: true }
    ],
    words: [ { zh: '{套|tào}', hu: '(mérőszó lakásra, készletre)' } ],
    questions: [
      { q: 'Miért néznek lakást?', a: 'jövőre házasodnak', wrong: ['eladják a régit', 'Sanghajba költöznek', 'a szüleik kérték'], why: '{打算明年结婚|dǎsuàn míngnián jié hūn}.' },
      { q: 'Milyen lehetőségeik voltak?', a: 'kicsi lakás vagy előváros', wrong: ['belváros vagy Sanghaj', 'bérlés vagy hotel', 'régi vagy új autó'], why: '{要么买一套小的，要么去郊区|yàome mǎi yí tào xiǎo de, yàome qù jiāoqū}.' },
      { q: 'Miért választották az elővárost?', a: 'nagyobb, és közel a metró', wrong: ['olcsóbb a belváros', 'ott laknak a szüleik', 'ott van a munkahelyük'], why: '{一来房子大，二来离地铁站不远|yīlái fángzi dà, èrlái lí dìtiě zhàn bù yuǎn}.' },
      { q: 'Hogyan érzi magát Wang Ming a vásárlás után?', a: 'céltudatosabbnak', wrong: ['nagyon megbánta', 'el akarja adni a lakást', 'nem érdekli'], why: '{反而觉得生活更有目标了|fǎn\'ér juéde shēnghuó gèng yǒu mùbiāo le}.' }
    ]
  },
  quiz: [
    { q: '„Vagy egy kicsit veszünk, vagy egy nagyot az elővárosban."', a: '{要么|yào·me}{买|mǎi}{小|xiǎo}{的|de}，{要么|yào·me}{去|qù}{郊区|jiāo qū}{买|mǎi}{大|dà}{的|de}。', wrong: ['{要么|yào·me}{买|mǎi}{小|xiǎo}{的|de}，{就是|jiù shì}{去|qù}{郊区|jiāo qū}{买|mǎi}{大|dà}{的|de}。', '{买|mǎi}{要么|yào·me}{小|xiǎo}{的|de}，{郊区|jiāo qū}{要么|yào·me}{大|dà}{的|de}{买|mǎi}。', '{要么|yào·me}{要么|yào·me}{买|mǎi}{小|xiǎo}{的|de}，{去|qù}{郊区|jiāo qū}{大|dà}{的|de}。'], why: '{要么|yàome} A, {要么|yàome} B.', point: 1 },
    { q: 'Miben más a {要么|yàome}…{要么|yàome}, mint a {不是|bú shì}…{就是|jiù shì}?', a: 'választást, döntést fejez ki', wrong: ['csak a múltról szól', 'okot fejez ki', 'tagadást fejez ki'], why: 'A {不是|bú shì}…{就是|jiù shì} tényt állapít meg.', point: 1 },
    { q: '„Egyrészt mozgok, másrészt nem kell tolongani a metrón."', a: '{一来|yī lái}{锻炼|duàn·liàn}{身体|shēn·tǐ}，{二来|èr lái}{不|bú}{用|yòng}{挤|jǐ}{地铁|dì·tiě}。', wrong: ['{二来|èr lái}{锻炼|duàn·liàn}{身体|shēn·tǐ}，{一来|yī lái}{不|bú}{用|yòng}{挤|jǐ}{地铁|dì·tiě}。', '{一来|yī lái}{二来|èr lái}{锻炼|duàn·liàn}{身体|shēn·tǐ}，{不|bú}{用|yòng}{挤|jǐ}{地铁|dì·tiě}。', '{锻炼|duàn·liàn}{一来|yī lái}{身体|shēn·tǐ}，{挤|jǐ}{二来|èr lái}{地铁|dì·tiě}{不|bú}{用|yòng}。'], why: '{一来|yīlái} …, {二来|èrlái} ….', point: 2 },
    { q: 'Melyik HSK 4-es szerkezet írottabb párja az {一来|yīlái}…{二来|èrlái}?', a: '{一方面|yì fāngmiàn}…{另一方面|lìng yì fāngmiàn}', wrong: ['{一|yī}…{就|jiù}', '{越|yuè}…{越|yuè}', '{又|yòu}…{又|yòu}'], why: 'Mindkettő „egyrészt…, másrészt…".', point: 2 },
    { q: '„Benne vagyok az utazásban; hogy hová, azt te döntsd el."', a: '{我|wǒ}{同意|tóng yì}{去|qù}{旅行|lǚ·xíng}，{至于|zhì yú}{去|qù}{哪儿|nǎr}，{你|nǐ}{来|lái}{决定|jué·dìng}。', wrong: ['{我|wǒ}{同意|tóng yì}{去|qù}{旅行|lǚ·xíng}，{去|qù}{哪儿|nǎr}{至于|zhì yú}，{决定|jué·dìng}{你|nǐ}{来|lái}。', '{至于|zhì yú}{我|wǒ}{同意|tóng yì}{去|qù}{旅行|lǚ·xíng}，{你|nǐ}{决定|jué·dìng}{哪儿|nǎr}。', '{我|wǒ}{至于|zhì yú}{同意|tóng yì}，{去|qù}{旅行|lǚ·xíng}{哪儿|nǎr}{你|nǐ}{决定|jué·dìng}{来|lái}。'], why: '…, {至于|zhìyú} + új téma, ….', point: 3 },
    { q: 'Mit csinál a {至于|zhìyú}?', a: 'új témára tér át', wrong: ['tagadja az előzőt', 'megadja az okot', 'időpontot ad meg'], why: '„Ami … illeti".', point: 3 },
    { q: '„Az eső nemhogy elállt volna, egyre jobban esett."', a: '{雨|yǔ}{不但|bú dàn}{没|méi}{停|tíng}，{反而|fǎn ér}{越|yuè}{下|xià}{越|yuè}{大|dà}{了|le}。', wrong: ['{雨|yǔ}{不但|bú dàn}{停|tíng}{了|le}，{而且|ér·qiě}{越|yuè}{下|xià}{越|yuè}{大|dà}。', '{反而|fǎn ér}{雨|yǔ}{没|méi}{停|tíng}，{不但|bú dàn}{越|yuè}{下|xià}{越|yuè}{大|dà}。', '{雨|yǔ}{没|méi}{反而|fǎn ér}{停|tíng}，{越|yuè}{下|xià}{不但|bú dàn}{越|yuè}{大|dà}。'], why: '{不但没|búdàn méi} …, {反而|fǎn\'ér} ….', point: 4 },
    { q: 'Mit fejez ki a {反而|fǎn\'ér}?', a: 'a vártnak az ellenkezőjét', wrong: ['a várt eredményt', 'egy feltételt', 'egy időpontot'], why: '„Épp ellenkezőleg".', point: 4 },
    { q: '„Akár jössz, akár nem, én úgyis megyek."', a: '{你|nǐ}{去|qù}{不|bu}{去|qù}{都|dōu}{行|xíng}，{反正|fǎn zhèng}{我|wǒ}{去|qù}。', wrong: ['{你|nǐ}{去|qù}{不|bu}{去|qù}{都|dōu}{行|xíng}，{反而|fǎn ér}{我|wǒ}{去|qù}。', '{反正|fǎn zhèng}{你|nǐ}{去|qù}{都|dōu}{行|xíng}，{我|wǒ}{不|bu}{去|qù}{去|qù}。', '{你|nǐ}{反正|fǎn zhèng}{去|qù}{不|bu}{行|xíng}，{都|dōu}{我|wǒ}{去|qù}。'], why: '{反正|fǎnzhèng} + változatlan tény.', point: 5 },
    { q: 'Mit jelent: {反正不着急|fǎnzhèng bù zháojí}。', a: 'Úgysem sürgős.', wrong: ['Nagyon sürgős.', 'Már elkéstünk.', 'Siess, kérlek!'], why: '{反正|fǎnzhèng} „úgyis".', point: 5 },
    { q: 'Mit jelent a {房价|fángjià}?', a: 'lakásár', wrong: ['lakbér', 'lakcím', 'lakótárs'], why: '{北京的房价太高了|Běijīng de fángjià tài gāo le}.' },
    { q: 'Mit jelent a {郊区|jiāoqū}?', a: 'előváros', wrong: ['belváros', 'falu', 'ipari park'], why: '{去郊区买个大的|qù jiāoqū mǎi ge dà de}.' },
    { q: 'Mit jelent a {贷款|dàikuǎn}?', a: 'hitel', wrong: ['megtakarítás', 'fizetés', 'adó'], why: '{担心贷款|dānxīn dàikuǎn} „aggódik a hitel miatt".' },
    { q: 'Mit jelent az {装修|zhuāngxiū}?', a: 'felújítás', wrong: ['költözés', 'takarítás', 'bérbeadás'], why: '{至于装修|zhìyú zhuāngxiū}…' },
    { q: 'Mit jelent: {原来是这样|yuánlái shì zhèyàng}。', a: 'Szóval így áll a dolog.', wrong: ['Ez nem igaz.', 'Ez mindig így volt.', 'Ezt nem tudom.'], why: 'Megértés kifejezése.' },
    { q: 'Mit jelent a {欠|qiàn}?', a: 'tartozik', wrong: ['kölcsönad', 'ajándékoz', 'megtakarít'], why: '{觉得欠父母的|juéde qiàn fùmǔ de} „úgy érzi, tartozik a szüleinek".' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 5 · 15. LECKE — 成语: 一举两得, 入乡随俗, 半途而废, 千方百计, 名副其实
   ════════════════════════════════════════════════════ */
{
  id: 'l85', no: 85, badge: '15', kicker: 'HSK 5 · 15. lecke', label: 'HSK 5 · 15. lecke',
  title: 'Négy írásjegy, egy egész történet — kínai szólások',
  lead: 'Megismered a négyírásjegyes kínai szólásokat (成语): két legyet egy csapásra (一举两得), ahány ház, annyi szokás (入乡随俗), félúton feladni (半途而废), minden követ megmozgatni (千方百计), és nem hiába viselni a nevét (名副其实).',
  cando: [
    'Felismered és megérted a gyakori négyírásjegyes szólásokat.',
    'Szólást használsz állítmányként: 真是一举两得！',
    'Szólást használsz határozóként és jelzőként: 千方百计地…, 名副其实的….',
    'Elmeséled egy szólás eredetét saját szavaiddal.'
  ],
  intro: [
    'Anna kerékpáros munkába járást szervezett a csapatnak: mozognak is, és a környezetet is kímélik. Chen igazgató egy négyírásjegyes szólással dicséri meg — Anna pedig rájön, hogy a kínai szólások külön világot alkotnak.',
    'A {成语|chéngyǔ} „kínai szólás" többnyire négy írásjegyből áll, és sokszor egy régi történetre utal. Rövid, tömör, választékos — a művelt kínai beszéd és írás elengedhetetlen része.'
  ],
  dialogue: {
    title: 'Két legyet egy csapásra',
    scene: 'Hétfő délben, közös ebéd a cég étkezőjében. Chen igazgató, Anna és Zhou Jie.',
    lines: [
      { who: 'Chen', zh: '{安娜|Ān·nà}{带|dài}{大家|dà·jiā}{骑|qí}{自行车|zì·xíng·chē}{上|shàng}{班|bān}，{既|jì}{锻炼|duàn·liàn}{了|le}{身体|shēn·tǐ}，{又|yòu}{保护|bǎo·hù}{了|le}{环境|huán·jìng}，{真|zhēn}{是|shì}{一举两得|yì jǔ liǎng dé}！', hu: 'Anna rávett mindenkit, hogy biciklivel jöjjön dolgozni: mozgunk is, és a környezetet is védjük — két legyet egy csapásra!' },
      { who: 'Anna', zh: '“{一举两得|yì jǔ liǎng dé}”？{是|shì}{什么|shén·me}{意思|yì·si}？', hu: '„Egy mozdulat, két nyereség"? Mit jelent ez?' },
      { who: 'Zhou Jie', zh: '{就|jiù}{是|shì}{做|zuò}{一|yí}{件|jiàn}{事|shì}，{得|dé}{到|dào}{两|liǎng}{个|ge}{好处|hǎo·chù}。{这|zhè}{是|shì}{成语|chéng yǔ}，{只|zhǐ}{有|yǒu}{四|sì}{个|ge}{字|zì}，{意思|yì·si}{却|què}{很|hěn}{丰富|fēng fù}。', hu: 'Azt, hogy egy dologgal két hasznot szerzel. Ez egy szólás: csak négy írásjegy, de gazdag jelentésű.' },
      { who: 'Anna', zh: '{我|wǒ}{刚|gāng}{来|lái}{中国|Zhōng·guó}{的|de}{时候|shí·hou}，{就|jiù}{学|xué}{过|guo}{一|yí}{个|ge}：“{入乡随俗|rù xiāng suí sú}”。', hu: 'Amikor Kínába jöttem, már tanultam egyet: „Ahány ház, annyi szokás."' },
      { who: 'Chen', zh: '{对|duì}，{你|nǐ}{学|xué}{中文|Zhōng·wén}、{吃|chī}{中国|Zhōng·guó}{菜|cài}、{过|guò}{中国|Zhōng·guó}{节|jié}，{这|zhè}{就|jiù}{是|shì}{入乡随俗|rù xiāng suí sú}。', hu: 'Úgy van: kínaiul tanulsz, kínai ételt eszel, a kínai ünnepeket ünnepled — ez az.' },
      { who: 'Anna', zh: '{不过|bú·guò}{成语|chéng yǔ}{太|tài}{难|nán}{了|le}，{有|yǒu}{时候|shí·hou}{我|wǒ}{真|zhēn}{想|xiǎng}{放弃|fàng qì}。', hu: 'De a szólások nagyon nehezek, néha legszívesebben feladnám.' },
      { who: 'Zhou Jie', zh: '{千万|qiān·wàn}{别|bié}{半途而废|bàn tú ér fèi}！{你|nǐ}{千方百计|qiān fāng bǎi jì}{地|de}{学|xué}{了|le}{这么|zhè·me}{久|jiǔ}，{现在|xiàn·zài}{已经|yǐ·jīng}{是|shì}{名副其实|míng fù qí shí}{的|de}“{中国通|Zhōng guó tōng}”{了|le}！', hu: 'Csak félúton ne add fel! Annyi mindent megtettél a tanulásért, mostanra igazi „Kína-szakértő" vagy!' }
    ],
    notes: [
      'A {成语|chéngyǔ} „kínai szólás, idióma"; legtöbbjük négy írásjegyből áll.',
      'A {中国通|Zhōngguótōng} „Kína-szakértő": olyan külföldi, aki jól ismeri Kínát és a kínai nyelvet.',
      'A {既|jì}…{又|yòu}… „is…, is…" a HSK 4 első leckéjéből ismerős.'
    ]
  },
  points: [
    {
      title: '{一举两得|yì jǔ liǎng dé}', sub: 'két legyet egy csapásra',
      pattern: '(cselekvés)，{真|zhēn}{是|shì}{一举两得|yì jǔ liǎng dé}',
      body: 'Szó szerint „egy mozdulat, két nyereség": egyetlen cselekvéssel <b>két előnyhöz</b> jutunk. Leggyakrabban állítmányként, a mondat végén áll: {骑车上班，既锻炼身体，又保护环境，一举两得|qí chē shàngbān, jì duànliàn shēntǐ, yòu bǎohù huánjìng, yì jǔ liǎng dé}. Rokon szólás: {一箭双雕|yí jiàn shuāng diāo} „egy nyíllal két sast".',
      examples: [
        { zh: '{骑|qí}{车|chē}{上|shàng}{班|bān}，{既|jì}{锻炼|duàn·liàn}{身体|shēn·tǐ}，{又|yòu}{省|shěng}{钱|qián}，{一举两得|yì jǔ liǎng dé}。', hu: 'Biciklivel járni dolgozni: mozgás is, spórolás is — két legyet egy csapásra.' },
        { zh: '{和|hé}{中国|Zhōng·guó}{朋友|péng·you}{做|zuò}{语言|yǔ yán}{交换|jiāo huàn}，{真|zhēn}{是|shì}{一举两得|yì jǔ liǎng dé}。', hu: 'Nyelvcsere egy kínai baráttal — két legyet egy csapásra.' }
      ]
    },
    {
      title: '{入乡随俗|rù xiāng suí sú}', sub: 'ahány ház, annyi szokás; alkalmazkodik',
      pattern: '{入乡随俗|rù xiāng suí sú} · A + {入乡随俗|rù xiāng suí sú}',
      body: 'Szó szerint „aki falujába lép, kövesse annak szokásait": új helyen <b>alkalmazkodjunk a helyi szokásokhoz</b>. Tanácsként vagy dicséretként hangzik el: {到了中国就要入乡随俗|dào le Zhōngguó jiù yào rù xiāng suí sú} „ha Kínában vagy, kövesd a helyi szokásokat". A magyar „Rómában élj úgy, mint a rómaiak" mondás felel meg neki.',
      examples: [
        { zh: '{到|dào}{了|le}{一|yí}{个|ge}{新|xīn}{地方|dì·fang}，{最好|zuì hǎo}{入乡随俗|rù xiāng suí sú}。', hu: 'Ha új helyre érkezel, a legjobb, ha alkalmazkodsz a helyi szokásokhoz.' },
        { zh: '{安娜|Ān·nà}{学|xué}{会|huì}{了|le}{用|yòng}{筷子|kuài·zi}，{真|zhēn}{是|shì}{入乡随俗|rù xiāng suí sú}。', hu: 'Anna megtanult pálcikával enni — igazán alkalmazkodott a helyi szokásokhoz.' }
      ]
    },
    {
      title: '{半途而废|bàn tú ér fèi}', sub: 'félúton abbahagyja, feladja',
      pattern: '{别|bié} / {不能|bù néng} + {半途而废|bàn tú ér fèi}',
      body: 'Szó szerint „az út felén abbahagyja": egy elkezdett dolgot <b>félbehagy</b>. Leggyakrabban tiltásban, figyelmeztetésben: {千万别半途而废|qiānwàn bié bàn tú ér fèi} „csak félúton ne add fel!", {学习不能半途而废|xuéxí bù néng bàn tú ér fèi} „a tanulást nem szabad félbehagyni". Ellentéte: {坚持到底|jiānchí dào dǐ} „végig kitart".',
      examples: [
        { zh: '{学|xué}{语言|yǔ yán}{最|zuì}{怕|pà}{半途而废|bàn tú ér fèi}。', hu: 'Nyelvtanulásnál a legrosszabb, ha félúton feladod.' },
        { zh: '{这|zhè}{个|ge}{项目|xiàng·mù}{已经|yǐ·jīng}{做|zuò}{了|le}{一|yí}{半|bàn}，{不能|bù néng}{半途而废|bàn tú ér fèi}。', hu: 'Ennek a projektnek már a felénél tartunk, nem hagyhatjuk félbe.' }
      ]
    },
    {
      title: '{千方百计|qiān fāng bǎi jì}', sub: 'minden követ megmozgat',
      pattern: 'A + {千方百计|qiān fāng bǎi jì} + ({地|de}) + ige',
      body: 'Szó szerint „ezer mód, száz terv": valaki <b>minden lehetséges módon</b> igyekszik elérni valamit. Határozóként áll az ige előtt, gyakran {地|de}-vel: {千方百计地学汉语|qiān fāng bǎi jì de xué Hànyǔ} „minden lehetséges módon tanul kínaiul", {千方百计地帮助我们|qiān fāng bǎi jì de bāngzhù wǒmen} „mindent megtesz, hogy segítsen nekünk".',
      examples: [
        { zh: '{她|tā}{千方百计|qiān fāng bǎi jì}{地|de}{找|zhǎo}{机会|jī·huì}{练习|liàn·xí}{汉语|Hàn·yǔ}。', hu: 'Minden követ megmozgat, hogy alkalmat találjon a kínai gyakorlására.' },
        { zh: '{陈|Chén}{经理|jīng·lǐ}{千方百计|qiān fāng bǎi jì}{地|de}{帮|bāng}{我们|wǒ·men}{解决|jiě jué}{问题|wèn·tí}。', hu: 'Chen igazgató minden lehetséges módon segít megoldani a gondjainkat.' }
      ]
    },
    {
      title: '{名副其实|míng fù qí shí}', sub: 'nem hiába viseli a nevét; valódi',
      pattern: '{名副其实|míng fù qí shí}{的|de} + főnév · A + {名副其实|míng fù qí shí}',
      body: 'Szó szerint „a név megfelel a valóságnak": valaki vagy valami <b>valóban olyan</b>, amilyennek nevezik. Jelzőként {的|de}-vel: {名副其实的中国通|míng fù qí shí de Zhōngguótōng} „igazi Kína-szakértő"; állítmányként: {这家饭馆的“老字号”名副其实|zhè jiā fànguǎn de „lǎozìhao" míng fù qí shí} „ez az étterem nem hiába viseli a „régi márka" nevet". Ellentéte: {名不副实|míng bú fù shí}.',
      examples: [
        { zh: '{安娜|Ān·nà}{已经|yǐ·jīng}{是|shì}{名副其实|míng fù qí shí}{的|de}“{中国通|Zhōng guó tōng}”{了|le}。', hu: 'Anna már igazi „Kína-szakértő".' },
        { zh: '{大家|dà·jiā}{都|dōu}{说|shuō}{这儿|zhèr}{的|de}{风景|fēng jǐng}{最|zuì}{美|měi}，{果然|guǒ rán}{名副其实|míng fù qí shí}。', hu: 'Mindenki azt mondja, itt a legszebb a táj — és valóban, nem hiába.' }
      ]
    }
  ],
  phrases: [
    { zh: '{真|zhēn}{是|shì}{一举两得|yì jǔ liǎng dé}！', hu: 'Két legyet egy csapásra!' },
    { zh: '{入乡随俗|rù xiāng suí sú}{嘛|ma}。', hu: 'Ahány ház, annyi szokás.' },
    { zh: '{别|bié}{半途而废|bàn tú ér fèi}！', hu: 'Ne add fel félúton!' },
    { zh: '{你|nǐ}{真|zhēn}{是|shì}{个|ge}{中国通|Zhōng guó tōng}！', hu: 'Igazi Kína-szakértő vagy!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{成语|chéng yǔ}', pinyin: 'chéngyǔ', hu: 'kínai szólás, idióma' },
        { zh: '{一举两得|yì jǔ liǎng dé}', pinyin: 'yì jǔ liǎng dé', hu: 'két legyet egy csapásra' },
        { zh: '{入乡随俗|rù xiāng suí sú}', pinyin: 'rù xiāng suí sú', hu: 'ahány ház, annyi szokás' },
        { zh: '{半途而废|bàn tú ér fèi}', pinyin: 'bàn tú ér fèi', hu: 'félúton feladja' },
        { zh: '{千方百计|qiān fāng bǎi jì}', pinyin: 'qiān fāng bǎi jì', hu: 'minden követ megmozgat' },
        { zh: '{名副其实|míng fù qí shí}', pinyin: 'míng fù qí shí', hu: 'nem hiába viseli a nevét' },
        { zh: '{中国通|Zhōng guó tōng}', pinyin: 'Zhōngguótōng', hu: 'Kína-szakértő' },
        { zh: '{典故|diǎn gù}', pinyin: 'diǎngù', hu: 'régi történet, utalás' },
        { zh: '{含义|hán yì}', pinyin: 'hányì', hu: 'jelentés, tartalom' },
        { zh: '{比喻|bǐ yù}', pinyin: 'bǐyù', hu: 'hasonlat; képletesen jelent' },
        { zh: '{省钱|shěng qián}', pinyin: 'shěng qián', hu: 'pénzt spórol' },
        { zh: '{风俗|fēng sú}', pinyin: 'fēngsú', hu: 'szokás, hagyomány' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{守株待兔|shǒu zhū dài tù}', pinyin: 'shǒu zhū dài tù', hu: 'a sült galambra vár' },
        { zh: '{画蛇添足|huà shé tiān zú}', pinyin: 'huà shé tiān zú', hu: 'túlbonyolít, elront a fölösleggel' },
        { zh: '{对牛弹琴|duì niú tán qín}', pinyin: 'duì niú tán qín', hu: 'falra hányt borsó' },
        { zh: '{马马虎虎|mǎ mǎ hū hū}', pinyin: 'mǎmǎhūhū', hu: 'hanyag; elmegy' }
      ] }
  ],
  culture: [
    { title: 'Szólások régi történetekből', text: 'Sok {成语|chéngyǔ} egy régi történet ({典故|diǎngù}) rövidítése: aki ismeri a történetet, négy írásjegyből is érti az egészet. A {画蛇添足|huà shé tiān zú} „kígyót rajzol és lábat tesz hozzá" például arról szól, aki egy versenyen a kígyórajzát lábakkal „tökéletesítette" — és ezzel elvesztette a győzelmet.' },
    { title: 'Szólás-lánc', text: 'Népszerű kínai nyelvi játék a {成语接龙|chéngyǔ jiēlóng} „szólás-lánc": a következő játékosnak olyan szólást kell mondania, amely az előző utolsó írásjegyével (vagy annak hangjával) kezdődik. Iskolákban, tévéműsorokban és családi összejöveteleken is játsszák.' }
  ],
  reading: {
    title: '{守株待兔|shǒu zhū dài tù}', titleHu: 'A fatönk mellett váró paraszt',
    text: [
      { zh: '{古|gǔ}{时候|shí·hou}，{有|yǒu}{一|yí}{个|ge}{农民|nóng mín}{每天|měi tiān}{在|zài}{田|tián}{里|li}{干|gàn}{活儿|huór}。', hu: 'Hajdanán élt egy paraszt, aki minden nap a földjén dolgozott.' },
      { zh: '{有|yǒu}{一|yì}{天|tiān}，{一|yì}{只|zhī}{兔子|tù·zi}{跑|pǎo}{得|de}{太|tài}{快|kuài}，{撞|zhuàng}{在|zài}{了|le}{田|tián}{边|biān}{的|de}{树|shù}{上|shang}，{农民|nóng mín}{一点儿|yì diǎnr}{力气|lì·qi}{也|yě}{没|méi}{花|huā}{就|jiù}{得到|dé dào}{了|le}{它|tā}。', hu: 'Egy nap egy nyúl olyan gyorsan futott, hogy nekiszaladt a föld szélén álló fának, és a paraszt minden erőfeszítés nélkül megszerezte.' },
      { zh: '{从此|cóng cǐ}，{他|tā}{不|bú}{再|zài}{干|gàn}{活儿|huór}，{每天|měi tiān}{坐|zuò}{在|zài}{树|shù}{旁边|páng·biān}，{等|děng}{着|zhe}{兔子|tù·zi}{再|zài}{撞|zhuàng}{过|guò}{来|lai}。', hu: 'Attól kezdve nem dolgozott többet, hanem minden nap a fa mellett ült, és várta, hogy újabb nyúl szaladjon bele.', par: true },
      { zh: '{可是|kě·shì}{他|tā}{等|děng}{了|le}{很|hěn}{久|jiǔ}，{一|yì}{只|zhī}{兔子|tù·zi}{也|yě}{没|méi}{等|děng}{到|dào}，{田|tián}{里|li}{的|de}{庄稼|zhuāng·jia}{也|yě}{都|dōu}{荒|huāng}{了|le}。', hu: 'Ám sokáig várt, és egyetlen nyulat sem kapott, a földje pedig közben elgazosodott.' },
      { zh: '{后来|hòu·lái}，{人们|rén·men}{用|yòng}“{守株待兔|shǒu zhū dài tù}”{比喻|bǐ yù}{不|bù}{努力|nǔ lì}、{只|zhǐ}{想|xiǎng}{靠|kào}{运气|yùn·qi}{的|de}{人|rén}。', hu: 'Később a „fatönk mellett vár a nyúlra" szólással azokat illették, akik nem dolgoznak, csak a szerencsére várnak.', par: true }
    ],
    words: [ { zh: '{运气|yùn·qi}', hu: 'szerencse' } ],
    questions: [
      { q: 'Mi történt egy nap a nyúllal?', a: 'nekiszaladt egy fának', wrong: ['a paraszt elkapta', 'beugrott a folyóba', 'elszaladt az erdőbe'], why: '{撞在了田边的树上|zhuàng zài le tián biān de shù shang}.' },
      { q: 'Mit csinált azután a paraszt?', a: 'a fa mellett várta a nyulakat', wrong: ['még többet dolgozott', 'eladta a földjét', 'vadászni tanult'], why: '{每天坐在树旁边，等着兔子再撞过来|měitiān zuò zài shù pángbiān, děngzhe tùzi zài zhuàng guòlai}.' },
      { q: 'Mi lett a földjével?', a: 'elgazosodott', wrong: ['dús termést hozott', 'eladta', 'erdő lett belőle'], why: '{庄稼也都荒了|zhuāngjia yě dōu huāng le}.' },
      { q: 'Kire mondják ma ezt a szólást?', a: 'aki csak a szerencsére vár', wrong: ['aki nagyon szorgalmas', 'aki szereti az állatokat', 'aki gyorsan fut'], why: '{只想靠运气的人|zhǐ xiǎng kào yùnqi de rén}.' }
    ]
  },
  quiz: [
    { q: 'Mit jelent az {一举两得|yì jǔ liǎng dé}?', a: 'két legyet egy csapásra', wrong: ['két ember, egy vélemény', 'kétszer meggondolja', 'egy lépés előre, kettő hátra'], why: '„Egy mozdulat, két nyereség".', point: 1 },
    { q: '„Biciklivel járni: mozgás is, spórolás is — két legyet egy csapásra."', a: '{骑|qí}{车|chē}{既|jì}{锻炼|duàn·liàn}{身体|shēn·tǐ}，{又|yòu}{省|shěng}{钱|qián}，{一举两得|yì jǔ liǎng dé}。', wrong: ['{骑|qí}{车|chē}{既|jì}{锻炼|duàn·liàn}{身体|shēn·tǐ}，{又|yòu}{省|shěng}{钱|qián}，{半途而废|bàn tú ér fèi}。', '{骑|qí}{车|chē}{既|jì}{锻炼|duàn·liàn}{身体|shēn·tǐ}，{又|yòu}{省|shěng}{钱|qián}，{入乡随俗|rù xiāng suí sú}。', '{骑|qí}{车|chē}{既|jì}{锻炼|duàn·liàn}{身体|shēn·tǐ}，{又|yòu}{省|shěng}{钱|qián}，{名副其实|míng fù qí shí}{地|de}。'], why: 'Két haszon egy cselekvésből.', point: 1 },
    { q: 'Mit tanácsol az {入乡随俗|rù xiāng suí sú}?', a: 'alkalmazkodj a helyi szokásokhoz', wrong: ['maradj otthon', 'tartsd meg a saját szokásaidat', 'utazz sokat'], why: '„Aki falujába lép, kövesse szokásait".', point: 2 },
    { q: 'Melyik magyar mondás felel meg az {入乡随俗|rù xiāng suí sú}-nak?', a: 'Rómában élj úgy, mint a rómaiak.', wrong: ['Lassan járj, tovább érsz.', 'Ki korán kel, aranyat lel.', 'Aki mer, az nyer.'], why: 'Mindkettő az alkalmazkodásról szól.', point: 2 },
    { q: '„Csak félúton ne add fel!"', a: '{千万|qiān·wàn}{别|bié}{半途而废|bàn tú ér fèi}！', wrong: ['{千万|qiān·wàn}{别|bié}{一举两得|yì jǔ liǎng dé}！', '{千万|qiān·wàn}{别|bié}{名副其实|míng fù qí shí}！', '{千万|qiān·wàn}{别|bié}{入乡随俗|rù xiāng suí sú}{了|le}！'], why: '{半途而废|bàn tú ér fèi} „félúton feladja".', point: 3 },
    { q: 'Mi a {半途而废|bàn tú ér fèi} ellentéte?', a: '{坚持到底|jiānchí dào dǐ}', wrong: ['{一举两得|yì jǔ liǎng dé}', '{入乡随俗|rù xiāng suí sú}', '{马马虎虎|mǎmǎhūhū}'], why: '„Végig kitart".', point: 3 },
    { q: '„Minden követ megmozgat, hogy gyakorolhassa a kínait."', a: '{她|tā}{千方百计|qiān fāng bǎi jì}{地|de}{找|zhǎo}{机会|jī·huì}{练习|liàn·xí}{汉语|Hàn·yǔ}。', wrong: ['{她|tā}{找|zhǎo}{机会|jī·huì}{千方百计|qiān fāng bǎi jì}{的|de}{练习|liàn·xí}{汉语|Hàn·yǔ}。', '{千方百计|qiān fāng bǎi jì}{她|tā}{的|de}{机会|jī·huì}{找|zhǎo}{汉语|Hàn·yǔ}{练习|liàn·xí}。', '{她|tā}{练习|liàn·xí}{汉语|Hàn·yǔ}{找|zhǎo}{机会|jī·huì}{千方百计|qiān fāng bǎi jì}{了|le}。'], why: '{千方百计地|qiān fāng bǎi jì de} + ige.', point: 4 },
    { q: 'Mit jelent szó szerint a {千方百计|qiān fāng bǎi jì}?', a: 'ezer mód, száz terv', wrong: ['ezer év, száz nap', 'ezer ember, száz vélemény', 'ezer út, száz híd'], why: '{方|fāng} „mód", {计|jì} „terv".', point: 4 },
    { q: '„Anna már igazi Kína-szakértő."', a: '{安娜|Ān·nà}{已经|yǐ·jīng}{是|shì}{名副其实|míng fù qí shí}{的|de}{中国通|Zhōng guó tōng}{了|le}。', wrong: ['{安娜|Ān·nà}{已经|yǐ·jīng}{是|shì}{半途而废|bàn tú ér fèi}{的|de}{中国通|Zhōng guó tōng}{了|le}。', '{安娜|Ān·nà}{名副其实|míng fù qí shí}{已经|yǐ·jīng}{中国通|Zhōng guó tōng}{的|de}{是|shì}。', '{名副其实|míng fù qí shí}{的|de}{安娜|Ān·nà}{是|shì}{中国通|Zhōng guó tōng}{已经|yǐ·jīng}。'], why: '{名副其实的|míng fù qí shí de} + főnév.', point: 5 },
    { q: 'Mi a {名副其实|míng fù qí shí} ellentéte?', a: '{名不副实|míng bú fù shí}', wrong: ['{名不虚传|míng bù xū chuán}', '{一举两得|yì jǔ liǎng dé}', '{千方百计|qiān fāng bǎi jì}'], why: '„A név nem felel meg a valóságnak".', point: 5 },
    { q: 'Hány írásjegyből áll a legtöbb {成语|chéngyǔ}?', a: 'négyből', wrong: ['kettőből', 'hatból', 'tízből'], why: '{只有四个字|zhǐ yǒu sì ge zì}.' },
    { q: 'Mit jelent a {中国通|Zhōngguótōng}?', a: 'Kína-szakértő', wrong: ['kínai útlevél', 'kínai tolmács', 'kínai telefonszolgáltató'], why: 'Kínát jól ismerő külföldi.' },
    { q: 'Mit jelent a {守株待兔|shǒu zhū dài tù}?', a: 'a sült galambra vár', wrong: ['nyulat vadászik', 'fát ültet', 'korán kel'], why: 'A fatönk mellett váró paraszt története.' },
    { q: 'Mit jelent az {对牛弹琴|duì niú tán qín}?', a: 'falra hányt borsó', wrong: ['jól zenél', 'tehenet fej', 'koncertre megy'], why: 'Szó szerint „tehénnek lantozik".' },
    { q: 'Mit jelent a {典故|diǎngù}?', a: 'régi történet', wrong: ['vastag szótár', 'népi ünnep', 'régi törvény'], why: 'Sok szólás egy régi történetből ered.' },
    { q: 'Mit jelent a {风俗|fēngsú}?', a: 'szokás, hagyomány', wrong: ['időjárás', 'táj', 'nyelvjárás'], why: '{入乡随俗|rù xiāng suí sú}: a {俗|sú} is „szokás".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 5 · 16. LECKE — 根本, 明明, 亲自, 顺便, 赶紧 · 赶快
   ════════════════════════════════════════════════════ */
{
  id: 'l86', no: 86, badge: '16', kicker: 'HSK 5 · 16. lecke', label: 'HSK 5 · 16. lecke',
  title: 'Önkéntes hétvége — hiszen megnyomtam!',
  lead: 'Önkéntesként segítesz: elmondod, hogy valami egyáltalán nem megy (根本), hogy pedig nyilvánvalóan megtörtént (明明), hogy valaki személyesen jött el (亲自), hogy útba ejtesz valamit (顺便), és hogy sietned kell (赶紧 · 赶快).',
  cando: [
    'Teljes tagadást fejezel ki: 根本不 / 没….',
    'Ellentmondást jelzel a tény és az eredmény között: 明明…，怎么…？',
    'Elmondod, hogy valaki személyesen csinál valamit: 亲自….',
    'Útba ejtesz egy feladatot (顺便), és jelzed, hogy sietsz (赶紧 · 赶快).'
  ],
  intro: [
    'Anna hétvégente önkéntesként a lakókörzeti központban segít idős embereknek okostelefont használni. Ma Zhang nagyapának mutatja meg, hogyan hívhatja videón az unokáját.',
    'Ebben a leckében a hétköznapi beszéd gyakori, kifejező határozószóit tanulod: egyáltalán nem, pedig, személyesen, ha már úgyis, gyorsan.'
  ],
  dialogue: {
    title: 'Okostelefon-óra',
    scene: 'Szombat délután a lakókörzeti központban. Zhang nagyapa, Anna és Liu néni, a szervező.',
    lines: [
      { who: 'Zhang nagyapa', zh: '{姑娘|gū·niang}，{这|zhè}{个|ge}{手机|shǒu·jī}{我|wǒ}{根本|gēn běn}{不|bú}{会|huì}{用|yòng}。{孩子|hái·zi}{们|men}{教|jiāo}{了|le}{好|hǎo}{几|jǐ}{次|cì}，{我|wǒ}{还是|hái·shi}{记|jì}{不|bu}{住|zhù}。', hu: 'Kislányom, én ezt a telefont egyáltalán nem tudom használni. A gyerekek többször megmutatták, de nem tudom megjegyezni.' },
      { who: 'Anna', zh: '{没|méi}{关系|guān·xi}，{爷爷|yé·ye}，{我|wǒ}{一|yí}{步|bù}{一|yí}{步|bù}{教|jiāo}{您|nín}。{您|nín}{看|kàn}，{先|xiān}{按|àn}{这里|zhè·lǐ}……', hu: 'Semmi baj, nagyapa, lépésről lépésre megmutatom. Nézze, először ide kell nyomni…' },
      { who: 'Zhang nagyapa', zh: '{哎|ài}，{我|wǒ}{明明|míng míng}{按|àn}{了|le}，{怎么|zěn·me}{没|méi}{反应|fǎn yìng}？', hu: 'Ejnye, hiszen megnyomtam, miért nem történik semmi?' },
      { who: 'Anna', zh: '{您|nín}{按|àn}{得|de}{太|tài}{轻|qīng}{了|le}，{再|zài}{按|àn}{一下|yí xià}……{好|hǎo}{了|le}！{您|nín}{可以|kě·yǐ}{跟|gēn}{孙子|sūn·zi}{视频|shì pín}{了|le}。', hu: 'Túl finoman nyomta meg, nyomja meg még egyszer… Kész! Már videóhívhatja is az unokáját.' },
      { who: 'Zhang nagyapa', zh: '{太|tài}{好|hǎo}{了|le}！{你|nǐ}{一|yí}{个|ge}{外国|wài guó}{姑娘|gū·niang}，{还|hái}{亲自|qīn zì}{来|lái}{教|jiāo}{我们|wǒ·men}，{真|zhēn}{不|bù}{容易|róng·yì}。', hu: 'Nagyszerű! Egy külföldi lány, és személyesen eljön tanítani minket — nem semmi.' },
      { who: 'Liu néni', zh: '{安娜|Ān·nà}{每|měi}{个|ge}{周末|zhōu·mò}{都|dōu}{来|lái}。{安娜|Ān·nà}，{你|nǐ}{回|huí}{去|qu}{的|de}{时候|shí·hou}{顺便|shùn biàn}{把|bǎ}{这些|zhè·xiē}{宣传单|xuān chuán dān}{带|dài}{给|gěi}{楼|lóu}{下|xià}{的|de}{王|Wáng}{奶奶|nǎi·nai}，{好|hǎo}{吗|ma}？', hu: 'Anna minden hétvégén eljön. Anna, ha már úgyis arra mész, levinnéd ezeket a szórólapokat Wang néninek a földszintre?' },
      { who: 'Anna', zh: '{没|méi}{问题|wèn·tí}。{哎呀|āi·yā}，{快|kuài}{五|wǔ}{点|diǎn}{了|le}，{我|wǒ}{得|děi}{赶紧|gǎn jǐn}{走|zǒu}{了|le}，{晚上|wǎn·shang}{还|hái}{有|yǒu}{个|ge}{约|yuē}。', hu: 'Rendben. Jaj, mindjárt öt óra, sietnem kell, este még találkozóm van.' }
    ],
    notes: [
      'A {社区|shèqū} „lakókörzet, lakóközösség"; a {社区中心|shèqū zhōngxīn} a helyi közösségi ház.',
      'Az {一步一步|yí bù yí bù} „lépésről lépésre": a mérőszós szerkezet kettőzése.',
      'A {宣传单|xuānchuándān} „szórólap", az {约|yuē} itt „megbeszélt találkozó".'
    ]
  },
  points: [
    {
      title: '{根本|gēnběn}', sub: 'egyáltalán (nem); alapvetően',
      pattern: 'A + {根本|gēn běn} + {不|bù} / {没|méi} + ige · {根本|gēn běn}{的|de} + főnév',
      body: 'Határozóként, tagadással a {根本|gēnběn} <b>teljes tagadás</b>: „egyáltalán nem, szó sincs róla": {这个手机我根本不会用|zhège shǒujī wǒ gēnběn bú huì yòng} „ezt a telefont egyáltalán nem tudom használni", {我根本没听说过|wǒ gēnběn méi tīngshuō guo} „sosem hallottam róla". Főnévként, jelzőként „alap, gyökér": {根本的问题|gēnběn de wèntí} „az alapvető probléma".',
      examples: [
        { zh: '{这|zhè}{个|ge}{手机|shǒu·jī}{我|wǒ}{根本|gēn běn}{不|bú}{会|huì}{用|yòng}。', hu: 'Ezt a telefont egyáltalán nem tudom használni.' },
        { zh: '{他|tā}{说|shuō}{的|de}{那|nà}{个|ge}{地方|dì·fang}，{我|wǒ}{根本|gēn běn}{没|méi}{去|qù}{过|guo}。', hu: 'Azon a helyen, amiről beszél, egyáltalán nem jártam.' }
      ]
    },
    {
      title: '{明明|míngmíng}', sub: 'pedig nyilvánvalóan, hiszen',
      pattern: 'A + {明明|míng míng} + tény，({怎么|zěn·me} / {却|què}) + ellentétes dolog',
      body: 'A {明明|míngmíng} egy <b>nyilvánvaló tényt</b> hangsúlyoz, amellyel szemben az eredmény vagy a viselkedés ellentmondásos: {我明明按了，怎么没反应|wǒ míngmíng àn le, zěnme méi fǎnyìng} „hiszen megnyomtam, miért nem történik semmi?", {他明明知道，却说不知道|tā míngmíng zhīdào, què shuō bù zhīdào} „pedig tudja, mégis azt mondja, nem tudja". Gyakran értetlenséget vagy szemrehányást fejez ki.',
      examples: [
        { zh: '{我|wǒ}{明明|míng míng}{按|àn}{了|le}，{怎么|zěn·me}{没|méi}{反应|fǎn yìng}？', hu: 'Hiszen megnyomtam, miért nem történik semmi?' },
        { zh: '{他|tā}{明明|míng míng}{知道|zhī·dào}{答案|dá àn}，{却|què}{说|shuō}{不|bù}{知道|zhī·dào}。', hu: 'Pedig tudja a választ, mégis azt mondja, nem tudja.' }
      ]
    },
    {
      title: '{亲自|qīnzì}', sub: 'személyesen, saját maga',
      pattern: 'A + {亲自|qīn zì} + ige',
      body: 'Az {亲自|qīnzì} azt hangsúlyozza, hogy valaki <b>maga, személyesen</b> csinál valamit, nem bízza másra — gyakran elismerést fejez ki: {你还亲自来教我们|nǐ hái qīnzì lái jiāo wǒmen} „még személyesen is eljössz tanítani minket", {经理亲自去机场接客户|jīnglǐ qīnzì qù jīchǎng jiē kèhù} „az igazgató személyesen ment ki az ügyfélért a reptérre".',
      examples: [
        { zh: '{你|nǐ}{还|hái}{亲自|qīn zì}{来|lái}{教|jiāo}{我们|wǒ·men}，{真|zhēn}{不|bù}{容易|róng·yì}。', hu: 'Még személyesen is eljössz tanítani minket — nem semmi.' },
        { zh: '{陈|Chén}{经理|jīng·lǐ}{亲自|qīn zì}{去|qù}{机场|jī chǎng}{接|jiē}{了|le}{客户|kè·hù}。', hu: 'Chen igazgató személyesen ment ki az ügyfélért a reptérre.' }
      ]
    },
    {
      title: '{顺便|shùnbiàn}', sub: 'ha már úgyis, útba ejtve',
      pattern: '(fő cselekvés közben)，{顺便|shùn biàn} + mellékes teendő',
      body: 'A {顺便|shùnbiàn} egy <b>mellékes teendőt</b> vezet be, amelyet valaki egy másik dolog közben, külön fáradság nélkül elintéz: {你回去的时候顺便把这些带给王奶奶|nǐ huíqu de shíhou shùnbiàn bǎ zhèxiē dài gěi Wáng nǎinai} „ha már úgyis arra mész, vidd le ezeket Wang néninek", {你去超市的时候，顺便帮我买瓶水|nǐ qù chāoshì de shíhou, shùnbiàn bāng wǒ mǎi píng shuǐ} „ha már a boltba mész, hozz nekem egy üveg vizet is".',
      examples: [
        { zh: '{你|nǐ}{回|huí}{去|qu}{的|de}{时候|shí·hou}，{顺便|shùn biàn}{把|bǎ}{这些|zhè·xiē}{带|dài}{给|gěi}{王|Wáng}{奶奶|nǎi·nai}。', hu: 'Ha már úgyis arra mész, vidd le ezeket Wang néninek.' },
        { zh: '{你|nǐ}{去|qù}{超市|chāo shì}{的|de}{时候|shí·hou}，{顺便|shùn biàn}{帮|bāng}{我|wǒ}{买|mǎi}{瓶|píng}{水|shuǐ}。', hu: 'Ha már a boltba mész, hozz nekem is egy üveg vizet.' }
      ]
    },
    {
      title: '{赶紧|gǎnjǐn} · {赶快|gǎnkuài}', sub: 'gyorsan, sietve, azonnal',
      pattern: 'A + {赶紧|gǎn jǐn} / {赶快|gǎn kuài} + ige',
      body: 'Mindkettő azt jelzi, hogy valamit <b>gyorsan, haladéktalanul</b> meg kell tenni: {我得赶紧走了|wǒ děi gǎnjǐn zǒu le} „sietnem kell", {赶快告诉他|gǎnkuài gàosu tā} „gyorsan szólj neki!". A {赶快|gǎnkuài} különösen felszólításban gyakori; a {赶紧|gǎnjǐn} inkább elbeszélésben, a helyzetre adott gyors reakciónál: {看到下雨了，她赶紧收衣服|kàn dào xià yǔ le, tā gǎnjǐn shōu yīfu} „látta, hogy esik, gyorsan beszedte a ruhákat".',
      examples: [
        { zh: '{快|kuài}{五|wǔ}{点|diǎn}{了|le}，{我|wǒ}{得|děi}{赶紧|gǎn jǐn}{走|zǒu}{了|le}。', hu: 'Mindjárt öt óra, sietnem kell.' },
        { zh: '{要|yào}{下|xià}{雨|yǔ}{了|le}，{赶快|gǎn kuài}{回|huí}{家|jiā}{吧|ba}！', hu: 'Mindjárt esik, siessünk haza!' }
      ]
    }
  ],
  phrases: [
    { zh: '{我|wǒ}{一|yí}{步|bù}{一|yí}{步|bù}{教|jiāo}{您|nín}。', hu: 'Lépésről lépésre megmutatom.' },
    { zh: '{送|sòng}{人|rén}{玫瑰|méi guī}，{手|shǒu}{有|yǒu}{余|yú}{香|xiāng}。', hu: 'Aki másnak jót tesz, magának is jót tesz.' },
    { zh: '{能|néng}{帮|bāng}{上|shàng}{忙|máng}{我|wǒ}{很|hěn}{高兴|gāo·xìng}。', hu: 'Örülök, hogy segíthettem.' },
    { zh: '{我|wǒ}{得|děi}{赶紧|gǎn jǐn}{走|zǒu}{了|le}。', hu: 'Sietnem kell.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{根本|gēn běn}', pinyin: 'gēnběn', hu: 'egyáltalán (nem); alapvető' },
        { zh: '{明明|míng míng}', pinyin: 'míngmíng', hu: 'pedig nyilvánvalóan' },
        { zh: '{亲自|qīn zì}', pinyin: 'qīnzì', hu: 'személyesen' },
        { zh: '{顺便|shùn biàn}', pinyin: 'shùnbiàn', hu: 'ha már úgyis, útba ejtve' },
        { zh: '{赶紧|gǎn jǐn}', pinyin: 'gǎnjǐn', hu: 'gyorsan, sietve' },
        { zh: '{赶快|gǎn kuài}', pinyin: 'gǎnkuài', hu: 'gyorsan, azonnal' },
        { zh: '{志愿者|zhì yuàn zhě}', pinyin: 'zhìyuànzhě', hu: 'önkéntes' },
        { zh: '{社区|shè qū}', pinyin: 'shèqū', hu: 'lakókörzet, közösség' },
        { zh: '{老人|lǎo rén}', pinyin: 'lǎorén', hu: 'idős ember' },
        { zh: '{反应|fǎn yìng}', pinyin: 'fǎnyìng', hu: 'reakció; reagál' },
        { zh: '{按|àn}', pinyin: 'àn', hu: 'megnyom' },
        { zh: '{宣传|xuān chuán}', pinyin: 'xuānchuán', hu: 'népszerűsít; tájékoztatás' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{宣传单|xuān chuán dān}', pinyin: 'xuānchuándān', hu: 'szórólap' },
        { zh: '{智能手机|zhì néng shǒu jī}', pinyin: 'zhìnéng shǒujī', hu: 'okostelefon' },
        { zh: '{爷爷|yé·ye}', pinyin: 'yéye', hu: 'nagyapa (apai)' },
        { zh: '{献爱心|xiàn ài xīn}', pinyin: 'xiàn àixīn', hu: 'jótékonykodik' }
      ] }
  ],
  culture: [
    { title: 'Önkéntesek napja', text: 'Március 5. Kínában a {学雷锋纪念日|Xué Léi Fēng jìniànrì}, amikor iskolák, cégek és lakóközösségek önkéntes akciókat szerveznek: utcát takarítanak, időseket látogatnak, ingyenes szolgáltatásokat kínálnak. Az önkéntes neve {志愿者|zhìyuànzhě}, egyenpólójukon gyakran piros szív látható.' },
    { title: 'Idősek a digitális világban', text: 'Kínában szinte mindent telefonnal intéznek: fizetést, orvosi időpontot, vonatjegyet. Az idősek közül sokan nehezen boldogulnak ezzel, ezért a lakóközösségekben önkéntesek tartanak okostelefon-órákat, a bankokban és kórházakban pedig külön segítő pultok működnek.' }
  ],
  reading: {
    title: '{周末|zhōu·mò}{的|de}{志愿者|zhì yuàn zhě}', titleHu: 'Hétvégi önkéntes',
    text: [
      { zh: '{安娜|Ān·nà}{的|de}{小区|xiǎo qū}{里|li}{住|zhù}{着|zhe}{很|hěn}{多|duō}{老人|lǎo rén}，{他们|tā·men}{有|yǒu}{的|de}{根本|gēn běn}{不|bú}{会|huì}{用|yòng}{智能|zhì néng}{手机|shǒu·jī}。', hu: 'Anna lakóparkjában sok idős ember él; közülük van, aki egyáltalán nem tudja használni az okostelefont.' },
      { zh: '{于是|yú·shì}{她|tā}{报|bào}{名|míng}{当|dāng}{了|le}{社区|shè qū}{志愿者|zhì yuàn zhě}，{每|měi}{个|ge}{周末|zhōu·mò}{亲自|qīn zì}{去|qù}{教|jiāo}{他们|tā·men}。', hu: 'Ezért jelentkezett közösségi önkéntesnek, és minden hétvégén személyesen tanítja őket.' },
      { zh: '{开始|kāi·shǐ}{的|de}{时候|shí·hou}{很|hěn}{不|bù}{容易|róng·yì}，{老人|lǎo rén}{们|men}{明明|míng míng}{学|xué}{过|guo}，{第二|dì èr}{天|tiān}{又|yòu}{忘|wàng}{了|le}。', hu: 'Eleinte nem volt könnyű: az idősek, pedig már tanulták, másnapra megint elfelejtették.', par: true },
      { zh: '{安娜|Ān·nà}{就|jiù}{把|bǎ}{每|měi}{一|yí}{步|bù}{都|dōu}{写|xiě}{在|zài}{纸|zhǐ}{上|shang}，{顺便|shùn biàn}{画|huà}{上|shang}{图|tú}，{让|ràng}{他们|tā·men}{带|dài}{回|huí}{家|jiā}。', hu: 'Anna ezért minden lépést leírt egy papírra, mellé rajzot is készített, hogy hazavihessék.' },
      { zh: '{现在|xiàn·zài}，{很|hěn}{多|duō}{老人|lǎo rén}{一|yì}{有|yǒu}{问题|wèn·tí}，{就|jiù}{赶紧|gǎn jǐn}{来|lái}{找|zhǎo}“{外国|wài guó}{老师|lǎo·shī}”。', hu: 'Most sok idős, ha gondja van, rögtön siet a „külföldi tanárhoz".', par: true }
    ],
    words: [ { zh: '{图|tú}', hu: 'ábra, kép' } ],
    questions: [
      { q: 'Miért lett Anna önkéntes?', a: 'sok idős nem tudja használni a telefont', wrong: ['kevés a munkája', 'a cég küldte', 'pénzt kap érte'], why: '{他们有的根本不会用智能手机|tāmen yǒude gēnběn bú huì yòng zhìnéng shǒujī}.' },
      { q: 'Mi volt nehéz eleinte?', a: 'az idősek másnapra elfelejtették', wrong: ['nem volt elég telefon', 'Anna nem értette őket', 'senki sem jött el'], why: '{明明学过，第二天又忘了|míngmíng xué guo, dì èr tiān yòu wàng le}.' },
      { q: 'Mit csinált Anna, hogy segítsen?', a: 'leírta és lerajzolta a lépéseket', wrong: ['videót forgatott', 'új telefonokat vett', 'megkérte az unokákat'], why: '{把每一步都写在纸上，顺便画上图|bǎ měi yí bù dōu xiě zài zhǐ shang, shùnbiàn huà shang tú}.' },
      { q: 'Kihez sietnek most az idősek, ha gondjuk van?', a: 'a „külföldi tanárhoz"', wrong: ['a gyerekeikhez', 'a bankba', 'a boltba'], why: '{赶紧来找“外国老师”|gǎnjǐn lái zhǎo „wàiguó lǎoshī"}.' }
    ]
  },
  quiz: [
    { q: '„Ezt a telefont egyáltalán nem tudom használni."', a: '{这|zhè}{个|ge}{手机|shǒu·jī}{我|wǒ}{根本|gēn běn}{不|bú}{会|huì}{用|yòng}。', wrong: ['{这|zhè}{个|ge}{手机|shǒu·jī}{我|wǒ}{不|bú}{会|huì}{根本|gēn běn}{用|yòng}。', '{根本|gēn běn}{这|zhè}{个|ge}{我|wǒ}{手机|shǒu·jī}{用|yòng}{不|bú}{会|huì}。', '{这|zhè}{个|ge}{手机|shǒu·jī}{根本|gēn běn}{我|wǒ}{会|huì}{不|bú}{用|yòng}。'], why: 'A + {根本|gēnběn} + {不|bù} + ige.', point: 1 },
    { q: 'Mit jelent: {根本的问题|gēnběn de wèntí}?', a: 'az alapvető probléma', wrong: ['egy apró probléma', 'egy megoldott probléma', 'egy új probléma'], why: 'Jelzőként „alapvető".', point: 1 },
    { q: '„Hiszen megnyomtam, miért nem történik semmi?"', a: '{我|wǒ}{明明|míng míng}{按|àn}{了|le}，{怎么|zěn·me}{没|méi}{反应|fǎn yìng}？', wrong: ['{我|wǒ}{按|àn}{了|le}{明明|míng míng}，{怎么|zěn·me}{没|méi}{反应|fǎn yìng}？', '{明明|míng míng}{我|wǒ}{没|méi}{按|àn}，{怎么|zěn·me}{反应|fǎn yìng}{了|le}？', '{我|wǒ}{怎么|zěn·me}{按|àn}{明明|míng míng}，{没|méi}{反应|fǎn yìng}{了|le}？'], why: '{明明|míngmíng} + tény, {怎么|zěnme} + ellentmondás.', point: 2 },
    { q: 'Mit fejez ki a {明明|míngmíng}?', a: 'ellentmondást', wrong: ['jövőbeli tervet', 'egy feltételt', 'udvarias kérést'], why: '„Pedig nyilvánvalóan…".', point: 2 },
    { q: '„Az igazgató személyesen ment ki az ügyfélért."', a: '{经理|jīng·lǐ}{亲自|qīn zì}{去|qù}{接|jiē}{客户|kè·hù}{了|le}。', wrong: ['{经理|jīng·lǐ}{去|qù}{亲自|qīn zì}{接|jiē}{了|le}{客户|kè·hù}{吗|ma}。', '{亲自|qīn zì}{经理|jīng·lǐ}{客户|kè·hù}{去|qù}{接|jiē}。', '{经理|jīng·lǐ}{接|jiē}{客户|kè·hù}{亲自|qīn zì}{去|qù}{了|le}。'], why: 'A + {亲自|qīnzì} + ige.', point: 3 },
    { q: 'Mit hangsúlyoz az {亲自|qīnzì}?', a: 'hogy valaki maga csinálja', wrong: ['hogy gyorsan csinálja', 'hogy véletlenül csinálja', 'hogy másra bízza'], why: '„Személyesen".', point: 3 },
    { q: '„Ha már a boltba mész, hozz nekem is egy üveg vizet."', a: '{你|nǐ}{去|qù}{超市|chāo shì}{的|de}{时候|shí·hou}，{顺便|shùn biàn}{帮|bāng}{我|wǒ}{买|mǎi}{瓶|píng}{水|shuǐ}。', wrong: ['{你|nǐ}{去|qù}{超市|chāo shì}{的|de}{时候|shí·hou}，{随便|suí biàn}{帮|bāng}{我|wǒ}{买|mǎi}{瓶|píng}{水|shuǐ}。', '{顺便|shùn biàn}{你|nǐ}{去|qù}{超市|chāo shì}，{我|wǒ}{帮|bāng}{买|mǎi}{瓶|píng}{水|shuǐ}{的|de}。', '{你|nǐ}{顺便|shùn biàn}{的|de}{时候|shí·hou}{去|qù}{超市|chāo shì}，{买|mǎi}{瓶|píng}{水|shuǐ}。'], why: '…, {顺便|shùnbiàn} + mellékes teendő.', point: 4 },
    { q: 'Miben más a {顺便|shùnbiàn}, mint a {随便|suíbiàn}?', a: '„útba ejtve" ↔ „ahogy tetszik"', wrong: ['ugyanazt jelentik', '„gyorsan" ↔ „lassan"', '„mindig" ↔ „soha"'], why: '{顺便|shùnbiàn} = ha már úgyis; {随便|suíbiàn} = tetszés szerint.', point: 4 },
    { q: '„Mindjárt öt óra, sietnem kell."', a: '{快|kuài}{五|wǔ}{点|diǎn}{了|le}，{我|wǒ}{得|děi}{赶紧|gǎn jǐn}{走|zǒu}{了|le}。', wrong: ['{快|kuài}{五|wǔ}{点|diǎn}{了|le}，{我|wǒ}{得|děi}{走|zǒu}{赶紧|gǎn jǐn}{了|le}。', '{赶紧|gǎn jǐn}{快|kuài}{五|wǔ}{点|diǎn}{了|le}，{我|wǒ}{走|zǒu}{得|děi}。', '{快|kuài}{五|wǔ}{点|diǎn}{了|le}，{我|wǒ}{得|děi}{亲自|qīn zì}{走|zǒu}{了|le}{吗|ma}。'], why: 'A + {赶紧|gǎnjǐn} + ige.', point: 5 },
    { q: 'Melyik illik? {要|yào}{下|xià}{雨|yǔ}{了|le}，___{回|huí}{家|jiā}{吧|ba}！', a: '{赶快|gǎn kuài}', wrong: ['{明明|míng míng}', '{根本|gēn běn}', '{顺便|shùn biàn}'], why: 'Felszólításban: {赶快|gǎnkuài}.', point: 5 },
    { q: 'Mit jelent a {志愿者|zhìyuànzhě}?', a: 'önkéntes', wrong: ['nyugdíjas', 'szervező', 'tanár'], why: '{社区志愿者|shèqū zhìyuànzhě}.' },
    { q: 'Mit jelent a {社区|shèqū}?', a: 'lakókörzet', wrong: ['iskola', 'kórház', 'piac'], why: '{社区中心|shèqū zhōngxīn} „közösségi ház".' },
    { q: 'Mit jelent az {按|àn}?', a: 'megnyom', wrong: ['elenged', 'kikapcsol', 'letöröl'], why: '{先按这里|xiān àn zhèlǐ} „először ide nyomj".' },
    { q: 'Mit jelent: {能帮上忙我很高兴|néng bāng shang máng wǒ hěn gāoxìng}。', a: 'Örülök, hogy segíthettem.', wrong: ['Segíts nekem, kérlek.', 'Nem tudok segíteni.', 'Nagyon elfoglalt vagyok.'], why: '{帮上忙|bāng shang máng} „sikerült segíteni".' },
    { q: 'Mit jelent a {反应|fǎnyìng}?', a: 'reakció', wrong: ['jelszó', 'akkumulátor', 'hálózat'], why: '{怎么没反应|zěnme méi fǎnyìng}？' },
    { q: 'Mit jelent az {老人|lǎorén}?', a: 'idős ember', wrong: ['régi barát', 'tanár', 'főnök'], why: '{很多老人|hěn duō lǎorén}.' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 5 · 17. LECKE — 依然, 早晚 · 迟早, 不免, 好在, 再也不 · 再也没
   ════════════════════════════════════════════════════ */
{
  id: 'l87', no: 87, badge: '17', kicker: 'HSK 5 · 17. lecke', label: 'HSK 5 · 17. lecke',
  title: 'Egy írónő estje — előbb-utóbb észreveszik',
  lead: 'Író-olvasó találkozón vagy: elmondod, mi maradt változatlan (依然), mi következik be előbb-utóbb (早晚 · 迟早), mit vált ki óhatatlanul valami (不免), mi volt a szerencse egy nehéz helyzetben (好在), és mi nem történik soha többé (再也不 · 再也没).',
  cando: [
    'Változatlanságot fejezel ki írott stílusban: 依然….',
    'Elmondod, hogy valami előbb-utóbb bekövetkezik: 早晚 · 迟早….',
    'Óhatatlan érzelmi reakciót írsz le (不免), és megnevezed a szerencsés körülményt (好在).',
    'Megkülönbözteted a 再也不 („soha többé nem fogok") és a 再也没 („azóta soha nem") jelentését.'
  ],
  intro: [
    'Wang Li elviszi Annát egy könyvesboltba, ahol Su Wen, a hetvenéves írónő beszél a pályájáról. Anna olvasta egyik regényét, és kérdezni is mer tőle.',
    'Ebben a leckében az emlékezés és a kitartás nyelvét tanulod: ami nem változik, ami előbb-utóbb eljön, ami szerencsére sikerült, és ami soha többé nem történik meg.'
  ],
  dialogue: {
    title: 'Író-olvasó találkozó',
    scene: 'Vasárnap délután egy sanghaji könyvesboltban. Wang Li, Anna és Su Wen írónő.',
    lines: [
      { who: 'Wang Li', zh: '{今天|jīn·tiān}{来|lái}{的|de}{人|rén}{真|zhēn}{多|duō}！{苏文|Sū Wén}{老师|lǎo·shī}{虽然|suī·rán}{七十|qī shí}{岁|suì}{了|le}，{依然|yī rán}{每天|měi tiān}{写作|xiě zuò}。', hu: 'Milyen sokan eljöttek! Su Wen tanárnő bár hetvenéves, még mindig minden nap ír.' },
      { who: 'Anna', zh: '{我|wǒ}{读|dú}{过|guo}{她|tā}{的|de}{小说|xiǎo·shuō}，{读|dú}{到|dào}{最后|zuì·hòu}{不免|bù miǎn}{流|liú}{泪|lèi}。', hu: 'Olvastam a regényét, a végén óhatatlanul elsírtam magam.' },
      { who: 'Anna', zh: '{苏|Sū}{老师|lǎo·shī}，{您|nín}{写|xiě}{小说|xiǎo·shuō}{的|de}{时候|shí·hou}{遇到|yù·dào}{过|guo}{困难|kùn·nan}{吗|ma}？', hu: 'Su tanárnő, ütközött nehézségekbe, amikor regényt írt?' },
      { who: 'Su Wen', zh: '{当然|dāng·rán}。{我|wǒ}{的|de}{第一|dì yī}{本|běn}{小说|xiǎo·shuō}{被|bèi}{出版社|chū bǎn shè}{拒绝|jù jué}{了|le}{十|shí}{几|jǐ}{次|cì}。{好在|hǎo zài}{我|wǒ}{没有|méi·yǒu}{放弃|fàng qì}。', hu: 'Hogyne. Az első regényemet tucatnyi kiadó utasította el. Szerencsére nem adtam fel.' },
      { who: 'Anna', zh: '{后来|hòu·lái}{呢|ne}？', hu: 'És aztán?' },
      { who: 'Su Wen', zh: '{后来|hòu·lái}{那|nà}{本|běn}{书|shū}{出版|chū bǎn}{了|le}，{从|cóng}{那|nà}{以后|yǐ·hòu}，{我|wǒ}{再|zài}{也|yě}{没|méi}{怀疑|huái yí}{过|guo}{自己|zì·jǐ}。{我|wǒ}{相信|xiāng·xìn}，{好|hǎo}{作品|zuò pǐn}{早晚|zǎo wǎn}{会|huì}{被|bèi}{人|rén}{看|kàn}{到|dào}。', hu: 'Aztán az a könyv megjelent, és attól kezdve soha többé nem kételkedtem magamban. Hiszem, hogy egy jó művet előbb-utóbb észrevesznek.' },
      { who: 'Wang Li', zh: '{安娜|Ān·nà}，{迟早|chí zǎo}{有|yǒu}{一|yì}{天|tiān}，{你|nǐ}{也|yě}{会|huì}{用|yòng}{中文|Zhōng·wén}{写|xiě}{一|yì}{本|běn}{书|shū}！', hu: 'Anna, előbb-utóbb te is írni fogsz egy könyvet kínaiul!' }
    ],
    notes: [
      'A {出版社|chūbǎnshè} „kiadó", az {出版|chūbǎn} „kiad, megjelentet".',
      'A {流泪|liú lèi} „könnyezik, sír" (írottabb, mint a {哭|kū}).',
      'Az {写作|xiězuò} „írás (mint alkotó munka)".'
    ]
  },
  points: [
    {
      title: '{依然|yīrán}', sub: 'még mindig, továbbra is (írott)',
      pattern: 'A + {依然|yī rán} + állítmány',
      body: 'Az {依然|yīrán} a HSK 4-ben tanult {仍然|réngrán} közeli rokona: valami az idő vagy egy akadály ellenére <b>változatlan</b>. {她虽然七十岁了，依然每天写作|tā suīrán qīshí suì le, yīrán měitiān xiězuò} „bár hetvenéves, még mindig minden nap ír", {十年过去了，这里依然那么安静|shí nián guòqu le, zhèlǐ yīrán nàme ānjìng} „tíz év telt el, itt még mindig ugyanolyan csend van". Irodalmibb, ünnepélyesebb, mint a {还是|háishi}.',
      examples: [
        { zh: '{她|tā}{虽然|suī·rán}{七十|qī shí}{岁|suì}{了|le}，{依然|yī rán}{每天|měi tiān}{写作|xiě zuò}。', hu: 'Bár hetvenéves, még mindig minden nap ír.' },
        { zh: '{十|shí}{年|nián}{过去|guò·qù}{了|le}，{这|zhè}{条|tiáo}{小|xiǎo}{街|jiē}{依然|yī rán}{那么|nà·me}{安静|ān·jìng}。', hu: 'Tíz év telt el, ez a kis utca még mindig ugyanolyan csendes.' }
      ]
    },
    {
      title: '{早晚|zǎowǎn} · {迟早|chízǎo}', sub: 'előbb-utóbb',
      pattern: 'A + {早晚|zǎo wǎn} / {迟早|chí zǎo} + ({会|huì}) + ige',
      body: 'Mindkettő azt jelenti: valami <b>biztosan bekövetkezik</b>, csak az időpontja kérdéses. {好作品早晚会被人看到|hǎo zuòpǐn zǎowǎn huì bèi rén kàndào} „egy jó művet előbb-utóbb észrevesznek", {迟早有一天你也会写一本书|chízǎo yǒu yì tiān nǐ yě huì xiě yì běn shū} „előbb-utóbb te is írsz egy könyvet". Utánuk gyakran {会|huì} áll.',
      examples: [
        { zh: '{我|wǒ}{相信|xiāng·xìn}，{好|hǎo}{作品|zuò pǐn}{早晚|zǎo wǎn}{会|huì}{被|bèi}{人|rén}{看|kàn}{到|dào}。', hu: 'Hiszem, hogy egy jó művet előbb-utóbb észrevesznek.' },
        { zh: '{这|zhè}{件|jiàn}{事|shì}{他|tā}{迟早|chí zǎo}{会|huì}{知道|zhī·dào}{的|de}。', hu: 'Ezt előbb-utóbb úgyis megtudja.' }
      ]
    },
    {
      title: '{不免|bùmiǎn}', sub: 'óhatatlanul (érzelmi reakció)',
      pattern: '(körülmény)，A + {不免|bù miǎn} + ige / melléknév',
      body: 'A {不免|bùmiǎn} azt mondja, hogy egy helyzet <b>óhatatlanul kivált</b> valamilyen reakciót, legtöbbször érzelmet: {读到最后不免流泪|dú dào zuìhòu bùmiǎn liú lèi} „a végén óhatatlanul elsírtam magam", {第一次上台，不免有点儿紧张|dì yī cì shàng tái, bùmiǎn yǒudiǎnr jǐnzhāng} „először a színpadon óhatatlanul izgul az ember". A HSK 5 3. leckéjében tanult {难免|nánmiǎn} állítmány is lehet ({是难免的|shì nánmiǎn de}), a {不免|bùmiǎn} csak határozó.',
      tables: [
        { caption: 'Óhatatlanul',
          head: ['', 'Használat', 'Példa'],
          rows: [
            ['{难免|nán miǎn}', 'határozó és állítmány', '{出|chū}{错|cuò}{是|shì}{难免|nán miǎn}{的|de}'],
            ['{不免|bù miǎn}', 'csak határozó (ige előtt)', '{不免|bù miǎn}{有|yǒu}{点儿|diǎnr}{紧张|jǐn·zhāng}']
          ] }
      ],
      examples: [
        { zh: '{读|dú}{到|dào}{最后|zuì·hòu}，{我|wǒ}{不免|bù miǎn}{流|liú}{了|le}{泪|lèi}。', hu: 'A végére érve óhatatlanul elsírtam magam.' },
        { zh: '{第一|dì yī}{次|cì}{上|shàng}{台|tái}{讲|jiǎng}{话|huà}，{不免|bù miǎn}{有|yǒu}{点儿|diǎnr}{紧张|jǐn·zhāng}。', hu: 'Amikor először beszél színpadon, óhatatlanul izgul az ember.' }
      ]
    },
    {
      title: '{好在|hǎozài}', sub: 'szerencsére (még jó, hogy)',
      pattern: '(nehéz helyzet)，{好在|hǎo zài} + szerencsés körülmény',
      body: 'A {好在|hǎozài} egy nehéz helyzetben <b>a kedvező körülményre</b> mutat rá: {我的第一本小说被拒绝了十几次，好在我没有放弃|wǒ de dì yī běn xiǎoshuō bèi jùjué le shí jǐ cì, hǎozài wǒ méiyǒu fàngqì} „…, szerencsére nem adtam fel", {下大雨了，好在我带了伞|xià dà yǔ le, hǎozài wǒ dài le sǎn} „zuhog, szerencsére hoztam esernyőt". Közel áll a {幸亏|xìngkuī}-hoz, de visszafogottabb, és nem kell utána {不然|bùrán}.',
      examples: [
        { zh: '{第一|dì yī}{本|běn}{书|shū}{被|bèi}{拒绝|jù jué}{了|le}{十|shí}{几|jǐ}{次|cì}，{好在|hǎo zài}{我|wǒ}{没有|méi·yǒu}{放弃|fàng qì}。', hu: 'Az első könyvemet tucatszor utasították el, szerencsére nem adtam fel.' },
        { zh: '{突然|tū·rán}{下|xià}{起|qǐ}{了|le}{大|dà}{雨|yǔ}，{好在|hǎo zài}{我|wǒ}{带|dài}{了|le}{伞|sǎn}。', hu: 'Hirtelen leszakadt az ég, még jó, hogy hoztam esernyőt.' }
      ]
    },
    {
      title: '{再也不|zài yě bù} · {再也没|zài yě méi}', sub: 'soha többé (nem)',
      pattern: 'A + {再也不|zài yě bù} + ige（+ {了|le}） · A + {再也没|zài yě méi}（{有|yǒu}）+ ige（+ {过|guo}）',
      body: 'Mindkettő „soha többé", de az időre figyelj. {再也不|zài yě bù}: <b>döntés, ígéret</b> a jövőre: {我再也不敢偷懒了|wǒ zài yě bù gǎn tōu lǎn le} „soha többé nem lustálkodom". {再也没|zài yě méi}: <b>egy pont óta</b> nem történt meg: {从那以后，我再也没怀疑过自己|cóng nà yǐhòu, wǒ zài yě méi huáiyí guo zìjǐ} „attól kezdve soha többé nem kételkedtem magamban".',
      tables: [
        { caption: 'Soha többé',
          head: ['', 'Idő', 'Példa'],
          rows: [
            ['{再也不|zài yě bù}', 'jövő (döntés, ígéret)', '{我|wǒ}{再也不|zài yě bù}{迟到|chí dào}{了|le}'],
            ['{再也没|zài yě méi}', 'múlt (azóta nem)', '{他|tā}{再也没|zài yě méi}{来|lái}{过|guo}']
          ] }
      ],
      examples: [
        { zh: '{从|cóng}{那|nà}{以后|yǐ·hòu}，{我|wǒ}{再|zài}{也|yě}{没|méi}{怀疑|huái yí}{过|guo}{自己|zì·jǐ}。', hu: 'Attól kezdve soha többé nem kételkedtem magamban.' },
        { zh: '{我|wǒ}{再|zài}{也|yě}{不|bù}{敢|gǎn}{偷|tōu}{懒|lǎn}{了|le}！', hu: 'Soha többé nem merek lustálkodni!' }
      ]
    }
  ],
  phrases: [
    { zh: '{能|néng}{请|qǐng}{您|nín}{签|qiān}{个|ge}{名|míng}{吗|ma}？', hu: 'Aláírná nekem?' },
    { zh: '{您|nín}{的|de}{书|shū}{给|gěi}{了|le}{我|wǒ}{很|hěn}{大|dà}{的|de}{鼓励|gǔ lì}。', hu: 'A könyve nagyon sok erőt adott nekem.' },
    { zh: '{功夫|gōng·fu}{不|bú}{负|fù}{有心人|yǒu xīn rén}。', hu: 'Aki keres, talál; a kitartás meghozza gyümölcsét.' },
    { zh: '{我|wǒ}{是|shì}{您|nín}{的|de}{读者|dú zhě}。', hu: 'Az olvasója vagyok.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{依然|yī rán}', pinyin: 'yīrán', hu: 'még mindig (írott)' },
        { zh: '{早晚|zǎo wǎn}', pinyin: 'zǎowǎn', hu: 'előbb-utóbb' },
        { zh: '{迟早|chí zǎo}', pinyin: 'chízǎo', hu: 'előbb-utóbb' },
        { zh: '{不免|bù miǎn}', pinyin: 'bùmiǎn', hu: 'óhatatlanul' },
        { zh: '{好在|hǎo zài}', pinyin: 'hǎozài', hu: 'szerencsére' },
        { zh: '{作家|zuò jiā}', pinyin: 'zuòjiā', hu: 'író' },
        { zh: '{出版|chū bǎn}', pinyin: 'chūbǎn', hu: 'kiad, megjelentet' },
        { zh: '{拒绝|jù jué}', pinyin: 'jùjué', hu: 'elutasít' },
        { zh: '{怀疑|huái yí}', pinyin: 'huáiyí', hu: 'kételkedik; gyanít' },
        { zh: '{作品|zuò pǐn}', pinyin: 'zuòpǐn', hu: 'mű, alkotás' },
        { zh: '{流泪|liú lèi}', pinyin: 'liú lèi', hu: 'könnyezik' },
        { zh: '{偷懒|tōu lǎn}', pinyin: 'tōu lǎn', hu: 'lustálkodik, lazsál' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{出版社|chū bǎn shè}', pinyin: 'chūbǎnshè', hu: 'kiadó' },
        { zh: '{读者|dú zhě}', pinyin: 'dúzhě', hu: 'olvasó' },
        { zh: '{写作|xiě zuò}', pinyin: 'xiězuò', hu: 'írás, alkotó munka' },
        { zh: '{鼓励|gǔ lì}', pinyin: 'gǔlì', hu: 'bátorítás; bátorít' }
      ] }
  ],
  culture: [
    { title: 'A modern kínai irodalom', text: 'A modern kínai irodalom egyik alapítója {鲁迅|Lǔ Xùn}, aki a 20. század elején a beszélt nyelven írt elbeszéléseivel újította meg a prózát. 2012-ben {莫言|Mò Yán} kapta meg az irodalmi Nobel-díjat — az első Kínában élő kínai íróként.' },
    { title: 'Regények a képernyőn', text: 'Kínában hatalmas népszerűségnek örvendenek az internetes regények ({网络文学|wǎngluò wénxué}): a szerzők naponta töltenek fel új fejezeteket, az olvasók pedig telefonon követik a történeteket. A legsikeresebbekből tévésorozat és film is készül.' }
  ],
  reading: {
    title: '{苏文|Sū Wén}{的|de}{故事|gù·shi}', titleHu: 'Su Wen története',
    text: [
      { zh: '{苏文|Sū Wén}{二十|èr shí}{岁|suì}{的|de}{时候|shí·hou}{写|xiě}{完|wán}{了|le}{第一|dì yī}{本|běn}{小说|xiǎo·shuō}，{可是|kě·shì}{出版社|chū bǎn shè}{一|yì}{家|jiā}{接|jiē}{一|yì}{家|jiā}{地|de}{拒绝|jù jué}{了|le}{她|tā}。', hu: 'Su Wen húszévesen fejezte be első regényét, de a kiadók egymás után utasították el.' },
      { zh: '{那|nà}{时候|shí·hou}{她|tā}{不免|bù miǎn}{怀疑|huái yí}{自己|zì·jǐ}{是否|shì·fǒu}{适合|shì hé}{当|dāng}{作家|zuò jiā}。', hu: 'Akkoriban óhatatlanul kételkedni kezdett, hogy alkalmas-e írónak.' },
      { zh: '{好在|hǎo zài}{她|tā}{的|de}{老师|lǎo·shī}{一直|yì zhí}{鼓励|gǔ lì}{她|tā}：“{好|hǎo}{作品|zuò pǐn}{迟早|chí zǎo}{会|huì}{被|bèi}{人|rén}{发现|fā·xiàn}。”', hu: 'Szerencsére a tanára mindvégig bátorította: „Egy jó művet előbb-utóbb felfedeznek."', par: true },
      { zh: '{第|dì}{十|shí}{三|sān}{家|jiā}{出版社|chū bǎn shè}{终于|zhōng·yú}{出版|chū bǎn}{了|le}{她|tā}{的|de}{书|shū}，{从此|cóng cǐ}{她|tā}{再|zài}{也|yě}{没|méi}{停|tíng}{过|guo}{笔|bǐ}。', hu: 'A tizenharmadik kiadó végül megjelentette a könyvét, és attól kezdve soha többé nem tette le a tollat.' },
      { zh: '{五十|wǔ shí}{年|nián}{过去|guò·qù}{了|le}，{她|tā}{依然|yī rán}{每天|měi tiān}{早上|zǎo·shang}{写|xiě}{三|sān}{个|ge}{小时|xiǎo·shí}。', hu: 'Ötven év telt el, és még mindig minden reggel három órát ír.', par: true }
    ],
    words: [ { zh: '{停笔|tíng bǐ}', hu: 'abbahagyja az írást' } ],
    questions: [
      { q: 'Mi történt Su Wen első regényével?', a: 'a kiadók sorra elutasították', wrong: ['azonnal bestseller lett', 'elveszett a kézirat', 'nem fejezte be'], why: '{出版社一家接一家地拒绝了她|chūbǎnshè yì jiā jiē yì jiā de jùjué le tā}.' },
      { q: 'Ki bátorította?', a: 'a tanára', wrong: ['a kiadó', 'az olvasók', 'a szülei'], why: '{她的老师一直鼓励她|tā de lǎoshī yìzhí gǔlì tā}.' },
      { q: 'Hányadik kiadó jelentette meg a könyvét?', a: 'a tizenharmadik', wrong: ['az első', 'a harmadik', 'a huszadik'], why: '{第十三家出版社|dì shísān jiā chūbǎnshè}.' },
      { q: 'Mit csinál ma is minden reggel?', a: 'három órát ír', wrong: ['sétál a parkban', 'tanít az egyetemen', 'olvasókkal találkozik'], why: '{依然每天早上写三个小时|yīrán měitiān zǎoshang xiě sān ge xiǎoshí}.' }
    ]
  },
  quiz: [
    { q: '„Bár hetvenéves, még mindig minden nap ír." (írott)', a: '{她|tā}{虽然|suī·rán}{七十|qī shí}{岁|suì}{了|le}，{依然|yī rán}{每天|měi tiān}{写作|xiě zuò}。', wrong: ['{她|tā}{虽然|suī·rán}{七十|qī shí}{岁|suì}{了|le}，{每天|měi tiān}{写作|xiě zuò}{依然|yī rán}。', '{依然|yī rán}{她|tā}{七十|qī shí}{岁|suì}{虽然|suī·rán}，{写作|xiě zuò}{每天|měi tiān}。', '{她|tā}{依然|yī rán}{虽然|suī·rán}{七十|qī shí}{岁|suì}，{了|le}{每天|měi tiān}{写作|xiě zuò}。'], why: 'A + {依然|yīrán} + állítmány.', point: 1 },
    { q: 'Melyik HSK 4-es szó közeli rokona az {依然|yīrán}?', a: '{仍然|réngrán}', wrong: ['{曾经|céngjīng}', '{渐渐|jiànjiàn}', '{随着|suízhe}'], why: 'Mindkettő „még mindig".', point: 1 },
    { q: '„Ezt előbb-utóbb úgyis megtudja."', a: '{这|zhè}{件|jiàn}{事|shì}{他|tā}{迟早|chí zǎo}{会|huì}{知道|zhī·dào}{的|de}。', wrong: ['{这|zhè}{件|jiàn}{事|shì}{他|tā}{会|huì}{知道|zhī·dào}{迟早|chí zǎo}{的|de}。', '{迟早|chí zǎo}{这|zhè}{件|jiàn}{他|tā}{事|shì}{会|huì}{知道|zhī·dào}。', '{这|zhè}{件|jiàn}{事|shì}{他|tā}{知道|zhī·dào}{迟早|chí zǎo}{了|le}{会|huì}。'], why: 'A + {迟早|chízǎo} + {会|huì} + ige.', point: 2 },
    { q: 'Mit jelent az {早晚|zǎowǎn} ebben: {好作品早晚会被人看到|hǎo zuòpǐn zǎowǎn huì bèi rén kàndào}?', a: 'előbb-utóbb', wrong: ['reggel és este', 'túl korán', 'túl későn'], why: 'Határozóként „előbb-utóbb".', point: 2 },
    { q: '„A végén óhatatlanul elsírtam magam."', a: '{读|dú}{到|dào}{最后|zuì·hòu}，{我|wǒ}{不免|bù miǎn}{流|liú}{了|le}{泪|lèi}。', wrong: ['{读|dú}{到|dào}{最后|zuì·hòu}，{我|wǒ}{流|liú}{了|le}{泪|lèi}{不免|bù miǎn}。', '{不免|bù miǎn}{读|dú}{到|dào}{我|wǒ}{最后|zuì·hòu}{流|liú}{泪|lèi}。', '{读|dú}{到|dào}{最后|zuì·hòu}，{流|liú}{泪|lèi}{是|shì}{不免|bù miǎn}{的|de}。'], why: 'A + {不免|bùmiǎn} + ige; állítmányként nem áll.', point: 3 },
    { q: 'Miben más a {不免|bùmiǎn}, mint a {难免|nánmiǎn}?', a: 'nem lehet állítmány', wrong: ['csak a jövőről szól', 'tagadó a jelentése', 'csak kérdésben áll'], why: '{是难免的|shì nánmiǎn de} — {不免|bùmiǎn}-nel nem megy.', point: 3 },
    { q: '„Zuhog, még jó, hogy hoztam esernyőt."', a: '{下|xià}{大|dà}{雨|yǔ}{了|le}，{好在|hǎo zài}{我|wǒ}{带|dài}{了|le}{伞|sǎn}。', wrong: ['{下|xià}{大|dà}{雨|yǔ}{了|le}，{可惜|kě·xī}{我|wǒ}{带|dài}{了|le}{伞|sǎn}。', '{好在|hǎo zài}{下|xià}{大|dà}{雨|yǔ}{了|le}，{我|wǒ}{伞|sǎn}{带|dài}{了|le}{吗|ma}。', '{下|xià}{大|dà}{雨|yǔ}{好在|hǎo zài}，{我|wǒ}{带|dài}{伞|sǎn}{了|le}{不|bù}。'], why: 'Nehéz helyzet, {好在|hǎozài} + szerencsés körülmény.', point: 4 },
    { q: 'Melyik szóhoz áll közel a {好在|hǎozài}?', a: '{幸亏|xìngkuī}', wrong: ['{可惜|kěxī}', '{偏偏|piānpiān}', '{居然|jūrán}'], why: 'Mindkettő „szerencsére".', point: 4 },
    { q: '„Attól kezdve soha többé nem kételkedtem magamban."', a: '{从|cóng}{那|nà}{以后|yǐ·hòu}，{我|wǒ}{再|zài}{也|yě}{没|méi}{怀疑|huái yí}{过|guo}{自己|zì·jǐ}。', wrong: ['{从|cóng}{那|nà}{以后|yǐ·hòu}，{我|wǒ}{再|zài}{也|yě}{不|bù}{怀疑|huái yí}{过|guo}{自己|zì·jǐ}。', '{从|cóng}{那|nà}{以后|yǐ·hòu}，{我|wǒ}{没|méi}{再|zài}{也|yě}{自己|zì·jǐ}{怀疑|huái yí}{过|guo}。', '{再|zài}{也|yě}{从|cóng}{那|nà}{以后|yǐ·hòu}，{我|wǒ}{自己|zì·jǐ}{没|méi}{怀疑|huái yí}。'], why: 'Múlt, „azóta": {再也没|zài yě méi} + ige + {过|guo}.', point: 5 },
    { q: '„Soha többé nem késem el!" (ígéret)', a: '{我|wǒ}{再|zài}{也|yě}{不|bù}{迟到|chí dào}{了|le}！', wrong: ['{我|wǒ}{再|zài}{也|yě}{没|méi}{迟到|chí dào}{过|guo}{了|le}！', '{我|wǒ}{不|bú}{再|zài}{也|yě}{迟到|chí dào}{了|le}！', '{再|zài}{也|yě}{我|wǒ}{迟到|chí dào}{不|bù}{了|le}！'], why: 'Jövő, ígéret: {再也不|zài yě bù}.', point: 5 },
    { q: 'Mit jelent a {作家|zuòjiā}?', a: 'író', wrong: ['kiadó', 'olvasó', 'szerkesztő'], why: '{苏文是作家|Sū Wén shì zuòjiā}.' },
    { q: 'Mit jelent a {拒绝|jùjué}?', a: 'elutasít', wrong: ['elfogad', 'kiad', 'kijavít'], why: '{被出版社拒绝了|bèi chūbǎnshè jùjué le}.' },
    { q: 'Mit jelent a {偷懒|tōu lǎn}?', a: 'lustálkodik', wrong: ['lop', 'siet', 'túlórázik'], why: '{我再也不敢偷懒了|wǒ zài yě bù gǎn tōu lǎn le}.' },
    { q: 'Mit jelent az {作品|zuòpǐn}?', a: 'mű, alkotás', wrong: ['munkahely', 'házi feladat', 'termék'], why: '{好作品|hǎo zuòpǐn} „jó mű".' },
    { q: 'Mit jelent: {能请您签个名吗|néng qǐng nín qiān ge míng ma}？', a: 'Aláírná nekem?', wrong: ['Megmondaná a nevét?', 'Írna nekem egy levelet?', 'Elolvasná a könyvem?'], why: '{签名|qiānmíng} „aláír, dedikál".' },
    { q: 'Mit jelent a {怀疑|huáiyí}?', a: 'kételkedik', wrong: ['bízik', 'emlékszik', 'remél'], why: '{怀疑自己|huáiyí zìjǐ} „kételkedik magában".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 5 · 18. LECKE — 越是…越, 与…相比, 不仅仅, 有利于, 在于
   ════════════════════════════════════════════════════ */
{
  id: 'l88', no: 88, badge: '18', kicker: 'HSK 5 · 18. lecke', label: 'HSK 5 · 18. lecke',
  title: 'Mesterséges intelligencia — minél egyszerűbb, annál pontosabb',
  lead: 'Technológiáról vitatkozol: fokozatos összefüggést hangsúlyozol (越是…越…), írott stílusban hasonlítasz (与…相比), bővíted az állítást (不仅仅), elmondod, mi mire előnyös (有利于), és megnevezed, min múlik a dolog (在于).',
  cando: [
    'Nyomatékos „minél…, annál…" összefüggést mondasz: 越是…，越….',
    'Írott stílusban hasonlítasz össze: 与…相比，….',
    'Bővíted az állítást (不仅仅…), és elmondod, mi mire előnyös (有利于…).',
    'Megnevezed, min múlik valami: 关键在于… · 不在于…，而在于….'
  ],
  intro: [
    'A cég új, mesterséges intelligencián alapuló fordítóprogramot próbál ki. A csapatmegbeszélésen Xiao Li, Anna és Chen igazgató arról vitatkoznak, mit tud a gép, és mire van még szükség az emberre.',
    'Ebben a leckében az érvelő, elemző nyelv szerkezeteit tanulod: összefüggés, összehasonlítás, előny és a kérdés lényege.'
  ],
  dialogue: {
    title: 'Ember vagy gép?',
    scene: 'Kedd délelőtt a tárgyalóban. Xiao Li, Anna és Chen igazgató.',
    lines: [
      { who: 'Xiao Li', zh: '{现在|xiàn·zài}{的|de}{翻译|fān yì}{软件|ruǎn jiàn}{越|yuè}{来|lái}{越|yuè}{厉害|lì·hai}{了|le}，{越|yuè}{是|shì}{简单|jiǎn·dān}{的|de}{句子|jù·zi}，{翻|fān}{得|de}{越|yuè}{准确|zhǔn què}。', hu: 'A mai fordítóprogramok egyre ügyesebbek: minél egyszerűbb a mondat, annál pontosabb a fordítás.' },
      { who: 'Anna', zh: '{不过|bú·guò}{越|yuè}{是|shì}{有|yǒu}{文化|wén·huà}{背景|bèi jǐng}{的|de}{句子|jù·zi}，{越|yuè}{容易|róng·yì}{翻|fān}{错|cuò}，{比如|bǐ·rú}{成语|chéng yǔ}。', hu: 'Csakhogy minél inkább kulturális háttere van egy mondatnak, annál könnyebb félrefordítani — például a szólásokat.' },
      { who: 'Chen', zh: '{与|yǔ}{人工|rén gōng}{翻译|fān yì}{相比|xiāng bǐ}，{机器|jī qì}{翻译|fān yì}{的|de}{速度|sù·dù}{快|kuài}{得|de}{多|duō}，{可是|kě·shì}{质量|zhì·liàng}{还|hái}{不|bú}{够|gòu}{稳定|wěn dìng}。', hu: 'Az emberi fordításhoz képest a gépi sokkal gyorsabb, de a minősége még nem elég megbízható.' },
      { who: 'Xiao Li', zh: '{那|nà}{以后|yǐ·hòu}{我们|wǒ·men}{还|hái}{需要|xū·yào}{翻译|fān yì}{吗|ma}？', hu: 'Akkor lesz még szükségünk fordítókra?' },
      { who: 'Chen', zh: '{当然|dāng·rán}{需要|xū·yào}。{人工|rén gōng}{智能|zhì néng}{不|bù}{仅|jǐn}{仅|jǐn}{是|shì}{工具|gōng jù}，{也|yě}{有利于|yǒu lì yú}{我们|wǒ·men}{提高|tí gāo}{效率|xiào·lǜ}。{关键|guān jiàn}{在于|zài yú}{我们|wǒ·men}{怎么|zěn·me}{用|yòng}{它|tā}。', hu: 'Persze. A mesterséges intelligencia nem csupán eszköz, segít a hatékonyságunk növelésében is. A lényeg azon múlik, hogyan használjuk.' },
      { who: 'Anna', zh: '{我|wǒ}{同意|tóng yì}。{问题|wèn·tí}{不|bú}{在于|zài yú}{机器|jī qì}{能|néng}{不|bu}{能|néng}{代替|dài tì}{人|rén}，{而|ér}{在于|zài yú}{人|rén}{能|néng}{不|bu}{能|néng}{学|xué}{会|huì}{和|hé}{机器|jī qì}{合作|hé zuò}。', hu: 'Egyetértek. A kérdés nem az, hogy a gép helyettesítheti-e az embert, hanem az, hogy az ember megtanul-e együttműködni a géppel.' },
      { who: 'Chen', zh: '{说|shuō}{得|de}{好|hǎo}！{下|xià}{个|ge}{月|yuè}{我们|wǒ·men}{就|jiù}{开始|kāi·shǐ}{试用|shì yòng}{这|zhè}{个|ge}{软件|ruǎn jiàn}。', hu: 'Jól mondod! Jövő hónaptól kipróbáljuk ezt a programot.' }
    ],
    notes: [
      'Az {人工智能|réngōng zhìnéng} „mesterséges intelligencia" (rövidítve AI); az {人工|réngōng} itt „emberi, kézi".',
      'A {翻错|fān cuò} „félrefordít": ige + {错|cuò} eredményhatározó.',
      'A {试用|shìyòng} „kipróbál, próbaidőre használ".'
    ]
  },
  points: [
    {
      title: '{越是|yuè shì} … {越|yuè} …', sub: 'minél inkább …, annál …',
      pattern: '{越|yuè}{是|shì} + A，(B) + {越|yuè} + C',
      body: 'A HSK 3-ban tanult {越|yuè}…{越|yuè}… nyomatékos, kissé írottabb változata: a {是|shì} kiemeli az első feltételt. {越是简单的句子，翻得越准确|yuè shì jiǎndān de jùzi, fān de yuè zhǔnquè} „minél egyszerűbb a mondat, annál pontosabb a fordítás", {越是着急，越容易出错|yuè shì zháojí, yuè róngyì chū cuò} „minél jobban siet az ember, annál könnyebben hibázik".',
      examples: [
        { zh: '{越|yuè}{是|shì}{简单|jiǎn·dān}{的|de}{句子|jù·zi}，{机器|jī qì}{翻|fān}{得|de}{越|yuè}{准确|zhǔn què}。', hu: 'Minél egyszerűbb a mondat, annál pontosabban fordít a gép.' },
        { zh: '{越|yuè}{是|shì}{着急|zháo jí}，{越|yuè}{容易|róng·yì}{出|chū}{错|cuò}。', hu: 'Minél jobban siet az ember, annál könnyebben hibázik.' }
      ]
    },
    {
      title: '{与|yǔ} … {相比|xiāngbǐ}', sub: '… -hoz képest (írott)',
      pattern: '{与|yǔ} / {跟|gēn} + B + {相比|xiāng bǐ}，A + …',
      body: 'Az {与|yǔ}…{相比|xiāngbǐ} a HSK 4-ben tanult {跟|gēn}…{比起来|bǐ qǐlai} írott, hivatalos párja: {与人工翻译相比，机器翻译速度快得多|yǔ réngōng fānyì xiāngbǐ, jīqì fānyì sùdù kuài de duō} „az emberi fordításhoz képest a gépi sokkal gyorsabb". Cikkekben, beszámolókban, statisztikák leírásában gyakori.',
      examples: [
        { zh: '{与|yǔ}{人工|rén gōng}{翻译|fān yì}{相比|xiāng bǐ}，{机器|jī qì}{翻译|fān yì}{快|kuài}{得|de}{多|duō}。', hu: 'Az emberi fordításhoz képest a gépi sokkal gyorsabb.' },
        { zh: '{与|yǔ}{去年|qù·nián}{相比|xiāng bǐ}，{今年|jīn·nián}{的|de}{游客|yóu·kè}{增加|zēng jiā}{了|le}{一|yí}{倍|bèi}。', hu: 'Tavalyhoz képest idén kétszer annyi turista jött.' }
      ]
    },
    {
      title: '{不仅仅|bùjǐnjǐn}', sub: 'nem csupán, nemcsak',
      pattern: 'A + {不仅仅|bù jǐn jǐn} + {是|shì} + B，({也|yě} / {还|hái}) + …',
      body: 'A HSK 4-ben tanult {不仅|bùjǐn} nyomatékosabb alakja: „<b>nem csupán</b>". {人工智能不仅仅是工具，也有利于我们提高效率|réngōng zhìnéng bùjǐnjǐn shì gōngjù, yě yǒulìyú wǒmen tígāo xiàolǜ} „nem csupán eszköz, hanem…", {学汉语不仅仅是为了工作|xué Hànyǔ bùjǐnjǐn shì wèile gōngzuò} „nem csupán a munka miatt tanulok kínaiul".',
      examples: [
        { zh: '{人工|rén gōng}{智能|zhì néng}{不|bù}{仅|jǐn}{仅|jǐn}{是|shì}{一|yí}{个|ge}{工具|gōng jù}。', hu: 'A mesterséges intelligencia nem csupán egy eszköz.' },
        { zh: '{我|wǒ}{学|xué}{汉语|Hàn·yǔ}{不|bù}{仅|jǐn}{仅|jǐn}{是|shì}{为了|wèi·le}{工作|gōng·zuò}，{也|yě}{是|shì}{因为|yīn·wèi}{喜欢|xǐ·huan}{中国|Zhōng·guó}{文化|wén·huà}。', hu: 'Nem csupán a munka miatt tanulok kínaiul, hanem mert szeretem a kínai kultúrát.' }
      ]
    },
    {
      title: '{有利于|yǒulìyú}', sub: 'kedvez, előnyös valaminek',
      pattern: 'A + {有利于|yǒu lì yú} + B · A + {不利于|bú lì yú} + B',
      body: 'Az {有利于|yǒulìyú} azt mondja, hogy valami <b>kedvez, hasznára válik</b> valaminek, írott stílusban: {有利于提高效率|yǒulìyú tígāo xiàolǜ} „elősegíti a hatékonyság növelését", {多运动有利于健康|duō yùndòng yǒulìyú jiànkāng} „a sok mozgás jót tesz az egészségnek". Ellentéte: {不利于|búlìyú}. A HSK 4-ben tanult {对|duì}…{有好处|yǒu hǎochù} beszéltebb párja.',
      examples: [
        { zh: '{人工|rén gōng}{智能|zhì néng}{有利于|yǒu lì yú}{我们|wǒ·men}{提高|tí gāo}{效率|xiào·lǜ}。', hu: 'A mesterséges intelligencia elősegíti, hogy hatékonyabban dolgozzunk.' },
        { zh: '{睡|shuì}{得|de}{太|tài}{晚|wǎn}{不|bú}{利|lì}{于|yú}{健康|jiàn kāng}。', hu: 'A túl késői lefekvés nem tesz jót az egészségnek.' }
      ]
    },
    {
      title: '{在于|zàiyú}', sub: 'abban rejlik, azon múlik',
      pattern: 'A + {在于|zài yú} + B · {不在于|bú zài yú} A，{而在于|ér zài yú} B',
      body: 'Az {在于|zàiyú} megnevezi, <b>min múlik, miben rejlik</b> valami: {关键在于我们怎么用它|guānjiàn zàiyú wǒmen zěnme yòng tā} „a lényeg azon múlik, hogyan használjuk". Szembeállításban különösen gyakori: {问题不在于|wèntí bú zàiyú}…，{而在于|ér zàiyú}… „a kérdés nem az, hogy…, hanem az, hogy…".',
      examples: [
        { zh: '{关键|guān jiàn}{在于|zài yú}{我们|wǒ·men}{怎么|zěn·me}{用|yòng}{它|tā}。', hu: 'A lényeg azon múlik, hogyan használjuk.' },
        { zh: '{学|xué}{好|hǎo}{外语|wài yǔ}{不|bú}{在于|zài yú}{聪明|cōng·míng}，{而|ér}{在于|zài yú}{坚持|jiān·chí}。', hu: 'A nyelvtanulás sikere nem az okosságon, hanem a kitartáson múlik.' }
      ]
    }
  ],
  phrases: [
    { zh: '{说|shuō}{得|de}{好|hǎo}！', hu: 'Jól mondod!' },
    { zh: '{机器|jī qì}{代替|dài tì}{不|bù}{了|liǎo}{人|rén}。', hu: 'A gép nem tudja helyettesíteni az embert.' },
    { zh: '{这|zhè}{个|ge}{软件|ruǎn jiàn}{好|hǎo}{用|yòng}{吗|ma}？', hu: 'Jól használható ez a program?' },
    { zh: '{关键|guān jiàn}{是|shì}{怎么|zěn·me}{用|yòng}。', hu: 'Az a lényeg, hogyan használjuk.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{人工智能|rén gōng zhì néng}', pinyin: 'réngōng zhìnéng', hu: 'mesterséges intelligencia' },
        { zh: '{软件|ruǎn jiàn}', pinyin: 'ruǎnjiàn', hu: 'szoftver, program' },
        { zh: '{准确|zhǔn què}', pinyin: 'zhǔnquè', hu: 'pontos' },
        { zh: '{背景|bèi jǐng}', pinyin: 'bèijǐng', hu: 'háttér' },
        { zh: '{人工|rén gōng}', pinyin: 'réngōng', hu: 'emberi (munka), kézi' },
        { zh: '{机器|jī qì}', pinyin: 'jīqì', hu: 'gép' },
        { zh: '{相比|xiāng bǐ}', pinyin: 'xiāngbǐ', hu: 'összehasonlít; (yǔ … xiāngbǐ) …-hoz képest' },
        { zh: '{不仅仅|bù jǐn jǐn}', pinyin: 'bùjǐnjǐn', hu: 'nem csupán' },
        { zh: '{有利于|yǒu lì yú}', pinyin: 'yǒulìyú', hu: 'kedvez, előnyös' },
        { zh: '{在于|zài yú}', pinyin: 'zàiyú', hu: 'abban rejlik, azon múlik' },
        { zh: '{关键|guān jiàn}', pinyin: 'guānjiàn', hu: 'kulcs(kérdés), lényeg' },
        { zh: '{代替|dài tì}', pinyin: 'dàitì', hu: 'helyettesít' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{程序|chéng xù}', pinyin: 'chéngxù', hu: 'program; eljárás' },
        { zh: '{机器人|jī qì rén}', pinyin: 'jīqìrén', hu: 'robot' },
        { zh: '{试用|shì yòng}', pinyin: 'shìyòng', hu: 'kipróbál' },
        { zh: '{算法|suàn fǎ}', pinyin: 'suànfǎ', hu: 'algoritmus' }
      ] }
  ],
  culture: [
    { title: 'Hűség, érthetőség, elegancia', text: 'A 19–20. század fordulóján élt fordító, {严复|Yán Fù} három követelményt fogalmazott meg a jó fordítással szemben: {信、达、雅|xìn, dá, yǎ} — hűség az eredetihez, érthetőség és elegancia. A három írásjegyet ma is idézik, amikor a fordítás minőségéről esik szó, akár emberi, akár gépi fordításról.' },
    { title: 'Okos mindennapok', text: 'Kínában a mesterséges intelligencia a hétköznapok része: arcfelismeréssel lehet belépni egyes irodaházakba, hangvezérelt hangszórók olvassák fel a híreket, a nagyvárosokban pedig kísérleti jelleggel önvezető taxik is közlekednek.' }
  ],
  reading: {
    title: '{人|rén}{和|hé}{机器|jī qì}', titleHu: 'Ember és gép',
    text: [
      { zh: '{安娜|Ān·nà}{的|de}{公司|gōng·sī}{开始|kāi·shǐ}{试用|shì yòng}{一|yí}{个|ge}{人工|rén gōng}{智能|zhì néng}{翻译|fān yì}{软件|ruǎn jiàn}。', hu: 'Anna cége kipróbál egy mesterséges intelligencián alapuló fordítóprogramot.' },
      { zh: '{与|yǔ}{以前|yǐ·qián}{相比|xiāng bǐ}，{翻译|fān yì}{一|yí}{份|fèn}{合同|hé·tong}{的|de}{时间|shí·jiān}{减少|jiǎn shǎo}{了|le}{一|yí}{半|bàn}。', hu: 'Korábbihoz képest egy szerződés lefordítása feleannyi időt vesz igénybe.' },
      { zh: '{不过|bú·guò}{安娜|Ān·nà}{发现|fā·xiàn}，{越|yuè}{是|shì}{重要|zhòng·yào}{的|de}{文件|wén jiàn}，{越|yuè}{需要|xū·yào}{人|rén}{仔细|zǐ xì}{检查|jiǎn chá}。', hu: 'Anna azonban rájött: minél fontosabb egy dokumentum, annál inkább szükség van rá, hogy ember is alaposan átnézze.', par: true },
      { zh: '{她|tā}{认为|rèn·wéi}，{机器|jī qì}{不|bù}{仅|jǐn}{仅|jǐn}{能|néng}{节省|jié shěng}{时间|shí·jiān}，{还|hái}{有利于|yǒu lì yú}{大家|dà·jiā}{把|bǎ}{精力|jīng lì}{放|fàng}{在|zài}{更|gèng}{重要|zhòng·yào}{的|de}{工作|gōng·zuò}{上|shang}。', hu: 'Szerinte a gép nemcsak időt takarít meg, hanem segít abban is, hogy mindenki a fontosabb munkára összpontosítson.' },
      { zh: '“{技术|jì shù}{本身|běn shēn}{没有|méi·yǒu}{好|hǎo}{坏|huài}，{关键|guān jiàn}{在于|zài yú}{人|rén}{怎么|zěn·me}{用|yòng}。”{安娜|Ān·nà}{说|shuō}。', hu: '„A technika önmagában se nem jó, se nem rossz — azon múlik, hogyan használja az ember" — mondja Anna.', par: true }
    ],
    words: [ { zh: '{精力|jīng lì}', hu: 'energia, erő (figyelem)' } ],
    questions: [
      { q: 'Mit próbál ki Anna cége?', a: 'egy MI-alapú fordítóprogramot', wrong: ['egy új telefont', 'egy robotot', 'egy új irodát'], why: '{人工智能翻译软件|réngōng zhìnéng fānyì ruǎnjiàn}.' },
      { q: 'Mennyivel gyorsabb a szerződésfordítás?', a: 'feleannyi idő alatt kész', wrong: ['tízszer gyorsabb', 'ugyanannyi ideig tart', 'lassabb lett'], why: '{时间减少了一半|shíjiān jiǎnshǎo le yí bàn}.' },
      { q: 'Mire jött rá Anna?', a: 'a fontos iratokat embernek is át kell néznie', wrong: ['a gép mindig hibázik', 'nincs szükség fordítókra', 'a program túl drága'], why: '{越是重要的文件，越需要人仔细检查|yuè shì zhòngyào de wénjiàn, yuè xūyào rén zǐxì jiǎnchá}.' },
      { q: 'Min múlik Anna szerint a technika értéke?', a: 'azon, hogyan használjuk', wrong: ['az árán', 'a sebességén', 'a gyártón'], why: '{关键在于人怎么用|guānjiàn zàiyú rén zěnme yòng}.' }
    ]
  },
  quiz: [
    { q: '„Minél egyszerűbb a mondat, annál pontosabb a fordítás."', a: '{越|yuè}{是|shì}{简单|jiǎn·dān}{的|de}{句子|jù·zi}，{翻|fān}{得|de}{越|yuè}{准确|zhǔn què}。', wrong: ['{越|yuè}{是|shì}{简单|jiǎn·dān}{的|de}{句子|jù·zi}，{翻|fān}{得|de}{很|hěn}{准确|zhǔn què}{越|yuè}。', '{简单|jiǎn·dān}{越|yuè}{是|shì}{的|de}{句子|jù·zi}，{越|yuè}{翻|fān}{得|de}{准确|zhǔn què}{是|shì}。', '{是|shì}{越|yuè}{简单|jiǎn·dān}{句子|jù·zi}{的|de}，{准确|zhǔn què}{越|yuè}{翻|fān}{得|de}。'], why: '{越是|yuè shì} A, … {越|yuè} B.', point: 1 },
    { q: 'Mit tesz hozzá a {是|shì} a {越是|yuè shì}…{越|yuè} szerkezetben?', a: 'nyomatékot', wrong: ['tagadást', 'múlt időt', 'kérdő jelleget'], why: 'A {越|yuè}…{越|yuè} nyomatékos alakja.', point: 1 },
    { q: '„Tavalyhoz képest idén kétszer annyi turista jött." (írott)', a: '{与|yǔ}{去年|qù·nián}{相比|xiāng bǐ}，{今年|jīn·nián}{的|de}{游客|yóu·kè}{增加|zēng jiā}{了|le}{一|yí}{倍|bèi}。', wrong: ['{与|yǔ}{去年|qù·nián}{比|bǐ}{相|xiāng}，{今年|jīn·nián}{的|de}{游客|yóu·kè}{增加|zēng jiā}{了|le}{一|yí}{倍|bèi}。', '{相比|xiāng bǐ}{去年|qù·nián}{与|yǔ}，{游客|yóu·kè}{今年|jīn·nián}{一|yí}{倍|bèi}{增加|zēng jiā}。', '{今年|jīn·nián}{与|yǔ}{相比|xiāng bǐ}{去年|qù·nián}{的|de}{游客|yóu·kè}{增加|zēng jiā}{一|yí}{倍|bèi}。'], why: '{与|yǔ} B {相比|xiāngbǐ}, A ….', point: 2 },
    { q: 'Melyik a {与|yǔ}…{相比|xiāngbǐ} beszéltebb párja?', a: '{跟|gēn}…{比起来|bǐ qǐlai}', wrong: ['{一|yī}…{就|jiù}', '{越|yuè}…{越|yuè}', '{连|lián}…{都|dōu}'], why: 'Mindkettő „…-hoz képest".', point: 2 },
    { q: '„Nem csupán a munka miatt tanulok kínaiul."', a: '{我|wǒ}{学|xué}{汉语|Hàn·yǔ}{不|bù}{仅|jǐn}{仅|jǐn}{是|shì}{为了|wèi·le}{工作|gōng·zuò}。', wrong: ['{我|wǒ}{学|xué}{汉语|Hàn·yǔ}{是|shì}{为了|wèi·le}{不|bù}{仅|jǐn}{仅|jǐn}{工作|gōng·zuò}。', '{不|bù}{仅|jǐn}{仅|jǐn}{我|wǒ}{为了|wèi·le}{学|xué}{汉语|Hàn·yǔ}{是|shì}{工作|gōng·zuò}。', '{我|wǒ}{不|bù}{学|xué}{汉语|Hàn·yǔ}{仅|jǐn}{仅|jǐn}{为了|wèi·le}{是|shì}{工作|gōng·zuò}。'], why: 'A + {不仅仅是|bùjǐnjǐn shì} + B.', point: 3 },
    { q: '„A sok mozgás jót tesz az egészségnek." (írott)', a: '{多|duō}{运动|yùn·dòng}{有利于|yǒu lì yú}{健康|jiàn kāng}。', wrong: ['{多|duō}{运动|yùn·dòng}{健康|jiàn kāng}{有利于|yǒu lì yú}。', '{有利于|yǒu lì yú}{多|duō}{健康|jiàn kāng}{运动|yùn·dòng}。', '{多|duō}{运动|yùn·dòng}{不|bú}{利|lì}{于|yú}{健康|jiàn kāng}。'], why: 'A + {有利于|yǒulìyú} + B.', point: 4 },
    { q: 'Mi az {有利于|yǒulìyú} ellentéte?', a: '{不利于|búlìyú}', wrong: ['{没利于|méi lìyú}', '{有害于|yǒu hàiyú}', '{无利|wúlì}'], why: 'Tagadva: {不利于|búlìyú}.', point: 4 },
    { q: '„A lényeg azon múlik, hogyan használjuk."', a: '{关键|guān jiàn}{在于|zài yú}{我们|wǒ·men}{怎么|zěn·me}{用|yòng}。', wrong: ['{关键|guān jiàn}{我们|wǒ·men}{在于|zài yú}{怎么|zěn·me}{用|yòng}。', '{在于|zài yú}{关键|guān jiàn}{怎么|zěn·me}{我们|wǒ·men}{用|yòng}。', '{我们|wǒ·men}{怎么|zěn·me}{用|yòng}{关键|guān jiàn}{于|yú}{在|zài}。'], why: 'A + {在于|zàiyú} + B.', point: 5 },
    { q: 'Mit jelent: {学好外语不在于聪明，而在于坚持|xué hǎo wàiyǔ bú zàiyú cōngming, ér zàiyú jiānchí}。', a: 'A nyelvtanulás a kitartáson múlik, nem az okosságon.', wrong: ['Csak okos emberek tanulhatnak nyelvet.', 'Az okosság és a kitartás egyformán fontos.', 'A kitartás nem segít a nyelvtanulásban.'], why: '{不在于|bú zàiyú}…，{而在于|ér zàiyú}….', point: 5 },
    { q: 'Mit jelent az {人工智能|réngōng zhìnéng}?', a: 'mesterséges intelligencia', wrong: ['emberi munkaerő és tudás', 'okostelefonos alkalmazás', 'automata robotgyár'], why: 'Rövidítve: AI.' },
    { q: 'Mit jelent a {准确|zhǔnquè}?', a: 'pontos', wrong: ['gyors', 'olcsó', 'egyszerű'], why: '{翻得越准确|fān de yuè zhǔnquè}.' },
    { q: 'Mit jelent a {代替|dàitì}?', a: 'helyettesít', wrong: ['segít', 'lefordít', 'irányít'], why: '{机器代替不了人|jīqì dàitì bu liǎo rén}.' },
    { q: 'Mit jelent a {关键|guānjiàn}?', a: 'lényeg', wrong: ['kulcscsomó', 'zár', 'jelszó'], why: '{关键在于|guānjiàn zàiyú}…' },
    { q: 'Mit jelent a {背景|bèijǐng}?', a: 'háttér', wrong: ['előtér', 'hátizsák', 'felület'], why: '{文化背景|wénhuà bèijǐng} „kulturális háttér".' },
    { q: 'Mit jelent a {软件|ruǎnjiàn}?', a: 'szoftver', wrong: ['hardver', 'kábel', 'képernyő'], why: '{翻译软件|fānyì ruǎnjiàn} „fordítóprogram".' },
    { q: 'Mit jelent: {说得好|shuō de hǎo}！', a: 'Jól mondod!', wrong: ['Beszélj hangosabban!', 'Ezt nem kellett volna!', 'Mondd még egyszer!'], why: 'Egyetértés, dicséret.' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 5 · 19. LECKE — 未免, 不妨, 难以, 难得, 显得
   ════════════════════════════════════════════════════ */
{
  id: 'l89', no: 89, badge: '19', kicker: 'HSK 5 · 19. lecke', label: 'HSK 5 · 19. lecke',
  title: 'Vendégségben — egy üveg bor kicsit kevés',
  lead: 'Vendégségbe készülsz: finoman jelzed, hogy valami kissé túlzás vagy kevés (未免), javaslatot teszel (不妨), elmondod, mi nehezen hihető (难以), mi ritka és értékes (难得), és milyennek látszik valami (显得).',
  cando: [
    'Finoman bírálsz: 未免…了点儿 / 未免太….',
    'Udvariasan javasolsz: 你不妨….',
    'Elmondod, mi nehezen lehetséges (难以 + ige), és mi ritka, értékes (难得).',
    'Leírod, milyen hatást kelt valami: 显得….'
  ],
  intro: [
    'Liu úr, a cég egyik legfontosabb ügyfele, vacsorára hívja Annát és Zhou Jie-t az otthonába. Anna előző este Zhou Jie-vel tanakodik: mit vigyen ajándékba, és hogyan illik viselkedni?',
    'Ebben a leckében a kínai udvariasság finom nyelvi eszközeit tanulod: hogyan bírálsz és javasolsz tapintatosan, hogyan fogadsz bókot, és hogyan adsz át ajándékot.'
  ],
  dialogue: {
    title: 'Mit vigyek?',
    scene: 'Péntek este, telefonon, majd szombaton Liu úr otthonában. Anna, Zhou Jie és Liu úr.',
    lines: [
      { who: 'Anna', zh: '{明天|míng·tiān}{去|qù}{刘|Liú}{总|zǒng}{家|jiā}{做|zuò}{客|kè}，{我|wǒ}{想|xiǎng}{送|sòng}{一|yì}{瓶|píng}{匈牙利|Xiōng·yá·lì}{葡萄酒|pú·tao jiǔ}，{会|huì}{不|bu}{会|huì}{显得|xiǎn·de}{太|tài}{随便|suí biàn}？', hu: 'Holnap Liu úrhoz megyünk vendégségbe. Arra gondoltam, egy üveg magyar bort viszek — nem tűnik túl hétköznapinak?' },
      { who: 'Zhou Jie', zh: '{不|bú}{会|huì}。{不过|bú·guò}{只|zhǐ}{送|sòng}{一|yì}{瓶|píng}{未免|wèi miǎn}{少|shǎo}{了|le}{点儿|diǎnr}，{你|nǐ}{不妨|bù fáng}{再|zài}{带|dài}{一|yì}{盒|hé}{点心|diǎn·xin}{给|gěi}{他|tā}{的|de}{孩子|hái·zi}。', hu: 'Nem. De egyetlen üveg azért kicsit kevés — nyugodtan vihetnél egy doboz süteményt is a gyerekeinek.' },
      { who: 'Anna', zh: '{好|hǎo}{主意|zhǔ·yi}。{听|tīng}{说|shuō}{中国|Zhōng·guó}{人|rén}{收|shōu}{到|dào}{礼物|lǐ·wù}{一般|yì·bān}{不|bù}{当|dāng}{面|miàn}{打|dǎ}{开|kāi}？', hu: 'Jó ötlet. Azt hallottam, a kínaiak az ajándékot általában nem bontják ki a vendég előtt?' },
      { who: 'Zhou Jie', zh: '{对|duì}，{一般|yì·bān}{会|huì}{先|xiān}{客气|kè·qi}{地|de}{说|shuō}“{您|nín}{太|tài}{客气|kè·qi}{了|le}”，{等|děng}{客人|kè·rén}{走|zǒu}{了|le}{再|zài}{打|dǎ}{开|kāi}。', hu: 'Így van. Előbb udvariasan azt mondják: „Nem kellett volna", és csak a vendég távozása után bontják ki.' },
      { who: 'Liu úr', zh: '（{第二|dì èr}{天|tiān}）{安娜|Ān·nà}，{你|nǐ}{能|néng}{来|lái}{真|zhēn}{是|shì}{难得|nán dé}！{你|nǐ}{中文|Zhōng·wén}{说|shuō}{得|de}{这么|zhè·me}{好|hǎo}，{我|wǒ}{真|zhēn}{难以|nán yǐ}{相信|xiāng·xìn}{你|nǐ}{才|cái}{来|lái}{中国|Zhōng·guó}{四|sì}{年|nián}。', hu: '(Másnap) Anna, igazán ritka öröm, hogy eljöttél! Ilyen jól beszélsz kínaiul — alig hiszem el, hogy csak négy éve vagy Kínában.' },
      { who: 'Anna', zh: '{您|nín}{过|guò}{奖|jiǎng}{了|le}。{这|zhè}{是|shì}{我|wǒ}{从|cóng}{匈牙利|Xiōng·yá·lì}{带|dài}{来|lái}{的|de}{葡萄酒|pú·tao jiǔ}，{一点儿|yì diǎnr}{小|xiǎo}{心意|xīn·yì}。', hu: 'Túlzásba esik. Ezt a bort Magyarországról hoztam, egy kis figyelmesség.' },
      { who: 'Liu úr', zh: '{你|nǐ}{太|tài}{客气|kè·qi}{了|le}！{来|lái}，{快|kuài}{请|qǐng}{坐|zuò}，{菜|cài}{马上|mǎ·shàng}{就|jiù}{好|hǎo}。', hu: 'Nem kellett volna! Gyere, foglalj helyet, mindjárt kész a vacsora.' }
    ],
    notes: [
      'A {刘总|Liú zǒng} „Liu vezérigazgató": a {总|zǒng} a {总经理|zǒngjīnglǐ} rövidítése, udvarias megszólítás.',
      'A {做客|zuò kè} „vendégségbe megy", az {一点儿小心意|yìdiǎnr xiǎo xīnyì} „egy kis figyelmesség" — szerény fordulat ajándék átadásakor.',
      'A {您过奖了|nín guòjiǎng le} „túlzásba esik (a dicséretben)" — a kínai udvariasság szerint a bókot szerényen hárítjuk.'
    ]
  },
  points: [
    {
      title: '{未免|wèimiǎn}', sub: 'azért ez kissé túl … (enyhe bírálat)',
      pattern: 'A + {未免|wèi miǎn} + ({太|tài}) + melléknév + ({了|le}{点儿|diǎnr})',
      body: 'A {未免|wèimiǎn} tapintatos, <b>enyhe bírálat</b>: „azért ez már kissé…". {只送一瓶未免少了点儿|zhǐ sòng yì píng wèimiǎn shǎo le diǎnr} „egy üveg azért kicsit kevés", {你这样说未免太早了|nǐ zhèyàng shuō wèimiǎn tài zǎo le} „ezt azért kicsit korai így kijelenteni". Gyakran kíséri {太|tài}, {有点儿|yǒudiǎnr} vagy {了点儿|le diǎnr}, ami tovább tompítja.',
      examples: [
        { zh: '{只|zhǐ}{送|sòng}{一|yì}{瓶|píng}{酒|jiǔ}{未免|wèi miǎn}{少|shǎo}{了|le}{点儿|diǎnr}。', hu: 'Egyetlen üveg bor azért kicsit kevés.' },
        { zh: '{才|cái}{见|jiàn}{一|yí}{次|cì}{面|miàn}{就|jiù}{说|shuō}{他|tā}{不|bù}{好|hǎo}，{未免|wèi miǎn}{太|tài}{早|zǎo}{了|le}。', hu: 'Egyetlen találkozás után rossznak tartani azért kissé korai.' }
      ]
    },
    {
      title: '{不妨|bùfáng}', sub: 'nyugodtan …; nem árt, ha …',
      pattern: '(A) + {不妨|bù fáng} + ige',
      body: 'A {不妨|bùfáng} szó szerint „nem árt": <b>udvarias, könnyed javaslat</b>. {你不妨再带一盒点心|nǐ bùfáng zài dài yì hé diǎnxin} „nyugodtan vihetnél egy doboz süteményt is", {这个方法你不妨试试|zhège fāngfǎ nǐ bùfáng shìshi} „ezt a módszert érdemes kipróbálnod". Szelídebb, mint a {应该|yīnggāi} vagy a {最好|zuìhǎo}.',
      examples: [
        { zh: '{你|nǐ}{不妨|bù fáng}{再|zài}{带|dài}{一|yì}{盒|hé}{点心|diǎn·xin}{给|gěi}{孩子|hái·zi}{们|men}。', hu: 'Nyugodtan vihetnél egy doboz süteményt is a gyerekeknek.' },
        { zh: '{这|zhè}{个|ge}{办法|bàn·fǎ}{挺|tǐng}{好|hǎo}，{你|nǐ}{不妨|bù fáng}{试|shì}{试|shi}。', hu: 'Ez a módszer elég jó, érdemes kipróbálnod.' }
      ]
    },
    {
      title: '{难以|nányǐ}', sub: 'nehezen (lehet), alig',
      pattern: 'A + {难以|nán yǐ} + (kétszótagú) ige',
      body: 'A {难以|nányǐ} írott szó: azt jelenti, hogy valamit <b>nehéz, szinte lehetetlen</b> megtenni. Kétszótagú ige követi: {难以相信|nányǐ xiāngxìn} „alig hihető", {难以想象|nányǐ xiǎngxiàng} „elképzelhetetlen", {难以回答|nányǐ huídá} „nehezen megválaszolható". Ne keverd a {难|nán} + egyszótagú igével ({难看|nánkàn} „csúnya").',
      examples: [
        { zh: '{我|wǒ}{真|zhēn}{难以|nán yǐ}{相信|xiāng·xìn}{你|nǐ}{才|cái}{来|lái}{中国|Zhōng·guó}{四|sì}{年|nián}。', hu: 'Alig hiszem el, hogy csak négy éve vagy Kínában.' },
        { zh: '{十|shí}{年|nián}{前|qián}，{这|zhè}{样|yàng}{的|de}{变化|biàn·huà}{是|shì}{难以|nán yǐ}{想象|xiǎng xiàng}{的|de}。', hu: 'Tíz éve ekkora változás elképzelhetetlen volt.' }
      ]
    },
    {
      title: '{难得|nándé}', sub: 'ritka, értékes; ritkán',
      pattern: '{真|zhēn}{是|shì}{难得|nán dé} · {难得|nán dé}{的|de} + főnév · A + {难得|nán dé} + ige',
      body: 'A {难得|nándé} „nehezen megszerezhető": valami <b>ritka, ezért értékes</b>. {你能来真是难得|nǐ néng lái zhēn shì nándé} „igazán ritka öröm, hogy eljöttél", {难得的机会|nándé de jīhuì} „ritka lehetőség". Határozóként „ritkán": {他难得休息一天|tā nándé xiūxi yì tiān} „ritkán pihen egy napot".',
      examples: [
        { zh: '{你|nǐ}{能|néng}{来|lái}{真|zhēn}{是|shì}{难得|nán dé}！', hu: 'Igazán ritka öröm, hogy eljöttél!' },
        { zh: '{这|zhè}{是|shì}{一|yí}{个|ge}{难得|nán dé}{的|de}{机会|jī·huì}，{你|nǐ}{千万|qiān·wàn}{别|bié}{错过|cuò·guò}。', hu: 'Ez ritka lehetőség, semmiképp ne szalaszd el.' }
      ]
    },
    {
      title: '{显得|xiǎnde}', sub: '… -nak tűnik, … hatást kelt',
      pattern: 'A + {显得|xiǎn·de} + melléknév',
      body: 'A {显得|xiǎnde} azt írja le, milyen <b>hatást kelt</b> valami vagy valaki — kívülről nézve: {会不会显得太随便|huì bu huì xiǎnde tài suíbiàn} „nem tűnik túl hétköznapinak?", {穿上这件衣服，你显得更年轻了|chuān shang zhè jiàn yīfu, nǐ xiǎnde gèng niánqīng le} „ebben a ruhában fiatalabbnak látszol". A {好像|hǎoxiàng}-tól eltérően nem feltevés, hanem benyomás.',
      examples: [
        { zh: '{只|zhǐ}{送|sòng}{一|yì}{瓶|píng}{酒|jiǔ}，{会|huì}{不|bu}{会|huì}{显得|xiǎn·de}{太|tài}{随便|suí biàn}？', hu: 'Ha csak egy üveg bort viszek, nem tűnik túl hétköznapinak?' },
        { zh: '{穿|chuān}{上|shang}{这|zhè}{件|jiàn}{大衣|dà·yī}，{你|nǐ}{显得|xiǎn·de}{更|gèng}{精神|jīng·shen}{了|le}。', hu: 'Ebben a kabátban sokkal frissebbnek látszol.' }
      ]
    }
  ],
  phrases: [
    { zh: '{一点儿|yì diǎnr}{小|xiǎo}{心意|xīn·yì}。', hu: 'Egy kis figyelmesség.' },
    { zh: '{您|nín}{太|tài}{客气|kè·qi}{了|le}！', hu: 'Nem kellett volna!' },
    { zh: '{您|nín}{过|guò}{奖|jiǎng}{了|le}。', hu: 'Túlzásba esik (a dicséretben).' },
    { zh: '{打扰|dǎ rǎo}{了|le}，{谢谢|xiè·xie}{您|nín}{的|de}{招待|zhāo·dài}。', hu: 'Elnézést a zavarásért, köszönjük a vendéglátást.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{未免|wèi miǎn}', pinyin: 'wèimiǎn', hu: 'azért kissé túl' },
        { zh: '{不妨|bù fáng}', pinyin: 'bùfáng', hu: 'nyugodtan, nem árt' },
        { zh: '{难以|nán yǐ}', pinyin: 'nányǐ', hu: 'nehezen (lehet)' },
        { zh: '{难得|nán dé}', pinyin: 'nándé', hu: 'ritka, értékes; ritkán' },
        { zh: '{显得|xiǎn·de}', pinyin: 'xiǎnde', hu: '…-nak tűnik, látszik' },
        { zh: '{做客|zuò kè}', pinyin: 'zuò kè', hu: 'vendégségbe megy' },
        { zh: '{点心|diǎn·xin}', pinyin: 'diǎnxin', hu: 'sütemény, nasi' },
        { zh: '{心意|xīn·yì}', pinyin: 'xīnyì', hu: 'jó szándék, figyelmesség' },
        { zh: '{过奖|guò jiǎng}', pinyin: 'guòjiǎng', hu: 'túldicsér' },
        { zh: '{随便|suí biàn}', pinyin: 'suíbiàn', hu: 'hanyag, hétköznapi; tetszés szerint' },
        { zh: '{想象|xiǎng xiàng}', pinyin: 'xiǎngxiàng', hu: 'elképzel; képzelet' },
        { zh: '{讲究|jiǎng·jiu}', pinyin: 'jiǎngjiu', hu: 'ad valamire; igényes' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{送礼|sòng lǐ}', pinyin: 'sòng lǐ', hu: 'ajándékot ad' },
        { zh: '{回礼|huí lǐ}', pinyin: 'huí lǐ', hu: 'viszonozza az ajándékot' },
        { zh: '{收下|shōu xia}', pinyin: 'shōu xia', hu: 'elfogad (ajándékot)' },
        { zh: '{推辞|tuī cí}', pinyin: 'tuīcí', hu: '(udvariasan) elhárít' }
      ] }
  ],
  culture: [
    { title: 'Ajándék, amit ne adj', text: 'Bizonyos ajándékok hangzásuk miatt kerülendők: az órát ({钟|zhōng}) azért, mert a {送钟|sòng zhōng} „órát ajándékoz" úgy hangzik, mint a {送终|sòng zhōng} „a haldoklót elkíséri"; az esernyőt ({伞|sǎn}), mert a {散|sàn} „szétválni" szóra emlékeztet; a körtét ({梨|lí}) pedig a {离|lí} „elválni" miatt. A négyes szám ({四|sì} ~ {死|sǐ}) is szerencsétlen.' },
    { title: 'Elhárítás és elfogadás', text: 'Kínában az ajándékot illik először udvariasan elhárítani ({推辞|tuīcí}): „Nem kellett volna, ez túl sok!" — és csak a második-harmadik kínálásra elfogadni. Az ajándékot két kézzel adják és veszik át, és általában nem bontják ki a vendég jelenlétében.' }
  ],
  reading: {
    title: '{去|qù}{刘|Liú}{总|zǒng}{家|jiā}{做|zuò}{客|kè}', titleHu: 'Vendégségben Liu úrnál',
    text: [
      { zh: '{在|zài}{中国|Zhōng·guó}，{去|qù}{别人|bié·rén}{家|jiā}{做|zuò}{客|kè}{很|hěn}{讲究|jiǎng·jiu}{礼物|lǐ·wù}。', hu: 'Kínában, ha valaki vendégségbe megy, nagyon számít, mit visz ajándékba.' },
      { zh: '{安娜|Ān·nà}{本来|běn·lái}{只|zhǐ}{想|xiǎng}{带|dài}{一|yì}{瓶|píng}{酒|jiǔ}，{周杰|Zhōu Jié}{觉得|jué·de}{未免|wèi miǎn}{太|tài}{少|shǎo}，{建议|jiàn yì}{她|tā}{不妨|bù fáng}{再|zài}{买|mǎi}{些|xiē}{点心|diǎn·xin}。', hu: 'Anna eredetileg csak egy üveg bort akart vinni; Zhou Jie azonban kicsit kevesellte, és azt javasolta, vegyen még süteményt is.' },
      { zh: '{刘|Liú}{总|zǒng}{收|shōu}{到|dào}{礼物|lǐ·wù}{以后|yǐ·hòu}{先|xiān}{推辞|tuī cí}{了|le}{一|yí}{下|xià}，{然后|rán·hòu}{才|cái}{高兴|gāo·xìng}{地|de}{收|shōu}{下|xia}{了|le}。', hu: 'Liu úr az ajándékot előbb udvariasan elhárította, aztán örömmel elfogadta.', par: true },
      { zh: '{吃|chī}{饭|fàn}{的|de}{时候|shí·hou}，{刘|Liú}{总|zǒng}{的|de}{太太|tài·tai}{不|bù}{停|tíng}{地|de}{给|gěi}{安娜|Ān·nà}{夹|jiā}{菜|cài}，{显得|xiǎn·de}{非常|fēi·cháng}{热情|rè qíng}。', hu: 'Vacsora közben Liu úr felesége folyton szedett Annának, nagyon szívélyesnek mutatkozott.' },
      { zh: '{安娜|Ān·nà}{觉得|jué·de}，{能|néng}{这样|zhè·yàng}{了解|liǎo·jiě}{中国|Zhōng·guó}{家庭|jiā tíng}，{真|zhēn}{是|shì}{一|yí}{个|ge}{难得|nán dé}{的|de}{机会|jī·huì}。', hu: 'Anna úgy érezte, ritka lehetőség, hogy így megismerhet egy kínai családot.', par: true }
    ],
    words: [ { zh: '{夹菜|jiā cài}', hu: 'pálcikával ételt szed (másnak)' } ],
    questions: [
      { q: 'Mi számít sokat a kínai vendégségben?', a: 'az ajándék', wrong: ['a ruha színe', 'az érkezés ideje', 'a beszélgetés témája'], why: '{很讲究礼物|hěn jiǎngjiu lǐwù}.' },
      { q: 'Mit javasolt Zhou Jie?', a: 'vegyen még süteményt is', wrong: ['ne vigyen semmit', 'vigyen virágot', 'vigyen két üveg bort'], why: '{不妨再买些点心|bùfáng zài mǎi xiē diǎnxin}.' },
      { q: 'Hogyan fogadta Liu úr az ajándékot?', a: 'előbb elhárította, aztán elfogadta', wrong: ['azonnal kibontotta', 'visszaadta', 'meg sem nézte'], why: '{先推辞了一下，然后才高兴地收下了|xiān tuīcí le yíxià, ránhòu cái gāoxìng de shōu xia le}.' },
      { q: 'Mit csinált Liu úr felesége vacsora közben?', a: 'folyton szedett Annának', wrong: ['egész este hallgatott', 'magyarul beszélt', 'korán lefeküdt'], why: '{不停地给安娜夹菜|bù tíng de gěi Ānnà jiā cài}.' }
    ]
  },
  quiz: [
    { q: '„Egy üveg bor azért kicsit kevés."', a: '{一|yì}{瓶|píng}{酒|jiǔ}{未免|wèi miǎn}{少|shǎo}{了|le}{点儿|diǎnr}。', wrong: ['{一|yì}{瓶|píng}{酒|jiǔ}{少|shǎo}{未免|wèi miǎn}{了|le}{点儿|diǎnr}。', '{未免|wèi miǎn}{一|yì}{瓶|píng}{点儿|diǎnr}{酒|jiǔ}{少|shǎo}{了|le}。', '{一|yì}{瓶|píng}{酒|jiǔ}{了|le}{点儿|diǎnr}{少|shǎo}{未免|wèi miǎn}。'], why: 'A + {未免|wèimiǎn} + melléknév + {了点儿|le diǎnr}.', point: 1 },
    { q: 'Mit fejez ki a {未免|wèimiǎn}?', a: 'enyhe bírálatot', wrong: ['erős dicséretet', 'egy feltételt', 'egy időpontot'], why: '„Azért ez kissé túl…".', point: 1 },
    { q: '„Ezt a módszert érdemes kipróbálnod."', a: '{这|zhè}{个|ge}{方法|fāng·fǎ}{你|nǐ}{不妨|bù fáng}{试|shì}{试|shi}。', wrong: ['{这|zhè}{个|ge}{方法|fāng·fǎ}{你|nǐ}{试|shì}{试|shi}{不妨|bù fáng}。', '{不妨|bù fáng}{这|zhè}{个|ge}{你|nǐ}{试|shì}{方法|fāng·fǎ}。', '{这|zhè}{个|ge}{方法|fāng·fǎ}{不妨|bù fáng}{你|nǐ}{不|bú}{试|shì}。'], why: '(A) + {不妨|bùfáng} + ige.', point: 2 },
    { q: 'Milyen javaslat a {不妨|bùfáng}?', a: 'udvarias, könnyed', wrong: ['szigorú parancs', 'tiltás', 'fenyegetés'], why: '„Nem árt, ha…".', point: 2 },
    { q: '„Alig hiszem el."', a: '{我|wǒ}{真|zhēn}{难以|nán yǐ}{相信|xiāng·xìn}。', wrong: ['{我|wǒ}{真|zhēn}{相信|xiāng·xìn}{难以|nán yǐ}。', '{难以|nán yǐ}{我|wǒ}{相信|xiāng·xìn}{真|zhēn}。', '{我|wǒ}{难|nán}{真|zhēn}{以|yǐ}{相信|xiāng·xìn}。'], why: 'A + {难以|nányǐ} + kétszótagú ige.', point: 3 },
    { q: 'Mit jelent: {难以想象|nányǐ xiǎngxiàng}?', a: 'elképzelhetetlen', wrong: ['könnyen elképzelhető', 'szép álom', 'nehéz feladat'], why: '{难以|nányǐ} „nehezen lehet".', point: 3 },
    { q: '„Igazán ritka öröm, hogy eljöttél!"', a: '{你|nǐ}{能|néng}{来|lái}{真|zhēn}{是|shì}{难得|nán dé}！', wrong: ['{你|nǐ}{能|néng}{来|lái}{真|zhēn}{是|shì}{难以|nán yǐ}！', '{难得|nán dé}{你|nǐ}{真|zhēn}{是|shì}{能|néng}{来|lái}！', '{你|nǐ}{难得|nán dé}{能|néng}{真|zhēn}{是|shì}{来|lái}！'], why: '{真是难得|zhēn shì nándé}.', point: 4 },
    { q: 'Mit jelent: {他难得休息一天|tā nándé xiūxi yì tiān}。', a: 'Ritkán pihen egy napot.', wrong: ['Nehezen pihen.', 'Minden nap pihen.', 'Ma nem pihen.'], why: 'Határozóként „ritkán".', point: 4 },
    { q: '„Ebben a kabátban fiatalabbnak látszol."', a: '{穿|chuān}{上|shang}{这|zhè}{件|jiàn}{大衣|dà·yī}，{你|nǐ}{显得|xiǎn·de}{更|gèng}{年轻|nián·qīng}{了|le}。', wrong: ['{穿|chuān}{上|shang}{这|zhè}{件|jiàn}{大衣|dà·yī}，{你|nǐ}{更|gèng}{年轻|nián·qīng}{显得|xiǎn·de}{了|le}。', '{显得|xiǎn·de}{穿|chuān}{上|shang}{你|nǐ}{这|zhè}{件|jiàn}{大衣|dà·yī}{年轻|nián·qīng}。', '{你|nǐ}{显得|xiǎn·de}{穿|chuān}{上|shang}{更|gèng}{这|zhè}{件|jiàn}{大衣|dà·yī}{年轻|nián·qīng}。'], why: 'A + {显得|xiǎnde} + melléknév.', point: 5 },
    { q: 'Mit ír le a {显得|xiǎnde}?', a: 'a keltett hatást', wrong: ['egy biztos tényt', 'egy jövőbeli tervet', 'egy feltételt'], why: '„…-nak tűnik, látszik".', point: 5 },
    { q: 'Mit mondunk szerényen ajándék átadásakor?', a: '{一点儿小心意|yìdiǎnr xiǎo xīnyì}', wrong: ['{这个很贵|zhège hěn guì}', '{快打开|kuài dǎkāi}', '{不客气|bú kèqi}'], why: '„Egy kis figyelmesség".' },
    { q: 'Mit felelünk egy bókra?', a: '{您过奖了|nín guòjiǎng le}', wrong: ['{对，我很好|duì, wǒ hěn hǎo}', '{谢谢，我知道|xièxie, wǒ zhīdào}', '{没关系|méi guānxi}'], why: 'Szerény elhárítás.' },
    { q: 'Mit jelent a {做客|zuò kè}?', a: 'vendégségbe megy', wrong: ['vendéget fogad', 'vendéglőt nyit', 'ételt rendel'], why: '{去刘总家做客|qù Liú zǒng jiā zuò kè}.' },
    { q: 'Miért nem ajándékoznak órát Kínában?', a: 'a szó hangzása miatt', wrong: ['mert túl drága', 'mert régimódi', 'mert tilos'], why: '{送钟|sòng zhōng} ~ {送终|sòng zhōng}.' },
    { q: 'Mit jelent a {点心|diǎnxin}?', a: 'sütemény, nasi', wrong: ['gyümölcs', 'ital', 'virág'], why: '{一盒点心|yì hé diǎnxin} „egy doboz sütemény".' },
    { q: 'Mit jelent: {谢谢您的招待|xièxie nín de zhāodài}。', a: 'Köszönjük a vendéglátást.', wrong: ['Köszönjük a meghívót.', 'Köszönjük az ajándékot.', 'Köszönjük a segítséget.'], why: '{招待|zhāodài} „vendéglátás".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 5 · 20. LECKE — 自从…以来, 不知不觉, 无非, 一辈子, 总而言之
   ════════════════════════════════════════════════════ */
{
  id: 'l90', no: 90, badge: '20', kicker: 'HSK 5 · 20. lecke', label: 'HSK 5 · 20. lecke',
  title: 'Búcsú Sanghajtól — egyszóval: köszönöm!',
  lead: 'Elbúcsúzol: elmondod, mi minden történt azóta, hogy… (自从…以来), hogyan repült el észrevétlenül az idő (不知不觉), kicsinyíted a távolságot (无非), mit őrzöl meg egész életedre (一辈子), és összefoglalsz (总而言之).',
  cando: [
    'Elmondod, mi történt egy időpont óta: 自从…以来，….',
    'Kifejezed, hogy az idő észrevétlenül telt el: 不知不觉….',
    'Kicsinyítesz, megnyugtatsz: 无非….',
    'Egész életre szóló dologról beszélsz (一辈子), és összefoglalsz (总而言之).'
  ],
  intro: [
    'A magyar–kínai projekt sikeres lett, és a cég európai irodát nyit Budapesten — Annát kérik fel a vezetésére. Az utolsó sanghaji héten a kollégák és a barátok búcsúvacsorát rendeznek neki.',
    'Ez a HSK 5 utolsó leckéje. A búcsú és a visszatekintés nyelvével zárul — és talán te is visszagondolsz arra, honnan indultál: a pinyintől és a négy tónustól idáig.'
  ],
  dialogue: {
    title: 'Búcsúvacsora',
    scene: 'Péntek este egy sanghaji étteremben. Chen igazgató, Anna, Zhou Jie és Lin Jing.',
    lines: [
      { who: 'Chen', zh: '{自从|zì cóng}{安娜|Ān·nà}{来|lái}{公司|gōng·sī}{以来|yǐ lái}，{我们|wǒ·men}{和|hé}{匈牙利|Xiōng·yá·lì}{的|de}{合作|hé zuò}{越来越|yuè lái yuè}{多|duō}。{下|xià}{个|ge}{月|yuè}{她|tā}{就|jiù}{要|yào}{去|qù}{布达佩斯|Bù·dá·pèi·sī}{负责|fù zé}{欧洲|Ōu·zhōu}{办公室|bàn gōng shì}{了|le}。', hu: 'Amióta Anna a céghez jött, egyre többet dolgozunk együtt Magyarországgal. Jövő hónaptól ő vezeti Budapesten az európai irodát.' },
      { who: 'Anna', zh: '{不知不觉|bù zhī bù jué}，{我|wǒ}{在|zài}{中国|Zhōng·guó}{已经|yǐ·jīng}{四|sì}{年|nián}{了|le}。{说|shuō}{实话|shí huà}，{我|wǒ}{真|zhēn}{舍|shě}{不|bu}{得|de}{大家|dà·jiā}。', hu: 'Észre sem vettem, és már négy éve vagyok Kínában. Őszintén szólva nagyon nehéz itthagynom mindenkit.' },
      { who: 'Zhou Jie', zh: '{我们|wǒ·men}{会|huì}{想|xiǎng}{你|nǐ}{的|de}！{你|nǐ}{走|zǒu}{了|le}{以后|yǐ·hòu}，{谁|shéi}{带|dài}{我们|wǒ·men}{骑|qí}{车|chē}{上|shàng}{班|bān}{啊|a}？', hu: 'Hiányozni fogsz! Ha elmész, ki visz minket biciklivel dolgozni?' },
      { who: 'Lin Jing', zh: '{别|bié}{难过|nán guò}，{现在|xiàn·zài}{交通|jiāo·tōng}{这么|zhè·me}{方便|fāng·biàn}，{坐|zuò}{飞机|fēi·jī}{无非|wú fēi}{十|shí}{几|jǐ}{个|ge}{小时|xiǎo·shí}，{我们|wǒ·men}{随时|suí shí}{可以|kě·yǐ}{去|qù}{看|kàn}{你|nǐ}。', hu: 'Ne szomorkodj, ma már olyan könnyű utazni: repülővel mindössze tíz-egynéhány óra, bármikor meglátogathatunk.' },
      { who: 'Anna', zh: '{对|duì}！{在|zài}{中国|Zhōng·guó}{的|de}{这|zhè}{四|sì}{年|nián}，{我|wǒ}{会|huì}{记|jì}{一辈子|yí bèi·zi}。', hu: 'Úgy van! Ezt a négy évet Kínában egész életemben nem felejtem el.' },
      { who: 'Anna', zh: '{总而言之|zǒng ér yán zhī}，{谢谢|xiè·xie}{你们|nǐ·men}！{欢迎|huān·yíng}{你们|nǐ·men}{来|lái}{匈牙利|Xiōng·yá·lì}，{我|wǒ}{请|qǐng}{你们|nǐ·men}{吃|chī}{匈牙利|Xiōng·yá·lì}{菜|cài}！', hu: 'Egyszóval: köszönöm nektek! Gyertek el Magyarországra, meghívlak benneteket egy magyar vacsorára!' },
      { who: 'Chen', zh: '{来|lái}，{大家|dà·jiā}{举|jǔ}{杯|bēi}！{祝|zhù}{安娜|Ān·nà}{一路|yí lù}{顺风|shùn fēng}，{前程|qián chéng}{似锦|sì jǐn}！', hu: 'Gyerünk, emeljük poharunkat! Jó utat Annának, és fényes jövőt!' }
    ],
    notes: [
      'A {舍不得|shěbude} „nehezére esik megválni" a HSK 3 utolsó leckéjéből ismerős — Anna akkor Pekingtől búcsúzott.',
      'Az {一路顺风|yílù shùnfēng} „jó utat (kedvező szelet)", a {前程似锦|qiánchéng sì jǐn} „fényes jövőt (mint a selyemhímzés)" — búcsúzáskor mondott jókívánságok.',
      'A {举杯|jǔ bēi} „poharat emel", koccintás előtt.'
    ]
  },
  points: [
    {
      title: '{自从|zìcóng} … {以来|yǐlái}', sub: 'amióta …, azóta',
      pattern: '{自从|zì cóng} + esemény / időpont + ({以来|yǐ lái} / {以后|yǐ·hòu})，…',
      body: 'Az {自从|zìcóng} egy múltbeli kiindulópontot ad meg, és a mondat azt mondja el, <b>mi történt azóta</b>: {自从安娜来公司以来，我们的合作越来越多|zìcóng Ānnà lái gōngsī yǐlái, wǒmen de hézuò yuè lái yuè duō} „amióta Anna a céghez jött, egyre többet dolgozunk együtt". Csak múltbeli kiindulópontra használjuk; a {以来|yǐlái} írottabb, a {以后|yǐhòu} beszéltebb.',
      examples: [
        { zh: '{自从|zì cóng}{安娜|Ān·nà}{来|lái}{公司|gōng·sī}{以来|yǐ lái}，{我们|wǒ·men}{的|de}{合作|hé zuò}{越来越|yuè lái yuè}{多|duō}。', hu: 'Amióta Anna a céghez jött, egyre többet dolgozunk együtt.' },
        { zh: '{自从|zì cóng}{学|xué}{了|le}{书法|shū fǎ}{以后|yǐ·hòu}，{我|wǒ}{的|de}{字|zì}{好看|hǎo kàn}{多|duō}{了|le}。', hu: 'Amióta kalligráfiát tanulok, sokkal szebb az írásom.' }
      ],
      mistakes: [
        { bad: '{自从|zì cóng}{明年|míng·nián}{以来|yǐ lái}，{我|wǒ}{要|yào}{在|zài}{布达佩斯|Bù·dá·pèi·sī}{工作|gōng·zuò}。', good: '{从|cóng}{明年|míng·nián}{起|qǐ}，{我|wǒ}{要|yào}{在|zài}{布达佩斯|Bù·dá·pèi·sī}{工作|gōng·zuò}。', why: 'Az {自从|zìcóng} csak múltbeli kiindulópontot jelöl; jövőre {从|cóng}…{起|qǐ} kell.' }
      ]
    },
    {
      title: '{不知不觉|bù zhī bù jué}', sub: 'észrevétlenül, mire észbe kapunk',
      pattern: '{不知不觉|bù zhī bù jué}，… · A + {不知不觉|bù zhī bù jué}{地|de} + ige',
      body: 'Szó szerint „nem tudva, nem érezve": valami <b>észrevétlenül</b> történik, és csak utólag döbbenünk rá: {不知不觉，我在中国已经四年了|bù zhī bù jué, wǒ zài Zhōngguó yǐjīng sì nián le} „észre sem vettem, és már négy éve vagyok Kínában", {聊着聊着，不知不觉天就黑了|liáozhe liáozhe, bù zhī bù jué tiān jiù hēi le} „beszélgettünk, és mire észbe kaptunk, besötétedett".',
      examples: [
        { zh: '{不知不觉|bù zhī bù jué}，{我|wǒ}{在|zài}{中国|Zhōng·guó}{已经|yǐ·jīng}{四|sì}{年|nián}{了|le}。', hu: 'Észre sem vettem, és már négy éve vagyok Kínában.' },
        { zh: '{我们|wǒ·men}{聊|liáo}{着|zhe}{聊|liáo}{着|zhe}，{不知不觉|bù zhī bù jué}{天|tiān}{就|jiù}{黑|hēi}{了|le}。', hu: 'Beszélgettünk, és mire észbe kaptunk, besötétedett.' }
      ]
    },
    {
      title: '{无非|wúfēi}', sub: 'csupán, nem más, mint',
      pattern: 'A + {无非|wú fēi} + ({是|shì}) + B',
      body: 'A {无非|wúfēi} <b>kicsinyít</b>: „nem más, mint, csupán" — azt sugallja, hogy a dolog nem olyan nagy vagy bonyolult: {坐飞机无非十几个小时|zuò fēijī wúfēi shí jǐ ge xiǎoshí} „repülővel mindössze tíz-egynéhány óra", {他说的无非是这些|tā shuō de wúfēi shì zhèxiē} „amit mond, az csupán ennyi". Közel áll a HSK 5 10. leckéjében tanult {只不过|zhǐbúguò}-hoz, de írottabb.',
      examples: [
        { zh: '{坐|zuò}{飞机|fēi·jī}{无非|wú fēi}{十|shí}{几|jǐ}{个|ge}{小时|xiǎo·shí}，{我们|wǒ·men}{随时|suí shí}{可以|kě·yǐ}{去|qù}{看|kàn}{你|nǐ}。', hu: 'Repülővel mindössze tíz-egynéhány óra, bármikor meglátogathatunk.' },
        { zh: '{大家|dà·jiā}{担心|dān xīn}{的|de}{无非|wú fēi}{是|shì}{时间|shí·jiān}{不|bú}{够|gòu}。', hu: 'Mindenki csupán amiatt aggódik, hogy nem lesz elég idő.' }
      ]
    },
    {
      title: '{一辈子|yíbèizi}', sub: 'egész életében, egy életen át',
      pattern: 'A + ({会|huì}) + ige + {一辈子|yí bèi·zi} · {一辈子|yí bèi·zi} + {都|dōu} + …',
      body: 'Az {一辈子|yíbèizi} „egy élet": időtartamként az ige után áll — {我会记一辈子|wǒ huì jì yíbèizi} „egész életemben emlékezni fogok rá" —, vagy az ige elé kerül {都|dōu}-val: {他一辈子都在农村当老师|tā yíbèizi dōu zài nóngcūn dāng lǎoshī} „egész életében falun tanított". Beszélt nyelvi; írott párja a {一生|yìshēng}.',
      examples: [
        { zh: '{在|zài}{中国|Zhōng·guó}{的|de}{这|zhè}{四|sì}{年|nián}，{我|wǒ}{会|huì}{记|jì}{一辈子|yí bèi·zi}。', hu: 'Ezt a négy évet Kínában egész életemben nem felejtem el.' },
        { zh: '{我|wǒ}{爷爷|yé·ye}{一辈子|yí bèi·zi}{都|dōu}{住|zhù}{在|zài}{这|zhè}{个|ge}{小|xiǎo}{城|chéng}{里|li}。', hu: 'A nagyapám egész életében ebben a kisvárosban élt.' }
      ]
    },
    {
      title: '{总而言之|zǒng ér yán zhī}', sub: 'egyszóval, mindent összevetve',
      pattern: '(felsorolás, érvek)，{总而言之|zǒng ér yán zhī}，+ összegzés',
      body: 'Az {总而言之|zǒng ér yán zhī} szó szerint „összegezve és kimondva": egy beszéd, írás vagy felsorolás végén <b>összefoglal</b>. {总而言之，谢谢你们|zǒng ér yán zhī, xièxie nǐmen} „egyszóval: köszönöm nektek". Választékosabb, mint a HSK 4-ben tanult {总的来说|zǒng de lái shuō}; rövid párja a {总之|zǒngzhī}.',
      tables: [
        { caption: 'Összegezve',
          head: ['', 'Stílus', 'Példa'],
          rows: [
            ['{总的来说|zǒng de lái shuō}', 'semleges, beszélt', '{总的来说|zǒng de lái shuō}，{很|hěn}{不错|bú cuò}'],
            ['{总之|zǒng zhī}', 'rövid, tömör', '{总之|zǒng zhī}，{我|wǒ}{同意|tóng yì}'],
            ['{总而言之|zǒng ér yán zhī}', 'választékos, ünnepélyes', '{总而言之|zǒng ér yán zhī}，{谢谢|xiè·xie}{大家|dà·jiā}']
          ] }
      ],
      examples: [
        { zh: '{总而言之|zǒng ér yán zhī}，{谢谢|xiè·xie}{你们|nǐ·men}{这|zhè}{四|sì}{年|nián}{的|de}{帮助|bāng·zhù}！', hu: 'Egyszóval: köszönöm nektek ezt a négy év segítséget!' },
        { zh: '{总而言之|zǒng ér yán zhī}，{学|xué}{语言|yǔ yán}{没有|méi·yǒu}{捷径|jié jìng}，{只有|zhǐ yǒu}{坚持|jiān·chí}。', hu: 'Mindent összevetve: a nyelvtanulásnak nincs rövidebb útja, csak a kitartás.' }
      ]
    }
  ],
  phrases: [
    { zh: '{一路|yí lù}{顺风|shùn fēng}！', hu: 'Jó utat!' },
    { zh: '{前程|qián chéng}{似锦|sì jǐn}！', hu: 'Fényes jövőt!' },
    { zh: '{后会有期|hòu huì yǒu qī}！', hu: 'Viszontlátásra, egyszer még találkozunk!' },
    { zh: '{常|cháng}{联系|lián·xì}，{别|bié}{忘|wàng}{了|le}{我们|wǒ·men}！', hu: 'Tartsuk a kapcsolatot, ne felejts el minket!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{自从|zì cóng}', pinyin: 'zìcóng', hu: 'amióta' },
        { zh: '{以来|yǐ lái}', pinyin: 'yǐlái', hu: 'óta' },
        { zh: '{不知不觉|bù zhī bù jué}', pinyin: 'bù zhī bù jué', hu: 'észrevétlenül' },
        { zh: '{无非|wú fēi}', pinyin: 'wúfēi', hu: 'csupán, nem más, mint' },
        { zh: '{总而言之|zǒng ér yán zhī}', pinyin: 'zǒng ér yán zhī', hu: 'egyszóval, összegezve' },
        { zh: '{欢送|huān sòng}', pinyin: 'huānsòng', hu: 'búcsúztat (ünnepélyesen)' },
        { zh: '{告别|gào bié}', pinyin: 'gàobié', hu: 'elbúcsúzik' },
        { zh: '{留念|liú niàn}', pinyin: 'liúniàn', hu: 'emlékül megtart' },
        { zh: '{珍惜|zhēn xī}', pinyin: 'zhēnxī', hu: 'megbecsül, nagyra tart' },
        { zh: '{缘分|yuán·fèn}', pinyin: 'yuánfèn', hu: 'sorsszerű találkozás, „sors"' },
        { zh: '{前程|qián chéng}', pinyin: 'qiánchéng', hu: 'jövő, pálya' },
        { zh: '{举杯|jǔ bēi}', pinyin: 'jǔ bēi', hu: 'poharat emel' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{一路顺风|yí lù shùn fēng}', pinyin: 'yílù shùnfēng', hu: 'jó utat' },
        { zh: '{前程似锦|qián chéng sì jǐn}', pinyin: 'qiánchéng sì jǐn', hu: 'fényes jövőt' },
        { zh: '{后会有期|hòu huì yǒu qī}', pinyin: 'hòu huì yǒu qī', hu: 'még találkozunk' },
        { zh: '{捷径|jié jìng}', pinyin: 'jiéjìng', hu: 'rövidebb út' }
      ] }
  ],
  culture: [
    { title: 'Búcsúvacsora', text: 'Kínában annak, aki hosszabb időre elutazik, búcsúvacsorát rendeznek ({饯行|jiànxíng}): a barátok, kollégák jókívánságokat mondanak, és többször is koccintanak. Az utolsó pohárnál gyakran elhangzik: {后会有期|hòu huì yǒu qī} „egyszer még találkozunk".' },
    { title: 'Sors szőtte kapcsolat', text: 'A {缘分|yuánfèn} a kínai gondolkodás egyik kedves fogalma: az a megmagyarázhatatlan „sors", amely két embert összehoz. Ha egy barátság különösen szerencsés véletlenből született, azt mondják: {我们有缘分|wǒmen yǒu yuánfèn} „nekünk a sors rendelte, hogy találkozzunk".' }
  ],
  reading: {
    title: '{安娜|Ān·nà}{的|de}{信|xìn}', titleHu: 'Anna levele',
    text: [
      { zh: '{亲爱|qīn ài}{的|de}{朋友|péng·you}{们|men}：{自从|zì cóng}{四|sì}{年|nián}{前|qián}{来|lái}{到|dào}{中国|Zhōng·guó}{以来|yǐ lái}，{我|wǒ}{的|de}{生活|shēng·huó}{发生|fā shēng}{了|le}{很|hěn}{大|dà}{的|de}{变化|biàn·huà}。', hu: 'Kedves barátaim! Amióta négy éve Kínába jöttem, nagyot változott az életem.' },
      { zh: '{刚|gāng}{来|lái}{的|de}{时候|shí·hou}，{我|wǒ}{只|zhǐ}{会|huì}{说|shuō}“{你好|nǐ hǎo}”{和|hé}“{谢谢|xiè·xie}”；{不知不觉|bù zhī bù jué}，{我|wǒ}{已经|yǐ·jīng}{能|néng}{用|yòng}{中文|Zhōng·wén}{写|xiě}{这|zhè}{封|fēng}{信|xìn}{了|le}。', hu: 'Amikor megérkeztem, csak annyit tudtam mondani: „szia" és „köszönöm"; és észre sem vettem, már kínaiul írom ezt a levelet.', par: true },
      { zh: '{学|xué}{汉语|Hàn·yǔ}{的|de}{秘诀|mì jué}{无非|wú fēi}{是|shì}{多|duō}{听|tīng}、{多|duō}{说|shuō}、{不|bú}{怕|pà}{犯|fàn}{错|cuò}。', hu: 'A kínaitanulás titka nem más, mint sokat hallgatni, sokat beszélni, és nem félni a hibáktól.' },
      { zh: '{在|zài}{中国|Zhōng·guó}{认识|rèn·shi}{你们|nǐ·men}{是|shì}{我|wǒ}{的|de}{缘分|yuán·fèn}，{这|zhè}{份|fèn}{友谊|yǒu yì}{我|wǒ}{会|huì}{珍惜|zhēn xī}{一辈子|yí bèi·zi}。', hu: 'A sors ajándéka, hogy Kínában megismertelek benneteket; ezt a barátságot egész életemben becsben tartom.', par: true },
      { zh: '{总而言之|zǒng ér yán zhī}，{这|zhè}{不|bú}{是|shì}{结束|jié shù}，{而|ér}{是|shì}{新|xīn}{的|de}{开始|kāi·shǐ}。{我们|wǒ·men}{布达佩斯|Bù·dá·pèi·sī}{见|jiàn}！', hu: 'Egyszóval: ez nem a vég, hanem egy új kezdet. Találkozunk Budapesten!', par: true }
    ],
    words: [ { zh: '{秘诀|mì jué}', hu: 'titok (a siker titka)' } ],
    questions: [
      { q: 'Mióta van Anna Kínában?', a: 'négy éve', wrong: ['egy éve', 'két éve', 'tíz éve'], why: '{自从四年前来到中国以来|zìcóng sì nián qián lái dào Zhōngguó yǐlái}.' },
      { q: 'Mit tudott mondani Anna, amikor megérkezett?', a: 'csak „szia" és „köszönöm"', wrong: ['már folyékonyan beszélt', 'semmit', 'csak a nevét'], why: '{只会说“你好”和“谢谢”|zhǐ huì shuō „nǐ hǎo" hé „xièxie"}.' },
      { q: 'Mi a kínaitanulás titka Anna szerint?', a: 'sokat hallgatni, beszélni, és nem félni a hibáktól', wrong: ['sok nyelvtant tanulni', 'csak írásjegyeket másolni', 'drága tanárt fogadni'], why: '{无非是多听、多说、不怕犯错|wúfēi shì duō tīng, duō shuō, bú pà fàn cuò}.' },
      { q: 'Hogyan zárja Anna a levelét?', a: 'ez nem vég, hanem új kezdet', wrong: ['soha többé nem jön vissza', 'nem szeretett Kínában élni', 'most abbahagyja a tanulást'], why: '{这不是结束，而是新的开始|zhè bú shì jiéshù, ér shì xīn de kāishǐ}.' }
    ]
  },
  quiz: [
    { q: '„Amióta Anna a céghez jött, egyre többet dolgozunk együtt."', a: '{自从|zì cóng}{安娜|Ān·nà}{来|lái}{公司|gōng·sī}{以来|yǐ lái}，{我们|wǒ·men}{的|de}{合作|hé zuò}{越来越|yuè lái yuè}{多|duō}。', wrong: ['{以来|yǐ lái}{安娜|Ān·nà}{来|lái}{公司|gōng·sī}{自从|zì cóng}，{我们|wǒ·men}{的|de}{合作|hé zuò}{越来越|yuè lái yuè}{多|duō}。', '{自从|zì cóng}{以来|yǐ lái}{安娜|Ān·nà}{来|lái}{公司|gōng·sī}，{越来越|yuè lái yuè}{多|duō}{我们|wǒ·men}{的|de}{合作|hé zuò}。', '{安娜|Ān·nà}{自从|zì cóng}{公司|gōng·sī}{来|lái}，{以来|yǐ lái}{合作|hé zuò}{越来越|yuè lái yuè}{我们|wǒ·men}{多|duō}。'], why: '{自从|zìcóng} + esemény + {以来|yǐlái}, ….', point: 1 },
    { q: 'Melyik mondat helyes?', a: '{从|cóng}{明年|míng·nián}{起|qǐ}，{我|wǒ}{要|yào}{在|zài}{布达佩斯|Bù·dá·pèi·sī}{工作|gōng·zuò}。', wrong: ['{自从|zì cóng}{明年|míng·nián}{以来|yǐ lái}，{我|wǒ}{要|yào}{在|zài}{布达佩斯|Bù·dá·pèi·sī}{工作|gōng·zuò}。', '{自从|zì cóng}{明年|míng·nián}{起|qǐ}，{我|wǒ}{要|yào}{在|zài}{布达佩斯|Bù·dá·pèi·sī}{工作|gōng·zuò}。', '{明年|míng·nián}{自从|zì cóng}，{我|wǒ}{在|zài}{布达佩斯|Bù·dá·pèi·sī}{要|yào}{工作|gōng·zuò}。'], why: 'Az {自从|zìcóng} csak múltra; jövőre {从|cóng}…{起|qǐ}.', point: 1 },
    { q: '„Észre sem vettem, és már négy éve vagyok Kínában."', a: '{不知不觉|bù zhī bù jué}，{我|wǒ}{在|zài}{中国|Zhōng·guó}{已经|yǐ·jīng}{四|sì}{年|nián}{了|le}。', wrong: ['{我|wǒ}{在|zài}{中国|Zhōng·guó}{已经|yǐ·jīng}{不知不觉|bù zhī bù jué}{了|le}{四|sì}{年|nián}。', '{不知|bù zhī}{我|wǒ}{在|zài}{中国|Zhōng·guó}{不觉|bù jué}{已经|yǐ·jīng}{四|sì}{年|nián}。', '{我|wǒ}{不知不觉|bù zhī bù jué}{四|sì}{年|nián}{在|zài}{中国|Zhōng·guó}{已经|yǐ·jīng}{了|le}{吗|ma}。'], why: '{不知不觉|bù zhī bù jué}, ….', point: 2 },
    { q: 'Mit jelent a {不知不觉|bù zhī bù jué}?', a: 'észrevétlenül', wrong: ['tudatosan', 'szándékosan', 'nagy nehezen'], why: '„Nem tudva, nem érezve".', point: 2 },
    { q: '„Repülővel mindössze tíz-egynéhány óra."', a: '{坐|zuò}{飞机|fēi·jī}{无非|wú fēi}{十|shí}{几|jǐ}{个|ge}{小时|xiǎo·shí}。', wrong: ['{坐|zuò}{飞机|fēi·jī}{十|shí}{几|jǐ}{个|ge}{小时|xiǎo·shí}{无非|wú fēi}。', '{无非|wú fēi}{坐|zuò}{十|shí}{几|jǐ}{飞机|fēi·jī}{个|ge}{小时|xiǎo·shí}。', '{坐|zuò}{无非|wú fēi}{飞机|fēi·jī}{个|ge}{十|shí}{几|jǐ}{小时|xiǎo·shí}。'], why: 'A + {无非|wúfēi} + B.', point: 3 },
    { q: 'Mit tesz az {无非|wúfēi}?', a: 'kicsinyít', wrong: ['nagyít', 'tagad', 'kérdez'], why: '„Csupán, nem más, mint".', point: 3 },
    { q: '„Ezt a négy évet egész életemben nem felejtem el."', a: '{这|zhè}{四|sì}{年|nián}{我|wǒ}{会|huì}{记|jì}{一辈子|yí bèi·zi}。', wrong: ['{这|zhè}{四|sì}{年|nián}{我|wǒ}{一辈子|yí bèi·zi}{会|huì}{记|jì}{了|le}{吗|ma}。', '{一辈子|yí bèi·zi}{这|zhè}{四|sì}{年|nián}{我|wǒ}{记|jì}{会|huì}。', '{这|zhè}{四|sì}{年|nián}{我|wǒ}{记|jì}{会|huì}{一辈子|yí bèi·zi}。'], why: 'Ige + {一辈子|yíbèizi} (időtartam).', point: 4 },
    { q: 'Melyik az {一辈子|yíbèizi} írott párja?', a: '{一生|yìshēng}', wrong: ['{一下子|yíxiàzi}', '{一会儿|yíhuìr}', '{一直|yìzhí}'], why: 'Mindkettő „egész élet".', point: 4 },
    { q: '„Egyszóval: köszönöm nektek!" (ünnepélyes)', a: '{总而言之|zǒng ér yán zhī}，{谢谢|xiè·xie}{你们|nǐ·men}！', wrong: ['{总而言之|zǒng ér yán zhī}{你们|nǐ·men}，{谢谢|xiè·xie}{了|le}{吗|ma}！', '{谢谢|xiè·xie}{总而言之|zǒng ér yán zhī}{你们|nǐ·men}！', '{总|zǒng}{而|ér}{你们|nǐ·men}{言|yán}{之|zhī}{谢谢|xiè·xie}！'], why: '{总而言之|zǒng ér yán zhī}, + összegzés.', point: 5 },
    { q: 'Melyik a legünnepélyesebb összegzés?', a: '{总而言之|zǒng ér yán zhī}', wrong: ['{总的来说|zǒng de lái shuō}', '{总之|zǒngzhī}', '{反正|fǎnzhèng}'], why: 'Választékos, ünnepélyes.', point: 5 },
    { q: 'Mit jelent: {一路顺风|yílù shùnfēng}！', a: 'Jó utat!', wrong: ['Jó étvágyat!', 'Boldog új évet!', 'Gyógyulj meg!'], why: 'Búcsúzáskor mondjuk.' },
    { q: 'Mit jelent a {缘分|yuánfèn}?', a: 'sorsszerű találkozás', wrong: ['rokonság', 'szerencsejáték', 'üzleti szerződés'], why: '{我们有缘分|wǒmen yǒu yuánfèn}.' },
    { q: 'Mit jelent a {珍惜|zhēnxī}?', a: 'megbecsül', wrong: ['elfelejt', 'elveszít', 'elad'], why: '{珍惜友谊|zhēnxī yǒuyì} „becsben tartja a barátságot".' },
    { q: 'Mit jelent: {后会有期|hòu huì yǒu qī}！', a: 'Egyszer még találkozunk!', wrong: ['Soha többé!', 'Siess vissza!', 'Késő van már!'], why: 'Búcsúzó jókívánság.' },
    { q: 'Mit jelent a {告别|gàobié}?', a: 'elbúcsúzik', wrong: ['üdvözöl', 'meghív', 'bemutatkozik'], why: '{告别会|gàobié huì} „búcsúest".' },
    { q: 'Mit jelent: {这不是结束，而是新的开始|zhè bú shì jiéshù, ér shì xīn de kāishǐ}。', a: 'Ez nem a vég, hanem egy új kezdet.', wrong: ['Ez a vég, nincs tovább.', 'Még nem kezdtük el.', 'Ez se nem vég, se nem kezdet.'], why: '{不是|bú shì}…{而是|ér shì}… (HSK 3).' }
  ]
}

);
