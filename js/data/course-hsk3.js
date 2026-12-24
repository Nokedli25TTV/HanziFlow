/* ====================================================
   HANZIFLOW — a HSK 3 leckéi (l31–l50)
   ----------------------------------------------------
   A leckék sémája és a jelölés: js/course.js. Csak akkor töltődik be, ha a szint kell (HanziFlowCourse.need).
   🔴 A lecke `id`-je és a quiz tömb sorrendje azonosító: új kérdés csak a tömb végére.
   ==================================================== */

HANZIFLOW_COURSE.push(

/* ════════════════════════════════════════════════════
   HSK 3 · 1. LECKE — 打算, 还是 / 或者, 一边…一边…, 先…然后…, …以前 / …以后
   ════════════════════════════════════════════════════ */
{
  id: 'l31', no: 31, badge: '1', kicker: 'HSK 3 · 1. lecke', label: 'HSK 3 · 1. lecke',
  title: 'Új félév, új tervek',
  lead: 'Terveidről beszélsz (我打算…), választási kérdést teszel fel (A 还是 B？), két egyidejű cselekvést kötsz össze (一边…一边…), sorrendet adsz (先…然后…), és időbeli mellékmondatot alkotsz (毕业以后, 来中国以前).',
  cando: [
    'Elmondod a terveidet: 打算 + ige.',
    'Választást kérdezel (还是) és lehetőségeket sorolsz (或者).',
    'Két egyszerre végzett cselekvést kötsz össze: 一边…一边….',
    'Sorrendet adsz (先…然后…), és „mielőtt / miután" mellékmondatot mondasz: …以前, …以后.'
  ],
  intro: [
    'Üdv a HSK 3-ban! Anna a téli szünet után visszatért Pekingbe a második évére. Ebben a félévben már nemcsak tanulni akar, hanem gyakornoki munkát is keres. Wang Ming nyáron végez az egyetemen, ő is tervez.',
    'A HSK 3-ban a mondatok hosszabbak lesznek: két tagmondatot kötsz össze, sorrendet, időt, feltételt fejezel ki. Az első lecke a tervezés nyelve: {打算|dǎsuàn}, {还是|háishi}, {一边|yìbiān} … {一边|yìbiān} …, {先|xiān} … {然后|ránhòu} ….'
  ],
  dialogue: {
    title: 'Tervek a menzán',
    scene: 'Az új félév első napja. Anna és Wang Ming a menzán ebédelnek.',
    lines: [
      { who: 'Wang Ming', zh: '{安娜|Ān·nà}，{欢迎|huān·yíng}{回|huí}{来|lai}！{这|zhè}{个|ge}{学期|xué·qī}{你|nǐ}{有|yǒu}{什么|shén·me}{打算|dǎ·suàn}？', hu: 'Anna, üdv újra itt! Mik a terveid erre a félévre?' },
      { who: 'Anna', zh: '{我|wǒ}{打算|dǎ·suàn}{一边|yì·biān}{上|shàng}{课|kè}，{一边|yì·biān}{找|zhǎo}{一|yí}{个|ge}{实习|shí·xí}{的|de}{工作|gōng·zuò}。', hu: 'Azt tervezem, hogy az órák mellett gyakornoki munkát keresek.' },
      { who: 'Wang Ming', zh: '{你|nǐ}{想|xiǎng}{在|zài}{中国|Zhōng·guó}{公司|gōng·sī}{实习|shí·xí}{还是|hái·shi}{在|zài}{外国|wài·guó}{公司|gōng·sī}{实习|shí·xí}？', hu: 'Kínai cégnél szeretnél gyakorlatot, vagy külföldinél?' },
      { who: 'Anna', zh: '{中国|Zhōng·guó}{公司|gōng·sī}{或者|huò·zhě}{外国|wài·guó}{公司|gōng·sī}{都|dōu}{行|xíng}。{你|nǐ}{呢|ne}？{毕业|bì yè}{以后|yǐ·hòu}{你|nǐ}{打算|dǎ·suàn}{做|zuò}{什么|shén·me}？', hu: 'Kínai vagy külföldi cég, mindkettő jó. És te? Mit tervezel a diploma után?' },
      { who: 'Wang Ming', zh: '{我|wǒ}{打算|dǎ·suàn}{先|xiān}{工作|gōng·zuò}{两|liǎng}{年|nián}，{然后|rán·hòu}{去|qù}{国外|guó·wài}{读|dú}{研究生|yán·jiū·shēng}。', hu: 'Azt tervezem, hogy először két évig dolgozom, aztán külföldön mesterképzésre megyek.' },
      { who: 'Anna', zh: '{去|qù}{哪儿|nǎr}？{美国|Měi·guó}{还是|hái·shi}{欧洲|Ōu·zhōu}？', hu: 'Hová? Amerikába vagy Európába?' },
      { who: 'Wang Ming', zh: '{还|hái}{没|méi}{想|xiǎng}{好|hǎo}{呢|ne}。{来|lái}，{我们|wǒ·men}{一边|yì·biān}{吃|chī}{一边|yì·biān}{聊|liáo}{吧|ba}。', hu: 'Még nem döntöttem el. Gyere, együnk, és közben beszélgessünk.' }
    ],
    notes: [
      'A {学期|xuéqī} „félév", a {实习|shíxí} „szakmai gyakorlat, gyakornokoskodni", a {公司|gōngsī} „cég".',
      'A {毕业|bì yè} „végez (iskolát), diplomát szerez"; a {研究生|yánjiūshēng} „mesterszakos hallgató", {读研究生|dú yánjiūshēng} „mesterképzésen tanul".',
      'A {想好|xiǎnghǎo} „végiggondol, eldönt": eredménykiegészítő (HSK 2 9. lecke).'
    ]
  },
  points: [
    {
      title: '{打算|dǎsuàn}', sub: 'tervez, szándékozik',
      pattern: 'A + {打算|dǎ·suàn} + ige · {有|yǒu}{什么|shén·me}{打算|dǎ·suàn}？',
      body: 'A {打算|dǎsuàn} igeként „tervez, szándékozik": {我打算夏天去旅游|wǒ dǎsuàn xiàtiān qù lǚyóu} „nyáron utazni tervezek". Főnévként „terv": {你有什么打算|nǐ yǒu shénme dǎsuàn}？ „Mik a terveid?" Közelebbi, határozottabb terv a {准备|zhǔnbèi} „készül (valamire)", a puszta vágy a {想|xiǎng}.',
      tables: [
        { caption: 'Mennyire biztos?',
          head: ['Szó', 'Jelentés', 'Példa'],
          rows: [
            ['{想|xiǎng}', 'szeretne', '{我|wǒ}{想|xiǎng}{去|qù}{美国|Měi·guó}。'],
            ['{打算|dǎ·suàn}', 'tervezi', '{我|wǒ}{打算|dǎ·suàn}{明年|míng·nián}{去|qù}。'],
            ['{准备|zhǔn·bèi}', 'készül rá', '{我|wǒ}{准备|zhǔn·bèi}{下|xià}{个|ge}{月|yuè}{去|qù}。'],
            ['{要|yào}', 'el fog', '{我|wǒ}{明天|míng·tiān}{要|yào}{走|zǒu}{了|le}。']
          ] }
      ],
      examples: [
        { zh: '{这|zhè}{个|ge}{学期|xué·qī}{你|nǐ}{有|yǒu}{什么|shén·me}{打算|dǎ·suàn}？', hu: 'Mik a terveid erre a félévre?' },
        { zh: '{我|wǒ}{打算|dǎ·suàn}{夏天|xià·tiān}{去|qù}{云南|Yún·nán}{旅游|lǚ·yóu}。', hu: 'Nyáron Jünnanba tervezek utazni.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{夏天|xià·tiān}{去|qù}{旅游|lǚ·yóu}{打算|dǎ·suàn}。', good: '{我|wǒ}{打算|dǎ·suàn}{夏天|xià·tiān}{去|qù}{旅游|lǚ·yóu}。', why: 'A {打算|dǎsuàn} az egész terv elé kerül.' }
      ]
    },
    {
      title: '{还是|háishi} · {或者|huòzhě}', sub: 'vagy — kérdésben és állításban',
      pattern: 'A {还是|hái·shi} B？ · A {或者|huò·zhě} B',
      body: 'A magyar „vagy" két kínai szónak felel meg. <b>Kérdésben</b>, ha választást vársz: {还是|háishi}: {你喝茶还是喝咖啡|nǐ hē chá háishi hē kāfēi}？ „Teát iszol vagy kávét?" — ilyenkor nincs {吗|ma}. <b>Állításban</b>, ha lehetőségeket sorolsz: {或者|huòzhě}: {茶或者咖啡都可以|chá huòzhě kāfēi dōu kěyǐ} „tea vagy kávé, mindegy".',
      more: [
        'A {还是|háishi} után az ige megismétlődhet: {你去还是我去|nǐ qù háishi wǒ qù}？ „Te mész, vagy én?"',
        'A {还是|háishi}-nak más jelentése is van: „inkább" ({还是你去吧|háishi nǐ qù ba} „inkább menj te") — ezt a HSK 3 10. leckéjében veszed.'
      ],
      examples: [
        { zh: '{你|nǐ}{想|xiǎng}{去|qù}{美国|Měi·guó}{还是|hái·shi}{欧洲|Ōu·zhōu}？', hu: 'Amerikába szeretnél menni, vagy Európába?' },
        { zh: '{星期六|xīng·qī·liù}{或者|huò·zhě}{星期天|xīng·qī·tiān}{都|dōu}{行|xíng}。', hu: 'Szombat vagy vasárnap, mindkettő jó.' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{喝|hē}{茶|chá}{或者|huò·zhě}{咖啡|kā·fēi}？', good: '{你|nǐ}{喝|hē}{茶|chá}{还是|hái·shi}{咖啡|kā·fēi}？', why: 'Választó kérdésben {还是|háishi} kell.' },
        { bad: '{你|nǐ}{喝|hē}{茶|chá}{还是|hái·shi}{咖啡|kā·fēi}{吗|ma}？', good: '{你|nǐ}{喝|hē}{茶|chá}{还是|hái·shi}{咖啡|kā·fēi}？', why: 'A {还是|háishi}-s kérdés mellé nem kell {吗|ma}.' }
      ]
    },
    {
      title: '{一边|yìbiān} … {一边|yìbiān} …', sub: 'közben, egyszerre',
      pattern: 'A + {一边|yì·biān} + ige₁，{一边|yì·biān} + ige₂',
      body: 'Ha valaki <b>egyszerre két dolgot</b> csinál: {我们一边吃一边聊|wǒmen yìbiān chī yìbiān liáo} „evés közben beszélgetünk", {他一边听音乐一边做作业|tā yìbiān tīng yīnyuè yìbiān zuò zuòyè} „zenét hallgat, és közben leckét ír". Mindkét cselekvés ugyanazé az alanyé.',
      more: [
        'Rövid igéknél, írásban: {边吃边聊|biān chī biān liáo}.',
        'Rokona az ige₁ + {着|zhe} + ige₂ (HSK 2 13. lecke), de ott az első ige inkább módot ad ({笑着说|xiàozhe shuō} „mosolyogva mondja"), itt két egyenrangú cselekvés áll egymás mellett.'
      ],
      examples: [
        { zh: '{我们|wǒ·men}{一边|yì·biān}{吃|chī}{一边|yì·biān}{聊|liáo}{吧|ba}。', hu: 'Együnk, és közben beszélgessünk.' },
        { zh: '{她|tā}{一边|yì·biān}{工作|gōng·zuò}{一边|yì·biān}{学习|xué·xí}。', hu: 'Munka mellett tanul.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{一边|yì·biān}{做|zuò}{饭|fàn}，{他|tā}{一边|yì·biān}{看|kàn}{电视|diàn·shì}。', good: '{我|wǒ}{做|zuò}{饭|fàn}{的|de}{时候|shí·hou}，{他|tā}{在|zài}{看|kàn}{电视|diàn·shì}。', why: 'Az {一边|yìbiān} … {一边|yìbiān} … egyetlen alany két cselekvése.' }
      ]
    },
    {
      title: '{先|xiān} … {然后|ránhòu} …', sub: 'először …, aztán …',
      pattern: 'A + {先|xiān} + ige₁，{然后|rán·hòu} + ige₂（，{最后|zuì·hòu} + ige₃）',
      body: 'A HSK 2 8. leckéjében a {先|xiān} … {再|zài} … sorrendet adott. A {然后|ránhòu} „azután" ugyanerre való, és <b>múltbeli</b> eseményeknél, elbeszélésben is jó: {我先工作两年，然后读研究生|wǒ xiān gōngzuò liǎng nián, ránhòu dú yánjiūshēng} „először két évig dolgozom, aztán mesterképzésre megyek", {我们先吃了饭，然后去看电影|wǒmen xiān chīle fàn, ránhòu qù kàn diànyǐng}.',
      more: [
        'Több lépés: {先|xiān} … {然后|ránhòu} … {最后|zuìhòu} … „először … aztán … végül …".',
        'A {然后|ránhòu} az alany elé is kerülhet: {然后我们去了公园|ránhòu wǒmen qùle gōngyuán}.'
      ],
      examples: [
        { zh: '{我|wǒ}{打算|dǎ·suàn}{先|xiān}{工作|gōng·zuò}{两|liǎng}{年|nián}，{然后|rán·hòu}{去|qù}{国外|guó·wài}{读|dú}{研究生|yán·jiū·shēng}。', hu: 'Először két évig dolgozom, aztán külföldön mesterképzésre megyek.' },
        { zh: '{我们|wǒ·men}{先|xiān}{吃|chī}{了|le}{饭|fàn}，{然后|rán·hòu}{去|qù}{看|kàn}{了|le}{电影|diàn·yǐng}。', hu: 'Előbb ettünk, aztán elmentünk moziba.' }
      ]
    },
    {
      title: '… {以前|yǐqián} · … {以后|yǐhòu}', sub: 'mielőtt …, miután …',
      pattern: 'mellékmondat + {以前|yǐ·qián} / {以后|yǐ·hòu}，főmondat',
      body: 'A magyar „mielőtt" és „miután" a mellékmondat <b>elején</b> áll; a kínai {以前|yǐqián} „előtt" és {以后|yǐhòu} „után" a mellékmondat <b>végén</b> — ugyanúgy, mint a {的时候|de shíhou} (HSK 2 4. lecke): {毕业以后|bì yè yǐhòu} „miután végzek, a diploma után", {来中国以前|lái Zhōngguó yǐqián} „mielőtt Kínába jöttem", {睡觉以前|shuì jiào yǐqián} „lefekvés előtt".',
      more: [
        'Egymagában is: {以前|yǐqián} „régebben, korábban", {以后|yǐhòu} „később, ezentúl": {以前我不喝咖啡|yǐqián wǒ bù hē kāfēi} „régebben nem ittam kávét".',
        'Rövidebb, írásosabb alak: {毕业后|bì yè hòu}, {吃饭前|chī fàn qián}.'
      ],
      examples: [
        { zh: '{毕业|bì yè}{以后|yǐ·hòu}{你|nǐ}{打算|dǎ·suàn}{做|zuò}{什么|shén·me}？', hu: 'Mit tervezel a diploma után?' },
        { zh: '{来|lái}{中国|Zhōng·guó}{以前|yǐ·qián}，{我|wǒ}{一|yí}{句|jù}{汉语|Hàn·yǔ}{也|yě}{不|bú}{会|huì}{说|shuō}。', hu: 'Mielőtt Kínába jöttem, egy mondatot sem tudtam kínaiul.' },
        { zh: '{睡|shuì}{觉|jiào}{以前|yǐ·qián}{别|bié}{喝|hē}{咖啡|kā·fēi}。', hu: 'Lefekvés előtt ne igyál kávét.' }
      ],
      mistakes: [
        { bad: '{以后|yǐ·hòu}{毕业|bì yè}，{我|wǒ}{去|qù}{工作|gōng·zuò}。', good: '{毕业|bì yè}{以后|yǐ·hòu}，{我|wǒ}{去|qù}{工作|gōng·zuò}。', why: 'Az {以后|yǐhòu} a mellékmondat végére kerül.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{有|yǒu}{什么|shén·me}{打算|dǎ·suàn}？', hu: 'Mik a terveid?' },
    { zh: '{都|dōu}{行|xíng}。', hu: 'Mindegy, mindkettő jó.' },
    { zh: '{还|hái}{没|méi}{想|xiǎng}{好|hǎo}{呢|ne}。', hu: 'Még nem döntöttem el.' },
    { zh: '{欢迎|huān·yíng}{回|huí}{来|lai}！', hu: 'Üdv újra itt!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{打算|dǎ·suàn}', pinyin: 'dǎsuàn', hu: 'tervez; terv' },
        { zh: '{学期|xué·qī}', pinyin: 'xuéqī', hu: 'félév' },
        { zh: '{实习|shí·xí}', pinyin: 'shíxí', hu: 'szakmai gyakorlat' },
        { zh: '{公司|gōng·sī}', pinyin: 'gōngsī', hu: 'cég, vállalat' },
        { zh: '{还是|hái·shi}', pinyin: 'háishi', hu: 'vagy (kérdésben)' },
        { zh: '{或者|huò·zhě}', pinyin: 'huòzhě', hu: 'vagy (állításban)' },
        { zh: '{一边|yì·biān}', pinyin: 'yìbiān', hu: 'közben (egyszerre két cselekvés)' },
        { zh: '{然后|rán·hòu}', pinyin: 'ránhòu', hu: 'azután' },
        { zh: '{毕业|bì yè}', pinyin: 'bì yè', hu: 'végez, diplomát szerez' },
        { zh: '{国外|guó·wài}', pinyin: 'guówài', hu: 'külföld' },
        { zh: '{研究生|yán·jiū·shēng}', pinyin: 'yánjiūshēng', hu: 'mesterszakos hallgató' },
        { zh: '{行|xíng}', pinyin: 'xíng', hu: 'jó, rendben (van)' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{欢迎|huān·yíng}', pinyin: 'huānyíng', hu: 'üdvözöl' },
        { zh: '{读|dú}', pinyin: 'dú', hu: 'olvas; tanul (iskolában)' },
        { zh: '{最后|zuì·hòu}', pinyin: 'zuìhòu', hu: 'végül' },
        { zh: '{寒假|hán·jià}', pinyin: 'hánjià', hu: 'téli szünet' }
      ] }
  ],
  culture: [
    { title: 'A kínai egyetemi év', text: 'A kínai tanév két félévből áll: az első szeptembertől január közepéig, a második a tavaszünnep után, februártól vagy márciustól júliusig tart. Közte van a téli szünet ({寒假|hánjià}), nyáron a hosszú nyári szünet ({暑假|shǔjià}). A vizsgák a félévek végén vannak, és a könyvtárak ilyenkor éjszakába nyúlóan tele vannak.' },
    { title: 'A diploma után', text: 'A végzős kínai hallgatók közül sokan felvételiznek mesterképzésre ({考研|kǎo yán}) — erre egy évig is készülnek. Mások a köztisztviselői vizsgát választják, mert a biztos állami állást, a „vasrizsás tálat" ({铁饭碗|tiěfànwǎn}) sokan ma is nagyra becsülik.' }
  ],
  reading: {
    title: '{新|xīn}{学期|xué·qī}{的|de}{打算|dǎ·suàn}', titleHu: 'Terveim az új félévre',
    text: [
      { zh: '{寒假|hán·jià}{以后|yǐ·hòu}，{我|wǒ}{又|yòu}{回|huí}{到|dào}{了|le}{北京|Běi·jīng}。', hu: 'A téli szünet után ismét visszatértem Pekingbe.' },
      { zh: '{这|zhè}{个|ge}{学期|xué·qī}{我|wǒ}{打算|dǎ·suàn}{一边|yì·biān}{学|xué}{汉语|Hàn·yǔ}，{一边|yì·biān}{实习|shí·xí}。', hu: 'Ebben a félévben azt tervezem, hogy a kínai mellett gyakornokoskodom.' },
      { zh: '{我|wǒ}{想|xiǎng}{先|xiān}{在|zài}{网上|wǎng·shàng}{找|zhǎo}{找|zhao}，{然后|rán·hòu}{请|qǐng}{张|Zhāng}{老师|lǎo·shī}{帮|bāng}{我|wǒ}{看|kàn}{看|kan}。', hu: 'Először a neten nézelődöm, aztán megkérem Zhang tanárnőt, hogy nézzen rá.', par: true },
      { zh: '{王明|Wáng Míng}{七月|qī·yuè}{毕业|bì yè}，{毕业|bì yè}{以后|yǐ·hòu}{他|tā}{打算|dǎ·suàn}{先|xiān}{工作|gōng·zuò}{两|liǎng}{年|nián}。', hu: 'Wang Ming júliusban végez; a diploma után először két évig dolgozni tervez.' },
      { zh: '{去|qù}{美国|Měi·guó}{还是|hái·shi}{去|qù}{欧洲|Ōu·zhōu}{读|dú}{研究生|yán·jiū·shēng}，{他|tā}{还|hái}{没|méi}{想|xiǎng}{好|hǎo}。', hu: 'Hogy Amerikában vagy Európában tanul-e tovább, még nem döntötte el.', par: true }
    ],
    words: [ { zh: '{网上|wǎng·shàng}', hu: 'az interneten' } ],
    questions: [
      { q: 'Mikor tért vissza Anna Pekingbe?', a: 'a téli szünet után', wrong: ['a nyári szünet után', 'tavaly ősszel', 'a tavaszünnep előtt'], why: '{寒假以后，我又回到了北京|hánjià yǐhòu, wǒ yòu huídàole Běijīng}.' },
      { q: 'Mit tervez Anna ebben a félévben?', a: 'tanulni, és közben gyakornokoskodni', wrong: ['csak tanulni, semmi mást', 'csak dolgozni, tanulás nélkül', 'hazautazni és ott dolgozni'], why: '{一边学汉语，一边实习|yìbiān xué Hànyǔ, yìbiān shíxí}.' },
      { q: 'Kitől kér majd segítséget?', a: 'Zhang tanárnőtől', wrong: ['Wang Mingtől', 'Liu Fangtól', 'Davidtől'], why: '{请张老师帮我看看|qǐng Zhāng lǎoshī bāng wǒ kànkan}.' },
      { q: 'Mit nem döntött még el Wang Ming?', a: 'hogy Amerikában vagy Európában tanuljon tovább', wrong: ['hogy dolgozzon-e a diploma után', 'hogy mikor végez az egyetemen', 'hogy Pekingben maradjon-e nyáron'], why: '{去美国还是去欧洲……还没想好|qù Měiguó háishi qù Ōuzhōu … hái méi xiǎnghǎo}.' }
    ]
  },
  quiz: [
    { q: '„Mik a terveid?"', a: '{你|nǐ}{有|yǒu}{什么|shén·me}{打算|dǎ·suàn}？', wrong: ['{你|nǐ}{打算|dǎ·suàn}{有|yǒu}{什么|shén·me}{吗|ma}？', '{什么|shén·me}{打算|dǎ·suàn}{你|nǐ}{有|yǒu}{吗|ma}？', '{你|nǐ}{有|yǒu}{打算|dǎ·suàn}{什么|shén·me}{吗|ma}？'], why: '{打算|dǎsuàn} főnévként: „terv".', point: 1 },
    { q: '„Nyáron Kínában tervezek utazgatni."', a: '{我|wǒ}{打算|dǎ·suàn}{夏天|xià·tiān}{去|qù}{中国|Zhōng·guó}{旅游|lǚ·yóu}。', wrong: ['{我|wǒ}{夏天|xià·tiān}{去|qù}{中国|Zhōng·guó}{旅游|lǚ·yóu}{打算|dǎ·suàn}。', '{打算|dǎ·suàn}{我|wǒ}{去|qù}{旅游|lǚ·yóu}{中国|Zhōng·guó}{夏天|xià·tiān}。', '{我|wǒ}{去|qù}{打算|dǎ·suàn}{中国|Zhōng·guó}{夏天|xià·tiān}{旅游|lǚ·yóu}。'], why: '{打算|dǎsuàn} + a terv.', point: 1 },
    { q: 'Mit jelent: {还没想好呢|hái méi xiǎnghǎo ne}。', a: 'Még nem döntöttem el.', wrong: ['Már eldöntöttem.', 'Nem akarok rá gondolni.', 'Rosszul gondoltam.'], why: '{想好|xiǎnghǎo} „végiggondol, eldönt".', point: 1 },
    { q: '„Teát iszol vagy kávét?"', a: '{你|nǐ}{喝|hē}{茶|chá}{还是|hái·shi}{喝|hē}{咖啡|kā·fēi}？', wrong: ['{你|nǐ}{喝|hē}{茶|chá}{或者|huò·zhě}{喝|hē}{咖啡|kā·fēi}？', '{你|nǐ}{喝|hē}{茶|chá}{还是|hái·shi}{喝|hē}{咖啡|kā·fēi}{吗|ma}？', '{你|nǐ}{还是|hái·shi}{茶|chá}{咖啡|kā·fēi}{喝|hē}？'], why: 'Választó kérdés: {还是|háishi}, {吗|ma} nélkül.', point: 2 },
    { q: '„Tea vagy kávé, mindegy."', a: '{茶|chá}{或者|huò·zhě}{咖啡|kā·fēi}{都|dōu}{可以|kě·yǐ}。', wrong: ['{茶|chá}{还是|hái·shi}{咖啡|kā·fēi}{都|dōu}{可以|kě·yǐ}{吗|ma}。', '{或者|huò·zhě}{茶|chá}{咖啡|kā·fēi}{可以|kě·yǐ}{都|dōu}。', '{茶|chá}{都|dōu}{咖啡|kā·fēi}{或者|huò·zhě}{可以|kě·yǐ}。'], why: 'Állításban: {或者|huòzhě}.', point: 2 },
    { q: 'Mi a különbség a {还是|háishi} és a {或者|huòzhě} között?', a: '{还是|háishi}: kérdésben · {或者|huòzhě}: állításban', wrong: ['{还是|háishi}: állításban · {或者|huòzhě}: kérdésben', '{还是|háishi}: múlt idő · {或者|huòzhě}: jövő idő', 'nincs különbség, mindig felcserélhetők'], why: 'A választó kérdés szava a {还是|háishi}.', point: 2 },
    { q: '{你去还是我去|nǐ qù háishi wǒ qù}？ — mit kérdez?', a: 'Te mész, vagy én?', wrong: ['Te is jössz velem?', 'Hová mész?', 'Miért nem mész?'], why: '{还是|háishi} „vagy (kérdésben)".', point: 2 },
    { q: '„Evés közben beszélgetünk."', a: '{我们|wǒ·men}{一边|yì·biān}{吃|chī}{一边|yì·biān}{聊|liáo}。', wrong: ['{我们|wǒ·men}{一边|yì·biān}{吃|chī}{聊|liáo}{一边|yì·biān}。', '{一边|yì·biān}{我们|wǒ·men}{吃|chī}，{一边|yì·biān}{他们|tā·men}{聊|liáo}。', '{我们|wǒ·men}{吃|chī}{一边|yì·biān}{聊|liáo}{一边|yì·biān}。'], why: '{一边|yìbiān} + ige₁, {一边|yìbiān} + ige₂.', point: 3 },
    { q: 'Mit jelent: {他一边听音乐一边做作业|tā yìbiān tīng yīnyuè yìbiān zuò zuòyè}。', a: 'Zenét hallgat, és közben leckét ír.', wrong: ['Előbb zenét hallgat, aztán leckét ír.', 'Leckeírás után zenét hallgat.', 'Leckeírás közben nem hallgat zenét.'], why: 'Két egyidejű cselekvés.', point: 3 },
    { q: '„Először két évig dolgozom, aztán továbbtanulok."', a: '{我|wǒ}{先|xiān}{工作|gōng·zuò}{两|liǎng}{年|nián}，{然后|rán·hòu}{读|dú}{研究生|yán·jiū·shēng}。', wrong: ['{我|wǒ}{然后|rán·hòu}{工作|gōng·zuò}{两|liǎng}{年|nián}，{先|xiān}{读|dú}{研究生|yán·jiū·shēng}。', '{先|xiān}{我|wǒ}{两|liǎng}{年|nián}{工作|gōng·zuò}，{读|dú}{研究生|yán·jiū·shēng}{然后|rán·hòu}。', '{我|wǒ}{工作|gōng·zuò}{先|xiān}{两|liǎng}{年|nián}，{研究生|yán·jiū·shēng}{然后|rán·hòu}{读|dú}。'], why: '{先|xiān} + ige₁, {然后|ránhòu} + ige₂.', point: 4 },
    { q: 'Mit jelent a {然后|ránhòu}?', a: 'azután, aztán', wrong: ['azelőtt, korábban', 'mindig, folyton', 'mégis, viszont'], why: '{先|xiān} … {然后|ránhòu} … „először …, aztán …".', point: 4 },
    { q: 'Melyik szó illik? {我|wǒ}{先|xiān}{吃|chī}{饭|fàn}，___{去|qù}{图书馆|tú·shū·guǎn}。', a: '{然后|rán·hòu}', wrong: ['{以前|yǐ·qián}', '{或者|huò·zhě}', '{一边|yì·biān}'], why: 'Sorrend: {先|xiān} … {然后|ránhòu} ….', point: 4 },
    { q: '„a diploma után"', a: '{毕业|bì yè}{以后|yǐ·hòu}', wrong: ['{以后|yǐ·hòu}{毕业|bì yè}', '{毕业|bì yè}{的|de}{后|hòu}{以|yǐ}', '{从|cóng}{以后|yǐ·hòu}{毕业|bì yè}{了|le}'], why: 'Az {以后|yǐhòu} a mellékmondat végére kerül.', point: 5 },
    { q: '„mielőtt Kínába jöttem"', a: '{来|lái}{中国|Zhōng·guó}{以前|yǐ·qián}', wrong: ['{以前|yǐ·qián}{来|lái}{中国|Zhōng·guó}', '{来|lái}{以前|yǐ·qián}{的|de}{中国|Zhōng·guó}', '{中国|Zhōng·guó}{以前|yǐ·qián}{来|lái}{了|le}'], why: 'Mellékmondat + {以前|yǐqián}.', point: 5 },
    { q: 'Mit jelent: {睡觉以前别喝咖啡|shuì jiào yǐqián bié hē kāfēi}。', a: 'Lefekvés előtt ne igyál kávét.', wrong: ['Lefekvés után igyál kávét.', 'Alvás közben nem iszom kávét.', 'Régen nem ittam kávét este.'], why: '{以前|yǐqián} „előtt".', point: 5 },
    { q: 'Mit jelent a {实习|shíxí}?', a: 'szakmai gyakorlat, gyakornokoskodni', wrong: ['felvételi vizsga, felvételizni', 'diplomaosztó, végezni', 'állásváltás, munkát váltani'], why: '{找一个实习的工作|zhǎo yí ge shíxí de gōngzuò} „gyakornoki munkát keres".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 2. LECKE — összetett irányjelölők, hely és tárgy helye, 刚 / 刚才
   ════════════════════════════════════════════════════ */
{
  id: 'l32', no: 32, badge: '2', kicker: 'HSK 3 · 2. lecke', label: 'HSK 3 · 2. lecke',
  title: 'Hozd fel, vidd vissza! — költözés',
  lead: 'Pontosan megmondod, merre mozog valami: felhoz (搬上来), kiszalad (跑出去), besétál a terembe (走进教室来), hazamegy (回家去), és megkülönbözteted a 刚 és a 刚才 szót.',
  cando: [
    'Használod a hét irányigét a 来 / 去 szavakkal: 上来, 下去, 进来, 出去, 回来, 过去, 起来.',
    'Összetett irányjelölőt alkotsz: 搬上来, 跑出去, 拿回去.',
    'Tudod, hová kerül a hely (走进教室来) és a tárgy (买回来三瓶水).',
    'Megkülönbözteted: 刚 (épp csak) — 刚才 (az előbb).'
  ],
  intro: [
    'Wang Ming beköltözik a kollégiumba, a barátai segítenek: dobozokat hoznak fel, könyveket raknak be a szekrénybe, valaki lerohan a boltba. Mindehhez pontos irányszavak kellenek.',
    'A HSK 2 13. leckéjében megismerted a {进来|jìnlai} / {出去|chūqu} típusú szavakat. Most egy lépéssel tovább mész: elé egy cselekvést teszel — {搬|bān} „cipel" + {上|shàng} „fel" + {来|lai} „ide" = {搬上来|bān shanglai} „felhoz".'
  ],
  dialogue: {
    title: 'Költözés',
    scene: 'Wang Ming beköltözik a kollégium ötödik emeletére. David és Anna segítenek neki.',
    lines: [
      { who: 'Wang Ming', zh: '{大卫|Dà·wèi}，{楼|lóu}{下|xià}{那|nà}{个|ge}{箱子|xiāng·zi}{太|tài}{重|zhòng}{了|le}，{你|nǐ}{帮|bāng}{我|wǒ}{搬|bān}{上|shang}{来|lai}{吧|ba}。', hu: 'David, az a lenti doboz túl nehéz, segíts felhozni.' },
      { who: 'David', zh: '{没|méi}{问题|wèn·tí}！{我|wǒ}{马上|mǎ·shàng}{下|xià}{去|qu}{拿|ná}。', hu: 'Semmi gond! Rögtön lemegyek érte.' },
      { who: 'Anna', zh: '{王明|Wáng Míng}，{你|nǐ}{的|de}{书|shū}{我|wǒ}{都|dōu}{放|fàng}{进|jìn}{柜子|guì·zi}{里|li}{去|qu}{了|le}。', hu: 'Wang Ming, a könyveidet mind beraktam a szekrénybe.' },
      { who: 'Wang Ming', zh: '{谢谢|xiè·xie}！{哎|āi}，{我|wǒ}{的|de}{电脑|diàn·nǎo}{呢|ne}？', hu: 'Köszi! Jaj, hol a számítógépem?' },
      { who: 'Anna', zh: '{刚才|gāng·cái}{你|nǐ}{妈妈|mā·ma}{来|lái}{电话|diàn·huà}{了|le}，{说|shuō}{电脑|diàn·nǎo}{在|zài}{家|jiā}{里|li}，{你|nǐ}{忘|wàng}{了|le}{带|dài}{来|lai}。', hu: 'Az előbb hívott anyukád: a gép otthon van, elfelejtetted elhozni.' },
      { who: 'Wang Ming', zh: '{哎呀|āi·yā}！{那|nà}{我|wǒ}{明天|míng·tiān}{得|děi}{回|huí}{家|jiā}{去|qu}{一|yí}{趟|tàng}。', hu: 'Jaj! Akkor holnap haza kell ugranom.' },
      { who: 'David', zh: '{我|wǒ}{回|huí}{来|lai}{了|le}！{箱子|xiāng·zi}{我|wǒ}{搬|bān}{上|shang}{来|lai}{了|le}，{还|hái}{买|mǎi}{回|huí}{来|lai}{三|sān}{瓶|píng}{水|shuǐ}。', hu: 'Visszajöttem! Felhoztam a dobozt, és vettem három üveg vizet is.' }
    ],
    notes: [
      'A {搬|bān} „cipel, költözik" ({搬家|bān jiā} „költözik"); a {重|zhòng} „nehéz (súlyú)".',
      'A {得|děi} „kell" (beszélt nyelvi) — ugyanaz az írásjegy, mint a {得|de}, de más a kiejtése és a jelentése.',
      'A {趟|tàng} „út, menet (oda-vissza)": {回家一趟|huí jiā yí tàng} „hazaugrik egyszer".'
    ]
  },
  points: [
    {
      title: 'A hét irányige + {来|lai} / {去|qu}', sub: 'fel, le, be, ki, vissza, át, föl',
      pattern: '{上|shàng} / {下|xià} / {进|jìn} / {出|chū} / {回|huí} / {过|guò} / {起|qǐ} + {来|lai} / {去|qu}',
      body: 'Hét irányige van: {上|shàng} „fel", {下|xià} „le", {进|jìn} „be", {出|chū} „ki", {回|huí} „vissza", {过|guò} „át", {起|qǐ} „föl (fölkel)". Utánuk a {来|lai} a beszélő <b>felé</b>, a {去|qu} a beszélőtől <b>el</b> irányt jelzi (HSK 2 13. lecke): {上来|shànglai} „feljön (ide)", {上去|shàngqu} „felmegy (oda)".',
      tables: [
        { caption: 'Irányigék',
          head: ['', '+ {来|lai}', '+ {去|qu}'],
          rows: [
            ['{上|shàng} fel', '{上|shàng}{来|lai} feljön', '{上|shàng}{去|qu} felmegy'],
            ['{下|xià} le', '{下|xià}{来|lai} lejön', '{下|xià}{去|qu} lemegy'],
            ['{进|jìn} be', '{进|jìn}{来|lai} bejön', '{进|jìn}{去|qu} bemegy'],
            ['{出|chū} ki', '{出|chū}{来|lai} kijön', '{出|chū}{去|qu} kimegy'],
            ['{回|huí} vissza', '{回|huí}{来|lai} visszajön', '{回|huí}{去|qu} visszamegy'],
            ['{过|guò} át', '{过|guò}{来|lai} átjön', '{过|guò}{去|qu} átmegy'],
            ['{起|qǐ} föl', '{起|qǐ}{来|lai} fölkel, feláll', '—']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{上|shàng}{来|lai}{吧|ba}，{我|wǒ}{在|zài}{五|wǔ}{楼|lóu}。', hu: 'Gyere fel, az ötödiken vagyok.' },
        { zh: '{我|wǒ}{马上|mǎ·shàng}{下|xià}{去|qu}。', hu: 'Rögtön lemegyek.' }
      ]
    },
    {
      title: 'ige + irányige + {来|lai} / {去|qu}', sub: 'felhoz, kiszalad, visszavisz',
      pattern: 'ige + {上|shàng} / {下|xià} / {进|jìn} / {出|chū} / {回|huí} / {过|guò} / {起|qǐ} + {来|lai} / {去|qu}',
      body: 'Ha a mozgás <b>módja</b> is fontos, egy cselekvést jelentő ige kerül elé: {搬上来|bān shanglai} „felhoz (cipelve)", {跑出去|pǎo chuqu} „kiszalad", {走进来|zǒu jinlai} „besétál", {拿回去|ná huiqu} „visszavisz", {站起来|zhàn qilai} „feláll". Az irányige és a {来|lai} / {去|qu} ilyenkor semleges tónusú.',
      more: [
        'A magyar igekötő („fel-, ki-, be-, vissza-") és a „hoz / visz" különbsége pontosan ezt a két részt adja vissza.'
      ],
      examples: [
        { zh: '{你|nǐ}{帮|bāng}{我|wǒ}{搬|bān}{上|shang}{来|lai}{吧|ba}。', hu: 'Segíts felhozni.' },
        { zh: '{孩子们|hái·zi·men}{跑|pǎo}{出|chu}{去|qu}{了|le}。', hu: 'A gyerekek kiszaladtak.' },
        { zh: '{老师|lǎo·shī}{来|lái}{了|le}，{大家|dà·jiā}{站|zhàn}{起|qi}{来|lai}。', hu: 'Jött a tanár, mindenki felállt.' }
      ],
      mistakes: [
        { bad: '{搬|bān}{来|lai}{上|shàng}', good: '{搬|bān}{上|shang}{来|lai}', why: 'Sorrend: ige + irányige + {来|lai} / {去|qu}.' }
      ]
    },
    {
      title: 'Hová kerül a hely?', sub: 'az irányige és az „ide / oda" közé',
      pattern: 'ige + irányige + hely + {来|lai} / {去|qu}',
      body: 'Ha megnevezed a helyet, az az irányige és a {来|lai} / {去|qu} <b>közé</b> kerül: {走进教室来|zǒu jìn jiàoshì lai} „besétál a terembe (ide)", {回家去|huí jiā qu} „hazamegy", {放进柜子里去|fàng jìn guìzi li qu} „berak a szekrénybe". A hely soha nem állhat a {来|lai} / {去|qu} után.',
      examples: [
        { zh: '{他|tā}{走|zǒu}{进|jìn}{教室|jiào·shì}{来|lai}{了|le}。', hu: 'Besétált a terembe.' },
        { zh: '{我|wǒ}{明天|míng·tiān}{得|děi}{回|huí}{家|jiā}{去|qu}{一|yí}{趟|tàng}。', hu: 'Holnap haza kell ugranom.' },
        { zh: '{书|shū}{我|wǒ}{放|fàng}{进|jìn}{柜子|guì·zi}{里|li}{去|qu}{了|le}。', hu: 'A könyveket beraktam a szekrénybe.' }
      ],
      mistakes: [
        { bad: '{他|tā}{走|zǒu}{进|jìn}{来|lai}{教室|jiào·shì}{了|le}。', good: '{他|tā}{走|zǒu}{进|jìn}{教室|jiào·shì}{来|lai}{了|le}。', why: 'A hely a {来|lai} / {去|qu} elé kerül.' }
      ]
    },
    {
      title: 'Hová kerül a tárgy?', sub: 'elé vagy mögé',
      pattern: 'ige + irányige + {来|lai} + tárgy · ige + tárgy + irányige + {来|lai}',
      body: 'A tárgy (amit hozunk, viszünk) két helyen is állhat: a {来|lai} / {去|qu} <b>után</b> — {买回来三瓶水|mǎi huilai sān píng shuǐ} „hozott (vett) három üveg vizet" —, vagy a {来|lai} / {去|qu} <b>előtt</b>: {买回三瓶水来|mǎi huí sān píng shuǐ lai}. Az első a gyakoribb, ha a dolog új információ, számmal.',
      more: [
        'Ismert, meghatározott tárgy gyakran előre kerül témaként: {箱子我搬上来了|xiāngzi wǒ bān shanglai le} „a dobozt felhoztam" — vagy a {把|bǎ} szerkezettel (HSK 3 9. lecke).'
      ],
      examples: [
        { zh: '{他|tā}{买|mǎi}{回|huí}{来|lai}{三|sān}{瓶|píng}{水|shuǐ}。', hu: 'Hozott három üveg vizet.' },
        { zh: '{我|wǒ}{带|dài}{回|huí}{来|lai}{一些|yì·xiē}{中国|Zhōng·guó}{茶|chá}。', hu: 'Hoztam haza egy kis kínai teát.' }
      ]
    },
    {
      title: '{刚|gāng} · {刚才|gāngcái}', sub: 'épp csak — az előbb',
      pattern: 'A + {刚|gāng} + ige · {刚才|gāng·cái} + (A) + …',
      body: 'A {刚|gāng} határozószó: „épp csak, nemrég" — mindig közvetlenül az ige előtt áll, és hosszabb időre is vonatkozhat: {我刚到|wǒ gāng dào} „épp most érkeztem", {他刚来中国两个月|tā gāng lái Zhōngguó liǎng ge yuè} „csak két hónapja jött Kínába". A {刚才|gāngcái} időszó: „az előbb, pár perce" — állhat a mondat elején is, és tagadható: {我刚才不在家|wǒ gāngcái bú zài jiā} „az előbb nem voltam itthon".',
      tables: [
        { caption: '{刚|gāng} vagy {刚才|gāngcái}?',
          head: ['', 'Szófaj', 'Példa'],
          rows: [
            ['{刚|gāng}', 'határozó, ige előtt', '{我|wǒ}{刚|gāng}{到|dào}。'],
            ['{刚才|gāng·cái}', 'időszó, bárhol elöl', '{刚才|gāng·cái}{你|nǐ}{妈妈|mā·ma}{来|lái}{电话|diàn·huà}{了|le}。']
          ] }
      ],
      examples: [
        { zh: '{刚才|gāng·cái}{你|nǐ}{妈妈|mā·ma}{来|lái}{电话|diàn·huà}{了|le}。', hu: 'Az előbb hívott anyukád.' },
        { zh: '{他|tā}{刚|gāng}{来|lái}{中国|Zhōng·guó}{两|liǎng}{个|ge}{月|yuè}。', hu: 'Csak két hónapja jött Kínába.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{刚|gāng}{不|bú}{在|zài}{家|jiā}。', good: '{我|wǒ}{刚才|gāng·cái}{不|bú}{在|zài}{家|jiā}。', why: 'Tagadással és a mondat elején {刚才|gāngcái} áll, nem {刚|gāng}.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{上|shàng}{来|lai}{吧|ba}！', hu: 'Gyere fel!' },
    { zh: '{我|wǒ}{马上|mǎ·shàng}{下|xià}{去|qu}。', hu: 'Rögtön lemegyek.' },
    { zh: '{我|wǒ}{回|huí}{来|lai}{了|le}！', hu: 'Megjöttem!' },
    { zh: '{我|wǒ}{得|děi}{回|huí}{家|jiā}{一|yí}{趟|tàng}。', hu: 'Haza kell ugranom.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{搬|bān}', pinyin: 'bān', hu: 'cipel; költözik' },
        { zh: '{重|zhòng}', pinyin: 'zhòng', hu: 'nehéz (súlyú)' },
        { zh: '{柜子|guì·zi}', pinyin: 'guìzi', hu: 'szekrény' },
        { zh: '{电脑|diàn·nǎo}', pinyin: 'diànnǎo', hu: 'számítógép' },
        { zh: '{忘|wàng}', pinyin: 'wàng', hu: 'elfelejt' },
        { zh: '{得|děi}', pinyin: 'děi', hu: 'kell' },
        { zh: '{趟|tàng}', pinyin: 'tàng', hu: 'út, menet (mérőszó)' },
        { zh: '{刚|gāng}', pinyin: 'gāng', hu: 'épp csak, nemrég' },
        { zh: '{瓶|píng}', pinyin: 'píng', hu: 'üveg (mérőszó)' },
        { zh: '{站|zhàn}', pinyin: 'zhàn', hu: 'áll' },
        { zh: '{周末|zhōu·mò}', pinyin: 'zhōumò', hu: 'hétvége' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{哎呀|āi·yā}', pinyin: 'āiyā', hu: 'jaj!' },
        { zh: '{电梯|diàn·tī}', pinyin: 'diàntī', hu: 'lift' },
        { zh: '{整理|zhěng·lǐ}', pinyin: 'zhěnglǐ', hu: 'rendet rak' },
        { zh: '{轻|qīng}', pinyin: 'qīng', hu: 'könnyű (súlyú)' }
      ] }
  ],
  culture: [
    { title: 'Költözés Kínában', text: 'A kínai városokban gyakori a költözés: sokan bérelnek, és a munka miatt gyakran váltanak lakást. A költöztetést telefonos alkalmazással rendelik meg, a szállítók gyorsan és olcsón dolgoznak. Sokan a költözés napját is gondosan választják ki — a naptárban „szerencsés napot" keresnek rá.' },
    { title: 'Futárok mindenhol', text: 'Kínában szinte mindent online rendelnek, ezért a futár ({快递|kuàidì}) a mindennapi élet része. A kollégiumok és lakótelepek előtt csomagautomaták sorakoznak, a csomag gyakran még aznap megérkezik. Az ételfutárok elektromos robogókon cikáznak a városban, és fél óra alatt bárhová kiszállítanak.' }
  ],
  reading: {
    title: '{王明|Wáng Míng}{搬|bān}{家|jiā}', titleHu: 'Wang Ming költözik',
    text: [
      { zh: '{上|shàng}{个|ge}{周末|zhōu·mò}{王明|Wáng Míng}{搬|bān}{进|jìn}{了|le}{学校|xué·xiào}{的|de}{宿舍|sù·shè}。', hu: 'Múlt hétvégén Wang Ming beköltözött az iskolai kollégiumba.' },
      { zh: '{他|tā}{的|de}{房间|fáng·jiān}{在|zài}{五|wǔ}{楼|lóu}，{没|méi}{有|yǒu}{电梯|diàn·tī}，{大卫|Dà·wèi}{帮|bāng}{他|tā}{搬|bān}{上|shang}{去|qu}{三|sān}{个|ge}{大|dà}{箱子|xiāng·zi}。', hu: 'A szobája az ötödik szinten van, nincs lift; David segített felvinni három nagy dobozt.' },
      { zh: '{安娜|Ān·nà}{帮|bāng}{他|tā}{整理|zhěng·lǐ}{房间|fáng·jiān}，{书|shū}{都|dōu}{放|fàng}{进|jìn}{了|le}{柜子|guì·zi}{里|li}。', hu: 'Anna segített rendet rakni, a könyvek mind a szekrénybe kerültek.', par: true },
      { zh: '{但是|dàn·shì}{王明|Wáng Míng}{忘|wàng}{了|le}{带|dài}{电脑|diàn·nǎo}{来|lai}，{第二|dì·èr}{天|tiān}{他|tā}{又|yòu}{回|huí}{家|jiā}{去|qu}{了|le}{一|yí}{趟|tàng}。', hu: 'Wang Ming viszont elfelejtette elhozni a számítógépét, így másnap még egyszer hazament.' },
      { zh: '{晚上|wǎn·shang}{他|tā}{从|cóng}{家|jiā}{里|li}{带|dài}{回|huí}{来|lai}{很|hěn}{多|duō}{妈妈|mā·ma}{做|zuò}{的|de}{饺子|jiǎo·zi}，{请|qǐng}{大家|dà·jiā}{吃|chī}。', hu: 'Este rengeteg anyja főzte gombócot hozott vissza otthonról, és megkínált mindenkit.', par: true }
    ],
    words: [ { zh: '{大家|dà·jiā}', hu: 'mindenki' } ],
    questions: [
      { q: 'Hova költözött Wang Ming?', a: 'az iskolai kollégiumba', wrong: ['egy új bérlakásba', 'Anna lakása mellé', 'haza a szüleihez'], why: '{搬进了学校的宿舍|bān jìnle xuéxiào de sùshè}.' },
      { q: 'Hány dobozt vitt fel David?', a: 'hármat', wrong: ['egyet', 'ötöt', 'egyet sem'], why: '{搬上去三个大箱子|bān shangqu sān ge dà xiāngzi}.' },
      { q: 'Mit felejtett el Wang Ming?', a: 'a számítógépét', wrong: ['a könyveit', 'a kulcsait', 'a telefonját'], why: '{忘了带电脑来|wàngle dài diànnǎo lai}.' },
      { q: 'Mit hozott vissza este?', a: 'az anyja főzte gombócot', wrong: ['egy új számítógépet', 'három üveg vizet', 'egy doboz kínai teát'], why: '{带回来很多妈妈做的饺子|dài huilai hěn duō māma zuò de jiǎozi}.' }
    ]
  },
  quiz: [
    { q: '„Gyere fel!" (a beszélő fent van)', a: '{上|shàng}{来|lai}{吧|ba}！', wrong: ['{上|shàng}{去|qu}{吧|ba}！', '{下|xià}{来|lai}{吧|ba}！', '{下|xià}{去|qu}{吧|ba}！'], why: '{上|shàng} „fel" + {来|lai} „felém".', point: 1 },
    { q: 'Mi a különbség: {下来|xiàlai} · {下去|xiàqu}?', a: 'lejön (felém) · lemegy (tőlem el)', wrong: ['lemegy (tőlem el) · lejön (felém)', 'feljön (felém) · felmegy (tőlem el)', 'nincs köztük semmi különbség'], why: '{来|lai}: felém · {去|qu}: tőlem el.', point: 1 },
    { q: 'Mit jelent: {你下来吧|nǐ xiàlai ba}！', a: 'Gyere le!', wrong: ['Menj le!', 'Gyere fel!', 'Ülj le!'], why: '{下来|xiàlai} „lejön (a beszélőhöz)".', point: 1 },
    { q: 'Mit jelent: {他站起来了|tā zhàn qilai le}。', a: 'Felállt.', wrong: ['Leült.', 'Megállt.', 'Elment.'], why: '{起来|qǐlai} „föl".', point: 2 },
    { q: '„Segíts felhozni!"', a: '{你|nǐ}{帮|bāng}{我|wǒ}{搬|bān}{上|shang}{来|lai}{吧|ba}。', wrong: ['{你|nǐ}{帮|bāng}{我|wǒ}{上|shàng}{来|lai}{搬|bān}{吧|ba}。', '{你|nǐ}{帮|bāng}{我|wǒ}{搬|bān}{来|lai}{上|shàng}{吧|ba}。', '{你|nǐ}{上|shàng}{帮|bāng}{我|wǒ}{搬|bān}{来|lai}{吧|ba}。'], why: 'Ige + irányige + {来|lai}.', point: 2 },
    { q: 'Mit jelent: {孩子们跑出去了|háizimen pǎo chuqu le}。', a: 'A gyerekek kiszaladtak.', wrong: ['A gyerekek beszaladtak.', 'A gyerekek mellettünk futottak el.', 'A gyerekek hazafutottak.'], why: '{跑|pǎo} „fut" + {出去|chūqu} „ki (tőlem el)".', point: 2 },
    { q: '„Besétált a terembe." (a beszélő bent van)', a: '{他|tā}{走|zǒu}{进|jìn}{教室|jiào·shì}{来|lai}{了|le}。', wrong: ['{他|tā}{走|zǒu}{进|jìn}{来|lai}{教室|jiào·shì}{了|le}。', '{他|tā}{走|zǒu}{教室|jiào·shì}{进|jìn}{来|lai}{了|le}。', '{他|tā}{进|jìn}{走|zǒu}{来|lai}{教室|jiào·shì}{了|le}。'], why: 'A hely a {来|lai} elé kerül.', point: 3 },
    { q: 'Hová kerül a hely az összetett irányjelölőnél?', a: 'az irányige és a {来|lai} / {去|qu} közé', wrong: ['a {来|lai} / {去|qu} után, a mondat végére', 'az ige elé, {在|zài}-vel bevezetve', 'bárhová, nincs rá szabály'], why: '{走进教室来|zǒu jìn jiàoshì lai}.', point: 3 },
    { q: '„hazamegy"', a: '{回|huí}{家|jiā}{去|qu}', wrong: ['{回|huí}{去|qu}{家|jiā}', '{去|qu}{回|huí}{家|jiā}', '{家|jiā}{回|huí}{去|qu}'], why: 'Irányige + hely + {去|qu}.', point: 3 },
    { q: 'Mit jelent: {书我放进柜子里去了|shū wǒ fàng jìn guìzi li qu le}。', a: 'A könyveket beraktam a szekrénybe.', wrong: ['A könyveket kivettem a szekrényből.', 'A könyvek a szekrény mellett vannak.', 'Szekrényt vettem a könyveknek.'], why: '{放进|fàng jìn} … {去|qu} „berak".', point: 3 },
    { q: 'Melyik helyes? „Hozott három üveg vizet."', a: '{他|tā}{买|mǎi}{回|huí}{来|lai}{三|sān}{瓶|píng}{水|shuǐ}。', wrong: ['{他|tā}{买|mǎi}{回|huí}{三|sān}{瓶|píng}{来|lai}{水|shuǐ}。', '{他|tā}{三|sān}{瓶|píng}{水|shuǐ}{买|mǎi}{来|lai}{回|huí}。', '{他|tā}{来|lai}{买|mǎi}{回|huí}{三|sān}{瓶|píng}{水|shuǐ}{吗|ma}。'], why: 'Ige + irányige + {来|lai} + tárgy.', point: 4 },
    { q: 'Hová kerülhet a tárgy (a dolog)?', a: 'a {来|lai} / {去|qu} elé vagy mögé is', wrong: ['csak az ige elé', 'csak a mondat elejére', 'csak a {来|lai} / {去|qu} mögé'], why: '{买回来三瓶水|mǎi huilai sān píng shuǐ} = {买回三瓶水来|mǎi huí sān píng shuǐ lai}.', point: 4 },
    { q: '„Épp most érkeztem."', a: '{我|wǒ}{刚|gāng}{到|dào}。', wrong: ['{我|wǒ}{到|dào}{刚|gāng}。', '{刚|gāng}{我|wǒ}{到|dào}{了|le}{吗|ma}。', '{我|wǒ}{刚才|gāng·cái}{到|dào}{没|méi}。'], why: 'A {刚|gāng} közvetlenül az ige előtt áll.', point: 5 },
    { q: '„Az előbb nem voltam itthon."', a: '{我|wǒ}{刚才|gāng·cái}{不|bú}{在|zài}{家|jiā}。', wrong: ['{我|wǒ}{刚|gāng}{不|bú}{在|zài}{家|jiā}。', '{我|wǒ}{不|bù}{刚|gāng}{在|zài}{家|jiā}。', '{刚|gāng}{我|wǒ}{不|bú}{在|zài}{家|jiā}{了|le}。'], why: 'Tagadással {刚才|gāngcái}.', point: 5 },
    { q: 'Mit jelent: {我得回家一趟|wǒ děi huí jiā yí tàng}。', a: 'Haza kell ugranom egyszer.', wrong: ['Egyszer már hazamentem.', 'Nem kell hazamennem.', 'Egy hétre hazautazom.'], why: '{得|děi} „kell", {一趟|yí tàng} „egy út".' },
    { q: 'Mit jelent a {搬|bān}?', a: 'cipel, költözik', wrong: ['épít, készít', 'takarít, rendez', 'vásárol, rendel'], why: '{搬家|bān jiā} „költözik".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 3. LECKE — 越来越, 越…越…, 又…又…, 一点儿也不 / 一…也没, 极了 · 得很
   ════════════════════════════════════════════════════ */
{
  id: 'l33', no: 33, badge: '3', kicker: 'HSK 3 · 3. lecke', label: 'HSK 3 · 3. lecke',
  title: 'Egyre szebb — változás és fokozás',
  lead: 'Fokozatos változást írsz le (越来越暖和), arányos összefüggést (越学越有意思), két tulajdonságot egyszerre (又便宜又好吃), erős tagadást (一点儿也不难, 一口水也没喝), és fokozod a mellékneveket (漂亮极了, 热得很).',
  cando: [
    'Fokozatos változást mondasz: 越来越 + melléknév.',
    'Arányos összefüggést fejezel ki: 越…越….',
    'Két tulajdonságot kötsz össze: 又…又….',
    'Erősen tagadsz (一点儿也不, 一…也没) és fokozol (极了, 得很).'
  ],
  intro: [
    'Tavasz van Pekingben, egyre melegebb lesz, kinyílnak a virágok. Anna és Liu Fang a parkban sétálnak, és arról beszélgetnek, hogyan változik az idő, a város — és Anna kínai tudása.',
    'A lecke a változás és a mérték kifejezéseit gyűjti össze. A legfontosabb a {越来越|yuè lái yuè} „egyre (inkább)" és a {越|yuè} … {越|yuè} … „minél …, annál …".'
  ],
  dialogue: {
    title: 'Tavasz a parkban',
    scene: 'Március vége. Anna és Liu Fang a parkban sétálnak.',
    lines: [
      { who: 'Liu Fang', zh: '{天气|tiān·qì}{越来越|yuè lái yuè}{暖和|nuǎn·huo}{了|le}，{公园|gōng·yuán}{里|li}{的|de}{花|huā}{都|dōu}{开|kāi}{了|le}。', hu: 'Egyre melegebb van, a parkban kinyíltak a virágok.' },
      { who: 'Anna', zh: '{漂亮|piào·liang}{极|jí}{了|le}！{北京|Běi·jīng}{的|de}{春天|chūn·tiān}{又|yòu}{短|duǎn}{又|yòu}{美|měi}。', hu: 'Gyönyörű! A pekingi tavasz rövid, de szép.' },
      { who: 'Liu Fang', zh: '{你|nǐ}{的|de}{汉语|Hàn·yǔ}{也|yě}{越来越|yuè lái yuè}{好|hǎo}{了|le}。{你|nǐ}{觉得|jué·de}{汉语|Hàn·yǔ}{难|nán}{吗|ma}？', hu: 'A kínaid is egyre jobb. Nehéznek tartod a kínait?' },
      { who: 'Anna', zh: '{刚|gāng}{开始|kāi·shǐ}{觉得|jué·de}{很|hěn}{难|nán}，{现在|xiàn·zài}{一点儿|yì·diǎnr}{也|yě}{不|bù}{难|nán}{了|le}，{越|yuè}{学|xué}{越|yuè}{有|yǒu}{意思|yì·si}。', hu: 'Eleinte nagyon nehéznek tűnt, most már egyáltalán nem nehéz — minél többet tanulom, annál érdekesebb.' },
      { who: 'Liu Fang', zh: '{我|wǒ}{学|xué}{英语|Yīng·yǔ}{的|de}{时候|shí·hou}{正好|zhèng·hǎo}{相反|xiāng·fǎn}，{越|yuè}{学|xué}{越|yuè}{难|nán}！', hu: 'Nálam az angollal épp fordítva volt: minél többet tanultam, annál nehezebb lett!' },
      { who: 'Anna', zh: '{哈哈|hā·hā}。{走|zǒu}{累|lèi}{了|le}{吧|ba}？{前面|qián·mian}{那|nà}{家|jiā}{店|diàn}{的|de}{冰淇淋|bīng·qí·lín}{又|yòu}{便宜|pián·yi}{又|yòu}{好吃|hǎo·chī}。', hu: 'Haha. Elfáradtál, ugye? Az előttünk lévő boltban a fagyi olcsó is, finom is.' },
      { who: 'Liu Fang', zh: '{好|hǎo}{啊|a}！{今天|jīn·tiān}{我|wǒ}{还|hái}{一|yì}{口|kǒu}{水|shuǐ}{也|yě}{没|méi}{喝|hē}{呢|ne}。', hu: 'Jó! Ma még egy korty vizet sem ittam.' }
    ],
    notes: [
      'A {暖和|nuǎnhuo} „kellemesen meleg"; a {花开了|huā kāi le} „kinyíltak a virágok".',
      'A {有意思|yǒu yìsi} „érdekes"; az {正好相反|zhènghǎo xiāngfǎn} „épp fordítva".',
      'A {家|jiā} itt boltok, éttermek mérőszava: {那家店|nà jiā diàn} „az a bolt".'
    ]
  },
  points: [
    {
      title: '{越来越|yuè lái yuè}', sub: 'egyre (inkább) — fokozatos változás',
      pattern: 'A + {越来越|yuè lái yuè} + melléknév / érzelmi ige (+ {了|le})',
      body: 'A {越来越|yuè lái yuè} azt fejezi ki, hogy valami az idővel <b>egyre inkább</b> olyan lesz: {天气越来越暖和了|tiānqì yuè lái yuè nuǎnhuo le} „egyre melegebb van", {你的汉语越来越好|nǐ de Hànyǔ yuè lái yuè hǎo} „a kínaid egyre jobb", {我越来越喜欢北京|wǒ yuè lái yuè xǐhuan Běijīng} „egyre jobban szeretem Pekinget". A mondat végén gyakran {了|le} jelzi a változást.',
      more: [
        'A {越来越|yuè lái yuè} után nem állhat {很|hěn} vagy {非常|fēicháng}: maga is fokoz.',
        'Az ige + {得|de} szerkezettel is jó: {你说得越来越好了|nǐ shuō de yuè lái yuè hǎo le} „egyre jobban beszélsz".'
      ],
      examples: [
        { zh: '{天气|tiān·qì}{越来越|yuè lái yuè}{暖和|nuǎn·huo}{了|le}。', hu: 'Egyre melegebb van.' },
        { zh: '{北京|Běi·jīng}{的|de}{车|chē}{越来越|yuè lái yuè}{多|duō}。', hu: 'Pekingben egyre több az autó.' },
        { zh: '{你|nǐ}{说|shuō}{得|de}{越来越|yuè lái yuè}{好|hǎo}{了|le}。', hu: 'Egyre jobban beszélsz.' }
      ],
      mistakes: [
        { bad: '{天气|tiān·qì}{越来越|yuè lái yuè}{很|hěn}{冷|lěng}。', good: '{天气|tiān·qì}{越来越|yuè lái yuè}{冷|lěng}{了|le}。', why: 'A {越来越|yuè lái yuè} után nem kell {很|hěn}.' }
      ]
    },
    {
      title: '{越|yuè} … {越|yuè} …', sub: 'minél …, annál …',
      pattern: '(A) + {越|yuè} + ige / mn.₁，(B) + {越|yuè} + ige / mn.₂',
      body: 'Két dolog <b>együtt változik</b>: {越学越有意思|yuè xué yuè yǒu yìsi} „minél többet tanulja az ember, annál érdekesebb", {雨越下越大|yǔ yuè xià yuè dà} „egyre jobban esik (minél tovább esik, annál erősebben)", {越快越好|yuè kuài yuè hǎo} „minél gyorsabban, annál jobb". Két különböző alany is lehet: {你越说，他越生气|nǐ yuè shuō, tā yuè shēng qì} „minél többet beszélsz, ő annál dühösebb".',
      more: [
        'A {越来越|yuè lái yuè} valójában ennek egy rögzült formája: „minél inkább jön (az idő), annál …".'
      ],
      examples: [
        { zh: '{汉语|Hàn·yǔ}{越|yuè}{学|xué}{越|yuè}{有|yǒu}{意思|yì·si}。', hu: 'A kínai minél többet tanulod, annál érdekesebb.' },
        { zh: '{雨|yǔ}{越|yuè}{下|xià}{越|yuè}{大|dà}。', hu: 'Egyre jobban esik.' },
        { zh: '{这|zhè}{件|jiàn}{事|shì}{越|yuè}{快|kuài}{越|yuè}{好|hǎo}。', hu: 'Ezt minél gyorsabban, annál jobb.' }
      ],
      mistakes: [
        { bad: '{越|yuè}{有|yǒu}{意思|yì·si}{越|yuè}{学|xué}。', good: '{越|yuè}{学|xué}{越|yuè}{有|yǒu}{意思|yì·si}。', why: 'Előbb a feltétel (ami változik), aztán a következmény.' }
      ]
    },
    {
      title: '{又|yòu} … {又|yòu} …', sub: 'is …, is … — két tulajdonság',
      pattern: '{又|yòu} + mn. / ige₁ + {又|yòu} + mn. / ige₂',
      body: 'Két tulajdonság vagy cselekvés egyszerre: {又便宜又好吃|yòu piányi yòu hǎochī} „olcsó is, finom is", {又累又饿|yòu lèi yòu è} „fáradt is vagyok, éhes is", {孩子们又唱又跳|háizimen yòu chàng yòu tiào} „a gyerekek énekelnek és táncolnak". A két tagnak <b>azonos irányúnak</b> kell lennie (mindkettő jó, vagy mindkettő rossz).',
      more: [
        'Ellentétes tulajdonságokra ({好吃|hǎochī}, de {贵|guì}) a {虽然|suīrán} … {但是|dànshì} … (HSK 2 12. lecke) vagy egyszerűen a {但是|dànshì} való.'
      ],
      examples: [
        { zh: '{这|zhè}{家|jiā}{店|diàn}{的|de}{冰淇淋|bīng·qí·lín}{又|yòu}{便宜|pián·yi}{又|yòu}{好吃|hǎo·chī}。', hu: 'Ebben a boltban a fagyi olcsó is, finom is.' },
        { zh: '{我|wǒ}{又|yòu}{累|lèi}{又|yòu}{饿|è}。', hu: 'Fáradt is vagyok, éhes is.' }
      ],
      mistakes: [
        { bad: '{这|zhè}{个|ge}{菜|cài}{又|yòu}{好吃|hǎo·chī}{又|yòu}{贵|guì}。', good: '{这|zhè}{个|ge}{菜|cài}{很|hěn}{好吃|hǎo·chī}，{但是|dàn·shì}{很|hěn}{贵|guì}。', why: 'A {又|yòu} … {又|yòu} … egyirányú tulajdonságokat köt össze.' }
      ]
    },
    {
      title: '{一点儿也不|yìdiǎnr yě bù} · {一|yī} … {也没|yě méi}', sub: 'egyáltalán nem, egy … sem',
      pattern: '{一点儿|yì·diǎnr} + {也|yě} / {都|dōu} + {不|bù} + mn. · {一|yī} + mérőszó + (főnév) + {也|yě} + {没|méi} / {不|bù} + ige',
      body: 'Erős tagadás: {一点儿也不难|yìdiǎnr yě bù nán} „egyáltalán nem nehéz", {一点儿也不冷|yìdiǎnr yě bù lěng} „egyáltalán nincs hideg". Főnévvel: {一口水也没喝|yì kǒu shuǐ yě méi hē} „egy korty vizet sem ivott", {一个人也没来|yí ge rén yě méi lái} „egy ember sem jött el", {一句话也不说|yí jù huà yě bù shuō} „egy szót sem szól".',
      more: [
        'A {也|yě} helyett {都|dōu} is állhat: {一点儿都不难|yìdiǎnr dōu bù nán}.',
        'A tárgy itt az ige <b>elé</b> kerül: {一个字也不认识|yí ge zì yě bú rènshi} „egy írásjegyet sem ismer".'
      ],
      examples: [
        { zh: '{现在|xiàn·zài}{汉语|Hàn·yǔ}{一点儿|yì·diǎnr}{也|yě}{不|bù}{难|nán}{了|le}。', hu: 'Most már egyáltalán nem nehéz a kínai.' },
        { zh: '{今天|jīn·tiān}{我|wǒ}{一|yì}{口|kǒu}{水|shuǐ}{也|yě}{没|méi}{喝|hē}。', hu: 'Ma egy korty vizet sem ittam.' },
        { zh: '{教室|jiào·shì}{里|li}{一|yí}{个|ge}{人|rén}{也|yě}{没|méi}{有|yǒu}。', hu: 'A teremben egy ember sincs.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{没|méi}{喝|hē}{一|yì}{口|kǒu}{水|shuǐ}{也|yě}。', good: '{我|wǒ}{一|yì}{口|kǒu}{水|shuǐ}{也|yě}{没|méi}{喝|hē}。', why: 'Az „egy … sem" az ige elé kerül, a {也|yě} közvetlenül a tagadás elé.' }
      ]
    },
    {
      title: '{极了|jí le} · {得很|de hěn} · {多了|duō le}', sub: 'fokozók a melléknév után',
      pattern: 'melléknév + {极了|jí le} / {得很|de hěn} / {多了|duō le}',
      body: 'Néhány fokozó a melléknév <b>után</b> áll: {漂亮极了|piàoliang jí le} „gyönyörű, rendkívül szép", {热得很|rè de hěn} „nagyon meleg", {好多了|hǎo duō le} „sokkal jobb" (összehasonlításban, HSK 2 11. lecke). Mások — {很|hěn}, {非常|fēicháng}, {太|tài} … {了|le}, {特别|tèbié} — a melléknév <b>előtt</b>.',
      tables: [
        { caption: 'Fokozók',
          head: ['Előtte', 'Utána'],
          rows: [
            ['{很|hěn}{好|hǎo} — jó', '{好|hǎo}{得|de}{很|hěn} — nagyon jó'],
            ['{非常|fēi·cháng}{好|hǎo} — nagyon jó', '{好|hǎo}{极|jí}{了|le} — kiváló'],
            ['{特别|tè·bié}{好|hǎo} — különösen jó', '{好|hǎo}{多|duō}{了|le} — sokkal jobb']
          ] }
      ],
      examples: [
        { zh: '{公园|gōng·yuán}{里|li}{的|de}{花|huā}{漂亮|piào·liang}{极|jí}{了|le}！', hu: 'Gyönyörűek a virágok a parkban!' },
        { zh: '{今天|jīn·tiān}{热|rè}{得|de}{很|hěn}。', hu: 'Ma nagyon meleg van.' }
      ],
      mistakes: [
        { bad: '{很|hěn}{漂亮|piào·liang}{极|jí}{了|le}', good: '{漂亮|piào·liang}{极|jí}{了|le}', why: 'Egy melléknévhez egy fokozó: a {极了|jí le} mellé nem kell {很|hěn}.' }
      ]
    }
  ],
  phrases: [
    { zh: '{漂亮|piào·liang}{极|jí}{了|le}！', hu: 'Gyönyörű!' },
    { zh: '{越|yuè}{快|kuài}{越|yuè}{好|hǎo}。', hu: 'Minél gyorsabban, annál jobb.' },
    { zh: '{一点儿|yì·diǎnr}{也|yě}{不|bù}{难|nán}。', hu: 'Egyáltalán nem nehéz.' },
    { zh: '{正好|zhèng·hǎo}{相反|xiāng·fǎn}。', hu: 'Épp fordítva.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{越来越|yuè lái yuè}', pinyin: 'yuè lái yuè', hu: 'egyre (inkább)' },
        { zh: '{越|yuè}', pinyin: 'yuè', hu: 'minél …, annál …' },
        { zh: '{暖和|nuǎn·huo}', pinyin: 'nuǎnhuo', hu: 'kellemesen meleg' },
        { zh: '{花|huā}', pinyin: 'huā', hu: 'virág' },
        { zh: '{极了|jí le}', pinyin: 'jí le', hu: 'rendkívül (mn. után)' },
        { zh: '{短|duǎn}', pinyin: 'duǎn', hu: 'rövid' },
        { zh: '{美|měi}', pinyin: 'měi', hu: 'szép' },
        { zh: '{有意思|yǒu yì·si}', pinyin: 'yǒu yìsi', hu: 'érdekes' },
        { zh: '{相反|xiāng·fǎn}', pinyin: 'xiāngfǎn', hu: 'ellentétes, fordított' },
        { zh: '{冰淇淋|bīng·qí·lín}', pinyin: 'bīngqílín', hu: 'fagylalt' },
        { zh: '{特别|tè·bié}', pinyin: 'tèbié', hu: 'különösen' },
        { zh: '{生气|shēng qì}', pinyin: 'shēng qì', hu: 'mérges, haragszik' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{正好|zhèng·hǎo}', pinyin: 'zhènghǎo', hu: 'épp, pont' },
        { zh: '{口|kǒu}', pinyin: 'kǒu', hu: 'száj; korty (mérőszó)' },
        { zh: '{认真|rèn·zhēn}', pinyin: 'rènzhēn', hu: 'lelkiismeretes, alapos' },
        { zh: '{热情|rè·qíng}', pinyin: 'rèqíng', hu: 'kedves, szívélyes' }
      ] }
  ],
  culture: [
    { title: 'Tavasz Pekingben', text: 'A pekingi tavasz rövid: márciusban még hideg is lehet, májusban már kánikula. Áprilisban a parkokban virágzik a barack, a magnólia és a cseresznye, a fűzfák magja pedig fehér pihékként ({柳絮|liǔxù}) száll a levegőben — sokan ilyenkor maszkot viselnek miatta. A hétvégi virágnézés kedvelt családi program.' },
    { title: 'Négy írásjegyű szólások', text: 'A kínai nyelv tele van négy írásjegyből álló, rögzült kifejezésekkel ({成语|chéngyǔ}). Sok közülük régi történetből ered. Egy könnyű, gyakori példa: {熟能生巧|shú néng shēng qiǎo} — szó szerint „a jártasságból ügyesség születik", azaz „gyakorlat teszi a mestert". Aki néhányat használ, azt a kínaiak nagyon megdicsérik.' }
  ],
  reading: {
    title: '{我|wǒ}{和|hé}{汉语|Hàn·yǔ}', titleHu: 'Én és a kínai',
    text: [
      { zh: '{我|wǒ}{学|xué}{汉语|Hàn·yǔ}{已经|yǐ·jīng}{两|liǎng}{年|nián}{多|duō}{了|le}。', hu: 'Már több mint két éve tanulok kínaiul.' },
      { zh: '{刚|gāng}{开始|kāi·shǐ}{的|de}{时候|shí·hou}，{我|wǒ}{一|yí}{个|ge}{汉字|Hàn·zì}{也|yě}{不|bú}{认识|rèn·shi}。', hu: 'Eleinte egyetlen írásjegyet sem ismertem.' },
      { zh: '{现在|xiàn·zài}{我|wǒ}{认识|rèn·shi}{的|de}{字|zì}{越来越|yuè lái yuè}{多|duō}，{也|yě}{越来越|yuè lái yuè}{喜欢|xǐ·huan}{看|kàn}{中文|Zhōng·wén}{书|shū}{了|le}。', hu: 'Most egyre több írásjegyet ismerek, és egyre jobban szeretek kínai könyveket olvasni.', par: true },
      { zh: '{我|wǒ}{觉得|jué·de}{汉语|Hàn·yǔ}{越|yuè}{学|xué}{越|yuè}{有|yǒu}{意思|yì·si}，{一点儿|yì·diǎnr}{也|yě}{不|bù}{难|nán}。', hu: 'Úgy érzem, a kínai minél többet tanulom, annál érdekesebb, és egyáltalán nem nehéz.' },
      { zh: '{我|wǒ}{的|de}{老师|lǎo·shī}{又|yòu}{认真|rèn·zhēn}{又|yòu}{热情|rè·qíng}，{她|tā}{的|de}{课|kè}{有|yǒu}{意思|yì·si}{极|jí}{了|le}！', hu: 'A tanárnőm lelkiismeretes is, kedves is, az órái rendkívül érdekesek!', par: true }
    ],
    words: [ { zh: '{中文|Zhōng·wén}', hu: 'kínai (nyelv, írás)' } ],
    questions: [
      { q: 'Mióta tanul Anna kínaiul?', a: 'több mint két éve', wrong: ['egy éve', 'fél éve', 'öt éve'], why: '{已经两年多了|yǐjīng liǎng nián duō le}.' },
      { q: 'Hány írásjegyet ismert eleinte?', a: 'egyet sem', wrong: ['százat', 'néhányat', 'nagyon sokat'], why: '{一个汉字也不认识|yí ge Hànzì yě bú rènshi}.' },
      { q: 'Milyennek tartja Anna a kínait?', a: 'egyre érdekesebb, egyáltalán nem nehéz', wrong: ['egyre nehezebb és unalmasabb', 'nehéz, de nagyon hasznos', 'könnyű, de elég unalmas'], why: '{越学越有意思，一点儿也不难|yuè xué yuè yǒu yìsi, yìdiǎnr yě bù nán}.' },
      { q: 'Milyen a tanárnője?', a: 'lelkiismeretes és kedves', wrong: ['szigorú és unalmas', 'fiatal és vicces', 'idős és csendes'], why: '{又认真又热情|yòu rènzhēn yòu rèqíng}.' }
    ]
  },
  quiz: [
    { q: '„Egyre melegebb van."', a: '{天气|tiān·qì}{越来越|yuè lái yuè}{暖和|nuǎn·huo}{了|le}。', wrong: ['{天气|tiān·qì}{越来越|yuè lái yuè}{很|hěn}{暖和|nuǎn·huo}{了|le}。', '{天气|tiān·qì}{暖和|nuǎn·huo}{越来越|yuè lái yuè}{了|le}。', '{越来越|yuè lái yuè}{天气|tiān·qì}{了|le}{暖和|nuǎn·huo}。'], why: '{越来越|yuè lái yuè} + melléknév + {了|le}.', point: 1 },
    { q: 'Miért hibás: {我越来越很喜欢北京|wǒ yuè lái yuè hěn xǐhuan Běijīng}?', a: 'a {越来越|yuè lái yuè} után nem állhat {很|hěn}', wrong: ['a {越来越|yuè lái yuè} a mondat végére kerül', 'a {喜欢|xǐhuan} helyett {爱|ài} kell', 'nem hibás, így helyes'], why: '{我越来越喜欢北京|wǒ yuè lái yuè xǐhuan Běijīng}.', point: 1 },
    { q: 'Mit jelent: {你说得越来越好了|nǐ shuō de yuè lái yuè hǎo le}。', a: 'Egyre jobban beszélsz.', wrong: ['Minél többet beszélsz, annál jobb.', 'Jobban beszélsz, mint én.', 'Mindig is jól beszéltél.'], why: 'Ige + {得|de} + {越来越|yuè lái yuè} + mn.', point: 1 },
    { q: '„Minél többet tanulom, annál érdekesebb."', a: '{越|yuè}{学|xué}{越|yuè}{有|yǒu}{意思|yì·si}。', wrong: ['{越来越|yuè lái yuè}{学|xué}{有|yǒu}{意思|yì·si}。', '{学|xué}{越|yuè}{有|yǒu}{意思|yì·si}{越|yuè}。', '{越|yuè}{有|yǒu}{意思|yì·si}{越|yuè}{学|xué}{了|le}。'], why: '{越|yuè} + feltétel, {越|yuè} + következmény.', point: 2 },
    { q: 'Mit jelent: {雨越下越大|yǔ yuè xià yuè dà}。', a: 'Egyre jobban esik.', wrong: ['Elállt az eső.', 'Nagy eső volt tegnap.', 'Mindjárt esni fog.'], why: '{越下越大|yuè xià yuè dà} „minél tovább esik, annál erősebben".', point: 2 },
    { q: 'Mit jelent: {越快越好|yuè kuài yuè hǎo}。', a: 'Minél gyorsabban, annál jobb.', wrong: ['Túl gyors, ez nem jó.', 'Gyorsan és jól.', 'Egyre gyorsabb.'], why: '{越|yuè} … {越|yuè} ….', point: 2 },
    { q: '„Olcsó is, finom is."', a: '{又|yòu}{便宜|pián·yi}{又|yòu}{好吃|hǎo·chī}', wrong: ['{又|yòu}{便宜|pián·yi}{也|yě}{好吃|hǎo·chī}', '{便宜|pián·yi}{又|yòu}{好吃|hǎo·chī}{又|yòu}', '{又|yòu}{又|yòu}{便宜|pián·yi}{好吃|hǎo·chī}'], why: '{又|yòu} + mn.₁ + {又|yòu} + mn.₂.', point: 3 },
    { q: 'Melyik illik a legkevésbé?', a: '{又|yòu}{好吃|hǎo·chī}{又|yòu}{贵|guì}', wrong: ['{又|yòu}{累|lèi}{又|yòu}{饿|è}', '{又|yòu}{便宜|pián·yi}{又|yòu}{好|hǎo}', '{又|yòu}{高|gāo}{又|yòu}{帅|shuài}'], why: 'A {又|yòu} … {又|yòu} … azonos irányú tulajdonságokat köt össze; ellentétre a {但是|dànshì} való.', point: 3 },
    { q: '„Egyáltalán nem nehéz."', a: '{一点儿|yì·diǎnr}{也|yě}{不|bù}{难|nán}。', wrong: ['{一点儿|yì·diǎnr}{不|bù}{难|nán}{也|yě}。', '{有点儿|yǒu·diǎnr}{也|yě}{不|bù}{难|nán}。', '{不|bù}{难|nán}{一点儿|yì·diǎnr}{也|yě}。'], why: '{一点儿也不|yìdiǎnr yě bù} + melléknév.', point: 4 },
    { q: '„Egy korty vizet sem ittam."', a: '{我|wǒ}{一|yì}{口|kǒu}{水|shuǐ}{也|yě}{没|méi}{喝|hē}。', wrong: ['{我|wǒ}{没|méi}{喝|hē}{一|yì}{口|kǒu}{水|shuǐ}{也|yě}。', '{我|wǒ}{一|yì}{口|kǒu}{水|shuǐ}{也|yě}{喝|hē}{没|méi}。', '{一|yì}{口|kǒu}{也|yě}{我|wǒ}{水|shuǐ}{没|méi}{喝|hē}。'], why: '{一|yī} + mérőszó + főnév + {也没|yě méi} + ige.', point: 4 },
    { q: 'Mit jelent: {一个人也没来|yí ge rén yě méi lái}。', a: 'Egy ember sem jött el.', wrong: ['Csak egy ember jött el.', 'Egy bizonyos ember nem jött el.', 'Mindenki eljött.'], why: '{一|yī} … {也没|yě méi} „egy … sem".', point: 4 },
    { q: '„Gyönyörű!" (rendkívül szép)', a: '{漂亮|piào·liang}{极|jí}{了|le}！', wrong: ['{极|jí}{漂亮|piào·liang}{了|le}！', '{漂亮|piào·liang}{了|le}{极|jí}！', '{很|hěn}{漂亮|piào·liang}{极|jí}{了|le}！'], why: 'Melléknév + {极了|jí le}.', point: 5 },
    { q: 'Mit jelent: {今天热得很|jīntiān rè de hěn}。', a: 'Ma nagyon meleg van.', wrong: ['Ma egy kicsit meleg van.', 'Ma nincs meleg.', 'Ma melegebb lesz.'], why: 'Melléknév + {得很|de hěn} „nagyon".', point: 5 },
    { q: 'Melyik fokozó áll a melléknév ELŐTT?', a: '{非常|fēi·cháng}', wrong: ['{极了|jí le}', '{得很|de hěn}', '{多了|duō le}'], why: 'A {极了|jí le}, {得很|de hěn}, {多了|duō le} a melléknév után áll.', point: 5 },
    { q: 'Mit jelent a {暖和|nuǎnhuo}?', a: 'kellemesen meleg', wrong: ['forró, perzselő', 'hűvös, szeles', 'párás, fülledt'], why: '{天气越来越暖和了|tiānqì yuè lái yuè nuǎnhuo le}.' },
    { q: 'Mit jelent: {正好相反|zhènghǎo xiāngfǎn}。', a: 'Épp fordítva.', wrong: ['Épp jókor.', 'Pont ugyanígy.', 'Nagyon helyes.'], why: '{相反|xiāngfǎn} „ellentétes".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 4. LECKE — lehetőség: ige + 得 / 不 + kieg., 得了 / 不了, potenciális vagy 能, 突然
   ════════════════════════════════════════════════════ */
{
  id: 'l34', no: 34, badge: '4', kicker: 'HSK 3 · 4. lecke', label: 'HSK 3 · 4. lecke',
  title: 'Nem találom! — képes vagy nem képes',
  lead: 'Kifejezed, hogy egy eredmény elérhető-e: meg tudod-e érteni (看得懂吗？), meg tudod-e találni (找不到), be tudsz-e menni (进不去), és hogy belefér-e még az időbe (来得及).',
  cando: [
    'Lehetőséget fejezel ki: ige + 得 / 不 + eredménykiegészítő (看得懂, 找不到).',
    'Irányjelölővel is: 进不去, 回得来, 走不动.',
    'Használod a 得了 / 不了 alakot: 吃不了, 忘不了, és a 来得及 / 来不及 párt.',
    'Megkülönbözteted: 没找到 — 找不到, 不能进去 — 进不去.'
  ],
  intro: [
    'Este van, David a kollégium előtt áll: elveszett a kulcsa, nem tud bemenni. Liu Fang segít neki kitalálni, hol hagyhatta, és hogy odaérnek-e még, mielőtt a könyvtár bezár.',
    'A kínai a „tudja-e (elérni az eredményt)" kérdést nem segédigével, hanem az eredménykiegészítő megváltoztatásával fejezi ki: {看懂|kàndǒng} „megért (olvasva)" → {看得懂|kàn de dǒng} „meg tudja érteni" → {看不懂|kàn bu dǒng} „nem tudja megérteni". Ezt <b>lehetőséget kifejező kiegészítőnek</b> hívjuk.'
  ],
  dialogue: {
    title: 'Hol a kulcs?',
    scene: 'Este a kollégium előtt. David nem talál a kulcsára; Liu Fang épp arra jár.',
    lines: [
      { who: 'Liu Fang', zh: '{大卫|Dà·wèi}，{你|nǐ}{怎么|zěn·me}{站|zhàn}{在|zài}{外边|wài·bian}？', hu: 'David, miért állsz kint?' },
      { who: 'David', zh: '{我|wǒ}{的|de}{钥匙|yào·shi}{突然|tū·rán}{找|zhǎo}{不|bu}{到|dào}{了|le}，{进|jìn}{不|bu}{去|qù}。', hu: 'Hirtelen nem találom a kulcsomat, nem tudok bemenni.' },
      { who: 'Liu Fang', zh: '{你|nǐ}{想|xiǎng}{想|xiang}，{最后|zuì·hòu}{一|yí}{次|cì}{用|yòng}{是|shì}{什么|shén·me}{时候|shí·hou}？', hu: 'Gondold végig, mikor használtad utoljára?' },
      { who: 'David', zh: '{下午|xià·wǔ}{在|zài}{图书馆|tú·shū·guǎn}{还|hái}{在|zài}……{可能|kě·néng}{忘|wàng}{在|zài}{那儿|nàr}{了|le}。', hu: 'Délután a könyvtárban még megvolt… Talán ott felejtettem.' },
      { who: 'Liu Fang', zh: '{图书馆|tú·shū·guǎn}{十|shí}{点|diǎn}{关|guān}{门|mén}，{现在|xiàn·zài}{去|qù}{还|hái}{来|lái}{得|de}{及|jí}。', hu: 'A könyvtár tízkor zár, ha most indulsz, még odaérsz.' },
      { who: 'David', zh: '{太|tài}{远|yuǎn}{了|le}，{我|wǒ}{走|zǒu}{不|bu}{动|dòng}{了|le}……{今天|jīn·tiān}{打|dǎ}{了|le}{三|sān}{个|ge}{小时|xiǎo·shí}{篮球|lán·qiú}。', hu: 'Túl messze van, már nem bírok gyalogolni… ma három órát kosaraztam.' },
      { who: 'Liu Fang', zh: '{那|nà}{我|wǒ}{陪|péi}{你|nǐ}{骑|qí}{车|chē}{去|qù}{吧|ba}，{十|shí}{分钟|fēn·zhōng}{就|jiù}{到|dào}{得|de}{了|liǎo}。', hu: 'Akkor elkísérlek biciklivel, tíz perc alatt odaérünk.' }
    ],
    notes: [
      'A {钥匙|yàoshi} „kulcs", a {关门|guān mén} „bezár (üzlet, intézmény)".',
      'A {来得及|lái de jí} „még belefér az időbe, odaér"; tagadva {来不及|lái bu jí} „már nem fér bele, elkésik".',
      'A {陪|péi} „elkísér, társaságot nyújt"; a {骑车|qí chē} „biciklizik".'
    ]
  },
  points: [
    {
      title: 'ige + {得|de} / {不|bu} + eredmény', sub: 'meg tudja érteni — nem tudja megtalálni',
      pattern: 'ige + {得|de} + kiegészítő（képes） · ige + {不|bu} + kiegészítő（nem képes）',
      body: 'Az eredménykiegészítős ige (HSK 2 9. lecke) közé {得|de} vagy {不|bu} kerül, és így azt fejezi ki, hogy az eredmény <b>elérhető-e</b>: {看得懂|kàn de dǒng} „meg tudja érteni", {看不懂|kàn bu dǒng} „nem tudja megérteni", {找不到|zhǎo bu dào} „nem találja (meg)", {听得见|tīng de jiàn} „hallja", {写不完|xiě bu wán} „nem tudja befejezni (az írást)". A {得|de} és a {不|bu} semleges tónusú.',
      tables: [
        { caption: 'Eredmény és lehetőség',
          head: ['Eredmény', 'Képes', 'Nem képes'],
          rows: [
            ['{看|kàn}{懂|dǒng}', '{看|kàn}{得|de}{懂|dǒng}', '{看|kàn}{不|bu}{懂|dǒng}'],
            ['{找|zhǎo}{到|dào}', '{找|zhǎo}{得|de}{到|dào}', '{找|zhǎo}{不|bu}{到|dào}'],
            ['{听|tīng}{见|jiàn}', '{听|tīng}{得|de}{见|jiàn}', '{听|tīng}{不|bu}{见|jiàn}'],
            ['{做|zuò}{完|wán}', '{做|zuò}{得|de}{完|wán}', '{做|zuò}{不|bu}{完|wán}']
          ] }
      ],
      examples: [
        { zh: '{这|zhè}{本|běn}{书|shū}{你|nǐ}{看|kàn}{得|de}{懂|dǒng}{吗|ma}？', hu: 'Érted ezt a könyvet? (Meg tudod érteni?)' },
        { zh: '{我|wǒ}{的|de}{钥匙|yào·shi}{找|zhǎo}{不|bu}{到|dào}{了|le}。', hu: 'Nem találom a kulcsomat.' },
        { zh: '{你|nǐ}{说|shuō}{大|dà}{声|shēng}{一点儿|yì·diǎnr}，{我|wǒ}{听|tīng}{不|bu}{见|jiàn}。', hu: 'Beszélj hangosabban, nem hallom.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{不|bú}{看|kàn}{懂|dǒng}。', good: '{我|wǒ}{看|kàn}{不|bu}{懂|dǒng}。', why: 'A {不|bu} az ige és a kiegészítő közé kerül.' }
      ]
    },
    {
      title: 'ige + {得|de} / {不|bu} + irány', sub: 'nem tud bemenni, vissza tud jönni',
      pattern: 'ige + {得|de} / {不|bu} + irányjelölő',
      body: 'Az irányjelölőkkel (HSK 3 2. lecke) ugyanígy: {进不去|jìn bu qù} „nem tud bemenni", {回得来|huí de lái} „vissza tud jönni", {拿不上去|ná bu shàngqù} „nem bírja felvinni", {站不起来|zhàn bu qǐlái} „nem tud felállni". Egy különleges kiegészítő a {动|dòng} „mozdul": {走不动|zǒu bu dòng} „nem bír (tovább) menni", {搬不动|bān bu dòng} „nem bírja megmozdítani".',
      examples: [
        { zh: '{钥匙|yào·shi}{找|zhǎo}{不|bu}{到|dào}，{我|wǒ}{进|jìn}{不|bu}{去|qù}。', hu: 'Nem találom a kulcsot, nem tudok bemenni.' },
        { zh: '{他|tā}{明天|míng·tiān}{回|huí}{得|de}{来|lái}{吗|ma}？', hu: 'Vissza tud jönni holnapra?' },
        { zh: '{箱子|xiāng·zi}{太|tài}{重|zhòng}{了|le}，{我|wǒ}{搬|bān}{不|bu}{动|dòng}。', hu: 'A doboz túl nehéz, nem bírom megmozdítani.' }
      ]
    },
    {
      title: '{得了|de liǎo} · {不了|bu liǎo} · {来得及|lái de jí}', sub: 'bírja-e, belefér-e',
      pattern: 'ige + {得|de} / {不|bu} + {了|liǎo} · {来得及|lái de jí} / {来不及|lái bu jí}',
      body: 'A {了|liǎo} (itt 3. tónusú!) kiegészítőként azt jelenti: „végig tudja csinálni, képes rá": {吃不了|chī bu liǎo} „nem bírja megenni (túl sok)", {去不了|qù bu liǎo} „nem tud elmenni (akadály miatt)", {忘不了|wàng bu liǎo} „nem tudja elfelejteni", {到得了|dào de liǎo} „oda tud érni". Az időre vonatkozó pár: {来得及|lái de jí} „még belefér, odaér", {来不及|lái bu jí} „már nem fér bele".',
      more: [
        'Ugyanaz az írásjegy, két kiejtés: {了|le} (semleges, nyelvtani szó) és {了|liǎo} (kiegészítő, „végig").'
      ],
      examples: [
        { zh: '{菜|cài}{太|tài}{多|duō}{了|le}，{我|wǒ}{吃|chī}{不|bu}{了|liǎo}。', hu: 'Túl sok az étel, nem bírom megenni.' },
        { zh: '{明天|míng·tiān}{我|wǒ}{有|yǒu}{事|shì}，{去|qù}{不|bu}{了|liǎo}。', hu: 'Holnap dolgom van, nem tudok elmenni.' },
        { zh: '{快|kuài}{走|zǒu}{吧|ba}，{要|yào}{来|lái}{不|bu}{及|jí}{了|le}！', hu: 'Siessünk, mindjárt elkésünk!' }
      ]
    },
    {
      title: 'Lehetőség, tény vagy engedély?', sub: 'tény, képtelenség vagy tiltás',
      pattern: '{没|méi} + ige + kieg.（tény） · ige + {不|bu} + kieg.（képtelen） · {不能|bù néng} + ige（nem szabad / nincs módja）',
      body: 'Három hasonló tagadás, más jelentéssel. {我没找到|wǒ méi zhǎodào} „nem találtam meg" — <b>tény</b>. {我找不到|wǒ zhǎo bu dào} „nem tudom megtalálni" — <b>képtelenség</b>, akadály. {你不能进去|nǐ bù néng jìnqu} „nem szabad bemenned" — <b>tiltás, engedély</b> hiánya; míg {我进不去|wǒ jìn bu qù} „nem tudok bejutni (zárva van)".',
      more: [
        'Kérdés: {看得懂吗|kàn de dǒng ma}？ vagy igen-nem alakban {看得懂看不懂|kàn de dǒng kàn bu dǒng}？ Válasz: {看得懂|kàn de dǒng} / {看不懂|kàn bu dǒng}.'
      ],
      tables: [
        { caption: 'Három tagadás',
          head: ['Kínaiul', 'Jelentés'],
          rows: [
            ['{我|wǒ}{没|méi}{找|zhǎo}{到|dào}。', 'Nem találtam meg. (tény)'],
            ['{我|wǒ}{找|zhǎo}{不|bu}{到|dào}。', 'Nem tudom megtalálni. (képtelen)'],
            ['{你|nǐ}{不|bù}{能|néng}{进|jìn}{去|qu}。', 'Nem mehetsz be. (tilos)'],
            ['{我|wǒ}{进|jìn}{不|bu}{去|qù}。', 'Nem tudok bejutni. (akadály)']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{听|tīng}{得|de}{懂|dǒng}{听|tīng}{不|bu}{懂|dǒng}？——{听|tīng}{得|de}{懂|dǒng}。', hu: 'Érted? — Értem.' },
        { zh: '{门|mén}{关|guān}{着|zhe}，{我|wǒ}{进|jìn}{不|bu}{去|qù}。', hu: 'Zárva van az ajtó, nem tudok bemenni.' },
        { zh: '{这里|zhè·lǐ}{不|bù}{能|néng}{停车|tíng chē}。', hu: 'Itt nem szabad parkolni.' }
      ]
    },
    {
      title: '{突然|tūrán} · {忽然|hūrán}', sub: 'hirtelen',
      pattern: '{突然|tū·rán} / {忽然|hū·rán} + ige · {很|hěn}{突然|tū·rán}',
      body: 'Mindkettő „hirtelen", és az ige elé vagy a mondat elejére kerül: {钥匙突然找不到了|yàoshi tūrán zhǎo bu dào le} „hirtelen nem találom a kulcsot", {突然停电了|tūrán tíng diàn le} „hirtelen elment az áram". A {突然|tūrán} <b>melléknév</b> is lehet: {这件事很突然|zhè jiàn shì hěn tūrán} „ez nagyon váratlan", {突然的消息|tūrán de xiāoxi} „váratlan hír"; a {忽然|hūrán} csak határozószó.',
      examples: [
        { zh: '{突然|tū·rán}{停|tíng}{电|diàn}{了|le}。', hu: 'Hirtelen elment az áram.' },
        { zh: '{他|tā}{忽然|hū·rán}{站|zhàn}{起|qi}{来|lai}{走|zǒu}{了|le}。', hu: 'Hirtelen felállt és elment.' },
        { zh: '{这|zhè}{个|ge}{消息|xiāo·xi}{太|tài}{突然|tū·rán}{了|le}。', hu: 'Ez a hír túl váratlan.' }
      ],
      mistakes: [
        { bad: '{这|zhè}{件|jiàn}{事|shì}{很|hěn}{忽然|hū·rán}。', good: '{这|zhè}{件|jiàn}{事|shì}{很|hěn}{突然|tū·rán}。', why: 'Melléknévként csak a {突然|tūrán} állhat.' }
      ]
    }
  ],
  phrases: [
    { zh: '{我|wǒ}{听|tīng}{不|bu}{懂|dǒng}。', hu: 'Nem értem.' },
    { zh: '{还|hái}{来|lái}{得|de}{及|jí}。', hu: 'Még belefér az időbe.' },
    { zh: '{来|lái}{不|bu}{及|jí}{了|le}！', hu: 'Már késő! Nem érünk oda!' },
    { zh: '{我|wǒ}{陪|péi}{你|nǐ}{去|qù}{吧|ba}。', hu: 'Elkísérlek.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{钥匙|yào·shi}', pinyin: 'yàoshi', hu: 'kulcs' },
        { zh: '{突然|tū·rán}', pinyin: 'tūrán', hu: 'hirtelen; váratlan' },
        { zh: '{忽然|hū·rán}', pinyin: 'hūrán', hu: 'hirtelen' },
        { zh: '{用|yòng}', pinyin: 'yòng', hu: 'használ' },
        { zh: '{关|guān}', pinyin: 'guān', hu: 'bezár, kikapcsol' },
        { zh: '{来得及|lái de jí}', pinyin: 'lái de jí', hu: 'belefér az időbe' },
        { zh: '{来不及|lái bu jí}', pinyin: 'lái bu jí', hu: 'nem fér bele, elkésik' },
        { zh: '{动|dòng}', pinyin: 'dòng', hu: 'mozdul, mozog' },
        { zh: '{陪|péi}', pinyin: 'péi', hu: 'elkísér' },
        { zh: '{骑|qí}', pinyin: 'qí', hu: 'lovagol; (biciklin) megy' },
        { zh: '{声音|shēng·yīn}', pinyin: 'shēngyīn', hu: 'hang' },
        { zh: '{清楚|qīng·chu}', pinyin: 'qīngchu', hu: 'tiszta, világos' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{停电|tíng diàn}', pinyin: 'tíng diàn', hu: 'áramszünet' },
        { zh: '{消息|xiāo·xi}', pinyin: 'xiāoxi', hu: 'hír' },
        { zh: '{一辈子|yí·bèi·zi}', pinyin: 'yíbèizi', hu: 'egész életen át' },
        { zh: '{串|chuàn}', pinyin: 'chuàn', hu: 'csomó, füzér (mérőszó)' }
      ] }
  ],
  culture: [
    { title: 'Kollégiumi kapuzárás', text: 'Sok kínai egyetemi kollégiumban este 11 körül bezárják a kaput, és a portás — akit a diákok gyakran {宿管阿姨|sùguǎn āyí} „kollégiumi néninek" hívnak — csak indokolt esetben enged be. Aki kint reked, az a barátainál vagy egy közeli olcsó szállón tölti az éjszakát.' },
    { title: 'Kulcs nélkül', text: 'A kínai városokban egyre ritkább a hagyományos kulcs: a lakások ajtaján számkódos vagy ujjlenyomatos zár, a lakótelepek kapuján arcfelismerő kamera, az irodákban belépőkártya. Sokan a telefonjukkal nyitják az ajtót — így a „hol a kulcsom?" helyett inkább az a kérdés: „le van merülve a telefonom?"' }
  ],
  reading: {
    title: '{一|yí}{个|ge}{麻烦|má·fan}{的|de}{晚上|wǎn·shang}', titleHu: 'Egy bosszantó este',
    text: [
      { zh: '{昨天|zuó·tiān}{晚上|wǎn·shang}{大卫|Dà·wèi}{的|de}{钥匙|yào·shi}{找|zhǎo}{不|bu}{到|dào}{了|le}，{他|tā}{进|jìn}{不|bu}{了|liǎo}{宿舍|sù·shè}。', hu: 'Tegnap este David nem találta a kulcsát, nem tudott bejutni a kollégiumba.' },
      { zh: '{他|tā}{觉得|jué·de}{钥匙|yào·shi}{可能|kě·néng}{在|zài}{图书馆|tú·shū·guǎn}，{但是|dàn·shì}{他|tā}{太|tài}{累|lèi}{了|le}，{走|zǒu}{不|bu}{动|dòng}{了|le}。', hu: 'Úgy gondolta, a kulcs talán a könyvtárban van, de annyira fáradt volt, hogy már nem bírt gyalogolni.' },
      { zh: '{刘芳|Liú Fāng}{陪|péi}{他|tā}{骑|qí}{车|chē}{去|qù}{了|le}{图书馆|tú·shū·guǎn}，{九|jiǔ}{点|diǎn}{五十|wǔ·shí}{就|jiù}{到|dào}{了|le}，{还|hái}{来|lái}{得|de}{及|jí}。', hu: 'Liu Fang elkísérte biciklivel a könyvtárba; már 9:50-kor odaértek, még időben.', par: true },
      { zh: '{图书馆|tú·shū·guǎn}{的|de}{老师|lǎo·shī}{说|shuō}{她|tā}{看|kàn}{见|jiàn}{了|le}{一|yí}{串|chuàn}{钥匙|yào·shi}，{就|jiù}{在|zài}{桌子|zhuō·zi}{上|shang}。', hu: 'A könyvtáros azt mondta, látott egy kulcscsomót — ott volt az asztalon.' },
      { zh: '{大卫|Dà·wèi}{说|shuō}：“{这|zhè}{个|ge}{晚上|wǎn·shang}{我|wǒ}{一辈子|yí·bèi·zi}{也|yě}{忘|wàng}{不|bu}{了|liǎo}！”', hu: 'David azt mondta: „Ezt az estét soha életemben nem felejtem el!"', par: true }
    ],
    words: [ { zh: '{麻烦|má·fan}', hu: 'bosszantó, kellemetlen' } ],
    questions: [
      { q: 'Miért nem tudott bejutni David?', a: 'nem találta a kulcsát', wrong: ['zárva volt az épület', 'elfelejtette a kódot', 'nem volt bent senki'], why: '{钥匙找不到了|yàoshi zhǎo bu dào le}.' },
      { q: 'Miért nem akart gyalog menni?', a: 'nagyon fáradt volt', wrong: ['esett az eső', 'nem tudta az utat', 'nem volt ideje'], why: '{他太累了，走不动了|tā tài lèi le, zǒu bu dòng le}.' },
      { q: 'Odaértek időben?', a: 'igen, már 9:50-kor odaértek', wrong: ['nem, a könyvtár már zárva volt', 'igen, de a kulcs nem volt ott', 'nem, végül el sem indultak'], why: '{九点五十就到了，还来得及|jiǔ diǎn wǔshí jiù dào le, hái lái de jí}.' },
      { q: 'Hol volt a kulcs?', a: 'egy asztalon a könyvtárban', wrong: ['David zsebében', 'a kollégium előtt', 'Liu Fangnál'], why: '{就在桌子上|jiù zài zhuōzi shang}.' }
    ]
  },
  quiz: [
    { q: '„Nem találom a kulcsomat." (képtelen vagyok megtalálni)', a: '{我|wǒ}{的|de}{钥匙|yào·shi}{找|zhǎo}{不|bu}{到|dào}{了|le}。', wrong: ['{我|wǒ}{的|de}{钥匙|yào·shi}{不|bù}{找|zhǎo}{到|dào}{了|le}。', '{我|wǒ}{的|de}{钥匙|yào·shi}{找|zhǎo}{到|dào}{不|bù}{了|le}。', '{我|wǒ}{的|de}{钥匙|yào·shi}{没|méi}{不|bù}{找|zhǎo}{到|dào}。'], why: 'Ige + {不|bu} + kiegészítő.', point: 1 },
    { q: 'Mit jelent: {这本书你看得懂吗|zhè běn shū nǐ kàn de dǒng ma}？', a: 'Érted (meg tudod érteni) ezt a könyvet?', wrong: ['Elolvastad már ezt a könyvet?', 'Szereted ezt a könyvet?', 'Megmutatod nekem ezt a könyvet?'], why: '{看得懂|kàn de dǒng} „meg tudja érteni".', point: 1 },
    { q: '„Nem hallom, amit mondasz." (túl halk)', a: '{我|wǒ}{听|tīng}{不|bu}{见|jiàn}{你|nǐ}{说|shuō}{的|de}{话|huà}。', wrong: ['{我|wǒ}{不|bù}{听|tīng}{见|jiàn}{你|nǐ}{说|shuō}{的|de}{话|huà}。', '{我|wǒ}{听|tīng}{见|jiàn}{不|bù}{你|nǐ}{说|shuō}{的|de}{话|huà}。', '{我|wǒ}{没|méi}{听|tīng}{不|bu}{见|jiàn}{你|nǐ}{的|de}{话|huà}。'], why: '{听不见|tīng bu jiàn} „nem hallja".', point: 1 },
    { q: '„Nem tudok bemenni."', a: '{我|wǒ}{进|jìn}{不|bu}{去|qù}。', wrong: ['{我|wǒ}{不|bú}{进|jìn}{去|qù}{了|le}{吗|ma}。', '{我|wǒ}{进|jìn}{去|qù}{不|bù}。', '{我|wǒ}{没|méi}{进|jìn}{不|bu}{去|qù}。'], why: 'Ige + {不|bu} + irány.', point: 2 },
    { q: 'Mit jelent: {我走不动了|wǒ zǒu bu dòng le}。', a: 'Már nem bírok tovább menni.', wrong: ['Nem akarok menni.', 'Nem szabad mennem.', 'Nem tudom, merre menjek.'], why: '{走不动|zǒu bu dòng} „nem bír (tovább) menni".', point: 2 },
    { q: 'Mit jelent: {他明天回得来吗|tā míngtiān huí de lái ma}？', a: 'Vissza tud jönni holnapra?', wrong: ['Visszajött tegnap?', 'Holnap visszamegy?', 'Akar holnap visszajönni?'], why: '{回得来|huí de lái} „vissza tud jönni".', point: 2 },
    { q: 'Mit jelent?', zh: '{菜|cài}{太|tài}{多|duō}{了|le}，{我|wǒ}{吃|chī}{不|bu}{了|liǎo}。', a: 'Túl sok az étel, nem bírom megenni.', wrong: ['Túl sok az étel, nem szabad megennem.', 'Túl sok az étel, nem ízlik.', 'Túl kevés az étel, éhes maradok.'], why: '{吃不了|chī bu liǎo} „nem bírja megenni".', point: 3 },
    { q: 'Mit jelent: {这件事我忘不了|zhè jiàn shì wǒ wàng bu liǎo}。', a: 'Ezt soha nem tudom elfelejteni.', wrong: ['Ezt már elfelejtettem.', 'Ezt nem szabad elfelejteni.', 'Ezt még nem felejtettem el.'], why: '{忘不了|wàng bu liǎo} „nem tudja elfelejteni".', point: 3 },
    { q: '„Még odaérünk (belefér az időbe)."', a: '{还|hái}{来|lái}{得|de}{及|jí}。', wrong: ['{还|hái}{来|lái}{不|bu}{及|jí}。', '{还|hái}{没|méi}{来|lái}{呢|ne}。', '{还|hái}{来|lái}{了|le}。'], why: '{来得及|lái de jí} „belefér az időbe".', point: 3 },
    { q: 'Mi a különbség? {我没找到|wǒ méi zhǎodào} · {我找不到|wǒ zhǎo bu dào}', a: 'nem találtam meg (tény) · nem tudom megtalálni', wrong: ['nem tudom megtalálni · nem találtam meg (tény)', 'nem kerestem · nem akarom keresni', 'nincs különbség, mindkettő ugyanaz'], why: '{没|méi}: tény · ige + {不|bu} + kieg.: képtelenség.', point: 4 },
    { q: 'Mi a különbség? {不能进去|bù néng jìnqu} · {进不去|jìn bu qù}', a: 'nem szabad bemenni · nem lehet bejutni (akadály)', wrong: ['nem lehet bejutni · nem szabad bemenni', 'nem akar bemenni · nem ment be', 'nincs köztük semmi különbség'], why: '{不能|bù néng}: tiltás · {进不去|jìn bu qù}: akadály.', point: 4 },
    { q: '„Érted?" — igen-nem kérdéssel', a: '{你|nǐ}{听|tīng}{得|de}{懂|dǒng}{听|tīng}{不|bu}{懂|dǒng}？', wrong: ['{你|nǐ}{听|tīng}{得|de}{不|bu}{懂|dǒng}{吗|ma}？', '{你|nǐ}{听|tīng}{懂|dǒng}{得|de}{不|bù}{懂|dǒng}？', '{你|nǐ}{得|de}{听|tīng}{懂|dǒng}{不|bu}{听|tīng}？'], why: '{听得懂|tīng de dǒng} + {听不懂|tīng bu dǒng}.', point: 4 },
    { q: '„Hirtelen elment az áram."', a: '{突然|tū·rán}{停|tíng}{电|diàn}{了|le}。', wrong: ['{停|tíng}{电|diàn}{了|le}{突然|tū·rán}。', '{停|tíng}{突然|tū·rán}{电|diàn}{了|le}。', '{电|diàn}{停|tíng}{了|le}{突然|tū·rán}{吗|ma}。'], why: 'A {突然|tūrán} az ige elé vagy a mondat elejére kerül.', point: 5 },
    { q: 'Melyik lehet melléknév is?', a: '{突然|tū·rán}', wrong: ['{忽然|hū·rán}', 'mindkettő', 'egyik sem'], why: '{很突然|hěn tūrán} „nagyon váratlan".', point: 5 },
    { q: 'Mit jelent a {钥匙|yàoshi}?', a: 'kulcs', wrong: ['zár', 'ajtó', 'kártya'], why: '{我的钥匙找不到了|wǒ de yàoshi zhǎo bu dào le}.' },
    { q: 'Mit jelent: {我陪你去吧|wǒ péi nǐ qù ba}。', a: 'Elkísérlek.', wrong: ['Menj csak egyedül.', 'Majd később utánad megyek.', 'Te kísérj el engem.'], why: '{陪|péi} „elkísér".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 5. LECKE — időtartam + 了…了, …没…了, szétválasztható igék, 才 / 就, 知道 · 认识 · 了解
   ════════════════════════════════════════════════════ */
{
  id: 'l35', no: 35, badge: '5', kicker: 'HSK 3 · 5. lecke', label: 'HSK 3 · 5. lecke',
  title: 'Rég láttalak! — idő és ismeretség',
  lead: 'Megmondod, mióta tart valami (我们认识十年了), mióta nem történt meg (半年没见面了), helyesen bánsz a szétválasztható igékkel (见面, 帮忙), kifejezed, hogy valami korán vagy későn történt (就 / 才), és megkülönbözteted: 知道, 认识, 了解.',
  cando: [
    'Elmondod, mióta tart valami: 学了两年了, 认识十年了.',
    'Elmondod, mióta nem történt valami: 半年没见面了, 好久不见.',
    'Szétválasztható igéket használsz: 见个面, 跟他见面, 睡了八个小时的觉.',
    'Kifejezed a korai (就) és a késői (才) időpontot; megkülönbözteted: 知道 / 认识 / 了解.'
  ],
  intro: [
    'Anna a metrón összefut Xiao Yuval, akivel fél éve nem találkozott. Kiderül, hogy Xiao Yu már három hónapja dolgozik, és tíz éve ismeri Liu Fangot. A két lány elhatározza, hogy meglepetést szervez Liu Fang születésnapjára.',
    'A lecke az időtartam haladóbb kifejezéseit tanítja: mióta tart valami, mióta nem történt meg — és azt, hogy egyes kínai igék (például a {见面|jiàn miàn} „találkozik") valójában két részből állnak, amelyek szétválhatnak.'
  ],
  dialogue: {
    title: 'Találkozás a metrón',
    scene: 'Anna a metrón véletlenül összefut Xiao Yuval, akivel régen nem találkozott.',
    lines: [
      { who: 'Xiao Yu', zh: '{安娜|Ān·nà}！{好久|hǎo jiǔ}{不|bú}{见|jiàn}！{我们|wǒ·men}{有|yǒu}{半|bàn}{年|nián}{没|méi}{见|jiàn}{面|miàn}{了|le}{吧|ba}？', hu: 'Anna! Rég láttalak! Már fél éve nem találkoztunk, ugye?' },
      { who: 'Anna', zh: '{对|duì}，{上|shàng}{次|cì}{见|jiàn}{面|miàn}{是|shì}{在|zài}{咖啡馆|kā·fēi·guǎn}。{你|nǐ}{最近|zuì·jìn}{忙|máng}{什么|shén·me}{呢|ne}？', hu: 'Igen, legutóbb a kávézóban találkoztunk. Mivel vagy mostanában elfoglalva?' },
      { who: 'Xiao Yu', zh: '{我|wǒ}{在|zài}{一|yì}{家|jiā}{公司|gōng·sī}{工作|gōng·zuò}，{已经|yǐ·jīng}{工作|gōng·zuò}{三|sān}{个|ge}{月|yuè}{了|le}。{每天|měi·tiān}{晚上|wǎn·shang}{九|jiǔ}{点|diǎn}{才|cái}{下|xià}{班|bān}。', hu: 'Egy cégnél dolgozom, már három hónapja. Esténként csak kilenckor végzek.' },
      { who: 'Anna', zh: '{这么|zhè·me}{晚|wǎn}！{你|nǐ}{认识|rèn·shi}{刘芳|Liú Fāng}{多|duō}{长|cháng}{时间|shí·jiān}{了|le}？', hu: 'Ilyen későn! Mióta ismered Liu Fangot?' },
      { who: 'Xiao Yu', zh: '{我们|wǒ·men}{认识|rèn·shi}{十|shí}{年|nián}{了|le}，{中学|zhōng·xué}{的|de}{时候|shí·hou}{就|jiù}{是|shì}{同学|tóng·xué}。', hu: 'Tíz éve ismerjük egymást, már a középiskolában osztálytársak voltunk.' },
      { who: 'Anna', zh: '{真|zhēn}{好|hǎo}！{你|nǐ}{知道|zhī·dào}{吗|ma}？{她|tā}{下|xià}{个|ge}{月|yuè}{过|guò}{生日|shēng·rì}，{我们|wǒ·men}{给|gěi}{她|tā}{准备|zhǔn·bèi}{一|yí}{个|ge}{惊喜|jīng·xǐ}{吧|ba}！', hu: 'De jó! Tudod mit? Jövő hónapban lesz a születésnapja — készítsünk neki meglepetést!' },
      { who: 'Xiao Yu', zh: '{好|hǎo}{主意|zhǔ·yi}！{我|wǒ}{给|gěi}{你|nǐ}{打|dǎ}{电话|diàn·huà}，{我们|wǒ·men}{见|jiàn}{个|ge}{面|miàn}{再|zài}{聊|liáo}。', hu: 'Jó ötlet! Felhívlak, találkozzunk, és megbeszéljük.' }
    ],
    notes: [
      'A {好久不见|hǎojiǔ bú jiàn} „rég láttalak" kötött köszönés.',
      'A {下班|xià bān} „végez a munkával" — párja a {上班|shàng bān} „munkába megy, dolgozik".',
      'A {中学|zhōngxué} „középiskola", a {同学|tóngxué} „osztálytárs, évfolyamtárs", a {主意|zhǔyi} „ötlet", a {惊喜|jīngxǐ} „(kellemes) meglepetés".'
    ]
  },
  points: [
    {
      title: 'Mióta? — ige + {了|le} + időtartam + {了|le}', sub: 'még tart, vagy már vége?',
      pattern: 'ige + {了|le} + időtartam（vége） · ige + {了|le} + időtartam + {了|le}（még tart） · ige + időtartam + {了|le}',
      body: 'Egy {了|le}: {我学了两年|wǒ xuéle liǎng nián} „két évig tanultam (és abbahagytam)". Két {了|le}: {我学了两年了|wǒ xuéle liǎng nián le} „két éve tanulom (és most is tanulom)". A pillanatnyi igéknél ({认识|rènshi} „megismer", {来|lái}, {毕业|bì yè}, {结婚|jié hūn}) az időtartam azt mondja meg, <b>mennyi idő telt el</b> azóta: {我们认识十年了|wǒmen rènshi shí nián le} „tíz éve ismerjük egymást", {他来中国三个月了|tā lái Zhōngguó sān ge yuè le} „három hónapja jött Kínába".',
      more: [
        'Kérdés: {你认识他多长时间了|nǐ rènshi tā duō cháng shíjiān le}？ „Mióta ismered?"',
        'Tárggyal az ige ismétlődhet: {她学汉语学了两年了|tā xué Hànyǔ xuéle liǎng nián le}.'
      ],
      examples: [
        { zh: '{我|wǒ}{已经|yǐ·jīng}{工作|gōng·zuò}{三|sān}{个|ge}{月|yuè}{了|le}。', hu: 'Már három hónapja dolgozom.' },
        { zh: '{我们|wǒ·men}{认识|rèn·shi}{十|shí}{年|nián}{了|le}。', hu: 'Tíz éve ismerjük egymást.' },
        { zh: '{他|tā}{毕业|bì yè}{两|liǎng}{年|nián}{了|le}。', hu: 'Két éve végzett.' }
      ],
      mistakes: [
        { bad: '{我们|wǒ·men}{认识|rèn·shi}{了|le}{十|shí}{年|nián}{前|qián}。', good: '{我们|wǒ·men}{认识|rèn·shi}{十|shí}{年|nián}{了|le}。', why: 'Az eltelt időt az ige utáni időtartam + {了|le} adja, nem a {前|qián}.' }
      ]
    },
    {
      title: 'időtartam + {没|méi} + ige + {了|le}', sub: 'mióta nem …?',
      pattern: '(A) + időtartam + {没|méi} + ige + {了|le}',
      body: 'Ha azt mondod, mióta <b>nem</b> történt meg valami, az időtartam a {没|méi} <b>elé</b> kerül: {我们半年没见面了|wǒmen bàn nián méi jiàn miàn le} „fél éve nem találkoztunk", {我三天没睡好了|wǒ sān tiān méi shuìhǎo le} „három napja nem alszom jól". A {好久|hǎojiǔ} „régóta" ugyanígy: {好久没下雨了|hǎojiǔ méi xià yǔ le} „régóta nem esett".',
      more: [
        'A kötött köszönés: {好久不见|hǎojiǔ bú jiàn} „rég láttalak" — itt kivételesen {不|bù} áll.',
        'Az időtartam előtt gyakori a {有|yǒu}: {我们有半年没见面了|wǒmen yǒu bàn nián méi jiàn miàn le} — „már (van) fél éve".'
      ],
      examples: [
        { zh: '{我们|wǒ·men}{有|yǒu}{半|bàn}{年|nián}{没|méi}{见|jiàn}{面|miàn}{了|le}。', hu: 'Már fél éve nem találkoztunk.' },
        { zh: '{她|tā}{两|liǎng}{个|ge}{月|yuè}{没|méi}{回|huí}{家|jiā}{了|le}。', hu: 'Két hónapja nem járt otthon.' }
      ],
      mistakes: [
        { bad: '{我们|wǒ·men}{没|méi}{见|jiàn}{面|miàn}{了|le}{半|bàn}{年|nián}。', good: '{我们|wǒ·men}{半|bàn}{年|nián}{没|méi}{见|jiàn}{面|miàn}{了|le}。', why: 'Tagadásnál az időtartam a {没|méi} elé kerül.' }
      ]
    },
    {
      title: 'Szétválasztható igék', sub: 'ige és tárgy egy szóban',
      pattern: 'ige-rész + ({了|le} / {过|guo} / időtartam / {个|ge}) + főnév-rész',
      body: 'Sok kínai „ige" valójában <b>ige + tárgy</b>: {见面|jiàn miàn} „találkozik" (szó szerint „arcot lát"), {帮忙|bāng máng} „segít" („a sürgést segíti"), {睡觉|shuì jiào}, {上班|shàng bān}, {毕业|bì yè}, {结婚|jié hūn}, {生气|shēng qì}. A két rész szétválhat: {见过一次面|jiànguo yí cì miàn} „egyszer találkoztak", {见个面|jiàn ge miàn} „találkozzunk egyet", {睡了八个小时的觉|shuìle bā ge xiǎoshí de jiào} „nyolc órát aludt", {帮了我很多忙|bāngle wǒ hěn duō máng} „sokat segített".',
      more: [
        '🔴 Utánuk <b>nem állhat</b> újabb tárgy: *{见面他|jiàn miàn tā}, *{帮忙我|bāng máng wǒ}. Helyesen: {跟他见面|gēn tā jiàn miàn}, {帮我|bāng wǒ} vagy {帮我的忙|bāng wǒ de máng}.'
      ],
      examples: [
        { zh: '{我们|wǒ·men}{见|jiàn}{个|ge}{面|miàn}{再|zài}{聊|liáo}{吧|ba}。', hu: 'Találkozzunk, és akkor megbeszéljük.' },
        { zh: '{我|wǒ}{明天|míng·tiān}{跟|gēn}{他|tā}{见|jiàn}{面|miàn}。', hu: 'Holnap találkozom vele.' },
        { zh: '{昨天|zuó·tiān}{我|wǒ}{只|zhǐ}{睡|shuì}{了|le}{五|wǔ}{个|ge}{小时|xiǎo·shí}{的|de}{觉|jiào}。', hu: 'Tegnap csak öt órát aludtam.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{见|jiàn}{面|miàn}{他|tā}{了|le}。', good: '{我|wǒ}{跟|gēn}{他|tā}{见|jiàn}{面|miàn}{了|le}。', why: 'A {见面|jiàn miàn} után nem állhat tárgy: a személy {跟|gēn}-nel elé kerül.' },
        { bad: '{请|qǐng}{你|nǐ}{帮|bāng}{忙|máng}{我|wǒ}。', good: '{请|qǐng}{你|nǐ}{帮|bāng}{我|wǒ}{一下|yí·xià}。', why: 'A {帮忙|bāng máng} után nem állhat tárgy.' }
      ]
    },
    {
      title: '{就|jiù} · {才|cái}', sub: 'már (korán) — csak (későn)',
      pattern: 'időpont / -tartam + {就|jiù} + ige + {了|le} · időpont / -tartam + {才|cái} + ige',
      body: 'A beszélő elvárásához képest: {就|jiù} — <b>korábban, gyorsabban</b> a vártnál: {他七点就来了|tā qī diǎn jiù lái le} „már hétkor megjött", {三天就学会了|sān tiān jiù xuéhuì le} „három nap alatt megtanulta". {才|cái} — <b>később, lassabban</b> a vártnál: {她九点才下班|tā jiǔ diǎn cái xià bān} „csak kilenckor végez", {三个月才学会|sān ge yuè cái xuéhuì} „csak három hónap alatt tanulta meg".',
      more: [
        '🔴 A {才|cái}-os mondat végére <b>nem</b> kerül {了|le}; a {就|jiù}-s mondat végén viszont rendszerint ott van.'
      ],
      tables: [
        { caption: 'Korán vagy későn?',
          head: ['Kínaiul', 'Magyarul'],
          rows: [
            ['{他|tā}{七|qī}{点|diǎn}{就|jiù}{来|lái}{了|le}。', 'Már hétkor megjött. (korán)'],
            ['{他|tā}{九|jiǔ}{点|diǎn}{才|cái}{来|lái}。', 'Csak kilenckor jött meg. (későn)']
          ] }
      ],
      examples: [
        { zh: '{每天|měi·tiān}{晚上|wǎn·shang}{九|jiǔ}{点|diǎn}{才|cái}{下|xià}{班|bān}。', hu: 'Esténként csak kilenckor végzek.' },
        { zh: '{她|tā}{早上|zǎo·shang}{七|qī}{点|diǎn}{就|jiù}{到|dào}{公司|gōng·sī}{了|le}。', hu: 'Már reggel hétkor beér a céghez.' }
      ],
      mistakes: [
        { bad: '{他|tā}{九|jiǔ}{点|diǎn}{才|cái}{来|lái}{了|le}。', good: '{他|tā}{九|jiǔ}{点|diǎn}{才|cái}{来|lái}。', why: 'A {才|cái}-os mondat végére nem kerül {了|le}.' }
      ]
    },
    {
      title: '{知道|zhīdào} · {认识|rènshi} · {了解|liǎojiě}', sub: 'tudni és ismerni',
      pattern: '{知道|zhī·dào} + tény · {认识|rèn·shi} + személy / írásjegy / hely · {了解|liǎo·jiě} + mélyebb ismeret',
      body: 'A magyar „tud, ismer" több kínai szónak felel meg. {知道|zhīdào} — tud egy <b>tényt</b>, hírt: {我知道她下个月过生日|wǒ zhīdào tā xià ge yuè guò shēngrì}. {认识|rènshi} — <b>ismer</b> (látásból, személyesen) embert, írásjegyet, utat: {我认识刘芳|wǒ rènshi Liú Fāng}. {了解|liǎojiě} — <b>alaposan ismer, ért</b>: {我很了解她|wǒ hěn liǎojiě tā} „jól ismerem (tudom, milyen)". Készséghez a {会|huì} kell (HSK 1).',
      tables: [
        { caption: 'Négy „tud"',
          head: ['Szó', 'Mit?', 'Példa'],
          rows: [
            ['{知道|zhī·dào}', 'tényt', '{我|wǒ}{知道|zhī·dào}{他|tā}{的|de}{电话|diàn·huà}。'],
            ['{认识|rèn·shi}', 'személyt, írásjegyet', '{我|wǒ}{认识|rèn·shi}{这|zhè}{个|ge}{字|zì}。'],
            ['{了解|liǎo·jiě}', 'alaposan, mélyen', '{我|wǒ}{很|hěn}{了解|liǎo·jiě}{中国|Zhōng·guó}{文化|wén·huà}。'],
            ['{会|huì}', 'készséget', '{我|wǒ}{会|huì}{游泳|yóu yǒng}。']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{知道|zhī·dào}{吗|ma}？{她|tā}{下|xià}{个|ge}{月|yuè}{过|guò}{生日|shēng·rì}。', hu: 'Tudod? Jövő hónapban lesz a születésnapja.' },
        { zh: '{我们|wǒ·men}{认识|rèn·shi}{很|hěn}{多|duō}{年|nián}{了|le}，{我|wǒ}{很|hěn}{了解|liǎo·jiě}{她|tā}。', hu: 'Sok éve ismerjük egymást, jól ismerem őt.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{知道|zhī·dào}{刘芳|Liú Fāng}。（= ismerem）', good: '{我|wǒ}{认识|rèn·shi}{刘芳|Liú Fāng}。', why: 'Személyes ismeretségre {认识|rènshi} kell; a {知道|zhīdào} csak annyi: „hallottam róla".' }
      ]
    }
  ],
  phrases: [
    { zh: '{好久|hǎo jiǔ}{不|bú}{见|jiàn}！', hu: 'Rég láttalak!' },
    { zh: '{你|nǐ}{最近|zuì·jìn}{忙|máng}{什么|shén·me}{呢|ne}？', hu: 'Mivel vagy mostanában elfoglalva?' },
    { zh: '{好|hǎo}{主意|zhǔ·yi}！', hu: 'Jó ötlet!' },
    { zh: '{我们|wǒ·men}{见|jiàn}{个|ge}{面|miàn}{吧|ba}。', hu: 'Találkozzunk.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{好久|hǎo jiǔ}', pinyin: 'hǎojiǔ', hu: 'régóta, sokáig' },
        { zh: '{见面|jiàn miàn}', pinyin: 'jiàn miàn', hu: 'találkozik' },
        { zh: '{最近|zuì·jìn}', pinyin: 'zuìjìn', hu: 'mostanában' },
        { zh: '{上班|shàng bān}', pinyin: 'shàng bān', hu: 'munkába megy, dolgozik' },
        { zh: '{下班|xià bān}', pinyin: 'xià bān', hu: 'végez a munkával' },
        { zh: '{才|cái}', pinyin: 'cái', hu: 'csak (későn); csak akkor' },
        { zh: '{中学|zhōng·xué}', pinyin: 'zhōngxué', hu: 'középiskola' },
        { zh: '{同学|tóng·xué}', pinyin: 'tóngxué', hu: 'osztálytárs' },
        { zh: '{了解|liǎo·jiě}', pinyin: 'liǎojiě', hu: 'alaposan ismer, ért' },
        { zh: '{结婚|jié hūn}', pinyin: 'jié hūn', hu: 'megházasodik' },
        { zh: '{主意|zhǔ·yi}', pinyin: 'zhǔyi', hu: 'ötlet' },
        { zh: '{晚|wǎn}', pinyin: 'wǎn', hu: 'késő' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{惊喜|jīng·xǐ}', pinyin: 'jīngxǐ', hu: '(kellemes) meglepetés' },
        { zh: '{文化|wén·huà}', pinyin: 'wénhuà', hu: 'kultúra' },
        { zh: '{帮忙|bāng máng}', pinyin: 'bāng máng', hu: 'segít' },
        { zh: '{过生日|guò shēng·rì}', pinyin: 'guò shēngrì', hu: 'születésnapot ünnepel' }
      ] }
  ],
  culture: [
    { title: 'Hosszú munkanapok', text: 'Kínában — főleg a technológiai cégeknél — sokan nagyon hosszú munkaidőben dolgoznak. Elterjedt a „996" kifejezés: reggel 9-től este 9-ig, heti 6 napon. Sokan bírálják ezt a gyakorlatot, és egyre több fiatal keres olyan munkát, amely mellett marad idő a családra és a pihenésre is.' },
    { title: 'Osztálytársak egy életen át', text: 'Kínában az osztálytársi ({同学|tóngxué}) kapcsolat sokszor egész életen át tart. A régi osztályoknak saját csoportjuk van a csevegőalkalmazásokban, és rendszeresen tartanak osztálytalálkozót ({同学会|tóngxuéhuì}). Munkakereséskor, költözéskor is gyakran a régi osztálytársak segítenek.' }
  ],
  reading: {
    title: '{老|lǎo}{同学|tóng·xué}', titleHu: 'Régi osztálytársak',
    text: [
      { zh: '{刘芳|Liú Fāng}{和|hé}{小雨|Xiǎo Yǔ}{认识|rèn·shi}{十|shí}{年|nián}{了|le}，{她们|tā·men}{是|shì}{中学|zhōng·xué}{同学|tóng·xué}。', hu: 'Liu Fang és Xiao Yu tíz éve ismerik egymást, középiskolai osztálytársak voltak.' },
      { zh: '{小雨|Xiǎo Yǔ}{大学|dà·xué}{毕业|bì yè}{以后|yǐ·hòu}{在|zài}{一|yì}{家|jiā}{公司|gōng·sī}{上|shàng}{班|bān}，{已经|yǐ·jīng}{工作|gōng·zuò}{了|le}{三|sān}{个|ge}{月|yuè}{了|le}。', hu: 'Xiao Yu az egyetem után egy cégnél helyezkedett el, már három hónapja dolgozik ott.' },
      { zh: '{她|tā}{每天|měi·tiān}{早上|zǎo·shang}{八|bā}{点|diǎn}{就|jiù}{到|dào}{公司|gōng·sī}，{晚上|wǎn·shang}{九|jiǔ}{点|diǎn}{才|cái}{下|xià}{班|bān}。', hu: 'Minden reggel már nyolckor beér, és csak este kilenckor végez.', par: true },
      { zh: '{因为|yīn·wèi}{太|tài}{忙|máng}，{她|tā}{和|hé}{刘芳|Liú Fāng}{已经|yǐ·jīng}{两|liǎng}{个|ge}{月|yuè}{没|méi}{见|jiàn}{面|miàn}{了|le}。', hu: 'Mivel nagyon elfoglalt, Liu Fanggal már két hónapja nem találkoztak.' },
      { zh: '{下|xià}{个|ge}{月|yuè}{是|shì}{刘芳|Liú Fāng}{的|de}{生日|shēng·rì}，{小雨|Xiǎo Yǔ}{和|hé}{安娜|Ān·nà}{打算|dǎ·suàn}{给|gěi}{她|tā}{一|yí}{个|ge}{惊喜|jīng·xǐ}。', hu: 'Jövő hónapban lesz Liu Fang születésnapja; Xiao Yu és Anna meglepetést terveznek neki.', par: true }
    ],
    words: [ { zh: '{她们|tā·men}', hu: 'ők (nők)' } ],
    questions: [
      { q: 'Mióta ismerik egymást Liu Fang és Xiao Yu?', a: 'tíz éve', wrong: ['három hónapja', 'két éve', 'fél éve'], why: '{认识十年了|rènshi shí nián le}.' },
      { q: 'Mikor végez esténként Xiao Yu?', a: 'csak kilenckor', wrong: ['már hatkor', 'nyolckor', 'éjfélkor'], why: '{晚上九点才下班|wǎnshang jiǔ diǎn cái xià bān}.' },
      { q: 'Mióta nem találkoztak?', a: 'két hónapja', wrong: ['tíz éve', 'egy hete', 'fél éve'], why: '{两个月没见面了|liǎng ge yuè méi jiàn miàn le}.' },
      { q: 'Mit terveznek Liu Fang születésnapjára?', a: 'meglepetést', wrong: ['közös utazást', 'vacsorát a családjával', 'semmit, mert dolgoznak'], why: '{给她一个惊喜|gěi tā yí ge jīngxǐ}.' }
    ]
  },
  quiz: [
    { q: '„Tíz éve ismerjük egymást."', a: '{我们|wǒ·men}{认识|rèn·shi}{十|shí}{年|nián}{了|le}。', wrong: ['{我们|wǒ·men}{十|shí}{年|nián}{认识|rèn·shi}{了|le}。', '{我们|wǒ·men}{认识|rèn·shi}{了|le}{十|shí}{年|nián}{前|qián}。', '{十|shí}{年|nián}{我们|wǒ·men}{了|le}{认识|rèn·shi}。'], why: 'Pillanatnyi ige + időtartam + {了|le}.', point: 1 },
    { q: 'Mi a különbség? {我学了两年|wǒ xuéle liǎng nián} · {我学了两年了|wǒ xuéle liǎng nián le}', a: 'két évig tanultam (vége) · két éve tanulom (még tart)', wrong: ['két éve tanulom (még tart) · két évig tanultam (vége)', 'két év múlva tanulok · két éve tanultam', 'nincs köztük semmi különbség'], why: 'A második {了|le} azt jelzi, hogy a dolog még tart.', point: 1 },
    { q: 'Mit jelent: {他来中国三个月了|tā lái Zhōngguó sān ge yuè le}。', a: 'Három hónapja jött Kínába.', wrong: ['Három hónapra jön Kínába.', 'Három hónap múlva jön Kínába.', 'Háromszor jött már Kínába.'], why: 'Eltelt idő: ige + időtartam + {了|le}.', point: 1 },
    { q: '„Fél éve nem találkoztunk."', a: '{我们|wǒ·men}{半|bàn}{年|nián}{没|méi}{见|jiàn}{面|miàn}{了|le}。', wrong: ['{我们|wǒ·men}{没|méi}{见|jiàn}{面|miàn}{了|le}{半|bàn}{年|nián}。', '{我们|wǒ·men}{见|jiàn}{面|miàn}{半|bàn}{年|nián}{没|méi}{了|le}。', '{半|bàn}{年|nián}{我们|wǒ·men}{见|jiàn}{没|méi}{面|miàn}{了|le}。'], why: 'Időtartam + {没|méi} + ige + {了|le}.', point: 2 },
    { q: 'Mit jelent: {好久不见|hǎojiǔ bú jiàn}！', a: 'Rég láttalak!', wrong: ['Viszlát!', 'Nem látlak!', 'Majd találkozunk!'], why: 'Kötött köszönés.', point: 2 },
    { q: '„Találkoztam vele." — melyik helyes?', a: '{我|wǒ}{跟|gēn}{他|tā}{见|jiàn}{面|miàn}{了|le}。', wrong: ['{我|wǒ}{见|jiàn}{面|miàn}{他|tā}{了|le}。', '{我|wǒ}{见|jiàn}{他|tā}{面|miàn}{了|le}{吗|ma}。', '{我|wǒ}{见|jiàn}{面|miàn}{了|le}{跟|gēn}{他|tā}。'], why: 'A {见面|jiàn miàn} után nem állhat tárgy.', point: 3 },
    { q: 'Miért hibás: {请你帮忙我|qǐng nǐ bāng máng wǒ}?', a: 'a {帮忙|bāng máng} után nem állhat tárgy', wrong: ['a {请|qǐng} helyett {让|ràng} kell', 'a {我|wǒ} a mondat elejére kerül', 'nem hibás, így helyes'], why: 'Helyesen: {请你帮我一下|qǐng nǐ bāng wǒ yíxià}.', point: 3 },
    { q: '„Nyolc órát aludtam."', a: '{我|wǒ}{睡|shuì}{了|le}{八|bā}{个|ge}{小时|xiǎo·shí}{的|de}{觉|jiào}。', wrong: ['{我|wǒ}{睡|shuì}{觉|jiào}{了|le}{八|bā}{个|ge}{小时|xiǎo·shí}{的|de}。', '{我|wǒ}{八|bā}{个|ge}{小时|xiǎo·shí}{睡|shuì}{了|le}{觉|jiào}{的|de}。', '{我|wǒ}{睡|shuì}{觉|jiào}{的|de}{八|bā}{个|ge}{了|le}{小时|xiǎo·shí}。'], why: 'Az időtartam a két rész közé kerül.', point: 3 },
    { q: 'Mit jelent: {我们见个面再聊|wǒmen jiàn ge miàn zài liáo}。', a: 'Találkozzunk, és akkor megbeszéljük.', wrong: ['Már találkoztunk és beszélgettünk.', 'Ne találkozzunk többet.', 'Beszéljük meg inkább telefonon.'], why: '{见个面|jiàn ge miàn} „találkozik egyet".', point: 3 },
    { q: '„Csak kilenckor végez." (későn)', a: '{她|tā}{九|jiǔ}{点|diǎn}{才|cái}{下|xià}{班|bān}。', wrong: ['{她|tā}{九|jiǔ}{点|diǎn}{就|jiù}{下|xià}{班|bān}{了|le}。', '{她|tā}{才|cái}{九|jiǔ}{点|diǎn}{下|xià}{班|bān}{了|le}{吗|ma}。', '{她|tā}{下|xià}{班|bān}{九|jiǔ}{点|diǎn}{才|cái}。'], why: 'Időpont + {才|cái} + ige.', point: 4 },
    { q: 'Mi a különbség? {他七点就来了|tā qī diǎn jiù lái le} · {他七点才来|tā qī diǎn cái lái}', a: 'már hétkor (korán) · csak hétkor (későn)', wrong: ['csak hétkor (későn) · már hétkor (korán)', 'hétkor jön · hétkor jött', 'nincs köztük semmi különbség'], why: '{就|jiù}: korán · {才|cái}: későn.', point: 4 },
    { q: 'Melyik mondat hibás?', a: '{他|tā}{九|jiǔ}{点|diǎn}{才|cái}{来|lái}{了|le}。', wrong: ['{他|tā}{九|jiǔ}{点|diǎn}{才|cái}{来|lái}。', '{他|tā}{七|qī}{点|diǎn}{就|jiù}{来|lái}{了|le}。', '{他|tā}{三|sān}{天|tiān}{就|jiù}{学|xué}{会|huì}{了|le}。'], why: 'A {才|cái}-os mondat végére nem kerül {了|le}.', point: 4 },
    { q: 'Melyik ige kell? „Ismerem Liu Fangot."', a: '{认识|rèn·shi}', wrong: ['{知道|zhī·dào}', '{会|huì}', '{懂|dǒng}'], why: 'Személyes ismeretség: {认识|rènshi}.', point: 5 },
    { q: 'Melyik ige kell? „Tudom, hogy holnap vizsga van."', a: '{知道|zhī·dào}', wrong: ['{认识|rèn·shi}', '{会|huì}', '{了解|liǎo·jiě}'], why: 'Tény: {知道|zhīdào}.', point: 5 },
    { q: 'Mit jelent: {我很了解他|wǒ hěn liǎojiě tā}。', a: 'Jól ismerem őt (tudom, milyen).', wrong: ['Csak futólag ismerem.', 'Csak a nevét tudom.', 'Egyáltalán nem ismerem.'], why: '{了解|liǎojiě} „alaposan ismer".', point: 5 },
    { q: 'Mit jelent a {下班|xià bān}?', a: 'végez a munkával', wrong: ['munkába indul', 'szabadságra megy', 'elveszíti az állását'], why: 'Párja: {上班|shàng bān} „munkába megy".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 6. LECKE — 谁都 / 什么都, kérdőszó…就…kérdőszó, 只要…就…, 只有…才…, 怎么这么
   ════════════════════════════════════════════════════ */
{
  id: 'l36', no: 36, badge: '6', kicker: 'HSK 3 · 6. lecke', label: 'HSK 3 · 6. lecke',
  title: 'Bárhol jó — meglepetésbuli',
  lead: 'A kérdőszavakat általános jelentésben használod (谁都知道, 什么都不要, 哪儿都行), azt mondod: „amit akarsz, azt" (想吃什么就吃什么), feltételt szabsz (只要…就…, 只有…才…), és meglepődve fokozol (怎么这么忙？).',
  cando: [
    'Kérdőszó + 都 / 也: mindenki, minden, mindenhol — senki, semmi, sehol.',
    'Kérdőszó … 就 … kérdőszó: 你去哪儿我就去哪儿.',
    'Elégséges feltételt (只要…就…) és egyetlen, szükséges feltételt (只有…才…) fejezel ki.',
    'Meglepődve kérdezel: 怎么这么 + melléknév？'
  ],
  intro: [
    'Anna és Xiao Yu Liu Fang születésnapi meglepetésbuliját tervezik: hol legyen, kit hívjanak, és hogyan érjék el, hogy senki ne árulja el a titkot — főleg a szószátyár Wang Ming.',
    'A kínai kérdőszavak ({谁|shéi}, {什么|shénme}, {哪儿|nǎr}) nemcsak kérdeznek: {都|dōu}-val vagy {也|yě}-vel „mindenki, minden, mindenhol" — tagadva „senki, semmi, sehol" — jelentésűek lesznek.'
  ],
  dialogue: {
    title: 'A terv',
    scene: 'Anna és Xiao Yu egy kávézóban Liu Fang születésnapi meglepetésbuliját tervezik.',
    lines: [
      { who: 'Xiao Yu', zh: '{我们|wǒ·men}{在|zài}{哪儿|nǎr}{给|gěi}{刘芳|Liú Fāng}{过|guò}{生日|shēng·rì}{好|hǎo}{呢|ne}？', hu: 'Hol ünnepeljük Liu Fang születésnapját?' },
      { who: 'Anna', zh: '{哪儿|nǎr}{都|dōu}{行|xíng}，{只要|zhǐ·yào}{她|tā}{喜欢|xǐ·huan}{就|jiù}{好|hǎo}。', hu: 'Bárhol jó, csak neki tetsszen.' },
      { who: 'Xiao Yu', zh: '{她|tā}{什么|shén·me}{菜|cài}{都|dōu}{爱|ài}{吃|chī}，{我们|wǒ·men}{去|qù}{她|tā}{最|zuì}{喜欢|xǐ·huan}{的|de}{四川|Sì·chuān}{饭馆|fàn·guǎn}{吧|ba}。', hu: 'Mindenféle ételt szeret; menjünk a kedvenc szecsuáni éttermébe.' },
      { who: 'Anna', zh: '{好|hǎo}！{请|qǐng}{谁|shéi}{呢|ne}？', hu: 'Jó! És kit hívjunk meg?' },
      { who: 'Xiao Yu', zh: '{她|tā}{的|de}{朋友|péng·you}{谁|shéi}{想|xiǎng}{来|lái}{谁|shéi}{就|jiù}{来|lái}。{但是|dàn·shì}{只有|zhǐ·yǒu}{大家|dà·jiā}{都|dōu}{不|bù}{说|shuō}，{才|cái}{能|néng}{给|gěi}{她|tā}{一|yí}{个|ge}{惊喜|jīng·xǐ}。', hu: 'A barátai közül jöjjön, aki akar. De csak akkor lesz meglepetés, ha senki nem árulja el.' },
      { who: 'Anna', zh: '{王明|Wáng Míng}{怎么|zěn·me}{这么|zhè·me}{爱|ài}{说|shuō}{话|huà}……{他|tā}{能|néng}{不|bù}{说|shuō}{吗|ma}？', hu: 'Wang Ming olyan szószátyár… vajon meg tudja tartani magának?' },
      { who: 'Xiao Yu', zh: '{哈哈|hā·hā}，{我们|wǒ·men}{最后|zuì·hòu}{一|yì}{天|tiān}{再|zài}{告诉|gào·su}{他|tā}！', hu: 'Haha, majd csak az utolsó napon szólunk neki!' }
    ],
    notes: [
      'A {过生日|guò shēngrì} „születésnapot ünnepel"; a {请|qǐng} itt „meghív".',
      'A {四川|Sìchuān} „Szecsuán" tartomány, csípős konyhájáról híres.',
      'Az {爱说话|ài shuō huà} „szeret beszélni, beszédes".'
    ]
  },
  points: [
    {
      title: 'kérdőszó + {都|dōu} / {也|yě}', sub: 'mindenki, minden, mindenhol — senki, semmi, sehol',
      pattern: '{谁|shéi} / {什么|shén·me} / {哪儿|nǎr} (+ főnév) + {都|dōu} / {也|yě} + (tagadás +) ige',
      body: 'A kérdőszó a {都|dōu} vagy {也|yě} előtt <b>általános</b> jelentésű lesz: {谁都知道|shéi dōu zhīdào} „mindenki tudja", {她什么菜都爱吃|tā shénme cài dōu ài chī} „mindenféle ételt szeret", {哪儿都行|nǎr dōu xíng} „bárhol jó". Tagadva: {谁也不说|shéi yě bù shuō} „senki nem árulja el", {我什么也没买|wǒ shénme yě méi mǎi} „semmit sem vettem", {哪儿都不想去|nǎr dōu bù xiǎng qù} „sehová nem akarok menni".',
      more: [
        'A {什么|shénme} után főnév is állhat: {什么菜|shénme cài}, {什么地方|shénme dìfang}, {什么时候都可以|shénme shíhou dōu kěyǐ} „bármikor jó".',
        'A tárgy itt az ige <b>elé</b> kerül, mint az {一|yī} … {也没|yě méi} szerkezetben (HSK 3 3. lecke).'
      ],
      examples: [
        { zh: '{这|zhè}{件|jiàn}{事|shì}{谁|shéi}{都|dōu}{知道|zhī·dào}。', hu: 'Ezt mindenki tudja.' },
        { zh: '{她|tā}{什么|shén·me}{菜|cài}{都|dōu}{爱|ài}{吃|chī}。', hu: 'Mindenféle ételt szeret.' },
        { zh: '{今天|jīn·tiān}{我|wǒ}{哪儿|nǎr}{也|yě}{不|bù}{想|xiǎng}{去|qù}。', hu: 'Ma sehová nem akarok menni.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{不|bù}{想|xiǎng}{去|qù}{哪儿|nǎr}{都|dōu}。', good: '{我|wǒ}{哪儿|nǎr}{都|dōu}{不|bù}{想|xiǎng}{去|qù}。', why: 'A kérdőszó + {都|dōu} az ige (és a tagadás) elé kerül.' }
      ]
    },
    {
      title: 'kérdőszó … {就|jiù} … kérdőszó', sub: 'amit akarsz, azt — ahová te, oda én',
      pattern: '… kérdőszó …，… {就|jiù} … ugyanaz a kérdőszó …',
      body: 'Ha ugyanaz a kérdőszó két tagmondatban ismétlődik, a második ugyanarra utal, mint az első: {想吃什么就吃什么|xiǎng chī shénme jiù chī shénme} „egyél, amit csak akarsz", {谁想来谁就来|shéi xiǎng lái shéi jiù lái} „aki jönni akar, jöjjön", {你去哪儿我就去哪儿|nǐ qù nǎr wǒ jiù qù nǎr} „ahová te mész, oda megyek én is". A magyar „aki …, az", „ami …, az" szerkezetének felel meg.',
      examples: [
        { zh: '{你|nǐ}{想|xiǎng}{吃|chī}{什么|shén·me}{就|jiù}{吃|chī}{什么|shén·me}。', hu: 'Egyél, amit csak akarsz.' },
        { zh: '{谁|shéi}{想|xiǎng}{来|lái}{谁|shéi}{就|jiù}{来|lái}。', hu: 'Aki jönni akar, jöjjön.' },
        { zh: '{你|nǐ}{去|qù}{哪儿|nǎr}，{我|wǒ}{就|jiù}{去|qù}{哪儿|nǎr}。', hu: 'Ahová te mész, oda megyek én is.' }
      ]
    },
    {
      title: '{只要|zhǐyào} … {就|jiù} …', sub: 'elég, ha … — elégséges feltétel',
      pattern: '{只要|zhǐ·yào} + feltétel，(A +) {就|jiù} + következmény',
      body: 'Az {只要|zhǐyào} „csak, elég, ha" olyan feltételt vezet be, amely <b>már elég</b> az eredményhez: {只要她喜欢就好|zhǐyào tā xǐhuan jiù hǎo} „elég, ha neki tetszik", {只要你来就行|zhǐyào nǐ lái jiù xíng} „elég, ha eljössz", {只要努力，就能学好|zhǐyào nǔlì, jiù néng xuéhǎo} „ha szorgalmas vagy, meg tudod tanulni".',
      examples: [
        { zh: '{哪儿|nǎr}{都|dōu}{行|xíng}，{只要|zhǐ·yào}{她|tā}{喜欢|xǐ·huan}{就|jiù}{好|hǎo}。', hu: 'Bárhol jó, csak neki tetsszen.' },
        { zh: '{只要|zhǐ·yào}{每天|měi·tiān}{练习|liàn·xí}，{你|nǐ}{就|jiù}{能|néng}{说|shuō}{好|hǎo}。', hu: 'Ha mindennap gyakorolsz, jól fogsz beszélni.' }
      ],
      mistakes: [
        { bad: '{只要|zhǐ·yào}{你|nǐ}{来|lái}{才|cái}{行|xíng}。', good: '{只要|zhǐ·yào}{你|nǐ}{来|lái}{就|jiù}{行|xíng}。', why: 'Az {只要|zhǐyào} párja a {就|jiù}.' }
      ]
    },
    {
      title: '{只有|zhǐyǒu} … {才|cái} …', sub: 'csak akkor, ha … — szükséges feltétel',
      pattern: '{只有|zhǐ·yǒu} + feltétel，(A +) {才|cái} + következmény',
      body: 'Az {只有|zhǐyǒu} „csak (akkor), ha" az <b>egyetlen</b>, nélkülözhetetlen feltételt vezeti be: {只有大家都不说，才能给她一个惊喜|zhǐyǒu dàjiā dōu bù shuō, cái néng gěi tā yí ge jīngxǐ} „csak akkor lesz meglepetés, ha senki nem árulja el", {只有多练习，才能说好|zhǐyǒu duō liànxí, cái néng shuōhǎo} „csak sok gyakorlással lehet jól beszélni".',
      tables: [
        { caption: 'Két feltétel',
          head: ['', 'Jelentés', 'Példa'],
          rows: [
            ['{只要|zhǐ·yào} … {就|jiù}', 'elég, ha …', '{只要|zhǐ·yào}{你|nǐ}{来|lái}{就|jiù}{行|xíng}。'],
            ['{只有|zhǐ·yǒu} … {才|cái}', 'csak akkor, ha …', '{只有|zhǐ·yǒu}{你|nǐ}{去|qù}，{他|tā}{才|cái}{去|qù}。']
          ] }
      ],
      examples: [
        { zh: '{只有|zhǐ·yǒu}{多|duō}{练习|liàn·xí}，{才|cái}{能|néng}{说|shuō}{好|hǎo}。', hu: 'Csak sok gyakorlással lehet jól beszélni.' },
        { zh: '{只有|zhǐ·yǒu}{你|nǐ}{去|qù}，{他|tā}{才|cái}{会|huì}{去|qù}。', hu: 'Csak akkor megy el, ha te is mész.' }
      ],
      mistakes: [
        { bad: '{只有|zhǐ·yǒu}{多|duō}{练习|liàn·xí}，{就|jiù}{能|néng}{说|shuō}{好|hǎo}。', good: '{只有|zhǐ·yǒu}{多|duō}{练习|liàn·xí}，{才|cái}{能|néng}{说|shuō}{好|hǎo}。', why: 'Az {只有|zhǐyǒu} párja a {才|cái}.' }
      ]
    },
    {
      title: '{怎么这么|zěnme zhème} + melléknév', sub: 'hogyhogy ennyire …?',
      pattern: 'A + {怎么|zěn·me} + {这么|zhè·me} / {那么|nà·me} + melléknév / ige？',
      body: 'A meglepődő {怎么|zěnme} (HSK 2 6. lecke) és a fokozó {这么|zhème} / {那么|nàme} együtt: „hogyhogy ennyire …?" {你怎么这么忙|nǐ zěnme zhème máng}？ „Hogyhogy ennyire elfoglalt vagy?", {他怎么那么爱说话|tā zěnme nàme ài shuō huà}？ „Hogyhogy ilyen beszédes?", {今天怎么这么冷|jīntiān zěnme zhème lěng}？ „Miért van ma ilyen hideg?"',
      more: [
        'A {这么|zhème} a közelire, a jelenre, a {那么|nàme} a távolabbira, másra utal — de beszédben gyakran felcserélhetők.'
      ],
      examples: [
        { zh: '{你|nǐ}{怎么|zěn·me}{这么|zhè·me}{忙|máng}？', hu: 'Hogyhogy ennyire elfoglalt vagy?' },
        { zh: '{王明|Wáng Míng}{怎么|zěn·me}{这么|zhè·me}{爱|ài}{说|shuō}{话|huà}？', hu: 'Hogyhogy ilyen beszédes Wang Ming?' }
      ]
    }
  ],
  phrases: [
    { zh: '{哪儿|nǎr}{都|dōu}{行|xíng}。', hu: 'Bárhol jó.' },
    { zh: '{什么|shén·me}{时候|shí·hou}{都|dōu}{可以|kě·yǐ}。', hu: 'Bármikor jó.' },
    { zh: '{只要|zhǐ·yào}{你|nǐ}{来|lái}{就|jiù}{行|xíng}。', hu: 'Elég, ha eljössz.' },
    { zh: '{你|nǐ}{想|xiǎng}{吃|chī}{什么|shén·me}{就|jiù}{吃|chī}{什么|shén·me}。', hu: 'Egyél, amit csak akarsz.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{只要|zhǐ·yào}', pinyin: 'zhǐyào', hu: 'elég, ha; csak' },
        { zh: '{只有|zhǐ·yǒu}', pinyin: 'zhǐyǒu', hu: 'csak (akkor), ha' },
        { zh: '{爱|ài}', pinyin: 'ài', hu: 'szeret' },
        { zh: '{惊喜|jīng·xǐ}', pinyin: 'jīngxǐ', hu: '(kellemes) meglepetés' },
        { zh: '{努力|nǔ·lì}', pinyin: 'nǔlì', hu: 'szorgalmas; igyekszik' },
        { zh: '{练习|liàn·xí}', pinyin: 'liànxí', hu: 'gyakorol' },
        { zh: '{办法|bàn·fǎ}', pinyin: 'bànfǎ', hu: 'mód, megoldás' },
        { zh: '{请客|qǐng kè}', pinyin: 'qǐng kè', hu: 'vendégül lát, fizet' },
        { zh: '{辣|là}', pinyin: 'là', hu: 'csípős' },
        { zh: '{秘密|mì·mì}', pinyin: 'mìmì', hu: 'titok' },
        { zh: '{地方|dì·fang}', pinyin: 'dìfang', hu: 'hely' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{四川|Sì·chuān}', pinyin: 'Sìchuān', hu: 'Szecsuán (tartomány)' },
        { zh: '{饭馆|fàn·guǎn}', pinyin: 'fànguǎn', hu: 'étterem, vendéglő' },
        { zh: '{礼物|lǐ·wù}', pinyin: 'lǐwù', hu: 'ajándék' }
      ] }
  ],
  culture: [
    { title: 'A szecsuáni konyha', text: 'A szecsuáni ({四川|Sìchuān}) konyha Kína egyik legnépszerűbb konyhája: csípős és fűszeres. Jellegzetes íze a {麻辣|málà} — a „zsibbasztó-csípős": a szecsuáni bors ({花椒|huājiāo}) kicsit elzsibbasztja a nyelvet, a chili pedig éget. Híres ételei a {麻婆豆腐|mápó dòufu} és a {火锅|huǒguō} (forró fazék).' },
    { title: 'Ki fizet?', text: 'Kínában a {请客|qǐng kè} „vendégül látni" azt jelenti, hogy a meghívó fizet mindenkiért — a fejenkénti fizetés kevésbé szokás, bár a fiatalok körében terjed (ezt kínaiul „AA"-nak hívják). Az étterem pénztáránál gyakori a kedves vita: mindenki ragaszkodik hozzá, hogy ő fizessen. Aki most hagyta, hogy meghívják, legközelebb illik viszonoznia.' }
  ],
  reading: {
    title: '{生日|shēng·rì}{惊喜|jīng·xǐ}', titleHu: 'Születésnapi meglepetés',
    text: [
      { zh: '{上|shàng}{个|ge}{星期六|xīng·qī·liù}{是|shì}{刘芳|Liú Fāng}{的|de}{生日|shēng·rì}。', hu: 'Múlt szombaton volt Liu Fang születésnapja.' },
      { zh: '{那|nà}{天|tiān}{早上|zǎo·shang}{谁|shéi}{也|yě}{没|méi}{给|gěi}{她|tā}{打|dǎ}{电话|diàn·huà}，{她|tā}{有点儿|yǒu·diǎnr}{不|bù}{高兴|gāo·xìng}。', hu: 'Aznap reggel senki sem hívta fel, kicsit el volt kenődve.' },
      { zh: '{晚上|wǎn·shang}{小雨|Xiǎo Yǔ}{请|qǐng}{她|tā}{去|qù}{一|yì}{家|jiā}{四川|Sì·chuān}{饭馆|fàn·guǎn}{吃|chī}{饭|fàn}。', hu: 'Este Xiao Yu meghívta egy szecsuáni étterembe.', par: true },
      { zh: '{她|tā}{进|jìn}{门|mén}{的|de}{时候|shí·hou}，{朋友们|péng·you·men}{都|dōu}{站|zhàn}{起|qi}{来|lai}{唱|chàng}：“{祝|zhù}{你|nǐ}{生日|shēng·rì}{快乐|kuài·lè}！”', hu: 'Amikor belépett, a barátai mind felálltak, és énekelni kezdtek: „Boldog születésnapot!"' },
      { zh: '{刘芳|Liú Fāng}{说|shuō}：“{只要|zhǐ·yào}{有|yǒu}{你们|nǐ·men}，{什么|shén·me}{礼物|lǐ·wù}{我|wǒ}{都|dōu}{不|bú}{要|yào}！”', hu: 'Liu Fang azt mondta: „Ha ti itt vagytok, nekem semmilyen ajándék nem kell!"', par: true }
    ],
    words: [ { zh: '{朋友们|péng·you·men}', hu: 'barátok' } ],
    questions: [
      { q: 'Miért volt el kenődve reggel Liu Fang?', a: 'senki sem hívta fel', wrong: ['esett az eső', 'dolgoznia kellett', 'beteg volt'], why: '{谁也没给她打电话|shéi yě méi gěi tā dǎ diànhuà}.' },
      { q: 'Hová vitte este Xiao Yu?', a: 'egy szecsuáni étterembe', wrong: ['egy kávézóba', 'a parkba', 'moziba'], why: '{请她去一家四川饭馆吃饭|qǐng tā qù yì jiā Sìchuān fànguǎn chī fàn}.' },
      { q: 'Mi történt, amikor belépett?', a: 'a barátai felálltak és énekeltek', wrong: ['mindenki ajándékot adott át', 'Wang Ming elárulta a titkot', 'senki sem volt ott'], why: '{朋友们都站起来唱|péngyoumen dōu zhàn qilai chàng}.' },
      { q: 'Mit mondott Liu Fang?', a: 'ha ők ott vannak, nem kell ajándék', wrong: ['csak könyvet kér ajándékba', 'jövőre ő hívja meg őket', 'nem szereti a csípős ételt'], why: '{只要有你们，什么礼物我都不要|zhǐyào yǒu nǐmen, shénme lǐwù wǒ dōu bú yào}.' }
    ]
  },
  quiz: [
    { q: '„Ezt mindenki tudja."', a: '{这|zhè}{个|ge}{谁|shéi}{都|dōu}{知道|zhī·dào}。', wrong: ['{这|zhè}{个|ge}{都|dōu}{谁|shéi}{知道|zhī·dào}。', '{谁|shéi}{知道|zhī·dào}{这|zhè}{个|ge}{都|dōu}。', '{这|zhè}{个|ge}{谁|shéi}{知道|zhī·dào}{吗|ma}。'], why: '{谁都|shéi dōu} + ige.', point: 1 },
    { q: '„Sehová nem akarok menni."', a: '{我|wǒ}{哪儿|nǎr}{都|dōu}{不|bù}{想|xiǎng}{去|qù}。', wrong: ['{我|wǒ}{不|bù}{想|xiǎng}{去|qù}{哪儿|nǎr}{都|dōu}。', '{哪儿|nǎr}{我|wǒ}{不|bù}{想|xiǎng}{都|dōu}{去|qù}。', '{我|wǒ}{都|dōu}{哪儿|nǎr}{不|bú}{去|qù}{想|xiǎng}。'], why: 'Kérdőszó + {都|dōu} + tagadás + ige.', point: 1 },
    { q: 'Mit jelent: {她什么菜都爱吃|tā shénme cài dōu ài chī}。', a: 'Mindenféle ételt szeret.', wrong: ['Semmilyen ételt nem szeret.', 'Milyen ételt szeret?', 'Csak egyféle ételt szeret.'], why: '{什么|shénme} + főnév + {都|dōu}.', point: 1 },
    { q: 'Mit jelent: {我什么也没买|wǒ shénme yě méi mǎi}。', a: 'Semmit sem vettem.', wrong: ['Mindent megvettem.', 'Mit vettem?', 'Valamit azért vettem.'], why: '{什么也没|shénme yě méi} „semmit sem".', point: 1 },
    { q: '„Egyél, amit csak akarsz!"', a: '{你|nǐ}{想|xiǎng}{吃|chī}{什么|shén·me}{就|jiù}{吃|chī}{什么|shén·me}。', wrong: ['{你|nǐ}{想|xiǎng}{吃|chī}{什么|shén·me}{吃|chī}{就|jiù}。', '{你|nǐ}{吃|chī}{什么|shén·me}{就|jiù}{想|xiǎng}。', '{什么|shén·me}{你|nǐ}{想|xiǎng}{吃|chī}{就|jiù}{什么|shén·me}。'], why: 'Kérdőszó … {就|jiù} … ugyanaz a kérdőszó.', point: 2 },
    { q: 'Mit jelent: {你去哪儿我就去哪儿|nǐ qù nǎr wǒ jiù qù nǎr}。', a: 'Ahová te mész, oda megyek én is.', wrong: ['Hová mész? Én is jövök.', 'Te mész, én nem megyek.', 'Mindegy, hová mész.'], why: 'A két {哪儿|nǎr} ugyanarra a helyre utal.', point: 2 },
    { q: 'Mit jelent: {谁想来谁就来|shéi xiǎng lái shéi jiù lái}。', a: 'Aki jönni akar, jöjjön.', wrong: ['Ki akar jönni?', 'Senki nem akar jönni.', 'Mindenkinek jönnie kell.'], why: 'Kérdőszó … {就|jiù} … kérdőszó.', point: 2 },
    { q: '„Bárhol jó, csak neki tetsszen."', a: '{哪儿|nǎr}{都|dōu}{行|xíng}，{只要|zhǐ·yào}{她|tā}{喜欢|xǐ·huan}{就|jiù}{好|hǎo}。', wrong: ['{哪儿|nǎr}{都|dōu}{行|xíng}，{只有|zhǐ·yǒu}{她|tā}{喜欢|xǐ·huan}{就|jiù}{好|hǎo}。', '{哪儿|nǎr}{都|dōu}{行|xíng}，{只要|zhǐ·yào}{她|tā}{喜欢|xǐ·huan}{才|cái}{好|hǎo}。', '{哪儿|nǎr}{行|xíng}{都|dōu}，{她|tā}{只要|zhǐ·yào}{好|hǎo}{喜欢|xǐ·huan}。'], why: '{只要|zhǐyào} … {就|jiù} ….', point: 3 },
    { q: 'Mi az {只要|zhǐyào} párja?', a: '{就|jiù}', wrong: ['{才|cái}', '{都|dōu}', '{所以|suǒ·yǐ}'], why: '{只要|zhǐyào} … {就|jiù} … „elég, ha …".', point: 3 },
    { q: 'Mit jelent: {只要你来就行|zhǐyào nǐ lái jiù xíng}。', a: 'Elég, ha eljössz.', wrong: ['Csak te jöhetsz el.', 'Ha nem jössz, az sem baj.', 'Csak akkor gyere, ha akarsz.'], why: 'Elégséges feltétel.', point: 3 },
    { q: '„Csak sok gyakorlással lehet jól beszélni."', a: '{只有|zhǐ·yǒu}{多|duō}{练习|liàn·xí}，{才|cái}{能|néng}{说|shuō}{好|hǎo}。', wrong: ['{只有|zhǐ·yǒu}{多|duō}{练习|liàn·xí}，{就|jiù}{能|néng}{说|shuō}{好|hǎo}{了|le}。', '{只要|zhǐ·yào}{多|duō}{练习|liàn·xí}，{才|cái}{能|néng}{说|shuō}{好|hǎo}。', '{多|duō}{练习|liàn·xí}{只有|zhǐ·yǒu}，{能|néng}{才|cái}{说|shuō}{好|hǎo}。'], why: '{只有|zhǐyǒu} … {才|cái} ….', point: 4 },
    { q: 'Mi a különbség: {只要|zhǐyào} … {就|jiù} · {只有|zhǐyǒu} … {才|cái}?', a: 'elégséges feltétel · egyetlen, szükséges feltétel', wrong: ['egyetlen, szükséges feltétel · elégséges feltétel', 'múltbeli feltétel · jövőbeli feltétel', 'nincs különbség, felcserélhetők'], why: '„elég, ha …" — „csak akkor, ha …".', point: 4 },
    { q: 'Melyik szó kell? ___{你|nǐ}{去|qù}，{他|tā}{才|cái}{会|huì}{去|qù}。', a: '{只有|zhǐ·yǒu}', wrong: ['{只要|zhǐ·yào}', '{因为|yīn·wèi}', '{虽然|suī·rán}'], why: 'A {才|cái} párja az {只有|zhǐyǒu}.', point: 4 },
    { q: '„Hogyhogy ennyire elfoglalt vagy?"', a: '{你|nǐ}{怎么|zěn·me}{这么|zhè·me}{忙|máng}？', wrong: ['{你|nǐ}{这么|zhè·me}{怎么|zěn·me}{忙|máng}？', '{你|nǐ}{忙|máng}{怎么|zěn·me}{这么|zhè·me}？', '{怎么|zěn·me}{你|nǐ}{忙|máng}{这么|zhè·me}{吗|ma}？'], why: '{怎么|zěnme} + {这么|zhème} + melléknév.', point: 5 },
    { q: 'Mit jelent: {他怎么那么爱说话|tā zěnme nàme ài shuō huà}？', a: 'Hogyhogy ilyen beszédes?', wrong: ['Hogyan beszél?', 'Miért nem beszél?', 'Mit szeret mondani?'], why: 'Meglepődés + fokozás.', point: 5 },
    { q: 'Mit jelent a {请客|qǐng kè}?', a: 'vendégül lát (és fizet)', wrong: ['vendégségbe megy', 'pincért hív', 'asztalt foglal'], why: '{今天我请客|jīntiān wǒ qǐng kè} „ma én fizetek".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 7. LECKE — A 有 B 那么…, 像…一样, 不如, 比 + 早/多 + ige, 比较 · 不同
   ════════════════════════════════════════════════════ */
{
  id: 'l37', no: 37, badge: '7', kicker: 'HSK 3 · 7. lecke', label: 'HSK 3 · 7. lecke',
  title: 'Olyan magas, mint te? — család és hasonlóság',
  lead: 'Finomabban hasonlítasz össze: olyan …-e, mint (有你这么高吗？), kire hasonlít (像她妈妈一样), mi nem olyan jó (不如), ki mennyivel korábban vagy többet csinált (比我早到十分钟), és mi viszonylag milyen (比较慢).',
  cando: [
    'Kérdezel és tagadsz: A 有 / 没有 B 那么 + melléknév.',
    'Hasonlóságot fejezel ki: A 像 B 一样 + melléknév.',
    'Azt mondod, valami nem olyan jó: A 不如 B.',
    'Igével hasonlítasz: A 比 B 早 / 晚 / 多 / 少 + ige + különbség; és mértéket adsz: 比较 + melléknév.'
  ],
  intro: [
    'Anna a telefonján családi fényképeket mutat Liu Fangnak. Kiderül, ki kire hasonlít, ki magasabb, ki tanult korábban nyelvet — és ki beszél jobban kínaiul.',
    'A HSK 2 11. leckéjében megtanultad az alapokat ({比|bǐ}, {没有|méiyǒu}, {跟|gēn} … {一样|yíyàng}). Most árnyaltabb eszközök jönnek: a {有|yǒu} „olyan …, mint", a {像|xiàng} „hasonlít", a {不如|bùrú} „nem olyan jó, mint".'
  ],
  dialogue: {
    title: 'Családi fotók',
    scene: 'Anna a telefonján családi fényképeket mutat Liu Fangnak.',
    lines: [
      { who: 'Liu Fang', zh: '{这|zhè}{是|shì}{你|nǐ}{妹妹|mèi·mei}{吗|ma}？{她|tā}{长|zhǎng}{得|de}{跟|gēn}{你|nǐ}{一样|yí·yàng}{漂亮|piào·liang}！', hu: 'Ez a húgod? Ugyanolyan csinos, mint te!' },
      { who: 'Anna', zh: '{大家|dà·jiā}{都|dōu}{说|shuō}{她|tā}{像|xiàng}{我|wǒ}{妈妈|mā·ma}，{我|wǒ}{像|xiàng}{我|wǒ}{爸爸|bà·ba}。', hu: 'Mindenki azt mondja, ő az anyukámra hasonlít, én az apukámra.' },
      { who: 'Liu Fang', zh: '{她|tā}{有|yǒu}{你|nǐ}{这么|zhè·me}{高|gāo}{吗|ma}？', hu: 'Olyan magas, mint te?' },
      { who: 'Anna', zh: '{没有|méi·yǒu}，{她|tā}{比|bǐ}{我|wǒ}{矮|ǎi}{一点儿|yì·diǎnr}。{但是|dàn·shì}{她|tā}{比|bǐ}{我|wǒ}{早|zǎo}{学|xué}{了|le}{两|liǎng}{年|nián}{英语|Yīng·yǔ}，{英语|Yīng·yǔ}{说|shuō}{得|de}{比|bǐ}{我|wǒ}{好|hǎo}。', hu: 'Nem, egy kicsit alacsonyabb nálam. De két évvel korábban kezdett angolul tanulni, és jobban is beszél, mint én.' },
      { who: 'Liu Fang', zh: '{她|tā}{也|yě}{学|xué}{汉语|Hàn·yǔ}{吗|ma}？', hu: 'Ő is tanul kínaiul?' },
      { who: 'Anna', zh: '{她|tā}{刚|gāng}{开始|kāi·shǐ}{学|xué}，{说|shuō}{得|de}{比较|bǐ·jiào}{慢|màn}。{她|tā}{的|de}{汉语|Hàn·yǔ}{不如|bù·rú}{我|wǒ}{的|de}{好|hǎo}。', hu: 'Csak most kezdte, elég lassan beszél. A kínaija nem olyan jó, mint az enyém.' },
      { who: 'Liu Fang', zh: '{你们|nǐ·men}{姐妹|jiě·mèi}{俩|liǎ}{真|zhēn}{有|yǒu}{意思|yì·si}：{一个|yí·ge}{英语|Yīng·yǔ}{好|hǎo}，{一个|yí·ge}{汉语|Hàn·yǔ}{好|hǎo}！', hu: 'Ti ketten igazán érdekesek vagytok: az egyik angolul jó, a másik kínaiul!' }
    ],
    notes: [
      'A {长得|zhǎng de} + melléknév „úgy néz ki": {长得很漂亮|zhǎng de hěn piàoliang} „csinos". A {长|zhǎng} itt 3. tónusú („nő, felnő"), nem a {长|cháng} „hosszú".',
      'A {矮|ǎi} „alacsony" — párja a {高|gāo} „magas".',
      'A {俩|liǎ} „ketten" (= {两个|liǎng ge}): {姐妹俩|jiěmèi liǎ} „a két nővér, a testvérpár".'
    ]
  },
  points: [
    {
      title: 'A {有|yǒu} B ({这么|zhème} / {那么|nàme}) + mn.', sub: 'olyan …, mint?',
      pattern: 'A + {有|yǒu} / {没有|méi·yǒu} + B + ({这么|zhè·me} / {那么|nà·me}) + melléknév',
      body: 'A {有|yǒu} itt azt jelenti: „eléri B mértékét". Kérdésben: {她有你这么高吗|tā yǒu nǐ zhème gāo ma}？ „Olyan magas, mint te?" Tagadásban (HSK 2 11. lecke): {她没有我这么高|tā méiyǒu wǒ zhème gāo} „nem olyan magas, mint én". Mértékkel állításban is: {他有一米八那么高|tā yǒu yì mǐ bā nàme gāo} „van vagy egy nyolcvan".',
      more: [
        'A {这么|zhème} a beszélőhöz közeli dologra utal („ennyire, mint én / mint ez"), a {那么|nàme} a távolabbira („annyira, mint ő / az").'
      ],
      examples: [
        { zh: '{她|tā}{有|yǒu}{你|nǐ}{这么|zhè·me}{高|gāo}{吗|ma}？', hu: 'Olyan magas, mint te?' },
        { zh: '{我|wǒ}{没有|méi·yǒu}{他|tā}{那么|nà·me}{忙|máng}。', hu: 'Nem vagyok olyan elfoglalt, mint ő.' },
        { zh: '{这|zhè}{个|ge}{孩子|hái·zi}{已经|yǐ·jīng}{有|yǒu}{他|tā}{爸爸|bà·ba}{那么|nà·me}{高|gāo}{了|le}。', hu: 'Ez a gyerek már akkora, mint az apja.' }
      ],
      mistakes: [
        { bad: '{她|tā}{比|bǐ}{你|nǐ}{这么|zhè·me}{高|gāo}{吗|ma}？', good: '{她|tā}{有|yǒu}{你|nǐ}{这么|zhè·me}{高|gāo}{吗|ma}？', why: 'A {这么|zhème} / {那么|nàme} a {有|yǒu}-os szerkezetbe illik, a {比|bǐ}-be nem.' }
      ]
    },
    {
      title: 'A {像|xiàng} B ({一样|yíyàng})', sub: 'hasonlít, olyan, mint',
      pattern: 'A + {像|xiàng} + B · A + {像|xiàng} + B + {一样|yí·yàng} + melléknév',
      body: 'A {像|xiàng} „hasonlít, olyan, mint": {她像她妈妈|tā xiàng tā māma} „az anyjára hasonlít". Melléknévvel az {一样|yíyàng} is kell: {她像妈妈一样漂亮|tā xiàng māma yíyàng piàoliang} „olyan csinos, mint az anyja", {他说汉语像中国人一样|tā shuō Hànyǔ xiàng Zhōngguórén yíyàng} „úgy beszél kínaiul, mint egy kínai".',
      more: [
        'A {跟|gēn} … {一样|yíyàng} (HSK 2 11. lecke) inkább egyezést állapít meg („ugyanolyan"), a {像|xiàng} … {一样|yíyàng} hasonlatot is („mint egy …").',
        'A {长得|zhǎng de} „kinézetre" gyakran kíséri: {她长得像她妈妈|tā zhǎng de xiàng tā māma}.'
      ],
      examples: [
        { zh: '{大家|dà·jiā}{都|dōu}{说|shuō}{她|tā}{像|xiàng}{我|wǒ}{妈妈|mā·ma}。', hu: 'Mindenki azt mondja, az anyukámra hasonlít.' },
        { zh: '{她|tā}{像|xiàng}{妈妈|mā·ma}{一样|yí·yàng}{爱|ài}{笑|xiào}。', hu: 'Az anyjához hasonlóan sokat mosolyog.' },
        { zh: '{今天|jīn·tiān}{热|rè}{得|de}{像|xiàng}{夏天|xià·tiān}{一样|yí·yàng}。', hu: 'Ma olyan meleg van, mint nyáron.' }
      ],
      mistakes: [
        { bad: '{她|tā}{像|xiàng}{一样|yí·yàng}{她|tā}{妈妈|mā·ma}{漂亮|piào·liang}。', good: '{她|tā}{像|xiàng}{她|tā}{妈妈|mā·ma}{一样|yí·yàng}{漂亮|piào·liang}。', why: 'A {像|xiàng} + B + {一样|yíyàng} + melléknév sorrend.' }
      ]
    },
    {
      title: 'A {不如|bùrú} B', sub: 'A nem olyan jó, mint B',
      pattern: 'A + {不如|bù·rú} + B (+ melléknév)',
      body: 'A {不如|bùrú} „nem ér fel vele, nem olyan jó, mint": {她的汉语不如我的|tā de Hànyǔ bùrú wǒ de} „a kínaija nem olyan jó, mint az enyém". Melléknévvel: {坐车不如走路快|zuò chē bùrú zǒu lù kuài} „kocsival nem olyan gyors, mint gyalog (gyalog gyorsabb)". Melléknév nélkül mindig „jó" értendő.',
      more: [
        'Tanácsként is: {你不如先休息一下|nǐ bùrú xiān xiūxi yíxià} „jobb lenne, ha előbb pihennél egy kicsit".'
      ],
      examples: [
        { zh: '{她|tā}{的|de}{汉语|Hàn·yǔ}{不如|bù·rú}{我|wǒ}{的|de}{好|hǎo}。', hu: 'A kínaija nem olyan jó, mint az enyém.' },
        { zh: '{坐|zuò}{车|chē}{不如|bù·rú}{走|zǒu}{路|lù}{快|kuài}。', hu: 'Gyalog gyorsabb, mint kocsival.' },
        { zh: '{在|zài}{很|hěn}{多|duō}{方面|fāng·miàn}，{我|wǒ}{都|dōu}{不如|bù·rú}{她|tā}。', hu: 'Sok mindenben nem érek fel vele.' }
      ]
    },
    {
      title: 'A {比|bǐ} B {早|zǎo} / {晚|wǎn} / {多|duō} / {少|shǎo} + ige', sub: 'korábban, többet — mennyivel?',
      pattern: 'A + {比|bǐ} + B + {早|zǎo} / {晚|wǎn} / {多|duō} / {少|shǎo} + ige + ({了|le}) + különbség',
      body: 'Ha nem tulajdonságot, hanem <b>cselekvést</b> hasonlítasz, az {早|zǎo} „korán", {晚|wǎn} „későn", {多|duō} „többet", {少|shǎo} „kevesebbet" az ige <b>elé</b> kerül, a különbség az ige <b>után</b>: {我比他早到了十分钟|wǒ bǐ tā zǎo dàole shí fēnzhōng} „tíz perccel korábban érkeztem nála", {他比我多吃了两个饺子|tā bǐ wǒ duō chīle liǎng ge jiǎozi} „két gombóccal többet evett nálam", {她比我早学了两年英语|tā bǐ wǒ zǎo xuéle liǎng nián Yīngyǔ}.',
      examples: [
        { zh: '{她|tā}{每天|měi·tiān}{比|bǐ}{我|wǒ}{早|zǎo}{起|qǐ}{一|yí}{个|ge}{小时|xiǎo·shí}。', hu: 'Minden nap egy órával korábban kel, mint én.' },
        { zh: '{我|wǒ}{比|bǐ}{你|nǐ}{少|shǎo}{睡|shuì}{了|le}{两|liǎng}{个|ge}{小时|xiǎo·shí}。', hu: 'Két órával kevesebbet aludtam nálad.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{比|bǐ}{他|tā}{到|dào}{早|zǎo}{十|shí}{分钟|fēn·zhōng}。', good: '{我|wǒ}{比|bǐ}{他|tā}{早|zǎo}{到|dào}{十|shí}{分钟|fēn·zhōng}。', why: 'Az {早|zǎo} az ige elé, a különbség utána.' }
      ]
    },
    {
      title: '{比较|bǐjiào} · {不同|bùtóng}', sub: 'viszonylag; különböző',
      pattern: '{比较|bǐ·jiào} + melléknév · A + {和|hé} / {跟|gēn} + B + {不同|bù·tóng}',
      body: 'A {比较|bǐjiào} melléknév előtt „<b>viszonylag, elég</b>": {说得比较慢|shuō de bǐjiào màn} „elég lassan beszél", {今天比较冷|jīntiān bǐjiào lěng} „ma elég hideg van". A {不同|bùtóng} „különböző" — kicsit írásosabb párja a {不一样|bù yíyàng}-nak: {这两个词的意思不同|zhè liǎng ge cí de yìsi bùtóng} „a két szó jelentése más". Ellentéte a {相同|xiāngtóng} „azonos".',
      more: [
        'A {比较|bǐjiào} igeként „összehasonlít": {比较一下|bǐjiào yíxià} „hasonlítsd össze".'
      ],
      examples: [
        { zh: '{她|tā}{刚|gāng}{开始|kāi·shǐ}{学|xué}，{说|shuō}{得|de}{比较|bǐ·jiào}{慢|màn}。', hu: 'Csak most kezdte, elég lassan beszél.' },
        { zh: '{南方|nán·fāng}{和|hé}{北方|běi·fāng}{的|de}{菜|cài}{很|hěn}{不|bù}{同|tóng}。', hu: 'A déli és az északi konyha nagyon különbözik.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{长|zhǎng}{得|de}{像|xiàng}{你|nǐ}{妈妈|mā·ma}。', hu: 'Az anyukádra hasonlítasz.' },
    { zh: '{你|nǐ}{有|yǒu}{他|tā}{那么|nà·me}{高|gāo}{吗|ma}？', hu: 'Te is vagy olyan magas, mint ő?' },
    { zh: '{我|wǒ}{不如|bù·rú}{你|nǐ}。', hu: 'Nem érek fel veled.' },
    { zh: '{比较|bǐ·jiào}{好|hǎo}。', hu: 'Elég jó, viszonylag jó.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{像|xiàng}', pinyin: 'xiàng', hu: 'hasonlít; mint' },
        { zh: '{不如|bù·rú}', pinyin: 'bùrú', hu: 'nem olyan jó, mint' },
        { zh: '{比较|bǐ·jiào}', pinyin: 'bǐjiào', hu: 'viszonylag; összehasonlít' },
        { zh: '{不同|bù·tóng}', pinyin: 'bùtóng', hu: 'különböző' },
        { zh: '{相同|xiāng·tóng}', pinyin: 'xiāngtóng', hu: 'azonos' },
        { zh: '{矮|ǎi}', pinyin: 'ǎi', hu: 'alacsony' },
        { zh: '{长|zhǎng}', pinyin: 'zhǎng', hu: 'nő, felnő; kinéz' },
        { zh: '{俩|liǎ}', pinyin: 'liǎ', hu: 'ketten' },
        { zh: '{姐妹|jiě·mèi}', pinyin: 'jiěmèi', hu: 'nővérek, lánytestvérek' },
        { zh: '{方面|fāng·miàn}', pinyin: 'fāngmiàn', hu: 'szempont, terület' },
        { zh: '{词|cí}', pinyin: 'cí', hu: 'szó' },
        { zh: '{胖|pàng}', pinyin: 'pàng', hu: 'kövér, telt' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{瘦|shòu}', pinyin: 'shòu', hu: 'sovány, vékony' },
        { zh: '{南方|nán·fāng}', pinyin: 'nánfāng', hu: 'dél (az ország déli része)' },
        { zh: '{北方|běi·fāng}', pinyin: 'běifāng', hu: 'észak' }
      ] }
  ],
  culture: [
    { title: 'Ki kire hasonlít?', text: 'Kínában kedvelt családi beszédtéma, ki kire hasonlít. Az újszülöttet nézve a rokonok hamar eldöntik: {像爸爸|xiàng bàba} vagy {像妈妈|xiàng māma}. Úgy tartják, hogy a lányok gyakran az apjukra, a fiúk az anyjukra ütnek — és a nagyszülők szívesen keresik a gyerekben a saját vonásaikat is.' },
    { title: 'Észak és dél', text: 'Kínában gyakori összehasonlítás az észak ({北方|běifāng}) és a dél ({南方|nánfāng}) közötti különbség. Északon inkább búzából készült ételeket esznek (tésztát, gombócot, gőzölt zsemlét), délen rizst. Az északiakat nyíltabbnak, magasabbnak, a délieket szelídebbnek tartja a közvélekedés — persze sok tréfás túlzással.' }
  ],
  reading: {
    title: '{我|wǒ}{和|hé}{我|wǒ}{妹妹|mèi·mei}', titleHu: 'Én és a húgom',
    text: [
      { zh: '{我|wǒ}{妹妹|mèi·mei}{比|bǐ}{我|wǒ}{小|xiǎo}{三|sān}{岁|suì}，{今年|jīn·nián}{二十|èr·shí}{岁|suì}。', hu: 'A húgom három évvel fiatalabb nálam, idén húszéves.' },
      { zh: '{大家|dà·jiā}{都|dōu}{说|shuō}{她|tā}{像|xiàng}{妈妈|mā·ma}{一样|yí·yàng}{漂亮|piào·liang}，{也|yě}{像|xiàng}{妈妈|mā·ma}{一样|yí·yàng}{爱|ài}{笑|xiào}。', hu: 'Mindenki azt mondja, olyan csinos, mint az anyukánk, és ugyanúgy sokat mosolyog.' },
      { zh: '{她|tā}{没有|méi·yǒu}{我|wǒ}{这么|zhè·me}{高|gāo}，{但是|dàn·shì}{跑|pǎo}{得|de}{比|bǐ}{我|wǒ}{快|kuài}{多|duō}{了|le}。', hu: 'Nem olyan magas, mint én, de sokkal gyorsabban fut.', par: true },
      { zh: '{她|tā}{每天|měi·tiān}{比|bǐ}{我|wǒ}{早|zǎo}{起|qǐ}{一|yí}{个|ge}{小时|xiǎo·shí}，{去|qù}{公园|gōng·yuán}{跑|pǎo}{步|bù}。', hu: 'Minden nap egy órával korábban kel, mint én, és futni megy a parkba.' },
      { zh: '{我|wǒ}{觉得|jué·de}{在|zài}{很|hěn}{多|duō}{方面|fāng·miàn}，{我|wǒ}{都|dōu}{不如|bù·rú}{她|tā}。', hu: 'Úgy érzem, sok mindenben nem érek fel vele.', par: true }
    ],
    words: [ { zh: '{跑步|pǎo bù}', hu: 'futás, futni' } ],
    questions: [
      { q: 'Hány évvel fiatalabb Anna húga?', a: 'hárommal', wrong: ['kettővel', 'öttel', 'eggyel'], why: '{比我小三岁|bǐ wǒ xiǎo sān suì}.' },
      { q: 'Kire hasonlít a húga?', a: 'az anyjukra', wrong: ['az apjukra', 'Annára', 'a nagymamájukra'], why: '{她像妈妈一样漂亮|tā xiàng māma yíyàng piàoliang}.' },
      { q: 'Miben jobb a húga Annánál?', a: 'sokkal gyorsabban fut', wrong: ['magasabb nála', 'jobban beszél kínaiul', 'többet alszik'], why: '{跑得比我快多了|pǎo de bǐ wǒ kuài duō le}.' },
      { q: 'Mikor kel a húga?', a: 'egy órával korábban, mint Anna', wrong: ['egy órával később, mint Anna', 'ugyanakkor, mint Anna', 'csak délben'], why: '{比我早起一个小时|bǐ wǒ zǎo qǐ yí ge xiǎoshí}.' }
    ]
  },
  quiz: [
    { q: '„Olyan magas, mint te?"', a: '{她|tā}{有|yǒu}{你|nǐ}{这么|zhè·me}{高|gāo}{吗|ma}？', wrong: ['{她|tā}{比|bǐ}{你|nǐ}{这么|zhè·me}{高|gāo}{吗|ma}？', '{她|tā}{有|yǒu}{这么|zhè·me}{高|gāo}{你|nǐ}{吗|ma}？', '{她|tā}{这么|zhè·me}{有|yǒu}{你|nǐ}{高|gāo}{吗|ma}？'], why: 'A + {有|yǒu} + B + {这么|zhème} + melléknév.', point: 1 },
    { q: '„Nem vagyok olyan magas, mint ő."', a: '{我|wǒ}{没有|méi·yǒu}{他|tā}{那么|nà·me}{高|gāo}。', wrong: ['{我|wǒ}{不|bù}{有|yǒu}{他|tā}{那么|nà·me}{高|gāo}。', '{我|wǒ}{没有|méi·yǒu}{那么|nà·me}{他|tā}{高|gāo}。', '{我|wǒ}{比|bǐ}{他|tā}{没有|méi·yǒu}{高|gāo}。'], why: 'A + {没有|méiyǒu} + B + {那么|nàme} + melléknév.', point: 1 },
    { q: 'Mit jelent: {他有一米八那么高|tā yǒu yì mǐ bā nàme gāo}。', a: 'Van vagy egy nyolcvan magas.', wrong: ['Egy nyolcvannál alacsonyabb.', 'Nyolcvan kiló.', 'Nyolc évvel idősebb.'], why: 'A {有|yǒu} itt „eléri ezt a mértéket".', point: 1 },
    { q: '„Olyan csinos, mint az anyja."', a: '{她|tā}{像|xiàng}{她|tā}{妈妈|mā·ma}{一样|yí·yàng}{漂亮|piào·liang}。', wrong: ['{她|tā}{像|xiàng}{一样|yí·yàng}{她|tā}{妈妈|mā·ma}{漂亮|piào·liang}。', '{她|tā}{漂亮|piào·liang}{像|xiàng}{她|tā}{妈妈|mā·ma}{一样|yí·yàng}{了|le}。', '{她|tā}{一样|yí·yàng}{她|tā}{妈妈|mā·ma}{像|xiàng}{漂亮|piào·liang}。'], why: 'A + {像|xiàng} + B + {一样|yíyàng} + melléknév.', point: 2 },
    { q: 'Mit jelent: {她像她妈妈|tā xiàng tā māma}。', a: 'Az anyjára hasonlít.', wrong: ['Szereti az anyját.', 'Az anyjával lakik.', 'Az anyja tanította.'], why: '{像|xiàng} „hasonlít".', point: 2 },
    { q: 'Mit jelent: {她长得很漂亮|tā zhǎng de hěn piàoliang}。', a: 'Nagyon csinos.', wrong: ['Gyorsan nőtt.', 'Hosszú a haja.', 'Szépen énekel.'], why: '{长得|zhǎng de} + melléknév „úgy néz ki".', point: 2 },
    { q: '„Az én kínaim nem olyan jó, mint az övé."', a: '{我|wǒ}{的|de}{汉语|Hàn·yǔ}{不如|bù·rú}{他|tā}{的|de}。', wrong: ['{我|wǒ}{的|de}{汉语|Hàn·yǔ}{不|bù}{比|bǐ}{他|tā}{的|de}{很|hěn}{好|hǎo}。', '{我|wǒ}{的|de}{汉语|Hàn·yǔ}{如|rú}{不|bù}{他|tā}{的|de}。', '{他|tā}{的|de}{不如|bù·rú}{汉语|Hàn·yǔ}{我|wǒ}{的|de}。'], why: 'A + {不如|bùrú} + B.', point: 3 },
    { q: 'Mit jelent: {坐车不如走路快|zuò chē bùrú zǒu lù kuài}。', a: 'Gyalog gyorsabb, mint kocsival.', wrong: ['Kocsival gyorsabb, mint gyalog.', 'Kocsival és gyalog ugyanolyan gyors.', 'Ne menj se kocsival, se gyalog.'], why: 'A {不如|bùrú} B {快|kuài}: A nem olyan gyors, mint B.', point: 3 },
    { q: '„Tíz perccel korábban érkeztem nála."', a: '{我|wǒ}{比|bǐ}{他|tā}{早|zǎo}{到|dào}{了|le}{十|shí}{分钟|fēn·zhōng}。', wrong: ['{我|wǒ}{比|bǐ}{他|tā}{到|dào}{早|zǎo}{十|shí}{分钟|fēn·zhōng}{了|le}。', '{我|wǒ}{早|zǎo}{比|bǐ}{他|tā}{十|shí}{分钟|fēn·zhōng}{到|dào}。', '{我|wǒ}{十|shí}{分钟|fēn·zhōng}{比|bǐ}{他|tā}{早|zǎo}{到|dào}{了|le}。'], why: '{比|bǐ} B + {早|zǎo} + ige + különbség.', point: 4 },
    { q: 'Mit jelent: {他比我多吃了两个饺子|tā bǐ wǒ duō chīle liǎng ge jiǎozi}。', a: 'Két gombóccal többet evett nálam.', wrong: ['Két gombóccal kevesebbet evett nálam.', 'Két gombócot evett velem együtt.', 'Kétszer annyit evett, mint én.'], why: '{多|duō} + ige + különbség.', point: 4 },
    { q: 'Hová kerül az {早|zǎo} / {多|duō} a {比|bǐ}-s mondatban?', a: 'az ige elé, a különbség az ige után', wrong: ['az ige után, a különbség az ige elé', 'a mondat legvégére', 'a {比|bǐ} elé, az alany mögé'], why: '{我比他早到十分钟|wǒ bǐ tā zǎo dào shí fēnzhōng}.', point: 4 },
    { q: 'Melyik mondat helyes?', a: '{她|tā}{比|bǐ}{我|wǒ}{矮|ǎi}{一点儿|yì·diǎnr}。', wrong: ['{她|tā}{比|bǐ}{我|wǒ}{有点儿|yǒu·diǎnr}{矮|ǎi}。', '{她|tā}{比|bǐ}{我|wǒ}{很|hěn}{矮|ǎi}。', '{她|tā}{比|bǐ}{我|wǒ}{一点儿|yì·diǎnr}{矮|ǎi}。'], why: 'A különbség ({一点儿|yìdiǎnr}) a melléknév után.', point: 4 },
    { q: 'Mit jelent a {比较|bǐjiào} itt: {他说得比较慢|tā shuō de bǐjiào màn}?', a: 'viszonylag, elég (lassan)', wrong: ['összehasonlítva valakivel', 'nagyon, rendkívül', 'egyáltalán nem'], why: '{比较|bǐjiào} + melléknév „viszonylag".', point: 5 },
    { q: '„A két szó jelentése más."', a: '{这|zhè}{两|liǎng}{个|ge}{词|cí}{的|de}{意思|yì·si}{不|bù}{同|tóng}。', wrong: ['{这|zhè}{两|liǎng}{个|ge}{词|cí}{的|de}{意思|yì·si}{一样|yí·yàng}。', '{这|zhè}{两|liǎng}{个|ge}{词|cí}{不|bù}{的|de}{同|tóng}{意思|yì·si}。', '{两|liǎng}{个|ge}{这|zhè}{词|cí}{意思|yì·si}{同|tóng}{不|bù}。'], why: '{不同|bùtóng} „különböző".', point: 5 },
    { q: 'Mit jelent a {矮|ǎi}?', a: 'alacsony', wrong: ['magas', 'kövér', 'sovány'], why: 'Párja a {高|gāo}.' },
    { q: 'Mit jelent: {你们俩|nǐmen liǎ}？', a: 'ti ketten', wrong: ['ti mindannyian', 'ti hárman', 'ők ketten'], why: '{俩|liǎ} = {两个|liǎng ge}.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 8. LECKE — a 把 szerkezet I.: 把 + tárgy + ige + 了 / 完 / 好, 在, 给; tagadás
   ════════════════════════════════════════════════════ */
{
  id: 'l38', no: 38, badge: '8', kicker: 'HSK 3 · 8. lecke', label: 'HSK 3 · 8. lecke',
  title: 'Kapcsold ki a légkondit! — első nap a munkahelyen',
  lead: 'Megtanulod a 把 szerkezetet, amellyel azt mondod, mit csinálsz egy konkrét dologgal: elvégzed (把文件看完), leteszed valahová (把包放在这儿), átadod valakinek (把文件交给小王), vagy kikapcsolod (把空调关了).',
  cando: [
    'Felépíted a 把-mondatot: A + 把 + tárgy + ige + kiegészítő.',
    'Tudod, mikor kell 把: határozott tárgy, és az ige után „valami" áll.',
    'Hely- és címzettmegadással használod: 把…放在…, 把…交给….',
    'Helyesen tagadsz és kérsz: 别把…, 没把…, 能把…吗？'
  ],
  intro: [
    'Anna első napja a gyakornoki helyén: Chen úr, a csapatvezető eligazítja. Mit hová tegyen, mit olvasson végig, kinek adja át — és munka végén mit kapcsoljon ki.',
    'Az utasításokban a kínai gyakran a {把|bǎ} szerkezetet használja. A {把|bǎ} a tárgyat az ige <b>elé</b> hozza, és azt hangsúlyozza, mi <b>történik</b> vele: {把空调关了|bǎ kōngtiáo guān le} „a légkondit — kapcsold ki". Ez a HSK 3 egyik legfontosabb szerkezete.'
  ],
  dialogue: {
    title: 'Eligazítás',
    scene: 'Anna első napja a gyakornoki helyén, egy kereskedelmi cég irodájában. Chen úr, a csapatvezető, eligazítja.',
    lines: [
      { who: 'Chen úr', zh: '{安娜|Ān·nà}，{欢迎|huān·yíng}！{你|nǐ}{先|xiān}{把|bǎ}{包|bāo}{放|fàng}{在|zài}{这儿|zhèr}{吧|ba}。', hu: 'Anna, isten hozott! Tedd le a táskádat ide.' },
      { who: 'Anna', zh: '{好|hǎo}{的|de}。{今天|jīn·tiān}{我|wǒ}{要|yào}{做|zuò}{什么|shén·me}？', hu: 'Rendben. Mi lesz ma a feladatom?' },
      { who: 'Chen úr', zh: '{请|qǐng}{你|nǐ}{先|xiān}{把|bǎ}{这些|zhè·xiē}{文件|wén·jiàn}{看|kàn}{完|wán}，{下午|xià·wǔ}{我们|wǒ·men}{开|kāi}{会|huì}。', hu: 'Először olvasd végig ezeket a dokumentumokat; délután megbeszélésünk lesz.' },
      { who: 'Anna', zh: '{看|kàn}{完|wán}{以后|yǐ·hòu}，{我|wǒ}{把|bǎ}{它们|tā·men}{放|fàng}{在|zài}{哪儿|nǎr}？', hu: 'Ha végigolvastam, hová tegyem őket?' },
      { who: 'Chen úr', zh: '{把|bǎ}{文件|wén·jiàn}{交|jiāo}{给|gěi}{小王|Xiǎo Wáng}{就|jiù}{行|xíng}。{对|duì}{了|le}，{下|xià}{班|bān}{的|de}{时候|shí·hou}{别|bié}{忘|wàng}{了|le}{把|bǎ}{空调|kōng·tiáo}{关|guān}{了|le}。', hu: 'Elég, ha átadod Xiao Wangnak. Ja, és munka végén ne felejtsd el kikapcsolni a légkondit.' },
      { who: 'Anna', zh: '{好|hǎo}，{我|wǒ}{记|jì}{住|zhù}{了|le}。{我|wǒ}{的|de}{电脑|diàn·nǎo}{密码|mì·mǎ}{是|shì}{多少|duō·shao}？', hu: 'Rendben, megjegyeztem. Mi a gépem jelszava?' },
      { who: 'Chen úr', zh: '{我|wǒ}{已经|yǐ·jīng}{把|bǎ}{密码|mì·mǎ}{写|xiě}{在|zài}{这|zhè}{张|zhāng}{纸|zhǐ}{上|shang}{了|le}。{有|yǒu}{问题|wèn·tí}{就|jiù}{问|wèn}{我|wǒ}。', hu: 'Már felírtam a jelszót erre a papírra. Ha kérdésed van, kérdezz bátran.' }
    ],
    notes: [
      'A {文件|wénjiàn} „dokumentum, irat", a {开会|kāi huì} „értekezletet tart" (szétválasztható ige).',
      'A {交给|jiāogěi} „átad, lead valakinek"; a {空调|kōngtiáo} „légkondicionáló".',
      'A {记住|jìzhù} „megjegyez" — a {住|zhù} kiegészítő „rögzít, megtart"; a {密码|mìmǎ} „jelszó".'
    ]
  },
  points: [
    {
      title: 'A {把|bǎ} szerkezet', sub: 'mit csinálsz a dologgal?',
      pattern: 'A + {把|bǎ} + tárgy + ige + kiegészítő / {了|le}',
      body: 'A {把|bǎ} a tárgyat az ige <b>elé</b> hozza: {我把文件看完了|wǒ bǎ wénjiàn kànwán le} „a dokumentumokat végigolvastam", {把空调关了|bǎ kōngtiáo guān le} „kapcsold ki a légkondit". Akkor használjuk, ha egy <b>konkrét, ismert</b> dologgal teszünk valamit, és az eredmény a fontos: hová kerül, milyen állapotba jut, kihez jut el.',
      more: [
        'Utasításokban, kérésekben nagyon gyakori: {请把门关上|qǐng bǎ mén guānshang} „kérem, csukja be az ajtót".',
        'A „sima" szórenddel is mondhatod: {我看完文件了|wǒ kànwán wénjiàn le} — de a {把|bǎ} a dologra irányítja a figyelmet.'
      ],
      examples: [
        { zh: '{请|qǐng}{你|nǐ}{先|xiān}{把|bǎ}{这些|zhè·xiē}{文件|wén·jiàn}{看|kàn}{完|wán}。', hu: 'Először olvasd végig ezeket a dokumentumokat.' },
        { zh: '{别|bié}{忘|wàng}{了|le}{把|bǎ}{空调|kōng·tiáo}{关|guān}{了|le}。', hu: 'Ne felejtsd el kikapcsolni a légkondit.' },
        { zh: '{我|wǒ}{把|bǎ}{作业|zuò·yè}{做|zuò}{好|hǎo}{了|le}。', hu: 'Elkészítettem a házi feladatot.' }
      ]
    },
    {
      title: 'Mikor jó a {把|bǎ}?', sub: 'két feltétel',
      pattern: '(1) határozott tárgy · (2) az ige után „valami" áll',
      body: 'Két szabály. (1) A tárgy <b>határozott</b>: ismert, megmutatott dolog ({这些文件|zhèxiē wénjiàn}, {空调|kōngtiáo}, {你的手机|nǐ de shǒujī}). (2) Az ige <b>nem állhat egyedül</b>: utána {了|le}, eredménykiegészítő ({完|wán}, {好|hǎo}, {住|zhù}), hely ({在|zài} …), címzett ({给|gěi} …), {一下|yíxià} vagy kettőzött ige jön. *{我把饭吃|wǒ bǎ fàn chī} hibás — helyesen {我把饭吃了|wǒ bǎ fàn chī le}.',
      tables: [
        { caption: 'Mi jöhet az ige után?',
          head: ['Kínaiul', 'Magyarul'],
          rows: [
            ['{把|bǎ}{饭|fàn}{吃|chī}{了|le}', 'megette az ételt'],
            ['{把|bǎ}{文件|wén·jiàn}{看|kàn}{完|wán}', 'végigolvassa az iratot'],
            ['{把|bǎ}{密码|mì·mǎ}{记|jì}{住|zhù}', 'megjegyzi a jelszót'],
            ['{把|bǎ}{房间|fáng·jiān}{打扫|dǎ·sǎo}{一下|yí·xià}', 'kitakarítja a szobát'],
            ['{把|bǎ}{包|bāo}{放|fàng}{在|zài}{这儿|zhèr}', 'ideteszi a táskát']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{把|bǎ}{这|zhè}{个|ge}{词|cí}{记|jì}{住|zhù}。', hu: 'Jegyezd meg ezt a szót.' },
        { zh: '{你|nǐ}{把|bǎ}{房间|fáng·jiān}{打扫|dǎ·sǎo}{一下|yí·xià}{吧|ba}。', hu: 'Takarítsd ki egy kicsit a szobát.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{把|bǎ}{饭|fàn}{吃|chī}。', good: '{我|wǒ}{把|bǎ}{饭|fàn}{吃|chī}{了|le}。', why: 'A {把|bǎ}-mondatban az ige után „valaminek" állnia kell.' }
      ]
    },
    {
      title: '{把|bǎ} … ige + {在|zài} + hely', sub: 'letesz, felír valahová',
      pattern: 'A + {把|bǎ} + tárgy + ige + {在|zài} + hely',
      body: 'Ha egy dolog a cselekvés eredményeként <b>valahová kerül</b>, a {把|bǎ} szinte kötelező: {把包放在这儿|bǎ bāo fàng zài zhèr} „tedd ide a táskát", {把密码写在纸上|bǎ mìmǎ xiě zài zhǐ shang} „írd fel a jelszót a papírra", {把车停在门口|bǎ chē tíng zài ménkǒu} „állj meg a kocsival a bejáratnál". A „sima" szórend (*{放包在这儿|fàng bāo zài zhèr}) itt hibás.',
      examples: [
        { zh: '{你|nǐ}{先|xiān}{把|bǎ}{包|bāo}{放|fàng}{在|zài}{这儿|zhèr}{吧|ba}。', hu: 'Tedd le a táskádat ide.' },
        { zh: '{我|wǒ}{已经|yǐ·jīng}{把|bǎ}{密码|mì·mǎ}{写|xiě}{在|zài}{这|zhè}{张|zhāng}{纸|zhǐ}{上|shang}{了|le}。', hu: 'Már felírtam a jelszót erre a papírra.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{放|fàng}{包|bāo}{在|zài}{这儿|zhèr}。', good: '{我|wǒ}{把|bǎ}{包|bāo}{放|fàng}{在|zài}{这儿|zhèr}。', why: 'Ige + {在|zài} + hely mellett a tárgyat {把|bǎ} hozza előre.' }
      ]
    },
    {
      title: '{把|bǎ} … ige + {给|gěi} + személy', sub: 'átad, visszaad, odaad',
      pattern: 'A + {把|bǎ} + tárgy + ige + {给|gěi} + személy',
      body: 'Ha a dolog a cselekvés eredményeként <b>valakihez kerül</b>: {把文件交给小王|bǎ wénjiàn jiāogěi Xiǎo Wáng} „add át az iratokat Xiao Wangnak", {把书还给图书馆|bǎ shū huángěi túshūguǎn} „vidd vissza a könyvet a könyvtárba", {把礼物送给妈妈|bǎ lǐwù sònggěi māma} „add oda az ajándékot anyának".',
      examples: [
        { zh: '{把|bǎ}{文件|wén·jiàn}{交|jiāo}{给|gěi}{小王|Xiǎo Wáng}{就|jiù}{行|xíng}。', hu: 'Elég, ha átadod az iratokat Xiao Wangnak.' },
        { zh: '{我|wǒ}{明天|míng·tiān}{把|bǎ}{书|shū}{还|huán}{给|gěi}{你|nǐ}。', hu: 'Holnap visszaadom a könyvedet.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{把|bǎ}{书|shū}{还|huán}{你|nǐ}{给|gěi}。', good: '{我|wǒ}{把|bǎ}{书|shū}{还|huán}{给|gěi}{你|nǐ}。', why: 'Az ige után közvetlenül a {给|gěi}, aztán a személy.' }
      ]
    },
    {
      title: 'Tagadás és segédige', sub: 'a tagadás és a segédige helye',
      pattern: 'A + {没|méi} / {别|bié} / {要|yào} / {能|néng} / {应该|yīng·gāi} + {把|bǎ} + tárgy + ige + …',
      body: 'A tagadás ({没|méi}, {不|bù}, {别|bié}) és a segédige ({要|yào}, {能|néng}, {想|xiǎng}, {应该|yīnggāi}) mindig a {把|bǎ} <b>elé</b> kerül, nem az ige elé: {我没把作业做完|wǒ méi bǎ zuòyè zuòwán} „nem csináltam meg a leckét", {别把手机忘在家里|bié bǎ shǒujī wàng zài jiā li} „ne hagyd otthon a telefont", {你能把窗户打开吗|nǐ néng bǎ chuānghu dǎkāi ma}？ „Ki tudnád nyitni az ablakot?"',
      examples: [
        { zh: '{别|bié}{把|bǎ}{手机|shǒu·jī}{忘|wàng}{在|zài}{家|jiā}{里|li}。', hu: 'Ne hagyd otthon a telefonodat.' },
        { zh: '{你|nǐ}{能|néng}{把|bǎ}{窗户|chuāng·hu}{打|dǎ}{开|kāi}{吗|ma}？', hu: 'Ki tudnád nyitni az ablakot?' },
        { zh: '{我|wǒ}{还|hái}{没|méi}{把|bǎ}{文件|wén·jiàn}{看|kàn}{完|wán}。', hu: 'Még nem olvastam végig az iratokat.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{把|bǎ}{作业|zuò·yè}{没|méi}{做|zuò}{完|wán}。', good: '{我|wǒ}{没|méi}{把|bǎ}{作业|zuò·yè}{做|zuò}{完|wán}。', why: 'A tagadás a {把|bǎ} elé kerül.' }
      ]
    }
  ],
  phrases: [
    { zh: '{请|qǐng}{把|bǎ}{门|mén}{关|guān}{上|shang}。', hu: 'Kérem, csukja be az ajtót.' },
    { zh: '{别|bié}{忘|wàng}{了|le}……', hu: 'Ne felejtsd el, …' },
    { zh: '{我|wǒ}{记|jì}{住|zhù}{了|le}。', hu: 'Megjegyeztem.' },
    { zh: '{有|yǒu}{问题|wèn·tí}{就|jiù}{问|wèn}{我|wǒ}。', hu: 'Ha kérdésed van, kérdezz.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{把|bǎ}', pinyin: 'bǎ', hu: 'a tárgyat az ige elé hozó szó' },
        { zh: '{文件|wén·jiàn}', pinyin: 'wénjiàn', hu: 'dokumentum, irat' },
        { zh: '{开会|kāi huì}', pinyin: 'kāi huì', hu: 'értekezletet tart' },
        { zh: '{交|jiāo}', pinyin: 'jiāo', hu: 'átad, bead' },
        { zh: '{空调|kōng·tiáo}', pinyin: 'kōngtiáo', hu: 'légkondicionáló' },
        { zh: '{记住|jì·zhù}', pinyin: 'jìzhù', hu: 'megjegyez' },
        { zh: '{密码|mì·mǎ}', pinyin: 'mìmǎ', hu: 'jelszó' },
        { zh: '{纸|zhǐ}', pinyin: 'zhǐ', hu: 'papír' },
        { zh: '{包|bāo}', pinyin: 'bāo', hu: 'táska' },
        { zh: '{还|huán}', pinyin: 'huán', hu: 'visszaad' },
        { zh: '{打扫|dǎ·sǎo}', pinyin: 'dǎsǎo', hu: 'takarít' },
        { zh: '{经理|jīng·lǐ}', pinyin: 'jīnglǐ', hu: 'vezető, menedzser' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{打开|dǎ·kāi}', pinyin: 'dǎkāi', hu: 'kinyit, bekapcsol' },
        { zh: '{关上|guān·shang}', pinyin: 'guānshang', hu: 'becsuk' },
        { zh: '{停|tíng}', pinyin: 'tíng', hu: 'megáll, parkol' },
        { zh: '{它们|tā·men}', pinyin: 'tāmen', hu: 'ők (dolgok)' }
      ] }
  ],
  culture: [
    { title: 'Megszólítás a munkahelyen', text: 'Kínai munkahelyen a vezetőt gyakran a vezetékneve és a beosztása együtt jelöli: {陈经理|Chén jīnglǐ} „Chen menedzser", {王老师|Wáng lǎoshī}. A fiatalabb kollégákat {小|xiǎo} + vezetéknév ({小王|Xiǎo Wáng}), az idősebbeket {老|lǎo} + vezetéknév ({老李|Lǎo Lǐ}) néven szólítják — ez barátságos, nem udvariatlan.' },
    { title: 'Gyakornokként Kínában', text: 'A kínai cégek szívesen fogadnak külföldi gyakornokokat ({实习生|shíxíshēng}), főleg nyelvtudásuk miatt: fordítanak, nemzetközi ügyfelekkel leveleznek. A munkanap sokszor hosszú, de az ebédszünet szent: sokan ebéd után rövid szundikálásra ({午睡|wǔshuì}) is ráhajtják a fejüket az asztalra.' }
  ],
  reading: {
    title: '{实习|shí·xí}{的|de}{第一|dì·yī}{天|tiān}', titleHu: 'A gyakorlat első napja',
    text: [
      { zh: '{今天|jīn·tiān}{是|shì}{我|wǒ}{实习|shí·xí}{的|de}{第一|dì·yī}{天|tiān}。', hu: 'Ma volt a gyakorlatom első napja.' },
      { zh: '{陈|Chén}{经理|jīng·lǐ}{让|ràng}{我|wǒ}{先|xiān}{把|bǎ}{包|bāo}{放|fàng}{在|zài}{桌子|zhuō·zi}{上|shang}，{然后|rán·hòu}{给|gěi}{了|le}{我|wǒ}{很|hěn}{多|duō}{文件|wén·jiàn}。', hu: 'Chen úr először azt kérte, tegyem a táskámat az asztalra, aztán egy csomó iratot adott.' },
      { zh: '{上午|shàng·wǔ}{我|wǒ}{把|bǎ}{文件|wén·jiàn}{都|dōu}{看|kàn}{完|wán}{了|le}，{把|bǎ}{它们|tā·men}{交|jiāo}{给|gěi}{了|le}{小王|Xiǎo Wáng}。', hu: 'Délelőtt mindet végigolvastam, és átadtam Xiao Wangnak.', par: true },
      { zh: '{下午|xià·wǔ}{开|kāi}{会|huì}{的|de}{时候|shí·hou}，{我|wǒ}{把|bǎ}{经理|jīng·lǐ}{说|shuō}{的|de}{话|huà}{都|dōu}{写|xiě}{在|zài}{本子|běn·zi}{上|shang}{了|le}。', hu: 'A délutáni megbeszélésen mindent leírtam a füzetembe, amit a vezető mondott.' },
      { zh: '{下|xià}{班|bān}{的|de}{时候|shí·hou}，{我|wǒ}{没|méi}{忘|wàng}{把|bǎ}{空调|kōng·tiáo}{关|guān}{了|le}！', hu: 'Munka végén nem felejtettem el kikapcsolni a légkondit!', par: true }
    ],
    words: [ { zh: '{本子|běn·zi}', hu: 'füzet' } ],
    questions: [
      { q: 'Hová tette Anna a táskáját?', a: 'az asztalra', wrong: ['a földre', 'a szekrénybe', 'Xiao Wang székére'], why: '{把包放在桌子上|bǎ bāo fàng zài zhuōzi shang}.' },
      { q: 'Mit csinált az iratokkal délelőtt?', a: 'végigolvasta és átadta Xiao Wangnak', wrong: ['lefordította angolra', 'kinyomtatta és elküldte', 'elvitte haza olvasni'], why: '{把文件都看完了，把它们交给了小王|bǎ wénjiàn dōu kànwán le, bǎ tāmen jiāogěile Xiǎo Wáng}.' },
      { q: 'Mit csinált a megbeszélésen?', a: 'leírta, amit a vezető mondott', wrong: ['sokat kérdezett', 'bemutatkozott', 'fordított a vezetőnek'], why: '{把经理说的话都写在本子上了|bǎ jīnglǐ shuō de huà dōu xiě zài běnzi shang le}.' },
      { q: 'Mit nem felejtett el munka végén?', a: 'kikapcsolni a légkondit', wrong: ['bezárni az ajtót', 'elvinni a táskáját', 'elköszönni Chen úrtól'], why: '{没忘把空调关了|méi wàng bǎ kōngtiáo guān le}.' }
    ]
  },
  quiz: [
    { q: '„Végigolvastam az iratokat." ({把|bǎ}-val)', a: '{我|wǒ}{把|bǎ}{文件|wén·jiàn}{看|kàn}{完|wán}{了|le}。', wrong: ['{我|wǒ}{把|bǎ}{看|kàn}{完|wán}{文件|wén·jiàn}{了|le}。', '{把|bǎ}{我|wǒ}{文件|wén·jiàn}{看|kàn}{完|wán}{了|le}。', '{我|wǒ}{看|kàn}{把|bǎ}{文件|wén·jiàn}{完|wán}{了|le}。'], why: 'A + {把|bǎ} + tárgy + ige + kiegészítő.', point: 1 },
    { q: '„Kapcsold ki a légkondit!"', a: '{把|bǎ}{空调|kōng·tiáo}{关|guān}{了|le}！', wrong: ['{把|bǎ}{关|guān}{空调|kōng·tiáo}{了|le}！', '{空调|kōng·tiáo}{把|bǎ}{关|guān}{了|le}！', '{关|guān}{把|bǎ}{空调|kōng·tiáo}{了|le}！'], why: '{把|bǎ} + tárgy + ige + {了|le}.', point: 1 },
    { q: 'Mit hangsúlyoz a {把|bǎ}-mondat?', a: 'mi történik egy konkrét dologgal', wrong: ['ki végzi a cselekvést', 'mikor történt a cselekvés', 'hogy a cselekvés még nem történt meg'], why: 'A tárgyat előrehozza, az eredményre figyel.', point: 1 },
    { q: 'Miért hibás: {我把饭吃|wǒ bǎ fàn chī}?', a: 'az ige után nem áll semmi', wrong: ['a {饭|fàn} nem lehet tárgy', 'a {把|bǎ} a mondat végére kerül', 'nem hibás, így helyes'], why: 'Helyesen: {我把饭吃了|wǒ bǎ fàn chī le}.', point: 2 },
    { q: 'Melyik NEM állhat a {把|bǎ}-mondatban az ige után?', a: 'semmi (az ige egyedül)', wrong: ['{了|le}', 'eredménykiegészítő ({完|wán}, {好|hǎo})', '{在|zài} + hely'], why: 'Az ige után mindig kell „valami".', point: 2 },
    { q: '„Jegyezd meg ezt a szót!"', a: '{你|nǐ}{把|bǎ}{这|zhè}{个|ge}{词|cí}{记|jì}{住|zhù}。', wrong: ['{你|nǐ}{把|bǎ}{记|jì}{住|zhù}{这|zhè}{个|ge}{词|cí}。', '{你|nǐ}{记|jì}{把|bǎ}{这|zhè}{个|ge}{词|cí}{住|zhù}。', '{你|nǐ}{把|bǎ}{这|zhè}{个|ge}{词|cí}{记|jì}。'], why: '{把|bǎ} + tárgy + {记住|jìzhù}.', point: 2 },
    { q: '„Tedd ide a táskádat!"', a: '{你|nǐ}{把|bǎ}{包|bāo}{放|fàng}{在|zài}{这儿|zhèr}{吧|ba}。', wrong: ['{你|nǐ}{放|fàng}{包|bāo}{在|zài}{这儿|zhèr}{吧|ba}。', '{你|nǐ}{把|bǎ}{包|bāo}{在|zài}{这儿|zhèr}{放|fàng}{了|le}{吗|ma}。', '{你|nǐ}{把|bǎ}{放|fàng}{在|zài}{这儿|zhèr}{包|bāo}{吧|ba}。'], why: '{把|bǎ} + tárgy + ige + {在|zài} + hely.', point: 3 },
    { q: 'Mit jelent: {我把密码写在纸上了|wǒ bǎ mìmǎ xiě zài zhǐ shang le}。', a: 'Felírtam a jelszót a papírra.', wrong: ['A papíron megtaláltam a jelszót.', 'Papírt kértem a jelszóhoz.', 'Elfelejtettem felírni a jelszót.'], why: '{把|bǎ} … {写在|xiě zài} … „felír valahová".', point: 3 },
    { q: '„Add át az iratokat Xiao Wangnak!"', a: '{把|bǎ}{文件|wén·jiàn}{交|jiāo}{给|gěi}{小王|Xiǎo Wáng}。', wrong: ['{把|bǎ}{文件|wén·jiàn}{给|gěi}{交|jiāo}{小王|Xiǎo Wáng}。', '{把|bǎ}{小王|Xiǎo Wáng}{交|jiāo}{给|gěi}{文件|wén·jiàn}。', '{交|jiāo}{文件|wén·jiàn}{把|bǎ}{给|gěi}{小王|Xiǎo Wáng}。'], why: '{把|bǎ} + tárgy + ige + {给|gěi} + személy.', point: 4 },
    { q: '„Holnap visszaadom a könyvedet."', a: '{我|wǒ}{明天|míng·tiān}{把|bǎ}{书|shū}{还|huán}{给|gěi}{你|nǐ}。', wrong: ['{我|wǒ}{明天|míng·tiān}{把|bǎ}{书|shū}{还|huán}{你|nǐ}{给|gěi}。', '{我|wǒ}{把|bǎ}{明天|míng·tiān}{还|huán}{给|gěi}{你|nǐ}{书|shū}。', '{明天|míng·tiān}{我|wǒ}{还|huán}{把|bǎ}{书|shū}{给|gěi}{你|nǐ}。'], why: 'Az időhatározó a {把|bǎ} elé, a {给|gěi} + személy az ige után.', point: 4 },
    { q: '„Nem csináltam meg a leckét." ({把|bǎ}-val)', a: '{我|wǒ}{没|méi}{把|bǎ}{作业|zuò·yè}{做|zuò}{完|wán}。', wrong: ['{我|wǒ}{把|bǎ}{作业|zuò·yè}{没|méi}{做|zuò}{完|wán}。', '{我|wǒ}{把|bǎ}{没|méi}{作业|zuò·yè}{做|zuò}{完|wán}。', '{我|wǒ}{把|bǎ}{作业|zuò·yè}{做|zuò}{没|méi}{完|wán}。'], why: 'A tagadás a {把|bǎ} elé kerül.', point: 5 },
    { q: '„Ne hagyd otthon a telefonodat!"', a: '{别|bié}{把|bǎ}{手机|shǒu·jī}{忘|wàng}{在|zài}{家|jiā}{里|li}。', wrong: ['{把|bǎ}{手机|shǒu·jī}{别|bié}{忘|wàng}{在|zài}{家|jiā}{里|li}。', '{把|bǎ}{别|bié}{手机|shǒu·jī}{忘|wàng}{在|zài}{家|jiā}{里|li}。', '{别|bié}{忘|wàng}{把|bǎ}{在|zài}{家|jiā}{里|li}{手机|shǒu·jī}。'], why: '{别|bié} + {把|bǎ} + tárgy + ige + {在|zài} + hely.', point: 5 },
    { q: '„Ki tudnád nyitni az ablakot?"', a: '{你|nǐ}{能|néng}{把|bǎ}{窗户|chuāng·hu}{打|dǎ}{开|kāi}{吗|ma}？', wrong: ['{你|nǐ}{把|bǎ}{窗户|chuāng·hu}{能|néng}{打|dǎ}{开|kāi}{吗|ma}？', '{你|nǐ}{把|bǎ}{能|néng}{窗户|chuāng·hu}{打|dǎ}{开|kāi}{吗|ma}？', '{你|nǐ}{能|néng}{打|dǎ}{开|kāi}{把|bǎ}{窗户|chuāng·hu}{吗|ma}？'], why: 'A segédige a {把|bǎ} elé kerül.', point: 5 },
    { q: 'Mit jelent: {我还没把文件看完|wǒ hái méi bǎ wénjiàn kànwán}。', a: 'Még nem olvastam végig az iratokat.', wrong: ['Már végigolvastam az iratokat.', 'Nem akarom elolvasni az iratokat.', 'Az iratokat valaki más olvassa el.'], why: '{还没|hái méi} + {把|bǎ} … „még nem".', point: 5 },
    { q: 'Mit jelent a {密码|mìmǎ}?', a: 'jelszó', wrong: ['telefonszám', 'lakcím', 'névjegy'], why: '{电脑密码|diànnǎo mìmǎ} „a gép jelszava".' },
    { q: 'Mit jelent: {我记住了|wǒ jìzhù le}。', a: 'Megjegyeztem.', wrong: ['Elfelejtettem.', 'Leírtam.', 'Emlékszel?'], why: '{记住|jìzhù} „megjegyez".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 9. LECKE — a 把 szerkezet II.: 到 + hely, irányjelölő, 成, 帮…把…, mikor nem 把
   ════════════════════════════════════════════════════ */
{
  id: 'l39', no: 39, badge: '9', kicker: 'HSK 3 · 9. lecke', label: 'HSK 3 · 9. lecke',
  title: 'Vidd át a tárgyalóba! — irodai munka',
  lead: 'A 把 szerkezetet irányokkal és változással is használod: elviszel valamit valahová (把箱子搬到会议室), kinyomtatsz (把它打印出来), átváltasz, lefordítasz (把欧元换成人民币), segítséget kérsz (帮我把…), és tudod, mikor nem jó a 把.',
  cando: [
    'Célhelyet adsz: 把 + tárgy + ige + 到 + hely.',
    'Irányjelölővel: 把…拿过来, 把…打印出来, 把…带回去.',
    'Átalakítást fejezel ki: 把 A + ige + 成 + B (换成, 翻译成, 看成).',
    'Udvariasan kérsz (帮我把…), és tudod, milyen igékkel nem használható a 把.'
  ],
  intro: [
    'Anna második hete az irodában: dobozokat visz a tárgyalóba, anyagot fordít angolra, eurót vált jüanra. Xiao Wang, a kollégája, segít neki eligazodni.',
    'Az előző leckében a {把|bǎ}-mondat végén {了|le}, eredmény, {在|zài} + hely vagy {给|gěi} + személy állt. Most három új lehetőség jön: {到|dào} + hely („-ba, -ig"), irányjelölő („fel, be, át") és {成|chéng} („-vá, -re").'
  ],
  dialogue: {
    title: 'Az irodában',
    scene: 'Gyakornoki hét. Anna és kollégája, Xiao Wang az irodában dolgoznak.',
    lines: [
      { who: 'Xiao Wang', zh: '{安娜|Ān·nà}，{你|nǐ}{能|néng}{帮|bāng}{我|wǒ}{把|bǎ}{这|zhè}{个|ge}{箱子|xiāng·zi}{搬|bān}{到|dào}{会议室|huì·yì·shì}{去|qù}{吗|ma}？', hu: 'Anna, segítenél bevinni ezt a dobozt a tárgyalóba?' },
      { who: 'Anna', zh: '{没|méi}{问题|wèn·tí}。{对|duì}{了|le}，{经理|jīng·lǐ}{让|ràng}{我|wǒ}{把|bǎ}{这|zhè}{份|fèn}{材料|cái·liào}{翻译|fān·yì}{成|chéng}{英语|Yīng·yǔ}，{我|wǒ}{已经|yǐ·jīng}{翻|fān}{好|hǎo}{了|le}。', hu: 'Semmi gond. Ja, a vezető kérte, hogy fordítsam le ezt az anyagot angolra — már kész vagyok.' },
      { who: 'Xiao Wang', zh: '{这么|zhè·me}{快|kuài}！{你|nǐ}{把|bǎ}{它|tā}{发|fā}{给|gěi}{我|wǒ}{吧|ba}，{我|wǒ}{把|bǎ}{它|tā}{打|dǎ}{印|yìn}{出|chu}{来|lai}。', hu: 'Ilyen gyorsan! Küldd el nekem, kinyomtatom.' },
      { who: 'Anna', zh: '{好|hǎo}。{我|wǒ}{想|xiǎng}{把|bǎ}{一些|yì·xiē}{欧元|Ōu·yuán}{换|huàn}{成|chéng}{人民币|rén·mín·bì}，{去|qù}{哪儿|nǎr}{换|huàn}{比较|bǐ·jiào}{好|hǎo}？', hu: 'Jó. Szeretnék eurót jüanra váltani — hol érdemes?' },
      { who: 'Xiao Wang', zh: '{楼|lóu}{下|xià}{就|jiù}{有|yǒu}{银行|yín·háng}。{别|bié}{忘|wàng}{了|le}{把|bǎ}{护照|hù·zhào}{带|dài}{上|shang}。', hu: 'Lent épp van egy bank. Ne felejtsd el magaddal vinni az útleveledet.' },
      { who: 'Anna', zh: '{护照|hù·zhào}{我|wǒ}{放|fàng}{在|zài}{宿舍|sù·shè}{了|le}……{明天|míng·tiān}{我|wǒ}{把|bǎ}{它|tā}{带|dài}{过|guo}{来|lai}。', hu: 'Az útlevelemet a kollégiumban hagytam… holnap elhozom.' },
      { who: 'Xiao Wang', zh: '{行|xíng}。{来|lái}，{我们|wǒ·men}{先|xiān}{把|bǎ}{箱子|xiāng·zi}{抬|tái}{过|guo}{去|qu}！', hu: 'Rendben. Gyere, előbb vigyük át a dobozt!' }
    ],
    notes: [
      'A {会议室|huìyìshì} „tárgyaló", a {份|fèn} az iratok, újságok mérőszava, a {材料|cáiliào} „anyag (írásos)".',
      'A {打印|dǎyìn} „kinyomtat", a {护照|hùzhào} „útlevél", a {带上|dàishang} „magával visz (felvesz magára)".',
      'Az {欧元|Ōuyuán} „euró", a {人民币|rénmínbì} „jüan (a kínai pénz hivatalos neve)"; a {抬|tái} „(ketten) emel, cipel".'
    ]
  },
  points: [
    {
      title: '{把|bǎ} … ige + {到|dào} + hely', sub: 'elvisz, áthelyez valahová',
      pattern: 'A + {把|bǎ} + tárgy + ige + {到|dào} + hely (+ {来|lái} / {去|qù})',
      body: 'Ha a dolog a cselekvés eredményeként egy <b>célhelyre</b> jut el: {把箱子搬到会议室去|bǎ xiāngzi bān dào huìyìshì qù} „vidd be a dobozt a tárgyalóba", {把车开到门口|bǎ chē kāi dào ménkǒu} „állj a kocsival a bejárathoz", {把书带到教室来|bǎ shū dài dào jiàoshì lái} „hozd be a könyvet a terembe". A végén a {来|lái} / {去|qù} a beszélőhöz viszonyított irányt is megadhatja.',
      examples: [
        { zh: '{你|nǐ}{能|néng}{帮|bāng}{我|wǒ}{把|bǎ}{箱子|xiāng·zi}{搬|bān}{到|dào}{会议室|huì·yì·shì}{去|qù}{吗|ma}？', hu: 'Segítenél bevinni a dobozt a tárgyalóba?' },
        { zh: '{请|qǐng}{把|bǎ}{车|chē}{开|kāi}{到|dào}{门|mén}{口|kǒu}。', hu: 'Kérem, álljon a kocsival a bejárathoz.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{搬|bān}{箱子|xiāng·zi}{到|dào}{会议室|huì·yì·shì}。', good: '{我|wǒ}{把|bǎ}{箱子|xiāng·zi}{搬|bān}{到|dào}{会议室|huì·yì·shì}。', why: 'Ige + {到|dào} + hely mellett a tárgyat {把|bǎ} hozza előre.' }
      ]
    },
    {
      title: '{把|bǎ} … ige + irányjelölő', sub: 'kinyomtat, elhoz, átvisz',
      pattern: 'A + {把|bǎ} + tárgy + ige + ({上|shàng} / {出|chū} / {过|guò} / {回|huí} …) + {来|lai} / {去|qu}',
      body: 'Az irányjelölők (HSK 3 2. lecke) a {把|bǎ}-mondat végén is állhatnak: {把它打印出来|bǎ tā dǎyìn chulai} „nyomtasd ki (hogy előjöjjön)", {把护照带过来|bǎ hùzhào dài guolai} „hozd ide az útleveled", {把箱子抬过去|bǎ xiāngzi tái guoqu} „vigyük át a dobozt", {把书放回去|bǎ shū fàng huiqu} „tedd vissza a könyvet". Az ismert tárgyat így könnyű az ige elé hozni.',
      examples: [
        { zh: '{我|wǒ}{把|bǎ}{它|tā}{打|dǎ}{印|yìn}{出|chu}{来|lai}。', hu: 'Kinyomtatom.' },
        { zh: '{明天|míng·tiān}{我|wǒ}{把|bǎ}{护照|hù·zhào}{带|dài}{过|guo}{来|lai}。', hu: 'Holnap elhozom az útlevelem.' },
        { zh: '{看|kàn}{完|wán}{以后|yǐ·hòu}，{请|qǐng}{把|bǎ}{书|shū}{放|fàng}{回|hui}{去|qu}。', hu: 'Ha elolvastad, tedd vissza a könyvet.' }
      ]
    },
    {
      title: '{把|bǎ} A + ige + {成|chéng} + B', sub: 'átvált, lefordít, összetéveszt',
      pattern: 'A + {把|bǎ} + X + ige + {成|chéng} + Y',
      body: 'A {成|chéng} „-vá, -ré válik" azt mondja meg, <b>mivé</b> alakul a dolog: {把欧元换成人民币|bǎ Ōuyuán huànchéng rénmínbì} „eurót jüanra vált", {把材料翻译成英语|bǎ cáiliào fānyì chéng Yīngyǔ} „lefordítja az anyagot angolra", {把这个字写成了那个字|bǎ zhège zì xiěchéngle nàge zì} „ezt az írásjegyet amaz írásjegynek írta". A {看成|kànchéng} „összetéveszt (néz valaminek)": {我把“大”看成了“太”|wǒ bǎ “dà” kànchéngle “tài”}.',
      examples: [
        { zh: '{我|wǒ}{想|xiǎng}{把|bǎ}{欧元|Ōu·yuán}{换|huàn}{成|chéng}{人民币|rén·mín·bì}。', hu: 'Eurót szeretnék jüanra váltani.' },
        { zh: '{经理|jīng·lǐ}{让|ràng}{我|wǒ}{把|bǎ}{材料|cái·liào}{翻译|fān·yì}{成|chéng}{英语|Yīng·yǔ}。', hu: 'A vezető kérte, hogy fordítsam le az anyagot angolra.' },
        { zh: '{对不起|duì·bu·qǐ}，{我|wǒ}{把|bǎ}{你|nǐ}{看|kàn}{成|chéng}{你|nǐ}{姐姐|jiě·jie}{了|le}。', hu: 'Bocsánat, összetévesztettelek a nővéreddel.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{换|huàn}{欧元|Ōu·yuán}{成|chéng}{人民币|rén·mín·bì}。', good: '{我|wǒ}{把|bǎ}{欧元|Ōu·yuán}{换|huàn}{成|chéng}{人民币|rén·mín·bì}。', why: 'Az ige + {成|chéng} mellé a tárgyat {把|bǎ} hozza előre.' }
      ]
    },
    {
      title: 'Kérés: {帮|bāng} + valaki + {把|bǎ} …', sub: 'segítenél …?',
      pattern: '({你|nǐ}{能|néng}) + {帮|bāng} + személy + {把|bǎ} + tárgy + ige + … ({吗|ma})？',
      body: 'Udvarias kérésben a {帮|bāng} (HSK 2 4. lecke) és a {把|bǎ} gyakran együtt áll: {你能帮我把箱子搬到会议室去吗|nǐ néng bāng wǒ bǎ xiāngzi bān dào huìyìshì qù ma}？ „Segítenél bevinni a dobozt a tárgyalóba?", {请帮我把门打开|qǐng bāng wǒ bǎ mén dǎkāi} „kérlek, nyisd ki nekem az ajtót". A sorrend: {帮|bāng} + személy + {把|bǎ} + tárgy + ige.',
      examples: [
        { zh: '{请|qǐng}{帮|bāng}{我|wǒ}{把|bǎ}{门|mén}{打|dǎ}{开|kāi}。', hu: 'Kérlek, nyisd ki nekem az ajtót.' },
        { zh: '{你|nǐ}{能|néng}{帮|bāng}{我|wǒ}{把|bǎ}{这|zhè}{句|jù}{话|huà}{翻译|fān·yì}{成|chéng}{汉语|Hàn·yǔ}{吗|ma}？', hu: 'Le tudnád fordítani nekem ezt a mondatot kínaira?' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{把|bǎ}{箱子|xiāng·zi}{帮|bāng}{我|wǒ}{搬|bān}{到|dào}{会议室|huì·yì·shì}。', good: '{你|nǐ}{帮|bāng}{我|wǒ}{把|bǎ}{箱子|xiāng·zi}{搬|bān}{到|dào}{会议室|huì·yì·shì}。', why: 'A {帮|bāng} + személy a {把|bǎ} elé kerül.' }
      ]
    },
    {
      title: 'Mikor NEM jó a {把|bǎ}?', sub: 'három tiltott eset',
      pattern: '×{把|bǎ} + {是|shì} / {有|yǒu} / {喜欢|xǐ·huan} / {知道|zhī·dào} … · ×{把|bǎ} … ige + {不|bu} + kieg.',
      body: 'A {把|bǎ} csak olyan igével áll, amely <b>hat</b> a tárgyra. Nem jó (1) a létezés, birtoklás, érzés, érzékelés igéivel: {是|shì}, {有|yǒu}, {在|zài}, {喜欢|xǐhuan}, {知道|zhīdào}, {认识|rènshi}, {觉得|juéde}, {看见|kànjiàn}: *{我把他认识|wǒ bǎ tā rènshi}. (2) A lehetőséget kifejező kiegészítővel (HSK 3 4. lecke): *{我把箱子搬不动|wǒ bǎ xiāngzi bān bu dòng} → {箱子我搬不动|xiāngzi wǒ bān bu dòng}. (3) Határozatlan, „akármilyen" tárggyal.',
      examples: [
        { zh: '{箱子|xiāng·zi}{太|tài}{重|zhòng}{了|le}，{我|wǒ}{搬|bān}{不|bu}{动|dòng}。', hu: 'A doboz túl nehéz, nem bírom megmozdítani.' },
        { zh: '{我|wǒ}{很|hěn}{喜欢|xǐ·huan}{这|zhè}{份|fèn}{工作|gōng·zuò}。', hu: 'Nagyon szeretem ezt a munkát.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{把|bǎ}{这|zhè}{份|fèn}{工作|gōng·zuò}{很|hěn}{喜欢|xǐ·huan}。', good: '{我|wǒ}{很|hěn}{喜欢|xǐ·huan}{这|zhè}{份|fèn}{工作|gōng·zuò}。', why: 'Érzelmi igével nem használható a {把|bǎ}.' },
        { bad: '{我|wǒ}{把|bǎ}{箱子|xiāng·zi}{搬|bān}{不|bu}{动|dòng}。', good: '{箱子|xiāng·zi}{我|wǒ}{搬|bān}{不|bu}{动|dòng}。', why: 'Lehetőséget kifejező kiegészítővel nem áll {把|bǎ}.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{能|néng}{帮|bāng}{我|wǒ}……{吗|ma}？', hu: 'Segítenél …?' },
    { zh: '{别|bié}{忘|wàng}{了|le}{把|bǎ}{护照|hù·zhào}{带|dài}{上|shang}。', hu: 'Ne felejtsd el magaddal vinni az útleveled.' },
    { zh: '{我|wǒ}{把|bǎ}{它|tā}{打|dǎ}{印|yìn}{出|chu}{来|lai}。', hu: 'Kinyomtatom.' },
    { zh: '{我|wǒ}{把|bǎ}{你|nǐ}{看|kàn}{成|chéng}{别|bié}{人|rén}{了|le}。', hu: 'Összetévesztettelek valakivel.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{会议室|huì·yì·shì}', pinyin: 'huìyìshì', hu: 'tárgyaló' },
        { zh: '{材料|cái·liào}', pinyin: 'cáiliào', hu: 'anyag (írásos)' },
        { zh: '{份|fèn}', pinyin: 'fèn', hu: 'példány (mérőszó)' },
        { zh: '{翻译|fān·yì}', pinyin: 'fānyì', hu: 'fordít; fordító' },
        { zh: '{成|chéng}', pinyin: 'chéng', hu: '-vá / -vé válik' },
        { zh: '{打印|dǎ·yìn}', pinyin: 'dǎyìn', hu: 'kinyomtat' },
        { zh: '{换|huàn}', pinyin: 'huàn', hu: 'cserél, vált' },
        { zh: '{欧元|Ōu·yuán}', pinyin: 'Ōuyuán', hu: 'euró' },
        { zh: '{人民币|rén·mín·bì}', pinyin: 'rénmínbì', hu: 'jüan (renminbi)' },
        { zh: '{护照|hù·zhào}', pinyin: 'hùzhào', hu: 'útlevél' },
        { zh: '{银行|yín·háng}', pinyin: 'yínháng', hu: 'bank' },
        { zh: '{发|fā}', pinyin: 'fā', hu: 'küld' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{抬|tái}', pinyin: 'tái', hu: '(ketten) emel, cipel' },
        { zh: '{带上|dài·shang}', pinyin: 'dàishang', hu: 'magával visz' },
        { zh: '{门口|mén·kǒu}', pinyin: 'ménkǒu', hu: 'bejárat' },
        { zh: '{开车|kāi chē}', pinyin: 'kāi chē', hu: 'autót vezet' }
      ] }
  ],
  culture: [
    { title: 'Pénz Kínában', text: 'A kínai pénz hivatalos neve {人民币|rénmínbì} „népi pénz", egysége a {元|yuán} — beszédben {块|kuài} (HSK 1). Pénzt bankban vagy a reptéren lehet váltani, útlevéllel. A mindennapokban azonban szinte csak telefonnal fizetnek, ezért sok külföldi először egy kínai bankszámlát és egy fizetős alkalmazást intéz el.' },
    { title: 'Egy írásjegy, sok jelentés', text: 'A {成|chéng} „válik valamivé" sok szóban visszaköszön: {成功|chénggōng} „siker" („a munka elkészül"), {成为|chéngwéi} „válik valamivé", {完成|wánchéng} „befejez". A kínai szókincs nagy része ilyen „építőkockákból" áll — aki egy írásjegy jelentését megérti, sok új szót könnyebben megtanul.' }
  ],
  reading: {
    title: '{忙|máng}{碌|lù}{的|de}{一|yì}{天|tiān}', titleHu: 'Egy mozgalmas nap',
    text: [
      { zh: '{今天|jīn·tiān}{我|wǒ}{先|xiān}{把|bǎ}{一|yí}{份|fèn}{材料|cái·liào}{翻译|fān·yì}{成|chéng}{了|le}{英语|Yīng·yǔ}。', hu: 'Ma először lefordítottam egy anyagot angolra.' },
      { zh: '{然后|rán·hòu}{我|wǒ}{和|hé}{小王|Xiǎo Wáng}{把|bǎ}{三|sān}{个|ge}{大|dà}{箱子|xiāng·zi}{搬|bān}{到|dào}{了|le}{会议室|huì·yì·shì}。', hu: 'Aztán Xiao Wanggal bevittünk három nagy dobozt a tárgyalóba.' },
      { zh: '{中午|zhōng·wǔ}{我|wǒ}{想|xiǎng}{把|bǎ}{欧元|Ōu·yuán}{换|huàn}{成|chéng}{人民币|rén·mín·bì}，{但是|dàn·shì}{我|wǒ}{把|bǎ}{护照|hù·zhào}{忘|wàng}{在|zài}{宿舍|sù·shè}{了|le}。', hu: 'Délben eurót akartam jüanra váltani, de az útlevelemet a kollégiumban felejtettem.', par: true },
      { zh: '{小王|Xiǎo Wáng}{说|shuō}：“{没|méi}{关系|guān·xi}，{明天|míng·tiān}{你|nǐ}{把|bǎ}{它|tā}{带|dài}{过|guo}{来|lai}{就|jiù}{行|xíng}。”', hu: 'Xiao Wang azt mondta: „Semmi baj, elég, ha holnap elhozod."' },
      { zh: '{下|xià}{班|bān}{以前|yǐ·qián}，{我|wǒ}{把|bǎ}{所有|suǒ·yǒu}{的|de}{文件|wén·jiàn}{都|dōu}{放|fàng}{回|hui}{了|le}{柜子|guì·zi}{里|li}。', hu: 'Munka vége előtt minden iratot visszatettem a szekrénybe.', par: true }
    ],
    words: [ { zh: '{忙碌|máng·lù}', hu: 'mozgalmas, sürgős' }, { zh: '{所有|suǒ·yǒu}', hu: 'összes, minden' } ],
    questions: [
      { q: 'Mit fordított le Anna?', a: 'egy anyagot angolra', wrong: ['egy levelet kínaira', 'egy könyvet magyarra', 'egy szerződést angolról kínaira'], why: '{把一份材料翻译成了英语|bǎ yí fèn cáiliào fānyì chéngle Yīngyǔ}.' },
      { q: 'Hány dobozt vittek a tárgyalóba?', a: 'hármat', wrong: ['egyet', 'kettőt', 'ötöt'], why: '{把三个大箱子搬到了会议室|bǎ sān ge dà xiāngzi bān dàole huìyìshì}.' },
      { q: 'Miért nem tudott pénzt váltani?', a: 'a kollégiumban felejtette az útlevelét', wrong: ['zárva volt a bank', 'nem volt nála euró', 'nem volt ideje délben'], why: '{我把护照忘在宿舍了|wǒ bǎ hùzhào wàng zài sùshè le}.' },
      { q: 'Mit csinált munka vége előtt?', a: 'visszatette az iratokat a szekrénybe', wrong: ['kinyomtatta az iratokat', 'átadta az iratokat Chen úrnak', 'hazavitte az iratokat'], why: '{把所有的文件都放回了柜子里|bǎ suǒyǒu de wénjiàn dōu fàng huile guìzi li}.' }
    ]
  },
  quiz: [
    { q: '„Vidd be a dobozt a tárgyalóba!"', a: '{把|bǎ}{箱子|xiāng·zi}{搬|bān}{到|dào}{会议室|huì·yì·shì}{去|qù}。', wrong: ['{搬|bān}{箱子|xiāng·zi}{到|dào}{会议室|huì·yì·shì}{去|qù}{把|bǎ}。', '{把|bǎ}{会议室|huì·yì·shì}{搬|bān}{到|dào}{箱子|xiāng·zi}{去|qù}。', '{把|bǎ}{箱子|xiāng·zi}{到|dào}{会议室|huì·yì·shì}{搬|bān}{去|qù}{了|le}{吗|ma}。'], why: '{把|bǎ} + tárgy + ige + {到|dào} + hely.', point: 1 },
    { q: 'Mit jelent: {请把车开到门口|qǐng bǎ chē kāi dào ménkǒu}。', a: 'Kérem, álljon a kocsival a bejárathoz.', wrong: ['Kérem, nyissa ki az autó ajtaját.', 'Kérem, a bejáratnál szálljon be.', 'Kérem, ne parkoljon a bejáratnál.'], why: '{开到|kāi dào} + hely „odahajt".', point: 1 },
    { q: '„Kinyomtatom."', a: '{我|wǒ}{把|bǎ}{它|tā}{打|dǎ}{印|yìn}{出|chu}{来|lai}。', wrong: ['{我|wǒ}{打|dǎ}{印|yìn}{把|bǎ}{它|tā}{出|chu}{来|lai}。', '{我|wǒ}{把|bǎ}{打|dǎ}{印|yìn}{它|tā}{出|chu}{来|lai}。', '{我|wǒ}{把|bǎ}{它|tā}{出|chu}{来|lai}{打|dǎ}{印|yìn}。'], why: '{把|bǎ} + tárgy + ige + irányjelölő.', point: 2 },
    { q: '„Holnap elhozom az útlevelem."', a: '{明天|míng·tiān}{我|wǒ}{把|bǎ}{护照|hù·zhào}{带|dài}{过|guo}{来|lai}。', wrong: ['{明天|míng·tiān}{我|wǒ}{带|dài}{过|guo}{来|lai}{把|bǎ}{护照|hù·zhào}。', '{明天|míng·tiān}{我|wǒ}{把|bǎ}{带|dài}{护照|hù·zhào}{过|guo}{来|lai}。', '{我|wǒ}{把|bǎ}{明天|míng·tiān}{护照|hù·zhào}{带|dài}{来|lai}{过|guo}。'], why: 'Idő + A + {把|bǎ} + tárgy + {带过来|dài guolai}.', point: 2 },
    { q: 'Mit jelent: {请把书放回去|qǐng bǎ shū fàng huiqu}。', a: 'Kérem, tegye vissza a könyvet.', wrong: ['Kérem, hozza vissza holnap a könyvet.', 'Kérem, vegye ki a könyvet.', 'Kérem, adja oda a könyvet.'], why: '{放回去|fàng huiqu} „visszatesz".', point: 2 },
    { q: '„Eurót szeretnék jüanra váltani."', a: '{我|wǒ}{想|xiǎng}{把|bǎ}{欧元|Ōu·yuán}{换|huàn}{成|chéng}{人民币|rén·mín·bì}。', wrong: ['{我|wǒ}{想|xiǎng}{把|bǎ}{人民币|rén·mín·bì}{换|huàn}{成|chéng}{欧元|Ōu·yuán}。', '{我|wǒ}{想|xiǎng}{换|huàn}{欧元|Ōu·yuán}{成|chéng}{把|bǎ}{人民币|rén·mín·bì}。', '{我|wǒ}{把|bǎ}{想|xiǎng}{欧元|Ōu·yuán}{成|chéng}{换|huàn}{人民币|rén·mín·bì}。'], why: '{把|bǎ} + X + {换成|huànchéng} + Y.', point: 3 },
    { q: 'Mit jelent: {我把你看成你姐姐了|wǒ bǎ nǐ kànchéng nǐ jiějie le}。', a: 'Összetévesztettelek a nővéreddel.', wrong: ['Láttam a nővéredet.', 'Olyan vagy, mint a nővéred.', 'A nővéreddel együtt láttalak.'], why: '{看成|kànchéng} „összetéveszt".', point: 3 },
    { q: '„Fordítsd le ezt a mondatot kínaira!"', a: '{把|bǎ}{这|zhè}{句|jù}{话|huà}{翻译|fān·yì}{成|chéng}{汉语|Hàn·yǔ}。', wrong: ['{把|bǎ}{汉语|Hàn·yǔ}{翻译|fān·yì}{成|chéng}{这|zhè}{句|jù}{话|huà}。', '{翻译|fān·yì}{这|zhè}{句|jù}{话|huà}{把|bǎ}{成|chéng}{汉语|Hàn·yǔ}。', '{把|bǎ}{这|zhè}{句|jù}{话|huà}{成|chéng}{汉语|Hàn·yǔ}{翻译|fān·yì}。'], why: '{把|bǎ} + X + {翻译成|fānyì chéng} + Y.', point: 3 },
    { q: '„Segítenél bevinni a dobozt?"', a: '{你|nǐ}{能|néng}{帮|bāng}{我|wǒ}{把|bǎ}{箱子|xiāng·zi}{搬|bān}{进|jìn}{去|qu}{吗|ma}？', wrong: ['{你|nǐ}{能|néng}{把|bǎ}{箱子|xiāng·zi}{帮|bāng}{我|wǒ}{搬|bān}{进|jìn}{去|qu}{吗|ma}？', '{你|nǐ}{帮|bāng}{把|bǎ}{我|wǒ}{箱子|xiāng·zi}{搬|bān}{进|jìn}{去|qu}{吗|ma}？', '{你|nǐ}{能|néng}{帮|bāng}{我|wǒ}{搬|bān}{进|jìn}{去|qu}{把|bǎ}{箱子|xiāng·zi}{吗|ma}？'], why: '{帮|bāng} + személy + {把|bǎ} + tárgy + ige.', point: 4 },
    { q: 'Mit jelent: {请帮我把门打开|qǐng bāng wǒ bǎ mén dǎkāi}。', a: 'Kérlek, nyisd ki nekem az ajtót.', wrong: ['Kérlek, csukd be az ajtót.', 'Segíts nekem bemenni.', 'Kérlek, ne nyisd ki az ajtót.'], why: '{打开|dǎkāi} „kinyit".', point: 4 },
    { q: 'Melyik mondat hibás?', a: '{我|wǒ}{把|bǎ}{这|zhè}{份|fèn}{工作|gōng·zuò}{很|hěn}{喜欢|xǐ·huan}。', wrong: ['{我|wǒ}{把|bǎ}{文件|wén·jiàn}{交|jiāo}{给|gěi}{小王|Xiǎo Wáng}{了|le}。', '{我|wǒ}{把|bǎ}{箱子|xiāng·zi}{搬|bān}{到|dào}{会议室|huì·yì·shì}{了|le}。', '{我|wǒ}{把|bǎ}{欧元|Ōu·yuán}{换|huàn}{成|chéng}{了|le}{人民币|rén·mín·bì}。'], why: 'Érzelmi igével ({喜欢|xǐhuan}) nem áll {把|bǎ}.', point: 5 },
    { q: '„Nem bírom megmozdítani a dobozt." — melyik helyes?', a: '{箱子|xiāng·zi}{我|wǒ}{搬|bān}{不|bu}{动|dòng}。', wrong: ['{我|wǒ}{把|bǎ}{箱子|xiāng·zi}{搬|bān}{不|bu}{动|dòng}。', '{我|wǒ}{把|bǎ}{箱子|xiāng·zi}{不|bù}{搬|bān}{动|dòng}。', '{我|wǒ}{不|bù}{把|bǎ}{箱子|xiāng·zi}{搬|bān}{得|de}{动|dòng}。'], why: 'Lehetőséget kifejező kiegészítővel nem áll {把|bǎ}.', point: 5 },
    { q: 'Melyik igével NEM használható a {把|bǎ}?', a: '{认识|rèn·shi}', wrong: ['{放|fàng}', '{翻译|fān·yì}', '{交|jiāo}'], why: 'A {认识|rènshi} nem hat a tárgyra — ismeretet jelöl.', point: 5 },
    { q: 'Mit jelent a {护照|hùzhào}?', a: 'útlevél', wrong: ['személyi igazolvány', 'vízum', 'jogosítvány'], why: '{别忘了把护照带上|bié wàngle bǎ hùzhào dàishang}.' },
    { q: 'Mit jelent a {打印|dǎyìn}?', a: 'kinyomtat', wrong: ['beszkennel', 'lemásol', 'aláír'], why: '{把它打印出来|bǎ tā dǎyìn chulai} „nyomtasd ki".' },
    { q: 'Mit jelent: {别忘了把护照带上|bié wàngle bǎ hùzhào dàishang}。', a: 'Ne felejtsd el magaddal vinni az útleveled.', wrong: ['Ne felejtsd el leadni az útleveled.', 'Ne vidd magaddal az útleveled.', 'Ne felejtsd el, hol az útleveled.'], why: '{带上|dàishang} „magával visz".', point: 2 }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 10. LECKE — 除了…以外 (都 / 还), 其他 · 别的 · 另外, 不但…而且…, 还是…吧
   ════════════════════════════════════════════════════ */
{
  id: 'l40', no: 40, badge: '10', kicker: 'HSK 3 · 10. lecke', label: 'HSK 3 · 10. lecke',
  title: 'Ezen kívül minden jó — lakásbérlés',
  lead: 'Kivételt és kiegészítést fejezel ki (除了…以外), a többire utalsz (其他, 别的, 另外), halmozod az érveket (不但…而且…), és mérlegelés után javasolsz (还是…吧).',
  cando: [
    'Kivételt mondasz: 除了…以外，都… („kivéve").',
    'Kiegészítést mondasz: 除了…以外，还 / 也… („azon kívül még").',
    'Használod a 其他, 别的, 另外 szavakat.',
    'Érveket halmozol (不但…而且…), és inkább-javaslatot teszel (还是…吧).'
  ],
  intro: [
    'Anna a gyakornoki helyéhez közel szeretne lakni. Liu Fanggal megnéznek egy kis lakást: van, ami nem tökéletes, de összességében jó — és az is kiderül, hogy Annának macskája van.',
    'A {除了|chúle} … {以外|yǐwài} „… kívül" kétféle mondatot is bevezethet: ha utána {都|dōu} jön, azt jelenti „kivéve", ha {还|hái} vagy {也|yě}, azt, hogy „azon kívül még". Ez a lecke legfontosabb különbsége.'
  ],
  dialogue: {
    title: 'Lakásnézés',
    scene: 'Anna a gyakorlat helyéhez közeli lakást keres. Liu Fanggal megnéznek egyet.',
    lines: [
      { who: 'Liu Fang', zh: '{这|zhè}{个|ge}{房子|fáng·zi}{怎么样|zěn·me·yàng}？', hu: 'Milyen ez a lakás?' },
      { who: 'Anna', zh: '{除了|chú·le}{厨房|chú·fáng}{有点儿|yǒu·diǎnr}{小|xiǎo}{以外|yǐ·wài}，{其他|qí·tā}{都|dōu}{很|hěn}{好|hǎo}。', hu: 'A konyha kicsit kicsi, de ezen kívül minden nagyon jó.' },
      { who: 'Liu Fang', zh: '{我|wǒ}{也|yě}{觉得|jué·de}{不错|bú·cuò}。{这儿|zhèr}{不但|bú·dàn}{安静|ān·jìng}，{而且|ér·qiě}{离|lí}{你|nǐ}{的|de}{公司|gōng·sī}{很|hěn}{近|jìn}。', hu: 'Szerintem is jó. Itt nemcsak csend van, hanem a cégedhez is közel van.' },
      { who: 'Anna', zh: '{除了|chú·le}{这|zhè}{个|ge}，{我们|wǒ·men}{还|hái}{看|kàn}{了|le}{两|liǎng}{个|ge}，{但是|dàn·shì}{都|dōu}{太|tài}{贵|guì}{了|le}。', hu: 'Ezen kívül még kettőt megnéztünk, de mindkettő túl drága volt.' },
      { who: 'Liu Fang', zh: '{那|nà}{还是|hái·shi}{租|zū}{这|zhè}{个|ge}{吧|ba}。{另外|lìng·wài}，{你|nǐ}{问|wèn}{问|wen}{房东|fáng·dōng}{能|néng}{不|bu}{能|néng}{养|yǎng}{猫|māo}。', hu: 'Akkor inkább ezt béreld ki. Ezenkívül kérdezd meg a főbérlőt, szabad-e macskát tartani.' },
      { who: 'Anna', zh: '{对|duì}！{除了|chú·le}{我|wǒ}{以外|yǐ·wài}，{我|wǒ}{的|de}{猫|māo}{也|yě}{要|yào}{住|zhù}{这儿|zhèr}{呢|ne}。', hu: 'Igaz! Rajtam kívül a macskám is itt fog lakni.' },
      { who: 'Liu Fang', zh: '{哈哈|hā·hā}，{别|bié}{的|de}{事|shì}{我|wǒ}{帮|bāng}{你|nǐ}{问|wèn}。', hu: 'Haha, a többit majd én megkérdezem helyetted.' }
    ],
    notes: [
      'A {厨房|chúfáng} „konyha", a {不错|búcuò} „nem rossz, elég jó", az {安静|ānjìng} „csendes".',
      'A {租|zū} „bérel", a {房东|fángdōng} „főbérlő, a lakás tulajdonosa".',
      'Az {养|yǎng} „tart (állatot), nevel"; a {猫|māo} „macska".'
    ]
  },
  points: [
    {
      title: '{除了|chúle} … {以外|yǐwài}，… {都|dōu}', sub: 'kivéve …',
      pattern: '{除了|chú·le} + X + ({以外|yǐ·wài})，(a többi) + {都|dōu} + …',
      body: 'Ha a mondat második részében {都|dōu} áll, a {除了|chúle} … {以外|yǐwài} <b>kivételt</b> jelent: X kivételével mindenre / mindenkire igaz az állítás. {除了厨房小以外，其他都很好|chúle chúfáng xiǎo yǐwài, qítā dōu hěn hǎo} „a konyha kicsi, de ezen kívül minden jó", {除了他以外，大家都来了|chúle tā yǐwài, dàjiā dōu lái le} „rajta kívül mindenki eljött".',
      more: [
        'Az {以外|yǐwài} el is maradhat: {除了他，大家都来了|chúle tā, dàjiā dōu lái le}.'
      ],
      examples: [
        { zh: '{除了|chú·le}{厨房|chú·fáng}{有点儿|yǒu·diǎnr}{小|xiǎo}{以外|yǐ·wài}，{其他|qí·tā}{都|dōu}{很|hěn}{好|hǎo}。', hu: 'A konyha kicsit kicsi, de ezen kívül minden jó.' },
        { zh: '{除了|chú·le}{大卫|Dà·wèi}{以外|yǐ·wài}，{大家|dà·jiā}{都|dōu}{来|lái}{了|le}。', hu: 'Davidet kivéve mindenki eljött.' }
      ]
    },
    {
      title: '{除了|chúle} … {以外|yǐwài}，… {还|hái} / {也|yě}', sub: 'azon kívül még …',
      pattern: '{除了|chú·le} + X + ({以外|yǐ·wài})，(A) + {还|hái} / {也|yě} + …',
      body: 'Ha a második részben {还|hái} vagy {也|yě} áll, a {除了|chúle} <b>kiegészítést</b> jelent: X-en kívül még más is. {除了这个，我们还看了两个|chúle zhège, wǒmen hái kànle liǎng ge} „ezen kívül még kettőt megnéztünk", {除了我以外，我的猫也要住这儿|chúle wǒ yǐwài, wǒ de māo yě yào zhù zhèr} „rajtam kívül a macskám is itt lakik majd".',
      tables: [
        { caption: '{都|dōu} vagy {还|hái} / {也|yě}?',
          head: ['Kínaiul', 'Magyarul'],
          rows: [
            ['{除了|chú·le}{他|tā}，{大家|dà·jiā}{都|dōu}{来|lái}{了|le}。', 'Rajta kívül (= őt kivéve) mindenki eljött.'],
            ['{除了|chú·le}{他|tā}，{我|wǒ}{也|yě}{来|lái}{了|le}。', 'Rajta kívül én is eljöttem.'],
            ['{除了|chú·le}{汉语|Hàn·yǔ}，{我|wǒ}{还|hái}{学|xué}{英语|Yīng·yǔ}。', 'A kínain kívül angolt is tanulok.']
          ] }
      ],
      examples: [
        { zh: '{除了|chú·le}{这|zhè}{个|ge}，{我们|wǒ·men}{还|hái}{看|kàn}{了|le}{两|liǎng}{个|ge}。', hu: 'Ezen kívül még kettőt megnéztünk.' },
        { zh: '{除了|chú·le}{汉语|Hàn·yǔ}{以外|yǐ·wài}，{她|tā}{还|hái}{会|huì}{说|shuō}{英语|Yīng·yǔ}{和|hé}{德语|Dé·yǔ}。', hu: 'A kínain kívül angolul és németül is beszél.' }
      ],
      mistakes: [
        { bad: '{除了|chú·le}{我|wǒ}{以外|yǐ·wài}，{我|wǒ}{的|de}{猫|māo}{都|dōu}{住|zhù}{这儿|zhèr}。（= a macskám is)', good: '{除了|chú·le}{我|wǒ}{以外|yǐ·wài}，{我|wǒ}{的|de}{猫|māo}{也|yě}{住|zhù}{这儿|zhèr}。', why: 'Kiegészítésnél {也|yě} / {还|hái} kell; a {都|dōu} kivételt jelentene.' }
      ]
    },
    {
      title: '{其他|qítā} · {别的|biéde} · {另外|lìngwài}', sub: 'a többi, más, ezenkívül',
      pattern: '{其他|qí·tā}(+ főnév) · {别的|bié·de}(+ főnév) · {另外|lìng·wài}，…',
      body: 'A {其他|qítā} „a többi, egyéb": {其他人|qítā rén} „a többiek", {其他的事|qítā de shì} „a többi dolog". A {别的|biéde} „más, egyéb" — beszédben nagyon gyakori: {别的东西|biéde dōngxi}, {你还要别的吗|nǐ hái yào biéde ma}？ Az {另外|lìngwài} mondat elején „<b>ezenkívül</b>, továbbá": {另外，你问问房东|lìngwài, nǐ wènwen fángdōng}; főnév előtt „egy másik": {另外一个房子|lìngwài yí ge fángzi}.',
      examples: [
        { zh: '{其他|qí·tā}{人|rén}{都|dōu}{走|zǒu}{了|le}。', hu: 'A többiek mind elmentek.' },
        { zh: '{另外|lìng·wài}，{你|nǐ}{问|wèn}{问|wen}{房东|fáng·dōng}{能|néng}{不|bu}{能|néng}{养|yǎng}{猫|māo}。', hu: 'Ezenkívül kérdezd meg a főbérlőt, szabad-e macskát tartani.' },
        { zh: '{这|zhè}{个|ge}{太|tài}{贵|guì}，{有|yǒu}{别|bié}{的|de}{吗|ma}？', hu: 'Ez túl drága, van más?' }
      ]
    },
    {
      title: '{不但|búdàn} … {而且|érqiě} …', sub: 'nemcsak …, hanem … is',
      pattern: 'A + {不但|bú·dàn} + X，{而且|ér·qiě} + (A) + ({也|yě} / {还|hái}) + Y',
      body: 'Két érv vagy tulajdonság halmozása, ahol a második még nyomatékosabb: {这儿不但安静，而且离公司很近|zhèr búdàn ānjìng, érqiě lí gōngsī hěn jìn} „itt nemcsak csend van, hanem közel is van a céghez", {他不但会说汉语，而且会写汉字|tā búdàn huì shuō Hànyǔ, érqiě huì xiě Hànzì} „nemcsak beszél kínaiul, hanem írni is tud". A második részben gyakran {也|yě} vagy {还|hái} is áll.',
      more: [
        'Ha a két rész alanya ugyanaz, az alany a {不但|búdàn} <b>elé</b> kerül. Ha különböző, a {不但|búdàn} az első alany elé: {不但他会，而且我也会|búdàn tā huì, érqiě wǒ yě huì} „nemcsak ő tudja, én is".'
      ],
      examples: [
        { zh: '{这儿|zhèr}{不但|bú·dàn}{安静|ān·jìng}，{而且|ér·qiě}{离|lí}{公司|gōng·sī}{很|hěn}{近|jìn}。', hu: 'Itt nemcsak csend van, hanem a céghez is közel van.' },
        { zh: '{这|zhè}{家|jiā}{店|diàn}{的|de}{面包|miàn·bāo}{不但|bú·dàn}{好吃|hǎo·chī}，{而且|ér·qiě}{很|hěn}{便宜|pián·yi}。', hu: 'Ennek a boltnak a kenyere nemcsak finom, hanem olcsó is.' }
      ],
      mistakes: [
        { bad: '{不但|bú·dàn}{安静|ān·jìng}，{所以|suǒ·yǐ}{很|hěn}{近|jìn}。', good: '{不但|bú·dàn}{安静|ān·jìng}，{而且|ér·qiě}{很|hěn}{近|jìn}。', why: 'A {不但|búdàn} párja az {而且|érqiě}.' }
      ]
    },
    {
      title: '{还是|háishi} … {吧|ba}', sub: 'inkább — mérlegelés után',
      pattern: '(A) + {还是|hái·shi} + ige … + {吧|ba}',
      body: 'A {还是|háishi} (HSK 3 1. lecke: „vagy" kérdésben) állításban, {吧|ba}-val azt jelenti: „<b>inkább</b>" — több lehetőség mérlegelése után: {那还是租这个吧|nà háishi zū zhège ba} „akkor inkább ezt béreld ki", {我们还是坐地铁吧|wǒmen háishi zuò dìtiě ba} „inkább menjünk metróval", {你还是早点儿休息吧|nǐ háishi zǎo diǎnr xiūxi ba} „inkább pihenj le korábban".',
      examples: [
        { zh: '{那|nà}{还是|hái·shi}{租|zū}{这|zhè}{个|ge}{吧|ba}。', hu: 'Akkor inkább ezt béreld ki.' },
        { zh: '{外边|wài·bian}{下|xià}{雨|yǔ}，{我们|wǒ·men}{还是|hái·shi}{坐|zuò}{地铁|dì·tiě}{吧|ba}。', hu: 'Kint esik, menjünk inkább metróval.' }
      ]
    }
  ],
  phrases: [
    { zh: '{不错|bú·cuò}！', hu: 'Nem rossz! Elég jó!' },
    { zh: '{还是|hái·shi}……{吧|ba}。', hu: 'Inkább …' },
    { zh: '{有|yǒu}{别|bié}{的|de}{吗|ma}？', hu: 'Van más?' },
    { zh: '{另外|lìng·wài}……', hu: 'Ezenkívül …' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{除了|chú·le}', pinyin: 'chúle', hu: '… kívül, kivéve' },
        { zh: '{以外|yǐ·wài}', pinyin: 'yǐwài', hu: '… kívül' },
        { zh: '{其他|qí·tā}', pinyin: 'qítā', hu: 'a többi, egyéb' },
        { zh: '{另外|lìng·wài}', pinyin: 'lìngwài', hu: 'ezenkívül; egy másik' },
        { zh: '{不但|bú·dàn}', pinyin: 'búdàn', hu: 'nemcsak' },
        { zh: '{而且|ér·qiě}', pinyin: 'érqiě', hu: 'hanem … is, ráadásul' },
        { zh: '{厨房|chú·fáng}', pinyin: 'chúfáng', hu: 'konyha' },
        { zh: '{安静|ān·jìng}', pinyin: 'ānjìng', hu: 'csendes' },
        { zh: '{租|zū}', pinyin: 'zū', hu: 'bérel' },
        { zh: '{房东|fáng·dōng}', pinyin: 'fángdōng', hu: 'főbérlő' },
        { zh: '{养|yǎng}', pinyin: 'yǎng', hu: 'tart (állatot), nevel' },
        { zh: '{猫|māo}', pinyin: 'māo', hu: 'macska' },
        { zh: '{不错|bú·cuò}', pinyin: 'búcuò', hu: 'nem rossz, elég jó' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{房租|fáng·zū}', pinyin: 'fángzū', hu: 'lakbér' },
        { zh: '{面包|miàn·bāo}', pinyin: 'miànbāo', hu: 'kenyér' },
        { zh: '{德语|Dé·yǔ}', pinyin: 'Déyǔ', hu: 'német nyelv' },
        { zh: '{狗|gǒu}', pinyin: 'gǒu', hu: 'kutya' }
      ] }
  ],
  culture: [
    { title: 'Lakásbérlés Kínában', text: 'A nagyvárosokban a fiatalok többsége bérel, gyakran közvetítőn ({中介|zhōngjiè}) keresztül. Elterjedt fizetési mód a „{押一付三|yā yī fù sān}": egyhavi kaució, és egyszerre háromhavi lakbér előre. Sokan közös lakásban élnek ({合租|hézū}): mindenkinek saját szobája van, a konyha és a fürdő közös.' },
    { title: 'Háziállatok a városban', text: 'Kínában egyre népszerűbbek a háziállatok, főleg a macskák és a kis testű kutyák. A fiatal gazdik tréfásan „almozó hivatalnoknak" ({铲屎官|chǎnshǐguān}) nevezik magukat. Bérleménynél érdemes előre megkérdezni a főbérlőt, mert nem mindenhol szabad állatot tartani.' }
  ],
  reading: {
    title: '{我|wǒ}{的|de}{新|xīn}{家|jiā}', titleHu: 'Az új otthonom',
    text: [
      { zh: '{上|shàng}{个|ge}{星期|xīng·qī}{我|wǒ}{租|zū}{了|le}{一|yí}{个|ge}{小|xiǎo}{房子|fáng·zi}。', hu: 'Múlt héten kibéreltem egy kis lakást.' },
      { zh: '{房子|fáng·zi}{不但|bú·dàn}{离|lí}{公司|gōng·sī}{近|jìn}，{而且|ér·qiě}{房租|fáng·zū}{也|yě}{不|bú}{贵|guì}。', hu: 'A lakás nemcsak közel van a céghez, hanem a lakbér sem drága.' },
      { zh: '{除了|chú·le}{厨房|chú·fáng}{小|xiǎo}{一点儿|yì·diǎnr}{以外|yǐ·wài}，{其他|qí·tā}{都|dōu}{很|hěn}{好|hǎo}。', hu: 'Azon kívül, hogy a konyha egy kicsit kicsi, minden nagyon jó.', par: true },
      { zh: '{房东|fáng·dōng}{说|shuō}{可以|kě·yǐ}{养|yǎng}{猫|māo}，{所以|suǒ·yǐ}{除了|chú·le}{我|wǒ}，{我|wǒ}{的|de}{猫|māo}{也|yě}{有|yǒu}{了|le}{新|xīn}{家|jiā}。', hu: 'A főbérlő azt mondta, lehet macskát tartani, így rajtam kívül a macskámnak is új otthona lett.' },
      { zh: '{另外|lìng·wài}，{楼|lóu}{下|xià}{还|hái}{有|yǒu}{一|yì}{家|jiā}{很|hěn}{好|hǎo}{的|de}{面包店|miàn·bāo·diàn}！', hu: 'Ráadásul a ház alatt egy nagyon jó pékség is van!', par: true }
    ],
    words: [ { zh: '{面包店|miàn·bāo·diàn}', hu: 'pékség' } ],
    questions: [
      { q: 'Mit bérelt ki Anna?', a: 'egy kis lakást', wrong: ['egy kollégiumi szobát', 'egy nagy házat', 'egy irodát'], why: '{我租了一个小房子|wǒ zūle yí ge xiǎo fángzi}.' },
      { q: 'Mik a lakás előnyei?', a: 'közel van a céghez, és nem drága', wrong: ['nagy a konyhája és csendes', 'a belvárosban van, és van lift', 'nagy, és nagyon olcsó'], why: '{不但离公司近，而且房租也不贵|búdàn lí gōngsī jìn, érqiě fángzū yě bú guì}.' },
      { q: 'Mi a hátránya?', a: 'kicsi a konyha', wrong: ['drága a lakbér', 'messze van a cégtől', 'zajos a környék'], why: '{除了厨房小一点儿以外|chúle chúfáng xiǎo yìdiǎnr yǐwài}.' },
      { q: 'Mi van még a ház alatt?', a: 'egy jó pékség', wrong: ['egy kávézó', 'egy bank', 'egy metróállomás'], why: '{楼下还有一家很好的面包店|lóuxià hái yǒu yì jiā hěn hǎo de miànbāodiàn}.' }
    ]
  },
  quiz: [
    { q: '„Rajta kívül mindenki eljött."', a: '{除了|chú·le}{他|tā}{以外|yǐ·wài}，{大家|dà·jiā}{都|dōu}{来|lái}{了|le}。', wrong: ['{除了|chú·le}{他|tā}{以外|yǐ·wài}，{大家|dà·jiā}{还|hái}{来|lái}{了|le}。', '{以外|yǐ·wài}{他|tā}{除了|chú·le}，{大家|dà·jiā}{都|dōu}{来|lái}{了|le}。', '{他|tā}{除了|chú·le}{大家|dà·jiā}{以外|yǐ·wài}{都|dōu}{来|lái}。'], why: 'Kivétel: {除了|chúle} … {都|dōu}.', point: 1 },
    { q: 'Mit jelent?', zh: '{除了|chú·le}{厨房|chú·fáng}{小|xiǎo}{以外|yǐ·wài}，{其他|qí·tā}{都|dōu}{很|hěn}{好|hǎo}。', a: 'A konyha kicsi, de ezen kívül minden jó.', wrong: ['A konyhán kívül minden kicsi.', 'Csak a konyha jó, a többi nem.', 'A konyha és minden más is kicsi.'], why: '{除了|chúle} … {都|dōu}: kivétel.', point: 1 },
    { q: '„Ezen kívül még kettőt megnéztünk."', a: '{除了|chú·le}{这|zhè}{个|ge}，{我们|wǒ·men}{还|hái}{看|kàn}{了|le}{两|liǎng}{个|ge}。', wrong: ['{除了|chú·le}{这|zhè}{个|ge}，{我们|wǒ·men}{都|dōu}{看|kàn}{了|le}{两|liǎng}{个|ge}。', '{这|zhè}{个|ge}{除了|chú·le}，{还|hái}{我们|wǒ·men}{看|kàn}{了|le}{两|liǎng}{个|ge}。', '{除了|chú·le}{我们|wǒ·men}{还|hái}{这|zhè}{个|ge}{看|kàn}{了|le}{两|liǎng}{个|ge}。'], why: 'Kiegészítés: {除了|chúle} … {还|hái}.', point: 2 },
    { q: 'Mit jelent a {除了|chúle} … {都|dōu} és a {除了|chúle} … {还|hái}?', a: '{都|dōu}: „kivéve" · {还|hái}: „azon kívül még"', wrong: ['{都|dōu}: „azon kívül még" · {还|hái}: „kivéve"', 'mindkettő „kivéve" jelentésű', 'mindkettő „azon kívül még"'], why: 'A második rész szava dönti el a jelentést.', point: 2 },
    { q: '„Rajtam kívül a macskám is itt fog lakni."', a: '{除了|chú·le}{我|wǒ}{以外|yǐ·wài}，{我|wǒ}{的|de}{猫|māo}{也|yě}{要|yào}{住|zhù}{这儿|zhèr}。', wrong: ['{除了|chú·le}{我|wǒ}{以外|yǐ·wài}，{我|wǒ}{的|de}{猫|māo}{都|dōu}{不|bú}{住|zhù}{这儿|zhèr}。', '{我|wǒ}{的|de}{猫|māo}{除了|chú·le}{也|yě}{我|wǒ}{住|zhù}{这儿|zhèr}{以外|yǐ·wài}。', '{除了|chú·le}{我|wǒ}{的|de}{猫|māo}{以外|yǐ·wài}{我|wǒ}{也|yě}{要|yào}{住|zhù}。'], why: '{除了|chúle} … {也|yě}: kiegészítés.', point: 2 },
    { q: 'Mit jelent: {其他人都走了|qítā rén dōu zǒu le}。', a: 'A többiek mind elmentek.', wrong: ['Más emberek jöttek.', 'Senki sem ment el.', 'Csak ő ment el.'], why: '{其他|qítā} „a többi".', point: 3 },
    { q: 'Melyik szó illik? „…, kérdezd meg a főbérlőt." (Ezenkívül)', a: '{另外|lìng·wài}', wrong: ['{其他|qí·tā}', '{别的|bié·de}', '{以外|yǐ·wài}'], why: 'Mondat elején „ezenkívül": {另外|lìngwài}.', point: 3 },
    { q: '„Kérsz még mást?"', a: '{你|nǐ}{还|hái}{要|yào}{别|bié}{的|de}{吗|ma}？', wrong: ['{你|nǐ}{还|hái}{要|yào}{另外|lìng·wài}{吗|ma}？', '{你|nǐ}{还|hái}{要|yào}{以外|yǐ·wài}{吗|ma}？', '{你|nǐ}{要|yào}{除了|chú·le}{吗|ma}？'], why: '{别的|biéde} „más, egyéb".', point: 3 },
    { q: '„Nemcsak csendes, hanem közel is van."', a: '{这儿|zhèr}{不但|bú·dàn}{安静|ān·jìng}，{而且|ér·qiě}{很|hěn}{近|jìn}。', wrong: ['{这儿|zhèr}{不但|bú·dàn}{安静|ān·jìng}，{所以|suǒ·yǐ}{很|hěn}{近|jìn}。', '{这儿|zhèr}{而且|ér·qiě}{安静|ān·jìng}，{不但|bú·dàn}{很|hěn}{近|jìn}。', '{不但|bú·dàn}{这儿|zhèr}{安静|ān·jìng}{而且|ér·qiě}，{很|hěn}{近|jìn}。'], why: '{不但|búdàn} … {而且|érqiě} ….', point: 4 },
    { q: 'Mi a {不但|búdàn} párja?', a: '{而且|ér·qiě}', wrong: ['{但是|dàn·shì}', '{所以|suǒ·yǐ}', '{或者|huò·zhě}'], why: '„nemcsak …, hanem … is".', point: 4 },
    { q: 'Mit jelent?', zh: '{他|tā}{不但|bú·dàn}{会|huì}{说|shuō}{汉语|Hàn·yǔ}，{而且|ér·qiě}{会|huì}{写|xiě}{汉字|Hàn·zì}。', a: 'Nemcsak beszél kínaiul, hanem írni is tud.', wrong: ['Beszél kínaiul, de írni nem tud.', 'Se beszélni, se írni nem tud kínaiul.', 'Inkább ír, mint beszél kínaiul.'], why: '{不但|búdàn} … {而且|érqiě} ….', point: 4 },
    { q: '„Akkor inkább ezt béreld ki."', a: '{那|nà}{还是|hái·shi}{租|zū}{这|zhè}{个|ge}{吧|ba}。', wrong: ['{那|nà}{或者|huò·zhě}{租|zū}{这|zhè}{个|ge}{吧|ba}。', '{那|nà}{租|zū}{这|zhè}{个|ge}{还是|hái·shi}{吗|ma}？', '{那|nà}{还是|hái·shi}{这|zhè}{个|ge}{租|zū}{了|le}{吗|ma}。'], why: '{还是|háishi} … {吧|ba} „inkább".', point: 5 },
    { q: 'Mit jelent a {还是|háishi} itt: {我们还是坐地铁吧|wǒmen háishi zuò dìtiě ba}?', a: 'inkább (mérlegelés után)', wrong: ['vagy (választó kérdésben)', 'még mindig (tartós állapot)', 'ráadásul (hozzáadás)'], why: 'Állításban, {吧|ba}-val: „inkább".', point: 5 },
    { q: 'Mit jelent a {租|zū}?', a: 'bérel', wrong: ['vásárol', 'elad', 'épít'], why: '{租房子|zū fángzi} „lakást bérel".' },
    { q: 'Mit jelent a {房东|fángdōng}?', a: 'főbérlő, a lakás tulajdonosa', wrong: ['szomszéd a lépcsőházban', 'ingatlanügynök, közvetítő', 'házmester, portás'], why: '{问问房东|wènwen fángdōng} „kérdezd meg a főbérlőt".' },
    { q: 'Mit jelent: {这个房子不错|zhège fángzi búcuò}。', a: 'Ez a lakás elég jó.', wrong: ['Ez a lakás hibás.', 'Ez a lakás nem az enyém.', 'Ez a lakás túl kicsi.'], why: '{不错|búcuò} „nem rossz, elég jó".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 11. LECKE — mn. + 得 + mondat, 死了 / 坏了, 一…就…, 刚…就…, ige + 了 + 就
   ════════════════════════════════════════════════════ */
{
  id: 'l41', no: 41, badge: '11', kicker: 'HSK 3 · 11. lecke', label: 'HSK 3 · 11. lecke',
  title: 'Olyan fáradt vagyok, hogy… — egy hosszú hét',
  lead: 'Elmondod, milyen mértékű valami — mondattal (累得不想说话) vagy erős fokozóval (忙死了, 饿坏了) —, és szoros egymásutánt fejezel ki: amint… (一到公司就…), alig… máris (刚…就…), miután… (下了班就…).',
  cando: [
    'Mértéket fejezel ki egész mondattal: mn. / ige + 得 + mondat.',
    'Erős, beszélt nyelvi fokozókat használsz: 死了, 坏了, 得不得了.',
    'Kifejezed, hogy valami azonnal követ mást: 一…就….',
    'Kifejezed: „alig …, máris" (刚…就…) és „miután …, (rögtön)" (ige + 了 … 就 …).'
  ],
  intro: [
    'Anna nehéz hetet zár: reggeltől estig fordít, alig végez egy anyaggal, máris kap egy másikat. Pénteken este Liu Fang hívja fel — Anna olyan fáradt, hogy beszélni is alig bír.',
    'A HSK 2 12. leckéjében az ige + {得|de} + melléknév azt mondta meg, <b>hogyan</b> csinál valaki valamit. Most a {得|de} után egész mondat is állhat, és azt fejezi ki, <b>milyen mértékű</b> egy állapot: „olyan fáradt vagyok, hogy egy szót sem akarok szólni".'
  ],
  dialogue: {
    title: 'Péntek este',
    scene: 'Péntek este. Anna fáradtan ér haza; Liu Fang felhívja telefonon.',
    lines: [
      { who: 'Liu Fang', zh: '{喂|wèi}，{安娜|Ān·nà}，{今天|jīn·tiān}{怎么样|zěn·me·yàng}？', hu: 'Halló, Anna, milyen volt a napod?' },
      { who: 'Anna', zh: '{别|bié}{提|tí}{了|le}，{我|wǒ}{今天|jīn·tiān}{忙|máng}{死|sǐ}{了|le}！{累|lèi}{得|de}{一|yí}{句|jù}{话|huà}{也|yě}{不|bù}{想|xiǎng}{说|shuō}。', hu: 'Ne is mondd, ma halálra dolgoztam magam! Olyan fáradt vagyok, hogy egy szót sem akarok szólni.' },
      { who: 'Liu Fang', zh: '{怎么|zěn·me}{了|le}？', hu: 'Mi történt?' },
      { who: 'Anna', zh: '{我|wǒ}{一|yí}{到|dào}{公司|gōng·sī}，{经理|jīng·lǐ}{就|jiù}{让|ràng}{我|wǒ}{翻译|fān·yì}{一|yí}{个|ge}{很|hěn}{长|cháng}{的|de}{合同|hé·tong}。{我|wǒ}{刚|gāng}{翻|fān}{完|wán}，{他|tā}{就|jiù}{又|yòu}{给|gěi}{了|le}{我|wǒ}{一|yí}{个|ge}。', hu: 'Amint beértem a céghez, a vezető máris egy hosszú szerződés fordítását bízta rám. Alig végeztem vele, máris adott egy másikat.' },
      { who: 'Liu Fang', zh: '{太|tài}{辛苦|xīn·kǔ}{了|le}！{你|nǐ}{吃|chī}{饭|fàn}{了|le}{吗|ma}？', hu: 'Nagyon kemény nap volt! Ettél már?' },
      { who: 'Anna', zh: '{还|hái}{没|méi}{呢|ne}。{我|wǒ}{饿|è}{得|de}{不|bù}{得|dé}{了|liǎo}，{但是|dàn·shì}{下|xià}{了|le}{班|bān}{就|jiù}{只|zhǐ}{想|xiǎng}{睡|shuì}{觉|jiào}。', hu: 'Még nem. Borzasztóan éhes vagyok, de munka után csak aludni akarok.' },
      { who: 'Liu Fang', zh: '{那|nà}{你|nǐ}{先|xiān}{吃|chī}{点儿|diǎnr}{东西|dōng·xi}，{吃|chī}{完|wán}{了|le}{就|jiù}{睡|shuì}{吧|ba}。{明天|míng·tiān}{终于|zhōng·yú}{是|shì}{周末|zhōu·mò}{了|le}！', hu: 'Akkor egyél valamit, és ha végeztél, feküdj le. Holnap végre hétvége!' }
    ],
    notes: [
      'A {别提了|bié tí le} „ne is mondd" (szó szerint „ne is említsd").',
      'A {合同|hétong} „szerződés"; a {辛苦|xīnkǔ} „fáradságos, kemény" — {辛苦了|xīnkǔ le} „fáradtál vele!"',
      'Az {终于|zhōngyú} „végre"; a {东西|dōngxi} „dolog, holmi" — {吃点儿东西|chī diǎnr dōngxi} „egyél valamit".'
    ]
  },
  points: [
    {
      title: 'mn. / ige + {得|de} + mondat', sub: 'olyan …, hogy …',
      pattern: 'A + melléknév / ige + {得|de} + (egész) mondat',
      body: 'A {得|de} után egy egész tagmondat is állhat, amely azt mondja meg, <b>milyen mértékű</b> az állapot — mi lett a következménye: {累得一句话也不想说|lèi de yí jù huà yě bù xiǎng shuō} „olyan fáradt, hogy egy szót sem akar szólni", {忙得没时间吃饭|máng de méi shíjiān chī fàn} „olyan elfoglalt, hogy enni sincs ideje", {他高兴得跳了起来|tā gāoxìng de tiàole qilai} „úgy örült, hogy felugrott".',
      more: [
        'A HSK 2-es ige + {得|de} + melléknév ({唱得很好|chàng de hěn hǎo}) a cselekvés módját minősíti; ez a szerkezet egy állapot következményét írja le.'
      ],
      examples: [
        { zh: '{我|wǒ}{累|lèi}{得|de}{一|yí}{句|jù}{话|huà}{也|yě}{不|bù}{想|xiǎng}{说|shuō}。', hu: 'Olyan fáradt vagyok, hogy egy szót sem akarok szólni.' },
        { zh: '{这|zhè}{个|ge}{星期|xīng·qī}{她|tā}{忙|máng}{得|de}{没|méi}{时间|shí·jiān}{吃|chī}{午饭|wǔ·fàn}。', hu: 'Ezen a héten olyan elfoglalt volt, hogy ebédelni sem volt ideje.' },
        { zh: '{听|tīng}{到|dào}{这|zhè}{个|ge}{消息|xiāo·xi}，{他|tā}{高兴|gāo·xìng}{得|de}{跳|tiào}{了|le}{起|qi}{来|lai}。', hu: 'Amikor meghallotta a hírt, örömében felugrott.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{很|hěn}{累|lèi}{得|de}{不|bù}{想|xiǎng}{说|shuō}{话|huà}。', good: '{我|wǒ}{累|lèi}{得|de}{不|bù}{想|xiǎng}{说|shuō}{话|huà}。', why: 'A {得|de} + mondat maga fejezi ki a mértéket, nem kell {很|hěn}.' }
      ]
    },
    {
      title: '{死了|sǐ le} · {坏了|huài le} · {得不得了|de bùdéliǎo}', sub: 'beszélt nyelvi fokozók',
      pattern: 'melléknév + {死了|sǐ le} / {坏了|huài le} / {得不得了|de bù·dé·liǎo}',
      body: 'Erős, bizalmas fokozók a melléknév <b>után</b>: {忙死了|máng sǐ le} „halálra dolgoztam magam", {饿死了|è sǐ le} „éhen halok", {累坏了|lèi huài le} „teljesen kimerültem", {饿得不得了|è de bùdéliǎo} „borzasztóan éhes". Szó szerint túloznak („meghalok"), de beszédben teljesen természetesek. Hivatalosabb helyzetben a {非常|fēicháng} vagy a {极了|jí le} (HSK 3 3. lecke) való.',
      tables: [
        { caption: 'Fokozók erősség szerint',
          head: ['Kínaiul', 'Hangulat'],
          rows: [
            ['{很|hěn}{累|lèi}', 'semleges'],
            ['{非常|fēi·cháng}{累|lèi}', 'erős, hivatalos is'],
            ['{累|lèi}{极|jí}{了|le}', 'nagyon erős'],
            ['{累|lèi}{死|sǐ}{了|le} · {累|lèi}{坏|huài}{了|le}', 'bizalmas, túlzó'],
            ['{累|lèi}{得|de}{不|bù}{得|dé}{了|liǎo}', 'bizalmas, nyomatékos']
          ] }
      ],
      examples: [
        { zh: '{我|wǒ}{今天|jīn·tiān}{忙|máng}{死|sǐ}{了|le}！', hu: 'Ma halálra dolgoztam magam!' },
        { zh: '{孩子们|hái·zi·men}{玩儿|wánr}{了|le}{一|yì}{天|tiān}，{都|dōu}{累|lèi}{坏|huài}{了|le}。', hu: 'A gyerekek egész nap játszottak, teljesen kifáradtak.' }
      ]
    },
    {
      title: '{一|yī} … {就|jiù} …', sub: 'amint …, máris … — valahányszor',
      pattern: 'A + {一|yī} + ige₁ (+ …)，(B) + {就|jiù} + ige₂',
      body: 'Két esemény <b>közvetlenül</b> követi egymást: {我一到公司，经理就让我翻译|wǒ yí dào gōngsī, jīnglǐ jiù ràng wǒ fānyì} „amint beértem a céghez, a vezető máris fordítást adott", {他一下课就去吃饭|tā yí xià kè jiù qù chī fàn} „óra után rögtön enni megy". Szokásra is: {他一喝酒就脸红|tā yì hē jiǔ jiù liǎn hóng} „valahányszor iszik, elvörösödik az arca".',
      more: [
        'Az {一|yī} hangja a következő szótagtól függ: {一到|yí dào}, {一喝|yì hē}.'
      ],
      examples: [
        { zh: '{我|wǒ}{一|yí}{到|dào}{公司|gōng·sī}，{经理|jīng·lǐ}{就|jiù}{让|ràng}{我|wǒ}{翻译|fān·yì}{合同|hé·tong}。', hu: 'Amint beértem a céghez, a vezető máris szerződést fordíttatott velem.' },
        { zh: '{他|tā}{一|yì}{喝|hē}{酒|jiǔ}{就|jiù}{脸|liǎn}{红|hóng}。', hu: 'Valahányszor iszik, elvörösödik az arca.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{就|jiù}{到|dào}{公司|gōng·sī}{一|yì}{开始|kāi·shǐ}{翻译|fān·yì}。', good: '{我|wǒ}{一|yí}{到|dào}{公司|gōng·sī}{就|jiù}{开始|kāi·shǐ}{翻译|fān·yì}。', why: 'Az {一|yī} az első, a {就|jiù} a második ige elé kerül.' }
      ]
    },
    {
      title: '{刚|gāng} … {就|jiù} …', sub: 'alig …, máris …',
      pattern: 'A + {刚|gāng} + ige₁，(B) + {就|jiù} + ige₂',
      body: 'A {刚|gāng} (HSK 3 2. lecke) „épp csak" és a {就|jiù} „máris" együtt: <b>alig</b> történt meg valami, máris jött a következő: {我刚翻完，他就又给了我一个|wǒ gāng fānwán, tā jiù yòu gěile wǒ yí ge} „alig végeztem a fordítással, máris adott egy másikat", {我刚到家就下雨了|wǒ gāng dào jiā jiù xià yǔ le} „alig értem haza, máris esni kezdett".',
      examples: [
        { zh: '{我|wǒ}{刚|gāng}{到|dào}{家|jiā}{就|jiù}{下|xià}{雨|yǔ}{了|le}。', hu: 'Alig értem haza, máris esni kezdett.' },
        { zh: '{他|tā}{刚|gāng}{毕|bì}{业|yè}{就|jiù}{找|zhǎo}{到|dào}{了|le}{工作|gōng·zuò}。', hu: 'Alig végzett, máris talált munkát.' }
      ]
    },
    {
      title: 'ige₁ + {了|le} + … {就|jiù} + ige₂', sub: 'miután …, (rögtön) …',
      pattern: 'A + ige₁ + {了|le} (+ tárgy) + {就|jiù} + ige₂',
      body: 'Ha az első cselekvés <b>befejeződése után</b> jön a második, az első ige után {了|le} áll — akár a jövőről beszélsz: {下了班就睡觉|xiàle bān jiù shuì jiào} „munka után rögtön lefekszem", {吃完了就睡吧|chīwán le jiù shuì ba} „ha megetted, feküdj le", {明天吃了早饭就走|míngtiān chīle zǎofàn jiù zǒu} „holnap reggeli után indulunk". A {了|le} itt nem múlt idő, hanem „miután megtörtént".',
      examples: [
        { zh: '{下|xià}{了|le}{班|bān}{我|wǒ}{就|jiù}{只|zhǐ}{想|xiǎng}{睡|shuì}{觉|jiào}。', hu: 'Munka után csak aludni akarok.' },
        { zh: '{明天|míng·tiān}{我们|wǒ·men}{吃|chī}{了|le}{早饭|zǎo·fàn}{就|jiù}{出|chū}{发|fā}。', hu: 'Holnap reggeli után indulunk.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{就|jiù}{下|xià}{了|le}{班|bān}{睡|shuì}{觉|jiào}。', good: '{我|wǒ}{下|xià}{了|le}{班|bān}{就|jiù}{睡|shuì}{觉|jiào}。', why: 'A {就|jiù} a második ige elé kerül.' }
      ]
    }
  ],
  phrases: [
    { zh: '{别|bié}{提|tí}{了|le}！', hu: 'Ne is mondd!' },
    { zh: '{辛苦|xīn·kǔ}{了|le}！', hu: 'Fáradtál vele! (elismerés)' },
    { zh: '{累|lèi}{死|sǐ}{了|le}！', hu: 'Hulla fáradt vagyok!' },
    { zh: '{终于|zhōng·yú}{到|dào}{周末|zhōu·mò}{了|le}！', hu: 'Végre hétvége!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{死|sǐ}', pinyin: 'sǐ', hu: 'meghal; (fokozó) halálosan' },
        { zh: '{坏|huài}', pinyin: 'huài', hu: 'rossz, elromlik; (fokozó) nagyon' },
        { zh: '{提|tí}', pinyin: 'tí', hu: 'említ; emel' },
        { zh: '{合同|hé·tong}', pinyin: 'hétong', hu: 'szerződés' },
        { zh: '{辛苦|xīn·kǔ}', pinyin: 'xīnkǔ', hu: 'fáradságos, kemény' },
        { zh: '{终于|zhōng·yú}', pinyin: 'zhōngyú', hu: 'végre' },
        { zh: '{东西|dōng·xi}', pinyin: 'dōngxi', hu: 'dolog, holmi' },
        { zh: '{跳|tiào}', pinyin: 'tiào', hu: 'ugrik' },
        { zh: '{酒|jiǔ}', pinyin: 'jiǔ', hu: 'szeszes ital' },
        { zh: '{脸|liǎn}', pinyin: 'liǎn', hu: 'arc' },
        { zh: '{午饭|wǔ·fàn}', pinyin: 'wǔfàn', hu: 'ebéd' },
        { zh: '{早饭|zǎo·fàn}', pinyin: 'zǎofàn', hu: 'reggeli' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{不得了|bù·dé·liǎo}', pinyin: 'bùdéliǎo', hu: 'rettenetesen, borzasztóan' },
        { zh: '{加班|jiā bān}', pinyin: 'jiā bān', hu: 'túlórázik' },
        { zh: '{顿|dùn}', pinyin: 'dùn', hu: 'étkezés (mérőszó)' },
        { zh: '{一直|yì·zhí}', pinyin: 'yìzhí', hu: 'folyamatosan, egyfolytában' }
      ] }
  ],
  culture: [
    { title: '„Fáradtál vele!"', text: 'A {辛苦了|xīnkǔ le} szó szerint „fáradságos volt", de jelentése közelebb áll a „köszönöm a munkádat" kifejezéshez. A főnök mondja a csapatnak, a vendég a futárnak, a család a főzőnek. A szokásos szerény válasz: {不辛苦|bù xīnkǔ} „nem volt az".' },
    { title: 'Túlóra', text: 'A {加班|jiā bān} „túlóra" sok kínai munkahelyen mindennapos. A cégek gyakran fizetik a túlórázók vacsoráját és a hazafelé tartó taxit. A fiatalok sokat viccelődnek ezen: egy elterjedt szó a {打工人|dǎgōngrén} „robotoló ember" — így nevezik magukat önironikusan a hivatali dolgozók.' }
  ],
  reading: {
    title: '{终于|zhōng·yú}{到|dào}{周末|zhōu·mò}{了|le}', titleHu: 'Végre hétvége',
    text: [
      { zh: '{这|zhè}{个|ge}{星期|xīng·qī}{安娜|Ān·nà}{忙|máng}{得|de}{没|méi}{时间|shí·jiān}{吃|chī}{午饭|wǔ·fàn}。', hu: 'Ezen a héten Anna olyan elfoglalt volt, hogy ebédelni sem volt ideje.' },
      { zh: '{她|tā}{每天|měi·tiān}{一|yí}{到|dào}{公司|gōng·sī}{就|jiù}{开始|kāi·shǐ}{翻译|fān·yì}，{一直|yì·zhí}{翻|fān}{到|dào}{晚上|wǎn·shang}。', hu: 'Minden nap, amint beért a céghez, rögtön fordítani kezdett, és egészen estig fordított.' },
      { zh: '{星期五|xīng·qī·wǔ}{她|tā}{刚|gāng}{回|huí}{到|dào}{家|jiā}，{就|jiù}{累|lèi}{得|de}{睡|shuì}{着|zháo}{了|le}。', hu: 'Pénteken alig ért haza, máris elaludt a fáradtságtól.', par: true },
      { zh: '{星期六|xīng·qī·liù}{她|tā}{睡|shuì}{到|dào}{十|shí}{点|diǎn}，{起|qǐ}{了|le}{床|chuáng}{就|jiù}{去|qù}{吃|chī}{了|le}{一|yí}{顿|dùn}{大|dà}{早饭|zǎo·fàn}。', hu: 'Szombaton tízig aludt, aztán felkelés után rögtön elment egy nagy reggelire.' },
      { zh: '{她|tā}{说|shuō}：“{周末|zhōu·mò}{我|wǒ}{什么|shén·me}{工作|gōng·zuò}{也|yě}{不|bú}{做|zuò}，{只|zhǐ}{休息|xiū·xi}！”', hu: 'Azt mondta: „Hétvégén semmilyen munkát nem csinálok, csak pihenek!"', par: true }
    ],
    words: [ { zh: '{一直|yì·zhí}', hu: 'egyfolytában' }, { zh: '{顿|dùn}', hu: 'étkezés (mérőszó)' } ],
    questions: [
      { q: 'Mire nem volt ideje Annának a héten?', a: 'ebédelni', wrong: ['aludni', 'telefonálni', 'kínait tanulni'], why: '{忙得没时间吃午饭|máng de méi shíjiān chī wǔfàn}.' },
      { q: 'Mit csinált minden nap, amint beért?', a: 'rögtön fordítani kezdett', wrong: ['megbeszélésre ment', 'kávét főzött', 'leveleket írt'], why: '{一到公司就开始翻译|yí dào gōngsī jiù kāishǐ fānyì}.' },
      { q: 'Mi történt pénteken, amikor hazaért?', a: 'olyan fáradt volt, hogy elaludt', wrong: ['rögtön elment vacsorázni', 'felhívta Liu Fangot', 'otthon tovább dolgozott'], why: '{刚回到家，就累得睡着了|gāng huídào jiā, jiù lèi de shuìzháo le}.' },
      { q: 'Mit csinált szombaton felkelés után?', a: 'elment egy nagy reggelire', wrong: ['futni ment a parkba', 'bement dolgozni', 'visszafeküdt aludni'], why: '{起了床就去吃了一顿大早饭|qǐle chuáng jiù qù chīle yí dùn dà zǎofàn}.' }
    ]
  },
  quiz: [
    { q: '„Olyan fáradt vagyok, hogy nem akarok beszélni."', a: '{我|wǒ}{累|lèi}{得|de}{不|bù}{想|xiǎng}{说|shuō}{话|huà}。', wrong: ['{我|wǒ}{累|lèi}{不|bù}{想|xiǎng}{得|de}{说|shuō}{话|huà}。', '{我|wǒ}{得|de}{累|lèi}{不|bù}{想|xiǎng}{说|shuō}{话|huà}。', '{我|wǒ}{不|bù}{想|xiǎng}{说|shuō}{话|huà}{累|lèi}{得|de}。'], why: 'Melléknév + {得|de} + mondat.', point: 1 },
    { q: 'Mit jelent: {他高兴得跳了起来|tā gāoxìng de tiàole qilai}。', a: 'Úgy örült, hogy felugrott.', wrong: ['Örült, mert felugrott.', 'Szeret ugrálni, mert vidám.', 'Szomorú volt, nem ugrált.'], why: 'A {得|de} utáni mondat az öröm mértékét mutatja.', point: 1 },
    { q: 'Mit jelent: {她忙得没时间吃饭|tā máng de méi shíjiān chī fàn}。', a: 'Olyan elfoglalt, hogy enni sincs ideje.', wrong: ['Elfoglalt, de azért eszik.', 'Evés közben is dolgozik.', 'Nem eszik, mert fogyókúrázik.'], why: '{忙得|máng de} + következmény.', point: 1 },
    { q: '„Halálra dolgoztam magam!"', a: '{我|wǒ}{忙|máng}{死|sǐ}{了|le}！', wrong: ['{我|wǒ}{死|sǐ}{忙|máng}{了|le}！', '{我|wǒ}{忙|máng}{了|le}{死|sǐ}！', '{我|wǒ}{很|hěn}{忙|máng}{死|sǐ}{了|le}！'], why: 'Melléknév + {死了|sǐ le}.', point: 2 },
    { q: 'Mit jelent: {我饿坏了|wǒ è huài le}。', a: 'Borzasztóan éhes vagyok.', wrong: ['Rossz volt az étel.', 'Elrontottam a gyomrom.', 'Nem vagyok éhes.'], why: 'A {坏了|huài le} itt fokozó.', point: 2 },
    { q: 'Melyik fokozó a legbizalmasabb, beszélt nyelvi?', a: '{死了|sǐ le}', wrong: ['{非常|fēi·cháng}', '{特别|tè·bié}', '{比较|bǐ·jiào}'], why: 'A {死了|sǐ le} túlzó, bizalmas.', point: 2 },
    { q: 'Mit jelent: {饿得不得了|è de bùdéliǎo}', a: 'borzasztóan éhes', wrong: ['egyáltalán nem éhes', 'kicsit éhes', 'már nem éhes'], why: '{得不得了|de bùdéliǎo} „rettenetesen".', point: 2 },
    { q: '„Amint beérek a céghez, rögtön fordítani kezdek."', a: '{我|wǒ}{一|yí}{到|dào}{公司|gōng·sī}{就|jiù}{开始|kāi·shǐ}{翻译|fān·yì}。', wrong: ['{我|wǒ}{就|jiù}{到|dào}{公司|gōng·sī}{一|yì}{开始|kāi·shǐ}{翻译|fān·yì}。', '{一|yì}{我|wǒ}{到|dào}{公司|gōng·sī}，{开始|kāi·shǐ}{就|jiù}{翻译|fān·yì}。', '{我|wǒ}{到|dào}{公司|gōng·sī}{一|yí}{就|jiù}{开始|kāi·shǐ}{翻译|fān·yì}。'], why: '{一|yī} + ige₁ … {就|jiù} + ige₂.', point: 3 },
    { q: 'Mit jelent: {他一喝酒就脸红|tā yì hē jiǔ jiù liǎn hóng}。', a: 'Valahányszor iszik, elvörösödik az arca.', wrong: ['Ha nem iszik, elvörösödik.', 'Egyszer ivott, és elpirult.', 'Csak vörösbort iszik.'], why: 'Szokás: {一|yī} … {就|jiù} ….', point: 3 },
    { q: '„Alig végeztem, máris adott egy másikat."', a: '{我|wǒ}{刚|gāng}{翻|fān}{完|wán}，{他|tā}{就|jiù}{又|yòu}{给|gěi}{了|le}{我|wǒ}{一|yí}{个|ge}。', wrong: ['{我|wǒ}{就|jiù}{翻|fān}{完|wán}，{他|tā}{刚|gāng}{又|yòu}{给|gěi}{了|le}{我|wǒ}{一|yí}{个|ge}。', '{我|wǒ}{刚|gāng}{翻|fān}{完|wán}，{他|tā}{才|cái}{给|gěi}{我|wǒ}{一|yí}{个|ge}{了|le}。', '{刚|gāng}{我|wǒ}{翻|fān}{完|wán}{就|jiù}，{他|tā}{给|gěi}{了|le}{我|wǒ}{又|yòu}{一|yí}{个|ge}。'], why: '{刚|gāng} + ige₁, (B) + {就|jiù} + ige₂.', point: 4 },
    { q: 'Mit jelent: {我刚到家就下雨了|wǒ gāng dào jiā jiù xià yǔ le}。', a: 'Alig értem haza, máris esni kezdett.', wrong: ['Hazaértem, mielőtt esni kezdett.', 'Esett, amikor elindultam.', 'Az eső miatt nem értem haza.'], why: '{刚|gāng} … {就|jiù} … „alig …, máris …".', point: 4 },
    { q: '„Munka után (rögtön) aludni megyek."', a: '{我|wǒ}{下|xià}{了|le}{班|bān}{就|jiù}{去|qù}{睡|shuì}{觉|jiào}。', wrong: ['{我|wǒ}{下|xià}{班|bān}{了|le}{就|jiù}{去|qù}{睡|shuì}{觉|jiào}{了|le}{吗|ma}。', '{我|wǒ}{就|jiù}{下|xià}{了|le}{班|bān}{去|qù}{睡|shuì}{觉|jiào}。', '{我|wǒ}{下|xià}{班|bān}{就|jiù}{了|le}{睡|shuì}{觉|jiào}。'], why: 'Ige₁ + {了|le} + {就|jiù} + ige₂.', point: 5 },
    { q: 'Mit fejez ki a {了|le} itt: {明天吃了早饭就走|míngtiān chīle zǎofàn jiù zǒu}?', a: 'az első cselekvés befejezését (a jövőben is)', wrong: ['múlt időt: tegnap történt', 'változást: már nem eszik', 'tagadást: nem reggelizik'], why: '„Miután megreggeliztünk, indulunk."', point: 5 },
    { q: 'Mit jelent: {辛苦了|xīnkǔ le}！', a: 'Fáradtál vele! (elismerés)', wrong: ['Nehéz lesz ez!', 'Fáj valamid?', 'Szegény, beteg vagy!'], why: 'Elismerés valaki munkájáért.' },
    { q: 'Mit jelent a {终于|zhōngyú}?', a: 'végre', wrong: ['mindig', 'sohasem', 'majdnem'], why: '{明天终于是周末了|míngtiān zhōngyú shì zhōumò le} „holnap végre hétvége".' },
    { q: 'Mit jelent: {别提了|bié tí le}！', a: 'Ne is mondd!', wrong: ['Ne kérdezz!', 'Ne emeld fel!', 'Ne felejtsd el!'], why: 'Panasz bevezetése: „ne is említsd".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 12. LECKE — 如果…就…, 要是…的话, 那 (akkor), 为了 / 因为, 对…感兴趣
   ════════════════════════════════════════════════════ */
{
  id: 'l42', no: 42, badge: '12', kicker: 'HSK 3 · 12. lecke', label: 'HSK 3 · 12. lecke',
  title: 'Ha szombaton esik… — feltétel és cél',
  lead: 'Feltételt szabsz (如果下雨，我们就…), beszélt nyelvi formában is (要是…的话), reagálsz (那我们就…), célt mondasz (为了早点儿到), és elmondod, mi érdekel (我对历史很感兴趣).',
  cando: [
    'Feltételes mondatot alkotsz: 如果…，就….',
    'Használod a 要是 és a 的话 szavakat.',
    'Az előzményre reagálsz: 那 (+ 就) … („akkor").',
    'Célt fejezel ki (为了) — megkülönbözteted az októl (因为); érdeklődést fejezel ki: 对…感兴趣.'
  ],
  intro: [
    'David és Wang Ming hétvégi kirándulást terveznek a pekingi Xiangshan hegyre, de az időjárás bizonytalan. Mi lesz, ha esik? És ha mindkét nap esik? Minden esetre van terv.',
    'A feltételes mondat kínaiul egyszerű: a feltétel elöl áll ({如果|rúguǒ} „ha"), a következmény utána, a {就|jiù} „akkor" szóval. A {为了|wèile} „azért, hogy" pedig a célt adja meg — szemben a {因为|yīnwèi}-vel, amely az okot.'
  ],
  dialogue: {
    title: 'Kirándulási terv',
    scene: 'Csütörtök este. David és Wang Ming hétvégi kirándulást terveznek a Xiangshan hegyre.',
    lines: [
      { who: 'David', zh: '{王明|Wáng Míng}，{这|zhè}{个|ge}{周末|zhōu·mò}{我们|wǒ·men}{去|qù}{爬|pá}{香山|Xiāng·shān}{吧|ba}！', hu: 'Wang Ming, ezen a hétvégén másszuk meg a Xiangshant!' },
      { who: 'Wang Ming', zh: '{好|hǎo}{啊|a}。{不过|bú·guò}{天气|tiān·qì}{预报|yù·bào}{说|shuō}{星期六|xīng·qī·liù}{可能|kě·néng}{下|xià}{雨|yǔ}。', hu: 'Jó. De az időjárás-jelentés szerint szombaton eshet.' },
      { who: 'David', zh: '{如果|rú·guǒ}{星期六|xīng·qī·liù}{下|xià}{雨|yǔ}，{我们|wǒ·men}{就|jiù}{星期天|xīng·qī·tiān}{去|qù}。', hu: 'Ha szombaton esik, akkor vasárnap megyünk.' },
      { who: 'Wang Ming', zh: '{要是|yào·shi}{两|liǎng}{天|tiān}{都|dōu}{下|xià}{雨|yǔ}{的|de}{话|huà}{呢|ne}？', hu: 'És ha mindkét nap esik?' },
      { who: 'David', zh: '{那|nà}{我们|wǒ·men}{就|jiù}{去|qù}{博物馆|bó·wù·guǎn}。{我|wǒ}{对|duì}{中国|Zhōng·guó}{历史|lì·shǐ}{很|hěn}{感|gǎn}{兴趣|xìng·qù}。', hu: 'Akkor elmegyünk múzeumba. Nagyon érdekel a kínai történelem.' },
      { who: 'Wang Ming', zh: '{行|xíng}。{为了|wèi·le}{早|zǎo}{点儿|diǎnr}{到|dào}，{我们|wǒ·men}{七|qī}{点|diǎn}{出|chū}{发|fā}{吧|ba}。', hu: 'Rendben. Hogy korán odaérjünk, induljunk hétkor.' },
      { who: 'David', zh: '{七|qī}{点|diǎn}？{如果|rú·guǒ}{我|wǒ}{起|qǐ}{不|bu}{来|lái}，{你|nǐ}{就|jiù}{给|gěi}{我|wǒ}{打|dǎ}{电话|diàn·huà}！', hu: 'Hétkor? Ha nem tudok felkelni, hívj fel!' }
    ],
    notes: [
      'A {香山|Xiāngshān} „Illatos-hegy", Peking nyugati részén, ősszel vörös leveleiről híres.',
      'A {不过|búguò} „de, azonban" (lágyabb, mint a {但是|dànshì}); az {天气预报|tiānqì yùbào} „időjárás-jelentés".',
      'A {博物馆|bówùguǎn} „múzeum", a {历史|lìshǐ} „történelem", az {出发|chūfā} „elindul (útnak)".'
    ]
  },
  points: [
    {
      title: '{如果|rúguǒ} … {就|jiù} …', sub: 'ha …, akkor …',
      pattern: '{如果|rú·guǒ} + feltétel，(A) + {就|jiù} + következmény',
      body: 'A feltétel áll elöl, a {如果|rúguǒ} „ha" vezeti be; a következmény utána, a {就|jiù} „akkor" az alany <b>után</b>, az ige előtt: {如果星期六下雨，我们就星期天去|rúguǒ xīngqīliù xià yǔ, wǒmen jiù xīngqītiān qù} „ha szombaton esik, akkor vasárnap megyünk", {如果你有时间，就来我家吧|rúguǒ nǐ yǒu shíjiān, jiù lái wǒ jiā ba} „ha van időd, gyere el hozzánk".',
      more: [
        'A {就|jiù} el is maradhat, de vele a mondat természetesebb.',
        'A „ha" itt nem „vajon": a „nem tudom, eljön-e" kínaiul {我不知道他来不来|wǒ bù zhīdào tā lái bu lái} — {如果|rúguǒ} nélkül.'
      ],
      examples: [
        { zh: '{如果|rú·guǒ}{星期六|xīng·qī·liù}{下|xià}{雨|yǔ}，{我们|wǒ·men}{就|jiù}{星期天|xīng·qī·tiān}{去|qù}。', hu: 'Ha szombaton esik, akkor vasárnap megyünk.' },
        { zh: '{如果|rú·guǒ}{我|wǒ}{起|qǐ}{不|bu}{来|lái}，{你|nǐ}{就|jiù}{给|gěi}{我|wǒ}{打|dǎ}{电话|diàn·huà}。', hu: 'Ha nem tudok felkelni, hívj fel.' }
      ],
      mistakes: [
        { bad: '{如果|rú·guǒ}{下|xià}{雨|yǔ}，{就|jiù}{我们|wǒ·men}{不|bú}{去|qù}。', good: '{如果|rú·guǒ}{下|xià}{雨|yǔ}，{我们|wǒ·men}{就|jiù}{不|bú}{去|qù}。', why: 'A {就|jiù} az alany után, az ige előtt áll.' }
      ]
    },
    {
      title: '{要是|yàoshi} · … {的话|dehuà}', sub: 'ha (beszélt nyelvi) — „abban az esetben, ha"',
      pattern: '{要是|yào·shi} + feltétel + ({的话|de·huà})，… {就|jiù} … · feltétel + {的话|de·huà}，…',
      body: 'A {要是|yàoshi} a {如果|rúguǒ} beszélt nyelvi párja. A {的话|dehuà} a feltétel <b>végére</b> kerül, és nyomatékosítja: {要是两天都下雨的话呢|yàoshi liǎng tiān dōu xià yǔ dehuà ne}？ „És ha mindkét nap esik?" A {的话|dehuà} egymagában is elég: {有时间的话，来我家玩儿吧|yǒu shíjiān dehuà, lái wǒ jiā wánr ba} „ha van időd, gyere át".',
      tables: [
        { caption: 'Három „ha"',
          head: ['Kínaiul', 'Stílus'],
          rows: [
            ['{如果|rú·guǒ}{下|xià}{雨|yǔ}，……', 'semleges, írásban is'],
            ['{要是|yào·shi}{下|xià}{雨|yǔ}，……', 'beszélt nyelvi'],
            ['{下|xià}{雨|yǔ}{的|de}{话|huà}，……', 'beszélt nyelvi, rövid']
          ] }
      ],
      examples: [
        { zh: '{要是|yào·shi}{两|liǎng}{天|tiān}{都|dōu}{下|xià}{雨|yǔ}{的|de}{话|huà}{呢|ne}？', hu: 'És ha mindkét nap esik?' },
        { zh: '{有|yǒu}{时间|shí·jiān}{的|de}{话|huà}，{来|lái}{我|wǒ}{家|jiā}{玩儿|wánr}{吧|ba}。', hu: 'Ha van időd, gyere át hozzánk.' }
      ]
    },
    {
      title: '{那|nà} ({就|jiù}) …', sub: 'akkor (hát) — reakció',
      pattern: '{那|nà}({么|me}) + (A) + ({就|jiù}) + …',
      body: 'A mondat elején álló {那|nà} (vagy {那么|nàme}) „akkor (hát)" az előzőleg elhangzottra reagál: {那我们就去博物馆|nà wǒmen jiù qù bówùguǎn} „akkor elmegyünk múzeumba", {那你先休息吧|nà nǐ xiān xiūxi ba} „akkor pihenj előbb". Gyakran a {就|jiù} is ott van. Ez nem a mutató „az" ({那个|nàge}), hanem kötőszó.',
      examples: [
        { zh: '{那|nà}{我们|wǒ·men}{就|jiù}{去|qù}{博物馆|bó·wù·guǎn}。', hu: 'Akkor elmegyünk múzeumba.' },
        { zh: '——{我|wǒ}{今天|jīn·tiān}{很|hěn}{忙|máng}。——{那|nà}{我们|wǒ·men}{明天|míng·tiān}{见|jiàn}{吧|ba}。', hu: '— Ma nagyon sok a dolgom. — Akkor találkozzunk holnap.' }
      ]
    },
    {
      title: '{为了|wèile} · {因为|yīnwèi}', sub: 'cél vagy ok?',
      pattern: '{为了|wèi·le} + cél，(A) + ige … · {因为|yīn·wèi} + ok，({所以|suǒ·yǐ}) …',
      body: 'A {为了|wèile} „<b>azért, hogy</b>" a célt mondja meg — ami a jövőben következzen be: {为了早点儿到，我们七点出发|wèile zǎo diǎnr dào, wǒmen qī diǎn chūfā} „hogy korán odaérjünk, hétkor indulunk", {为了学好汉语，他每天练习|wèile xuéhǎo Hànyǔ, tā měitiān liànxí}. A {因为|yīnwèi} „<b>mert</b>" az okot — ami már fennáll: {因为下雨，我们没去|yīnwèi xià yǔ, wǒmen méi qù}.',
      tables: [
        { caption: 'Cél vagy ok',
          head: ['Szó', 'Jelentés', 'Példa'],
          rows: [
            ['{为了|wèi·le}', 'azért, hogy (cél)', '{为了|wèi·le}{身体|shēn·tǐ}{健康|jiàn·kāng}，{他|tā}{每天|měi·tiān}{跑|pǎo}{步|bù}。'],
            ['{因为|yīn·wèi}', 'mert (ok)', '{因为|yīn·wèi}{太|tài}{累|lèi}，{他|tā}{没|méi}{跑|pǎo}{步|bù}。']
          ] }
      ],
      examples: [
        { zh: '{为了|wèi·le}{早|zǎo}{点儿|diǎnr}{到|dào}，{我们|wǒ·men}{七|qī}{点|diǎn}{出|chū}{发|fā}{吧|ba}。', hu: 'Hogy korán odaérjünk, induljunk hétkor.' },
        { zh: '{为了|wèi·le}{学|xué}{好|hǎo}{汉语|Hàn·yǔ}，{她|tā}{来|lái}{了|le}{中国|Zhōng·guó}。', hu: 'Azért jött Kínába, hogy jól megtanuljon kínaiul.' }
      ],
      mistakes: [
        { bad: '{因为|yīn·wèi}{早|zǎo}{点儿|diǎnr}{到|dào}，{我们|wǒ·men}{七|qī}{点|diǎn}{出|chū}{发|fā}。', good: '{为了|wèi·le}{早|zǎo}{点儿|diǎnr}{到|dào}，{我们|wǒ·men}{七|qī}{点|diǎn}{出|chū}{发|fā}。', why: 'A korai odaérés a cél, nem az ok: {为了|wèile}.' }
      ]
    },
    {
      title: '{对|duì} … {感兴趣|gǎn xìngqù}', sub: 'érdeklődik valami iránt',
      pattern: 'A + {对|duì} + dolog + ({很|hěn}) {感|gǎn}{兴趣|xìng·qù} / {有|yǒu}{兴趣|xìng·qù}',
      body: 'A „valami érdekel engem" kínaiul: „én valami iránt érdeklődést érzek": {我对中国历史很感兴趣|wǒ duì Zhōngguó lìshǐ hěn gǎn xìngqù} „nagyon érdekel a kínai történelem". Tagadás: {他对音乐不感兴趣|tā duì yīnyuè bù gǎn xìngqù} „nem érdekli a zene". A {兴趣|xìngqù} főnév „érdeklődés, hobbi": {你的兴趣是什么|nǐ de xìngqù shì shénme}？',
      more: [
        'A dolog a {对|duì} után, az ige <b>előtt</b> áll — nem a {感兴趣|gǎn xìngqù} után: *{感兴趣历史|gǎn xìngqù lìshǐ}.'
      ],
      examples: [
        { zh: '{我|wǒ}{对|duì}{中国|Zhōng·guó}{历史|lì·shǐ}{很|hěn}{感|gǎn}{兴趣|xìng·qù}。', hu: 'Nagyon érdekel a kínai történelem.' },
        { zh: '{她|tā}{对|duì}{做|zuò}{饭|fàn}{没|méi}{有|yǒu}{兴趣|xìng·qù}。', hu: 'Nem érdekli a főzés.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{感|gǎn}{兴趣|xìng·qù}{中国|Zhōng·guó}{历史|lì·shǐ}。', good: '{我|wǒ}{对|duì}{中国|Zhōng·guó}{历史|lì·shǐ}{感|gǎn}{兴趣|xìng·qù}。', why: 'A dolog {对|duì}-val a {感兴趣|gǎn xìngqù} elé kerül.' }
      ]
    }
  ],
  phrases: [
    { zh: '{如果|rú·guǒ}{下|xià}{雨|yǔ}{呢|ne}？', hu: 'És ha esik?' },
    { zh: '{那|nà}{就|jiù}{这样|zhè·yàng}{吧|ba}。', hu: 'Akkor legyen így.' },
    { zh: '{有|yǒu}{时间|shí·jiān}{的|de}{话|huà}……', hu: 'Ha van időd, …' },
    { zh: '{我|wǒ}{对|duì}……{很|hěn}{感|gǎn}{兴趣|xìng·qù}。', hu: 'Nagyon érdekel a(z) …' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{如果|rú·guǒ}', pinyin: 'rúguǒ', hu: 'ha' },
        { zh: '{要是|yào·shi}', pinyin: 'yàoshi', hu: 'ha (beszélt nyelvi)' },
        { zh: '{的话|de·huà}', pinyin: 'dehuà', hu: '(feltétel végén) ha' },
        { zh: '{为了|wèi·le}', pinyin: 'wèile', hu: 'azért, hogy; valamiért' },
        { zh: '{兴趣|xìng·qù}', pinyin: 'xìngqù', hu: 'érdeklődés, hobbi' },
        { zh: '{感兴趣|gǎn xìng·qù}', pinyin: 'gǎn xìngqù', hu: 'érdeklődik' },
        { zh: '{历史|lì·shǐ}', pinyin: 'lìshǐ', hu: 'történelem' },
        { zh: '{博物馆|bó·wù·guǎn}', pinyin: 'bówùguǎn', hu: 'múzeum' },
        { zh: '{出发|chū·fā}', pinyin: 'chūfā', hu: 'elindul (útnak)' },
        { zh: '{不过|bú·guò}', pinyin: 'búguò', hu: 'de, azonban' },
        { zh: '{爬山|pá shān}', pinyin: 'pá shān', hu: 'hegyet mászik, túrázik' },
        { zh: '{决定|jué·dìng}', pinyin: 'juédìng', hu: 'elhatároz; döntés' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{天气预报|tiān·qì yù·bào}', pinyin: 'tiānqì yùbào', hu: 'időjárás-jelentés' },
        { zh: '{香山|Xiāng·shān}', pinyin: 'Xiāngshān', hu: 'Xiangshan (Illatos-hegy)' },
        { zh: '{伞|sǎn}', pinyin: 'sǎn', hu: 'esernyő' },
        { zh: '{怕|pà}', pinyin: 'pà', hu: 'fél, tart valamitől' }
      ] }
  ],
  culture: [
    { title: 'A Xiangshan és a vörös levelek', text: 'A {香山|Xiāngshān} Peking nyugati szélén emelkedő, erdős hegy, egykor a császárok vadászterülete. Októberben és novemberben a juharfák levelei vörösre színeződnek ({红叶|hóngyè}), és a pekingiek tömegesen kirándulnak oda. A csúcsra gyalog vagy libegővel lehet feljutni.' },
    { title: 'Múzeumok foglalással', text: 'Kínában sok nagy múzeum ingyenes, de előre foglalni kell ({预约|yùyuē}) — gyakran telefonos alkalmazásban, útlevélszámmal. A Tiltott Városba ({故宫|Gùgōng}) naponta korlátozott számú belépőt adnak ki, ezért hétvégére érdemes több nappal korábban jegyet venni.' }
  ],
  reading: {
    title: '{周末|zhōu·mò}{的|de}{计划|jì·huà}', titleHu: 'A hétvégi terv',
    text: [
      { zh: '{大卫|Dà·wèi}{和|hé}{王明|Wáng Míng}{打算|dǎ·suàn}{周末|zhōu·mò}{去|qù}{爬|pá}{香山|Xiāng·shān}。', hu: 'David és Wang Ming hétvégén a Xiangshanra készülnek.' },
      { zh: '{天气|tiān·qì}{预报|yù·bào}{说|shuō}{星期六|xīng·qī·liù}{可能|kě·néng}{下|xià}{雨|yǔ}，{如果|rú·guǒ}{下|xià}{雨|yǔ}，{他们|tā·men}{就|jiù}{星期天|xīng·qī·tiān}{去|qù}。', hu: 'Az időjárás-jelentés szerint szombaton eshet; ha esik, vasárnap mennek.' },
      { zh: '{要是|yào·shi}{两|liǎng}{天|tiān}{都|dōu}{下|xià}{雨|yǔ}，{他们|tā·men}{就|jiù}{去|qù}{博物馆|bó·wù·guǎn}，{因为|yīn·wèi}{大卫|Dà·wèi}{对|duì}{中国|Zhōng·guó}{历史|lì·shǐ}{很|hěn}{感|gǎn}{兴趣|xìng·qù}。', hu: 'Ha mindkét nap esik, múzeumba mennek, mert Davidet nagyon érdekli a kínai történelem.', par: true },
      { zh: '{为了|wèi·le}{早|zǎo}{点儿|diǎnr}{到|dào}{山|shān}{上|shang}，{他们|tā·men}{决定|jué·dìng}{早|zǎo}{上|shang}{七|qī}{点|diǎn}{出|chū}{发|fā}。', hu: 'Hogy korán felérjenek a hegyre, úgy döntöttek, reggel hétkor indulnak.' },
      { zh: '{大卫|Dà·wèi}{怕|pà}{自己|zì·jǐ}{起|qǐ}{不|bu}{来|lái}，{所以|suǒ·yǐ}{让|ràng}{王明|Wáng Míng}{给|gěi}{他|tā}{打|dǎ}{电话|diàn·huà}。', hu: 'David attól tart, hogy nem tud felkelni, ezért megkérte Wang Minget, hogy hívja fel.', par: true }
    ],
    words: [ { zh: '{自己|zì·jǐ}', hu: 'maga' } ],
    questions: [
      { q: 'Hová akarnak menni?', a: 'a Xiangshan hegyre', wrong: ['a Nagy Falhoz', 'a tengerpartra', 'egy vidámparkba'], why: '{去爬香山|qù pá Xiāngshān}.' },
      { q: 'Mit csinálnak, ha szombaton esik?', a: 'vasárnap mennek', wrong: ['otthon maradnak', 'esőben is elmennek', 'moziba mennek'], why: '{如果下雨，他们就星期天去|rúguǒ xià yǔ, tāmen jiù xīngqītiān qù}.' },
      { q: 'Miért a múzeum a tartalék program?', a: 'mert David érdeklődik a kínai történelem iránt', wrong: ['mert Wang Ming ott dolgozik hétvégén', 'mert a múzeum ingyenes és közel van', 'mert ott van a legjobb kilátás'], why: '{因为大卫对中国历史很感兴趣|yīnwèi Dàwèi duì Zhōngguó lìshǐ hěn gǎn xìngqù}.' },
      { q: 'Miért kéri David, hogy Wang Ming hívja fel?', a: 'fél, hogy nem tud felkelni', wrong: ['nincs ébresztőórája', 'nem tudja, mikor indulnak', 'nem ismeri az utat'], why: '{大卫怕自己起不来|Dàwèi pà zìjǐ qǐ bu lái}.' }
    ]
  },
  quiz: [
    { q: '„Ha esik, (akkor) vasárnap megyünk."', a: '{如果|rú·guǒ}{下|xià}{雨|yǔ}，{我们|wǒ·men}{就|jiù}{星期天|xīng·qī·tiān}{去|qù}。', wrong: ['{如果|rú·guǒ}{下|xià}{雨|yǔ}，{就|jiù}{我们|wǒ·men}{星期天|xīng·qī·tiān}{去|qù}。', '{下|xià}{雨|yǔ}{如果|rú·guǒ}，{我们|wǒ·men}{星期天|xīng·qī·tiān}{就|jiù}{去|qù}{了|le}{吗|ma}。', '{我们|wǒ·men}{就|jiù}{星期天|xīng·qī·tiān}{去|qù}，{下|xià}{雨|yǔ}{如果|rú·guǒ}。'], why: '{如果|rúguǒ} + feltétel, A + {就|jiù} + ….', point: 1 },
    { q: 'Hová kerül a {就|jiù} a {如果|rúguǒ}-s mondatban?', a: 'a második tagmondat alanya után, az ige elé', wrong: ['a második tagmondat legelejére, az alany elé', 'az első tagmondat végére, a feltétel után', 'a {如果|rúguǒ} elé, a mondat legelejére'], why: '{……，我们就星期天去|…, wǒmen jiù xīngqītiān qù}.', point: 1 },
    { q: 'Mit jelent?', zh: '{如果|rú·guǒ}{我|wǒ}{起|qǐ}{不|bu}{来|lái}，{你|nǐ}{就|jiù}{给|gěi}{我|wǒ}{打|dǎ}{电话|diàn·huà}。', a: 'Ha nem tudok felkelni, hívj fel.', wrong: ['Ha felkeltem, felhívlak.', 'Nem kelek fel, ne hívj.', 'Felkeltem, mert felhívtál.'], why: '{如果|rúguǒ} … {就|jiù} ….', point: 1 },
    { q: '„És ha mindkét nap esik?"', a: '{要是|yào·shi}{两|liǎng}{天|tiān}{都|dōu}{下|xià}{雨|yǔ}{的|de}{话|huà}{呢|ne}？', wrong: ['{要是|yào·shi}{两|liǎng}{天|tiān}{下|xià}{雨|yǔ}{都|dōu}{的|de}{话|huà}{吗|ma}？', '{的|de}{话|huà}{要是|yào·shi}{两|liǎng}{天|tiān}{都|dōu}{下|xià}{雨|yǔ}{呢|ne}？', '{两|liǎng}{天|tiān}{要是|yào·shi}{的|de}{话|huà}{都|dōu}{下|xià}{雨|yǔ}{呢|ne}？'], why: '{要是|yàoshi} + feltétel + {的话|dehuà}.', point: 2 },
    { q: 'Mit jelent?', zh: '{有|yǒu}{时间|shí·jiān}{的|de}{话|huà}，{来|lái}{我|wǒ}{家|jiā}{玩儿|wánr}{吧|ba}。', a: 'Ha van időd, gyere át hozzánk.', wrong: ['Amikor volt időd, átjöttél hozzánk.', 'Nincs időd átjönni hozzánk.', 'Mennyi időd van? Gyere át.'], why: 'Feltétel + {的话|dehuà}.', point: 2 },
    { q: 'Melyik szó beszélt nyelvi, „ha" jelentésű?', a: '{要是|yào·shi}', wrong: ['{为了|wèi·le}', '{因为|yīn·wèi}', '{虽然|suī·rán}'], why: '{要是|yàoshi} = {如果|rúguǒ} (beszédben).', point: 2 },
    { q: '„Akkor elmegyünk múzeumba." (válaszként)', a: '{那|nà}{我们|wǒ·men}{就|jiù}{去|qù}{博物馆|bó·wù·guǎn}。', wrong: ['{我们|wǒ·men}{那|nà}{去|qù}{就|jiù}{博物馆|bó·wù·guǎn}。', '{就|jiù}{那|nà}{我们|wǒ·men}{去|qù}{博物馆|bó·wù·guǎn}。', '{我们|wǒ·men}{去|qù}{博物馆|bó·wù·guǎn}{那|nà}{就|jiù}。'], why: '{那|nà} a mondat elején, {就|jiù} az ige előtt.', point: 3 },
    { q: '„Hogy korán odaérjünk, hétkor indulunk."', a: '{为了|wèi·le}{早|zǎo}{点儿|diǎnr}{到|dào}，{我们|wǒ·men}{七|qī}{点|diǎn}{出|chū}{发|fā}。', wrong: ['{因为|yīn·wèi}{早|zǎo}{点儿|diǎnr}{到|dào}，{我们|wǒ·men}{七|qī}{点|diǎn}{出|chū}{发|fā}。', '{我们|wǒ·men}{七|qī}{点|diǎn}{出|chū}{发|fā}，{所以|suǒ·yǐ}{为了|wèi·le}{早|zǎo}{到|dào}。', '{为了|wèi·le}{我们|wǒ·men}{七|qī}{点|diǎn}，{早|zǎo}{点儿|diǎnr}{出|chū}{发|fā}{到|dào}。'], why: 'Cél: {为了|wèile}.', point: 4 },
    { q: 'Mi a különbség: {为了|wèile} · {因为|yīnwèi}?', a: 'cél („azért, hogy") · ok („mert")', wrong: ['ok („mert") · cél („azért, hogy")', 'múlt idő · jövő idő', 'nincs köztük semmi különbség'], why: '{为了|wèile}: cél · {因为|yīnwèi}: ok.', point: 4 },
    { q: 'Melyik szó kell? ___{学|xué}{好|hǎo}{汉语|Hàn·yǔ}，{他|tā}{每天|měi·tiān}{练习|liàn·xí}。', a: '{为了|wèi·le}', wrong: ['{因为|yīn·wèi}', '{如果|rú·guǒ}', '{所以|suǒ·yǐ}'], why: 'A jó nyelvtudás a cél.', point: 4 },
    { q: '„Érdekel a kínai történelem."', a: '{我|wǒ}{对|duì}{中国|Zhōng·guó}{历史|lì·shǐ}{很|hěn}{感|gǎn}{兴趣|xìng·qù}。', wrong: ['{我|wǒ}{感|gǎn}{兴趣|xìng·qù}{中国|Zhōng·guó}{历史|lì·shǐ}。', '{我|wǒ}{对|duì}{感|gǎn}{兴趣|xìng·qù}{中国|Zhōng·guó}{历史|lì·shǐ}。', '{中国|Zhōng·guó}{历史|lì·shǐ}{对|duì}{我|wǒ}{感|gǎn}{兴趣|xìng·qù}。'], why: 'A + {对|duì} + dolog + {感兴趣|gǎn xìngqù}.', point: 5 },
    { q: 'Mit jelent: {他对音乐不感兴趣|tā duì yīnyuè bù gǎn xìngqù}。', a: 'Nem érdekli a zene.', wrong: ['Nem tud zenélni.', 'A zene nem szereti őt.', 'Nem hallja a zenét.'], why: '{不感兴趣|bù gǎn xìngqù} „nem érdekli".', point: 5 },
    { q: 'Mit jelent a {兴趣|xìngqù}?', a: 'érdeklődés, hobbi', wrong: ['tehetség', 'szerencse', 'feladat'], why: '{你的兴趣是什么|nǐ de xìngqù shì shénme}？ „Mi a hobbid?"', point: 5 },
    { q: 'Mit jelent az {出发|chūfā}?', a: 'elindul (útnak)', wrong: ['megérkezik', 'visszatér', 'megáll'], why: '{七点出发|qī diǎn chūfā} „hétkor indul".' },
    { q: 'Mit jelent a {博物馆|bówùguǎn}?', a: 'múzeum', wrong: ['könyvtár', 'színház', 'állatkert'], why: '{去博物馆|qù bówùguǎn} „múzeumba megy".' },
    { q: 'Mit jelent: {天气预报说明天有雨|tiānqì yùbào shuō míngtiān yǒu yǔ}。', a: 'Az időjárás-jelentés szerint holnap esik.', wrong: ['Holnap biztosan nem esik.', 'Tegnap esett, ma napos idő van.', 'Ma elmarad az időjárás-jelentés.'], why: '{天气预报|tiānqì yùbào} „időjárás-jelentés".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 13. LECKE — 会…的, 一定 / 肯定, 可能 / 也许, 认为 / 以为, 应该 (valószínűleg)
   ════════════════════════════════════════════════════ */
{
  id: 'l43', no: 43, badge: '13', kicker: 'HSK 3 · 13. lecke', label: 'HSK 3 · 13. lecke',
  title: 'Biztosan felhívnak — valószínűség',
  lead: 'Kifejezed, mennyire biztos valami: biztatsz (他们一定会打电话的), bizonytalan vagy (也许吧), véleményt mondasz (我认为…), tévedést ismersz be (我以为…), és valószínűséget becsülsz (应该不会了).',
  cando: [
    'Biztató jóslatot mondasz: 会…的.',
    'Fokozod a bizonyosságot: 一定, 肯定 — és tagadod: 不一定.',
    'Bizonytalanságot fejezel ki: 可能, 也许.',
    'Megkülönbözteted a 认为 (úgy vélem) és a 以为 (azt hittem) szót; becslést mondasz: 应该.'
  ],
  intro: [
    'Wang Ming állásinterjún volt egy nagy cégnél, és izgatottan várja a hívást. Ő bizonytalan, Anna viszont biztos benne, hogy sikerülni fog — és este megszólal a telefon.',
    'A lecke a „mennyire biztos?" nyelvét tanítja: a {会|huì} … {的|de} megnyugtató jóslatától a {也许|yěxǔ} „talán"-ig. Megtanulod azt is, hogy a {以为|yǐwéi} nem egyszerűen „gondol", hanem „<b>azt hitte (tévesen)</b>".'
  ],
  dialogue: {
    title: 'Várakozás',
    scene: 'Wang Ming állásinterjún volt, most az eredményre vár. Este Anna meglátogatja.',
    lines: [
      { who: 'Anna', zh: '{王明|Wáng Míng}，{面试|miàn·shì}{怎么样|zěn·me·yàng}？', hu: 'Wang Ming, milyen volt az interjú?' },
      { who: 'Wang Ming', zh: '{还|hái}{不|bù}{知道|zhī·dào}。{我|wǒ}{以为|yǐ·wéi}{他们|tā·men}{今天|jīn·tiān}{会|huì}{打|dǎ}{电话|diàn·huà}，{可是|kě·shì}{一直|yì·zhí}{没|méi}{有|yǒu}。', hu: 'Még nem tudom. Azt hittem, ma telefonálnak, de mindeddig semmi.' },
      { who: 'Anna', zh: '{别|bié}{着急|zháo·jí}，{他们|tā·men}{一定|yí·dìng}{会|huì}{给|gěi}{你|nǐ}{打|dǎ}{电话|diàn·huà}{的|de}。{我|wǒ}{认为|rèn·wéi}{你|nǐ}{是|shì}{最|zuì}{合适|hé·shì}{的|de}{人|rén}。', hu: 'Ne izgulj, biztosan felhívnak. Szerintem te vagy a legalkalmasabb.' },
      { who: 'Wang Ming', zh: '{也许|yě·xǔ}{吧|ba}。{但是|dàn·shì}{我|wǒ}{听说|tīng·shuō}{有|yǒu}{二十|èr·shí}{多|duō}{个|ge}{人|rén}{去|qù}{面试|miàn·shì}。', hu: 'Talán. De azt hallottam, hogy húsznál is többen voltak interjún.' },
      { who: 'Anna', zh: '{那|nà}{又|yòu}{怎么样|zěn·me·yàng}？{你|nǐ}{英语|Yīng·yǔ}{好|hǎo}，{又|yòu}{有|yǒu}{实习|shí·xí}{经验|jīng·yàn}，{他们|tā·men}{肯定|kěn·dìng}{会|huì}{选|xuǎn}{你|nǐ}。', hu: 'Na és? Jól beszélsz angolul, és van gyakornoki tapasztalatod — biztosan téged választanak.' },
      { who: 'Wang Ming', zh: '{谢谢|xiè·xie}{你|nǐ}。{这么|zhè·me}{晚|wǎn}{了|le}，{他们|tā·men}{应该|yīng·gāi}{不|bú}{会|huì}{打|dǎ}{了|le}，{明天|míng·tiān}{再|zài}{等|děng}{吧|ba}。', hu: 'Köszönöm. Ilyen későn valószínűleg már nem hívnak, majd holnap várok.' },
      { who: 'Wang Ming', zh: '{喂|wèi}？……{真|zhēn}{的|de}{吗|ma}？{太|tài}{好|hǎo}{了|le}！{我|wǒ}{下|xià}{个|ge}{星期一|xīng·qī·yī}{就|jiù}{能|néng}{去|qù}{上|shàng}{班|bān}！', hu: '(Megszólal a telefon.) Halló? … Tényleg? Nagyszerű! Jövő hétfőn már kezdhetek!' }
    ],
    notes: [
      'A {面试|miànshì} „állásinterjú", a {合适|héshì} „megfelelő, alkalmas", az {经验|jīngyàn} „tapasztalat", a {选|xuǎn} „választ".',
      'Az {一直|yìzhí} „egyfolytában; mindeddig": {一直没有|yìzhí méiyǒu} „mindeddig semmi".',
      'A {那又怎么样|nà yòu zěnmeyàng}？ „Na és? (Mit számít?)"'
    ]
  },
  points: [
    {
      title: '{会|huì} … {的|de}', sub: 'biztosan meg fog történni — megnyugtatás',
      pattern: 'A + ({一定|yí·dìng}) + {会|huì} + ige + {的|de}',
      body: 'A {会|huì} jövőbeli valószínűséget jelöl (HSK 1 12. lecke: {明天会下雨|míngtiān huì xià yǔ}). Ha a mondat végére {的|de} kerül, a beszélő <b>meggyőződését</b>, megnyugtatását fejezi ki: {他们一定会给你打电话的|tāmen yídìng huì gěi nǐ dǎ diànhuà de} „biztosan felhívnak (meglátod)", {明天不会下雨的|míngtiān bú huì xià yǔ de} „holnap biztosan nem fog esni".',
      more: [
        'Ígéretben is: {我会帮你的|wǒ huì bāng nǐ de} „segíteni fogok neked, ne aggódj".'
      ],
      examples: [
        { zh: '{别|bié}{着急|zháo·jí}，{他们|tā·men}{一定|yí·dìng}{会|huì}{给|gěi}{你|nǐ}{打|dǎ}{电话|diàn·huà}{的|de}。', hu: 'Ne izgulj, biztosan felhívnak.' },
        { zh: '{明天|míng·tiān}{不|bú}{会|huì}{下|xià}{雨|yǔ}{的|de}。', hu: 'Holnap biztosan nem fog esni.' },
        { zh: '{放心|fàng xīn}，{我|wǒ}{会|huì}{帮|bāng}{你|nǐ}{的|de}。', hu: 'Nyugodj meg, segíteni fogok.' }
      ]
    },
    {
      title: '{一定|yídìng} · {肯定|kěndìng}', sub: 'biztosan — és mindenképp',
      pattern: '{一定|yí·dìng} / {肯定|kěn·dìng} + ({会|huì} +) ige · {一定要|yí·dìng yào} + ige · {不一定|bù yí·dìng}',
      body: 'Mindkettő „biztosan": {他们肯定会选你|tāmen kěndìng huì xuǎn nǐ} „biztosan téged választanak". A {肯定|kěndìng} beszédben erősebb, magabiztosabb. Az {一定|yídìng}-nek felszólító jelentése is van — {一定要|yídìng yào} „mindenképp": {你一定要来|nǐ yídìng yào lái} „feltétlenül gyere el". Tagadás: {不一定|bù yídìng} „nem biztos".',
      examples: [
        { zh: '{他们|tā·men}{肯定|kěn·dìng}{会|huì}{选|xuǎn}{你|nǐ}。', hu: 'Biztosan téged választanak.' },
        { zh: '{明天|míng·tiān}{的|de}{晚会|wǎn·huì}，{你|nǐ}{一定|yí·dìng}{要|yào}{来|lái}！', hu: 'A holnapi estre feltétlenül gyere el!' },
        { zh: '{贵|guì}{的|de}{东西|dōng·xi}{不|bù}{一定|yí·dìng}{好|hǎo}。', hu: 'Ami drága, nem biztos, hogy jó.' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{要|yào}{一定|yí·dìng}{来|lái}。', good: '{你|nǐ}{一定|yí·dìng}{要|yào}{来|lái}。', why: 'Az {一定|yídìng} a segédige elé kerül.' }
      ]
    },
    {
      title: '{可能|kěnéng} · {也许|yěxǔ}', sub: 'talán, lehet',
      pattern: '{可能|kě·néng} / {也许|yě·xǔ} + ige · {有|yǒu}{可能|kě·néng}',
      body: 'Bizonytalanság: {他可能明天来|tā kěnéng míngtiān lái} „lehet, hogy holnap jön", {也许吧|yěxǔ ba} „talán". A {可能|kěnéng} melléknév és főnév is lehet: {这不可能|zhè bù kěnéng} „ez lehetetlen", {有可能|yǒu kěnéng} „lehetséges, előfordulhat". Az {也许|yěxǔ} csak határozószó, gyakran {吧|ba}-val.',
      tables: [
        { caption: 'Mennyire biztos?',
          head: ['Kínaiul', 'Magyarul'],
          rows: [
            ['{肯定|kěn·dìng}{会|huì}{来|lái}', 'biztosan eljön'],
            ['{一定|yí·dìng}{会|huì}{来|lái}', 'biztosan eljön'],
            ['{应该|yīng·gāi}{会|huì}{来|lái}', 'valószínűleg eljön'],
            ['{可能|kě·néng}{会|huì}{来|lái}', 'lehet, hogy eljön'],
            ['{也许|yě·xǔ}{会|huì}{来|lái}', 'talán eljön'],
            ['{不一定|bù yí·dìng}{来|lái}', 'nem biztos, hogy eljön']
          ] }
      ],
      examples: [
        { zh: '{也许|yě·xǔ}{吧|ba}。', hu: 'Talán.' },
        { zh: '{他|tā}{可能|kě·néng}{还|hái}{在|zài}{路|lù}{上|shang}。', hu: 'Lehet, hogy még úton van.' },
        { zh: '{这|zhè}{不|bù}{可能|kě·néng}！', hu: 'Ez lehetetlen!' }
      ]
    },
    {
      title: '{认为|rènwéi} · {以为|yǐwéi}', sub: 'úgy vélem — azt hittem (tévesen)',
      pattern: 'A + {认为|rèn·wéi} + vélemény · A + {以为|yǐ·wéi} + (téves) feltevés',
      body: 'A {认为|rènwéi} „úgy véli, az a véleménye" — a {觉得|juéde} (HSK 2 1. lecke) kicsit hivatalosabb párja: {我认为你是最合适的人|wǒ rènwéi nǐ shì zuì héshì de rén} „szerintem te vagy a legalkalmasabb". Az {以为|yǐwéi} viszont azt jelenti: „<b>azt hitte</b>" — és kiderült, hogy <b>tévesen</b>: {我以为他们今天会打电话|wǒ yǐwéi tāmen jīntiān huì dǎ diànhuà} „azt hittem, ma telefonálnak (de nem)", {我以为你是中国人|wǒ yǐwéi nǐ shì Zhōngguórén} „azt hittem, kínai vagy".',
      examples: [
        { zh: '{我|wǒ}{认为|rèn·wéi}{这|zhè}{个|ge}{办法|bàn·fǎ}{很|hěn}{好|hǎo}。', hu: 'Szerintem ez jó megoldás.' },
        { zh: '{我|wǒ}{以为|yǐ·wéi}{你|nǐ}{不|bù}{来|lái}{了|le}！', hu: 'Azt hittem, már nem jössz!' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{以为|yǐ·wéi}{你|nǐ}{说|shuō}{得|de}{对|duì}。（= egyetértek）', good: '{我|wǒ}{认为|rèn·wéi}{你|nǐ}{说|shuō}{得|de}{对|duì}。', why: 'Az {以为|yǐwéi} téves feltevést jelöl; egyetértésre {认为|rènwéi} vagy {觉得|juéde} kell.' }
      ]
    },
    {
      title: '{应该|yīnggāi}', sub: 'valószínűleg, minden bizonnyal',
      pattern: 'A + {应该|yīng·gāi} + ({会|huì} / {不会|bú huì}) + ige',
      body: 'Az {应该|yīnggāi} (HSK 2 8. lecke: „kellene, illik") becslésként azt is jelenti: „<b>minden bizonnyal, valószínűleg</b>": {他应该到了|tā yīnggāi dào le} „valószínűleg már odaért", {这么晚了，他们应该不会打了|zhème wǎn le, tāmen yīnggāi bú huì dǎ le} „ilyen későn valószínűleg már nem hívnak". A helyzetből derül ki, „kell" vagy „valószínűleg" értendő.',
      examples: [
        { zh: '{他|tā}{七|qī}{点|diǎn}{出|chū}{发|fā}{的|de}，{现在|xiàn·zài}{应该|yīng·gāi}{到|dào}{了|le}。', hu: 'Hétkor indult, mostanra valószínűleg odaért.' },
        { zh: '{这么|zhè·me}{晚|wǎn}{了|le}，{他们|tā·men}{应该|yīng·gāi}{不|bú}{会|huì}{打|dǎ}{了|le}。', hu: 'Ilyen későn valószínűleg már nem hívnak.' }
      ]
    }
  ],
  phrases: [
    { zh: '{别|bié}{着急|zháo·jí}。', hu: 'Ne izgulj.' },
    { zh: '{放心|fàng xīn}{吧|ba}！', hu: 'Nyugodj meg!' },
    { zh: '{也许|yě·xǔ}{吧|ba}。', hu: 'Talán.' },
    { zh: '{那|nà}{又|yòu}{怎么样|zěn·me·yàng}？', hu: 'Na és?' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{面试|miàn·shì}', pinyin: 'miànshì', hu: 'állásinterjú' },
        { zh: '{以为|yǐ·wéi}', pinyin: 'yǐwéi', hu: 'azt hitte (tévesen)' },
        { zh: '{认为|rèn·wéi}', pinyin: 'rènwéi', hu: 'úgy véli' },
        { zh: '{一定|yí·dìng}', pinyin: 'yídìng', hu: 'biztosan; mindenképp' },
        { zh: '{肯定|kěn·dìng}', pinyin: 'kěndìng', hu: 'biztosan, kétségkívül' },
        { zh: '{也许|yě·xǔ}', pinyin: 'yěxǔ', hu: 'talán' },
        { zh: '{合适|hé·shì}', pinyin: 'héshì', hu: 'megfelelő, alkalmas' },
        { zh: '{经验|jīng·yàn}', pinyin: 'jīngyàn', hu: 'tapasztalat' },
        { zh: '{选|xuǎn}', pinyin: 'xuǎn', hu: 'választ' },
        { zh: '{放心|fàng xīn}', pinyin: 'fàng xīn', hu: 'megnyugszik' },
        { zh: '{相信|xiāng·xìn}', pinyin: 'xiāngxìn', hu: 'hisz (valakinek), bízik' },
        { zh: '{成功|chéng·gōng}', pinyin: 'chénggōng', hu: 'siker; sikerül' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{简历|jiǎn·lì}', pinyin: 'jiǎnlì', hu: 'önéletrajz' },
        { zh: '{工资|gōng·zī}', pinyin: 'gōngzī', hu: 'fizetés, bér' },
        { zh: '{可是|kě·shì}', pinyin: 'kěshì', hu: 'de, azonban' }
      ] }
  ],
  culture: [
    { title: 'Álláskeresés', text: 'A végzős kínai hallgatók tavasszal állásbörzékre ({招聘会|zhāopìnhuì}) járnak, és több tucat önéletrajzot ({简历|jiǎnlì}) küldenek el. Az önéletrajzon szokás fényképet, néha születési helyet és politikai hovatartozást is feltüntetni. Az interjúk gyakran többfordulósak: írásbeli teszt, csoportos megbeszélés, végül személyes beszélgetés.' },
    { title: 'Az udvarias „talán"', text: 'A kínaiak ritkán mondanak egyenesen nemet. A {可能|kěnéng}, a {也许|yěxǔ}, a {我考虑一下|wǒ kǎolǜ yíxià} „majd átgondolom" vagy a {不太方便|bú tài fāngbiàn} „nem igazán alkalmas" sokszor udvarias elutasítást jelent. Érdemes figyelni a hangsúlyra és a helyzetre: nem minden „talán" jelent valódi lehetőséget.' }
  ],
  reading: {
    title: '{好|hǎo}{消息|xiāo·xi}', titleHu: 'Jó hír',
    text: [
      { zh: '{王明|Wáng Míng}{上|shàng}{个|ge}{星期|xīng·qī}{去|qù}{一|yì}{家|jiā}{大|dà}{公司|gōng·sī}{面试|miàn·shì}{了|le}。', hu: 'Wang Ming múlt héten állásinterjún volt egy nagy cégnél.' },
      { zh: '{他|tā}{以为|yǐ·wéi}{自己|zì·jǐ}{说|shuō}{得|de}{不|bù}{好|hǎo}，{他们|tā·men}{不|bú}{会|huì}{选|xuǎn}{他|tā}。', hu: 'Azt hitte, rosszul szerepelt, és nem őt választják.' },
      { zh: '{但是|dàn·shì}{安娜|Ān·nà}{认为|rèn·wéi}{他|tā}{一定|yí·dìng}{会|huì}{成功|chéng·gōng}{的|de}。', hu: 'Anna viszont úgy gondolta, biztosan sikerülni fog.', par: true },
      { zh: '{星期四|xīng·qī·sì}{晚上|wǎn·shang}，{公司|gōng·sī}{终于|zhōng·yú}{给|gěi}{他|tā}{打|dǎ}{了|le}{电话|diàn·huà}。', hu: 'Csütörtök este a cég végre felhívta.' },
      { zh: '{王明|Wáng Míng}{说|shuō}：“{我|wǒ}{相信|xiāng·xìn}{以后|yǐ·hòu}{的|de}{工作|gōng·zuò}{会|huì}{很|hěn}{有|yǒu}{意思|yì·si}{的|de}！”', hu: 'Wang Ming azt mondta: „Biztos vagyok benne, hogy a munkám nagyon érdekes lesz!"', par: true }
    ],
    words: [ { zh: '{自己|zì·jǐ}', hu: 'maga' } ],
    questions: [
      { q: 'Hol volt Wang Ming múlt héten?', a: 'állásinterjún egy nagy cégnél', wrong: ['vizsgán az egyetemen', 'orvosnál a kórházban', 'Annánál a munkahelyén'], why: '{去一家大公司面试了|qù yì jiā dà gōngsī miànshì le}.' },
      { q: 'Mit hitt Wang Ming?', a: 'hogy rosszul szerepelt, és nem választják', wrong: ['hogy biztosan felveszik', 'hogy túl kevés a fizetés', 'hogy nem érdekli a munka'], why: '{他以为自己说得不好|tā yǐwéi zìjǐ shuō de bù hǎo}.' },
      { q: 'Mit gondolt Anna?', a: 'hogy biztosan sikerülni fog', wrong: ['hogy keressen másik munkát', 'hogy várjon még egy évet', 'hogy hívja fel ő a céget'], why: '{安娜认为他一定会成功的|Ān\'nà rènwéi tā yídìng huì chénggōng de}.' },
      { q: 'Mikor hívták fel?', a: 'csütörtök este', wrong: ['hétfő reggel', 'péntek délután', 'szombaton'], why: '{星期四晚上|xīngqīsì wǎnshang}.' }
    ]
  },
  quiz: [
    { q: '„Biztosan felhívnak (meglátod)."', a: '{他们|tā·men}{一定|yí·dìng}{会|huì}{给|gěi}{你|nǐ}{打|dǎ}{电话|diàn·huà}{的|de}。', wrong: ['{他们|tā·men}{会|huì}{一定|yí·dìng}{给|gěi}{你|nǐ}{打|dǎ}{电话|diàn·huà}{了|le}。', '{他们|tā·men}{一定|yí·dìng}{给|gěi}{你|nǐ}{会|huì}{打|dǎ}{电话|diàn·huà}{的|de}。', '{一定|yí·dìng}{他们|tā·men}{的|de}{会|huì}{给|gěi}{你|nǐ}{打|dǎ}{电话|diàn·huà}。'], why: '{一定|yídìng} + {会|huì} + ige + {的|de}.', point: 1 },
    { q: 'Mit jelent: {明天不会下雨的|míngtiān bú huì xià yǔ de}。', a: 'Holnap biztosan nem fog esni.', wrong: ['Holnap nem szabad esnie.', 'Holnap nem tud esni.', 'Tegnap nem esett.'], why: '{不会|bú huì} … {的|de}: megnyugtató jóslat.', point: 1 },
    { q: 'Mit fejez ki a mondatvégi {的|de}: {他会来的|tā huì lái de}?', a: 'meggyőződést, megnyugtatást', wrong: ['birtoklást (az övé)', 'múlt időt (már megtörtént)', 'kérdést (vajon eljön?)'], why: '„Biztosan eljön, ne aggódj."', point: 1 },
    { q: '„Feltétlenül gyere el!"', a: '{你|nǐ}{一定|yí·dìng}{要|yào}{来|lái}！', wrong: ['{你|nǐ}{要|yào}{一定|yí·dìng}{来|lái}{了|le}！', '{一定|yí·dìng}{你|nǐ}{来|lái}{要|yào}！', '{你|nǐ}{来|lái}{一定|yí·dìng}{要|yào}{吗|ma}！'], why: '{一定要|yídìng yào} + ige „mindenképp".', point: 2 },
    { q: 'Mit jelent: {这不一定|zhè bù yídìng}。', a: 'Ez nem biztos.', wrong: ['Ez biztosan így van.', 'Ez nem egyetlen dolog.', 'Ez nem kötelező.'], why: '{不一定|bù yídìng} „nem biztos".', point: 2 },
    { q: 'Melyik a legerősebb meggyőződés?', a: '{肯定|kěn·dìng}', wrong: ['{也许|yě·xǔ}', '{可能|kě·néng}', '{不一定|bù yí·dìng}'], why: '{肯定|kěndìng} „kétségkívül".', point: 2 },
    { q: '„Lehet, hogy még úton van."', a: '{他|tā}{可能|kě·néng}{还|hái}{在|zài}{路|lù}{上|shang}。', wrong: ['{他|tā}{还|hái}{在|zài}{路|lù}{上|shang}{可能|kě·néng}{了|le}{吗|ma}。', '{可能|kě·néng}{他|tā}{在|zài}{还|hái}{路|lù}{上|shang}{吗|ma}。', '{他|tā}{在|zài}{可能|kě·néng}{路|lù}{上|shang}{还|hái}。'], why: '{可能|kěnéng} + ige.', point: 3 },
    { q: 'Melyik lehet melléknév is („lehetséges")?', a: '{可能|kě·néng}', wrong: ['{也许|yě·xǔ}', '{应该|yīng·gāi}', '{以为|yǐ·wéi}'], why: '{这不可能|zhè bù kěnéng} „ez lehetetlen".', point: 3 },
    { q: '„Azt hittem, ma telefonálnak." (de nem)', a: '{我|wǒ}{以为|yǐ·wéi}{他们|tā·men}{今天|jīn·tiān}{会|huì}{打|dǎ}{电话|diàn·huà}。', wrong: ['{我|wǒ}{认为|rèn·wéi}{他们|tā·men}{今天|jīn·tiān}{会|huì}{打|dǎ}{电话|diàn·huà}{了|le}{吗|ma}。', '{我|wǒ}{以为|yǐ·wéi}{今天|jīn·tiān}{他们|tā·men}{打|dǎ}{电话|diàn·huà}{会|huì}。', '{以为|yǐ·wéi}{我|wǒ}{他们|tā·men}{今天|jīn·tiān}{打|dǎ}{电话|diàn·huà}。'], why: 'Téves feltevés: {以为|yǐwéi}.', point: 4 },
    { q: 'Mi a különbség: {认为|rènwéi} · {以为|yǐwéi}?', a: 'úgy vélem · azt hittem (tévesen)', wrong: ['azt hittem (tévesen) · úgy vélem', 'tudom · nem tudom', 'emlékszem · elfelejtettem'], why: 'Az {以为|yǐwéi} téves feltevés.', point: 4 },
    { q: 'Mit jelent: {我认为你是最合适的人|wǒ rènwéi nǐ shì zuì héshì de rén}。', a: 'Szerintem te vagy a legalkalmasabb.', wrong: ['Azt hittem, te vagy a legalkalmasabb.', 'Tudom, hogy nem vagy alkalmas.', 'Kérdezem, ki a legalkalmasabb.'], why: '{认为|rènwéi} „úgy véli".', point: 4 },
    { q: 'Mit jelent: {他应该到了|tā yīnggāi dào le}。', a: 'Valószínűleg már odaért.', wrong: ['Most készül odaérni.', 'Most indul el.', 'Nem fog odaérni.'], why: '{应该|yīnggāi}: becslés.', point: 5 },
    { q: 'Mit jelent?', zh: '{这么|zhè·me}{晚|wǎn}{了|le}，{他们|tā·men}{应该|yīng·gāi}{不|bú}{会|huì}{打|dǎ}{了|le}。', a: 'Ilyen későn valószínűleg már nem hívnak.', wrong: ['Ilyen későn nem szabad telefonálni.', 'Késő van, hívd fel őket!', 'Későn hívtak, de nem vettem fel.'], why: '{应该不会|yīnggāi bú huì} „valószínűleg nem".', point: 5 },
    { q: 'Mit jelent a {面试|miànshì}?', a: 'állásinterjú', wrong: ['vizsga', 'szerződés', 'fizetés'], why: '{去面试|qù miànshì} „interjúra megy".' },
    { q: 'Mit jelent az {经验|jīngyàn}?', a: 'tapasztalat', wrong: ['végzettség', 'fizetés', 'vélemény'], why: '{实习经验|shíxí jīngyàn} „gyakornoki tapasztalat".' },
    { q: 'Mit jelent: {那又怎么样|nà yòu zěnmeyàng}？', a: 'Na és? (Mit számít?)', wrong: ['És aztán mi történt?', 'Hogy vagy most?', 'Milyen volt?'], why: 'Ellenvetés lesöprése.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 14. LECKE — 起来 / 出来 / 下去 átvitt értelemben, 看起来 · 听起来
   ════════════════════════════════════════════════════ */
{
  id: 'l44', no: 44, badge: '14', kicker: 'HSK 3 · 14. lecke', label: 'HSK 3 · 14. lecke',
  title: 'Már emlékszem! — felismerés és folytatás',
  lead: 'Az irányjelölőket átvitt értelemben használod: eszedbe jut valami (想起来), felismersz valakit (看出来), kitalálsz valamit (想出来), elkezdesz valamit (笑起来, 下起雨来), valaminek látszik (看起来很累), és folytatsz valamit (学下去).',
  cando: [
    'Kifejezed, hogy eszedbe jut valami: 想起来 / 想不起来.',
    'Kifejezed a felismerést és a kitalálást: 看出来, 听出来, 想出来.',
    'Egy cselekvés vagy állapot kezdetét jelzed: 笑起来, 下起雨来.',
    'Értékelsz (看起来, 听起来), és folytatást fejezel ki: 说下去, 学下去.'
  ],
  intro: [
    'A metrón valaki Anna nevét mondja — egy nő, akit Anna először nem ismer fel. Aztán eszébe jut: Lele anyukája, akinek a fiát egykor angolra tanította (HSK 2 4. lecke).',
    'Az irányjelölők (HSK 3 2. lecke) nemcsak térbeli mozgást jelölnek. A {起来|qilai}, az {出来|chulai} és a {下去|xiaqu} átvitt értelemben is nagyon gyakori: „eszébe jut", „felismer", „elkezd", „folytat".'
  ],
  dialogue: {
    title: 'Ismerős arc',
    scene: 'A metrón egy nő Anna nevét mondja. Anna először nem ismeri fel.',
    lines: [
      { who: 'Lele anyukája', zh: '{安娜|Ān·nà}！{你|nǐ}{还|hái}{认识|rèn·shi}{我|wǒ}{吗|ma}？', hu: 'Anna! Megismersz még?' },
      { who: 'Anna', zh: '{您|nín}{是|shì}……{对不起|duì·bu·qǐ}，{我|wǒ}{一下子|yí·xià·zi}{想|xiǎng}{不|bu}{起|qǐ}{来|lái}{了|le}。', hu: 'Ön… Elnézést, hirtelen nem jut eszembe.' },
      { who: 'Lele anyukája', zh: '{我|wǒ}{是|shì}{乐乐|Lè·le}{的|de}{妈妈|mā·ma}{啊|a}！{你|nǐ}{以前|yǐ·qián}{教|jiāo}{过|guo}{他|tā}{英语|Yīng·yǔ}。', hu: 'Lele anyukája vagyok! Régebben angolt tanítottál neki.' },
      { who: 'Anna', zh: '{啊|à}，{我|wǒ}{想|xiǎng}{起|qi}{来|lai}{了|le}！{您|nín}{换|huàn}{了|le}{发型|fà·xíng}，{我|wǒ}{没|méi}{看|kàn}{出|chu}{来|lai}。{乐乐|Lè·le}{怎么样|zěn·me·yàng}？', hu: 'Ó, már emlékszem! Más a frizurája, nem ismertem fel. Hogy van Lele?' },
      { who: 'Lele anyukája', zh: '{他|tā}{很|hěn}{好|hǎo}，{英语|Yīng·yǔ}{越来越|yuè lái yuè}{好|hǎo}{了|le}。{他|tā}{一|yì}{说|shuō}{起|qǐ}{你|nǐ}，{就|jiù}{笑|xiào}{起|qi}{来|lai}。', hu: 'Jól van, egyre jobban beszél angolul. Valahányszor szóba hoz, elneveti magát.' },
      { who: 'Anna', zh: '{听|tīng}{起|qi}{来|lai}{他|tā}{很|hěn}{喜欢|xǐ·huan}{学|xué}{英语|Yīng·yǔ}。{您|nín}{一定|yí·dìng}{要|yào}{让|ràng}{他|tā}{学|xué}{下|xia}{去|qu}！', hu: 'Úgy hangzik, nagyon szeret angolul tanulni. Mindenképp hagyja, hogy folytassa!' },
      { who: 'Lele anyukája', zh: '{当然|dāng·rán}！{哎|āi}，{我|wǒ}{到|dào}{站|zhàn}{了|le}。{有|yǒu}{空|kòng}{来|lái}{家|jiā}{里|li}{玩儿|wánr}！', hu: 'Persze! Jaj, itt szállok le. Ha ráérsz, gyere el hozzánk!' }
    ],
    notes: [
      'Az {一下子|yíxiàzi} „hirtelen, egy pillanat alatt"; a {发型|fàxíng} „frizura".',
      'A {说起|shuōqǐ} „szóba hoz, beszél valakiről".',
      'A {到站|dào zhàn} „megérkezik az állomásra"; az {有空|yǒu kòng} „ráér, van ideje" — a {空|kòng} itt 4. tónusú.'
    ]
  },
  points: [
    {
      title: '{想起来|xiǎng qilai}', sub: 'eszébe jut',
      pattern: 'A + {想|xiǎng} + {起来|qi·lai} (+ {了|le}) · {想不起来|xiǎng bu qǐlái}',
      body: 'A {想起来|xiǎng qilai} „eszébe jut, emlékszik (valamire, ami már megvolt)": {我想起来了|wǒ xiǎng qilai le} „már emlékszem!", {我想不起来他的名字|wǒ xiǎng bu qǐlái tā de míngzi} „nem jut eszembe a neve". A lehetőséget kifejező alak (HSK 3 4. lecke) itt nagyon gyakori.',
      more: [
        'Tárggyal: {我想起来一件事|wǒ xiǎng qilai yí jiàn shì} „eszembe jutott valami".'
      ],
      examples: [
        { zh: '{啊|à}，{我|wǒ}{想|xiǎng}{起|qi}{来|lai}{了|le}！', hu: 'Ó, már emlékszem!' },
        { zh: '{对不起|duì·bu·qǐ}，{我|wǒ}{一下子|yí·xià·zi}{想|xiǎng}{不|bu}{起|qǐ}{来|lái}{了|le}。', hu: 'Elnézést, hirtelen nem jut eszembe.' }
      ]
    },
    {
      title: '{看出来|kàn chulai} · {听出来|tīng chulai} · {想出来|xiǎng chulai}', sub: 'felismer, kitalál',
      pattern: 'ige + {出来|chu·lai}',
      body: 'Az {出来|chulai} „elő-, ki-" átvitt értelemben azt jelzi, hogy valami <b>felszínre kerül, kiderül</b>: {看出来|kàn chulai} „észrevesz, felismer (ránézésre)", {听出来|tīng chulai} „felismer (hangjáról)", {想出来|xiǎng chulai} „kitalál (új ötletet)": {我没看出来|wǒ méi kàn chulai} „nem ismertem fel", {我听出来是你了|wǒ tīng chulai shì nǐ le} „felismertelek a hangodról", {他想出来一个好办法|tā xiǎng chulai yí ge hǎo bànfǎ} „kitalált egy jó megoldást".',
      tables: [
        { caption: '{想起来|xiǎng qilai} vagy {想出来|xiǎng chulai}?',
          head: ['Kínaiul', 'Jelentés', 'Példa'],
          rows: [
            ['{想|xiǎng}{起|qi}{来|lai}', 'eszébe jut (ami már megvolt)', '{我|wǒ}{想|xiǎng}{起|qi}{来|lai}{他|tā}{的|de}{名字|míng·zi}{了|le}。'],
            ['{想|xiǎng}{出|chu}{来|lai}', 'kitalál (ami új)', '{我|wǒ}{想|xiǎng}{出|chu}{来|lai}{一|yí}{个|ge}{办法|bàn·fǎ}。']
          ] }
      ],
      examples: [
        { zh: '{您|nín}{换|huàn}{了|le}{发型|fà·xíng}，{我|wǒ}{没|méi}{看|kàn}{出|chu}{来|lai}。', hu: 'Más a frizurája, nem ismertem fel.' },
        { zh: '{我|wǒ}{一|yì}{听|tīng}{就|jiù}{听|tīng}{出|chu}{来|lai}{是|shì}{你|nǐ}{了|le}。', hu: 'Ahogy meghallottam, rögtön tudtam, hogy te vagy.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{想|xiǎng}{出|chu}{来|lai}{他|tā}{的|de}{名字|míng·zi}{了|le}。（= eszembe jutott）', good: '{我|wǒ}{想|xiǎng}{起|qi}{来|lai}{他|tā}{的|de}{名字|míng·zi}{了|le}。', why: 'Ami már megvolt, az „eszébe jut": {想起来|xiǎng qilai}.' }
      ]
    },
    {
      title: 'ige / mn. + {起来|qilai}', sub: 'elkezd, elkezdődik',
      pattern: 'ige / mn. + {起来|qi·lai} · ige + {起|qi} + tárgy + {来|lai}',
      body: 'A {起来|qilai} azt is jelzi, hogy egy cselekvés vagy állapot <b>elkezdődik</b>: {他笑起来了|tā xiào qilai le} „nevetni kezdett", {孩子哭起来了|háizi kū qilai le} „a gyerek sírni kezdett", {天冷起来了|tiān lěng qilai le} „kezd hideg lenni". Ha tárgy is van, az a {起|qi} és a {来|lai} <b>közé</b> kerül: {下起雨来了|xià qi yǔ lai le} „esni kezdett", {唱起歌来|chàng qi gē lai} „dalra fakadt".',
      examples: [
        { zh: '{他|tā}{一|yì}{说|shuō}{起|qǐ}{你|nǐ}，{就|jiù}{笑|xiào}{起|qi}{来|lai}。', hu: 'Valahányszor szóba hoz, elneveti magát.' },
        { zh: '{我们|wǒ·men}{刚|gāng}{出|chū}{门|mén}，{就|jiù}{下|xià}{起|qi}{雨|yǔ}{来|lai}{了|le}。', hu: 'Alig léptünk ki, máris esni kezdett.' }
      ],
      mistakes: [
        { bad: '{下|xià}{雨|yǔ}{起|qi}{来|lai}{了|le}。', good: '{下|xià}{起|qi}{雨|yǔ}{来|lai}{了|le}。', why: 'A tárgy a {起|qi} és a {来|lai} közé kerül.' }
      ]
    },
    {
      title: '{看起来|kàn qilai} · {听起来|tīng qilai}', sub: 'úgy néz ki, úgy hangzik',
      pattern: '{看|kàn} / {听|tīng} / {说|shuō} / {做|zuò} + {起来|qi·lai} + értékelés',
      body: 'Az érzékelő igék + {起来|qilai} <b>benyomást</b> fejeznek ki: {他看起来很累|tā kàn qilai hěn lèi} „fáradtnak látszik", {听起来他很喜欢学英语|tīng qilai tā hěn xǐhuan xué Yīngyǔ} „úgy hangzik, nagyon szeret angolul tanulni", {这个菜吃起来有点儿辣|zhège cài chī qilai yǒudiǎnr là} „ez az étel kicsit csípősnek tűnik (evés közben)". Közismert mondás: {说起来容易，做起来难|shuō qilai róngyì, zuò qilai nán} „könnyű mondani, nehéz megcsinálni".',
      examples: [
        { zh: '{听|tīng}{起|qi}{来|lai}{他|tā}{很|hěn}{喜欢|xǐ·huan}{学|xué}{英语|Yīng·yǔ}。', hu: 'Úgy hangzik, nagyon szeret angolul tanulni.' },
        { zh: '{你|nǐ}{看|kàn}{起|qi}{来|lai}{有|yǒu}{点儿|diǎnr}{累|lèi}。', hu: 'Kicsit fáradtnak látszol.' },
        { zh: '{说|shuō}{起|qi}{来|lai}{容易|róng·yì}，{做|zuò}{起|qi}{来|lai}{难|nán}。', hu: 'Könnyű mondani, nehéz megcsinálni.' }
      ]
    },
    {
      title: 'ige + {下去|xiaqu}', sub: 'folytat, tovább',
      pattern: 'A + ige + {下去|xia·qu}',
      body: 'A {下去|xiaqu} „le, tovább" átvitt értelemben a cselekvés <b>folytatását</b> jelzi: {说下去|shuō xiaqu} „mondd tovább", {学下去|xué xiaqu} „tanul tovább", {等下去|děng xiaqu} „vár tovább". Lehetőséggel: {我听不下去了|wǒ tīng bu xiàqù le} „nem bírom tovább hallgatni".',
      examples: [
        { zh: '{您|nín}{一定|yí·dìng}{要|yào}{让|ràng}{他|tā}{学|xué}{下|xia}{去|qu}！', hu: 'Mindenképp hagyja, hogy folytassa a tanulást!' },
        { zh: '{你|nǐ}{说|shuō}{下|xia}{去|qu}，{我|wǒ}{听|tīng}{着|zhe}{呢|ne}。', hu: 'Mondd csak tovább, figyelek.' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{说|shuō}{起|qi}{来|lai}！（= folytasd）', good: '{你|nǐ}{说|shuō}{下|xia}{去|qu}！', why: 'Folytatásra {下去|xiaqu} való; a {起来|qilai} kezdetet jelöl.' }
      ]
    }
  ],
  phrases: [
    { zh: '{我|wǒ}{想|xiǎng}{起|qi}{来|lai}{了|le}！', hu: 'Már emlékszem!' },
    { zh: '{我|wǒ}{想|xiǎng}{不|bu}{起|qǐ}{来|lái}{了|le}。', hu: 'Nem jut eszembe.' },
    { zh: '{听|tīng}{起|qi}{来|lai}{不|bú}{错|cuò}。', hu: 'Jól hangzik.' },
    { zh: '{有|yǒu}{空|kòng}{来|lái}{玩儿|wánr}！', hu: 'Ha ráérsz, gyere el!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{一下子|yí·xià·zi}', pinyin: 'yíxiàzi', hu: 'hirtelen, egyszerre' },
        { zh: '{发型|fà·xíng}', pinyin: 'fàxíng', hu: 'frizura' },
        { zh: '{哭|kū}', pinyin: 'kū', hu: 'sír' },
        { zh: '{笑|xiào}', pinyin: 'xiào', hu: 'nevet, mosolyog' },
        { zh: '{容易|róng·yì}', pinyin: 'róngyì', hu: 'könnyű, egyszerű' },
        { zh: '{难|nán}', pinyin: 'nán', hu: 'nehéz (bonyolult)' },
        { zh: '{空|kòng}', pinyin: 'kòng', hu: 'szabadidő' },
        { zh: '{站|zhàn}', pinyin: 'zhàn', hu: 'állomás, megálló' },
        { zh: '{名字|míng·zi}', pinyin: 'míngzi', hu: 'név' },
        { zh: '{办法|bàn·fǎ}', pinyin: 'bànfǎ', hu: 'megoldás, mód' },
        { zh: '{变|biàn}', pinyin: 'biàn', hu: 'változik' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{说起|shuō·qǐ}', pinyin: 'shuōqǐ', hu: 'szóba hoz' },
        { zh: '{半天|bàn·tiān}', pinyin: 'bàntiān', hu: 'hosszú ideig (fél nap)' },
        { zh: '{认出来|rèn chu·lai}', pinyin: 'rèn chulai', hu: 'felismer' }
      ] }
  ],
  culture: [
    { title: '„Semmit sem változtál!"', text: 'Ha régi ismerőssel találkozol Kínában, kedves bók ezt mondani: {你一点儿都没变|nǐ yìdiǎnr dōu méi biàn} „semmit sem változtál". Ha nem jut eszedbe a neve, udvarias megoldás a beosztását vagy a kapcsolatotokat emlegetni: „Lele anyukája", „Wang tanár úr". A kínaiak egymás közt is gyakran így szólítják egymást.' },
    { title: 'A metrón', text: 'A pekingi metróban minden állomás előtt kínaiul és angolul is bemondják: {下一站|xià yí zhàn} … „következő állomás: …". A kocsikban kijelzők mutatják, melyik oldalon nyílik az ajtó. Csúcsidőben nagy a tömeg, de az idősebbeknek, terhes nőknek mindig átadják a helyet.' }
  ],
  reading: {
    title: '{在|zài}{地铁|dì·tiě}{上|shang}', titleHu: 'A metrón',
    text: [
      { zh: '{今天|jīn·tiān}{在|zài}{地铁|dì·tiě}{上|shang}，{一|yí}{个|ge}{女|nǚ}{的|de}{叫|jiào}{了|le}{我|wǒ}{的|de}{名字|míng·zi}。', hu: 'Ma a metrón egy nő a nevemen szólított.' },
      { zh: '{我|wǒ}{看|kàn}{了|le}{她|tā}{半天|bàn·tiān}，{也|yě}{没|méi}{认|rèn}{出|chu}{来|lai}{她|tā}{是|shì}{谁|shéi}。', hu: 'Sokáig néztem, de nem ismertem fel, ki az.' },
      { zh: '{她|tā}{说|shuō}{她|tā}{是|shì}{乐乐|Lè·le}{的|de}{妈妈|mā·ma}，{我|wǒ}{这|zhè}{才|cái}{想|xiǎng}{起|qi}{来|lai}。', hu: 'Azt mondta, Lele anyukája — csak ekkor jutott eszembe.', par: true },
      { zh: '{她|tā}{说|shuō}{乐乐|Lè·le}{现在|xiàn·zài}{英语|Yīng·yǔ}{说|shuō}{得|de}{很|hěn}{好|hǎo}，{我|wǒ}{听|tīng}{了|le}{高兴|gāo·xìng}{得|de}{笑|xiào}{了|le}{起|qi}{来|lai}。', hu: 'Elmesélte, hogy Lele most már nagyon jól beszél angolul — örömömben elnevettem magam.' },
      { zh: '{看|kàn}{起|qi}{来|lai}，{教|jiāo}{孩子|hái·zi}{真|zhēn}{是|shì}{一|yí}{件|jiàn}{很|hěn}{有|yǒu}{意思|yì·si}{的|de}{事|shì}。', hu: 'Úgy tűnik, gyereket tanítani igazán érdekes dolog.', par: true }
    ],
    words: [ { zh: '{女的|nǚ·de}', hu: 'nő (beszélt nyelvi)' } ],
    questions: [
      { q: 'Ki szólította meg Annát a metrón?', a: 'Lele anyukája', wrong: ['Zhang tanárnő', 'Xiao Yu', 'egy idegen turista'], why: '{她是乐乐的妈妈|tā shì Lèle de māma}.' },
      { q: 'Felismerte azonnal?', a: 'nem, sokáig nem ismerte fel', wrong: ['igen, rögtön', 'igen, a hangjáról', 'nem, és később sem jutott eszébe'], why: '{看了她半天，也没认出来|kànle tā bàntiān, yě méi rèn chulai}.' },
      { q: 'Mikor jutott eszébe?', a: 'amikor a nő megmondta, ki ő', wrong: ['amikor leszállt a metróról', 'amikor meglátta Lelét', 'másnap reggel'], why: '{我这才想起来|wǒ zhè cái xiǎng qilai}.' },
      { q: 'Miért nevette el magát Anna?', a: 'örült, hogy Lele jól beszél angolul', wrong: ['vicces volt a nő frizurája', 'eszébe jutott egy vicc', 'elkésett a munkából'], why: '{我听了高兴得笑了起来|wǒ tīngle gāoxìng de xiàole qilai}.' }
    ]
  },
  quiz: [
    { q: '„Már emlékszem!" (eszembe jutott)', a: '{我|wǒ}{想|xiǎng}{起|qi}{来|lai}{了|le}！', wrong: ['{我|wǒ}{想|xiǎng}{出|chu}{来|lai}{了|le}{吗|ma}！', '{我|wǒ}{起|qǐ}{来|lai}{想|xiǎng}{了|le}！', '{我|wǒ}{想|xiǎng}{下|xia}{去|qu}{了|le}！'], why: '{想起来|xiǎng qilai} „eszébe jut".', point: 1 },
    { q: 'Mit jelent: {我想不起来他的名字|wǒ xiǎng bu qǐlái tā de míngzi}。', a: 'Nem jut eszembe a neve.', wrong: ['Nem akarom megmondani a nevét.', 'Nem tetszik a neve.', 'Kitaláltam a nevét.'], why: '{想不起来|xiǎng bu qǐlái} „nem jut eszébe".', point: 1 },
    { q: 'Mi a különbség: {想起来|xiǎng qilai} · {想出来|xiǎng chulai}?', a: 'eszébe jut (ami megvolt) · kitalál (újat)', wrong: ['kitalál (újat) · eszébe jut (ami megvolt)', 'elfelejt · megjegyez', 'felkel · kimegy'], why: '{起来|qilai}: felidéz · {出来|chulai}: előhoz.', point: 2 },
    { q: '„Nem ismertem fel." (ránézésre)', a: '{我|wǒ}{没|méi}{看|kàn}{出|chu}{来|lai}。', wrong: ['{我|wǒ}{没|méi}{看|kàn}{起|qi}{来|lai}。', '{我|wǒ}{没|méi}{看|kàn}{下|xia}{去|qu}。', '{我|wǒ}{没|méi}{出|chū}{来|lai}{看|kàn}。'], why: '{看出来|kàn chulai} „felismer".', point: 2 },
    { q: 'Mit jelent: {我听出来是你了|wǒ tīng chulai shì nǐ le}。', a: 'Felismertelek a hangodról.', wrong: ['Hallottam, hogy kiabálsz.', 'Nem hallottalak.', 'Kimentél, amikor hallottalak.'], why: '{听出来|tīng chulai} „hangjáról felismer".', point: 2 },
    { q: 'Mit jelent: {他想出来一个好办法|tā xiǎng chulai yí ge hǎo bànfǎ}。', a: 'Kitalált egy jó megoldást.', wrong: ['Eszébe jutott egy régi megoldás.', 'Nem talált megoldást.', 'Kiment megoldást keresni.'], why: '{想出来|xiǎng chulai} „kitalál".', point: 2 },
    { q: 'Mit jelent: {孩子笑起来了|háizi xiào qilai le}。', a: 'A gyerek nevetni kezdett.', wrong: ['A gyerek abbahagyta a nevetést.', 'A gyerek felállt és nevetett.', 'A gyerek kinevetett valakit.'], why: '{起来|qilai}: kezdet.', point: 3 },
    { q: '„Esni kezdett."', a: '{下|xià}{起|qi}{雨|yǔ}{来|lai}{了|le}。', wrong: ['{下|xià}{雨|yǔ}{起|qi}{来|lai}{了|le}。', '{起|qǐ}{来|lai}{下|xià}{雨|yǔ}{了|le}。', '{下|xià}{起|qi}{来|lai}{雨|yǔ}{了|le}{吗|ma}。'], why: 'A tárgy a {起|qi} és a {来|lai} közé kerül.', point: 3 },
    { q: 'Hová kerül a tárgy a „kezd" jelentésű {起来|qilai} mellett?', a: 'a {起|qi} és a {来|lai} közé', wrong: ['a {来|lai} után', 'az ige elé', 'a mondat elejére'], why: '{唱起歌来|chàng qi gē lai}.', point: 3 },
    { q: '„Úgy hangzik, nagyon szeret tanulni."', a: '{听|tīng}{起|qi}{来|lai}{他|tā}{很|hěn}{喜欢|xǐ·huan}{学习|xué·xí}。', wrong: ['{听|tīng}{出|chu}{来|lai}{他|tā}{很|hěn}{喜欢|xǐ·huan}{学习|xué·xí}{吗|ma}。', '{他|tā}{很|hěn}{喜欢|xǐ·huan}{听|tīng}{起|qi}{学习|xué·xí}{来|lai}。', '{听|tīng}{下|xia}{去|qu}{他|tā}{喜欢|xǐ·huan}{学习|xué·xí}。'], why: '{听起来|tīng qilai} „úgy hangzik".', point: 4 },
    { q: 'Mit jelent: {说起来容易，做起来难|shuō qilai róngyì, zuò qilai nán}。', a: 'Könnyű mondani, nehéz megcsinálni.', wrong: ['Könnyű megcsinálni, nehéz elmondani.', 'Ha beszélsz, könnyebb dolgozni.', 'Kezdj bele, aztán könnyű lesz.'], why: 'Ige + {起来|qilai}: benyomás.', point: 4 },
    { q: 'Mit jelent: {他看起来很累|tā kàn qilai hěn lèi}。', a: 'Fáradtnak látszik.', wrong: ['Fáradtan néz valamit.', 'Fáradt, ezért nem néz tévét.', 'Felállt, mert fáradt.'], why: '{看起来|kàn qilai} „úgy néz ki".', point: 4 },
    { q: '„Folytasd (mondd tovább)!"', a: '{你|nǐ}{说|shuō}{下|xia}{去|qu}！', wrong: ['{你|nǐ}{说|shuō}{起|qi}{来|lai}！', '{你|nǐ}{下|xià}{去|qu}{说|shuō}！', '{你|nǐ}{说|shuō}{出|chu}{去|qu}{了|le}！'], why: '{下去|xiaqu}: folytatás.', point: 5 },
    { q: 'Mit jelent: {你一定要让他学下去|nǐ yídìng yào ràng tā xué xiaqu}。', a: 'Mindenképp hagyd, hogy tovább tanuljon.', wrong: ['Mindenképp hagyd abba vele a tanulást.', 'Mindenképp küldd le tanulni.', 'Mindenképp tanulj vele együtt.'], why: '{学下去|xué xiaqu} „tovább tanul".', point: 5 },
    { q: 'Mit jelent az {一下子|yíxiàzi}?', a: 'hirtelen, egy csapásra', wrong: ['egy kicsit később', 'lassanként', 'egyszer sem'], why: '{一下子想不起来|yíxiàzi xiǎng bu qǐlái} „hirtelen nem jut eszébe".' },
    { q: 'Mit jelent: {有空来家里玩儿|yǒu kòng lái jiā li wánr}！', a: 'Ha ráérsz, gyere el hozzánk!', wrong: ['Ha üres a lakás, gyere el!', 'Ne gyere, nincs hely!', 'Játsszunk a parkban!'], why: '{有空|yǒu kòng} „ráér".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 15. LECKE — 被: cselekvővel és nélküle, 叫 / 让, tagadás, passzív 被 nélkül
   ════════════════════════════════════════════════════ */
{
  id: 'l45', no: 45, badge: '15', kicker: 'HSK 3 · 15. lecke', label: 'HSK 3 · 15. lecke',
  title: 'Ellopták a biciklimet! — a szenvedő szerkezet',
  lead: 'Elmondod, mi történt veled vagy a holmiddal: ellopták (被人偷了), eláztatta az eső (被雨淋湿了), megszidtak (被老师批评了) — és mikor nem kell ehhez 被 (作业写完了).',
  cando: [
    'Szenvedő mondatot alkotsz: A + 被 + cselekvő + ige + kiegészítő.',
    'Cselekvő nélkül is: 被偷了, 被选上了.',
    'Beszélt nyelvi formát használsz: 叫 / 让 + cselekvő.',
    'Helyesen tagadsz (没被, 别被), és felismered a 被 nélküli passzív mondatot.'
  ],
  intro: [
    'David szerencsétlen napot fog ki: ellopják a biciklijét, eláztatja az eső, és órán is megszidják. Wang Ming vigasztalja — és kölcsönadja a régi biciklijét.',
    'A {被|bèi} szerkezettel azt mondod el, mi <b>történt</b> valakivel vagy valamivel: a mondat alanya az elszenvedő, a cselekvő a {被|bèi} után jön. A {把|bǎ} (HSK 3 8–9. lecke) „tükörképe": {小偷把车偷了|xiǎotōu bǎ chē tōu le} — {车被小偷偷了|chē bèi xiǎotōu tōu le}.'
  ],
  dialogue: {
    title: 'Pech',
    scene: 'David bosszúsan, gyalog érkezik a menzára, ahol Wang Ming vár rá.',
    lines: [
      { who: 'Wang Ming', zh: '{大卫|Dà·wèi}，{你|nǐ}{怎么|zěn·me}{走|zǒu}{着|zhe}{来|lái}{了|le}？{你|nǐ}{的|de}{自行车|zì·xíng·chē}{呢|ne}？', hu: 'David, miért gyalog jöttél? Hol a biciklid?' },
      { who: 'David', zh: '{别|bié}{提|tí}{了|le}，{我|wǒ}{的|de}{自行车|zì·xíng·chē}{被|bèi}{人|rén}{偷|tōu}{了|le}！', hu: 'Ne is mondd, ellopták a biciklimet!' },
      { who: 'Wang Ming', zh: '{什么|shén·me}？{在|zài}{哪儿|nǎr}{被|bèi}{偷|tōu}{的|de}？', hu: 'Micsoda? Hol lopták el?' },
      { who: 'David', zh: '{就|jiù}{在|zài}{宿舍|sù·shè}{楼|lóu}{下|xià}。{而且|ér·qiě}{走|zǒu}{过|guo}{来|lai}{的|de}{时候|shí·hou}，{我|wǒ}{的|de}{衣服|yī·fu}{也|yě}{被|bèi}{雨|yǔ}{淋|lín}{湿|shī}{了|le}。', hu: 'Épp a kollégium előtt. Ráadásul idefelé jövet a ruhámat is eláztatta az eső.' },
      { who: 'Wang Ming', zh: '{真|zhēn}{倒霉|dǎo méi}！{你|nǐ}{报|bào}{警|jǐng}{了|le}{吗|ma}？', hu: 'Micsoda pech! Szóltál a rendőrségnek?' },
      { who: 'David', zh: '{报|bào}{了|le}，{但是|dàn·shì}{警察|jǐng·chá}{说|shuō}{不|bù}{一定|yí·dìng}{找|zhǎo}{得|de}{回|huí}{来|lái}。', hu: 'Igen, de a rendőr azt mondta, nem biztos, hogy megkerül.' },
      { who: 'Wang Ming', zh: '{别|bié}{难过|nán·guò}{了|le}。{我|wǒ}{的|de}{旧|jiù}{自行车|zì·xíng·chē}{没|méi}{被|bèi}{人|rén}{骑|qí}{走|zǒu}，{先|xiān}{借|jiè}{给|gěi}{你|nǐ}{用|yòng}{吧|ba}！', hu: 'Ne búsulj! Az én régi biciklimet senki nem vitte el — addig kölcsönadom.' }
    ],
    notes: [
      'A {偷|tōu} „lop", a {小偷|xiǎotōu} „tolvaj"; a {淋湿|lín shī} „eláztat (eső)".',
      'A {倒霉|dǎoméi} „pechje van, balszerencsés"; a {报警|bào jǐng} „rendőrt hív", a {警察|jǐngchá} „rendőr".',
      'A {难过|nánguò} „szomorú, búsul", a {旧|jiù} „régi, használt", a {借|jiè} „kölcsönad, kölcsönkér".'
    ]
  },
  points: [
    {
      title: 'A + {被|bèi} + cselekvő + ige + …', sub: 'a szenvedő mondat',
      pattern: 'elszenvedő + {被|bèi} + cselekvő + ige + kiegészítő / {了|le}',
      body: 'A {被|bèi}-mondatban az alany az, akivel / amivel <b>történik</b> valami; a cselekvő a {被|bèi} után áll: {我的自行车被人偷了|wǒ de zìxíngchē bèi rén tōu le} „ellopták a biciklimet (valaki ellopta)", {衣服被雨淋湿了|yīfu bèi yǔ lín shī le} „a ruhát eláztatta az eső". A {把|bǎ}-hoz hasonlóan az ige nem állhat egyedül: utána {了|le}, kiegészítő vagy irányjelölő jön.',
      more: [
        'Hagyományosan főleg <b>kellemetlen</b> eseményekre használták (lopás, baleset, szidás); ma semleges híradásban is gyakori: {他被选为班长|tā bèi xuǎn wéi bānzhǎng} „osztályelnöknek választották".'
      ],
      examples: [
        { zh: '{我|wǒ}{的|de}{自行车|zì·xíng·chē}{被|bèi}{人|rén}{偷|tōu}{了|le}。', hu: 'Ellopták a biciklimet.' },
        { zh: '{我|wǒ}{的|de}{衣服|yī·fu}{被|bèi}{雨|yǔ}{淋|lín}{湿|shī}{了|le}。', hu: 'Eláztatta az eső a ruhámat.' },
        { zh: '{他|tā}{被|bèi}{老师|lǎo·shī}{批评|pī·píng}{了|le}。', hu: 'Megszidta a tanár.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{的|de}{自行车|zì·xíng·chē}{被|bèi}{偷|tōu}{人|rén}{了|le}。', good: '{我|wǒ}{的|de}{自行车|zì·xíng·chē}{被|bèi}{人|rén}{偷|tōu}{了|le}。', why: 'A cselekvő közvetlenül a {被|bèi} után, az ige előtt áll.' }
      ]
    },
    {
      title: '{被|bèi} cselekvő nélkül', sub: 'ellopták, kiválasztották',
      pattern: 'elszenvedő + {被|bèi} + ige + …',
      body: 'Ha a cselekvő ismeretlen vagy nem fontos, el is maradhat: {我的自行车被偷了|wǒ de zìxíngchē bèi tōu le} „ellopták a biciklimet", {他被选上了|tā bèi xuǎnshang le} „kiválasztották", {钱包被找到了|qiánbāo bèi zhǎodào le} „megtalálták a pénztárcát". A magyar ilyenkor általános alanyú mondatot használ („ellopták").',
      examples: [
        { zh: '{在|zài}{哪儿|nǎr}{被|bèi}{偷|tōu}{的|de}？', hu: 'Hol lopták el?' },
        { zh: '{王明|Wáng Míng}{被|bèi}{那|nà}{家|jiā}{公司|gōng·sī}{选|xuǎn}{上|shang}{了|le}。', hu: 'Wang Minget kiválasztotta az a cég.' }
      ]
    },
    {
      title: '{叫|jiào} · {让|ràng}', sub: 'beszélt nyelvi szenvedő',
      pattern: 'elszenvedő + {叫|jiào} / {让|ràng} + cselekvő + ige + …',
      body: 'Beszédben a {被|bèi} helyett gyakran {叫|jiào} vagy {让|ràng} áll: {我的蛋糕让弟弟吃了|wǒ de dàngāo ràng dìdi chī le} „a tortámat megette az öcsém", {衣服叫雨淋湿了|yīfu jiào yǔ lín shī le}. 🔴 Utánuk a cselekvőnek <b>mindig</b> ott kell lennie: *{车叫偷了|chē jiào tōu le} hibás, de {车被偷了|chē bèi tōu le} helyes.',
      more: [
        'A {让|ràng} itt nem „hagy, kér" (HSK 2 8. lecke), hanem a szenvedő szerkezet jele — a helyzetből derül ki.'
      ],
      examples: [
        { zh: '{我|wǒ}{的|de}{蛋糕|dàn·gāo}{让|ràng}{弟弟|dì·di}{吃|chī}{了|le}。', hu: 'A tortámat megette az öcsém.' },
        { zh: '{我|wǒ}{的|de}{伞|sǎn}{叫|jiào}{人|rén}{拿|ná}{走|zǒu}{了|le}。', hu: 'Valaki elvitte az esernyőmet.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{的|de}{车|chē}{叫|jiào}{偷|tōu}{了|le}。', good: '{我|wǒ}{的|de}{车|chē}{叫|jiào}{人|rén}{偷|tōu}{了|le}。', why: 'A {叫|jiào} / {让|ràng} után ki kell tenni a cselekvőt.' }
      ]
    },
    {
      title: 'Tagadás és segédige', sub: 'a tagadás helye',
      pattern: 'elszenvedő + {没|méi} / {别|bié} / {不会|bú huì} + {被|bèi} + (cselekvő) + ige …',
      body: 'Ahogy a {把|bǎ}-nál, a tagadás és a segédige itt is a {被|bèi} <b>elé</b> kerül: {我的自行车没被偷|wǒ de zìxíngchē méi bèi tōu} „a biciklimet nem lopták el", {你别被他骗了|nǐ bié bèi tā piàn le} „vigyázz, nehogy becsapjon", {这件事不会被人知道的|zhè jiàn shì bú huì bèi rén zhīdào de} „ez senkinek nem fog kiderülni".',
      more: [
        'Tagadásban a mondat végéről eltűnik a {了|le}: {没被偷|méi bèi tōu}, nem *{没被偷了|méi bèi tōu le}.'
      ],
      examples: [
        { zh: '{我|wǒ}{的|de}{旧|jiù}{自行车|zì·xíng·chē}{没|méi}{被|bèi}{人|rén}{骑|qí}{走|zǒu}。', hu: 'Az én régi biciklimet senki nem vitte el.' },
        { zh: '{你|nǐ}{别|bié}{被|bèi}{他|tā}{骗|piàn}{了|le}。', hu: 'Vigyázz, nehogy becsapjon.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{的|de}{车|chē}{被|bèi}{人|rén}{没|méi}{偷|tōu}。', good: '{我|wǒ}{的|de}{车|chē}{没|méi}{被|bèi}{人|rén}{偷|tōu}。', why: 'A tagadás a {被|bèi} elé kerül.' }
      ]
    },
    {
      title: 'Passzív {被|bèi} nélkül', sub: 'a lecke kész, az étel elkészült',
      pattern: 'dolog (téma) + ige + kiegészítő / {了|le}',
      body: 'Kínaiul nagyon gyakori, hogy a dolog egyszerűen a mondat elejére kerül, és {被|bèi} nélkül is <b>szenvedő értelmű</b>: {作业写完了|zuòyè xiěwán le} „a lecke kész (meg van írva)", {饭做好了|fàn zuòhǎo le} „kész az étel", {信寄出去了|xìn jì chuqu le} „a levelet elküldték". A {被|bèi}-t inkább akkor használják, ha a cselekvőt is meg akarják nevezni, vagy ha kellemetlen dologról van szó.',
      examples: [
        { zh: '{作业|zuò·yè}{写|xiě}{完|wán}{了|le}{吗|ma}？', hu: 'Kész a lecke?' },
        { zh: '{饭|fàn}{做|zuò}{好|hǎo}{了|le}，{快|kuài}{来|lái}{吃|chī}{吧|ba}！', hu: 'Kész az étel, gyertek enni!' }
      ],
      mistakes: [
        { bad: '{饭|fàn}{被|bèi}{做|zuò}{好|hǎo}{了|le}。', good: '{饭|fàn}{做|zuò}{好|hǎo}{了|le}。', why: 'Hétköznapi, semleges eseményre {被|bèi} nélkül természetes.' }
      ]
    }
  ],
  phrases: [
    { zh: '{真|zhēn}{倒霉|dǎo méi}！', hu: 'Micsoda pech!' },
    { zh: '{别|bié}{难过|nán·guò}{了|le}。', hu: 'Ne búsulj.' },
    { zh: '{我|wǒ}{的|de}{钱包|qián·bāo}{被|bèi}{偷|tōu}{了|le}。', hu: 'Ellopták a pénztárcámat.' },
    { zh: '{借|jiè}{给|gěi}{你|nǐ}{用|yòng}{吧|ba}。', hu: 'Kölcsönadom.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{被|bèi}', pinyin: 'bèi', hu: 'a szenvedő szerkezet szava' },
        { zh: '{偷|tōu}', pinyin: 'tōu', hu: 'lop' },
        { zh: '{淋|lín}', pinyin: 'lín', hu: 'ráönt, ráesik (eső)' },
        { zh: '{湿|shī}', pinyin: 'shī', hu: 'nedves, vizes' },
        { zh: '{倒霉|dǎo méi}', pinyin: 'dǎoméi', hu: 'balszerencsés' },
        { zh: '{警察|jǐng·chá}', pinyin: 'jǐngchá', hu: 'rendőr' },
        { zh: '{难过|nán·guò}', pinyin: 'nánguò', hu: 'szomorú, búsul' },
        { zh: '{旧|jiù}', pinyin: 'jiù', hu: 'régi, használt' },
        { zh: '{借|jiè}', pinyin: 'jiè', hu: 'kölcsönad, kölcsönkér' },
        { zh: '{骗|piàn}', pinyin: 'piàn', hu: 'becsap' },
        { zh: '{批评|pī·píng}', pinyin: 'pīpíng', hu: 'bírál, megszid' },
        { zh: '{蛋糕|dàn·gāo}', pinyin: 'dàngāo', hu: 'torta, sütemény' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{报警|bào jǐng}', pinyin: 'bào jǐng', hu: 'rendőrt hív' },
        { zh: '{钱包|qián·bāo}', pinyin: 'qiánbāo', hu: 'pénztárca' },
        { zh: '{寄|jì}', pinyin: 'jì', hu: 'postán küld' },
        { zh: '{只好|zhǐ·hǎo}', pinyin: 'zhǐhǎo', hu: 'kénytelen' }
      ] }
  ],
  culture: [
    { title: 'Biciklik és tolvajok', text: 'Egykor Kína a „biciklik országa" volt, és a biciklilopás mindennapos bosszúság. A közösségi biciklik elterjedése óta a saját bicikli kevésbé gyakori, és a lopás is ritkább. Ma a kamerák a legtöbb utcát figyelik, ezért a rendőrség sokszor gyorsan előkeríti az eltűnt holmit.' },
    { title: 'Kölcsönkérés', text: 'Barátok között Kínában természetes egymásnak kölcsönadni: biciklit, könyvet, esernyőt, akár pénzt is. Íratlan szabály, hogy a kölcsönkapott dolgot gyorsan és jó állapotban kell visszaadni ({有借有还|yǒu jiè yǒu huán} „ha kérsz, adj is vissza"), mert a megbízhatóság a barátság alapja.' }
  ],
  reading: {
    title: '{倒霉|dǎo méi}{的|de}{一|yì}{天|tiān}', titleHu: 'Egy balszerencsés nap',
    text: [
      { zh: '{昨天|zuó·tiān}{是|shì}{大卫|Dà·wèi}{最|zuì}{倒霉|dǎo méi}{的|de}{一|yì}{天|tiān}。', hu: 'Tegnap volt David legszerencsétlenebb napja.' },
      { zh: '{早上|zǎo·shang}{他|tā}{的|de}{自行车|zì·xíng·chē}{在|zài}{宿舍|sù·shè}{楼|lóu}{下|xià}{被|bèi}{人|rén}{偷|tōu}{了|le}。', hu: 'Reggel a kollégium előtt ellopták a biciklijét.' },
      { zh: '{他|tā}{只好|zhǐ·hǎo}{走|zǒu}{着|zhe}{去|qù}{上|shàng}{课|kè}，{路|lù}{上|shang}{衣服|yī·fu}{又|yòu}{被|bèi}{雨|yǔ}{淋|lín}{湿|shī}{了|le}。', hu: 'Kénytelen volt gyalog menni órára, útközben pedig még az eső is eláztatta.', par: true },
      { zh: '{上|shàng}{课|kè}{的|de}{时候|shí·hou}，{他|tā}{的|de}{手机|shǒu·jī}{响|xiǎng}{了|le}，{他|tā}{被|bèi}{老师|lǎo·shī}{批评|pī·píng}{了|le}{一|yí}{顿|dùn}。', hu: 'Órán megszólalt a telefonja, és jól megszidta a tanár.' },
      { zh: '{晚上|wǎn·shang}{王明|Wáng Míng}{把|bǎ}{自己|zì·jǐ}{的|de}{旧|jiù}{自行车|zì·xíng·chē}{借|jiè}{给|gěi}{了|le}{他|tā}，{他|tā}{这|zhè}{才|cái}{高兴|gāo·xìng}{起|qi}{来|lai}。', hu: 'Este Wang Ming kölcsönadta neki a régi biciklijét — csak ettől derült fel.', par: true }
    ],
    words: [ { zh: '{响|xiǎng}', hu: 'megszólal (hang)' }, { zh: '{只好|zhǐ·hǎo}', hu: 'kénytelen' } ],
    questions: [
      { q: 'Hol lopták el David biciklijét?', a: 'a kollégium előtt', wrong: ['az egyetem kapujánál', 'a metróállomásnál', 'a bolt előtt'], why: '{在宿舍楼下被人偷了|zài sùshè lóuxià bèi rén tōu le}.' },
      { q: 'Mi történt vele útközben?', a: 'eláztatta az eső', wrong: ['elesett', 'eltévedt', 'lekéste a buszt'], why: '{衣服又被雨淋湿了|yīfu yòu bèi yǔ lín shī le}.' },
      { q: 'Miért szidta meg a tanár?', a: 'órán megszólalt a telefonja', wrong: ['elkésett az óráról', 'nem írta meg a leckét', 'elaludt órán'], why: '{他的手机响了|tā de shǒujī xiǎng le}.' },
      { q: 'Mitől derült fel végül?', a: 'Wang Ming kölcsönadta a régi biciklijét', wrong: ['megkerült a saját biciklije', 'vett magának egy újat', 'felhívta a rendőrség'], why: '{王明把自己的旧自行车借给了他|Wáng Míng bǎ zìjǐ de jiù zìxíngchē jiègěile tā}.' }
    ]
  },
  quiz: [
    { q: '„Ellopták a biciklimet."', a: '{我|wǒ}{的|de}{自行车|zì·xíng·chē}{被|bèi}{人|rén}{偷|tōu}{了|le}。', wrong: ['{我|wǒ}{的|de}{自行车|zì·xíng·chē}{被|bèi}{偷|tōu}{人|rén}{了|le}。', '{人|rén}{被|bèi}{我|wǒ}{的|de}{自行车|zì·xíng·chē}{偷|tōu}{了|le}。', '{我|wǒ}{的|de}{自行车|zì·xíng·chē}{偷|tōu}{被|bèi}{人|rén}{了|le}。'], why: 'Elszenvedő + {被|bèi} + cselekvő + ige.', point: 1 },
    { q: 'Mit jelent: {衣服被雨淋湿了|yīfu bèi yǔ lín shī le}。', a: 'Az eső eláztatta a ruhát.', wrong: ['A ruha megszáradt az esőben.', 'A ruhát kitettem az esőre.', 'Esőkabátot vettem fel.'], why: '{被雨|bèi yǔ}: az eső a cselekvő.', point: 1 },
    { q: 'Mi a {被|bèi}-mondat szórendje?', a: 'elszenvedő + {被|bèi} + cselekvő + ige + …', wrong: ['cselekvő + {被|bèi} + elszenvedő + ige', '{被|bèi} + ige + elszenvedő + cselekvő', 'elszenvedő + ige + {被|bèi} + cselekvő'], why: '{车被小偷偷了|chē bèi xiǎotōu tōu le}.', point: 1 },
    { q: '„Ellopták." (cselekvő nélkül)', a: '{被|bèi}{偷|tōu}{了|le}。', wrong: ['{偷|tōu}{被|bèi}{了|le}。', '{被|bèi}{了|le}{偷|tōu}。', '{了|le}{被|bèi}{偷|tōu}。'], why: 'A cselekvő elmaradhat.', point: 2 },
    { q: 'Mit jelent: {他被选上了|tā bèi xuǎnshang le}。', a: 'Őt választották ki.', wrong: ['Ő választott ki valakit.', 'Nem választották ki.', 'Felszállt a buszra.'], why: '{被|bèi}: vele történt a választás.', point: 2 },
    { q: 'Mit jelent: {警察说不一定找得回来|jǐngchá shuō bù yídìng zhǎo de huílái}。', a: 'A rendőr szerint nem biztos, hogy megkerül.', wrong: ['A rendőr szerint biztosan megkerül.', 'A rendőr nem akarja megkeresni.', 'A rendőr már megtalálta.'], why: '{不一定|bù yídìng} + {找得回来|zhǎo de huílái}.', point: 2 },
    { q: '„A tortámat megette az öcsém." ({让|ràng}-gal)', a: '{我|wǒ}{的|de}{蛋糕|dàn·gāo}{让|ràng}{弟弟|dì·di}{吃|chī}{了|le}。', wrong: ['{我|wǒ}{的|de}{蛋糕|dàn·gāo}{让|ràng}{吃|chī}{了|le}{弟弟|dì·di}。', '{弟弟|dì·di}{让|ràng}{我|wǒ}{的|de}{蛋糕|dàn·gāo}{吃|chī}{了|le}。', '{我|wǒ}{的|de}{蛋糕|dàn·gāo}{让|ràng}{了|le}{吃|chī}。'], why: '{让|ràng} + cselekvő + ige.', point: 3 },
    { q: 'Melyik mondat hibás?', a: '{我|wǒ}{的|de}{车|chē}{叫|jiào}{偷|tōu}{了|le}。', wrong: ['{我|wǒ}{的|de}{车|chē}{被|bèi}{偷|tōu}{了|le}。', '{我|wǒ}{的|de}{车|chē}{被|bèi}{人|rén}{偷|tōu}{了|le}。', '{我|wǒ}{的|de}{车|chē}{叫|jiào}{人|rén}{偷|tōu}{了|le}。'], why: 'A {叫|jiào} / {让|ràng} után ki kell tenni a cselekvőt.', point: 3 },
    { q: '„Az én biciklimet nem lopták el."', a: '{我|wǒ}{的|de}{自行车|zì·xíng·chē}{没|méi}{被|bèi}{偷|tōu}。', wrong: ['{我|wǒ}{的|de}{自行车|zì·xíng·chē}{被|bèi}{没|méi}{偷|tōu}。', '{我|wǒ}{的|de}{自行车|zì·xíng·chē}{被|bèi}{偷|tōu}{没|méi}{了|le}。', '{我|wǒ}{的|de}{自行车|zì·xíng·chē}{没|méi}{被|bèi}{偷|tōu}{了|le}{吗|ma}。'], why: '{没|méi} + {被|bèi}, a végén {了|le} nélkül.', point: 4 },
    { q: '„Vigyázz, nehogy becsapjon!"', a: '{你|nǐ}{别|bié}{被|bèi}{他|tā}{骗|piàn}{了|le}。', wrong: ['{你|nǐ}{被|bèi}{别|bié}{他|tā}{骗|piàn}{了|le}。', '{你|nǐ}{被|bèi}{他|tā}{别|bié}{骗|piàn}{了|le}。', '{别|bié}{你|nǐ}{骗|piàn}{被|bèi}{他|tā}{了|le}。'], why: '{别|bié} + {被|bèi} + cselekvő + ige.', point: 4 },
    { q: 'Hová kerül a tagadás a {被|bèi}-mondatban?', a: 'a {被|bèi} elé', wrong: ['közvetlenül az ige elé', 'a mondat legvégére', 'a {被|bèi} és a cselekvő közé'], why: '{没被偷|méi bèi tōu}.', point: 4 },
    { q: 'Melyik mondat természetes {被|bèi} nélkül is? („A lecke kész.")', a: '{作业|zuò·yè}{写|xiě}{完|wán}{了|le}。', wrong: ['{作业|zuò·yè}{被|bèi}{写|xiě}。', '{被|bèi}{作业|zuò·yè}{写|xiě}{完|wán}{了|le}。', '{作业|zuò·yè}{写|xiě}{被|bèi}{完|wán}{了|le}。'], why: 'Semleges eseménynél a téma + ige elég.', point: 5 },
    { q: 'Mit jelent: {饭做好了|fàn zuòhǎo le}。', a: 'Kész az étel.', wrong: ['Jól főztem.', 'Főzz ételt!', 'Még nincs kész az étel.'], why: 'Szenvedő értelem {被|bèi} nélkül.', point: 5 },
    { q: 'Mit jelent: {真倒霉|zhēn dǎoméi}！', a: 'Micsoda pech!', wrong: ['Micsoda szerencse!', 'Nagyon fáradt vagyok!', 'Ez igazán szép!'], why: '{倒霉|dǎoméi} „balszerencsés".' },
    { q: 'Mit jelent a {借|jiè}?', a: 'kölcsönad, kölcsönkér', wrong: ['ajándékoz, odaad', 'elad, pénzért ad', 'ellop, elvesz'], why: '{借给你用|jiègěi nǐ yòng} „kölcsönadom".' },
    { q: 'Mit jelent: {别难过了|bié nánguò le}。', a: 'Ne búsulj!', wrong: ['Ne menj át!', 'Ne siess!', 'Ne haragudj!'], why: '{难过|nánguò} „szomorú, búsul".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 16. LECKE — 连…都 / 也, 几乎, 差点儿, 不是…而是…, 习惯
   ════════════════════════════════════════════════════ */
{
  id: 'l46', no: 46, badge: '16', kicker: 'HSK 3 · 16. lecke', label: 'HSK 3 · 16. lecke',
  title: 'Még ebédelni sincs időm — az első munkahét',
  lead: 'Nyomatékosítasz (连吃饭的时间都没有), szinte-t és majdnem-et fejezel ki (几乎每天, 差点儿迟到), helyesbítesz (不是…而是…), és szokásról beszélsz (还不习惯).',
  cando: [
    'Szélsőséges példával nyomatékosítasz: 连…都 / 也….',
    'Kifejezed: „szinte, csaknem" — 几乎.',
    'Kifejezed: „majdnem (de nem történt meg)" — 差点儿.',
    'Helyesbítesz (不是…而是…), és a megszokásról beszélsz (习惯).'
  ],
  intro: [
    'Wang Ming első munkahetén van túl: rengeteg a dolga, szinte minden nap túlórázik, hétfőn majdnem el is késett. Annával vacsorázik, és elmeséli — közben kiderül, hogy nem a munkával van baj, csak még nem szokta meg.',
    'A {连|lián} … {都|dōu} „még … is" szerkezettel egy <b>szélsőséges példát</b> emelsz ki: ha még ez is igaz, akkor minden más is. Ez a beszélt nyelv egyik legkifejezőbb eszköze.'
  ],
  dialogue: {
    title: 'Az első hét',
    scene: 'Wang Ming első munkahete után Annával vacsorázik.',
    lines: [
      { who: 'Anna', zh: '{王明|Wáng Míng}，{第一|dì·yī}{个|ge}{星期|xīng·qī}{的|de}{工作|gōng·zuò}{怎么样|zěn·me·yàng}？', hu: 'Wang Ming, milyen volt az első munkahét?' },
      { who: 'Wang Ming', zh: '{太|tài}{忙|máng}{了|le}！{我|wǒ}{连|lián}{吃|chī}{午饭|wǔ·fàn}{的|de}{时间|shí·jiān}{都|dōu}{没|méi}{有|yǒu}。', hu: 'Rettentő sok a dolog! Még ebédelni sincs időm.' },
      { who: 'Anna', zh: '{那|nà}{你|nǐ}{每天|měi·tiān}{几|jǐ}{点|diǎn}{下|xià}{班|bān}？', hu: 'És hánykor végzel naponta?' },
      { who: 'Wang Ming', zh: '{我|wǒ}{几乎|jī·hū}{每天|měi·tiān}{都|dōu}{加|jiā}{班|bān}。{星期一|xīng·qī·yī}{我|wǒ}{还|hái}{差点儿|chà·diǎnr}{迟到|chí dào}，{地铁|dì·tiě}{上|shang}{人|rén}{太|tài}{多|duō}{了|le}。', hu: 'Szinte minden nap túlórázom. Hétfőn majdnem el is késtem — annyian voltak a metrón.' },
      { who: 'Anna', zh: '{你|nǐ}{是|shì}{不|bu}{是|shì}{不|bù}{喜欢|xǐ·huan}{这|zhè}{个|ge}{工作|gōng·zuò}？', hu: 'Csak nem azt akarod mondani, hogy nem szereted ezt a munkát?' },
      { who: 'Wang Ming', zh: '{不|bú}{是|shì}{不|bù}{喜欢|xǐ·huan}，{而|ér}{是|shì}{还|hái}{不|bù}{习惯|xí·guàn}。{连|lián}{同事|tóng·shì}{的|de}{名字|míng·zi}{我|wǒ}{都|dōu}{还|hái}{没|méi}{记|jì}{住|zhù}{呢|ne}！', hu: 'Nem arról van szó, hogy nem szeretem, hanem még nem szoktam meg. Még a kollégák nevét sem jegyeztem meg!' },
      { who: 'Anna', zh: '{别|bié}{担心|dān·xīn}，{一|yí}{个|ge}{月|yuè}{以后|yǐ·hòu}{你|nǐ}{就|jiù}{习惯|xí·guàn}{了|le}。', hu: 'Ne aggódj, egy hónap múlva megszokod.' }
    ],
    notes: [
      'A {连|lián} „még (… is)": a szélsőséges példa előtt áll.',
      'A {几乎|jīhū} „szinte, csaknem", a {差点儿|chàdiǎnr} „majdnem (de nem történt meg)", a {迟到|chídào} „elkésik".',
      'A {习惯|xíguàn} „megszok; szokás", a {同事|tóngshì} „munkatárs, kolléga".'
    ]
  },
  points: [
    {
      title: '{连|lián} … {都|dōu} / {也|yě}', sub: 'még … is (sem)',
      pattern: 'A + {连|lián} + szélsőséges elem + {都|dōu} / {也|yě} + (tagadás +) ige',
      body: 'A {连|lián} egy <b>szélsőséges példát</b> emel ki, a {都|dōu} vagy {也|yě} pedig az ige elé kerül: {我连吃午饭的时间都没有|wǒ lián chī wǔfàn de shíjiān dōu méiyǒu} „még ebédelni sincs időm", {连孩子都知道|lián háizi dōu zhīdào} „még a gyerekek is tudják", {他连一句话也没说|tā lián yí jù huà yě méi shuō} „egyetlen szót sem szólt". A magyar „még … is / sem".',
      more: [
        'A {连|lián} után álló tárgy az ige <b>elé</b> kerül: {连同事的名字我都没记住|lián tóngshì de míngzi wǒ dōu méi jìzhù} vagy {我连同事的名字都没记住|wǒ lián tóngshì de míngzi dōu méi jìzhù}.',
        'Rokona az {一|yī} … {也没|yě méi} (HSK 3 3. lecke): {连一口水也没喝|lián yì kǒu shuǐ yě méi hē}.'
      ],
      examples: [
        { zh: '{我|wǒ}{连|lián}{吃|chī}{午饭|wǔ·fàn}{的|de}{时间|shí·jiān}{都|dōu}{没|méi}{有|yǒu}。', hu: 'Még ebédelni sincs időm.' },
        { zh: '{这|zhè}{个|ge}{字|zì}{连|lián}{孩子|hái·zi}{都|dōu}{认识|rèn·shi}。', hu: 'Ezt az írásjegyet még a gyerekek is ismerik.' },
        { zh: '{我|wǒ}{连|lián}{他|tā}{的|de}{名字|míng·zi}{都|dōu}{忘|wàng}{了|le}。', hu: 'Még a nevét is elfelejtettem.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{都|dōu}{连|lián}{他|tā}{的|de}{名字|míng·zi}{忘|wàng}{了|le}。', good: '{我|wǒ}{连|lián}{他|tā}{的|de}{名字|míng·zi}{都|dōu}{忘|wàng}{了|le}。', why: 'A {连|lián} a kiemelt elem elé, a {都|dōu} az ige elé kerül.' }
      ]
    },
    {
      title: '{几乎|jīhū}', sub: 'szinte, csaknem',
      pattern: '{几乎|jī·hū} + ({每|měi} / {所有|suǒ·yǒu} …) + {都|dōu} + ige · {几乎|jī·hū} + {没有|méi·yǒu}',
      body: 'A {几乎|jīhū} „szinte, csaknem" egy mennyiséget vagy mértéket közelít a teljeshez: {我几乎每天都加班|wǒ jīhū měitiān dōu jiā bān} „szinte minden nap túlórázom", {几乎所有的人都来了|jīhū suǒyǒu de rén dōu lái le} „szinte mindenki eljött". Tagadva: {几乎没有人来|jīhū méiyǒu rén lái} „szinte senki sem jött el".',
      examples: [
        { zh: '{我|wǒ}{几乎|jī·hū}{每天|měi·tiān}{都|dōu}{加|jiā}{班|bān}。', hu: 'Szinte minden nap túlórázom.' },
        { zh: '{下|xià}{雨|yǔ}{了|le}，{公园|gōng·yuán}{里|li}{几乎|jī·hū}{没|méi}{有|yǒu}{人|rén}。', hu: 'Esik, a parkban szinte senki sincs.' }
      ]
    },
    {
      title: '{差点儿|chàdiǎnr}', sub: 'majdnem — de nem történt meg',
      pattern: 'A + {差点儿|chà·diǎnr} + ige (+ {了|le})',
      body: 'A {差点儿|chàdiǎnr} „majdnem" (szó szerint „egy kicsi hiányzott") azt jelzi, hogy valami <b>majdnem megtörtént, de végül nem</b>: {我差点儿迟到|wǒ chàdiǎnr chídào} „majdnem elkéstem (de odaértem)", {我差点儿忘了|wǒ chàdiǎnr wàng le} „majdnem elfelejtettem", {他差点儿摔倒|tā chàdiǎnr shuāidǎo} „majdnem elesett".',
      more: [
        'A {几乎|jīhū} mennyiséget közelít („szinte mind"), a {差点儿|chàdiǎnr} egy eseményről mondja, hogy éppen elmaradt.'
      ],
      examples: [
        { zh: '{星期一|xīng·qī·yī}{我|wǒ}{差点儿|chà·diǎnr}{迟到|chí dào}。', hu: 'Hétfőn majdnem elkéstem.' },
        { zh: '{哎呀|āi·yā}，{我|wǒ}{差点儿|chà·diǎnr}{忘|wàng}{了|le}{你|nǐ}{的|de}{生日|shēng·rì}！', hu: 'Jaj, majdnem elfelejtettem a születésnapodat!' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{迟到|chí dào}{差点儿|chà·diǎnr}。', good: '{我|wǒ}{差点儿|chà·diǎnr}{迟到|chí dào}。', why: 'A {差点儿|chàdiǎnr} az ige elé kerül.' }
      ]
    },
    {
      title: '{不是|bú shì} … {而是|ér shì} …', sub: 'nem …, hanem …',
      pattern: '(A) + {不是|bú shì} + X，{而是|ér shì} + Y',
      body: 'Helyesbítés: az első részt tagadod, a második adja a helyes választ: {不是不喜欢，而是还不习惯|bú shì bù xǐhuan, ér shì hái bù xíguàn} „nem arról van szó, hogy nem szeretem, hanem még nem szoktam meg", {他不是中国人，而是新加坡人|tā bú shì Zhōngguórén, ér shì Xīnjiāpōrén} „nem kínai, hanem szingapúri".',
      more: [
        'Az {而|ér} „hanem, viszont" írásosabb kötőszó; beszédben a {而是|ér shì} helyett gyakran csak {是|shì} áll: {不是我，是他|bú shì wǒ, shì tā} „nem én, hanem ő".'
      ],
      examples: [
        { zh: '{不|bú}{是|shì}{不|bù}{喜欢|xǐ·huan}，{而|ér}{是|shì}{还|hái}{不|bù}{习惯|xí·guàn}。', hu: 'Nem az, hogy nem szeretem — csak még nem szoktam meg.' },
        { zh: '{我|wǒ}{不|bú}{是|shì}{不|bù}{想|xiǎng}{去|qù}，{而|ér}{是|shì}{没|méi}{有|yǒu}{时间|shí·jiān}。', hu: 'Nem az, hogy nem akarok menni, hanem nincs időm.' }
      ],
      mistakes: [
        { bad: '{不|bú}{是|shì}{不|bù}{喜欢|xǐ·huan}，{所以|suǒ·yǐ}{不|bù}{习惯|xí·guàn}。', good: '{不|bú}{是|shì}{不|bù}{喜欢|xǐ·huan}，{而|ér}{是|shì}{不|bù}{习惯|xí·guàn}。', why: 'Helyesbítéshez {不是|bú shì} … {而是|ér shì} … kell.' }
      ]
    },
    {
      title: '{习惯|xíguàn}', sub: 'megszok; szokás',
      pattern: 'A + {习惯|xí·guàn} + főnév / ige · A + {对|duì} … {不|bù}{习惯|xí·guàn} · {习惯|xí·guàn}{了|le}',
      body: 'A {习惯|xíguàn} igeként „megszok, hozzászokott": {我习惯早起|wǒ xíguàn zǎo qǐ} „hozzászoktam a korai keléshez", {我已经习惯了北京的生活|wǒ yǐjīng xíguànle Běijīng de shēnghuó} „már megszoktam a pekingi életet". Tagadva: {还不习惯|hái bù xíguàn} „még nem szoktam meg". Főnévként „szokás": {好习惯|hǎo xíguàn} „jó szokás".',
      examples: [
        { zh: '{一|yí}{个|ge}{月|yuè}{以后|yǐ·hòu}{你|nǐ}{就|jiù}{习惯|xí·guàn}{了|le}。', hu: 'Egy hónap múlva megszokod.' },
        { zh: '{我|wǒ}{对|duì}{这儿|zhèr}{的|de}{天气|tiān·qì}{还|hái}{不|bù}{习惯|xí·guàn}。', hu: 'Még nem szoktam meg az itteni időjárást.' },
        { zh: '{早|zǎo}{睡|shuì}{早|zǎo}{起|qǐ}{是|shì}{好|hǎo}{习惯|xí·guàn}。', hu: 'Korán feküdni és korán kelni jó szokás.' }
      ]
    }
  ],
  phrases: [
    { zh: '{太|tài}{忙|máng}{了|le}！', hu: 'Rettentő sok a dolgom!' },
    { zh: '{我|wǒ}{差点儿|chà·diǎnr}{忘|wàng}{了|le}！', hu: 'Majdnem elfelejtettem!' },
    { zh: '{还|hái}{不|bù}{习惯|xí·guàn}。', hu: 'Még nem szoktam meg.' },
    { zh: '{你|nǐ}{一定|yí·dìng}{也|yě}{行|xíng}！', hu: 'Neked is sikerülni fog!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{连|lián}', pinyin: 'lián', hu: 'még (… is)' },
        { zh: '{几乎|jī·hū}', pinyin: 'jīhū', hu: 'szinte, csaknem' },
        { zh: '{差点儿|chà·diǎnr}', pinyin: 'chàdiǎnr', hu: 'majdnem' },
        { zh: '{迟到|chí dào}', pinyin: 'chídào', hu: 'elkésik' },
        { zh: '{习惯|xí·guàn}', pinyin: 'xíguàn', hu: 'megszok; szokás' },
        { zh: '{同事|tóng·shì}', pinyin: 'tóngshì', hu: 'munkatárs, kolléga' },
        { zh: '{而是|ér shì}', pinyin: 'ér shì', hu: 'hanem' },
        { zh: '{所有|suǒ·yǒu}', pinyin: 'suǒyǒu', hu: 'összes, minden' },
        { zh: '{生活|shēng·huó}', pinyin: 'shēnghuó', hu: 'élet, életmód' },
        { zh: '{加班|jiā bān}', pinyin: 'jiā bān', hu: 'túlórázik' },
        { zh: '{筷子|kuài·zi}', pinyin: 'kuàizi', hu: 'evőpálcika' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{新加坡|Xīn·jiā·pō}', pinyin: 'Xīnjiāpō', hu: 'Szingapúr' },
        { zh: '{早起|zǎo qǐ}', pinyin: 'zǎo qǐ', hu: 'korán kel' },
        { zh: '{摔倒|shuāi·dǎo}', pinyin: 'shuāidǎo', hu: 'elesik' }
      ] }
  ],
  culture: [
    { title: 'A kollégák megszólítása', text: 'Kínai munkahelyen a kollégák ritkán szólítják egymást csak a keresztnevükön. A fiatalabbak a kicsit idősebbeket gyakran „bátyámnak", „nővéremnek" hívják: {王哥|Wáng gē} „Wang báty", {李姐|Lǐ jiě} „Li nővér". Ez barátságos és tisztelettudó is — az új kolléga hamar megtanulja, ki kinek a „bátyja".' },
    { title: 'Pálcika-illem', text: 'A pálcikát ({筷子|kuàizi}) Kínában még a kisgyerekek is ügyesen használják. Néhány szabály: ne szúrd függőlegesen a rizsbe (ez a temetési füstölőre emlékeztet), ne kopogtass vele a tálon, és ne mutogass vele másokra. Közös tálból gyakran külön „közös pálcikával" ({公筷|gōngkuài}) szednek.' }
  ],
  reading: {
    title: '{王明|Wáng Míng}{的|de}{新|xīn}{工作|gōng·zuò}', titleHu: 'Wang Ming új munkája',
    text: [
      { zh: '{王明|Wáng Míng}{开始|kāi·shǐ}{工作|gōng·zuò}{一|yí}{个|ge}{星期|xīng·qī}{了|le}。', hu: 'Wang Ming egy hete kezdett dolgozni.' },
      { zh: '{他|tā}{几乎|jī·hū}{每天|měi·tiān}{都|dōu}{加|jiā}{班|bān}，{忙|máng}{得|de}{连|lián}{午饭|wǔ·fàn}{都|dōu}{没|méi}{时间|shí·jiān}{吃|chī}。', hu: 'Szinte minden nap túlórázik, olyan elfoglalt, hogy még ebédelni sincs ideje.' },
      { zh: '{星期一|xīng·qī·yī}{地铁|dì·tiě}{上|shang}{人|rén}{特别|tè·bié}{多|duō}，{他|tā}{差点儿|chà·diǎnr}{迟到|chí dào}。', hu: 'Hétfőn különösen sokan voltak a metrón, majdnem elkésett.', par: true },
      { zh: '{他|tā}{说|shuō}{他|tā}{不|bú}{是|shì}{不|bù}{喜欢|xǐ·huan}{这|zhè}{个|ge}{工作|gōng·zuò}，{而|ér}{是|shì}{还|hái}{不|bù}{习惯|xí·guàn}。', hu: 'Azt mondja, nem az a baj, hogy nem szereti a munkáját, csak még nem szokta meg.' },
      { zh: '{安娜|Ān·nà}{说|shuō}：“{连|lián}{我|wǒ}{这|zhè}{个|ge}{外国人|wài·guó·rén}{都|dōu}{习惯|xí·guàn}{了|le}{北京|Běi·jīng}{的|de}{生活|shēng·huó}，{你|nǐ}{一定|yí·dìng}{也|yě}{行|xíng}！”', hu: 'Anna azt mondta: „Ha még én, külföldi is megszoktam a pekingi életet, neked is biztosan menni fog!"', par: true }
    ],
    words: [ { zh: '{外国人|wài·guó·rén}', hu: 'külföldi' } ],
    questions: [
      { q: 'Mióta dolgozik Wang Ming?', a: 'egy hete', wrong: ['egy hónapja', 'egy éve', 'még nem kezdte el'], why: '{开始工作一个星期了|kāishǐ gōngzuò yí ge xīngqī le}.' },
      { q: 'Mire nincs ideje?', a: 'még ebédelni sem', wrong: ['aludni', 'telefonálni', 'sportolni'], why: '{连午饭都没时间吃|lián wǔfàn dōu méi shíjiān chī}.' },
      { q: 'Mi történt hétfőn?', a: 'majdnem elkésett', wrong: ['elkésett', 'be sem ment', 'korán beért'], why: '{他差点儿迟到|tā chàdiǎnr chídào}.' },
      { q: 'Mivel bátorítja Anna?', a: 'ha ő megszokta Pekinget, Wang Ming is meg fogja', wrong: ['keressen inkább másik munkát', 'kérjen néhány nap szabadságot', 'költözzön közelebb a céghez'], why: '{连我这个外国人都习惯了……你一定也行|lián wǒ zhège wàiguórén dōu xíguàn le … nǐ yídìng yě xíng}.' }
    ]
  },
  quiz: [
    { q: '„Még ebédelni sincs időm."', a: '{我|wǒ}{连|lián}{吃|chī}{午饭|wǔ·fàn}{的|de}{时间|shí·jiān}{都|dōu}{没|méi}{有|yǒu}。', wrong: ['{我|wǒ}{都|dōu}{连|lián}{吃|chī}{午饭|wǔ·fàn}{的|de}{时间|shí·jiān}{没|méi}{有|yǒu}。', '{我|wǒ}{没|méi}{有|yǒu}{连|lián}{吃|chī}{午饭|wǔ·fàn}{的|de}{时间|shí·jiān}{都|dōu}。', '{连|lián}{我|wǒ}{吃|chī}{午饭|wǔ·fàn}{没|méi}{有|yǒu}{时间|shí·jiān}{的|de}。'], why: '{连|lián} + elem + {都|dōu} + ige.', point: 1 },
    { q: 'Mit jelent: {连孩子都知道|lián háizi dōu zhīdào}。', a: 'Még a gyerekek is tudják.', wrong: ['Csak a gyerekek tudják.', 'A gyerekek nem tudják.', 'A gyerekekkel együtt tudom.'], why: '{连|lián} … {都|dōu} „még … is".', point: 1 },
    { q: '„Még a nevét is elfelejtettem."', a: '{我|wǒ}{连|lián}{他|tā}{的|de}{名字|míng·zi}{都|dōu}{忘|wàng}{了|le}。', wrong: ['{我|wǒ}{忘|wàng}{了|le}{连|lián}{他|tā}{的|de}{名字|míng·zi}{都|dōu}。', '{连|lián}{我|wǒ}{忘|wàng}{了|le}{他|tā}{的|de}{名字|míng·zi}。', '{我|wǒ}{都|dōu}{忘|wàng}{连|lián}{他|tā}{的|de}{名字|míng·zi}{了|le}。'], why: 'A {连|lián}-os tárgy az ige elé kerül.', point: 1 },
    { q: 'Mi a {连|lián} párja a mondatban?', a: '{都|dōu} / {也|yě}', wrong: ['{就|jiù}', '{才|cái}', '{而且|ér·qiě}'], why: '{连|lián} … {都|dōu} / {也|yě}.', point: 1 },
    { q: '„Szinte minden nap túlórázom."', a: '{我|wǒ}{几乎|jī·hū}{每天|měi·tiān}{都|dōu}{加|jiā}{班|bān}。', wrong: ['{我|wǒ}{每天|měi·tiān}{都|dōu}{加|jiā}{班|bān}{几乎|jī·hū}。', '{几乎|jī·hū}{我|wǒ}{加|jiā}{班|bān}{每天|měi·tiān}{都|dōu}。', '{我|wǒ}{每天|měi·tiān}{几乎|jī·hū}{加|jiā}{都|dōu}{班|bān}。'], why: '{几乎|jīhū} + {每天|měitiān} + {都|dōu} + ige.', point: 2 },
    { q: 'Mit jelent: {几乎没有人来|jīhū méiyǒu rén lái}。', a: 'Szinte senki sem jött el.', wrong: ['Szinte mindenki eljött.', 'Senki sem jött el.', 'Egyetlen ember jött el.'], why: '{几乎没有|jīhū méiyǒu} „szinte semmi / senki".', point: 2 },
    { q: '„Majdnem elkéstem." (de nem)', a: '{我|wǒ}{差点儿|chà·diǎnr}{迟到|chí dào}。', wrong: ['{我|wǒ}{迟到|chí dào}{差点儿|chà·diǎnr}。', '{差点儿|chà·diǎnr}{我|wǒ}{迟到|chí dào}{吗|ma}。', '{我|wǒ}{差|chà}{迟到|chí dào}{点儿|diǎnr}。'], why: '{差点儿|chàdiǎnr} + ige.', point: 3 },
    { q: 'Mit jelent: {我差点儿忘了|wǒ chàdiǎnr wàng le}。', a: 'Majdnem elfelejtettem.', wrong: ['Teljesen elfelejtettem.', 'Egy kicsit elfelejtettem.', 'Nem felejtettem el semmit.'], why: '{差点儿|chàdiǎnr} „majdnem".', point: 3 },
    { q: '{他差点儿迟到|tā chàdiǎnr chídào} — elkésett végül?', a: 'nem, csak majdnem', wrong: ['igen, egy kicsit', 'igen, nagyon', 'nem derül ki'], why: 'A {差点儿|chàdiǎnr} azt jelzi, hogy nem történt meg.', point: 3 },
    { q: '„Nem az, hogy nem szeretem, hanem nem szoktam meg."', a: '{不|bú}{是|shì}{不|bù}{喜欢|xǐ·huan}，{而|ér}{是|shì}{不|bù}{习惯|xí·guàn}。', wrong: ['{不|bú}{是|shì}{不|bù}{喜欢|xǐ·huan}，{所以|suǒ·yǐ}{不|bù}{习惯|xí·guàn}。', '{而|ér}{是|shì}{不|bù}{喜欢|xǐ·huan}，{不|bú}{是|shì}{不|bù}{习惯|xí·guàn}。', '{不|bú}{是|shì}{不|bù}{喜欢|xǐ·huan}，{但是|dàn·shì}{是|shì}{习惯|xí·guàn}。'], why: '{不是|bú shì} … {而是|ér shì} ….', point: 4 },
    { q: 'Mit jelent?', zh: '{他|tā}{不|bú}{是|shì}{中国|Zhōng·guó}{人|rén}，{而|ér}{是|shì}{新加坡|Xīn·jiā·pō}{人|rén}。', a: 'Nem kínai, hanem szingapúri.', wrong: ['Kínai is, szingapúri is.', 'Se nem kínai, se nem szingapúri.', 'Kínai, de Szingapúrban él.'], why: 'Helyesbítés: nem X, hanem Y.', point: 4 },
    { q: '„Már megszoktam a pekingi életet."', a: '{我|wǒ}{已经|yǐ·jīng}{习惯|xí·guàn}{了|le}{北京|Běi·jīng}{的|de}{生活|shēng·huó}。', wrong: ['{我|wǒ}{习惯|xí·guàn}{已经|yǐ·jīng}{北京|Běi·jīng}{的|de}{生活|shēng·huó}{了|le}。', '{北京|Běi·jīng}{的|de}{生活|shēng·huó}{习惯|xí·guàn}{我|wǒ}{了|le}。', '{我|wǒ}{已经|yǐ·jīng}{生活|shēng·huó}{习惯|xí·guàn}{北京|Běi·jīng}{的|de}{了|le}。'], why: '{习惯|xíguàn} + {了|le} + tárgy.', point: 5 },
    { q: 'Mit jelent: {我习惯早起|wǒ xíguàn zǎo qǐ}。', a: 'Hozzászoktam a korai keléshez.', wrong: ['Ma korán keltem.', 'Nem tudok korán kelni.', 'Szeretnék korán kelni.'], why: '{习惯|xíguàn} + ige „hozzászokott".', point: 5 },
    { q: 'Mit jelent a {同事|tóngshì}?', a: 'munkatárs, kolléga', wrong: ['osztálytárs', 'szomszéd', 'főnök'], why: '{同事的名字|tóngshì de míngzi} „a kollégák neve".' },
    { q: 'Mit jelent a {迟到|chídào}?', a: 'elkésik', wrong: ['korán érkezik', 'elmegy', 'megvár valakit'], why: '{差点儿迟到|chàdiǎnr chídào} „majdnem elkésett".' },
    { q: 'Mit jelent: {你一定也行|nǐ yídìng yě xíng}！', a: 'Neked is biztosan sikerülni fog!', wrong: ['Neked is biztosan menned kell!', 'Te is biztosan jössz?', 'Neked nem fog sikerülni.'], why: '{行|xíng} „menni fog, rendben van".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 17. LECKE — 对…来说, 关于, 对 (felé, -ra nézve), 向, 跟 + ige
   ════════════════════════════════════════════════════ */
{
  id: 'l47', no: 47, badge: '17', kicker: 'HSK 3 · 17. lecke', label: 'HSK 3 · 17. lecke',
  title: 'Egy cikk a teáról — szempontok és viszonyok',
  lead: 'Szempontot adsz meg (对外国人来说), témát jelölsz (关于中国茶的文章), kifejezed, mi mire hat (对身体好), kitől tanulsz (向他学), és kivel teszel valamit (跟老板聊聊).',
  cando: [
    'Szempontot adsz meg: 对…来说 („… számára").',
    'Témát jelölsz: 关于 („valamiről").',
    'A 对 szóval viszonyt fejezel ki: 对身体好, 对我很好, 对他说.',
    'Használod a 向 (felé, valakitől) és a 跟 (valakivel) szót.'
  ],
  intro: [
    'Anna cikket ír az órájára a kínai teáról. Zhang tanárnőtől kér tanácsot, aki azt javasolja, beszélgessen egy teaház tulajdonosával — és felajánlja, hogy kijavítja az írását.',
    'A kínai viszonyszók (elöljárók) az ige <b>előtt</b> állnak, és megmondják, kire, mire, ki felé irányul a cselekvés. Ebben a leckében az öt leggyakoribbat rendezed el: {对|duì}, {关于|guānyú}, {向|xiàng}, {跟|gēn}, és a {对|duì} … {来说|lái shuō} szerkezetet.'
  ],
  dialogue: {
    title: 'Tanácskérés',
    scene: 'Anna cikket ír a kínai teáról az órájára. Óra után Zhang tanárnőtől kér tanácsot.',
    lines: [
      { who: 'Anna', zh: '{张|Zhāng}{老师|lǎo·shī}，{我|wǒ}{想|xiǎng}{写|xiě}{一|yì}{篇|piān}{关于|guān·yú}{中国|Zhōng·guó}{茶|chá}{的|de}{文章|wén·zhāng}，{您|nín}{能|néng}{给|gěi}{我|wǒ}{一些|yì·xiē}{建议|jiàn·yì}{吗|ma}？', hu: 'Zhang tanárnő, szeretnék egy cikket írni a kínai teáról — tudna adni néhány tanácsot?' },
      { who: 'Zhang tanárnő', zh: '{好|hǎo}{啊|a}。{对|duì}{外国人|wài·guó·rén}{来|lái}{说|shuō}，{中国|Zhōng·guó}{茶|chá}{的|de}{种类|zhǒng·lèi}{太|tài}{多|duō}{了|le}，{你|nǐ}{可以|kě·yǐ}{先|xiān}{写|xiě}{绿茶|lǜ·chá}{和|hé}{红茶|hóng·chá}。', hu: 'Szívesen. Egy külföldi számára túl sokféle kínai tea van — először írhatnál a zöld és a fekete teáról.' },
      { who: 'Anna', zh: '{听说|tīng·shuō}{喝|hē}{茶|chá}{对|duì}{身体|shēn·tǐ}{很|hěn}{好|hǎo}，{是|shì}{真|zhēn}{的|de}{吗|ma}？', hu: 'Úgy hallottam, a tea nagyon jót tesz az egészségnek. Igaz ez?' },
      { who: 'Zhang tanárnő', zh: '{是|shì}，{但是|dàn·shì}{晚上|wǎn·shang}{喝|hē}{太|tài}{多|duō}{对|duì}{睡|shuì}{觉|jiào}{不|bù}{好|hǎo}。{你|nǐ}{可以|kě·yǐ}{跟|gēn}{茶馆|chá·guǎn}{的|de}{老板|lǎo·bǎn}{聊|liáo}{聊|liao}，{他|tā}{懂|dǒng}{得|de}{很|hěn}{多|duō}。', hu: 'Igen, de este a sok tea rossz az alvásnak. Beszélgethetnél a teaház tulajdonosával, ő sokat tud róla.' },
      { who: 'Anna', zh: '{好|hǎo}{主意|zhǔ·yi}！{我|wǒ}{要|yào}{向|xiàng}{他|tā}{好好儿|hǎo·hāor}{学|xué}{学|xue}。', hu: 'Jó ötlet! Alaposan kitanulom tőle.' },
      { who: 'Zhang tanárnő', zh: '{对|duì}{了|le}，{写|xiě}{完|wán}{以后|yǐ·hòu}{先|xiān}{给|gěi}{我|wǒ}{看|kàn}{看|kan}，{我|wǒ}{帮|bāng}{你|nǐ}{改|gǎi}{一下|yí·xià}。', hu: 'Ja, és ha kész, előbb mutasd meg nekem, kijavítom.' },
      { who: 'Anna', zh: '{谢谢|xiè·xie}{您|nín}！{您|nín}{对|duì}{我们|wǒ·men}{真|zhēn}{好|hǎo}。', hu: 'Köszönöm! Ön igazán kedves hozzánk.' }
    ],
    notes: [
      'A {篇|piān} írások mérőszava, a {文章|wénzhāng} „cikk, írás", a {建议|jiànyì} „javaslat, tanács".',
      'A {种类|zhǒnglèi} „fajta", a {绿茶|lǜchá} „zöld tea", a {老板|lǎobǎn} „tulajdonos, főnök".',
      'A {好好儿|hǎohāor} „alaposan, rendesen" (HSK 3 18. lecke), a {改|gǎi} „javít, módosít".'
    ]
  },
  points: [
    {
      title: '{对|duì} … {来说|lái shuō}', sub: '… számára, … szempontjából',
      pattern: '{对|duì} + személy / csoport + {来说|lái shuō}，…',
      body: 'A mondat elején álló {对|duì} … {来说|lái shuō} megadja, <b>kinek a szempontjából</b> igaz az állítás: {对外国人来说，中国茶的种类太多了|duì wàiguórén lái shuō, Zhōngguó chá de zhǒnglèi tài duō le} „egy külföldi számára túl sokféle kínai tea van", {对我来说，最重要的是健康|duì wǒ lái shuō, zuì zhòngyào de shì jiànkāng} „számomra az egészség a legfontosabb".',
      examples: [
        { zh: '{对|duì}{外国人|wài·guó·rén}{来|lái}{说|shuō}，{汉字|Hàn·zì}{比较|bǐ·jiào}{难|nán}。', hu: 'Egy külföldinek az írásjegyek elég nehezek.' },
        { zh: '{对|duì}{我|wǒ}{来|lái}{说|shuō}，{最|zuì}{重要|zhòng·yào}{的|de}{是|shì}{家|jiā}{人|rén}。', hu: 'Számomra a család a legfontosabb.' }
      ],
      mistakes: [
        { bad: '{对|duì}{我|wǒ}{说|shuō}{来|lái}，……', good: '{对|duì}{我|wǒ}{来|lái}{说|shuō}，……', why: 'A sorrend kötött: {对|duì} … {来说|lái shuō}.' }
      ]
    },
    {
      title: '{关于|guānyú}', sub: 'valamiről, valamivel kapcsolatban',
      pattern: '{关于|guān·yú} + téma + {的|de} + főnév · {关于|guān·yú} + téma，…',
      body: 'A {关于|guānyú} „valamiről, -ról / -ről" a <b>témát</b> jelöli. Jelzőként {的|de}-vel: {一篇关于中国茶的文章|yì piān guānyú Zhōngguó chá de wénzhāng} „egy cikk a kínai teáról", {关于历史的书|guānyú lìshǐ de shū} „történelmi könyv". A mondat elején: {关于这件事，我还没想好|guānyú zhè jiàn shì, wǒ hái méi xiǎnghǎo} „ezzel kapcsolatban még nem döntöttem".',
      more: [
        'A {关于|guānyú} a témát adja meg, a {对|duì} a hozzáállást, irányt: {关于茶|guānyú chá} „a teáról" — {对茶感兴趣|duì chá gǎn xìngqù} „érdekel a tea".'
      ],
      examples: [
        { zh: '{我|wǒ}{想|xiǎng}{写|xiě}{一|yì}{篇|piān}{关于|guān·yú}{中国|Zhōng·guó}{茶|chá}{的|de}{文章|wén·zhāng}。', hu: 'Szeretnék egy cikket írni a kínai teáról.' },
        { zh: '{关于|guān·yú}{这|zhè}{件|jiàn}{事|shì}，{我|wǒ}{们|men}{明天|míng·tiān}{再|zài}{说|shuō}。', hu: 'Erről majd holnap beszélünk.' }
      ],
      mistakes: [
        { bad: '{一|yì}{篇|piān}{文章|wén·zhāng}{关于|guān·yú}{中国|Zhōng·guó}{茶|chá}', good: '{一|yì}{篇|piān}{关于|guān·yú}{中国|Zhōng·guó}{茶|chá}{的|de}{文章|wén·zhāng}', why: 'A jelző ({关于|guānyú} … {的|de}) a főnév elé kerül.' }
      ]
    },
    {
      title: '{对|duì}', sub: '-ra nézve, -val szemben, -nak',
      pattern: 'A + {对|duì} + személy / dolog + melléknév / ige',
      body: 'A {对|duì} sokféle viszonyt fejez ki, és mindig az ige vagy melléknév <b>előtt</b> áll. Hatás: {喝茶对身体好|hē chá duì shēntǐ hǎo} „a tea jót tesz az egészségnek". Bánásmód: {您对我们真好|nín duì wǒmen zhēn hǎo} „ön igazán kedves hozzánk". Irány (beszéd, mosoly): {他对我说|tā duì wǒ shuō} „azt mondta nekem", {她对我笑了笑|tā duì wǒ xiàole xiào} „rám mosolygott". Érdeklődés: {对…感兴趣|duì … gǎn xìngqù} (HSK 3 12. lecke).',
      examples: [
        { zh: '{晚上|wǎn·shang}{喝|hē}{太|tài}{多|duō}{茶|chá}{对|duì}{睡|shuì}{觉|jiào}{不|bù}{好|hǎo}。', hu: 'Este a sok tea rossz az alvásnak.' },
        { zh: '{您|nín}{对|duì}{我们|wǒ·men}{真|zhēn}{好|hǎo}。', hu: 'Ön igazán kedves hozzánk.' },
        { zh: '{他|tā}{笑|xiào}{着|zhe}{对|duì}{我|wǒ}{说|shuō}：“{别|bié}{着急|zháo·jí}。”', hu: 'Mosolyogva azt mondta nekem: „Ne izgulj."' }
      ],
      mistakes: [
        { bad: '{喝|hē}{茶|chá}{好|hǎo}{对|duì}{身体|shēn·tǐ}。', good: '{喝|hē}{茶|chá}{对|duì}{身体|shēn·tǐ}{好|hǎo}。', why: 'A {对|duì} + főnév a melléknév elé kerül.' }
      ]
    },
    {
      title: '{向|xiàng}', sub: 'felé; valakitől (tanul), valakinek (köszön)',
      pattern: '{向|xiàng} + irány + ige · {向|xiàng} + személy + {学习|xué·xí} / {问好|wèn hǎo}',
      body: 'A {向|xiàng} „felé, irányába": {向前走|xiàng qián zǒu} „menj előre" (= {往|wǎng}, HSK 2 13. lecke). Személy előtt: {向他学习|xiàng tā xuéxí} „tanul tőle, példát vesz róla", {请向你妈妈问好|qǐng xiàng nǐ māma wèn hǎo} „add át üdvözletemet az anyukádnak". Írásban, hivatalos beszédben gyakoribb, mint a {往|wǎng} vagy a {跟|gēn}.',
      examples: [
        { zh: '{我|wǒ}{要|yào}{向|xiàng}{他|tā}{好好儿|hǎo·hāor}{学|xué}{学|xue}。', hu: 'Alaposan kitanulom tőle.' },
        { zh: '{请|qǐng}{向|xiàng}{你|nǐ}{妈妈|mā·ma}{问|wèn}{好|hǎo}。', hu: 'Add át üdvözletemet az anyukádnak.' }
      ]
    },
    {
      title: '{跟|gēn} + személy + ige', sub: 'valakivel, valakitől, valakinek',
      pattern: 'A + {跟|gēn} + személy + ige',
      body: 'A {跟|gēn} (HSK 2 11. lecke: {跟…一样|gēn … yíyàng}) ige előtt azt mondja meg, <b>kivel</b> zajlik a cselekvés: {跟老板聊聊|gēn lǎobǎn liáoliao} „beszélgess a tulajdonossal", {我想跟你商量一件事|wǒ xiǎng gēn nǐ shāngliang yí jiàn shì} „szeretnék megbeszélni veled valamit", {我跟王老师学汉语|wǒ gēn Wáng lǎoshī xué Hànyǔ} „Wang tanártól tanulok kínait", {跟我来|gēn wǒ lái} „gyere velem".',
      tables: [
        { caption: '„Mondja neki" négyféleképpen',
          head: ['Kínaiul', 'Árnyalat'],
          rows: [
            ['{告诉|gào·su}{他|tā}', 'közöl vele (HSK 2 8. lecke)'],
            ['{跟|gēn}{他|tā}{说|shuō}', 'beszél vele, mondja neki (beszélt nyelvi)'],
            ['{对|duì}{他|tā}{说|shuō}', 'hozzá fordulva mondja'],
            ['{向|xiàng}{他|tā}{说明|shuō·míng}', 'elmagyarázza neki (hivatalos)']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{可以|kě·yǐ}{跟|gēn}{茶馆|chá·guǎn}{的|de}{老板|lǎo·bǎn}{聊|liáo}{聊|liao}。', hu: 'Beszélgethetnél a teaház tulajdonosával.' },
        { zh: '{我|wǒ}{想|xiǎng}{跟|gēn}{你|nǐ}{商量|shāng·liang}{一|yí}{件|jiàn}{事|shì}。', hu: 'Szeretnék megbeszélni veled valamit.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{聊|liáo}{聊|liao}{跟|gēn}{老板|lǎo·bǎn}。', good: '{我|wǒ}{跟|gēn}{老板|lǎo·bǎn}{聊|liáo}{聊|liao}。', why: 'A {跟|gēn} + személy az ige elé kerül.' }
      ]
    }
  ],
  phrases: [
    { zh: '{您|nín}{能|néng}{给|gěi}{我|wǒ}{一些|yì·xiē}{建议|jiàn·yì}{吗|ma}？', hu: 'Tudna adni néhány tanácsot?' },
    { zh: '{对|duì}{我|wǒ}{来|lái}{说|shuō}……', hu: 'Számomra …' },
    { zh: '{请|qǐng}{向|xiàng}{你|nǐ}{妈妈|mā·ma}{问|wèn}{好|hǎo}。', hu: 'Üdvözlöm az anyukádat.' },
    { zh: '{跟|gēn}{我|wǒ}{来|lái}。', hu: 'Gyere velem.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{关于|guān·yú}', pinyin: 'guānyú', hu: 'valamiről, valamivel kapcsolatban' },
        { zh: '{来说|lái shuō}', pinyin: 'lái shuō', hu: '… számára, szempontjából' },
        { zh: '{向|xiàng}', pinyin: 'xiàng', hu: 'felé; valakitől' },
        { zh: '{篇|piān}', pinyin: 'piān', hu: 'írás (mérőszó)' },
        { zh: '{文章|wén·zhāng}', pinyin: 'wénzhāng', hu: 'cikk, írás' },
        { zh: '{建议|jiàn·yì}', pinyin: 'jiànyì', hu: 'javaslat, tanács' },
        { zh: '{种类|zhǒng·lèi}', pinyin: 'zhǒnglèi', hu: 'fajta' },
        { zh: '{绿茶|lǜ·chá}', pinyin: 'lǜchá', hu: 'zöld tea' },
        { zh: '{老板|lǎo·bǎn}', pinyin: 'lǎobǎn', hu: 'tulajdonos, főnök' },
        { zh: '{改|gǎi}', pinyin: 'gǎi', hu: 'javít, módosít' },
        { zh: '{商量|shāng·liang}', pinyin: 'shāngliang', hu: 'megbeszél, egyeztet' },
        { zh: '{重要|zhòng·yào}', pinyin: 'zhòngyào', hu: 'fontos' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{问好|wèn hǎo}', pinyin: 'wèn hǎo', hu: 'üdvözletet küld' },
        { zh: '{健康|jiàn·kāng}', pinyin: 'jiànkāng', hu: 'egészség' },
        { zh: '{说明|shuō·míng}', pinyin: 'shuōmíng', hu: 'elmagyaráz' }
      ] }
  ],
  culture: [
    { title: 'A kínai tea fajtái', text: 'A kínai teákat hagyományosan hat csoportba sorolják az erjesztés mértéke szerint: zöld ({绿茶|lǜchá}), fehér ({白茶|báichá}), sárga ({黄茶|huángchá}), oolong ({乌龙茶|wūlóngchá}), „vörös" — nálunk fekete — ({红茶|hóngchá}) és sötét, erjesztett tea ({黑茶|hēichá}). Minden vidéknek megvan a maga híres teája; a zöld teát a legtöbb kínai mindennap issza.' },
    { title: 'Tanár és diák', text: 'Kínában a tanárt hagyományosan nagy tisztelet övezi. Szeptember 10-én a pedagógusnapon ({教师节|Jiàoshījié}) a diákok virágot, üdvözlőkártyát visznek. Sok tanár a tanórán túl is segíti diákjait — kijavítja a dolgozatukat, tanácsot ad a munkakereséshez —, és a kapcsolat évekig megmarad.' }
  ],
  reading: {
    title: '{我|wǒ}{的|de}{文章|wén·zhāng}', titleHu: 'A cikkem',
    text: [
      { zh: '{这|zhè}{个|ge}{星期|xīng·qī}{我|wǒ}{写|xiě}{了|le}{一|yì}{篇|piān}{关于|guān·yú}{中国|Zhōng·guó}{茶|chá}{的|de}{文章|wén·zhāng}。', hu: 'Ezen a héten írtam egy cikket a kínai teáról.' },
      { zh: '{对|duì}{我|wǒ}{来|lái}{说|shuō}，{最|zuì}{难|nán}{的|de}{是|shì}{中国|Zhōng·guó}{茶|chá}{的|de}{种类|zhǒng·lèi}{太|tài}{多|duō}{了|le}。', hu: 'Számomra az volt a legnehezebb, hogy túl sokféle kínai tea van.' },
      { zh: '{我|wǒ}{跟|gēn}{茶馆|chá·guǎn}{的|de}{老板|lǎo·bǎn}{聊|liáo}{了|le}{两|liǎng}{个|ge}{小时|xiǎo·shí}，{向|xiàng}{他|tā}{学|xué}{了|le}{很|hěn}{多|duō}。', hu: 'Két órát beszélgettem a teaház tulajdonosával, és sokat tanultam tőle.', par: true },
      { zh: '{他|tā}{说|shuō}{喝|hē}{茶|chá}{对|duì}{身体|shēn·tǐ}{好|hǎo}，{但是|dàn·shì}{晚上|wǎn·shang}{最|zuì}{好|hǎo}{少|shǎo}{喝|hē}。', hu: 'Azt mondta, a tea jót tesz az egészségnek, de este jobb keveset inni.' },
      { zh: '{张|Zhāng}{老师|lǎo·shī}{帮|bāng}{我|wǒ}{改|gǎi}{了|le}{文章|wén·zhāng}，{她|tā}{说|shuō}{我|wǒ}{写|xiě}{得|de}{不|bú}{错|cuò}！', hu: 'Zhang tanárnő kijavította a cikkemet, és azt mondta, elég jól sikerült!', par: true }
    ],
    words: [ { zh: '{少|shǎo}', hu: 'kevés; keveset' } ],
    questions: [
      { q: 'Miről írt Anna cikket?', a: 'a kínai teáról', wrong: ['a kínai konyháról', 'a pekingi metróról', 'a kínai egyetemekről'], why: '{一篇关于中国茶的文章|yì piān guānyú Zhōngguó chá de wénzhāng}.' },
      { q: 'Mi volt számára a legnehezebb?', a: 'hogy túl sokféle kínai tea van', wrong: ['hogy nem ismert senkit', 'hogy nem tudott jól írni', 'hogy nem volt elég ideje'], why: '{种类太多了|zhǒnglèi tài duō le}.' },
      { q: 'Kivel beszélgetett két órát?', a: 'a teaház tulajdonosával', wrong: ['Zhang tanárnővel', 'Liu Fanggal', 'egy orvossal'], why: '{跟茶馆的老板聊了两个小时|gēn cháguǎn de lǎobǎn liáole liǎng ge xiǎoshí}.' },
      { q: 'Mit mondott Zhang tanárnő a cikkről?', a: 'hogy elég jól sikerült', wrong: ['hogy túl hosszú lett', 'hogy írja újra az egészet', 'hogy túl rövid lett'], why: '{她说我写得不错|tā shuō wǒ xiě de búcuò}.' }
    ]
  },
  quiz: [
    { q: '„Egy külföldi számára ez nehéz."', a: '{对|duì}{外国人|wài·guó·rén}{来|lái}{说|shuō}，{这|zhè}{很|hěn}{难|nán}。', wrong: ['{对|duì}{外国人|wài·guó·rén}{说|shuō}{来|lái}，{这|zhè}{很|hěn}{难|nán}。', '{外国人|wài·guó·rén}{对|duì}{来|lái}{说|shuō}{这|zhè}{很|hěn}{难|nán}。', '{来|lái}{说|shuō}{对|duì}{外国人|wài·guó·rén}，{这|zhè}{很|hěn}{难|nán}。'], why: '{对|duì} … {来说|lái shuō}.', point: 1 },
    { q: 'Mit jelent?', zh: '{对|duì}{我|wǒ}{来|lái}{说|shuō}，{最|zuì}{重要|zhòng·yào}{的|de}{是|shì}{健康|jiàn·kāng}。', a: 'Számomra az egészség a legfontosabb.', wrong: ['Azt mondtam, az egészség a legfontosabb.', 'Nekem mondták, hogy egészséges vagyok.', 'Az egészségemről beszéltem velük.'], why: 'Szempont: {对我来说|duì wǒ lái shuō}.', point: 1 },
    { q: '„egy cikk a kínai teáról"', a: '{一|yì}{篇|piān}{关于|guān·yú}{中国|Zhōng·guó}{茶|chá}{的|de}{文章|wén·zhāng}', wrong: ['{一|yì}{篇|piān}{文章|wén·zhāng}{关于|guān·yú}{中国|Zhōng·guó}{茶|chá}{的|de}', '{关于|guān·yú}{一|yì}{篇|piān}{中国|Zhōng·guó}{茶|chá}{文章|wén·zhāng}{的|de}', '{一|yì}{篇|piān}{中国|Zhōng·guó}{茶|chá}{关于|guān·yú}{文章|wén·zhāng}'], why: '{关于|guānyú} … {的|de} + főnév.', point: 2 },
    { q: 'Mit jelent: {关于这件事，我还没想好|guānyú zhè jiàn shì, wǒ hái méi xiǎnghǎo}。', a: 'Ezzel kapcsolatban még nem döntöttem.', wrong: ['Ezt a dolgot még nem csináltam meg.', 'Erről nem akarok beszélni.', 'Ezt már régen eldöntöttem.'], why: '{关于|guānyú} „ezzel kapcsolatban".', point: 2 },
    { q: '„A tea jót tesz az egészségnek."', a: '{喝|hē}{茶|chá}{对|duì}{身体|shēn·tǐ}{好|hǎo}。', wrong: ['{喝|hē}{茶|chá}{身体|shēn·tǐ}{对|duì}{好|hǎo}。', '{对|duì}{喝|hē}{茶|chá}{好|hǎo}{身体|shēn·tǐ}。', '{喝|hē}{茶|chá}{好|hǎo}{对|duì}{身体|shēn·tǐ}。'], why: '{对|duì} + dolog + melléknév.', point: 3 },
    { q: 'Mit jelent: {您对我们真好|nín duì wǒmen zhēn hǎo}。', a: 'Ön igazán kedves hozzánk.', wrong: ['Mi igazán kedvesek vagyunk önnel.', 'Ön jól érzi magát velünk.', 'Ön nagyon jól néz ki.'], why: '{对|duì} … {好|hǎo} „kedves valakihez".', point: 3 },
    { q: '„Azt mondta nekem: …"', a: '{他|tā}{对|duì}{我|wǒ}{说|shuō}：……', wrong: ['{他|tā}{说|shuō}{对|duì}{我|wǒ}：……', '{对|duì}{他|tā}{我|wǒ}{说|shuō}：……', '{他|tā}{我|wǒ}{说|shuō}{对|duì}：……'], why: '{对|duì} + személy + {说|shuō}.', point: 3 },
    { q: '„Tanulok tőle (példát veszek róla)."', a: '{我|wǒ}{向|xiàng}{他|tā}{学习|xué·xí}。', wrong: ['{我|wǒ}{学习|xué·xí}{向|xiàng}{他|tā}。', '{向|xiàng}{我|wǒ}{他|tā}{学习|xué·xí}。', '{我|wǒ}{他|tā}{向|xiàng}{学习|xué·xí}。'], why: '{向|xiàng} + személy + {学习|xuéxí}.', point: 4 },
    { q: 'Mit jelent: {请向你妈妈问好|qǐng xiàng nǐ māma wèn hǎo}。', a: 'Add át üdvözletemet az anyukádnak.', wrong: ['Kérdezd meg az anyukádat.', 'Kérj bocsánatot az anyukádtól.', 'Menj el az anyukádhoz.'], why: '{向|xiàng} … {问好|wèn hǎo} „üdvözletet küld".', point: 4 },
    { q: '„Beszélgess a tulajdonossal!"', a: '{你|nǐ}{跟|gēn}{老板|lǎo·bǎn}{聊|liáo}{聊|liao}。', wrong: ['{你|nǐ}{聊|liáo}{聊|liao}{跟|gēn}{老板|lǎo·bǎn}。', '{跟|gēn}{你|nǐ}{老板|lǎo·bǎn}{聊|liáo}{聊|liao}。', '{你|nǐ}{老板|lǎo·bǎn}{聊|liáo}{跟|gēn}。'], why: '{跟|gēn} + személy + ige.', point: 5 },
    { q: 'Mit jelent: {我想跟你商量一件事|wǒ xiǎng gēn nǐ shāngliang yí jiàn shì}。', a: 'Szeretnék megbeszélni veled valamit.', wrong: ['Szeretnék veled elmenni valahová.', 'Szeretnék kérni tőled valamit.', 'Szeretnélek bemutatni valakinek.'], why: '{商量|shāngliang} „megbeszél".', point: 5 },
    { q: 'Melyik illik? „Kitől tanulsz kínait?" — {你|nǐ}___{谁|shéi}{学|xué}{汉语|Hàn·yǔ}？', a: '{跟|gēn}', wrong: ['{关于|guān·yú}', '{对|duì}', '{给|gěi}'], why: '{跟|gēn} + személy + {学|xué}.', point: 5 },
    { q: 'Mit jelent a {建议|jiànyì}?', a: 'javaslat, tanács', wrong: ['kérdés', 'feladat', 'ígéret'], why: '{给我一些建议|gěi wǒ yìxiē jiànyì} „adj néhány tanácsot".' },
    { q: 'Mit jelent a {老板|lǎobǎn}?', a: 'tulajdonos, főnök', wrong: ['pincér', 'vendég', 'szakács'], why: '{茶馆的老板|cháguǎn de lǎobǎn} „a teaház tulajdonosa".' },
    { q: 'Mit jelent: {我帮你改一下|wǒ bāng nǐ gǎi yíxià}。', a: 'Kijavítom neked.', wrong: ['Kicserélem neked.', 'Megírom helyetted.', 'Felolvasom neked.'], why: '{改|gǎi} „javít".' },
    { q: 'Mit jelent a {重要|zhòngyào}?', a: 'fontos', wrong: ['nehéz', 'érdekes', 'sürgős'], why: '{最重要的是|zuì zhòngyào de shì} „a legfontosabb, hogy".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 18. LECKE — 地, melléknév-kettőzés, 总是 / 经常 / 一般 / 一直, 终于 / 最后, 再 · 又 · 还
   ════════════════════════════════════════════════════ */
{
  id: 'l48', no: 48, badge: '18', kicker: 'HSK 3 · 18. lecke', label: 'HSK 3 · 18. lecke',
  title: 'Lassan, gondosan — gombócsütés',
  lead: 'Elmondod, hogyan csinálsz valamit (慢慢地包, 高兴地说), élénkebben a kettőzött melléknévvel (干干净净, 好好儿), milyen gyakran (总是, 一般, 有时候), végre vagy végül (终于 / 最后), és helyesen használod az „újra, még" szavait (再, 又, 还).',
  cando: [
    'Módhatározót alkotsz: melléknév + 地 + ige.',
    'Melléknevet kettőzöl: 慢慢, 好好儿, 干干净净, 高高兴兴.',
    'Gyakoriságot fejezel ki: 总是, 经常, 一般, 有时候, 一直.',
    'Megkülönbözteted: 终于 — 最后, és 再 — 又 — 还.'
  ],
  intro: [
    'Liu Fang szülei vendégül látják Annát, és Liu Fang anyukája megtanítja gombócot ({饺子|jiǎozi}) készíteni. Az első néhány kiszakad, de a türelem meghozza az eredményt.',
    'A lecke a <b>módhatározók</b> nyelvét gyűjti össze: hogyan, milyen gyakran, végre-e vagy végül. Megismered a harmadik „de"-t is: a {地|de} az ige <b>előtt</b> áll, és a cselekvés módját jelöli.'
  ],
  dialogue: {
    title: 'Gombócsütés',
    scene: 'Hétvégén Liu Fang szülei meghívják Annát. Liu Fang anyukája gombócot tanít neki készíteni.',
    lines: [
      { who: 'Liu Fang anyukája', zh: '{安娜|Ān·nà}，{你|nǐ}{包|bāo}{过|guo}{饺子|jiǎo·zi}{吗|ma}？', hu: 'Anna, készítettél már gombócot?' },
      { who: 'Anna', zh: '{没|méi}{包|bāo}{过|guo}，{但是|dàn·shì}{我|wǒ}{一直|yì·zhí}{想|xiǎng}{学|xué}。', hu: 'Még nem, de mindig is meg akartam tanulni.' },
      { who: 'Liu Fang anyukája', zh: '{不|bù}{难|nán}。{你|nǐ}{先|xiān}{把|bǎ}{手|shǒu}{洗|xǐ}{得|de}{干干净净|gān·gān jìng·jìng}{的|de}，{然后|rán·hòu}{看|kàn}{我|wǒ}{慢慢|màn·màn}{地|de}{包|bāo}。', hu: 'Nem nehéz. Előbb mosd meg alaposan a kezed, aztán figyeld, ahogy lassan összehajtom.' },
      { who: 'Anna', zh: '{啊|à}，{我|wǒ}{包|bāo}{的|de}{又|yòu}{破|pò}{了|le}！', hu: 'Jaj, az enyém megint kiszakadt!' },
      { who: 'Liu Fang anyukája', zh: '{别|bié}{着急|zháo·jí}，{第一|dì·yī}{次|cì}{都|dōu}{这样|zhè·yàng}。{你|nǐ}{再|zài}{试|shì}{一|yí}{个|ge}，{好好儿|hǎo·hāor}{包|bāo}。', hu: 'Ne izgulj, elsőre mindenkinél így van. Próbálj meg még egyet, szépen, gondosan.' },
      { who: 'Liu Fang', zh: '{我|wǒ}{妈妈|mā·ma}{过|guò}{年|nián}{的|de}{时候|shí·hou}{总是|zǒng·shì}{包|bāo}{一百|yì·bǎi}{多|duō}{个|ge}，{我|wǒ}{一般|yì·bān}{只|zhǐ}{负责|fù·zé}{吃|chī}。', hu: 'Anyukám újévkor mindig száznál is több gombócot készít — én általában csak az evésért felelek.' },
      { who: 'Anna', zh: '{哈哈|hā·hā}！{看|kàn}，{我|wǒ}{终于|zhōng·yú}{包|bāo}{好|hǎo}{了|le}{一|yí}{个|ge}！', hu: 'Haha! Nézd, végre sikerült egyet szépen megcsinálnom!' }
    ],
    notes: [
      'A {包饺子|bāo jiǎozi} „gombócot készít (betölt, összehajt)" — a {包|bāo} „becsomagol, betakar".',
      'A {干净|gānjìng} „tiszta", a {破|pò} „kiszakad, eltörik", a {过年|guò nián} „újévet ünnepel".',
      'A {负责|fùzé} „felel valamiért" — itt tréfásan: „én csak az evésért felelek".'
    ]
  },
  points: [
    {
      title: 'melléknév + {地|de} + ige', sub: 'hogyan? — a harmadik „de"',
      pattern: '(kettőzött) melléknév + {地|de} + ige',
      body: 'A {地|de} (semleges tónus) az ige <b>előtt</b> álló módhatározót köti az igéhez: {慢慢地包|mànmàn de bāo} „lassan hajtja össze", {她高兴地说|tā gāoxìng de shuō} „vidáman mondja", {认真地听|rènzhēn de tīng} „figyelmesen hallgat". A magyar „-an, -en" határozóragnak felel meg.',
      more: [
        'Egyszótagú melléknév után a {地|de} nem szokásos ({快走|kuài zǒu} „siess"), kettőzött vagy kétszótagú után gyakori.'
      ],
      tables: [
        { caption: 'A három „de"',
          head: ['Írásjegy', 'Hely', 'Példa'],
          rows: [
            ['{的|de}', 'főnév előtt (jelző)', '{漂亮|piào·liang}{的|de}{衣服|yī·fu}'],
            ['{得|de}', 'ige után (minősítés)', '{说|shuō}{得|de}{很|hěn}{好|hǎo}'],
            ['{地|de}', 'ige előtt (mód)', '{慢慢|màn·màn}{地|de}{说|shuō}']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{看|kàn}{我|wǒ}{慢慢|màn·màn}{地|de}{包|bāo}。', hu: 'Figyeld, ahogy lassan összehajtom.' },
        { zh: '{孩子们|hái·zi·men}{高兴|gāo·xìng}{地|de}{唱|chàng}{着|zhe}{歌|gē}。', hu: 'A gyerekek vidáman énekelnek.' }
      ],
      mistakes: [
        { bad: '{她|tā}{慢慢|màn·màn}{得|de}{说|shuō}。', good: '{她|tā}{慢慢|màn·màn}{地|de}{说|shuō}。', why: 'Az ige előtt álló módhatározó jele a {地|de}.' }
      ]
    },
    {
      title: 'Melléknév-kettőzés', sub: 'élénkebb leírás',
      pattern: 'AA · AABB',
      body: 'A melléknév megkettőzése <b>élénkebbé, szemléletesebbé</b> teszi a leírást. Egy szótagú: AA — {慢慢|mànmàn} „szép lassan", {好好儿|hǎohāor} „alaposan, rendesen" (a második szótag beszédben gyakran 1. tónusú, -r végű). Két szótagú: AABB — {干干净净|gāngān jìngjìng} „tisztára, ragyogóan tiszta", {高高兴兴|gāogāo xìngxìng} „boldogan, vidáman".',
      more: [
        '🔴 A kettőzött melléknév mellé nem kerül {很|hěn} vagy {非常|fēicháng} — maga is fokoz. {得|de} után gyakran {的|de} zárja: {洗得干干净净的|xǐ de gāngān jìngjìng de}.'
      ],
      examples: [
        { zh: '{你|nǐ}{先|xiān}{把|bǎ}{手|shǒu}{洗|xǐ}{得|de}{干干净净|gān·gān jìng·jìng}{的|de}。', hu: 'Előbb mosd meg tisztára a kezed.' },
        { zh: '{你|nǐ}{要|yào}{好好儿|hǎo·hāor}{学习|xué·xí}。', hu: 'Tanulj szorgalmasan.' },
        { zh: '{我们|wǒ·men}{高高兴兴|gāo·gāo xìng·xìng}{地|de}{吃|chī}{了|le}{一|yí}{顿|dùn}{饭|fàn}。', hu: 'Vidáman megebédeltünk.' }
      ],
      mistakes: [
        { bad: '{很|hěn}{慢慢|màn·màn}{地|de}{走|zǒu}', good: '{慢慢|màn·màn}{地|de}{走|zǒu}', why: 'A kettőzött melléknév mellé nem kell {很|hěn}.' }
      ]
    },
    {
      title: 'Milyen gyakran?', sub: 'mindig, gyakran, általában, néha',
      pattern: 'A + {总是|zǒng·shì} / {经常|jīng·cháng} / {一般|yì·bān} / {有时候|yǒu shí·hou} + ige',
      body: 'A gyakoriság szavai az ige előtt állnak. {总是|zǒngshì} „mindig, folyton", {经常|jīngcháng} (= {常常|chángcháng}) „gyakran", {一般|yìbān} „általában", {有时候|yǒu shíhou} „néha". Az {一直|yìzhí} „folyamatosan, mindig is" egy tartós állapotot jelöl: {我一直想学|wǒ yìzhí xiǎng xué} „mindig is meg akartam tanulni", {雨一直下|yǔ yìzhí xià} „egyfolytában esik".',
      tables: [
        { caption: 'Gyakoriság',
          head: ['Kínaiul', 'Magyarul'],
          rows: [
            ['{总是|zǒng·shì}', 'mindig, folyton'],
            ['{经常|jīng·cháng}', 'gyakran'],
            ['{一般|yì·bān}', 'általában'],
            ['{有时候|yǒu shí·hou}', 'néha'],
            ['{从来不|cóng·lái bù}', 'soha']
          ] }
      ],
      examples: [
        { zh: '{我|wǒ}{妈妈|mā·ma}{过|guò}{年|nián}{的|de}{时候|shí·hou}{总是|zǒng·shì}{包|bāo}{饺子|jiǎo·zi}。', hu: 'Anyukám újévkor mindig gombócot készít.' },
        { zh: '{我|wǒ}{一般|yì·bān}{七|qī}{点|diǎn}{起|qǐ}{床|chuáng}，{有时候|yǒu shí·hou}{八|bā}{点|diǎn}。', hu: 'Általában hétkor kelek, néha nyolckor.' },
        { zh: '{我|wǒ}{一直|yì·zhí}{想|xiǎng}{学|xué}{包|bāo}{饺子|jiǎo·zi}。', hu: 'Mindig is meg akartam tanulni a gombócsütést.' }
      ]
    },
    {
      title: '{终于|zhōngyú} · {最后|zuìhòu}', sub: 'végre — végül',
      pattern: '{终于|zhōng·yú} + ige（várva várt） · {最后|zuì·hòu}，…（sorrendben utolsó）',
      body: 'A {终于|zhōngyú} „<b>végre</b>": hosszú várakozás, igyekezet után bekövetkezett, amit vártunk: {我终于包好了一个|wǒ zhōngyú bāohǎole yí ge} „végre sikerült egyet megcsinálnom", {终于到周末了|zhōngyú dào zhōumò le} „végre hétvége". A {最后|zuìhòu} „<b>végül, utoljára</b>": egy sorozat utolsó lépése, érzelem nélkül: {最后我们去吃饭了|zuìhòu wǒmen qù chī fàn le} „végül elmentünk enni". Jelzőként is: {最后一个|zuìhòu yí ge} „az utolsó".',
      examples: [
        { zh: '{看|kàn}，{我|wǒ}{终于|zhōng·yú}{包|bāo}{好|hǎo}{了|le}{一|yí}{个|ge}！', hu: 'Nézd, végre sikerült egyet megcsinálnom!' },
        { zh: '{我们|wǒ·men}{先|xiān}{包|bāo}{饺子|jiǎo·zi}，{然后|rán·hòu}{煮|zhǔ}，{最后|zuì·hòu}{一起|yì·qǐ}{吃|chī}。', hu: 'Először gombócot készítünk, aztán kifőzzük, végül együtt megesszük.' }
      ],
      mistakes: [
        { bad: '{我们|wǒ·men}{先|xiān}{吃|chī}{饭|fàn}，{终于|zhōng·yú}{去|qù}{看|kàn}{电影|diàn·yǐng}。', good: '{我们|wǒ·men}{先|xiān}{吃|chī}{饭|fàn}，{最后|zuì·hòu}{去|qù}{看|kàn}{电影|diàn·yǐng}。', why: 'Sorozat utolsó lépése: {最后|zuìhòu}; a {终于|zhōngyú} vágyott eredményt jelöl.' }
      ]
    },
    {
      title: '{再|zài} · {又|yòu} · {还|hái}', sub: 'újra, megint, még — összefoglaló',
      pattern: '{再|zài} + ige（jövő） · {又|yòu} + ige + {了|le}（múlt） · {还|hái} + ({想|xiǎng} / {要|yào}) + ige',
      body: 'Három „újra, még" (HSK 2 5., 7. és 8. lecke): {再|zài} — <b>jövőbeli</b> ismétlés: {你再试一个|nǐ zài shì yí ge} „próbálj meg még egyet". {又|yòu} — <b>megtörtént</b> ismétlés: {我包的又破了|wǒ bāo de yòu pò le} „az enyém megint kiszakadt". {还|hái} — „még, még mindig", szándék is: {我还想再来|wǒ hái xiǎng zài lái} „szeretnék még máskor is eljönni" (itt a {还|hái} és a {再|zài} együtt áll!).',
      tables: [
        { caption: 'Melyik „újra"?',
          head: ['Szó', 'Mikor?', 'Példa'],
          rows: [
            ['{再|zài}', 'jövő', '{明天|míng·tiān}{再|zài}{来|lái}{吧|ba}。'],
            ['{又|yòu}', 'múlt', '{他|tā}{又|yòu}{迟到|chí dào}{了|le}。'],
            ['{还|hái}', 'még (mindig), ráadásul', '{我|wǒ}{还|hái}{想|xiǎng}{再|zài}{吃|chī}{一|yí}{个|ge}。']
          ] }
      ],
      examples: [
        { zh: '{你|nǐ}{再|zài}{试|shì}{一|yí}{个|ge}。', hu: 'Próbálj meg még egyet.' },
        { zh: '{啊|à}，{我|wǒ}{包|bāo}{的|de}{又|yòu}{破|pò}{了|le}！', hu: 'Jaj, az enyém megint kiszakadt!' },
        { zh: '{我|wǒ}{还|hái}{想|xiǎng}{再|zài}{来|lái}。', hu: 'Szeretnék még máskor is eljönni.' }
      ]
    }
  ],
  phrases: [
    { zh: '{慢慢|màn·màn}{来|lái}。', hu: 'Csak lassan, ráérünk.' },
    { zh: '{好好儿|hǎo·hāor}{休息|xiū·xi}！', hu: 'Pihenj jól!' },
    { zh: '{第一|dì·yī}{次|cì}{都|dōu}{这样|zhè·yàng}。', hu: 'Elsőre mindenkinél így van.' },
    { zh: '{终于|zhōng·yú}{好|hǎo}{了|le}！', hu: 'Végre kész!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{地|de}', pinyin: 'de', hu: 'módhatározó jele (ige előtt)' },
        { zh: '{包|bāo}', pinyin: 'bāo', hu: 'becsomagol; (gombócot) készít' },
        { zh: '{干净|gān·jìng}', pinyin: 'gānjìng', hu: 'tiszta' },
        { zh: '{破|pò}', pinyin: 'pò', hu: 'kiszakad, eltörik' },
        { zh: '{总是|zǒng·shì}', pinyin: 'zǒngshì', hu: 'mindig, folyton' },
        { zh: '{经常|jīng·cháng}', pinyin: 'jīngcháng', hu: 'gyakran' },
        { zh: '{一般|yì·bān}', pinyin: 'yìbān', hu: 'általában' },
        { zh: '{有时候|yǒu shí·hou}', pinyin: 'yǒu shíhou', hu: 'néha' },
        { zh: '{手|shǒu}', pinyin: 'shǒu', hu: 'kéz' },
        { zh: '{洗|xǐ}', pinyin: 'xǐ', hu: 'mos' },
        { zh: '{过年|guò nián}', pinyin: 'guò nián', hu: 'újévet ünnepel' },
        { zh: '{这样|zhè·yàng}', pinyin: 'zhèyàng', hu: 'így, ilyen' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{好好儿|hǎo·hāor}', pinyin: 'hǎohāor', hu: 'alaposan, rendesen' },
        { zh: '{负责|fù·zé}', pinyin: 'fùzé', hu: 'felel valamiért' },
        { zh: '{煮|zhǔ}', pinyin: 'zhǔ', hu: 'főz (vízben)' },
        { zh: '{阿姨|ā·yí}', pinyin: 'āyí', hu: 'néni (megszólítás)' }
      ] }
  ],
  culture: [
    { title: 'Gombócsütés — családi program', text: 'Észak-Kínában az újév előestéjén az egész család együtt készíti a gombócot: valaki a tésztát nyújtja, valaki a tölteléket keveri, a többiek hajtogatják. Szokás egy-egy gombócba pénzérmét rejteni — aki megtalálja, annak szerencsés éve lesz. A gombóc alakja a régi aranyrudakra emlékeztet, ezért a gazdagság jelképe is.' },
    { title: 'Észak és dél ünnepi ételei', text: 'Délen az újévkor és a lámpásünnepen inkább édes, ragacsos rizsgombócot ({汤圆|tāngyuán}) esznek, amelynek kerek formája az egységet, az összetartozást jelképezi. A téli napfordulón ({冬至|Dōngzhì}) északon a gombóc, délen a rizsgombóc kerül az asztalra — „hogy ne fagyjon le a fülünk", ahogy a mondás tartja.' }
  ],
  reading: {
    title: '{第一|dì·yī}{次|cì}{包|bāo}{饺子|jiǎo·zi}', titleHu: 'Az első gombócaim',
    text: [
      { zh: '{上|shàng}{个|ge}{周末|zhōu·mò}，{刘芳|Liú Fāng}{的|de}{妈妈|mā·ma}{教|jiāo}{我|wǒ}{包|bāo}{饺子|jiǎo·zi}。', hu: 'Múlt hétvégén Liu Fang anyukája megtanított gombócot készíteni.' },
      { zh: '{她|tā}{包|bāo}{得|de}{又|yòu}{快|kuài}{又|yòu}{好|hǎo}，{我|wǒ}{包|bāo}{的|de}{总是|zǒng·shì}{破|pò}。', hu: 'Ő gyorsan és szépen dolgozott, az enyém viszont folyton kiszakadt.' },
      { zh: '{阿姨|ā·yí}{一直|yì·zhí}{笑|xiào}{着|zhe}{对|duì}{我|wǒ}{说|shuō}：“{别|bié}{着急|zháo·jí}，{慢慢|màn·màn}{来|lái}。”', hu: 'A néni végig mosolyogva mondta: „Ne izgulj, csak lassan."', par: true },
      { zh: '{包|bāo}{了|le}{二十|èr·shí}{多|duō}{个|ge}{以后|yǐ·hòu}，{我|wǒ}{终于|zhōng·yú}{包|bāo}{好|hǎo}{了|le}{一|yí}{个|ge}{漂亮|piào·liang}{的|de}。', hu: 'Húsz-egynéhány után végre sikerült egy szépet készítenem.' },
      { zh: '{最后|zuì·hòu}，{我们|wǒ·men}{高高兴兴|gāo·gāo xìng·xìng}{地|de}{吃|chī}{了|le}{一|yí}{顿|dùn}{饺子|jiǎo·zi}。', hu: 'Végül jókedvűen megettük a gombócokat.', par: true }
    ],
    words: [ { zh: '{阿姨|ā·yí}', hu: 'néni' } ],
    questions: [
      { q: 'Ki tanította Annát gombócot készíteni?', a: 'Liu Fang anyukája', wrong: ['Liu Fang', 'Zhang tanárnő', 'Wang Ming anyukája'], why: '{刘芳的妈妈教我包饺子|Liú Fāng de māma jiāo wǒ bāo jiǎozi}.' },
      { q: 'Milyenek voltak Anna első gombócai?', a: 'folyton kiszakadtak', wrong: ['nagyon szépek lettek', 'túl nagyok lettek', 'túl sósak lettek'], why: '{我包的总是破|wǒ bāo de zǒngshì pò}.' },
      { q: 'Mit mondott neki a néni?', a: 'ne izguljon, csak lassan', wrong: ['siessen, mert jönnek a vendégek', 'csinálja inkább másképp', 'hagyja abba, majd ő megcsinálja'], why: '{别着急，慢慢来|bié zháojí, mànmàn lái}.' },
      { q: 'Hány gombóc után sikerült egy szép?', a: 'húsz-egynéhány után', wrong: ['rögtön az elsőre', 'öt után', 'száz után'], why: '{包了二十多个以后|bāole èrshí duō ge yǐhòu}.' }
    ]
  },
  quiz: [
    { q: '„Lassan összehajtja (a gombócot)."', a: '{她|tā}{慢慢|màn·màn}{地|de}{包|bāo}。', wrong: ['{她|tā}{包|bāo}{慢慢|màn·màn}{地|de}。', '{她|tā}{慢慢|màn·màn}{得|de}{包|bāo}{了|le}{吗|ma}。', '{慢慢|màn·màn}{她|tā}{包|bāo}{地|de}。'], why: 'Melléknév + {地|de} + ige.', point: 1 },
    { q: 'Melyik „de" áll az ige ELŐTT, módhatározóként?', a: '{地|de}', wrong: ['{的|de}', '{得|de}', '{了|le}'], why: '{的|de}: jelző · {得|de}: ige után · {地|de}: ige előtt.', point: 1 },
    { q: 'Mit jelent: {他高兴地说|tā gāoxìng de shuō}。', a: 'Vidáman mondja.', wrong: ['Azt mondja, hogy vidám.', 'Jól beszél.', 'Örül, hogy beszélhet.'], why: '{高兴地|gāoxìng de} „vidáman".', point: 1 },
    { q: '„Mosd meg tisztára a kezed!"', a: '{把|bǎ}{手|shǒu}{洗|xǐ}{得|de}{干干净净|gān·gān jìng·jìng}{的|de}。', wrong: ['{把|bǎ}{手|shǒu}{洗|xǐ}{得|de}{很|hěn}{干干净净|gān·gān jìng·jìng}。', '{把|bǎ}{干干净净|gān·gān jìng·jìng}{手|shǒu}{洗|xǐ}{得|de}。', '{洗|xǐ}{把|bǎ}{手|shǒu}{干|gān}{净|jìng}{干|gān}{净|jìng}。'], why: '{得|de} + AABB + {的|de}, {很|hěn} nélkül.', point: 2 },
    { q: 'Hogyan kettőzzük melléknévként a {干净|gānjìng}-et?', a: '{干干净净|gān·gān jìng·jìng}', wrong: ['{干净干净|gān·jìng gān·jìng}', '{干干净|gān·gān·jìng}', '{净净干干|jìng·jìng gān·gān}'], why: 'Két szótagú melléknév: AABB.', point: 2 },
    { q: 'Miért hibás: {很慢慢地走|hěn mànmàn de zǒu}?', a: 'a kettőzött melléknév mellé nem kell {很|hěn}', wrong: ['a {地|de} helyett itt {得|de} kellene', 'a {走|zǒu} a {慢慢|mànmàn} elé kerülne', 'nem hibás, ez így teljesen helyes'], why: 'A kettőzés maga is fokoz.', point: 2 },
    { q: 'Mit jelent: {好好儿学习|hǎohāor xuéxí}！', a: 'Tanulj szorgalmasan!', wrong: ['Jól tanultál!', 'Tanulni jó!', 'Ne tanulj túl sokat!'], why: '{好好儿|hǎohāor} „alaposan, rendesen".', point: 2 },
    { q: 'Melyik jelenti: „mindig, folyton"?', a: '{总是|zǒng·shì}', wrong: ['{经常|jīng·cháng}', '{一般|yì·bān}', '{有时候|yǒu shí·hou}'], why: '{总是|zǒngshì} „mindig".', point: 3 },
    { q: 'Mit jelent: {我一般七点起床|wǒ yìbān qī diǎn qǐ chuáng}。', a: 'Általában hétkor kelek.', wrong: ['Mindig hétkor kelek.', 'Néha hétkor kelek.', 'Ma hétkor keltem.'], why: '{一般|yìbān} „általában".', point: 3 },
    { q: 'Mit jelent: {我一直想学|wǒ yìzhí xiǎng xué}。', a: 'Mindig is meg akartam tanulni.', wrong: ['Most kezdtem tanulni.', 'Soha nem akartam tanulni.', 'Egyszer majd megtanulom.'], why: '{一直|yìzhí} „folyamatosan, mindig is".', point: 3 },
    { q: '„Végre sikerült egyet megcsinálnom!"', a: '{我|wǒ}{终于|zhōng·yú}{包|bāo}{好|hǎo}{了|le}{一|yí}{个|ge}！', wrong: ['{我|wǒ}{最后|zuì·hòu}{一|yí}{个|ge}{包|bāo}{好|hǎo}{了|le}{吗|ma}！', '{终于|zhōng·yú}{我|wǒ}{包|bāo}{一|yí}{个|ge}{好|hǎo}{了|le}！', '{我|wǒ}{包|bāo}{好|hǎo}{终于|zhōng·yú}{了|le}{一|yí}{个|ge}！'], why: '{终于|zhōngyú} + ige: vágyott eredmény.', point: 4 },
    { q: 'Mi a különbség: {终于|zhōngyú} · {最后|zuìhòu}?', a: 'végre (várva várt) · végül (sorrendben utolsó)', wrong: ['végül (sorrendben utolsó) · végre (várva várt)', 'mindig · soha', 'először · másodszor'], why: 'A {终于|zhōngyú} érzelmes, a {最后|zuìhòu} sorrendet jelöl.', point: 4 },
    { q: 'Melyik szó kell? „Próbálj meg még egyet!" — {你|nǐ}___{试|shì}{一|yí}{个|ge}。', a: '{再|zài}', wrong: ['{又|yòu}', '{还|hái}', '{就|jiù}'], why: 'Jövőbeli ismétlés: {再|zài}.', point: 5 },
    { q: 'Melyik szó kell? „Megint kiszakadt!" — ___{破|pò}{了|le}！', a: '{又|yòu}', wrong: ['{再|zài}', '{还|hái}', '{才|cái}'], why: 'Megtörtént ismétlés: {又|yòu}.', point: 5 },
    { q: 'Mit jelent: {我还想再来|wǒ hái xiǎng zài lái}。', a: 'Szeretnék még máskor is eljönni.', wrong: ['Megint eljöttem.', 'Még mindig itt vagyok.', 'Nem akarok többet jönni.'], why: '{还想|hái xiǎng} + {再|zài} + ige.', point: 5 },
    { q: 'Mit jelent a {干净|gānjìng}?', a: 'tiszta', wrong: ['száraz', 'üres', 'piszkos'], why: '{洗得干干净净的|xǐ de gāngān jìngjìng de} „tisztára mosott".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 19. LECKE — 好像, 听说 / 据说, 本来, 只好, 原来
   ════════════════════════════════════════════════════ */
{
  id: 'l49', no: 49, badge: '19', kicker: 'HSK 3 · 19. lecke', label: 'HSK 3 · 19. lecke',
  title: 'Változott a terv — hírek és meglepetések',
  lead: 'Benyomást közölsz (好像要刮大风), hallomást adsz tovább (据说…), elmondod, mi volt az eredeti terv (本来打算…), mire kényszerültél (只好…), és mi derült ki (原来…).',
  cando: [
    'Benyomást fejezel ki: 好像 („úgy tűnik, mintha").',
    'Hallomást adsz tovább: 听说, 据说.',
    'Az eredeti tervről beszélsz: 本来…，可是….',
    'Kényszerű döntést (只好) és meglepő felismerést (原来) fejezel ki.'
  ],
  intro: [
    'Szombat reggel Anna és Liu Fang a Nagy Falra készülnek, de a hírek erős szelet jósolnak. Tervet kell változtatniuk — és a helyettesítő program, egy régi gyárból kialakított könyvesbolt, kellemes meglepetésnek bizonyul.',
    'A lecke a „hírek és fordulatok" szavait gyűjti össze: hogyan mondod el, amit hallottál, mi volt eredetileg a terv, és mi derült ki váratlanul. A {本来|běnlái} és az {原来|yuánlái} különbsége a lecke kulcspontja.'
  ],
  dialogue: {
    title: 'Szélvihar',
    scene: 'Szombat reggel. Anna és Liu Fang a Nagy Falra készültek, de az időjárás közbeszól.',
    lines: [
      { who: 'Liu Fang', zh: '{安娜|Ān·nà}，{你|nǐ}{看|kàn}{新闻|xīn·wén}{了|le}{吗|ma}？{今天|jīn·tiān}{好像|hǎo·xiàng}{要|yào}{刮|guā}{大|dà}{风|fēng}。', hu: 'Anna, láttad a híreket? Úgy tűnik, ma erős szél lesz.' },
      { who: 'Anna', zh: '{真|zhēn}{的|de}？{我们|wǒ·men}{本来|běn·lái}{打算|dǎ·suàn}{去|qù}{长城|Cháng·chéng}{的|de}。', hu: 'Tényleg? Eredetileg a Nagy Falra akartunk menni.' },
      { who: 'Liu Fang', zh: '{据说|jù·shuō}{山|shān}{上|shang}{的|de}{风|fēng}{比|bǐ}{城|chéng}{里|li}{还|hái}{大|dà}，{太|tài}{危险|wēi·xiǎn}{了|le}。', hu: 'Azt mondják, a hegyen még erősebb a szél, mint a városban — túl veszélyes.' },
      { who: 'Anna', zh: '{那|nà}{我们|wǒ·men}{只好|zhǐ·hǎo}{换|huàn}{个|ge}{计划|jì·huà}{了|le}。{不过|bú·guò}{去|qù}{哪儿|nǎr}{呢|ne}？', hu: 'Akkor kénytelenek vagyunk tervet változtatni. De hová menjünk?' },
      { who: 'Liu Fang', zh: '{我|wǒ}{知道|zhī·dào}{一|yì}{家|jiā}{新|xīn}{开|kāi}{的|de}{书店|shū·diàn}，{听说|tīng·shuō}{很|hěn}{有|yǒu}{意思|yì·si}。', hu: 'Tudok egy újonnan nyílt könyvesboltot, úgy hallottam, nagyon érdekes.' },
      { who: 'Anna', zh: '{哇|wā}，{原来|yuán·lái}{这|zhè}{个|ge}{书店|shū·diàn}{里|li}{还|hái}{有|yǒu}{咖啡馆|kā·fēi·guǎn}！', hu: '(A könyvesboltban.) Hű, kiderült, hogy ebben a könyvesboltban kávézó is van!' },
      { who: 'Liu Fang', zh: '{对|duì}{啊|a}。{这儿|zhèr}{原来|yuán·lái}{是|shì}{一|yí}{个|ge}{老|lǎo}{工厂|gōng·chǎng}，{现在|xiàn·zài}{变|biàn}{成|chéng}{了|le}{书店|shū·diàn}。', hu: 'Igen. Ez régen egy öreg gyár volt, most könyvesbolt lett belőle.' }
    ],
    notes: [
      'A {新闻|xīnwén} „hírek", a {刮风|guā fēng} „fúj a szél" (szó szerint „szél kapar"), a {危险|wēixiǎn} „veszélyes".',
      'A {城里|chéng li} „a városban, bent a városban"; a {计划|jìhuà} „terv".',
      'A {工厂|gōngchǎng} „gyár", a {变成|biànchéng} „valamivé válik".'
    ]
  },
  points: [
    {
      title: '{好像|hǎoxiàng}', sub: 'úgy tűnik, mintha',
      pattern: '(A) + {好像|hǎo·xiàng} + állítás · A + {好像|hǎo·xiàng} + B + ({一样|yí·yàng})',
      body: 'A {好像|hǎoxiàng} (HSK 2 10. lecke) azt fejezi ki, hogy a beszélőnek valami <b>úgy tűnik</b>, de nem biztos benne: {今天好像要刮大风|jīntiān hǎoxiàng yào guā dà fēng} „úgy tűnik, ma erős szél lesz", {他好像不在家|tā hǎoxiàng bú zài jiā} „úgy tűnik, nincs otthon". Hasonlatban: {她好像一个孩子一样高兴|tā hǎoxiàng yí ge háizi yíyàng gāoxìng} „úgy örül, mint egy gyerek".',
      examples: [
        { zh: '{今天|jīn·tiān}{好像|hǎo·xiàng}{要|yào}{刮|guā}{大|dà}{风|fēng}。', hu: 'Úgy tűnik, ma erős szél lesz.' },
        { zh: '{我|wǒ}{好像|hǎo·xiàng}{在|zài}{哪儿|nǎr}{见|jiàn}{过|guo}{你|nǐ}。', hu: 'Mintha már láttalak volna valahol.' }
      ]
    },
    {
      title: '{听说|tīngshuō} · {据说|jùshuō}', sub: 'úgy hallottam — azt mondják',
      pattern: '{听说|tīng·shuō} / {据说|jù·shuō} + mondat',
      body: 'Hallomás továbbadása. A {听说|tīngshuō} (HSK 2 4. lecke) „úgy hallottam" — a beszélő személyesen hallotta valakitől: {听说很有意思|tīngshuō hěn yǒu yìsi} „úgy hallottam, nagyon érdekes". A {据说|jùshuō} „azt mondják, állítólag" — általánosabb, gyakran hírekből, ismeretlen forrásból: {据说山上的风更大|jùshuō shān shang de fēng gèng dà} „azt mondják, a hegyen erősebb a szél".',
      examples: [
        { zh: '{据说|jù·shuō}{山|shān}{上|shang}{的|de}{风|fēng}{比|bǐ}{城|chéng}{里|li}{还|hái}{大|dà}。', hu: 'Azt mondják, a hegyen még erősebb a szél, mint a városban.' },
        { zh: '{听说|tīng·shuō}{你|nǐ}{要|yào}{去|qù}{上海|Shàng·hǎi}{工作|gōng·zuò}{了|le}？', hu: 'Úgy hallottam, Sanghajba mész dolgozni?' }
      ]
    },
    {
      title: '{本来|běnlái}', sub: 'eredetileg (de aztán másképp lett)',
      pattern: 'A + {本来|běn·lái} + ige …，{可是|kě·shì} / {但是|dàn·shì} + …',
      body: 'A {本来|běnlái} „eredetileg, eleinte" az <b>eredeti tervet vagy állapotot</b> jelöli, amely aztán megváltozott: {我们本来打算去长城|wǒmen běnlái dǎsuàn qù Chángchéng} „eredetileg a Nagy Falra akartunk menni", {我本来想去，可是太忙了|wǒ běnlái xiǎng qù, kěshì tài máng le} „el akartam menni, de túl sok dolgom volt". Gyakran {可是|kěshì} vagy {但是|dànshì} követi.',
      examples: [
        { zh: '{我们|wǒ·men}{本来|běn·lái}{打算|dǎ·suàn}{去|qù}{长城|Cháng·chéng}{的|de}。', hu: 'Eredetileg a Nagy Falra akartunk menni.' },
        { zh: '{我|wǒ}{本来|běn·lái}{想|xiǎng}{早|zǎo}{点儿|diǎnr}{睡|shuì}，{可是|kě·shì}{朋友|péng·you}{来|lái}{了|le}。', hu: 'Korán akartam lefeküdni, de jött egy barátom.' }
      ]
    },
    {
      title: '{只好|zhǐhǎo}', sub: 'kénytelen, nincs más választás',
      pattern: '(ok)，A + {只好|zhǐ·hǎo} + ige',
      body: 'A {只好|zhǐhǎo} „kénytelen, nem tehet mást" azt jelzi, hogy a körülmények miatt <b>nincs más lehetőség</b>: {我们只好换个计划了|wǒmen zhǐhǎo huàn ge jìhuà le} „kénytelenek vagyunk tervet változtatni", {没有车了，我只好走路回家|méiyǒu chē le, wǒ zhǐhǎo zǒu lù huí jiā} „nem járt már busz, kénytelen voltam gyalog hazamenni".',
      examples: [
        { zh: '{那|nà}{我们|wǒ·men}{只好|zhǐ·hǎo}{换|huàn}{个|ge}{计划|jì·huà}{了|le}。', hu: 'Akkor kénytelenek vagyunk tervet változtatni.' },
        { zh: '{自行车|zì·xíng·chē}{被|bèi}{偷|tōu}{了|le}，{他|tā}{只好|zhǐ·hǎo}{走|zǒu}{着|zhe}{去|qù}{上|shàng}{课|kè}。', hu: 'Ellopták a biciklijét, kénytelen volt gyalog menni órára.' }
      ],
      mistakes: [
        { bad: '{我们|wǒ·men}{在|zài}{家|jiā}{只好|zhǐ·hǎo}{了|le}。', good: '{我们|wǒ·men}{只好|zhǐ·hǎo}{在|zài}{家|jiā}{了|le}。', why: 'A {只好|zhǐhǎo} az ige (vagy a {在|zài}) elé kerül.' }
      ]
    },
    {
      title: '{原来|yuánlái}', sub: 'kiderült, hogy … · régen',
      pattern: '{原来|yuán·lái} + (meglepő) felismerés · A + {原来|yuán·lái} + {是|shì} …',
      body: 'Az {原来|yuánlái} két jelentése: (1) „<b>kiderült, hogy …</b>, szóval …" — meglepett felismerés: {原来这个书店里还有咖啡馆|yuánlái zhège shūdiàn li hái yǒu kāfēiguǎn} „kiderült, hogy a könyvesboltban kávézó is van", {原来是你|yuánlái shì nǐ}！ „Szóval te vagy az!" (2) „<b>régen, korábban</b>": {这儿原来是一个工厂|zhèr yuánlái shì yí ge gōngchǎng} „ez régen gyár volt".',
      tables: [
        { caption: '{本来|běnlái} vagy {原来|yuánlái}?',
          head: ['Szó', 'Jelentés', 'Példa'],
          rows: [
            ['{本来|běn·lái}', 'eredeti terv (ami nem valósult meg)', '{我|wǒ}{本来|běn·lái}{想|xiǎng}{去|qù}，{可是|kě·shì}……'],
            ['{原来|yuán·lái}', 'kiderült, hogy …', '{原来|yuán·lái}{是|shì}{你|nǐ}！'],
            ['{原来|yuán·lái}', 'régen, korábban', '{这儿|zhèr}{原来|yuán·lái}{是|shì}{工厂|gōng·chǎng}。']
          ] }
      ],
      examples: [
        { zh: '{哇|wā}，{原来|yuán·lái}{这|zhè}{个|ge}{书店|shū·diàn}{里|li}{还|hái}{有|yǒu}{咖啡馆|kā·fēi·guǎn}！', hu: 'Hű, kiderült, hogy ebben a könyvesboltban kávézó is van!' },
        { zh: '{这儿|zhèr}{原来|yuán·lái}{是|shì}{一|yí}{个|ge}{老|lǎo}{工厂|gōng·chǎng}。', hu: 'Ez régen egy öreg gyár volt.' }
      ],
      mistakes: [
        { bad: '{本来|běn·lái}{是|shì}{你|nǐ}！（= szóval te vagy az!）', good: '{原来|yuán·lái}{是|shì}{你|nǐ}！', why: 'A meglepett felismerés szava az {原来|yuánlái}.' }
      ]
    }
  ],
  phrases: [
    { zh: '{原来|yuán·lái}{是|shì}{这样|zhè·yàng}！', hu: 'Szóval így áll a dolog!' },
    { zh: '{好像|hǎo·xiàng}{要|yào}{下|xià}{雨|yǔ}{了|le}。', hu: 'Úgy tűnik, esni fog.' },
    { zh: '{那|nà}{只好|zhǐ·hǎo}{这样|zhè·yàng}{了|le}。', hu: 'Akkor nincs mit tenni.' },
    { zh: '{据说|jù·shuō}……', hu: 'Azt mondják, …' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{新闻|xīn·wén}', pinyin: 'xīnwén', hu: 'hírek' },
        { zh: '{风|fēng}', pinyin: 'fēng', hu: 'szél' },
        { zh: '{刮|guā}', pinyin: 'guā', hu: '(szél) fúj' },
        { zh: '{据说|jù·shuō}', pinyin: 'jùshuō', hu: 'azt mondják, állítólag' },
        { zh: '{本来|běn·lái}', pinyin: 'běnlái', hu: 'eredetileg' },
        { zh: '{只好|zhǐ·hǎo}', pinyin: 'zhǐhǎo', hu: 'kénytelen' },
        { zh: '{原来|yuán·lái}', pinyin: 'yuánlái', hu: 'kiderült, hogy; régen' },
        { zh: '{危险|wēi·xiǎn}', pinyin: 'wēixiǎn', hu: 'veszélyes' },
        { zh: '{计划|jì·huà}', pinyin: 'jìhuà', hu: 'terv' },
        { zh: '{工厂|gōng·chǎng}', pinyin: 'gōngchǎng', hu: 'gyár' },
        { zh: '{变成|biàn·chéng}', pinyin: 'biànchéng', hu: 'valamivé válik' },
        { zh: '{安全|ān·quán}', pinyin: 'ānquán', hu: 'biztonságos' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{哇|wā}', pinyin: 'wā', hu: 'hű! (felkiáltás)' },
        { zh: '{城里|chéng·li}', pinyin: 'chéngli', hu: 'a városban' },
        { zh: '{里面|lǐ·miàn}', pinyin: 'lǐmiàn', hu: 'belül, benne' }
      ] }
  ],
  culture: [
    { title: 'Régi gyárakból kulturális negyedek', text: 'Kínában sok régi gyárépületet alakítottak át galériává, kávézóvá, könyvesbolttá. Pekingben a leghíresebb a „798-as" művészeti negyed ({艺术区|yìshùqū}): az egykori elektronikai gyár csarnokaiban ma kiállítások, műtermek és dizájnboltok vannak. Hétvégén fiatalok tömegei fotózkodnak a vörös téglás falak előtt.' },
    { title: 'Könyvesbolt mint közösségi tér', text: 'A nagyvárosokban egyre népszerűbbek az olyan könyvesboltok, amelyekben kávézó, kiállítótér, néha éjjel-nappali olvasóterem is van. Sok fiatal itt tölti a hétvégét: olvas, tanul, beszélget — még ha a könyveket később online rendeli is meg.' }
  ],
  reading: {
    title: '{计划|jì·huà}{变|biàn}{了|le}', titleHu: 'Változott a terv',
    text: [
      { zh: '{上|shàng}{个|ge}{星期六|xīng·qī·liù}，{我|wǒ}{和|hé}{刘芳|Liú Fāng}{本来|běn·lái}{打算|dǎ·suàn}{去|qù}{爬|pá}{长城|Cháng·chéng}。', hu: 'Múlt szombaton Liu Fanggal eredetileg a Nagy Falra akartunk felmászni.' },
      { zh: '{但是|dàn·shì}{新闻|xīn·wén}{说|shuō}{那|nà}{天|tiān}{有|yǒu}{大|dà}{风|fēng}，{据说|jù·shuō}{山|shān}{上|shang}{很|hěn}{危险|wēi·xiǎn}。', hu: 'A hírek szerint azonban aznap erős szél volt, és azt mondták, a hegyen veszélyes.' },
      { zh: '{我们|wǒ·men}{只好|zhǐ·hǎo}{换|huàn}{了|le}{计划|jì·huà}，{去|qù}{了|le}{一|yì}{家|jiā}{新|xīn}{开|kāi}{的|de}{书店|shū·diàn}。', hu: 'Kénytelenek voltunk tervet változtatni, és elmentünk egy új könyvesboltba.', par: true },
      { zh: '{原来|yuán·lái}{那|nà}{家|jiā}{书店|shū·diàn}{以前|yǐ·qián}{是|shì}{一|yí}{个|ge}{工厂|gōng·chǎng}，{里面|lǐ·miàn}{还|hái}{有|yǒu}{一|yí}{个|ge}{咖啡馆|kā·fēi·guǎn}。', hu: 'Kiderült, hogy az a könyvesbolt régen gyár volt, és még egy kávézó is van benne.' },
      { zh: '{我们|wǒ·men}{在|zài}{那儿|nàr}{看|kàn}{了|le}{一|yí}{下午|xià·wǔ}{的|de}{书|shū}，{好像|hǎo·xiàng}{比|bǐ}{爬|pá}{长城|Cháng·chéng}{还|hái}{开心|kāi·xīn}！', hu: 'Egész délután olvastunk ott — talán még jobb volt, mint a Nagy Fal!', par: true }
    ],
    words: [ { zh: '{开心|kāi·xīn}', hu: 'vidám, jókedvű' } ],
    questions: [
      { q: 'Mit terveztek eredetileg?', a: 'hogy felmásznak a Nagy Falra', wrong: ['hogy könyvesboltba mennek', 'hogy otthon maradnak', 'hogy moziba mennek'], why: '{本来打算去爬长城|běnlái dǎsuàn qù pá Chángchéng}.' },
      { q: 'Miért változott a terv?', a: 'erős szél volt, a hegyen veszélyes', wrong: ['esett az eső egész nap', 'Liu Fang beteg lett', 'nem kaptak jegyet a buszra'], why: '{有大风，据说山上很危险|yǒu dà fēng, jùshuō shān shang hěn wēixiǎn}.' },
      { q: 'Mi volt régen a könyvesbolt helyén?', a: 'egy gyár', wrong: ['egy iskola', 'egy kávézó', 'egy park'], why: '{以前是一个工厂|yǐqián shì yí ge gōngchǎng}.' },
      { q: 'Milyen lett végül a nap?', a: 'talán még jobb, mint a kirándulás', wrong: ['nagyon unalmas', 'fárasztó és hideg', 'rövid, mert hamar hazamentek'], why: '{好像比爬长城还开心|hǎoxiàng bǐ pá Chángchéng hái kāixīn}.' }
    ]
  },
  quiz: [
    { q: '„Úgy tűnik, esni fog."', a: '{好像|hǎo·xiàng}{要|yào}{下|xià}{雨|yǔ}{了|le}。', wrong: ['{要|yào}{下|xià}{雨|yǔ}{好像|hǎo·xiàng}{了|le}{吗|ma}。', '{下|xià}{雨|yǔ}{好像|hǎo·xiàng}{要|yào}{了|le}。', '{好像|hǎo·xiàng}{了|le}{要|yào}{下|xià}{雨|yǔ}。'], why: '{好像|hǎoxiàng} + állítás.', point: 1 },
    { q: 'Mit jelent: {他好像不在家|tā hǎoxiàng bú zài jiā}。', a: 'Úgy tűnik, nincs otthon.', wrong: ['Biztosan nincs otthon.', 'Nem szeret otthon lenni.', 'Mintha otthon lenne.'], why: '{好像|hǎoxiàng} „úgy tűnik".', point: 1 },
    { q: 'Mi a különbség: {听说|tīngshuō} · {据说|jùshuō}?', a: 'úgy hallottam (személyesen) · azt mondják (általában)', wrong: ['azt mondják (általában) · úgy hallottam (személyesen)', 'láttam · hallottam', 'tudom · nem tudom'], why: 'A {据说|jùshuō} általánosabb, hivatalosabb.', point: 2 },
    { q: '„Azt mondják, a hegyen nagyon veszélyes."', a: '{据说|jù·shuō}{山|shān}{上|shang}{很|hěn}{危险|wēi·xiǎn}。', wrong: ['{山|shān}{上|shang}{据说|jù·shuō}{危险|wēi·xiǎn}{很|hěn}。', '{据|jù}{山|shān}{上|shang}{说|shuō}{很|hěn}{危险|wēi·xiǎn}。', '{很|hěn}{危险|wēi·xiǎn}{据说|jù·shuō}{山|shān}{上|shang}{吗|ma}。'], why: '{据说|jùshuō} + mondat.', point: 2 },
    { q: '„Eredetileg a Nagy Falra akartunk menni."', a: '{我们|wǒ·men}{本来|běn·lái}{打算|dǎ·suàn}{去|qù}{长城|Cháng·chéng}。', wrong: ['{我们|wǒ·men}{打算|dǎ·suàn}{去|qù}{本来|běn·lái}{长城|Cháng·chéng}。', '{我们|wǒ·men}{去|qù}{长城|Cháng·chéng}{本来|běn·lái}{打算|dǎ·suàn}。', '{本来|běn·lái}{长城|Cháng·chéng}{我们|wǒ·men}{打算|dǎ·suàn}{去|qù}{吗|ma}。'], why: '{本来|běnlái} + az eredeti terv.', point: 3 },
    { q: 'Mit jelent?', zh: '{我|wǒ}{本来|běn·lái}{想|xiǎng}{去|qù}，{可是|kě·shì}{太|tài}{忙|máng}{了|le}。', a: 'El akartam menni, de túl elfoglalt voltam.', wrong: ['El akartam menni, és el is mentem.', 'Nem akartam elmenni, mert unalmas volt.', 'Elmentem, pedig elfoglalt voltam.'], why: '{本来|běnlái}: a terv nem valósult meg.', point: 3 },
    { q: '„Kénytelenek vagyunk otthon maradni."', a: '{我们|wǒ·men}{只好|zhǐ·hǎo}{在|zài}{家|jiā}{了|le}。', wrong: ['{我们|wǒ·men}{只|zhǐ}{在|zài}{家|jiā}{好|hǎo}{了|le}。', '{只好|zhǐ·hǎo}{在|zài}{家|jiā}{我们|wǒ·men}{吗|ma}。', '{我们|wǒ·men}{在|zài}{家|jiā}{只好|zhǐ·hǎo}{了|le}。'], why: '{只好|zhǐhǎo} + ige.', point: 4 },
    { q: 'Mit jelent a {只好|zhǐhǎo}?', a: 'kénytelen (nincs más választás)', wrong: ['csak jó, semmi más', 'szívesen, örömmel', 'végre, hosszú idő után'], why: '{只好换个计划|zhǐhǎo huàn ge jìhuà} „kénytelen tervet változtatni".', point: 4 },
    { q: '„Kiderült, hogy a boltban kávézó is van!"', a: '{原来|yuán·lái}{书店|shū·diàn}{里|li}{还|hái}{有|yǒu}{咖啡馆|kā·fēi·guǎn}！', wrong: ['{本来|běn·lái}{书店|shū·diàn}{里|li}{还|hái}{有|yǒu}{咖啡馆|kā·fēi·guǎn}{吗|ma}！', '{书店|shū·diàn}{里|li}{原来|yuán·lái}{咖啡馆|kā·fēi·guǎn}{还|hái}{有|yǒu}！', '{原来|yuán·lái}{还|hái}{书店|shū·diàn}{有|yǒu}{里|li}{咖啡馆|kā·fēi·guǎn}！'], why: 'Meglepett felismerés: {原来|yuánlái}.', point: 5 },
    { q: 'Mit jelent: {这儿原来是一个工厂|zhèr yuánlái shì yí ge gōngchǎng}。', a: 'Ez régen egy gyár volt.', wrong: ['Ez egy gyárnak tűnik.', 'Itt gyárat építenek.', 'Ez mindig is gyár marad.'], why: '{原来|yuánlái} „régen, korábban".', point: 5 },
    { q: 'Mit jelent: {原来是你|yuánlái shì nǐ}！', a: 'Szóval te vagy az!', wrong: ['Régen te is itt voltál.', 'Te leszel az.', 'Nem te vagy az.'], why: 'Meglepett felismerés.', point: 5 },
    { q: 'Melyiknek van „kiderült, hogy" jelentése?', a: '{原来|yuán·lái}', wrong: ['{本来|běn·lái}', '{只好|zhǐ·hǎo}', '{好像|hǎo·xiàng}'], why: 'A {本来|běnlái} az eredeti tervet jelöli.', point: 5 },
    { q: 'Mit jelent a {危险|wēixiǎn}?', a: 'veszélyes', wrong: ['biztonságos', 'érdekes', 'fárasztó'], why: 'Ellentéte: {安全|ānquán} „biztonságos".' },
    { q: 'Mit jelent a {新闻|xīnwén}?', a: 'hírek', wrong: ['újságpapír', 'időjárás', 'reklám'], why: '{看新闻|kàn xīnwén} „híreket néz".' },
    { q: 'Mit jelent: {这儿变成了书店|zhèr biànchéngle shūdiàn}。', a: 'Ebből könyvesbolt lett.', wrong: ['Itt régóta könyveket árulnak.', 'Ez a könyvesbolt bezárt.', 'Itt könyvesboltot keresnek.'], why: '{变成|biànchéng} „valamivé válik".' },
    { q: 'Mit jelent: {不过去哪儿呢|búguò qù nǎr ne}？', a: 'De hová menjünk?', wrong: ['Nem megyünk sehová.', 'Hová ment el?', 'Hogyan jutunk oda?'], why: '{不过|búguò} „de, azonban".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 3 · 20. LECKE — 自己, 互相, 舍不得, 一天比一天, 希望
   ════════════════════════════════════════════════════ */
{
  id: 'l50', no: 50, badge: '20', kicker: 'HSK 3 · 20. lecke', label: 'HSK 3 · 20. lecke',
  title: 'Igyunk a barátságra! — két év után',
  lead: 'Visszatekintesz és előre nézel: mit csinálsz már egyedül (自己翻译), hogyan segítettetek egymásnak (互相帮助), mitől nehéz megválni (舍不得离开), mi lett napról napra jobb (一天比一天好), és mit remélsz (希望…).',
  cando: [
    'Visszaható névmást használsz: 自己 („maga, saját").',
    'Kölcsönösséget fejezel ki: 互相 („egymás").',
    'Kifejezed, hogy nehéz megválni valamitől: 舍不得.',
    'Fokozatos fejlődést mondasz (一天比一天), és reményt fejezel ki (希望 + mondat).'
  ],
  intro: [
    'A HSK 3 utolsó leckéje: július van, véget ér a tanév. Anna, Wang Ming, Liu Fang és David együtt vacsoráznak, és visszatekintenek a két közös évre. Anna nem akar megválni Pekingtől — és kiderül, hogy nem is kell.',
    'Gratulálunk: ezzel a leckével a HSK 3 teljes nyelvtanát végigvetted! A záró lecke a búcsúzás, a visszatekintés és a jövőbe nézés szavait adja.'
  ],
  dialogue: {
    title: 'Búcsúvacsora',
    scene: 'Július, a tanév utolsó napja. Anna, Wang Ming, Liu Fang és David együtt vacsoráznak.',
    lines: [
      { who: 'David', zh: '{时间|shí·jiān}{过|guò}{得|de}{真|zhēn}{快|kuài}，{我们|wǒ·men}{认识|rèn·shi}{已经|yǐ·jīng}{两|liǎng}{年|nián}{了|le}。', hu: 'Milyen gyorsan repül az idő — már két éve ismerjük egymást.' },
      { who: 'Liu Fang', zh: '{是|shì}{啊|a}。{这|zhè}{两|liǎng}{年|nián}{我们|wǒ·men}{互相|hù·xiāng}{帮|bāng}{了|le}{很|hěn}{多|duō}{忙|máng}。', hu: 'Igen. Ebben a két évben sokat segítettünk egymásnak.' },
      { who: 'Wang Ming', zh: '{安娜|Ān·nà}{的|de}{汉语|Hàn·yǔ}{一|yì}{天|tiān}{比|bǐ}{一|yì}{天|tiān}{好|hǎo}，{现在|xiàn·zài}{连|lián}{合同|hé·tong}{都|dōu}{能|néng}{自己|zì·jǐ}{翻译|fān·yì}{了|le}！', hu: 'Anna kínaija napról napra jobb lett — most már szerződést is le tud fordítani egyedül!' },
      { who: 'Anna', zh: '{这|zhè}{都|dōu}{是|shì}{因为|yīn·wèi}{有|yǒu}{你们|nǐ·men}。{说|shuō}{真|zhēn}{的|de}，{我|wǒ}{真|zhēn}{舍|shě}{不|bu}{得|de}{离|lí}{开|kāi}{北京|Běi·jīng}。', hu: 'Ez mind nektek köszönhető. Őszintén szólva, nagyon nehéz lenne itthagyni Pekinget.' },
      { who: 'David', zh: '{那|nà}{你|nǐ}{就|jiù}{别|bié}{走|zǒu}{了|le}！{你|nǐ}{不|bú}{是|shì}{想|xiǎng}{读|dú}{研究生|yán·jiū·shēng}{吗|ma}？', hu: 'Akkor ne menj el! Hát nem azt akartad, hogy mesterképzésre mész?' },
      { who: 'Anna', zh: '{对|duì}，{我|wǒ}{已经|yǐ·jīng}{申请|shēn·qǐng}{了|le}{北京|Běi·jīng}{的|de}{一|yì}{所|suǒ}{大学|dà·xué}，{希望|xī·wàng}{九月|jiǔ·yuè}{能|néng}{继续|jì·xù}{在|zài}{这儿|zhèr}{学习|xué·xí}。', hu: 'Igen, már be is adtam a jelentkezésem egy pekingi egyetemre — remélem, szeptembertől itt folytathatom.' },
      { who: 'Liu Fang', zh: '{太|tài}{好|hǎo}{了|le}！{来|lái}，{为|wèi}{我们|wǒ·men}{的|de}{友谊|yǒu·yì}{干|gān}{杯|bēi}！', hu: 'Nagyszerű! Gyertek, igyunk a barátságunkra!' }
    ],
    notes: [
      'A {说真的|shuō zhēn de} „őszintén szólva"; a {离开|líkāi} „elhagy, eltávozik".',
      'A {不是|bú shì} … {吗|ma}？ szónoki kérdés: „hát nem …?" — {你不是想读研究生吗|nǐ bú shì xiǎng dú yánjiūshēng ma}？',
      'A {申请|shēnqǐng} „jelentkezik, kérvényez", a {所|suǒ} iskolák mérőszava, a {继续|jìxù} „folytat"; a {为|wèi} … {干杯|gān bēi} „koccint valamire", a {友谊|yǒuyì} „barátság".'
    ]
  },
  points: [
    {
      title: '{自己|zìjǐ}', sub: 'maga, saját maga, egyedül',
      pattern: '(A +) {自己|zì·jǐ} + ige · {自己|zì·jǐ}{的|de} + főnév',
      body: 'A {自己|zìjǐ} „maga" azt hangsúlyozza, hogy <b>valaki saját maga</b> teszi a dolgot, segítség nélkül: {她能自己翻译合同了|tā néng zìjǐ fānyì hétong le} „már egyedül is le tud fordítani egy szerződést", {你自己去吧|nǐ zìjǐ qù ba} „menj egyedül". Jelzőként: {自己的事|zìjǐ de shì} „a saját dolog", {自己的房间|zìjǐ de fángjiān} „saját szoba".',
      more: [
        'A személyes névmás mögött nyomatékosít: {我自己|wǒ zìjǐ} „én magam", {他们自己|tāmen zìjǐ} „ők maguk".',
        'Közmondásszerű tanács: {自己的事自己做|zìjǐ de shì zìjǐ zuò} „a saját dolgodat csináld meg magad".'
      ],
      examples: [
        { zh: '{现在|xiàn·zài}{她|tā}{连|lián}{合同|hé·tong}{都|dōu}{能|néng}{自己|zì·jǐ}{翻译|fān·yì}{了|le}。', hu: 'Most már szerződést is le tud fordítani egyedül.' },
        { zh: '{这|zhè}{个|ge}{蛋糕|dàn·gāo}{是|shì}{我|wǒ}{自己|zì·jǐ}{做|zuò}{的|de}。', hu: 'Ezt a tortát én magam sütöttem.' }
      ],
      mistakes: [
        { bad: '{这|zhè}{是|shì}{自己|zì·jǐ}{我|wǒ}{做|zuò}{的|de}。', good: '{这|zhè}{是|shì}{我|wǒ}{自己|zì·jǐ}{做|zuò}{的|de}。', why: 'A {自己|zìjǐ} a névmás után áll.' }
      ]
    },
    {
      title: '{互相|hùxiāng}', sub: 'egymást, kölcsönösen',
      pattern: 'A (többes) + {互相|hù·xiāng} + ige',
      body: 'A {互相|hùxiāng} „egymás, kölcsönösen" az ige előtt áll, alanya mindig több személy: {我们互相帮助|wǒmen hùxiāng bāngzhù} „segítünk egymásnak", {你们互相认识吗|nǐmen hùxiāng rènshi ma}？ „Ismeritek egymást?", {同学们要互相学习|tóngxuémen yào hùxiāng xuéxí} „a diákoknak tanulniuk kell egymástól".',
      examples: [
        { zh: '{这|zhè}{两|liǎng}{年|nián}{我们|wǒ·men}{互相|hù·xiāng}{帮|bāng}{了|le}{很|hěn}{多|duō}{忙|máng}。', hu: 'Ebben a két évben sokat segítettünk egymásnak.' },
        { zh: '{你们|nǐ·men}{互相|hù·xiāng}{认识|rèn·shi}{一下|yí·xià}{吧|ba}。', hu: 'Ismerkedjetek meg egymással.' }
      ],
      mistakes: [
        { bad: '{我们|wǒ·men}{帮助|bāng·zhù}{互相|hù·xiāng}。', good: '{我们|wǒ·men}{互相|hù·xiāng}{帮助|bāng·zhù}。', why: 'A {互相|hùxiāng} az ige elé kerül.' }
      ]
    },
    {
      title: '{舍不得|shěbude}', sub: 'nehéz megválni tőle; sajnálja',
      pattern: 'A + {舍|shě}{不|bu}{得|de} + ige / főnév',
      body: 'A {舍不得|shěbude} azt fejezi ki, hogy valaki <b>nem akar megválni</b> valamitől, vagy sajnálja feláldozni: {我真舍不得离开北京|wǒ zhēn shěbude líkāi Běijīng} „nagyon nehéz lenne itthagyni Pekinget", {舍不得你们|shěbude nǐmen} „nem akarok elválni tőletek", {他舍不得花钱|tā shěbude huā qián} „sajnálja a pénzt (nem szívesen költ)". Ellentéte a {舍得|shěde} „szívesen rááldoz".',
      examples: [
        { zh: '{说|shuō}{真|zhēn}{的|de}，{我|wǒ}{真|zhēn}{舍|shě}{不|bu}{得|de}{离|lí}{开|kāi}{北京|Běi·jīng}。', hu: 'Őszintén szólva, nagyon nehéz lenne itthagyni Pekinget.' },
        { zh: '{这|zhè}{件|jiàn}{大衣|dà·yī}{太|tài}{贵|guì}{了|le}，{我|wǒ}{舍|shě}{不|bu}{得|de}{买|mǎi}。', hu: 'Ez a kabát túl drága, sajnálom rá a pénzt.' }
      ]
    },
    {
      title: '{一天比一天|yì tiān bǐ yì tiān}', sub: 'napról napra',
      pattern: 'A + {一|yī} + időegység + {比|bǐ} + {一|yī} + időegység + melléknév',
      body: 'A {一天比一天|yì tiān bǐ yì tiān} „napról napra (egyik nap a másikhoz képest)" fokozatos változást ír le, ugyanúgy, mint a {越来越|yuè lái yuè} (HSK 3 3. lecke): {她的汉语一天比一天好|tā de Hànyǔ yì tiān bǐ yì tiān hǎo} „a kínaija napról napra jobb", {天气一天比一天热|tiānqì yì tiān bǐ yì tiān rè} „napról napra melegebb van". Évekkel: {一年比一年|yì nián bǐ yì nián} „évről évre".',
      examples: [
        { zh: '{安娜|Ān·nà}{的|de}{汉语|Hàn·yǔ}{一|yì}{天|tiān}{比|bǐ}{一|yì}{天|tiān}{好|hǎo}。', hu: 'Anna kínaija napról napra jobb.' },
        { zh: '{来|lái}{北京|Běi·jīng}{的|de}{留学生|liú·xué·shēng}{一|yì}{年|nián}{比|bǐ}{一|yì}{年|nián}{多|duō}。', hu: 'Évről évre több külföldi diák jön Pekingbe.' }
      ],
      mistakes: [
        { bad: '{一|yì}{天|tiān}{比|bǐ}{一|yì}{天|tiān}{很|hěn}{好|hǎo}', good: '{一|yì}{天|tiān}{比|bǐ}{一|yì}{天|tiān}{好|hǎo}', why: 'A {比|bǐ}-s szerkezetben nincs {很|hěn}.' }
      ]
    },
    {
      title: '{希望|xīwàng}', sub: 'remél, szeretné, ha',
      pattern: 'A + {希望|xī·wàng} + mondat · {有|yǒu}{希望|xī·wàng}',
      body: 'A {希望|xīwàng} „remél" után egy egész mondat állhat: {我希望九月能继续在这儿学习|wǒ xīwàng jiǔyuè néng jìxù zài zhèr xuéxí} „remélem, szeptembertől itt folytathatom", {希望你们常来|xīwàng nǐmen cháng lái} „remélem, gyakran eljöttök". Főnévként „remény": {还有希望|hái yǒu xīwàng} „még van remény".',
      examples: [
        { zh: '{希望|xī·wàng}{九月|jiǔ·yuè}{能|néng}{继续|jì·xù}{在|zài}{这儿|zhèr}{学习|xué·xí}。', hu: 'Remélem, szeptembertől itt folytathatom a tanulást.' },
        { zh: '{希望|xī·wàng}{我们|wǒ·men}{以后|yǐ·hòu}{常|cháng}{见|jiàn}{面|miàn}！', hu: 'Remélem, a jövőben gyakran találkozunk!' }
      ]
    }
  ],
  phrases: [
    { zh: '{时间|shí·jiān}{过|guò}{得|de}{真|zhēn}{快|kuài}！', hu: 'Milyen gyorsan repül az idő!' },
    { zh: '{说|shuō}{真|zhēn}{的|de}……', hu: 'Őszintén szólva …' },
    { zh: '{干|gān}{杯|bēi}！', hu: 'Egészségünkre! (Fenékig!)' },
    { zh: '{我们|wǒ·men}{保持|bǎo·chí}{联系|lián·xì}！', hu: 'Tartsuk a kapcsolatot!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{自己|zì·jǐ}', pinyin: 'zìjǐ', hu: 'maga, saját' },
        { zh: '{互相|hù·xiāng}', pinyin: 'hùxiāng', hu: 'egymás, kölcsönösen' },
        { zh: '{舍不得|shě·bu·de}', pinyin: 'shěbude', hu: 'nehéz megválni tőle; sajnálja' },
        { zh: '{离开|lí·kāi}', pinyin: 'líkāi', hu: 'elhagy, eltávozik' },
        { zh: '{希望|xī·wàng}', pinyin: 'xīwàng', hu: 'remél; remény' },
        { zh: '{申请|shēn·qǐng}', pinyin: 'shēnqǐng', hu: 'jelentkezik, kérvényez' },
        { zh: '{继续|jì·xù}', pinyin: 'jìxù', hu: 'folytat' },
        { zh: '{友谊|yǒu·yì}', pinyin: 'yǒuyì', hu: 'barátság' },
        { zh: '{干杯|gān bēi}', pinyin: 'gān bēi', hu: 'koccint, „fenékig"' },
        { zh: '{帮助|bāng·zhù}', pinyin: 'bāngzhù', hu: 'segít; segítség' },
        { zh: '{花|huā}', pinyin: 'huā', hu: 'költ (pénzt, időt)' },
        { zh: '{所|suǒ}', pinyin: 'suǒ', hu: 'iskola, intézmény (mérőszó)' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{舍得|shě·de}', pinyin: 'shěde', hu: 'szívesen rááldoz' },
        { zh: '{保持联系|bǎo·chí lián·xì}', pinyin: 'bǎochí liánxì', hu: 'tartja a kapcsolatot' },
        { zh: '{匈牙利|Xiōng·yá·lì}', pinyin: 'Xiōngyálì', hu: 'Magyarország' }
      ] }
  ],
  culture: [
    { title: 'Koccintás', text: 'A {干杯|gān bēi} szó szerint „szárítsd ki a poharat" — kínai vacsorákon gyakori, hogy valaki felállva köszönti a társaságot, és mindenki iszik. A fiatalabb, alacsonyabb rangú vendég koccintáskor kicsit lejjebb tartja a poharát, mint az idősebbé. Aki nem iszik alkoholt, nyugodtan koccinthat teával vagy üdítővel.' },
    { title: 'Búcsúzáskor', text: 'Búcsúnál gyakori jókívánságok: {一路顺风|yílù shùnfēng} „jó utat (kedvező szelet)", {保持联系|bǎochí liánxì} „tartsuk a kapcsolatot", és a régies, de kedves {后会有期|hòu huì yǒu qī} „még találkozunk". A barátok ilyenkor apró ajándékot adnak egymásnak — és sokszor ki is kísérik a távozót a reptérre.' }
  ],
  reading: {
    title: '{两|liǎng}{年|nián}{的|de}{北京|Běi·jīng}{生活|shēng·huó}', titleHu: 'Két év Pekingben',
    text: [
      { zh: '{两|liǎng}{年|nián}{前|qián}，{我|wǒ}{一|yí}{个|ge}{人|rén}{来|lái}{到|dào}{了|le}{北京|Běi·jīng}，{连|lián}{一|yí}{个|ge}{朋友|péng·you}{也|yě}{没|méi}{有|yǒu}。', hu: 'Két évvel ezelőtt egyedül érkeztem Pekingbe, egyetlen barátom sem volt.' },
      { zh: '{现在|xiàn·zài}{我|wǒ}{有|yǒu}{了|le}{很|hěn}{多|duō}{好|hǎo}{朋友|péng·you}，{我们|wǒ·men}{经常|jīng·cháng}{互相|hù·xiāng}{帮助|bāng·zhù}。', hu: 'Most sok jó barátom van, és gyakran segítünk egymásnak.' },
      { zh: '{我|wǒ}{的|de}{汉语|Hàn·yǔ}{一|yì}{天|tiān}{比|bǐ}{一|yì}{天|tiān}{好|hǎo}，{很|hěn}{多|duō}{事|shì}{都|dōu}{能|néng}{自己|zì·jǐ}{做|zuò}{了|le}。', hu: 'A kínaim napról napra jobb lett, sok mindent már egyedül is el tudok intézni.', par: true },
      { zh: '{我|wǒ}{舍|shě}{不|bu}{得|de}{离|lí}{开|kāi}{这里|zhè·lǐ}，{所以|suǒ·yǐ}{申请|shēn·qǐng}{了|le}{北京|Běi·jīng}{的|de}{研究生|yán·jiū·shēng}。', hu: 'Nem akarok megválni ettől a helytől, ezért jelentkeztem egy pekingi mesterképzésre.' },
      { zh: '{我|wǒ}{希望|xī·wàng}{以后|yǐ·hòu}{能|néng}{用|yòng}{汉语|Hàn·yǔ}{工作|gōng·zuò}，{让|ràng}{更|gèng}{多|duō}{的|de}{匈牙利|Xiōng·yá·lì}{人|rén}{了解|liǎo·jiě}{中国|Zhōng·guó}。', hu: 'Remélem, a jövőben kínaiul dolgozhatok, és még több magyarral ismertethetem meg Kínát.', par: true }
    ],
    words: [ { zh: '{这里|zhè·lǐ}', hu: 'itt, ez a hely' }, { zh: '{匈牙利|Xiōng·yá·lì}', hu: 'Magyarország' } ],
    questions: [
      { q: 'Hány barátja volt Annának, amikor Pekingbe érkezett?', a: 'egy sem', wrong: ['kettő', 'nagyon sok', 'csak Wang Ming'], why: '{连一个朋友也没有|lián yí ge péngyou yě méiyǒu}.' },
      { q: 'Mit csinálnak most a barátaival?', a: 'gyakran segítenek egymásnak', wrong: ['ritkán találkoznak', 'mind hazautaztak', 'egy cégnél dolgoznak'], why: '{我们经常互相帮助|wǒmen jīngcháng hùxiāng bāngzhù}.' },
      { q: 'Miért jelentkezett pekingi mesterképzésre?', a: 'nem akar megválni a várostól', wrong: ['mert otthon nem vették fel', 'mert a szülei kérték', 'mert ott ingyenes a képzés'], why: '{我舍不得离开这里|wǒ shěbude líkāi zhèlǐ}.' },
      { q: 'Mit remél a jövőre?', a: 'kínaiul dolgozni, és Kínát megismertetni a magyarokkal', wrong: ['hazaköltözni Budapestre, és angolt tanítani', 'saját céget alapítani Pekingben', 'kínaitanár lenni Sanghajban'], why: '{希望以后能用汉语工作，让更多的匈牙利人了解中国|xīwàng yǐhòu néng yòng Hànyǔ gōngzuò, ràng gèng duō de Xiōngyálìrén liǎojiě Zhōngguó}.' }
    ]
  },
  quiz: [
    { q: '„Ezt én magam fordítottam le."', a: '{这|zhè}{是|shì}{我|wǒ}{自己|zì·jǐ}{翻译|fān·yì}{的|de}。', wrong: ['{这|zhè}{是|shì}{自己|zì·jǐ}{我|wǒ}{翻译|fān·yì}{的|de}{吗|ma}。', '{我|wǒ}{翻译|fān·yì}{自己|zì·jǐ}{这|zhè}{是|shì}{的|de}。', '{这|zhè}{是|shì}{我|wǒ}{翻译|fān·yì}{自己|zì·jǐ}{的|de}。'], why: 'Névmás + {自己|zìjǐ} + ige.', point: 1 },
    { q: 'Mit jelent: {自己的事自己做|zìjǐ de shì zìjǐ zuò}。', a: 'A saját dolgodat csináld meg magad.', wrong: ['Mások dolgát is csináld meg.', 'Csináld meg, amit mondtam.', 'Ne csinálj semmit egyedül.'], why: '{自己|zìjǐ} „maga, saját".', point: 1 },
    { q: 'Mit jelent: {你自己去吧|nǐ zìjǐ qù ba}。', a: 'Menj egyedül (magad).', wrong: ['Menjünk együtt.', 'Ne menj el.', 'Majd én megyek helyetted.'], why: '{自己|zìjǐ} + ige: segítség nélkül.', point: 1 },
    { q: '„Segítünk egymásnak."', a: '{我们|wǒ·men}{互相|hù·xiāng}{帮助|bāng·zhù}。', wrong: ['{我们|wǒ·men}{帮助|bāng·zhù}{互相|hù·xiāng}。', '{互相|hù·xiāng}{我们|wǒ·men}{帮助|bāng·zhù}{了|le}{吗|ma}。', '{我们|wǒ·men}{帮助|bāng·zhù}{我们|wǒ·men}{互相|hù·xiāng}。'], why: '{互相|hùxiāng} + ige.', point: 2 },
    { q: 'Mit jelent a {互相|hùxiāng}?', a: 'egymást, kölcsönösen', wrong: ['magam, magad', 'mindenki, az összes', 'együtt, egy helyen'], why: '{互相学习|hùxiāng xuéxí} „tanulnak egymástól".', point: 2 },
    { q: '„Nagyon nehéz itthagyni Pekinget."', a: '{我|wǒ}{真|zhēn}{舍|shě}{不|bu}{得|de}{离|lí}{开|kāi}{北京|Běi·jīng}。', wrong: ['{我|wǒ}{真|zhēn}{不|bù}{舍|shě}{得|de}{北京|Běi·jīng}{离|lí}{开|kāi}{了|le}。', '{我|wǒ}{离|lí}{开|kāi}{北京|Běi·jīng}{舍|shě}{不|bu}{得|de}{真|zhēn}。', '{舍|shě}{不|bu}{得|de}{我|wǒ}{真|zhēn}{北京|Běi·jīng}{离|lí}{开|kāi}。'], why: '{舍不得|shěbude} + ige.', point: 3 },
    { q: 'Mit jelent: {他舍不得花钱|tā shěbude huā qián}。', a: 'Sajnálja a pénzt (nem szívesen költ).', wrong: ['Nincs egy fillérje sem.', 'Rengeteg pénzt költ el.', 'Sok pénzt keres.'], why: '{舍不得|shěbude} „sajnálja".', point: 3 },
    { q: '„A kínaija napról napra jobb."', a: '{她|tā}{的|de}{汉语|Hàn·yǔ}{一|yì}{天|tiān}{比|bǐ}{一|yì}{天|tiān}{好|hǎo}。', wrong: ['{她|tā}{的|de}{汉语|Hàn·yǔ}{一|yì}{天|tiān}{一|yì}{天|tiān}{比|bǐ}{好|hǎo}。', '{她|tā}{的|de}{汉语|Hàn·yǔ}{比|bǐ}{一|yì}{天|tiān}{好|hǎo}{一|yì}{天|tiān}。', '{她|tā}{的|de}{汉语|Hàn·yǔ}{好|hǎo}{一|yì}{天|tiān}{比|bǐ}{一|yì}{天|tiān}。'], why: '{一天比一天|yì tiān bǐ yì tiān} + melléknév.', point: 4 },
    { q: 'Melyik fejez ki hasonlót, mint az {一天比一天|yì tiān bǐ yì tiān}?', a: '{越来越|yuè lái yuè}', wrong: ['{差不多|chà·bu·duō}', '{一点儿也不|yì·diǎnr yě bù}', '{一边|yì·biān}'], why: 'Mindkettő fokozatos változás.', point: 4 },
    { q: '„Remélem, szeptemberben folytathatom."', a: '{我|wǒ}{希望|xī·wàng}{九月|jiǔ·yuè}{能|néng}{继续|jì·xù}{学习|xué·xí}。', wrong: ['{我|wǒ}{九月|jiǔ·yuè}{希望|xī·wàng}{学习|xué·xí}{能|néng}{继续|jì·xù}{了|le}{吗|ma}。', '{希望|xī·wàng}{我|wǒ}{继续|jì·xù}{能|néng}{九月|jiǔ·yuè}{学习|xué·xí}。', '{我|wǒ}{继续|jì·xù}{希望|xī·wàng}{九月|jiǔ·yuè}{学习|xué·xí}。'], why: '{希望|xīwàng} + mondat.', point: 5 },
    { q: 'Mit jelent: {希望你们常来|xīwàng nǐmen cháng lái}！', a: 'Remélem, gyakran eljöttök!', wrong: ['Gyakran eljöttetek.', 'Ne gyertek túl gyakran!', 'Remélem, ma eljöttök.'], why: '{希望|xīwàng} „remél".', point: 5 },
    { q: 'Mit jelent: {你不是想读研究生吗|nǐ bú shì xiǎng dú yánjiūshēng ma}？', a: 'Hát nem azt akartad, hogy mesterképzésre mész?', wrong: ['Nem akarsz mesterképzésre menni?', 'Miért nem mentél mesterképzésre?', 'Mikor mész mesterképzésre?'], why: '{不是|bú shì} … {吗|ma}: szónoki kérdés.' },
    { q: 'Mit jelent: {为我们的友谊干杯|wèi wǒmen de yǒuyì gān bēi}！', a: 'Igyunk a barátságunkra!', wrong: ['Köszönöm a barátságot!', 'Barátok maradunk!', 'Ne igyunk többet!'], why: '{为|wèi} … {干杯|gān bēi} „koccint valamire".' },
    { q: 'Mit jelent a {继续|jìxù}?', a: 'folytat', wrong: ['befejez', 'elkezd', 'abbahagy'], why: '{继续学习|jìxù xuéxí} „folytatja a tanulást".' },
    { q: 'Mit jelent a {申请|shēnqǐng}?', a: 'jelentkezik, kérvényez', wrong: ['elutasít, visszautasít', 'felvesz, alkalmaz', 'vizsgázik, felel'], why: '{申请大学|shēnqǐng dàxué} „egyetemre jelentkezik".' },
    { q: 'Mit jelent a {离开|líkāi}?', a: 'elhagy, eltávozik', wrong: ['megérkezik', 'visszatér', 'ott marad'], why: '{离开北京|líkāi Běijīng} „elhagyja Pekinget".' }
  ]
}

);
