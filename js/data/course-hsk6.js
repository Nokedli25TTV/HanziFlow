/* ====================================================
   HANZIFLOW — a HSK 6 leckéi (l91–l110)
   ----------------------------------------------------
   A leckék sémája és a jelölés: js/course.js. Csak akkor töltődik be, ha a szint kell (HanziFlowCourse.need).
   🔴 A lecke `id`-je és a quiz tömb sorrendje azonosító: új kérdés csak a tömb végére.
   ==================================================== */

HANZIFLOW_COURSE.push(

/* ════════════════════════════════════════════════════
   HSK 6 · 1. LECKE — 鉴于, 本着, 凭 · 凭借, 一经…就, 务必
   ════════════════════════════════════════════════════ */
{
  id: 'l91', no: 91, badge: '1', kicker: 'HSK 6 · 1. lecke', label: 'HSK 6 · 1. lecke',
  title: 'Az európai iroda — feltétlenül huszonnégy órán belül',
  lead: 'Új vezetőként hivatalos nyelven indokolsz (鉴于), elvekre hivatkozol (本着), megmondod, mire támaszkodsz (凭), mi történik, amint valami megvalósul (一经…就), és nyomatékosan kérsz (务必).',
  cando: [
    'Hivatalos döntést indokolsz: 鉴于…，决定….',
    'Elvre, hozzáállásra hivatkozol: 本着…的原则.',
    'Megmondod, mire támaszkodva sikerül valami: 凭 / 凭借….',
    'Szabályt és nyomatékos kérést fogalmazol: 一经…就…, 务必….'
  ],
  intro: [
    'Anna hazatért Budapestre, és átvette a cég európai irodájának vezetését. Az első héten videóhívásban beszél Chen igazgatóval Sanghajból, mellette ül Péter, az iroda magyar munkatársa.',
    'A HSK 6 a hivatalos, írott kínai felé visz: értekezletek, levelek, közlemények nyelve. Ebben a leckében a munkahelyi hivatalos fordulatokkal kezdünk.'
  ],
  dialogue: {
    title: 'Videóhívás Sanghajjal',
    scene: 'Hétfő reggel, a budapesti irodában. Anna, Péter és — a képernyőn — Chen igazgató.',
    lines: [
      { who: 'Chen', zh: '{安娜|Ān·nà}，{鉴于|jiàn yú}{你|nǐ}{在|zài}{中国|Zhōng·guó}{工作|gōng·zuò}{过|guo}{四|sì}{年|nián}，{总部|zǒng bù}{决定|jué·dìng}{由|yóu}{你|nǐ}{全面|quán miàn}{负责|fù zé}{欧洲|Ōu·zhōu}{市场|shì chǎng}。', hu: 'Anna, tekintettel arra, hogy négy évig dolgoztál Kínában, a központ úgy döntött, hogy te felelsz teljes körűen az európai piacért.' },
      { who: 'Anna', zh: '{谢谢|xiè·xie}{您|nín}{的|de}{信任|xìn rèn}。{我|wǒ}{会|huì}{本着|běn·zhe}{互相|hù xiāng}{尊重|zūn zhòng}{的|de}{原则|yuán zé}，{和|hé}{中|Zhōng}{欧|Ōu}{两|liǎng}{边|biān}{的|de}{同事|tóng shì}{好好|hǎo hǎo}{合作|hé zuò}。', hu: 'Köszönöm a bizalmat. A kölcsönös tisztelet elve alapján fogok együttműködni a kínai és az európai kollégákkal.' },
      { who: 'Chen', zh: '{凭|píng}{你|nǐ}{的|de}{经验|jīng yàn}{和|hé}{语言|yǔ yán}{能力|néng lì}，{我|wǒ}{相信|xiāng·xìn}{一定|yí dìng}{没|méi}{问题|wèn·tí}。{下|xià}{个|ge}{月|yuè}{周杰|Zhōu Jié}{也|yě}{会|huì}{来|lái}{布达佩斯|Bù·dá·pèi·sī}{帮|bāng}{你|nǐ}。', hu: 'A tapasztalatod és a nyelvtudásod mellett biztos vagyok benne, hogy menni fog. Jövő hónapban Zhou Jie is jön Budapestre segíteni.' },
      { who: 'Péter', zh: '{太|tài}{好|hǎo}{了|le}！{不过|bú·guò}{我们|wǒ·men}{的|de}{中文|Zhōng·wén}{网站|wǎng zhàn}{一经|yì jīng}{上线|shàng xiàn}，{就|jiù}{会|huì}{有|yǒu}{很|hěn}{多|duō}{中国|Zhōng·guó}{客户|kè hù}{来|lái}{咨询|zī xún}。', hu: 'Nagyszerű! Csakhogy amint elindul a kínai nyelvű honlapunk, rengeteg kínai ügyfél fog érdeklődni.' },
      { who: 'Anna', zh: '{所以|suǒ·yǐ}{客服|kè fú}{人员|rén yuán}{务必|wù bì}{在|zài}{二十四|èr shí sì}{小时|xiǎo·shí}{之内|zhī nèi}{回复|huí fù}{每|měi}{一|yì}{封|fēng}{邮件|yóu·jiàn}。', hu: 'Ezért az ügyfélszolgálatnak minden e-mailre feltétlenül huszonnégy órán belül válaszolnia kell.' },
      { who: 'Chen', zh: '{对|duì}，{客户|kè hù}{的|de}{第一|dì yī}{印象|yìn·xiàng}{非常|fēi·cháng}{重要|zhòng yào}。{有|yǒu}{什么|shén·me}{困难|kùn·nan}，{随时|suí shí}{跟|gēn}{我|wǒ}{联系|lián·xì}。', hu: 'Igen, az ügyfél első benyomása nagyon fontos. Ha bármi nehézség adódik, bármikor keress meg.' },
      { who: 'Anna', zh: '{好|hǎo}{的|de}。{彼得|Bǐ·dé}，{明天|míng·tiān}{上午|shàng·wǔ}{九|jiǔ}{点|diǎn}{开|kāi}{会|huì}，{我们|wǒ·men}{把|bǎ}{下|xià}{个|ge}{月|yuè}{的|de}{计划|jì·huà}{定|dìng}{下来|xià·lái}。', hu: 'Rendben. Péter, holnap délelőtt kilenckor megbeszélés, véglegesítjük a jövő havi tervet.' }
    ],
    notes: [
      'A {总部|zǒngbù} „központ, anyavállalat", ellentéte a {分公司|fēngōngsī} „fiókcég, fiókiroda".',
      'A {彼得|Bǐdé} a „Péter" név bevett kínai alakja: a magyar neveket hangzás szerint írják át.',
      'A {定下来|dìng xiàlái} „véglegesít": a {下来|xiàlái} itt a rögzülést jelzi (HSK 4 13. lecke).'
    ]
  },
  points: [
    {
      title: '{鉴于|jiànyú}', sub: 'tekintettel arra, hogy …',
      pattern: '{鉴于|jiàn yú} + helyzet，(alany) + döntés / javaslat',
      body: 'A {鉴于|jiànyú} írott, hivatalos kötőszó: egy ismert tényre hivatkozva vezeti be a <b>döntést vagy javaslatot</b>. {鉴于你在中国工作过四年|jiànyú nǐ zài Zhōngguó gōngzuò guo sì nián}，{总部决定|zǒngbù juédìng} …. Közel áll a {由于|yóuyú}-hoz (HSK 4 7. lecke), de a {鉴于|jiànyú} után mérlegelés, döntés jön, nem egyszerű következmény.',
      examples: [
        { zh: '{鉴于|jiàn yú}{天气|tiān·qì}{原因|yuán yīn}，{今天|jīn·tiān}{的|de}{航班|háng bān}{全部|quán bù}{取消|qǔ xiāo}。', hu: 'Az időjárásra való tekintettel a mai járatokat mind törölték.' },
        { zh: '{鉴于|jiàn yú}{他|tā}{的|de}{表现|biǎo xiàn}，{公司|gōng·sī}{决定|jué·dìng}{给|gěi}{他|tā}{加|jiā}{薪|xīn}。', hu: 'A teljesítményére való tekintettel a cég úgy döntött, hogy emeli a fizetését.' }
      ]
    },
    {
      title: '{本着|běnzhe}', sub: '… szellemében, … elve alapján',
      pattern: '{本着|běn·zhe} + … {的|de} + {原则|yuán zé} / {精神|jīng shén} / {态度|tài·dù}，+ cselekvés',
      body: 'A {本着|běnzhe} azt mondja meg, <b>milyen elv, szellem vagy hozzáállás</b> szerint cselekszünk. Szinte mindig ezek a főnevek követik: {原则|yuánzé} „elv", {精神|jīngshén} „szellem", {态度|tàidù} „hozzáállás". {本着互相尊重的原则|běnzhe hùxiāng zūnzhòng de yuánzé} „a kölcsönös tisztelet elve alapján".',
      examples: [
        { zh: '{我们|wǒ·men}{本着|běn·zhe}{公平|gōng píng}{的|de}{原则|yuán zé}{选择|xuǎn zé}{合作|hé zuò}{伙伴|huǒ bàn}。', hu: 'A méltányosság elve alapján választunk partnert.' },
        { zh: '{本着|běn·zhe}{认真|rèn·zhēn}{负责|fù zé}{的|de}{态度|tài·dù}，{他|tā}{又|yòu}{检查|jiǎn chá}{了|le}{一|yí}{遍|biàn}。', hu: 'Felelősségteljes hozzáállással még egyszer átnézte.' }
      ]
    },
    {
      title: '{凭|píng} · {凭借|píngjiè}', sub: '…-ra támaszkodva, … révén',
      pattern: '{凭|píng} / {凭借|píng jiè} + képesség, eszköz + ige',
      body: 'A {凭|píng} (írottan {凭借|píngjiè}) azt mondja meg, <b>mire támaszkodva</b> sikerül vagy történik valami: {凭你的经验|píng nǐ de jīngyàn} „a tapasztalatod révén". Hivatalos szövegben feltételt is jelöl: {凭票入场|píng piào rù chǎng} „belépés jeggyel". Kérdésben számonkérés: {你凭什么这么说|nǐ píng shénme zhème shuō}？ „Mi alapján mondod ezt?"',
      examples: [
        { zh: '{她|tā}{凭|píng}{自己|zì jǐ}{的|de}{努力|nǔ lì}{考|kǎo}{上|shàng}{了|le}{北京|Běi·jīng}{大学|dà xué}。', hu: 'A saját erejéből jutott be a Pekingi Egyetemre.' },
        { zh: '{凭借|píng jiè}{这|zhè}{部|bù}{电影|diàn·yǐng}，{他|tā}{获得|huò dé}{了|le}{最|zuì}{佳|jiā}{导演|dǎo yǎn}{奖|jiǎng}。', hu: 'Ezzel a filmmel elnyerte a legjobb rendezőnek járó díjat.' }
      ],
      mistakes: [
        { bad: '{凭|píng}{他|tā}{很|hěn}{努力|nǔ lì}，{他|tā}{成功|chéng gōng}{了|le}。', good: '{凭|píng}{着|zhe}{自己|zì jǐ}{的|de}{努力|nǔ lì}，{他|tā}{成功|chéng gōng}{了|le}。', why: 'A {凭|píng} után főnévi kifejezés áll (ami segít), nem egész mondat.' }
      ]
    },
    {
      title: '{一经|yìjīng} … {就|jiù}', sub: 'amint egyszer …, (máris) …',
      pattern: '{一经|yì jīng} + ige，{就|jiù} / {便|biàn} / {立即|lì jí} + következmény',
      body: 'Az {一经|yìjīng} azt jelenti: ha valami <b>egyszer megtörténik</b>, annak rögtön meglesz a következménye. Írott, hivatalos fordulat, szabályzatokban és közleményekben gyakori: {一经发现|yìjīng fāxiàn}，{立即处理|lìjí chǔlǐ} „ha kiderül, azonnal intézkedünk".',
      examples: [
        { zh: '{商品|shāng pǐn}{一经|yì jīng}{售出|shòu chū}，{概|gài}{不|bú}{退|tuì}{换|huàn}。', hu: 'Az eladott árut nem cseréljük vissza.' },
        { zh: '{我们|wǒ·men}{的|de}{网站|wǎng zhàn}{一经|yì jīng}{上线|shàng xiàn}，{就|jiù}{受到|shòu dào}{了|le}{客户|kè hù}{的|de}{欢迎|huān·yíng}。', hu: 'A honlapunk, amint elindult, rögtön népszerű lett az ügyfelek körében.' }
      ]
    },
    {
      title: '{务必|wùbì}', sub: 'feltétlenül, mindenképpen',
      pattern: '({请|qǐng}) + A + {务必|wù bì} + ige',
      body: 'A {务必|wùbì} nyomatékos <b>kérés vagy előírás</b>: „ezt feltétlenül meg kell tenni". Hivatalos hangvételű; a beszélt nyelvben az {一定要|yídìng yào} felel meg neki. Tagadva: {务必不要|wùbì bú yào} „semmiképp ne".',
      examples: [
        { zh: '{请|qǐng}{各位|gè wèi}{务必|wù bì}{在|zài}{周五|zhōu wǔ}{以前|yǐ qián}{提交|tí jiāo}{报告|bào gào}。', hu: 'Kérem, hogy mindenki feltétlenül péntek előtt adja le a jelentését.' },
        { zh: '{这|zhè}{件|jiàn}{事|shì}{非常|fēi·cháng}{重要|zhòng yào}，{你|nǐ}{务必|wù bì}{亲自|qīn zì}{去|qù}{一|yí}{趟|tàng}。', hu: 'Ez nagyon fontos, mindenképp menj el személyesen.' }
      ]
    }
  ],
  phrases: [
    { zh: '{请|qǐng}{多|duō}{多|duō}{指教|zhǐ jiào}。', hu: 'Kérem, segítsenek a tanácsaikkal. (bemutatkozáskor)' },
    { zh: '{我|wǒ}{会|huì}{尽|jìn}{全力|quán lì}。', hu: 'Minden tőlem telhetőt megteszek.' },
    { zh: '{有|yǒu}{问题|wèn·tí}{随时|suí shí}{联系|lián·xì}。', hu: 'Ha gond van, bármikor keress.' },
    { zh: '{合作|hé zuò}{愉快|yú kuài}！', hu: 'Jó együttműködést!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{鉴于|jiàn yú}', pinyin: 'jiànyú', hu: 'tekintettel arra, hogy' },
        { zh: '{本着|běn·zhe}', pinyin: 'běnzhe', hu: '… szellemében, alapján' },
        { zh: '{凭借|píng jiè}', pinyin: 'píngjiè', hu: '…-ra támaszkodva' },
        { zh: '{一经|yì jīng}', pinyin: 'yìjīng', hu: 'amint egyszer' },
        { zh: '{务必|wù bì}', pinyin: 'wùbì', hu: 'feltétlenül' },
        { zh: '{总部|zǒng bù}', pinyin: 'zǒngbù', hu: 'központ, anyavállalat' },
        { zh: '{原则|yuán zé}', pinyin: 'yuánzé', hu: 'elv' },
        { zh: '{全面|quán miàn}', pinyin: 'quánmiàn', hu: 'teljes körű, átfogó' },
        { zh: '{上线|shàng xiàn}', pinyin: 'shàngxiàn', hu: 'elindul (online)' },
        { zh: '{咨询|zī xún}', pinyin: 'zīxún', hu: 'érdeklődik, tanácsot kér' },
        { zh: '{回复|huí fù}', pinyin: 'huífù', hu: 'válaszol (levélre)' },
        { zh: '{尊重|zūn zhòng}', pinyin: 'zūnzhòng', hu: 'tisztel, tiszteletben tart' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{分公司|fēn gōng sī}', pinyin: 'fēngōngsī', hu: 'fiókcég, fióktelep' },
        { zh: '{视频会议|shì pín huì yì}', pinyin: 'shìpín huìyì', hu: 'videókonferencia' },
        { zh: '{上任|shàng rèn}', pinyin: 'shàngrèn', hu: 'hivatalba lép' },
        { zh: '{指教|zhǐ jiào}', pinyin: 'zhǐjiào', hu: 'útmutatás, tanács' }
      ] }
  ],
  culture: [
    { title: 'Megszólítás a munkahelyen', text: 'Kínai cégeknél a feletteseket a beosztásukkal szólítják: {陈经理|Chén jīnglǐ}, {刘总|Liú zǒng}. Az egyenrangú kollégák között a {小王|Xiǎo Wáng} (fiatalabbnak) és a {老李|Lǎo Lǐ} (idősebbnek) a szokásos. Új munkahelyen a bemutatkozás végén elhangzik: {请多多指教|qǐng duōduō zhǐjiào}.' },
    { title: 'Központ és fiók', text: 'A kínai vállalatok erősen központosítottak: a nagy döntéseket a {总部|zǒngbù} hozza, a fiókok vezetői {请示|qǐngshì} „engedélyt kérnek" és {汇报|huìbào} „beszámolnak". Egy külföldi iroda vezetője ezért gyakran két munkakultúra között közvetít.' }
  ],
  reading: {
    title: '{安娜|Ān·nà}{的|de}{新|xīn}{工作|gōng·zuò}', titleHu: 'Anna új munkája',
    text: [
      { zh: '{回|huí}{到|dào}{布达佩斯|Bù·dá·pèi·sī}{以后|yǐ·hòu}，{安娜|Ān·nà}{成|chéng}{了|le}{公司|gōng·sī}{欧洲|Ōu·zhōu}{办公室|bàn gōng shì}{的|de}{负责人|fù zé rén}。', hu: 'Budapestre visszatérve Anna lett a cég európai irodájának vezetője.' },
      { zh: '{凭|píng}{着|zhe}{在|zài}{中国|Zhōng·guó}{积累|jī lěi}{的|de}{经验|jīng yàn}，{她|tā}{很|hěn}{快|kuài}{就|jiù}{适应|shì yìng}{了|le}{新|xīn}{的|de}{角色|jué sè}。', hu: 'A Kínában szerzett tapasztalatára támaszkodva hamar beletanult az új szerepébe.' },
      { zh: '{她|tā}{本着|běn·zhe}“{客户|kè hù}{第一|dì yī}”{的|de}{原则|yuán zé}，{要求|yāo qiú}{大家|dà·jiā}{务必|wù bì}{当天|dàng tiān}{回复|huí fù}{客户|kè hù}{的|de}{邮件|yóu·jiàn}。', hu: 'Az „ügyfél az első" elve alapján megkövetelte, hogy mindenki még aznap válaszoljon az ügyfelek e-mailjeire.', par: true },
      { zh: '{鉴于|jiàn yú}{中国|Zhōng·guó}{客户|kè hù}{越来越|yuè lái yuè}{多|duō}，{她|tā}{还|hái}{决定|jué·dìng}{开|kāi}{一|yí}{个|ge}{中文|Zhōng·wén}{网站|wǎng zhàn}。', hu: 'Mivel egyre több a kínai ügyfél, úgy döntött, kínai nyelvű honlapot is indít.' },
      { zh: '{网站|wǎng zhàn}{一经|yì jīng}{上线|shàng xiàn}，{第一|dì yī}{个|ge}{星期|xīng·qī}{就|jiù}{收到|shōu dào}{了|le}{两百|liǎng bǎi}{多|duō}{封|fēng}{咨询|zī xún}{邮件|yóu·jiàn}。', hu: 'A honlap, amint elindult, már az első héten több mint kétszáz érdeklődő e-mailt kapott.', par: true }
    ],
    words: [ { zh: '{积累|jī lěi}', hu: 'felhalmoz, összegyűjt (tapasztalatot)' } ],
    questions: [
      { q: 'Mi lett Anna Budapesten?', a: 'az európai iroda vezetője', wrong: ['a cég tolmácsa', 'egyetemi tanár', 'ügyfélszolgálatos'], why: '{办公室的负责人|bàngōngshì de fùzérén}.' },
      { q: 'Mire támaszkodva tanult bele gyorsan a szerepébe?', a: 'a kínai tapasztalatára', wrong: ['a kollégái segítségére', 'egy tanfolyamra', 'a főnöke tanácsaira'], why: '{凭着在中国积累的经验|píngzhe zài Zhōngguó jīlěi de jīngyàn}.' },
      { q: 'Mit kért Anna a munkatársaktól?', a: 'aznap válaszoljanak a levelekre', wrong: ['dolgozzanak hétvégén is', 'tanuljanak meg kínaiul', 'utazzanak el Kínába'], why: '{务必当天回复客户的邮件|wùbì dàngtiān huífù kèhù de yóujiàn}.' },
      { q: 'Mi történt a honlap indulása után?', a: 'sok érdeklődő levél jött', wrong: ['leállt a honlap', 'kevés ügyfél jelentkezett', 'Anna hazautazott'], why: '{收到了两百多封咨询邮件|shōudào le liǎngbǎi duō fēng zīxún yóujiàn}.' }
    ]
  },
  quiz: [
    { q: '„Az időjárásra való tekintettel a járatot törölték."', a: '{鉴于|jiàn yú}{天气|tiān·qì}{原因|yuán yīn}，{航班|háng bān}{取消|qǔ xiāo}{了|le}。', wrong: ['{天气|tiān·qì}{原因|yuán yīn}{鉴于|jiàn yú}，{航班|háng bān}{取消|qǔ xiāo}{了|le}。', '{航班|háng bān}{鉴于|jiàn yú}{取消|qǔ xiāo}{了|le}{天气|tiān·qì}{原因|yuán yīn}。', '{鉴于|jiàn yú}{航班|háng bān}{取消|qǔ xiāo}，{天气|tiān·qì}{原因|yuán yīn}{了|le}。'], why: '{鉴于|jiànyú} + helyzet, + döntés.', point: 1 },
    { q: 'Mit vezet be a {鉴于|jiànyú}?', a: 'egy döntés indoklását', wrong: ['egy kérdést', 'egy időpontot', 'egy ellentétet'], why: 'Tényre hivatkozik, utána döntés jön.', point: 1 },
    { q: '„A kölcsönös tisztelet elve alapján működünk együtt."', a: '{我们|wǒ·men}{本着|běn·zhe}{互相|hù xiāng}{尊重|zūn zhòng}{的|de}{原则|yuán zé}{合作|hé zuò}。', wrong: ['{我们|wǒ·men}{合作|hé zuò}{本着|běn·zhe}{互相|hù xiāng}{尊重|zūn zhòng}{原则|yuán zé}{的|de}。', '{本着|běn·zhe}{我们|wǒ·men}{原则|yuán zé}{互相|hù xiāng}{合作|hé zuò}{尊重|zūn zhòng}。', '{我们|wǒ·men}{本着|běn·zhe}{合作|hé zuò}{的|de}{互相|hù xiāng}{尊重|zūn zhòng}{原则|yuán zé}{了|le}。'], why: '{本着|běnzhe} + … {的原则|de yuánzé} + cselekvés.', point: 2 },
    { q: 'Melyik szó áll leggyakrabban a {本着|běnzhe} szerkezet végén?', a: '{原则|yuánzé}', wrong: ['{问题|wèntí}', '{时候|shíhou}', '{地方|dìfang}'], why: '… {的原则|de yuánzé} / {精神|jīngshén} / {态度|tàidù}.', point: 2 },
    { q: '„A saját erejéből jutott be az egyetemre."', a: '{她|tā}{凭|píng}{自己|zì jǐ}{的|de}{努力|nǔ lì}{考|kǎo}{上|shàng}{了|le}{大学|dà xué}。', wrong: ['{她|tā}{自己|zì jǐ}{的|de}{努力|nǔ lì}{凭|píng}{考|kǎo}{上|shàng}{了|le}{大学|dà xué}。', '{凭|píng}{她|tā}{考|kǎo}{上|shàng}{了|le}{自己|zì jǐ}{的|de}{努力|nǔ lì}{大学|dà xué}。', '{她|tā}{考|kǎo}{上|shàng}{了|le}{凭|píng}{大学|dà xué}{自己|zì jǐ}{的|de}{努力|nǔ lì}。'], why: '{凭|píng} + amire támaszkodik + ige.', point: 3 },
    { q: 'Mit jelent: {凭票入场|píng piào rù chǎng}', a: 'Belépés jeggyel.', wrong: ['A jegy ingyenes.', 'Jegyet itt lehet venni.', 'Elfogyott a jegy.'], why: '{凭|píng} „…-ra támaszkodva, …-val".', point: 3 },
    { q: '„Amint elindult a honlap, rögtön népszerű lett."', a: '{网站|wǎng zhàn}{一经|yì jīng}{上线|shàng xiàn}，{就|jiù}{很|hěn}{受|shòu}{欢迎|huān·yíng}。', wrong: ['{网站|wǎng zhàn}{上线|shàng xiàn}{一经|yì jīng}，{就|jiù}{很|hěn}{受|shòu}{欢迎|huān·yíng}。', '{一经|yì jīng}{网站|wǎng zhàn}{就|jiù}{上线|shàng xiàn}，{很|hěn}{受|shòu}{欢迎|huān·yíng}。', '{网站|wǎng zhàn}{就|jiù}{上线|shàng xiàn}，{一经|yì jīng}{很|hěn}{受|shòu}{欢迎|huān·yíng}。'], why: '{一经|yìjīng} + ige, {就|jiù} + következmény.', point: 4 },
    { q: 'Milyen hangvételű az {一经|yìjīng}?', a: 'írott, hivatalos', wrong: ['bizalmas, baráti', 'gyermeteg', 'tréfás'], why: 'Szabályzatokban, közleményekben gyakori.', point: 4 },
    { q: '„Kérem, feltétlenül péntek előtt adja le."', a: '{请|qǐng}{务必|wù bì}{在|zài}{周五|zhōu wǔ}{以前|yǐ qián}{交|jiāo}。', wrong: ['{请|qǐng}{在|zài}{周五|zhōu wǔ}{务必|wù bì}{以前|yǐ qián}{交|jiāo}。', '{务必|wù bì}{请|qǐng}{交|jiāo}{在|zài}{周五|zhōu wǔ}{以前|yǐ qián}。', '{请|qǐng}{交|jiāo}{在|zài}{周五|zhōu wǔ}{以前|yǐ qián}{务必|wù bì}。'], why: '({请|qǐng}) + {务必|wùbì} + (idő) + ige.', point: 5 },
    { q: 'Melyik a {务必|wùbì} beszélt nyelvi megfelelője?', a: '{一定要|yídìng yào}', wrong: ['{不一定|bù yídìng}', '{可能|kěnéng}', '{差不多|chàbuduō}'], why: 'Mindkettő nyomatékos „feltétlenül kell".', point: 5 },
    { q: 'Mit jelent a {总部|zǒngbù}?', a: 'központ, anyavállalat', wrong: ['fiókiroda', 'raktárépület', 'kisbolt'], why: 'Ellentéte a {分公司|fēngōngsī}.' },
    { q: 'Mit jelent a {咨询|zīxún}?', a: 'érdeklődik', wrong: ['panaszt tesz', 'rendel', 'fizet'], why: '{来咨询|lái zīxún} „érdeklődni jön".' },
    { q: 'Mit mondasz bemutatkozáskor az új kollégáknak?', a: '{请多多指教|qǐng duōduō zhǐjiào}', wrong: ['{请多吃点儿|qǐng duō chī diǎnr}', '{别客气|bié kèqi}', '{慢走|màn zǒu}'], why: '„Kérem, segítsenek a tanácsaikkal."' },
    { q: 'Mit jelent: {合作愉快|hézuò yúkuài}！', a: 'Jó együttműködést!', wrong: ['Jó étvágyat!', 'Jó utat!', 'Boldog születésnapot!'], why: '{合作|hézuò} „együttműködés", {愉快|yúkuài} „kellemes".' },
    { q: 'Mit jelent a {回复|huífù}?', a: 'válaszol (levélre)', wrong: ['továbbít', 'töröl', 'kinyomtat'], why: '{回复邮件|huífù yóujiàn} „e-mailre válaszol".' },
    { q: 'Mit jelent a {上线|shàngxiàn}?', a: 'elindul (online)', wrong: ['leáll', 'megdrágul', 'bezár'], why: '{网站上线|wǎngzhàn shàngxiàn} „elindul a honlap".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 2. LECKE — 不料, 不由得, 不禁, 从未, 一时
   ════════════════════════════════════════════════════ */
{
  id: 'l92', no: 92, badge: '2', kicker: 'HSK 6 · 2. lecke', label: 'HSK 6 · 2. lecke',
  title: 'Zhou Jie Budapesten — ilyet még sosem láttam!',
  lead: 'Meglepetést mesélsz el: ami váratlanul történt (不料), ami önkéntelenül előtört belőled (不由得, 不禁), amit még sosem tapasztaltál (从未), és ami hirtelenjében nem jut eszedbe (一时).',
  cando: [
    'Elmondod, hogy a várakozásod ellenére más történt: 本来以为…，不料….',
    'Önkéntelen reakciót írsz le: 不由得 / 不禁 + ige.',
    'Írott nyelven mondod, hogy még sosem: 从未 + ige + 过.',
    'Elmondod, hogy hirtelenjében nem megy valami: 一时 + ige + 不 + kiegészítő.'
  ],
  intro: [
    'Zhou Jie egy évre Budapestre jön, hogy segítse az európai iroda munkáját. Anna a reptéren várja, és első útjuk egy budapesti termálfürdőbe vezet.',
    'Ebben a leckében a meglepetés, a váratlan fordulat és az önkéntelen érzések írottabb kifejezéseit tanulod.'
  ],
  dialogue: {
    title: 'Hópelyhek a termálvízen',
    scene: 'Januári délután, a reptérről a fürdőbe. Anna és Zhou Jie.',
    lines: [
      { who: 'Anna', zh: '{周杰|Zhōu Jié}，{欢迎|huān·yíng}{来|lái}{布达佩斯|Bù·dá·pèi·sī}！{路上|lù shang}{还|hái}{顺利|shùn lì}{吗|ma}？', hu: 'Zhou Jie, isten hozott Budapesten! Jól utaztál?' },
      { who: 'Zhou Jie', zh: '{挺|tǐng}{顺利|shùn lì}{的|de}。{本来|běn·lái}{以为|yǐ wéi}{欧洲|Ōu·zhōu}{的|de}{冬天|dōng·tiān}{又|yòu}{冷|lěng}{又|yòu}{阴|yīn}，{不料|bú liào}{一|yí}{下|xià}{飞机|fēi·jī}，{阳光|yáng guāng}{这么|zhè·me}{好|hǎo}。', hu: 'Elég simán. Azt hittem, az európai tél hideg és borús, erre leszállok, és ilyen napsütés fogad.' },
      { who: 'Anna', zh: '{你|nǐ}{运气|yùn·qi}{好|hǎo}。{走|zǒu}，{我|wǒ}{先|xiān}{带|dài}{你|nǐ}{去|qù}{泡|pào}{温泉|wēn quán}。', hu: 'Szerencséd van. Gyere, először elviszlek a termálfürdőbe.' },
      { who: 'Zhou Jie', zh: '{冬天|dōng·tiān}{在|zài}{室外|shì wài}{泡|pào}{温泉|wēn quán}？{这样|zhè yàng}{的|de}{事|shì}{我|wǒ}{从未|cóng wèi}{听|tīng}{说|shuō}{过|guo}！', hu: 'Télen a szabadban fürdeni a termálvízben? Ilyenről még sosem hallottam!' },
      { who: 'Zhou Jie', zh: '（{在|zài}{温泉|wēn quán}{里|li}）{雪花|xuě huā}{落|luò}{在|zài}{热|rè}{水|shuǐ}{上|shang}，{旁边|páng biān}{还|hái}{有|yǒu}{人|rén}{在|zài}{下|xià}{国际象棋|guó jì xiàng qí}……{这|zhè}{种|zhǒng}{感觉|gǎn jué}，{我|wǒ}{一时|yì shí}{说|shuō}{不|bu}{出来|chū·lái}。', hu: '(A fürdőben) A hópelyhek a forró vízre hullanak, mellettünk sakkoznak… ezt az érzést hirtelenjében el sem tudom mondani.' },
      { who: 'Anna', zh: '{你|nǐ}{看|kàn}{你|nǐ}，{都|dōu}{不由得|bù yóu·de}{笑|xiào}{起来|qǐ·lái}{了|le}。{我|wǒ}{第一|dì yī}{次|cì}{在|zài}{北京|Běi·jīng}{吃|chī}{火锅|huǒ guō}{的|de}{时候|shí·hou}，{也|yě}{是|shì}{这样|zhè yàng}。', hu: 'Nézd csak, önkéntelenül is elmosolyodtál. Amikor először ettem forró üstöt Pekingben, én is így voltam vele.' },
      { who: 'Zhou Jie', zh: '{想|xiǎng}{到|dào}{要|yào}{在|zài}{这里|zhè·lǐ}{住|zhù}{一|yì}{年|nián}，{我|wǒ}{不禁|bù jīn}{有|yǒu}{点儿|diǎnr}{激动|jī dòng}。', hu: 'Ha arra gondolok, hogy egy évig itt fogok élni, nem tudom leplezni az izgatottságomat.' }
    ],
    notes: [
      'A {泡温泉|pào wēnquán} „termálvízben áztatja magát" — a {泡|pào} szó szerint „ázik", a teánál is ezt mondjuk: {泡茶|pào chá} „teát főz (forráz)".',
      'Az {本来以为|běnlái yǐwéi} … {不料|búliào} … gyakori pár: előbb a várakozás, aztán ami ehelyett történt.',
      'A {国际象棋|guójì xiàngqí} a nyugati sakk; a {象棋|xiàngqí} magában a kínai sakkot jelenti.'
    ]
  },
  points: [
    {
      title: '{不料|búliào}', sub: 'váratlanul; nem gondoltam volna, hogy …',
      pattern: '({本来|běn·lái}) {以为|yǐ wéi} …，{不料|bú liào} + ami helyette történt',
      body: 'A {不料|búliào} a második tagmondat elején áll, és azt jelzi, hogy <b>a várakozással ellentétes</b> dolog történt. Írott nyelvi; beszédben a {没想到|méi xiǎngdào} felel meg neki. Gyakran előzi meg az {本来以为|běnlái yǐwéi} „azt hittem".',
      examples: [
        { zh: '{我|wǒ}{本来|běn·lái}{以为|yǐ wéi}{他|tā}{不|bú}{会|huì}{来|lái}，{不料|bú liào}{他|tā}{第一|dì yī}{个|ge}{到|dào}{了|le}。', hu: 'Azt hittem, nem jön el, erre elsőként érkezett.' },
        { zh: '{刚|gāng}{出|chū}{门|mén}，{不料|bú liào}{下|xià}{起|qǐ}{了|le}{大|dà}{雨|yǔ}。', hu: 'Épp hogy kiléptem az ajtón, váratlanul eleredt az eső.' }
      ]
    },
    {
      title: '{不由得|bùyóude}', sub: 'önkéntelenül, akaratlanul is',
      pattern: 'A + {不由得|bù yóu·de} + ige',
      body: 'A {不由得|bùyóude} azt fejezi ki, hogy egy érzés vagy reakció <b>magától, akaratunk ellenére</b> tör elő: {我不由得笑了起来|wǒ bùyóude xiào le qǐlái} „önkéntelenül elnevettem magam". A tagmondat elején jelentése „nem lehet nem…": {他说得这么认真|tā shuō de zhème rènzhēn}，{不由得你不信|bùyóude nǐ bú xìn} „olyan komolyan mondta, hogy nem lehetett nem hinni neki".',
      examples: [
        { zh: '{听|tīng}{到|dào}{这|zhè}{首|shǒu}{老|lǎo}{歌|gē}，{她|tā}{不由得|bù yóu·de}{想|xiǎng}{起|qǐ}{了|le}{大学|dà xué}{时代|shí dài}。', hu: 'Ezt a régi dalt hallva önkéntelenül is az egyetemi évei jutottak eszébe.' },
        { zh: '{看|kàn}{到|dào}{孩子|hái·zi}{们|men}{开心|kāi xīn}{的|de}{样子|yàng·zi}，{我|wǒ}{不由得|bù yóu·de}{笑|xiào}{了|le}。', hu: 'A gyerekek vidámságát látva önkéntelenül elmosolyodtam.' }
      ]
    },
    {
      title: '{不禁|bùjīn}', sub: 'nem tudja visszatartani, önkéntelenül',
      pattern: 'A + {不禁|bù jīn} + ige / melléknév',
      body: 'A {不禁|bùjīn} jelentése közel áll a {不由得|bùyóude}-hez, de <b>írottabb, irodalmibb</b>: az érzés olyan erős, hogy nem lehet visszatartani. Gyakori párjai: {不禁感到|bùjīn gǎndào} „önkéntelenül érzi", {不禁流下了眼泪|bùjīn liú xià le yǎnlèi} „kicsordult a könnye". A {不由得|bùyóude} „nem lehet nem…" jelentése a {不禁|bùjīn}-nek nincs meg.',
      examples: [
        { zh: '{想|xiǎng}{到|dào}{明天|míng·tiān}{就|jiù}{要|yào}{离开|lí kāi}，{她|tā}{不禁|bù jīn}{流|liú}{下|xià}{了|le}{眼泪|yǎn lèi}。', hu: 'Arra gondolva, hogy holnap el kell mennie, kicsordult a könnye.' },
        { zh: '{站|zhàn}{在|zài}{山顶|shān dǐng}{上|shang}，{大家|dà·jiā}{不禁|bù jīn}{感叹|gǎn tàn}{大|dà}{自然|zì rán}{的|de}{美|měi}。', hu: 'A hegytetőn állva mindenki önkéntelenül ámult a természet szépségén.' }
      ]
    },
    {
      title: '{从未|cóngwèi}', sub: 'még soha (nem)',
      pattern: 'A + {从未|cóng wèi} + ige + {过|guo}',
      body: 'A {从未|cóngwèi} a {从来没(有)|cónglái méi(yǒu)} írott, tömörebb alakja (HSK 4 10. lecke): „még soha nem". Az ige után itt is ott áll a {过|guo}: {我从未见过|wǒ cóngwèi jiàn guo}. A {未|wèi} önmagában is „még nem": {未来|wèilái} „jövő" — ami még nem jött el.',
      examples: [
        { zh: '{这样|zhè yàng}{的|de}{事|shì}{我|wǒ}{从未|cóng wèi}{听|tīng}{说|shuō}{过|guo}。', hu: 'Ilyesmiről még sosem hallottam.' },
        { zh: '{他|tā}{工作|gōng·zuò}{二十|èr shí}{年|nián}，{从未|cóng wèi}{迟到|chí dào}{过|guo}{一|yí}{次|cì}。', hu: 'Húsz év munka alatt egyszer sem késett el.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{从未|cóng wèi}{去|qù}{过|guo}{了|le}{北京|Běi·jīng}。', good: '{我|wǒ}{从未|cóng wèi}{去|qù}{过|guo}{北京|Běi·jīng}。', why: 'A {从未|cóngwèi} + ige + {过|guo} mellé nem kerül {了|le}.' }
      ]
    },
    {
      title: '{一时|yìshí}', sub: 'hirtelenjében; átmenetileg',
      pattern: 'A + {一时|yì shí} + ige + {不|bu} + kiegészítő',
      body: 'Az {一时|yìshí} rövid időt jelöl: <b>„hirtelenjében, abban a pillanatban"</b> — {我一时想不起来他的名字|wǒ yìshí xiǎng bu qǐlái tā de míngzi} „hirtelen nem jut eszembe a neve". Jelzőként „átmeneti, pillanatnyi": {一时的困难|yìshí de kùnnan} „átmeneti nehézség".',
      examples: [
        { zh: '{这|zhè}{种|zhǒng}{感觉|gǎn jué}，{我|wǒ}{一时|yì shí}{说|shuō}{不|bu}{出来|chū·lái}。', hu: 'Ezt az érzést hirtelenjében el sem tudom mondani.' },
        { zh: '{这|zhè}{只|zhǐ}{是|shì}{一时|yì shí}{的|de}{困难|kùn·nan}，{很|hěn}{快|kuài}{就|jiù}{会|huì}{过去|guò·qù}{的|de}。', hu: 'Ez csak átmeneti nehézség, hamar elmúlik.' }
      ]
    }
  ],
  phrases: [
    { zh: '{一路|yí lù}{辛苦|xīn kǔ}{了|le}！', hu: 'Fárasztó utad lehetett! (érkezéskor)' },
    { zh: '{真|zhēn}{是|shì}{大开眼界|dà kāi yǎn jiè}！', hu: 'Ez aztán új világ!' },
    { zh: '{我|wǒ}{得|děi}{慢慢|màn màn}{适应|shì yìng}。', hu: 'Lassan meg kell szoknom.' },
    { zh: '{入乡随俗|rù xiāng suí sú}{嘛|ma}。', hu: 'Ahol vagy, az ottani szokás szerint élj.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{不料|bú liào}', pinyin: 'búliào', hu: 'váratlanul, nem gondolta volna' },
        { zh: '{不由得|bù yóu·de}', pinyin: 'bùyóude', hu: 'önkéntelenül' },
        { zh: '{不禁|bù jīn}', pinyin: 'bùjīn', hu: 'nem tudja visszatartani' },
        { zh: '{从未|cóng wèi}', pinyin: 'cóngwèi', hu: 'még soha' },
        { zh: '{一时|yì shí}', pinyin: 'yìshí', hu: 'hirtelenjében; átmeneti' },
        { zh: '{温泉|wēn quán}', pinyin: 'wēnquán', hu: 'hőforrás, termálfürdő' },
        { zh: '{室外|shì wài}', pinyin: 'shìwài', hu: 'szabadtéri, kint' },
        { zh: '{雪花|xuě huā}', pinyin: 'xuěhuā', hu: 'hópehely' },
        { zh: '{阴|yīn}', pinyin: 'yīn', hu: 'borús, felhős' },
        { zh: '{泡|pào}', pinyin: 'pào', hu: 'áztat, ázik' },
        { zh: '{感叹|gǎn tàn}', pinyin: 'gǎntàn', hu: 'felsóhajt, ámul' },
        { zh: '{时代|shí dài}', pinyin: 'shídài', hu: 'kor, korszak' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{大开眼界|dà kāi yǎn jiè}', pinyin: 'dà kāi yǎnjiè', hu: 'új világ tárul fel' },
        { zh: '{国际象棋|guó jì xiàng qí}', pinyin: 'guójì xiàngqí', hu: 'sakk' },
        { zh: '{澡堂|zǎo táng}', pinyin: 'zǎotáng', hu: 'közfürdő' },
        { zh: '{山顶|shān dǐng}', pinyin: 'shāndǐng', hu: 'hegycsúcs' }
      ] }
  ],
  culture: [
    { title: 'Fürdőkultúra Kínában', text: 'Kínában is régi hagyománya van a hőforrásoknak: a Hszian melletti {华清池|Huáqīng chí} már a Tang-korban a császári udvar fürdője volt. Északon ma is kedveltek a közfürdők ({澡堂|zǎotáng}), ahol fürdés után teázni, beszélgetni és pihenni is lehet.' },
    { title: 'Kínaiak Budapesten', text: 'Budapesten nagy kínai közösség él, és van magyar–kínai két tanítási nyelvű iskola is. A kínai turisták kedvelt célpontjai a termálfürdők és a Duna-part — a kínai útikönyvek Budapestet gyakran a „fürdők városaként" ({温泉之都|wēnquán zhī dū}) emlegetik.' }
  ],
  reading: {
    title: '{周杰|Zhōu Jié}{的|de}{日记|rì jì}', titleHu: 'Zhou Jie naplója',
    text: [
      { zh: '{来|lái}{布达佩斯|Bù·dá·pèi·sī}{之前|zhī qián}，{我|wǒ}{从未|cóng wèi}{去|qù}{过|guo}{欧洲|Ōu·zhōu}。', hu: 'Mielőtt Budapestre jöttem, még sosem jártam Európában.' },
      { zh: '{我|wǒ}{本来|běn·lái}{担心|dān xīn}{自己|zì jǐ}{会|huì}{不|bù}{习惯|xí·guàn}，{不料|bú liào}{第一|dì yī}{天|tiān}{就|jiù}{爱|ài}{上|shang}{了|le}{这|zhè}{座|zuò}{城市|chéng shì}。', hu: 'Attól tartottam, hogy nem fogom megszokni, erre már az első napon beleszerettem a városba.' },
      { zh: '{晚上|wǎn·shang}{走|zǒu}{在|zài}{多瑙河|Duō nǎo hé}{边|biān}，{看|kàn}{着|zhe}{灯光|dēng guāng}{下|xià}{的|de}{链桥|liàn qiáo}，{我|wǒ}{不禁|bù jīn}{停|tíng}{下|xià}{了|le}{脚步|jiǎo bù}。', hu: 'Este a Duna-parton sétálva, a kivilágított Lánchidat nézve önkéntelenül megálltam.', par: true },
      { zh: '{安娜|Ān·nà}{问|wèn}{我|wǒ}{最|zuì}{喜欢|xǐ·huan}{哪儿|nǎr}，{我|wǒ}{一时|yì shí}{回答|huí dá}{不|bu}{上来|shàng·lái}——{每|měi}{个|ge}{地方|dì·fang}{都|dōu}{有|yǒu}{自己|zì jǐ}{的|de}{味道|wèi·dao}。', hu: 'Anna megkérdezte, hol tetszik a legjobban; hirtelenjében nem is tudtam felelni — minden helynek megvan a maga hangulata.' },
      { zh: '{想|xiǎng}{到|dào}{这|zhè}{一|yì}{年|nián}{的|de}{生活|shēng·huó}，{我|wǒ}{不由得|bù yóu·de}{充满|chōng mǎn}{了|le}{期待|qī dài}。', hu: 'Ha erre az egy évre gondolok, önkéntelenül is tele vagyok várakozással.', par: true }
    ],
    words: [ { zh: '{多瑙河|Duō nǎo hé}', hu: 'a Duna' } ],
    questions: [
      { q: 'Járt-e Zhou Jie korábban Európában?', a: 'nem, még soha', wrong: ['igen, sokszor', 'csak egyszer', 'csak Párizsban'], why: '{从未去过欧洲|cóngwèi qù guo Ōuzhōu}.' },
      { q: 'Mitől tartott Zhou Jie?', a: 'hogy nem szokja meg', wrong: ['hogy elkésik', 'hogy fázni fog', 'hogy eltéved'], why: '{担心自己会不习惯|dānxīn zìjǐ huì bù xíguàn}.' },
      { q: 'Mit csinált a Lánchidat nézve?', a: 'önkéntelenül megállt', wrong: ['lefényképezte', 'átsétált rajta', 'felhívta Annát'], why: '{不禁停下了脚步|bùjīn tíng xià le jiǎobù}.' },
      { q: 'Miért nem tudott hirtelenjében felelni?', a: 'minden hely tetszett neki', wrong: ['nem értette a kérdést', 'nagyon fáradt volt', 'még sehol sem járt'], why: '{每个地方都有自己的味道|měi ge dìfang dōu yǒu zìjǐ de wèidao}.' }
    ]
  },
  quiz: [
    { q: '„Azt hittem, nem jön el, erre elsőként érkezett."', a: '{我|wǒ}{以为|yǐ wéi}{他|tā}{不|bù}{来|lái}，{不料|bú liào}{他|tā}{第一|dì yī}{个|ge}{到|dào}。', wrong: ['{不料|bú liào}{我|wǒ}{以为|yǐ wéi}{他|tā}{不|bù}{来|lái}，{他|tā}{第一|dì yī}{个|ge}{到|dào}。', '{我|wǒ}{以为|yǐ wéi}{他|tā}{不料|bú liào}{不|bù}{来|lái}，{他|tā}{第一|dì yī}{个|ge}{到|dào}。', '{我|wǒ}{以为|yǐ wéi}{他|tā}{不|bù}{来|lái}，{他|tā}{第一|dì yī}{个|ge}{不料|bú liào}{到|dào}。'], why: 'A {不料|búliào} a második tagmondat elején áll.', point: 1 },
    { q: 'Melyik a {不料|búliào} beszélt nyelvi megfelelője?', a: '{没想到|méi xiǎngdào}', wrong: ['{不得不|bù dé bù}', '{不一定|bù yídìng}', '{不用说|búyòng shuō}'], why: 'Mindkettő: „nem gondoltam volna".', point: 1 },
    { q: '„Önkéntelenül elnevettem magam."', a: '{我|wǒ}{不由得|bù yóu·de}{笑|xiào}{了|le}{起来|qǐ·lái}。', wrong: ['{我|wǒ}{笑|xiào}{了|le}{不由得|bù yóu·de}{起来|qǐ·lái}。', '{不由得|bù yóu·de}{笑|xiào}{我|wǒ}{起来|qǐ·lái}{了|le}。', '{我|wǒ}{笑|xiào}{起来|qǐ·lái}{了|le}{不由得|bù yóu·de}。'], why: 'A + {不由得|bùyóude} + ige.', point: 2 },
    { q: 'Mit jelent: {不由得你不信|bùyóude nǐ bú xìn}', a: 'nem lehet nem hinni neki', wrong: ['nem szabad hinned', 'te nem hiszel neki', 'senki sem hisz neked'], why: 'A tagmondat elején: „nem lehet nem…".', point: 2 },
    { q: '„Kicsordult a könnye."', a: '{她|tā}{不禁|bù jīn}{流|liú}{下|xià}{了|le}{眼泪|yǎn lèi}。', wrong: ['{她|tā}{流|liú}{下|xià}{了|le}{不禁|bù jīn}{眼泪|yǎn lèi}。', '{不禁|bù jīn}{她|tā}{眼泪|yǎn lèi}{流|liú}{下|xià}{了|le}。', '{她|tā}{眼泪|yǎn lèi}{流|liú}{不禁|bù jīn}{下|xià}{了|le}。'], why: 'A + {不禁|bùjīn} + ige.', point: 3 },
    { q: 'Miben különbözik a {不禁|bùjīn} a {不由得|bùyóude}-től?', a: 'írottabb, irodalmibb', wrong: ['csak a jövőről szól', 'tagadó a jelentése', 'csak kérdésben áll'], why: 'Jelentésük közel azonos.', point: 3 },
    { q: '„Ilyesmiről még sosem hallottam."', a: '{这|zhè}{种|zhǒng}{事|shì}{我|wǒ}{从未|cóng wèi}{听|tīng}{说|shuō}{过|guo}。', wrong: ['{这|zhè}{种|zhǒng}{事|shì}{我|wǒ}{听|tīng}{说|shuō}{过|guo}{从未|cóng wèi}。', '{这|zhè}{种|zhǒng}{事|shì}{从未|cóng wèi}{我|wǒ}{听|tīng}{说|shuō}{了|le}。', '{我|wǒ}{从未|cóng wèi}{这|zhè}{种|zhǒng}{事|shì}{听|tīng}{说|shuō}{了|le}{过|guo}。'], why: 'A + {从未|cóngwèi} + ige + {过|guo}.', point: 4 },
    { q: 'Melyik szerkezet írott párja a {从未|cóngwèi}?', a: '{从来没有|cónglái méiyǒu}', wrong: ['{从来不|cónglái bù}', '{一直都|yìzhí dōu}', '{还没有|hái méiyǒu}'], why: 'Múltbeli tapasztalat tagadása: {从来没(有)|cónglái méi(yǒu)}…{过|guo}.', point: 4 },
    { q: '„Hirtelenjében nem jut eszembe a neve."', a: '{他|tā}{的|de}{名字|míng·zi}{我|wǒ}{一时|yì shí}{想|xiǎng}{不|bu}{起来|qǐ·lái}。', wrong: ['{他|tā}{的|de}{名字|míng·zi}{我|wǒ}{想|xiǎng}{不|bu}{起来|qǐ·lái}{一时|yì shí}。', '{一时|yì shí}{他|tā}{的|de}{名字|míng·zi}{想|xiǎng}{我|wǒ}{不|bu}{起来|qǐ·lái}。', '{他|tā}{的|de}{名字|míng·zi}{我|wǒ}{想|xiǎng}{一时|yì shí}{不|bu}{起来|qǐ·lái}。'], why: 'A + {一时|yìshí} + ige + {不|bu} + kiegészítő.', point: 5 },
    { q: 'Mit jelent: {一时的困难|yìshí de kùnnan}', a: 'átmeneti nehézség', wrong: ['állandó gond', 'nagy siker', 'régi barátság'], why: 'Jelzőként „pillanatnyi, átmeneti".', point: 5 },
    { q: 'Mit jelent a {泡温泉|pào wēnquán}?', a: 'termálvízben fürdik', wrong: ['teát forráz', 'úszóversenyen indul', 'zuhanyozik'], why: '{泡|pào} „áztat, ázik".' },
    { q: 'Mit mondunk annak, aki hosszú útról érkezik?', a: '{一路辛苦了|yílù xīnkǔ le}', wrong: ['{一路顺风|yílù shùnfēng}', '{慢走|màn zǒu}', '{下次再来|xià cì zài lái}'], why: '„Fárasztó utad lehetett."' },
    { q: 'Mit jelent a {室外|shìwài}?', a: 'a szabadban', wrong: ['a szobában', 'az irodában', 'a pincében'], why: 'Ellentéte a {室内|shìnèi} „bent".' },
    { q: 'Mit jelent a {大开眼界|dà kāi yǎnjiè}?', a: 'sok újat lát', wrong: ['becsukja a szemét', 'rosszul lát', 'nagyon elfárad'], why: 'Szó szerint: „tágra nyílik a látóhatár".' },
    { q: 'Mit jelent a {阴|yīn} az időjárásban?', a: 'borús', wrong: ['napos', 'szeles', 'havas'], why: '{阴天|yīntiān} „borús idő".' },
    { q: 'Hol lehet Budapesten télen a szabadban fürdeni?', a: 'a termálfürdőben', wrong: ['a Dunában', 'a Balatonban', 'egy jeges tóban'], why: '{在室外泡温泉|zài shìwài pào wēnquán}.' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 6 · 3. LECKE — 固然…但, 即便…也, 倘若, 势必, 一味
   ════════════════════════════════════════════════════ */
{
  id: 'l93', no: 93, badge: '3', kicker: 'HSK 6 · 3. lecke', label: 'HSK 6 · 3. lecke',
  title: 'Tárgyalás — kétségtelenül jó, de drága',
  lead: 'Tárgyaláson elismersz egy érvet, majd ellenérvet hozol (固然…但), kitartasz valami mellett (即便…也), feltételt szabsz (倘若), figyelmeztetsz a következményre (势必), és bírálod az egyoldalú megoldást (一味).',
  cando: [
    'Elismered a másik fél érvét, aztán a magadét mondod: 固然…，但….',
    'Írott nyelven mondod: még ha … is: 即便…也….',
    'Udvariasan feltételt szabsz: 倘若…，就….',
    'Szükségszerű következményre figyelmeztetsz (势必), és bírálod az egyoldalúságot (一味).'
  ],
  intro: [
    'Egy nagy kínai cég, Zhao úr vállalata, hosszabb szerződést kötne a budapesti irodával — de alacsonyabb árat szeretne. A tárgyaláson Anna és Zhou Jie ül vele szemben.',
    'A tárgyalás nyelve udvarias, de határozott: elismerjük a másik fél érveit, feltételeket szabunk, és kompromisszumot keresünk. Ebben a leckében ennek az írottabb kötőszavait tanulod.'
  ],
  dialogue: {
    title: 'Az ár és a minőség',
    scene: 'A budapesti iroda tárgyalójában. Zhao úr, Anna és Zhou Jie.',
    lines: [
      { who: 'Zhao úr', zh: '{你们|nǐ·men}{的|de}{产品|chǎn pǐn}{质量|zhì·liàng}{固然|gù rán}{不错|bú cuò}，{但|dàn}{价格|jià gé}{比|bǐ}{别|bié}{家|jiā}{高|gāo}{了|le}{百分之十五|bǎi fēn zhī shí wǔ}。', hu: 'A termékeik minősége kétségtelenül jó, de az áruk tizenöt százalékkal magasabb, mint máshol.' },
      { who: 'Anna', zh: '{赵|Zhào}{总|zǒng}，{我们|wǒ·men}{的|de}{价格|jià gé}{的确|dí què}{不|bú}{是|shì}{最|zuì}{低|dī}{的|de}。{不过|bú·guò}{即便|jí biàn}{贵|guì}{一点儿|yì diǎnr}，{我们|wǒ·men}{的|de}{售后|shòu hòu}{服务|fú wù}{也|yě}{是|shì}{最|zuì}{好|hǎo}{的|de}。', hu: 'Zhao úr, az áraink valóban nem a legalacsonyabbak. De még ha kicsit drágábbak vagyunk is, a vevőszolgálatunk a legjobb.' },
      { who: 'Zhao úr', zh: '{倘若|tǎng ruò}{你们|nǐ·men}{能|néng}{降价|jiàng jià}{百分之十|bǎi fēn zhī shí}，{我们|wǒ·men}{就|jiù}{签|qiān}{三|sān}{年|nián}{的|de}{合同|hé·tong}。', hu: 'Amennyiben tíz százalékkal csökkentik az árat, hároméves szerződést kötünk.' },
      { who: 'Zhou Jie', zh: '{赵|Zhào}{总|zǒng}，{如果|rú·guǒ}{一味|yí wèi}{降价|jiàng jià}，{势必|shì bì}{会|huì}{影响|yǐng xiǎng}{质量|zhì·liàng}，{这|zhè}{对|duì}{双方|shuāng fāng}{都|dōu}{没|méi}{有|yǒu}{好处|hǎo·chu}。', hu: 'Zhao úr, ha csak az árat csökkentjük, az elkerülhetetlenül a minőség rovására megy, és ez egyik félnek sem jó.' },
      { who: 'Anna', zh: '{这样|zhè yàng}{吧|ba}：{倘若|tǎng ruò}{贵|guì}{公司|gōng·sī}{的|de}{订货量|dìng huò liàng}{超过|chāo guò}{一万|yí wàn}{件|jiàn}，{我们|wǒ·men}{可以|kě·yǐ}{降价|jiàng jià}{百分之五|bǎi fēn zhī wǔ}，{另外|lìng wài}{免费|miǎn fèi}{提供|tí gōng}{培训|péi xùn}。', hu: 'Mit szólna ehhez: amennyiben az Önök rendelése meghaladja a tízezer darabot, öt százalékot engedünk, és ingyenes képzést is biztosítunk.' },
      { who: 'Zhao úr', zh: '{好|hǎo}{吧|ba}，{这|zhè}{个|ge}{条件|tiáo jiàn}{可以|kě·yǐ}{考虑|kǎo lǜ}。{我|wǒ}{回去|huí qù}{跟|gēn}{董事会|dǒng shì huì}{商量|shāng·liang}{一下|yí xià}。', hu: 'Nos, ez a feltétel megfontolható. Hazamegyek, és egyeztetek az igazgatótanáccsal.' },
      { who: 'Anna', zh: '{好|hǎo}{的|de}，{我们|wǒ·men}{等|děng}{您|nín}{的|de}{好|hǎo}{消息|xiāo·xi}。', hu: 'Rendben, várjuk a jó hírt.' }
    ],
    notes: [
      'A {贵公司|guì gōngsī} „az Önök (tisztelt) cége" — a {贵|guì} udvarias előtag a másik fél dolgaira: {贵姓|guìxìng}, {贵国|guìguó}.',
      'A {百分之十五|bǎi fēn zhī shíwǔ} „15%": előbb a nevező ({百分|bǎifēn} „száz rész"), aztán a {之|zhī}, végül a számláló.',
      'A {售后服务|shòuhòu fúwù} „vevőszolgálat, szerviz" — szó szerint „eladás utáni szolgáltatás".'
    ]
  },
  points: [
    {
      title: '{固然|gùrán} … {但|dàn}', sub: 'kétségtelenül …, de …',
      pattern: 'A + {固然|gù rán} + …，{但|dàn} / {可是|kě·shì} / {却|què} + …',
      body: 'A {固然|gùrán} <b>elismer egy tényt</b>, hogy aztán a második tagmondat ({但|dàn}, {可是|kěshì}, {却|què}) mást hangsúlyozzon: „igaz ugyan, hogy …, de …". Az alany után áll. Közel áll a {虽然|suīrán}-hoz, de a {固然|gùrán} erősebben elismeri az első részt: „ez kétségtelenül így van".',
      examples: [
        { zh: '{这|zhè}{个|ge}{办法|bàn·fǎ}{固然|gù rán}{好|hǎo}，{但|dàn}{成本|chéng běn}{太|tài}{高|gāo}{了|le}。', hu: 'Ez a módszer kétségtelenül jó, de túl sokba kerül.' },
        { zh: '{钱|qián}{固然|gù rán}{重要|zhòng yào}，{可是|kě·shì}{健康|jiàn kāng}{更|gèng}{重要|zhòng yào}。', hu: 'A pénz persze fontos, de az egészség még fontosabb.' }
      ],
      mistakes: [
        { bad: '{固然|gù rán}{这|zhè}{个|ge}{办法|bàn·fǎ}{好|hǎo}，{但|dàn}{太|tài}{贵|guì}。', good: '{这|zhè}{个|ge}{办法|bàn·fǎ}{固然|gù rán}{好|hǎo}，{但|dàn}{太|tài}{贵|guì}。', why: 'A {固然|gùrán} határozószó: az alany után áll, nem a mondat elején.' }
      ]
    },
    {
      title: '{即便|jíbiàn} … {也|yě}', sub: 'még ha … is',
      pattern: '{即便|jí biàn} + feltételezett helyzet，(alany) + {也|yě} + …',
      body: 'A {即便|jíbiàn} a {即使|jíshǐ} (HSK 4 12. lecke) írottabb párja: <b>„még ha … is"</b> — a második tagmondat feltételezett, kedvezőtlen helyzetben is érvényes. A második tagban {也|yě} áll: {即便价格高一点儿|jíbiàn jiàgé gāo yìdiǎnr}，{也值得买|yě zhíde mǎi}.',
      examples: [
        { zh: '{即便|jí biàn}{是|shì}{专家|zhuān jiā}，{也|yě}{会|huì}{有|yǒu}{犯|fàn}{错|cuò}{的|de}{时候|shí·hou}。', hu: 'Még a szakértők is tévednek néha.' },
        { zh: '{即便|jí biàn}{工作|gōng·zuò}{再|zài}{忙|máng}，{他|tā}{每天|měi tiān}{也|yě}{给|gěi}{家|jiā}{人|rén}{打|dǎ}{电话|diàn·huà}。', hu: 'Akármilyen sok is a munkája, minden nap felhívja a családját.' }
      ]
    },
    {
      title: '{倘若|tǎngruò}', sub: 'ha, amennyiben',
      pattern: '{倘若|tǎng ruò} + feltétel，(alany) + {就|jiù} / {便|biàn} + …',
      body: 'A {倘若|tǎngruò} a {如果|rúguǒ} (HSK 3 12. lecke) írott, választékos párja: <b>„ha, amennyiben"</b>. A második tagban {就|jiù} vagy {便|biàn} áll. Tárgyaláson, hivatalos levélben udvarias, kissé távolságtartó.',
      examples: [
        { zh: '{倘若|tǎng ruò}{明天|míng·tiān}{天气|tiān·qì}{好|hǎo}，{我们|wǒ·men}{就|jiù}{去|qù}{郊外|jiāo wài}{走|zǒu}{走|zou}。', hu: 'Ha holnap jó idő lesz, kirándulunk a város szélére.' },
        { zh: '{倘若|tǎng ruò}{有|yǒu}{任何|rèn hé}{问题|wèn·tí}，{请|qǐng}{随时|suí shí}{与|yǔ}{我们|wǒ·men}{联系|lián·xì}。', hu: 'Amennyiben bármi kérdése van, kérjük, keressen minket bármikor.' }
      ]
    },
    {
      title: '{势必|shìbì}', sub: 'elkerülhetetlenül, szükségszerűen',
      pattern: '(ok) + {势必|shì bì} + ({会|huì}) + ige',
      body: 'A {势必|shìbì} azt mondja, hogy a helyzetből <b>szükségszerűen</b> következik valami: „elkerülhetetlenül". Többnyire {会|huì} vagy egy ige követi: {一味降价势必会影响质量|yíwèi jiàngjià shìbì huì yǐngxiǎng zhìliàng}. Jövőbeli, kikövetkeztetett eredményre használjuk.',
      examples: [
        { zh: '{如果|rú·guǒ}{不|bù}{改变|gǎi biàn}{生活|shēng·huó}{习惯|xí·guàn}，{势必|shì bì}{会|huì}{影响|yǐng xiǎng}{健康|jiàn kāng}。', hu: 'Ha nem változtatsz az életmódodon, az elkerülhetetlenül az egészséged rovására megy.' },
        { zh: '{人口|rén kǒu}{越来越|yuè lái yuè}{多|duō}，{势必|shì bì}{带来|dài lái}{交通|jiāo·tōng}{问题|wèn·tí}。', hu: 'A népesség növekedése szükségszerűen közlekedési gondokkal jár.' }
      ]
    },
    {
      title: '{一味|yíwèi}', sub: 'vakon, egyoldalúan, csak …',
      pattern: 'A + {一味|yí wèi} + ({地|de}) + ige',
      body: 'Az {一味|yíwèi} határozószó, <b>bíráló</b> hangvételű: valaki „vakon, csak egy irányba" csinál valamit, és nem veszi figyelembe a többit. {一味降价|yíwèi jiàngjià} „folyton csak árat csökkent", {一味地追求速度|yíwèi de zhuīqiú sùdù} „csak a gyorsaságot hajszolja". Leginkább tagadásban vagy figyelmeztetésben áll.',
      examples: [
        { zh: '{学|xué}{语言|yǔ yán}{不|bù}{能|néng}{一味|yí wèi}{地|de}{背|bèi}{单词|dān cí}，{还|hái}{要|yào}{多|duō}{练|liàn}{口语|kǒu yǔ}。', hu: 'A nyelvtanulás nem állhat csak szómagolásból, sokat kell beszélni is.' },
        { zh: '{父母|fù mǔ}{不|bù}{应该|yīng·gāi}{一味|yí wèi}{满足|mǎn zú}{孩子|hái·zi}{的|de}{要求|yāo qiú}。', hu: 'A szülőknek nem kellene vakon teljesíteniük a gyerek minden kívánságát.' }
      ]
    }
  ],
  phrases: [
    { zh: '{我们|wǒ·men}{再|zài}{商量|shāng·liang}{商量|shāng·liang}。', hu: 'Egyeztessünk még.' },
    { zh: '{这|zhè}{是|shì}{我们|wǒ·men}{的|de}{底线|dǐ xiàn}。', hu: 'Ennél tovább nem mehetünk.' },
    { zh: '{这|zhè}{是|shì}{双赢|shuāng yíng}{的|de}{合作|hé zuò}。', hu: 'Ez mindkét félnek előnyös együttműködés.' },
    { zh: '{一言为定|yì yán wéi dìng}！', hu: 'Áll az alku!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{固然|gù rán}', pinyin: 'gùrán', hu: 'kétségtelenül, igaz ugyan' },
        { zh: '{即便|jí biàn}', pinyin: 'jíbiàn', hu: 'még ha … is' },
        { zh: '{倘若|tǎng ruò}', pinyin: 'tǎngruò', hu: 'ha, amennyiben' },
        { zh: '{势必|shì bì}', pinyin: 'shìbì', hu: 'elkerülhetetlenül' },
        { zh: '{一味|yí wèi}', pinyin: 'yíwèi', hu: 'vakon, egyoldalúan' },
        { zh: '{降价|jiàng jià}', pinyin: 'jiàngjià', hu: 'árat csökkent' },
        { zh: '{售后|shòu hòu}', pinyin: 'shòuhòu', hu: 'eladás utáni (szerviz)' },
        { zh: '{订货|dìng huò}', pinyin: 'dìnghuò', hu: 'árut rendel' },
        { zh: '{培训|péi xùn}', pinyin: 'péixùn', hu: 'képzés; kiképez' },
        { zh: '{董事会|dǒng shì huì}', pinyin: 'dǒngshìhuì', hu: 'igazgatótanács' },
        { zh: '{双方|shuāng fāng}', pinyin: 'shuāngfāng', hu: 'mindkét fél' },
        { zh: '{条件|tiáo jiàn}', pinyin: 'tiáojiàn', hu: 'feltétel' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{双赢|shuāng yíng}', pinyin: 'shuāngyíng', hu: 'mindkét félnek előnyös' },
        { zh: '{底线|dǐ xiàn}', pinyin: 'dǐxiàn', hu: 'végső határ' },
        { zh: '{成本|chéng běn}', pinyin: 'chéngběn', hu: 'önköltség' },
        { zh: '{谈判|tán pàn}', pinyin: 'tánpàn', hu: 'tárgyalás; tárgyal' }
      ] }
  ],
  culture: [
    { title: 'Tárgyalás kínai módra', text: 'Kínai partnerrel a tárgyalás gyakran a kapcsolat ({关系|guānxi}) építésével kezdődik: vacsorával, beszélgetéssel. A nemet ritkán mondják ki egyenesen — a {我们考虑考虑|wǒmen kǎolǜ kǎolǜ} „majd megfontoljuk" sokszor udvarias elutasítás. A végső döntés rendszerint nem a tárgyalóasztalnál születik, hanem a vezetőség egyeztetése után.' },
    { title: 'Kompromisszum és „arc"', text: 'Jó kompromisszum az, amelyben egyik fél sem veszíti el az „arcát" ({面子|miànzi}). Ezért gyakori, hogy az árat csak kicsit engedik, viszont mást adnak cserébe — képzést, gyorsabb szállítást —, így mindkét fél elmondhatja: {双赢|shuāngyíng} „mindketten nyertünk".' }
  ],
  reading: {
    title: '{一|yí}{次|cì}{成功|chéng gōng}{的|de}{谈判|tán pàn}', titleHu: 'Egy sikeres tárgyalás',
    text: [
      { zh: '{和|hé}{中国|Zhōng·guó}{客户|kè hù}{谈判|tán pàn}，{价格|jià gé}{固然|gù rán}{重要|zhòng yào}，{但|dàn}{关系|guān·xi}{和|hé}{面子|miàn·zi}{同样|tóng yàng}{重要|zhòng yào}。', hu: 'Kínai ügyfelekkel tárgyalva az ár persze fontos, de a kapcsolat és az „arc" ugyanilyen fontos.' },
      { zh: '{赵|Zhào}{总|zǒng}{一|yì}{开始|kāi shǐ}{要求|yāo qiú}{降价|jiàng jià}{百分之十|bǎi fēn zhī shí}，{安娜|Ān·nà}{知道|zhī·dào}{一味|yí wèi}{让步|ràng bù}{势必|shì bì}{会|huì}{影响|yǐng xiǎng}{公司|gōng·sī}{的|de}{利益|lì yì}。', hu: 'Zhao úr eleinte tíz százalék engedményt kért; Anna tudta, hogy ha folyton enged, az elkerülhetetlenül a cég érdekeit sérti.' },
      { zh: '{于是|yú shì}{她|tā}{提出|tí chū}：{倘若|tǎng ruò}{订货量|dìng huò liàng}{足够|zú gòu}{大|dà}，{就|jiù}{降价|jiàng jià}{百分之五|bǎi fēn zhī wǔ}，{再|zài}{加|jiā}{上|shàng}{免费|miǎn fèi}{培训|péi xùn}。', hu: 'Ezért azt javasolta: ha a rendelés elég nagy, öt százalékot engednek, és ingyenes képzést is adnak.', par: true },
      { zh: '{这样|zhè yàng}，{即便|jí biàn}{价格|jià gé}{没|méi}{降|jiàng}{那么|nà·me}{多|duō}，{赵|Zhào}{总|zǒng}{也|yě}{觉得|jué·de}{很|hěn}{有|yǒu}{面子|miàn·zi}。', hu: 'Így Zhao úr, még ha az ár nem is csökkent annyival, úgy érezte, megőrizte az arcát.' },
      { zh: '{一|yí}{个|ge}{星期|xīng·qī}{后|hòu}，{双方|shuāng fāng}{顺利|shùn lì}{签|qiān}{了|le}{合同|hé·tong}。', hu: 'Egy héttel később a két fél sikeresen aláírta a szerződést.', par: true }
    ],
    words: [ { zh: '{让步|ràng bù}', hu: 'enged, engedményt tesz' } ],
    questions: [
      { q: 'Mi ugyanolyan fontos Kínában, mint az ár?', a: 'a kapcsolat és az „arc"', wrong: ['a szép csomagolás', 'a gyors szállítás', 'a sok reklám'], why: '{关系和面子同样重要|guānxi hé miànzi tóngyàng zhòngyào}.' },
      { q: 'Mit kért eleinte Zhao úr?', a: 'tíz százalék engedményt', wrong: ['gyorsabb szállítást', 'jobb minőséget', 'ingyenes mintát'], why: '{要求降价百分之十|yāoqiú jiàngjià bǎi fēn zhī shí}.' },
      { q: 'Mit ajánlott Anna?', a: 'kisebb engedményt és képzést', wrong: ['nagyobb engedményt', 'ingyen termékeket', 'rövidebb szerződést'], why: '{降价百分之五，再加上免费培训|jiàngjià bǎi fēn zhī wǔ, zài jiāshang miǎnfèi péixùn}.' },
      { q: 'Hogyan végződött a tárgyalás?', a: 'aláírták a szerződést', wrong: ['megszakadt', 'elhalasztották', 'Zhao úr elutasította'], why: '{双方顺利签了合同|shuāngfāng shùnlì qiān le hétong}.' }
    ]
  },
  quiz: [
    { q: '„Ez a módszer kétségtelenül jó, de túl drága."', a: '{这|zhè}{个|ge}{办法|bàn·fǎ}{固然|gù rán}{好|hǎo}，{但|dàn}{太|tài}{贵|guì}{了|le}。', wrong: ['{固然|gù rán}{这|zhè}{个|ge}{办法|bàn·fǎ}{好|hǎo}，{但|dàn}{太|tài}{贵|guì}{了|le}。', '{这|zhè}{个|ge}{办法|bàn·fǎ}{好|hǎo}{固然|gù rán}，{太|tài}{贵|guì}{但|dàn}{了|le}。', '{这|zhè}{个|ge}{办法|bàn·fǎ}{固然|gù rán}{好|hǎo}，{所以|suǒ·yǐ}{太|tài}{贵|guì}{了|le}。'], why: 'Alany + {固然|gùrán} + …, {但|dàn} + ….', point: 1 },
    { q: 'Mit tesz a {固然|gùrán}?', a: 'elismer egy tényt', wrong: ['tagad egy tényt', 'kérdést tesz fel', 'feltételt szab'], why: '„Igaz ugyan, hogy …, de …".', point: 1 },
    { q: '„Még a szakértők is tévednek néha."', a: '{即便|jí biàn}{是|shì}{专家|zhuān jiā}，{也|yě}{会|huì}{犯|fàn}{错|cuò}。', wrong: ['{即便|jí biàn}{是|shì}{专家|zhuān jiā}，{就|jiù}{会|huì}{犯|fàn}{错|cuò}。', '{是|shì}{专家|zhuān jiā}{即便|jí biàn}，{也|yě}{会|huì}{犯|fàn}{错|cuò}。', '{即便|jí biàn}{是|shì}{专家|zhuān jiā}，{所以|suǒ·yǐ}{会|huì}{犯|fàn}{错|cuò}。'], why: '{即便|jíbiàn} …, {也|yě} ….', point: 2 },
    { q: 'Melyik szónak az írottabb párja a {即便|jíbiàn}?', a: '{即使|jíshǐ}', wrong: ['{既然|jìrán}', '{于是|yúshì}', '{因此|yīncǐ}'], why: 'Mindkettő „még ha … is".', point: 2 },
    { q: '„Amennyiben kérdése van, keressen minket."', a: '{倘若|tǎng ruò}{有|yǒu}{问题|wèn·tí}，{请|qǐng}{与|yǔ}{我们|wǒ·men}{联系|lián·xì}。', wrong: ['{有|yǒu}{问题|wèn·tí}{倘若|tǎng ruò}，{请|qǐng}{与|yǔ}{我们|wǒ·men}{联系|lián·xì}。', '{请|qǐng}{倘若|tǎng ruò}{与|yǔ}{我们|wǒ·men}{有|yǒu}{问题|wèn·tí}{联系|lián·xì}。', '{倘若|tǎng ruò}{请|qǐng}{有|yǒu}{问题|wèn·tí}{与|yǔ}{我们|wǒ·men}{联系|lián·xì}。'], why: '{倘若|tǎngruò} + feltétel, + következmény.', point: 3 },
    { q: 'Melyik szó írott párja a {倘若|tǎngruò}?', a: '{如果|rúguǒ}', wrong: ['{但是|dànshì}', '{所以|suǒyǐ}', '{虽然|suīrán}'], why: '„Ha, amennyiben".', point: 3 },
    { q: '„Ez elkerülhetetlenül rontja a minőséget."', a: '{这|zhè}{势必|shì bì}{会|huì}{影响|yǐng xiǎng}{质量|zhì·liàng}。', wrong: ['{这|zhè}{会|huì}{影响|yǐng xiǎng}{势必|shì bì}{质量|zhì·liàng}。', '{势必|shì bì}{这|zhè}{质量|zhì·liàng}{影响|yǐng xiǎng}{会|huì}。', '{这|zhè}{会|huì}{势必|shì bì}{质量|zhì·liàng}{影响|yǐng xiǎng}。'], why: '(ok) + {势必|shìbì} + {会|huì} + ige.', point: 4 },
    { q: 'Mit fejez ki a {势必|shìbì}?', a: 'szükségszerű következményt', wrong: ['udvarias kérést', 'múltbeli emléket', 'bizonytalanságot'], why: '„Elkerülhetetlenül".', point: 4 },
    { q: '„Nem szabad csak az árat csökkenteni."', a: '{不|bù}{能|néng}{一味|yí wèi}{地|de}{降价|jiàng jià}。', wrong: ['{不|bù}{能|néng}{降价|jiàng jià}{一味|yí wèi}{地|de}。', '{一味|yí wèi}{不|bù}{能|néng}{地|de}{降价|jiàng jià}。', '{不|bù}{一味|yí wèi}{能|néng}{降价|jiàng jià}{地|de}。'], why: '{不能|bù néng} + {一味|yíwèi} + ({地|de}) + ige.', point: 5 },
    { q: 'Milyen hangvételű az {一味|yíwèi}?', a: 'bíráló', wrong: ['dicsérő', 'semleges', 'tréfás'], why: '„Vakon, egyoldalúan".', point: 5 },
    { q: 'Mit jelent a {降价|jiàngjià}?', a: 'árat csökkent', wrong: ['árat emel', 'fizet', 'számlát kér'], why: '{降|jiàng} „csökken", {价|jià} „ár".' },
    { q: 'Mit jelent a {售后服务|shòuhòu fúwù}?', a: 'vevőszolgálat', wrong: ['reklám', 'raktározás', 'könyvelés'], why: '„Eladás utáni szolgáltatás".' },
    { q: 'Mit jelent: {一言为定|yì yán wéi dìng}！', a: 'Áll az alku!', wrong: ['Hallgass!', 'Majd meglátjuk!', 'Nem értek egyet!'], why: 'Megegyezéskor mondjuk.' },
    { q: 'Mit jelent a {双方|shuāngfāng}?', a: 'mindkét fél', wrong: ['az egyik fél', 'egy harmadik fél', 'senki'], why: '{双|shuāng} „kettő, pár".' },
    { q: 'Hogyan mondod udvariasan: „az Önök cége"?', a: '{贵公司|guì gōngsī}', wrong: ['{你公司|nǐ gōngsī}', '{大公司|dà gōngsī}', '{那公司|nà gōngsī}'], why: 'A {贵|guì} udvarias előtag.' },
    { q: 'Mit jelent: {百分之五|bǎi fēn zhī wǔ}', a: 'öt százalék', wrong: ['ötszáz', 'egyötöd', 'ötven'], why: '„Száz részből öt".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 4. LECKE — 与其说…不如说, 换言之, 反之, 何尝, 岂不是
   ════════════════════════════════════════════════════ */
{
  id: 'l94', no: 94, badge: '4', kicker: 'HSK 6 · 4. lecke', label: 'HSK 6 · 4. lecke',
  title: 'Egy félreértett e-mail — nem annyira sértődés, mint inkább…',
  lead: 'Pontosítasz egy jellemzést (与其说…不如说), más szavakkal is elmondod (换言之), a fordítottját is megnézed (反之), és szónoki kérdéssel érvelsz (何尝, 岂不是).',
  cando: [
    'Pontosabb jellemzést adsz: 与其说 A，不如说 B.',
    'Átfogalmazol és megfordítasz: 换言之…, 反之….',
    'Szónoki kérdéssel állítasz: 何尝不…？',
    'Kikövetkeztetett, nyilvánvaló eredményre mutatsz rá: 岂不是…？'
  ],
  intro: [
    'Péter egy rövid e-mailt küldött egy kínai ügyfélnek — és napokig nem jött válasz. Zhou Jie és Anna elmagyarázza neki, mi történhetett.',
    'Ebben a leckében az érvelés írottabb eszközeit tanulod: pontosítást, átfogalmazást, megfordítást és szónoki kérdést.'
  ],
  dialogue: {
    title: '„Kérem, válaszoljon mielőbb"',
    scene: 'Az irodában, kávészünetben. Péter, Zhou Jie és Anna.',
    lines: [
      { who: 'Péter', zh: '{我|wǒ}{只|zhǐ}{是|shì}{写|xiě}{了|le}{一|yí}{句|jù}“{请|qǐng}{尽快|jǐn kuài}{回复|huí fù}”，{对方|duì fāng}{怎么|zěn·me}{就|jiù}{不|bù}{高兴|gāo·xìng}{了|le}？', hu: 'Csak annyit írtam, hogy „kérem, válaszoljon mielőbb" — erre a másik fél megsértődött?' },
      { who: 'Zhou Jie', zh: '{与其|yǔ qí}{说|shuō}{他们|tā·men}{不|bù}{高兴|gāo·xìng}，{不如|bù rú}{说|shuō}{他们|tā·men}{觉得|jué·de}{你|nǐ}{太|tài}{直接|zhí jiē}{了|le}。', hu: 'Nem annyira megsértődtek, mint inkább túl nyersnek érezték.' },
      { who: 'Anna', zh: '{换言之|huàn yán zhī}，{同样|tóng yàng}{一|yí}{句|jù}{话|huà}，{在|zài}{匈牙利|Xiōng·yá·lì}{很|hěn}{正常|zhèng cháng}，{在|zài}{中国|Zhōng·guó}{却|què}{可能|kě·néng}{显得|xiǎn·de}{不|bú}{太|tài}{客气|kè·qi}。', hu: 'Más szóval: ugyanaz a mondat Magyarországon teljesen szokványos, Kínában viszont udvariatlannak hathat.' },
      { who: 'Péter', zh: '{那|nà}{我|wǒ}{以后|yǐ·hòu}{每|měi}{封|fēng}{邮件|yóu·jiàn}{都|dōu}{要|yào}{写|xiě}{得|de}{很|hěn}{客气|kè·qi}，{岂不是|qǐ bú shì}{要|yào}{写|xiě}{得|de}{很|hěn}{长|cháng}？', hu: 'Akkor ezentúl minden e-mailt nagyon udvariasan kell írnom — hát nem lesznek így nagyon hosszúak?' },
      { who: 'Zhou Jie', zh: '{长|cháng}{一点儿|yì diǎnr}{何尝|hé cháng}{不|bù}{好|hǎo}？{多|duō}{写|xiě}{一|yí}{句|jù}“{麻烦|má·fan}{您|nín}{了|le}”，{对方|duì fāng}{心|xīn}{里|li}{就|jiù}{舒服|shū·fu}{多|duō}{了|le}。', hu: 'Mi baj lenne azzal, ha kicsit hosszabb? Ha odaírsz még egy „köszönöm a fáradságát" mondatot, a másik fél mindjárt jobban érzi magát.' },
      { who: 'Anna', zh: '{反之|fǎn zhī}，{中国|Zhōng·guó}{同事|tóng shì}{给|gěi}{我们|wǒ·men}{写|xiě}{信|xìn}，{常常|cháng·cháng}{写|xiě}{得|de}{很|hěn}{含蓄|hán xù}，{我们|wǒ·men}{也|yě}{得|děi}{学|xué}{会|huì}{读|dú}{懂|dǒng}{言外之意|yán wài zhī yì}。', hu: 'Fordítva pedig: a kínai kollégák sokszor nagyon visszafogottan írnak nekünk, nekünk is meg kell tanulnunk a sorok között olvasni.' },
      { who: 'Péter', zh: '{看来|kàn lái}，{写|xiě}{邮件|yóu·jiàn}{也|yě}{是|shì}{一|yì}{门|mén}{学问|xué·wen}{啊|a}。', hu: 'Úgy látszik, az e-mail-írás is külön tudomány.' }
    ],
    notes: [
      'A {麻烦您了|máfan nín le} „köszönöm a fáradságát" — kérések után, levelek végén udvarias fordulat.',
      'A {言外之意|yán wài zhī yì} „ami a szavakon túl van": a kimondatlan, sejtetett mondanivaló.',
      'Az {一门学问|yì mén xuéwen} „egy külön tudomány" — a {门|mén} mérőszó tantárgyakhoz és tudományágakhoz illik.'
    ]
  },
  points: [
    {
      title: '{与其说|yǔqí shuō} … {不如说|bùrú shuō}', sub: 'nem annyira …, mint inkább …',
      pattern: '{与其|yǔ qí}{说|shuō} A，{不如|bù rú}{说|shuō} B',
      body: 'Az {与其说|yǔqí shuō} A {不如说|bùrú shuō} B jelentése: <b>„nem annyira A, mint inkább B"</b> — egy jellemzést pontosítunk, és a B a találóbb. Ne keverd a HSK 5 2. leckéjében tanult {与其|yǔqí} … {不如|bùrú} …-val, amely két <i>lehetőség</i> közül választ!',
      examples: [
        { zh: '{与其|yǔ qí}{说|shuō}{他|tā}{聪明|cōng·míng}，{不如|bù rú}{说|shuō}{他|tā}{努力|nǔ lì}。', hu: 'Nem annyira okos, mint inkább szorgalmas.' },
        { zh: '{这|zhè}{与其|yǔ qí}{说|shuō}{是|shì}{一|yí}{次|cì}{旅行|lǚ xíng}，{不如|bù rú}{说|shuō}{是|shì}{一|yí}{次|cì}{学习|xué xí}。', hu: 'Ez nem is annyira utazás volt, mint inkább tanulás.' }
      ],
      mistakes: [
        { bad: '{与其|yǔ qí}{说|shuō}{他|tā}{聪明|cōng·míng}，{不如|bù rú}{他|tā}{努力|nǔ lì}。', good: '{与其|yǔ qí}{说|shuō}{他|tā}{聪明|cōng·míng}，{不如|bù rú}{说|shuō}{他|tā}{努力|nǔ lì}。', why: 'Mindkét tagban ott a {说|shuō}: {与其说|yǔqí shuō} … {不如说|bùrú shuō} ….' }
      ]
    },
    {
      title: '{换言之|huàn yán zhī}', sub: 'más szóval, vagyis',
      pattern: 'állítás，{换言之|huàn yán zhī}，+ átfogalmazás',
      body: 'A {换言之|huàn yán zhī} szó szerint „szavakat cserélve": <b>„más szóval, vagyis"</b> — az előzőt egyszerűbben vagy pontosabban mondjuk el. Írott; beszédben a {换句话说|huàn jù huà shuō} vagy az {也就是说|yě jiù shì shuō} felel meg neki.',
      examples: [
        { zh: '{他|tā}{下|xià}{个|ge}{月|yuè}{退休|tuì xiū}，{换言之|huàn yán zhī}，{我们|wǒ·men}{得|děi}{找|zhǎo}{新|xīn}{的|de}{负责人|fù zé rén}。', hu: 'Jövő hónapban nyugdíjba megy, vagyis új vezetőt kell keresnünk.' },
        { zh: '{这|zhè}{个|ge}{计划|jì·huà}{需要|xū yào}{三|sān}{年|nián}，{换言之|huàn yán zhī}，{明年|míng nián}{还|hái}{看|kàn}{不|bu}{到|dào}{结果|jié guǒ}。', hu: 'A terv három évet igényel, más szóval jövőre még nem látunk eredményt.' }
      ]
    },
    {
      title: '{反之|fǎnzhī}', sub: 'fordítva, ellenkező esetben',
      pattern: 'A，{就|jiù} B；{反之|fǎn zhī}，(nem A) {就|jiù} (nem B)',
      body: 'A {反之|fǎnzhī} az előző állítás <b>fordítottját</b> vezeti be: „ellenkező esetben, fordítva". Gyakori fordulat: {反之亦然|fǎnzhī yì rán} „és fordítva is igaz". Írott nyelvi.',
      examples: [
        { zh: '{努力|nǔ lì}{就|jiù}{会|huì}{进步|jìn bù}；{反之|fǎn zhī}，{就|jiù}{会|huì}{落后|luò hòu}。', hu: 'Ha igyekszel, fejlődsz; ha nem, lemaradsz.' },
        { zh: '{价格|jià gé}{高|gāo}，{买|mǎi}{的|de}{人|rén}{就|jiù}{少|shǎo}；{反之|fǎn zhī}，{买|mǎi}{的|de}{人|rén}{就|jiù}{多|duō}。', hu: 'Ha az ár magas, kevesen vásárolnak; fordítva, sokan.' }
      ]
    },
    {
      title: '{何尝|hécháng}', sub: 'hát (nem) …? — szónoki kérdés',
      pattern: 'A + {何尝|hé cháng} + ({不|bù}) + ige',
      body: 'A {何尝|hécháng} szónoki kérdés: a jelentése az ellenkezője annak, amit kimond. <b>{何尝不|hécháng bù}</b> + ige = „dehogynem, nagyon is": {我何尝不想去|wǒ hécháng bù xiǎng qù}？ „Hát én ne akarnék menni?" Tagadás nélkül = „sosem": {我何尝说过这话|wǒ hécháng shuō guo zhè huà}？ „Mikor mondtam én ilyet?"',
      examples: [
        { zh: '{长|cháng}{一点儿|yì diǎnr}{何尝|hé cháng}{不|bù}{好|hǎo}？', hu: 'Mi baj lenne azzal, ha kicsit hosszabb?' },
        { zh: '{我|wǒ}{何尝|hé cháng}{不|bù}{想|xiǎng}{休息|xiū·xi}，{可是|kě·shì}{工作|gōng·zuò}{太|tài}{多|duō}{了|le}。', hu: 'Dehogynem akarnék pihenni, de túl sok a munka.' }
      ]
    },
    {
      title: '{岂不是|qǐ bú shì}', sub: 'hát nem azt jelentené, hogy …?',
      pattern: '(feltétel)，A + {岂不是|qǐ bú shì} + következtetés？',
      body: 'A {岂不是|qǐ bú shì} szónoki kérdés: <b>„hát nem azt jelentené, hogy…?"</b> — olyan következtetésre mutat rá, amely a beszélő szerint nyilvánvaló (és gyakran kellemetlen). Írottabb, mint a {不是|bú shì}…{吗|ma} (HSK 4 9. lecke).',
      examples: [
        { zh: '{要是|yào·shi}{每|měi}{封|fēng}{邮件|yóu·jiàn}{都|dōu}{写|xiě}{这么|zhè·me}{长|cháng}，{岂不是|qǐ bú shì}{太|tài}{浪费|làng fèi}{时间|shí·jiān}{了|le}？', hu: 'Ha minden e-mailt ilyen hosszúra írunk, hát nem túl nagy időpocsékolás?' },
        { zh: '{你|nǐ}{现在|xiàn·zài}{走|zǒu}，{岂不是|qǐ bú shì}{白|bái}{来|lái}{了|le}？', hu: 'Ha most elmész, akkor hát hiába jöttél?' }
      ]
    }
  ],
  phrases: [
    { zh: '{麻烦|má·fan}{您|nín}{了|le}。', hu: 'Köszönöm a fáradságát.' },
    { zh: '{请|qǐng}{您|nín}{在|zài}{方便|fāng·biàn}{的|de}{时候|shí·hou}{回复|huí fù}。', hu: 'Kérem, válaszoljon, amikor alkalmas.' },
    { zh: '{给|gěi}{您|nín}{添|tiān}{麻烦|má·fan}{了|le}。', hu: 'Elnézést, hogy fáradságot okoztam.' },
    { zh: '{期待|qī dài}{您|nín}{的|de}{回复|huí fù}。', hu: 'Várom válaszát.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{换言之|huàn yán zhī}', pinyin: 'huàn yán zhī', hu: 'más szóval' },
        { zh: '{反之|fǎn zhī}', pinyin: 'fǎnzhī', hu: 'fordítva, ellenkező esetben' },
        { zh: '{何尝|hé cháng}', pinyin: 'hécháng', hu: 'hát (nem)? (szónoki)' },
        { zh: '{岂|qǐ}', pinyin: 'qǐ', hu: 'hát? (szónoki kérdés)' },
        { zh: '{直接|zhí jiē}', pinyin: 'zhíjiē', hu: 'közvetlen, egyenes' },
        { zh: '{含蓄|hán xù}', pinyin: 'hánxù', hu: 'visszafogott, sejtető' },
        { zh: '{尽快|jǐn kuài}', pinyin: 'jǐnkuài', hu: 'mielőbb' },
        { zh: '{对方|duì fāng}', pinyin: 'duìfāng', hu: 'a másik fél' },
        { zh: '{学问|xué·wen}', pinyin: 'xuéwen', hu: 'tudomány, tudás' },
        { zh: '{语气|yǔ qì}', pinyin: 'yǔqì', hu: 'hangnem' },
        { zh: '{内容|nèi róng}', pinyin: 'nèiróng', hu: 'tartalom' },
        { zh: '{礼貌|lǐ mào}', pinyin: 'lǐmào', hu: 'udvariasság; udvarias' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{换句话说|huàn jù huà shuō}', pinyin: 'huàn jù huà shuō', hu: 'más szóval (beszélt)' },
        { zh: '{言外之意|yán wài zhī yì}', pinyin: 'yán wài zhī yì', hu: 'kimondatlan mondanivaló' },
        { zh: '{措辞|cuò cí}', pinyin: 'cuòcí', hu: 'megfogalmazás, szóhasználat' },
        { zh: '{结尾|jié wěi}', pinyin: 'jiéwěi', hu: 'befejezés, zárás' }
      ] }
  ],
  culture: [
    { title: 'Közvetett beszéd', text: 'A kínai kommunikáció gyakran közvetett és visszafogott ({含蓄|hánxù}): a nemet sokszor így mondják: {这个有点儿难|zhège yǒudiǎnr nán} „ez egy kicsit nehéz" vagy {我们研究研究|wǒmen yánjiū yánjiū} „majd megvizsgáljuk". Aki ezt nem ismeri, könnyen igennek hallja, ami valójában udvarias elutasítás.' },
    { title: 'Udvarias e-mail', text: 'Egy kínai üzleti e-mail rendszerint megszólítással kezdődik ({尊敬的王经理|zūnjìng de Wáng jīnglǐ} „Tisztelt Wang igazgató úr"), utána {您好|nín hǎo} jön, a végén pedig jókívánság: {祝工作顺利|zhù gōngzuò shùnlì} „sikeres munkát kívánok". A kérés előtt és után illik megköszönni a fáradságot.' }
  ],
  reading: {
    title: '{一|yì}{封|fēng}{邮件|yóu·jiàn}{引起|yǐn qǐ}{的|de}{误会|wù huì}', titleHu: 'Egy e-mail okozta félreértés',
    text: [
      { zh: '{彼得|Bǐ·dé}{给|gěi}{中国|Zhōng·guó}{客户|kè hù}{发|fā}{了|le}{一|yì}{封|fēng}{很|hěn}{短|duǎn}{的|de}{邮件|yóu·jiàn}，{不料|bú liào}{对方|duì fāng}{好|hǎo}{几|jǐ}{天|tiān}{都|dōu}{没|méi}{回复|huí fù}。', hu: 'Péter rövid e-mailt küldött egy kínai ügyfélnek, és az ügyfél váratlanul napokig nem válaszolt.' },
      { zh: '{周杰|Zhōu Jié}{看|kàn}{了|le}{以后|yǐ·hòu}{说|shuō}，{问题|wèn·tí}{与其|yǔ qí}{说|shuō}{出|chū}{在|zài}{内容|nèi róng}{上|shang}，{不如|bù rú}{说|shuō}{出|chū}{在|zài}{语气|yǔ qì}{上|shang}。', hu: 'Zhou Jie elolvasta, és azt mondta: a gond nem annyira a tartalommal van, mint inkább a hangnemmel.' },
      { zh: '{中国|Zhōng·guó}{人|rén}{写|xiě}{信|xìn}{讲究|jiǎng·jiu}{客气|kè·qi}，{换言之|huàn yán zhī}，{礼貌|lǐ mào}{有时|yǒu shí}{比|bǐ}{效率|xiào lǜ}{更|gèng}{重要|zhòng yào}。', hu: 'A kínaiak levélírásnál sokat adnak az udvariasságra, vagyis az illem néha fontosabb a hatékonyságnál.', par: true },
      { zh: '{彼得|Bǐ·dé}{重新|chóng xīn}{写|xiě}{了|le}{一|yì}{封|fēng}{信|xìn}，{开头|kāi tóu}{问|wèn}{好|hǎo}，{结尾|jié wěi}{致|zhì}{谢|xiè}，{第二|dì èr}{天|tiān}{就|jiù}{收|shōu}{到|dào}{了|le}{热情|rè qíng}{的|de}{回复|huí fù}。', hu: 'Péter újraírta a levelet: az elején üdvözölt, a végén köszönetet mondott — és másnap szívélyes választ kapott.' },
      { zh: '{他|tā}{笑|xiào}{着|zhe}{说|shuō}：“{早|zǎo}{知道|zhī·dào}{这样|zhè yàng}，{我|wǒ}{何尝|hé cháng}{不|bú}{愿意|yuàn·yì}{多|duō}{写|xiě}{几|jǐ}{句|jù}？”', hu: 'Nevetve mondta: „Ha ezt tudom, hát nem írtam volna szívesen még néhány mondatot?"', par: true }
    ],
    words: [ { zh: '{开头|kāi tóu}', hu: 'eleje (szövegé), kezdet' } ],
    questions: [
      { q: 'Mi történt Péter első e-mailje után?', a: 'napokig nem jött válasz', wrong: ['azonnal válaszoltak', 'panaszt tettek', 'rendeltek valamit'], why: '{好几天都没回复|hǎo jǐ tiān dōu méi huífù}.' },
      { q: 'Zhou Jie szerint mivel volt a gond?', a: 'a hangnemmel', wrong: ['a tartalommal', 'a helyesírással', 'a címzettel'], why: '{与其说出在内容上，不如说出在语气上|yǔqí shuō chū zài nèiróng shang, bùrú shuō chū zài yǔqì shang}.' },
      { q: 'Mi fontosabb néha a hatékonyságnál?', a: 'az udvariasság', wrong: ['a rövidség', 'a gyorsaság', 'a humor'], why: '{礼貌有时比效率更重要|lǐmào yǒushí bǐ xiàolǜ gèng zhòngyào}.' },
      { q: 'Mit változtatott Péter az új levélben?', a: 'üdvözölt és köszönetet mondott', wrong: ['rövidebbre írta', 'angolul írta meg', 'Anna írta helyette'], why: '{开头问好，结尾致谢|kāitóu wèn hǎo, jiéwěi zhì xiè}.' }
    ]
  },
  quiz: [
    { q: '„Nem annyira okos, mint inkább szorgalmas."', a: '{与其|yǔ qí}{说|shuō}{他|tā}{聪明|cōng·míng}，{不如|bù rú}{说|shuō}{他|tā}{努力|nǔ lì}。', wrong: ['{与其|yǔ qí}{他|tā}{聪明|cōng·míng}，{不如|bù rú}{他|tā}{努力|nǔ lì}{说|shuō}。', '{不如|bù rú}{说|shuō}{他|tā}{聪明|cōng·míng}，{与其|yǔ qí}{说|shuō}{他|tā}{努力|nǔ lì}。', '{与其|yǔ qí}{说|shuō}{他|tā}{聪明|cōng·míng}，{所以|suǒ·yǐ}{说|shuō}{他|tā}{努力|nǔ lì}。'], why: '{与其说|yǔqí shuō} A, {不如说|bùrú shuō} B.', point: 1 },
    { q: 'Mit fejez ki az {与其说|yǔqí shuō} A, {不如说|bùrú shuō} B?', a: 'a B a találóbb', wrong: ['A és B egyformán igaz', 'az A a jobb választás', 'egyik sem igaz'], why: 'Pontosítás: „nem annyira A, mint inkább B".', point: 1 },
    { q: '„Nyugdíjba megy, vagyis új vezető kell."', a: '{他|tā}{要|yào}{退休|tuì xiū}{了|le}，{换言之|huàn yán zhī}，{需要|xū yào}{新|xīn}{的|de}{负责人|fù zé rén}。', wrong: ['{他|tā}{要|yào}{换言之|huàn yán zhī}{退休|tuì xiū}{了|le}，{需要|xū yào}{新|xīn}{的|de}{负责人|fù zé rén}。', '{换言之|huàn yán zhī}{他|tā}{要|yào}，{退休|tuì xiū}{了|le}{需要|xū yào}{新|xīn}{的|de}{负责人|fù zé rén}。', '{他|tā}{要|yào}{退休|tuì xiū}{了|le}，{需要|xū yào}{换言之|huàn yán zhī}{新|xīn}{的|de}{负责人|fù zé rén}。'], why: 'Állítás, + {换言之|huàn yán zhī}, + átfogalmazás.', point: 2 },
    { q: 'Melyik a {换言之|huàn yán zhī} beszélt nyelvi párja?', a: '{换句话说|huàn jù huà shuō}', wrong: ['{总而言之|zǒng ér yán zhī}', '{比如说|bǐrú shuō}', '{听说|tīngshuō}'], why: 'Mindkettő „más szóval".', point: 2 },
    { q: '„Ha igyekszel, fejlődsz; ellenkező esetben lemaradsz."', a: '{努力|nǔ lì}{就|jiù}{会|huì}{进步|jìn bù}；{反之|fǎn zhī}，{就|jiù}{会|huì}{落后|luò hòu}。', wrong: ['{反之|fǎn zhī}{努力|nǔ lì}{就|jiù}{会|huì}{进步|jìn bù}；{就|jiù}{会|huì}{落后|luò hòu}。', '{努力|nǔ lì}{反之|fǎn zhī}{就|jiù}{会|huì}{进步|jìn bù}；{就|jiù}{会|huì}{落后|luò hòu}。', '{努力|nǔ lì}{就|jiù}{会|huì}{进步|jìn bù}；{就|jiù}{会|huì}{落后|luò hòu}{反之|fǎn zhī}。'], why: 'A {反之|fǎnzhī} a fordított eset elején áll.', point: 3 },
    { q: 'Mit jelent: {反之亦然|fǎnzhī yì rán}', a: 'és fordítva is', wrong: ['és ez így marad', 'de fordítva nem', 'és mindenki tudja'], why: '{亦|yì} „is", {然|rán} „így".', point: 3 },
    { q: '„Dehogynem akarnék pihenni!"', a: '{我|wǒ}{何尝|hé cháng}{不|bù}{想|xiǎng}{休息|xiū·xi}？', wrong: ['{我|wǒ}{何尝|hé cháng}{想|xiǎng}{休息|xiū·xi}？', '{何尝|hé cháng}{我|wǒ}{想|xiǎng}{不|bù}{休息|xiū·xi}？', '{我|wǒ}{不|bù}{想|xiǎng}{何尝|hé cháng}{休息|xiū·xi}？'], why: '{何尝不|hécháng bù} + ige = „nagyon is".', point: 4 },
    { q: 'Mit jelent: {我何尝说过这话|wǒ hécháng shuō guo zhè huà}？', a: 'Mikor mondtam én ilyet?', wrong: ['Ezt mondtam tegnap.', 'Mondd el újra!', 'Ki mondta ezt?'], why: 'Tagadás nélkül a {何尝|hécháng} „sosem".', point: 4 },
    { q: '„Akkor hát hiába jöttél?"', a: '{那|nà}{你|nǐ}{岂不是|qǐ bú shì}{白|bái}{来|lái}{了|le}？', wrong: ['{那|nà}{你|nǐ}{白|bái}{来|lái}{了|le}{岂不是|qǐ bú shì}？', '{岂不是|qǐ bú shì}{那|nà}{白|bái}{你|nǐ}{来|lái}{了|le}？', '{那|nà}{你|nǐ}{白|bái}{岂不是|qǐ bú shì}{来|lái}{了|le}？'], why: 'A + {岂不是|qǐ bú shì} + következtetés?', point: 5 },
    { q: 'Melyik szerkezet beszéltebb párja a {岂不是|qǐ bú shì}?', a: '{不是|bú shì}…{吗|ma}', wrong: ['{是不是|shì bu shì}', '{要不然|yào bùrán}', '{不但|búdàn}…{而且|érqiě}'], why: 'Mindkettő szónoki kérdés.', point: 5 },
    { q: 'Mit jelent a {含蓄|hánxù}?', a: 'visszafogott, sejtető', wrong: ['nyers, kíméletlen', 'hangos, harsány', 'vicces, tréfás'], why: 'A kínai levélírás gyakran {含蓄|hánxù}.' },
    { q: 'Mit jelent a {言外之意|yán wài zhī yì}?', a: 'kimondatlan mondanivaló', wrong: ['szó szerinti jelentés', 'idegen eredetű szó', 'hosszú szónoklat'], why: '„Ami a szavakon túl van".' },
    { q: 'Mit írunk udvariasan egy kérés végére?', a: '{麻烦您了|máfan nín le}', wrong: ['{快点儿|kuài diǎnr}', '{随便|suíbiàn}', '{没事儿|méi shìr}'], why: '„Köszönöm a fáradságát".' },
    { q: 'Mit jelent a {尽快|jǐnkuài}?', a: 'mielőbb', wrong: ['később', 'soha', 'lassan'], why: '{请尽快回复|qǐng jǐnkuài huífù}.' },
    { q: 'Mit jelent a {直接|zhíjiē}?', a: 'egyenes', wrong: ['kerülő', 'titkos', 'bonyolult'], why: '{太直接了|tài zhíjiē le} „túl egyenes, nyers".' },
    { q: 'Mit jelent: {期待您的回复|qīdài nín de huífù}。', a: 'Várom válaszát.', wrong: ['Köszönöm a levelét.', 'Sajnálom a késést.', 'Ne válaszoljon!'], why: '{期待|qīdài} „várakozással vár".' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 6 · 5. LECKE — 毫不, 毫无, 丝毫, 再三, 一度
   ════════════════════════════════════════════════════ */
{
  id: 'l95', no: 95, badge: '5', kicker: 'HSK 6 · 5. lecke', label: 'HSK 6 · 5. lecke',
  title: 'Újévi est Budapesten — habozás nélkül',
  lead: 'Nyomatékosan tagadsz (毫不, 毫无, 丝毫), elmondod, hogy valamit újra meg újra megtettél (再三), és hogy egy időben mit hittél (一度).',
  cando: [
    'Írott nyelven nyomatékosan tagadsz: 毫不 + ige / melléknév, 毫无 + főnév.',
    'Azt mondod, „a legcsekélyebb mértékben sem": 丝毫不 / 丝毫没有.',
    'Elmondod, hogy valamit többször, nyomatékosan megtettél: 再三 + ige.',
    'Egy elmúlt időszakról beszélsz: 一度 + ige.'
  ],
  intro: [
    'A budapesti iroda idén is részt vesz az újévi est szervezésében, ahová kínai és magyar vendégeket is várnak. Egy héttel az est előtt azonban baj történik: elveszik a helyszínt.',
    'Ebben a leckében a nyomatékos tagadás írott eszközeit és két időhatározót tanulsz.'
  ],
  dialogue: {
    title: 'Elveszett helyszín',
    scene: 'Egy héttel az újévi est előtt, az irodában. Zhou Jie, Anna és Péter.',
    lines: [
      { who: 'Zhou Jie', zh: '{安娜|Ān·nà}，{春节|Chūn jié}{晚会|wǎn huì}{的|de}{场地|chǎng dì}{出|chū}{问题|wèn·tí}{了|le}，{酒店|jiǔ diàn}{说|shuō}{那|nà}{天|tiān}{已经|yǐ·jīng}{被|bèi}{别人|bié·rén}{订|dìng}{了|le}。', hu: 'Anna, gond van az újévi est helyszínével: a szálloda szerint arra a napra már más foglalta le.' },
      { who: 'Anna', zh: '{什么|shén·me}？{我们|wǒ·men}{再三|zài sān}{确认|què rèn}{过|guo}{的|de}！', hu: 'Micsoda? Többször is ellenőriztük!' },
      { who: 'Péter', zh: '{别|bié}{着急|zháo jí}。{我|wǒ}{一度|yí dù}{也|yě}{以为|yǐ wéi}{没|méi}{希望|xī·wàng}{了|le}，{不过|bú·guò}{我|wǒ}{找|zhǎo}{到|dào}{了|le}{一|yí}{个|ge}{老|lǎo}{剧院|jù yuàn}，{丝毫|sī háo}{不|bù}{比|bǐ}{酒店|jiǔ diàn}{差|chà}。', hu: 'Nyugi. Egy ideig én is azt hittem, nincs remény, de találtam egy régi színházat, a legkevésbé sem rosszabb a szállodánál.' },
      { who: 'Anna', zh: '{太|tài}{好|hǎo}{了|le}！{你|nǐ}{是|shì}{毫不|háo bù}{犹豫|yóu yù}{就|jiù}{去|qù}{找|zhǎo}{了|le}{吧|ba}？', hu: 'Nagyszerű! Gondolom, habozás nélkül nekiálltál keresni?' },
      { who: 'Péter', zh: '{那|nà}{当然|dāng rán}。{客人|kè·rén}{都|dōu}{已经|yǐ·jīng}{请|qǐng}{好|hǎo}{了|le}，{我们|wǒ·men}{毫无|háo wú}{退路|tuì lù}{啊|a}。', hu: 'Hát persze. A vendégeket már mind meghívtuk, nincs visszaút.' },
      { who: 'Zhou Jie', zh: '{剧院|jù yuàn}{的|de}{经理|jīng·lǐ}{还|hái}{再三|zài sān}{说|shuō}，{那|nà}{天|tiān}{我们|wǒ·men}{可以|kě·yǐ}{随便|suí biàn}{用|yòng}{他们|tā·men}{的|de}{舞台|wǔ tái}{和|hé}{灯光|dēng guāng}。', hu: 'A színház igazgatója ráadásul többször is elmondta, hogy aznap nyugodtan használhatjuk a színpadot és a világítást.' },
      { who: 'Anna', zh: '{看来|kàn lái}{坏|huài}{事|shì}{变|biàn}{成|chéng}{了|le}{好|hǎo}{事|shì}。{大家|dà·jiā}{辛苦|xīn kǔ}{了|le}！', hu: 'Úgy tűnik, a balszerencséből szerencse lett. Köszönöm mindenki munkáját!' }
    ],
    notes: [
      'A {毫|háo} eredetileg „finom szőrszál": a {毫不|háobù}, {毫无|háowú} szó szerint „egy hajszálnyit sem".',
      'Az {退路|tuìlù} „visszaút, kiút" — a {毫无退路|háowú tuìlù} „nincs visszaút, nem lehet visszatáncolni".',
      'A {坏事变成了好事|huàishì biàn chéng le hǎoshì} „a rosszból jó lett" a HSK 5 szólásaira emlékeztet: minden bajban ott a lehetőség is.'
    ]
  },
  points: [
    {
      title: '{毫不|háobù}', sub: 'egyáltalán nem, a legkevésbé sem',
      pattern: 'A + {毫不|háo bù} + kétszótagú ige / melléknév',
      body: 'A {毫不|háobù} írott, nyomatékos tagadás: <b>„egyáltalán nem, a legkevésbé sem"</b>. Többnyire kétszótagú ige vagy melléknév követi: {毫不犹豫|háobù yóuyù} „habozás nélkül", {毫不客气|háobú kèqi} „minden teketória nélkül". A {不|bù} itt is tónust vált a negyedik tónus előtt.',
      examples: [
        { zh: '{他|tā}{毫不|háo bù}{犹豫|yóu yù}{地|de}{答应|dā·ying}{了|le}。', hu: 'Habozás nélkül beleegyezett.' },
        { zh: '{她|tā}{对|duì}{别人|bié·rén}{的|de}{批评|pī píng}{毫不|háo bú}{在乎|zài·hu}。', hu: 'Egyáltalán nem törődik mások bírálatával.' }
      ]
    },
    {
      title: '{毫无|háowú}', sub: 'semmi …, egyáltalán nincs',
      pattern: 'A + {毫无|háo wú} + elvont főnév',
      body: 'A {毫无|háowú} a {毫不|háobù} párja főnevekkel: <b>„semmi …, a legcsekélyebb … sincs"</b>. Elvont, kétszótagú főnév áll utána: {毫无办法|háowú bànfǎ} „semmi megoldás", {毫无疑问|háowú yíwèn} „semmi kétség, kétségtelenül", {毫无关系|háowú guānxi} „semmi köze".',
      examples: [
        { zh: '{这|zhè}{件|jiàn}{事|shì}{跟|gēn}{他|tā}{毫无|háo wú}{关系|guān·xi}。', hu: 'Ennek az ügynek semmi köze hozzá.' },
        { zh: '{面对|miàn duì}{这么|zhè·me}{复杂|fù zá}{的|de}{问题|wèn·tí}，{我|wǒ}{一时|yì shí}{毫无|háo wú}{办法|bàn·fǎ}。', hu: 'Ilyen bonyolult kérdés előtt hirtelenjében teljesen tanácstalan voltam.' }
      ],
      mistakes: [
        { bad: '{这|zhè}{件|jiàn}{事|shì}{跟|gēn}{他|tā}{毫不|háo bù}{关系|guān·xi}。', good: '{这|zhè}{件|jiàn}{事|shì}{跟|gēn}{他|tā}{毫无|háo wú}{关系|guān·xi}。', why: 'Főnév ({关系|guānxi}) előtt {毫无|háowú} áll; a {毫不|háobù} igéhez, melléknévhez illik.' }
      ]
    },
    {
      title: '{丝毫|sīháo}', sub: 'a legcsekélyebb mértékben sem',
      pattern: '{丝毫|sī háo}{不|bù} / {没有|méi·yǒu} + ige · {没有|méi·yǒu}{丝毫|sī háo}{的|de} + főnév',
      body: 'A {丝毫|sīháo} „egy selyemszálnyi, egy hajszálnyi": <b>tagadással</b> azt jelenti, „a legcsekélyebb mértékben sem". Határozóként: {丝毫不|sīháo bù} / {丝毫没有|sīháo méiyǒu} + ige; jelzőként: {没有丝毫的变化|méiyǒu sīháo de biànhuà} „semmi változás". Állító mondatban nem használjuk.',
      examples: [
        { zh: '{他|tā}{的|de}{中文|Zhōng·wén}{丝毫|sī háo}{不|bù}{比|bǐ}{中国|Zhōng·guó}{人|rén}{差|chà}。', hu: 'A kínaija a legkevésbé sem rosszabb egy kínaiénál.' },
        { zh: '{十|shí}{年|nián}{过去|guò·qù}{了|le}，{这里|zhè·lǐ}{没|méi}{有|yǒu}{丝毫|sī háo}{的|de}{变化|biàn huà}。', hu: 'Tíz év telt el, de itt semmi sem változott.' }
      ]
    },
    {
      title: '{再三|zàisān}', sub: 'újra meg újra, többször is',
      pattern: 'A + {再三|zài sān} + ige · ige + {再三|zài sān}',
      body: 'A {再三|zàisān} „újra meg újra, többször is": <b>nyomatékos, szándékos ismétlést</b> fejez ki. Az ige elé kerül ({再三确认|zàisān quèrèn} „többször is ellenőriztük", {再三感谢|zàisān gǎnxiè} „újra meg újra megköszöni"), néhány ige után is állhat: {考虑再三|kǎolǜ zàisān} „alapos megfontolás után".',
      examples: [
        { zh: '{他|tā}{再三|zài sān}{向|xiàng}{我们|wǒ·men}{表示|biǎo shì}{感谢|gǎn xiè}。', hu: 'Újra meg újra köszönetet mondott nekünk.' },
        { zh: '{考虑|kǎo lǜ}{再三|zài sān}，{她|tā}{还是|hái·shi}{决定|jué·dìng}{留|liú}{在|zài}{布达佩斯|Bù·dá·pèi·sī}。', hu: 'Alapos megfontolás után mégis úgy döntött, hogy Budapesten marad.' }
      ]
    },
    {
      title: '{一度|yídù}', sub: 'egy időben, egy ideig (régebben)',
      pattern: 'A + {一度|yí dù} + ige · {一|yì}{年|nián}{一|yí}{度|dù}',
      body: 'Az {一度|yídù} a múlt egy <b>elmúlt időszakára</b> utal: „egy időben, egy ideig". {我一度以为没希望了|wǒ yídù yǐwéi méi xīwàng le} „egy ideig azt hittem, nincs remény". Az {一年一度|yì nián yí dù} fordulatban „évente egyszer": {一年一度的春节|yì nián yí dù de Chūnjié} „az évente egyszer eljövő tavaszi ünnep".',
      examples: [
        { zh: '{我|wǒ}{一度|yí dù}{以为|yǐ wéi}{自己|zì jǐ}{学|xué}{不|bu}{好|hǎo}{中文|Zhōng·wén}。', hu: 'Egy időben azt hittem, sosem fogok jól megtanulni kínaiul.' },
        { zh: '{这|zhè}{家|jiā}{店|diàn}{一度|yí dù}{很|hěn}{有名|yǒu míng}，{后来|hòu·lái}{慢慢|màn màn}{没|méi}{人|rén}{来|lái}{了|le}。', hu: 'Ez az üzlet egy időben nagyon híres volt, aztán lassan elmaradtak a vendégek.' }
      ]
    }
  ],
  phrases: [
    { zh: '{恭喜|gōng xǐ}{发财|fā cái}！', hu: 'Bőséget és gazdagságot! (újévi jókívánság)' },
    { zh: '{万事如意|wàn shì rú yì}！', hu: 'Minden kívánságod teljesüljön!' },
    { zh: '{大家|dà·jiā}{辛苦|xīn kǔ}{了|le}！', hu: 'Köszönöm mindenki munkáját!' },
    { zh: '{这|zhè}{事|shì}{包|bāo}{在|zài}{我|wǒ}{身|shēn}{上|shang}。', hu: 'Ezt bízd rám.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{毫不|háo bù}', pinyin: 'háobù', hu: 'egyáltalán nem' },
        { zh: '{毫无|háo wú}', pinyin: 'háowú', hu: 'semmi, egyáltalán nincs' },
        { zh: '{丝毫|sī háo}', pinyin: 'sīháo', hu: 'a legcsekélyebb mértékben' },
        { zh: '{再三|zài sān}', pinyin: 'zàisān', hu: 'újra meg újra' },
        { zh: '{一度|yí dù}', pinyin: 'yídù', hu: 'egy időben, egy ideig' },
        { zh: '{场地|chǎng dì}', pinyin: 'chǎngdì', hu: 'helyszín' },
        { zh: '{剧院|jù yuàn}', pinyin: 'jùyuàn', hu: 'színház' },
        { zh: '{退路|tuì lù}', pinyin: 'tuìlù', hu: 'visszaút, kiút' },
        { zh: '{舞台|wǔ tái}', pinyin: 'wǔtái', hu: 'színpad' },
        { zh: '{确认|què rèn}', pinyin: 'quèrèn', hu: 'megerősít, ellenőriz' },
        { zh: '{民族|mín zú}', pinyin: 'mínzú', hu: 'nép, nemzet' },
        { zh: '{舞蹈|wǔ dǎo}', pinyin: 'wǔdǎo', hu: 'tánc' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{恭喜发财|gōng xǐ fā cái}', pinyin: 'gōngxǐ fācái', hu: 'bőséget, gazdagságot (jókívánság)' },
        { zh: '{万事如意|wàn shì rú yì}', pinyin: 'wànshì rúyì', hu: 'minden kívánság teljesüljön' },
        { zh: '{京剧|jīng jù}', pinyin: 'jīngjù', hu: 'pekingi opera' },
        { zh: '{灯笼|dēng·long}', pinyin: 'dēnglong', hu: 'lámpás' }
      ] }
  ],
  culture: [
    { title: 'Újév Kínán kívül', text: 'A világ kínai közösségei mindenütt megünneplik a tavaszi ünnepet: piros lámpásokkal ({灯笼|dēnglong}), oroszlántánccal ({舞狮|wǔshī}) és gombóccal. Budapesten is évről évre rendeznek újévi esteket és vásárokat, ahová egyre több magyar is ellátogat.' },
    { title: 'Oroszlántánc', text: 'Az oroszlántáncban két táncos bújik egy oroszlánjelmezbe: az egyik a fejet, a másik a hátsó részt mozgatja, dobszóra. A hagyomány szerint az oroszlán elűzi a rossz szellemeket és szerencsét hoz — ezért üzletek megnyitásán és újévkor is táncolják.' }
  ],
  reading: {
    title: '{布达佩斯|Bù·dá·pèi·sī}{的|de}{春节|Chūn jié}{晚会|wǎn huì}', titleHu: 'Újévi est Budapesten',
    text: [
      { zh: '{每|měi}{年|nián}{春节|Chūn jié}，{布达佩斯|Bù·dá·pèi·sī}{都|dōu}{有|yǒu}{一|yì}{年|nián}{一|yí}{度|dù}{的|de}{春节|Chūn jié}{晚会|wǎn huì}。', hu: 'Budapesten minden tavaszi ünnepkor megrendezik az évente esedékes újévi estet.' },
      { zh: '{今年|jīn nián}{的|de}{场地|chǎng dì}{一度|yí dù}{出|chū}{了|le}{问题|wèn·tí}，{好在|hǎo zài}{彼得|Bǐ·dé}{毫不|háo bù}{犹豫|yóu yù}{地|de}{找|zhǎo}{到|dào}{了|le}{一|yí}{个|ge}{老|lǎo}{剧院|jù yuàn}。', hu: 'Idén egy időre gond adódott a helyszínnel, de szerencsére Péter habozás nélkül talált egy régi színházat.' },
      { zh: '{晚会|wǎn huì}{上|shang}{有|yǒu}{舞狮|wǔ shī}、{京剧|jīng jù}{和|hé}{匈牙利|Xiōng·yá·lì}{民族|mín zú}{舞蹈|wǔ dǎo}，{观众|guān zhòng}{丝毫|sī háo}{没|méi}{觉得|jué·de}{无聊|wú liáo}。', hu: 'Az esten volt oroszlántánc, pekingi opera és magyar néptánc; a közönség a legkevésbé sem unatkozott.', par: true },
      { zh: '{很|hěn}{多|duō}{匈牙利|Xiōng·yá·lì}{人|rén}{第一|dì yī}{次|cì}{吃|chī}{饺子|jiǎo·zi}，{对|duì}{中国|Zhōng·guó}{文化|wén huà}{毫无|háo wú}{了解|liǎo·jiě}{的|de}{人|rén}{也|yě}{玩|wán}{得|de}{很|hěn}{开心|kāi xīn}。', hu: 'Sok magyar most evett először gombócot, és azok is jól érezték magukat, akik semmit sem tudtak a kínai kultúráról.' },
      { zh: '{晚会|wǎn huì}{结束|jié shù}{时|shí}，{剧院|jù yuàn}{经理|jīng·lǐ}{再三|zài sān}{邀请|yāo qǐng}{他们|tā·men}{明年|míng nián}{再|zài}{来|lái}。', hu: 'Az est végén a színház igazgatója többször is meghívta őket jövőre is.', par: true }
    ],
    words: [ { zh: '{舞狮|wǔ shī}', hu: 'oroszlántánc' } ],
    questions: [
      { q: 'Mi adódott idén egy időre?', a: 'gond a helyszínnel', wrong: ['gond a zenekarral', 'gond a jegyekkel', 'gond az étellel'], why: '{场地一度出了问题|chǎngdì yídù chū le wèntí}.' },
      { q: 'Hogyan oldotta meg Péter?', a: 'talált egy régi színházat', wrong: ['lemondta az estet', 'áttette jövőre', 'bérelt egy szállodát'], why: '{毫不犹豫地找到了一个老剧院|háobù yóuyù de zhǎodào le yí ge lǎo jùyuàn}.' },
      { q: 'Unatkozott-e a közönség?', a: 'a legkevésbé sem', wrong: ['igen, nagyon', 'csak egy kicsit', 'a végén igen'], why: '{观众丝毫没觉得无聊|guānzhòng sīháo méi juéde wúliáo}.' },
      { q: 'Mit tett az est végén a színház igazgatója?', a: 'jövőre is meghívta őket', wrong: ['bérleti díjat kért', 'elnézést kért', 'együtt táncolt velük'], why: '{再三邀请他们明年再来|zàisān yāoqǐng tāmen míngnián zài lái}.' }
    ]
  },
  quiz: [
    { q: '„Habozás nélkül beleegyezett."', a: '{他|tā}{毫不|háo bù}{犹豫|yóu yù}{地|de}{答应|dā·ying}{了|le}。', wrong: ['{他|tā}{答应|dā·ying}{了|le}{毫不|háo bù}{犹豫|yóu yù}{地|de}。', '{毫不|háo bù}{他|tā}{地|de}{犹豫|yóu yù}{答应|dā·ying}{了|le}。', '{他|tā}{犹豫|yóu yù}{毫不|háo bù}{答应|dā·ying}{地|de}{了|le}。'], why: 'A + {毫不|háobù} + ige.', point: 1 },
    { q: 'Mi áll általában a {毫不|háobù} után?', a: 'ige vagy melléknév', wrong: ['szám és mérőszó', 'pontos időpont', 'helyhatározó'], why: '{毫不犹豫|háobù yóuyù}, {毫不客气|háobú kèqi}.', point: 1 },
    { q: '„Ennek semmi köze hozzá."', a: '{这|zhè}{跟|gēn}{他|tā}{毫无|háo wú}{关系|guān·xi}。', wrong: ['{这|zhè}{跟|gēn}{他|tā}{毫不|háo bù}{关系|guān·xi}。', '{这|zhè}{毫无|háo wú}{跟|gēn}{他|tā}{关系|guān·xi}。', '{这|zhè}{跟|gēn}{他|tā}{关系|guān·xi}{毫无|háo wú}。'], why: 'Főnév előtt {毫无|háowú}.', point: 2 },
    { q: 'Mit jelent a {毫无疑问|háowú yíwèn}?', a: 'kétségtelenül', wrong: ['talán', 'sajnos', 'remélhetőleg'], why: '„Semmi kétség".', point: 2 },
    { q: '„Semmi sem változott."', a: '{没|méi}{有|yǒu}{丝毫|sī háo}{的|de}{变化|biàn huà}。', wrong: ['{有|yǒu}{丝毫|sī háo}{的|de}{变化|biàn huà}。', '{丝毫|sī háo}{的|de}{没|méi}{有|yǒu}{变化|biàn huà}。', '{没|méi}{有|yǒu}{变化|biàn huà}{的|de}{丝毫|sī háo}。'], why: '{没有|méiyǒu} + {丝毫的|sīháo de} + főnév.', point: 3 },
    { q: 'Milyen mondatban áll a {丝毫|sīháo}?', a: 'tagadó mondatban', wrong: ['csak kérdésben', 'csak állító mondatban', 'csak felkiáltásban'], why: '„A legcsekélyebb mértékben sem".', point: 3 },
    { q: '„Többször is ellenőriztük."', a: '{我们|wǒ·men}{再三|zài sān}{确认|què rèn}{过|guo}。', wrong: ['{我们|wǒ·men}{确认|què rèn}{过|guo}{再三|zài sān}{了|le}。', '{再三|zài sān}{我们|wǒ·men}{过|guo}{确认|què rèn}。', '{我们|wǒ·men}{确认|què rèn}{再三|zài sān}{过|guo}{了|le}。'], why: 'A + {再三|zàisān} + ige.', point: 4 },
    { q: 'Mit jelent: {考虑再三|kǎolǜ zàisān}', a: 'alapos megfontolás után', wrong: ['gondolkodás nélkül', 'háromszor elfelejtve', 'túl későn'], why: 'Ige + {再三|zàisān}: „újra meg újra".', point: 4 },
    { q: '„Egy ideig azt hittem, nincs remény."', a: '{我|wǒ}{一度|yí dù}{以为|yǐ wéi}{没|méi}{希望|xī·wàng}{了|le}。', wrong: ['{我|wǒ}{以为|yǐ wéi}{没|méi}{希望|xī·wàng}{了|le}{一度|yí dù}。', '{一度|yí dù}{以为|yǐ wéi}{我|wǒ}{没|méi}{了|le}{希望|xī·wàng}。', '{我|wǒ}{以为|yǐ wéi}{一度|yí dù}{希望|xī·wàng}{没|méi}{了|le}。'], why: 'A + {一度|yídù} + ige.', point: 5 },
    { q: 'Mit jelent: {一年一度的春节|yì nián yí dù de Chūnjié}', a: 'az évente egyszer eljövő újév', wrong: ['az egyéves ünnep', 'az első tavaszi ünnep', 'egy fokkal hidegebb újév'], why: '{一年一度|yì nián yí dù} „évente egyszer".', point: 5 },
    { q: 'Mit kívánunk újévkor?', a: '{恭喜发财|gōngxǐ fācái}', wrong: ['{一路顺风|yílù shùnfēng}', '{早日康复|zǎorì kāngfù}', '{生日快乐|shēngrì kuàilè}'], why: '„Bőséget és gazdagságot!"' },
    { q: 'Mit jelent a {场地|chǎngdì}?', a: 'helyszín', wrong: ['belépőjegy', 'műsor', 'vendéglista'], why: '{晚会的场地|wǎnhuì de chǎngdì}.' },
    { q: 'Mit jelent a {退路|tuìlù}?', a: 'visszaút', wrong: ['előrelépés', 'gyalogút', 'kerülőút'], why: '{毫无退路|háowú tuìlù} „nincs visszaút".' },
    { q: 'Mit jelent: {这事包在我身上|zhè shì bāo zài wǒ shēnshang}。', a: 'Ezt bízd rám.', wrong: ['Ez nem rám tartozik.', 'Ezt elfelejtettem.', 'Fáj a hátam.'], why: 'Szó szerint: „ezt a vállamra veszem".' },
    { q: 'Mit jelent a {剧院|jùyuàn}?', a: 'színház', wrong: ['szálloda', 'múzeum', 'pályaudvar'], why: '{一个老剧院|yí ge lǎo jùyuàn}.' },
    { q: 'Mit jelent a {舞狮|wǔshī}?', a: 'oroszlántánc', wrong: ['sárkányhajó', 'tűzijáték', 'lámpásünnep'], why: '{舞|wǔ} „táncol", {狮|shī} „oroszlán".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 6. LECKE — 以…为例, 乃至, 亦, 相对而言, 归根到底
   ════════════════════════════════════════════════════ */
{
  id: 'l96', no: 96, badge: '6', kicker: 'HSK 6 · 6. lecke', label: 'HSK 6 · 6. lecke',
  title: 'Előadás az egyetemen — végső soron az érdeklődés',
  lead: 'Előadást tartasz: példát hozol (以…为例), fokozol (乃至), írott nyelven mondod, hogy „is" (亦), óvatosan értékelsz (相对而言), és a lényeget foglalod össze (归根到底).',
  cando: [
    'Példával szemléltetsz: 以…为例.',
    'Egy felsorolást a legvégsőkig viszel ki: A 乃至 B.',
    'Írott, választékos fordulatokat használsz: 亦是如此.',
    'Viszonylagos ítéletet mondasz (相对而言), és kimondod a lényeget (归根到底).'
  ],
  intro: [
    'Li professzor, aki egy budapesti egyetemen tanít kínait, meghívja Annát, hogy beszéljen a hallgatóknak arról, mit jelent kínaiul dolgozni. Az előadás után Zsófi, egy harmadéves hallgató kérdez.',
    'Ebben a leckében az előadások, cikkek nyelvét tanulod: példát hozni, fokozni, mérlegelni és összegezni.'
  ],
  dialogue: {
    title: 'Kérdések az előadás után',
    scene: 'Egy egyetemi előadóteremben. Li professzor, Anna és Zsófi.',
    lines: [
      { who: 'Li professzor', zh: '{同学|tóng xué}{们|men}，{今天|jīn·tiān}{我们|wǒ·men}{请|qǐng}{到|dào}{了|le}{安娜|Ān·nà}。{她|tā}{学|xué}{中文|Zhōng·wén}{已经|yǐ·jīng}{十|shí}{年|nián}{了|le}，{现在|xiàn·zài}{每天|měi tiān}{用|yòng}{中文|Zhōng·wén}{工作|gōng·zuò}。', hu: 'Kedves hallgatók, ma Annát köszönthetjük. Tíz éve tanul kínaiul, és ma minden nap kínaiul dolgozik.' },
      { who: 'Anna', zh: '{谢谢|xiè·xie}{李|Lǐ}{教授|jiào shòu}。{今天|jīn·tiān}{我|wǒ}{想|xiǎng}{以|yǐ}{我|wǒ}{自己|zì jǐ}{为|wéi}{例|lì}，{谈|tán}{谈|tan}{中文|Zhōng·wén}{对|duì}{工作|gōng·zuò}{乃至|nǎi zhì}{生活|shēng·huó}{的|de}{影响|yǐng xiǎng}。', hu: 'Köszönöm, Li professzor úr. Ma a saját példámon szeretném elmondani, milyen hatással van a kínai nyelv a munkára, sőt az egész életre.' },
      { who: 'Zsófi', zh: '{安娜|Ān·nà}{老师|lǎo·shī}，{您|nín}{觉得|jué·de}{中文|Zhōng·wén}{难|nán}{吗|ma}？', hu: 'Anna tanárnő, nehéznek tartja a kínait?' },
      { who: 'Anna', zh: '{相对而言|xiāng duì ér yán}，{说|shuō}{比|bǐ}{写|xiě}{容易|róng yì}{一些|yì xiē}。{汉字|Hàn zì}{固然|gù rán}{难|nán}，{但|dàn}{掌握|zhǎng wò}{了|le}{规律|guī lǜ}{以后|yǐ·hòu}，{亦|yì}{不|bú}{算|suàn}{太|tài}{难|nán}。', hu: 'Viszonylag a beszéd könnyebb, mint az írás. Az írásjegyek kétségtelenül nehezek, de ha az ember átlátja a törvényszerűségeiket, már nem is olyan nehezek.' },
      { who: 'Zsófi', zh: '{那|nà}{您|nín}{觉得|jué·de}{学|xué}{好|hǎo}{中文|Zhōng·wén}{最|zuì}{重要|zhòng yào}{的|de}{是|shì}{什么|shén·me}？', hu: 'És mi a legfontosabb ahhoz, hogy valaki jól megtanuljon kínaiul?' },
      { who: 'Anna', zh: '{方法|fāng·fǎ}{很|hěn}{多|duō}，{但|dàn}{归根到底|guī gēn dào dǐ}{是|shì}{兴趣|xìng·qù}。{有|yǒu}{了|le}{兴趣|xìng·qù}，{再|zài}{难|nán}{的|de}{东西|dōng·xi}{也|yě}{能|néng}{坚持|jiān·chí}{下去|xià·qù}。', hu: 'Sok módszer van, de végső soron az érdeklődés a döntő. Ha érdekel, a legnehezebb dolgot is végig tudod csinálni.' },
      { who: 'Li professzor', zh: '{说|shuō}{得|de}{好|hǎo}。{中国|Zhōng·guó}{人|rén}{常|cháng}{说|shuō}“{兴趣|xìng·qù}{是|shì}{最|zuì}{好|hǎo}{的|de}{老师|lǎo·shī}”，{在|zài}{匈牙利|Xiōng·yá·lì}{亦|yì}{是|shì}{如此|rú cǐ}。', hu: 'Jól mondta. A kínaiak gyakran mondják: „az érdeklődés a legjobb tanár" — és Magyarországon is így van.' }
    ],
    notes: [
      'A {教授|jiàoshòu} „professzor" — megszólításként a vezetéknév után áll: {李教授|Lǐ jiàoshòu}.',
      'A {规律|guīlǜ} „törvényszerűség": az írásjegyeknél például a jelentést hordozó és a kiejtésre utaló rész ({形声字|xíngshēngzì}).',
      'A {如此|rúcǐ} „így, ilyen" írott szó: {亦是如此|yì shì rúcǐ} „ugyanígy van".'
    ]
  },
  points: [
    {
      title: '{以|yǐ} … {为例|wéi lì}', sub: '…-t példaként véve, … példáján',
      pattern: '{以|yǐ} + eset + {为|wéi}{例|lì}，+ magyarázat',
      body: 'Az {以|yǐ} … {为例|wéi lì} szó szerint „…-t teszi példává": <b>„…-t példaként véve, … példáján"</b>. Előadásban, cikkben vezet be egy szemléltető esetet. Beszédben a {拿|ná} … {来说|lái shuō} (HSK 4 19. lecke) felel meg neki.',
      examples: [
        { zh: '{以|yǐ}{北京|Běi·jīng}{为|wéi}{例|lì}，{地铁|dì tiě}{线路|xiàn lù}{已经|yǐ·jīng}{超过|chāo guò}{二十|èr shí}{条|tiáo}。', hu: 'Pekinget véve példaként: már több mint húsz metróvonal van.' },
        { zh: '{我|wǒ}{就|jiù}{以|yǐ}{这|zhè}{次|cì}{谈判|tán pàn}{为|wéi}{例|lì}，{说|shuō}{说|shuo}{中|Zhōng}{欧|Ōu}{文化|wén huà}{的|de}{差异|chā yì}。', hu: 'Ennek a tárgyalásnak a példáján hadd mondjam el a kínai és az európai kultúra különbségeit.' }
      ]
    },
    {
      title: '{乃至|nǎizhì}', sub: 'sőt, egészen … is',
      pattern: 'A + {乃至|nǎi zhì} + B (a legtávolabbi pont)',
      body: 'Az {乃至|nǎizhì} egy felsorolást vagy fokozást <b>a legtávolabbi pontig</b> visz ki: „sőt, egészen … is". {对工作乃至生活的影响|duì gōngzuò nǎizhì shēnghuó de yǐngxiǎng} „a munkára, sőt az egész életre gyakorolt hatás". Írottabb, mint a {甚至|shènzhì} (HSK 4 12. lecke), és főleg főnevek, főnévi szerkezetek között áll.',
      examples: [
        { zh: '{这|zhè}{个|ge}{发现|fā xiàn}{对|duì}{中国|Zhōng·guó}{乃至|nǎi zhì}{全|quán}{世界|shì jiè}{都|dōu}{很|hěn}{重要|zhòng yào}。', hu: 'Ez a felfedezés Kínának, sőt az egész világnak fontos.' },
        { zh: '{学|xué}{好|hǎo}{一|yì}{门|mén}{外语|wài yǔ}{需要|xū yào}{几|jǐ}{年|nián}{乃至|nǎi zhì}{十|shí}{几|jǐ}{年|nián}{的|de}{时间|shí·jiān}。', hu: 'Egy idegen nyelv alapos megtanulása évekig, sőt tíz-egynéhány évig is tarthat.' }
      ]
    },
    {
      title: '{亦|yì}', sub: 'is (írott)',
      pattern: 'A，B + {亦|yì} + állítmány',
      body: 'Az {亦|yì} a {也|yě} írott, klasszikus eredetű párja: <b>„is"</b>. Ma főleg állandósult fordulatokban él: {亦是如此|yì shì rúcǐ} „ugyanígy van", {反之亦然|fǎnzhī yì rán} „és fordítva", {亦师亦友|yì shī yì yǒu} „tanár és barát egyben". Beszédben a {也|yě}-t használjuk.',
      examples: [
        { zh: '{他|tā}{是|shì}{我|wǒ}{的|de}{老师|lǎo·shī}，{亦|yì}{是|shì}{我|wǒ}{的|de}{朋友|péng·you}。', hu: 'Ő a tanárom, és egyben a barátom is.' },
        { zh: '{中国|Zhōng·guó}{如此|rú cǐ}，{匈牙利|Xiōng·yá·lì}{亦|yì}{是|shì}{如此|rú cǐ}。', hu: 'Kínában így van, és Magyarországon is így van.' }
      ]
    },
    {
      title: '{相对而言|xiāngduì ér yán}', sub: 'viszonylag, összehasonlítva',
      pattern: '{相对而言|xiāng duì ér yán}，… · A + {相对而言|xiāng duì ér yán} + melléknév',
      body: 'A {相对而言|xiāngduì ér yán} <b>„viszonylag, összehasonlítva"</b>: óvatos, nem abszolút értékítélet — valamihez képest mondjuk. A tagmondat elején vagy az alany után áll. A {就|jiù} … {而言|ér yán} szerkezetet már ismered (HSK 5 12. lecke); itt a {相对|xiāngduì} „viszonylagos" áll a keret helyén.',
      examples: [
        { zh: '{相对而言|xiāng duì ér yán}，{这|zhè}{个|ge}{地区|dì qū}{的|de}{房价|fáng jià}{还|hái}{不|bú}{算|suàn}{太|tài}{高|gāo}。', hu: 'Viszonylag nézve ezen a környéken a lakásárak még nem túl magasak.' },
        { zh: '{和|hé}{汉字|Hàn zì}{相比|xiāng bǐ}，{语法|yǔ fǎ}{相对而言|xiāng duì ér yán}{简单|jiǎn·dān}{一些|yì xiē}。', hu: 'Az írásjegyekhez képest a nyelvtan viszonylag egyszerűbb.' }
      ]
    },
    {
      title: '{归根到底|guī gēn dào dǐ}', sub: 'végső soron, a lényeg az, hogy …',
      pattern: '(érvek)，{归根到底|guī gēn dào dǐ}，+ a legfőbb ok / lényeg',
      body: 'Az {归根到底|guī gēn dào dǐ} szó szerint „visszatérni egészen a gyökérig": <b>„végső soron, a dolog lényege az, hogy …"</b>. Hosszabb érvelés végén a legfontosabb okot vagy lényeget vezeti be. Változata: {归根结底|guī gēn jié dǐ}.',
      examples: [
        { zh: '{归根到底|guī gēn dào dǐ}，{问题|wèn·tí}{出|chū}{在|zài}{沟通|gōu tōng}{上|shang}。', hu: 'Végső soron a kommunikációval volt a gond.' },
        { zh: '{他|tā}{成功|chéng gōng}{的|de}{原因|yuán yīn}{很|hěn}{多|duō}，{但|dàn}{归根到底|guī gēn dào dǐ}{是|shì}{因为|yīn·wèi}{他|tā}{肯|kěn}{吃|chī}{苦|kǔ}。', hu: 'Sikerének sok oka van, de végső soron azért jutott idáig, mert hajlandó volt keményen dolgozni.' }
      ]
    }
  ],
  phrases: [
    { zh: '{我|wǒ}{想|xiǎng}{补充|bǔ chōng}{一|yì}{点|diǎn}。', hu: 'Szeretnék valamit kiegészíteni.' },
    { zh: '{这|zhè}{个|ge}{问题|wèn·tí}{问|wèn}{得|de}{好|hǎo}。', hu: 'Jó kérdés.' },
    { zh: '{谢谢|xiè·xie}{大家|dà·jiā}{的|de}{聆听|líng tīng}。', hu: 'Köszönöm, hogy meghallgattak.' },
    { zh: '{有|yǒu}{问题|wèn·tí}{欢迎|huān·yíng}{提|tí}{出|chū}{来|lai}。', hu: 'Ha van kérdés, szívesen várom.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{乃至|nǎi zhì}', pinyin: 'nǎizhì', hu: 'sőt, egészen … is' },
        { zh: '{亦|yì}', pinyin: 'yì', hu: 'is (írott)' },
        { zh: '{相对而言|xiāng duì ér yán}', pinyin: 'xiāngduì ér yán', hu: 'viszonylag' },
        { zh: '{归根到底|guī gēn dào dǐ}', pinyin: 'guī gēn dào dǐ', hu: 'végső soron' },
        { zh: '{教授|jiào shòu}', pinyin: 'jiàoshòu', hu: 'professzor' },
        { zh: '{规律|guī lǜ}', pinyin: 'guīlǜ', hu: 'törvényszerűség' },
        { zh: '{如此|rú cǐ}', pinyin: 'rúcǐ', hu: 'így, ilyen' },
        { zh: '{差异|chā yì}', pinyin: 'chāyì', hu: 'különbség, eltérés' },
        { zh: '{线路|xiàn lù}', pinyin: 'xiànlù', hu: 'vonal, útvonal' },
        { zh: '{补充|bǔ chōng}', pinyin: 'bǔchōng', hu: 'kiegészít' },
        { zh: '{讲座|jiǎng zuò}', pinyin: 'jiǎngzuò', hu: 'előadás (egyetemi)' },
        { zh: '{桥梁|qiáo liáng}', pinyin: 'qiáoliáng', hu: 'híd (átvitt értelemben is)' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{归根结底|guī gēn jié dǐ}', pinyin: 'guī gēn jié dǐ', hu: 'végső soron' },
        { zh: '{形声字|xíng shēng zì}', pinyin: 'xíngshēngzì', hu: 'jelentés- és hangjelölős írásjegy' },
        { zh: '{聆听|líng tīng}', pinyin: 'língtīng', hu: 'figyelmesen meghallgat' },
        { zh: '{吃苦|chī kǔ}', pinyin: 'chī kǔ', hu: 'nehézséget visel, keményen dolgozik' }
      ] }
  ],
  culture: [
    { title: 'Kínai nyelv Magyarországon', text: 'Magyarországon több egyetemen és középiskolában is tanítanak kínait, és Konfuciusz Intézetek is működnek. A HSK vizsgát Budapesten is le lehet tenni — a legtöbben a HSK 3 és 4 szinten kezdik, a HSK 6 már azt jelenti, hogy kínai nyelvű egyetemi tanulmányokra is alkalmas a vizsgázó.' },
    { title: 'Gyakorlat teszi a mestert', text: 'A kínai tanulási hagyomány a kitartást és az ismétlést hangsúlyozza. Minden diák ismeri a {熟能生巧|shú néng shēng qiǎo} „a gyakorlat teszi a mestert" szólást, és Konfuciusz mondását: {学而时习之|xué ér shí xí zhī} „tanulni, és időről időre ismételni" — erről a HSK 6 későbbi leckéiben még lesz szó.' }
  ],
  reading: {
    title: '{安娜|Ān·nà}{的|de}{讲座|jiǎng zuò}', titleHu: 'Anna előadása',
    text: [
      { zh: '{上|shàng}{周|zhōu}，{安娜|Ān·nà}{应|yìng}{李|Lǐ}{教授|jiào shòu}{的|de}{邀请|yāo qǐng}，{在|zài}{大学|dà xué}{做|zuò}{了|le}{一|yí}{个|ge}{讲座|jiǎng zuò}。', hu: 'Múlt héten Anna Li professzor meghívására előadást tartott az egyetemen.' },
      { zh: '{她|tā}{以|yǐ}{自己|zì jǐ}{在|zài}{中国|Zhōng·guó}{的|de}{经历|jīng lì}{为|wéi}{例|lì}，{说明|shuō míng}{了|le}{语言|yǔ yán}{和|hé}{文化|wén huà}{之间|zhī jiān}{的|de}{关系|guān·xi}。', hu: 'A saját kínai tapasztalatainak példáján mutatta be a nyelv és a kultúra kapcsolatát.' },
      { zh: '{她|tā}{说|shuō}，{学|xué}{一|yì}{门|mén}{语言|yǔ yán}，{不|bù}{仅|jǐn}{要|yào}{学|xué}{词汇|cí huì}{和|hé}{语法|yǔ fǎ}，{亦|yì}{要|yào}{了解|liǎo·jiě}{对方|duì fāng}{的|de}{思维|sī wéi}{方式|fāng shì}。', hu: 'Azt mondta, egy nyelv tanulásakor nemcsak szavakat és nyelvtant kell tanulni, hanem a másik fél gondolkodásmódját is meg kell ismerni.', par: true },
      { zh: '{相对而言|xiāng duì ér yán}，{后者|hòu zhě}{更|gèng}{难|nán}，{需要|xū yào}{几|jǐ}{年|nián}{乃至|nǎi zhì}{十|shí}{几|jǐ}{年|nián}{的|de}{积累|jī lěi}。', hu: 'Viszonylag ez utóbbi a nehezebb: évek, sőt évtizedek tapasztalata kell hozzá.' },
      { zh: '{最后|zuì hòu}{她|tā}{说|shuō}：“{归根到底|guī gēn dào dǐ}，{语言|yǔ yán}{是|shì}{人|rén}{与|yǔ}{人|rén}{之间|zhī jiān}{的|de}{桥梁|qiáo liáng}。”', hu: 'Végül azt mondta: „Végső soron a nyelv híd az emberek között."', par: true }
    ],
    words: [ { zh: '{思维|sī wéi}', hu: 'gondolkodás' } ],
    questions: [
      { q: 'Ki hívta meg Annát az egyetemre?', a: 'Li professzor', wrong: ['Zhou Jie', 'Chen igazgató', 'Péter'], why: '{应李教授的邀请|yìng Lǐ jiàoshòu de yāoqǐng}.' },
      { q: 'Min keresztül mutatta be Anna a témát?', a: 'a saját tapasztalatain', wrong: ['egy kínai filmen', 'egy tankönyvön', 'egy régi versen'], why: '{以自己在中国的经历为例|yǐ zìjǐ zài Zhōngguó de jīnglì wéi lì}.' },
      { q: 'Mit kell megismerni a szavakon és a nyelvtanon túl?', a: 'a másik fél gondolkodását', wrong: ['a másik fél nyelvjárását', 'az ország történelmét', 'a helyi konyhát'], why: '{了解对方的思维方式|liǎojiě duìfāng de sīwéi fāngshì}.' },
      { q: 'Mi a nyelv Anna szerint végső soron?', a: 'híd az emberek között', wrong: ['puszta eszköz', 'egy nehéz tantárgy', 'egy szép hobbi'], why: '{人与人之间的桥梁|rén yǔ rén zhī jiān de qiáoliáng}.' }
    ]
  },
  quiz: [
    { q: '„Pekinget véve példaként…"', a: '{以|yǐ}{北京|Běi·jīng}{为|wéi}{例|lì}', wrong: ['{为|wéi}{北京|Běi·jīng}{以|yǐ}{例|lì}', '{以|yǐ}{例|lì}{为|wéi}{北京|Běi·jīng}', '{北京|Běi·jīng}{以|yǐ}{例|lì}{为|wéi}'], why: '{以|yǐ} + eset + {为例|wéi lì}.', point: 1 },
    { q: 'Melyik az {以|yǐ} … {为例|wéi lì} beszéltebb párja?', a: '{拿|ná} … {来说|lái shuō}', wrong: ['{对|duì} … {来说|lái shuō}', '{从|cóng} … {起|qǐ}', '{为|wèi} … {感到|gǎndào}'], why: 'Mindkettő példát vezet be.', point: 1 },
    { q: '„Kínának, sőt az egész világnak fontos."', a: '{对|duì}{中国|Zhōng·guó}{乃至|nǎi zhì}{全|quán}{世界|shì jiè}{都|dōu}{很|hěn}{重要|zhòng yào}。', wrong: ['{乃至|nǎi zhì}{对|duì}{中国|Zhōng·guó}{全|quán}{世界|shì jiè}{都|dōu}{很|hěn}{重要|zhòng yào}。', '{对|duì}{中国|Zhōng·guó}{全|quán}{世界|shì jiè}{都|dōu}{乃至|nǎi zhì}{很|hěn}{重要|zhòng yào}。', '{对|duì}{乃至|nǎi zhì}{中国|Zhōng·guó}{全|quán}{世界|shì jiè}{很|hěn}{重要|zhòng yào}{都|dōu}。'], why: 'A + {乃至|nǎizhì} + B.', point: 2 },
    { q: 'Melyik szó közeli párja az {乃至|nǎizhì}?', a: '{甚至|shènzhì}', wrong: ['{于是|yúshì}', '{否则|fǒuzé}', '{因此|yīncǐ}'], why: 'Mindkettő fokoz: „sőt".', point: 2 },
    { q: '„Ő a tanárom, és egyben a barátom is."', a: '{他|tā}{是|shì}{我|wǒ}{的|de}{老师|lǎo·shī}，{亦|yì}{是|shì}{我|wǒ}{的|de}{朋友|péng·you}。', wrong: ['{他|tā}{是|shì}{我|wǒ}{的|de}{老师|lǎo·shī}，{是|shì}{我|wǒ}{的|de}{朋友|péng·you}{亦|yì}。', '{亦|yì}{他|tā}{是|shì}{我|wǒ}{的|de}{老师|lǎo·shī}，{是|shì}{我|wǒ}{的|de}{朋友|péng·you}。', '{他|tā}{亦|yì}{我|wǒ}{的|de}{老师|lǎo·shī}，{是|shì}{我|wǒ}{的|de}{朋友|péng·you}。'], why: 'Az {亦|yì} az állítmány előtt áll, mint a {也|yě}.', point: 3 },
    { q: 'Melyik szó beszélt nyelvi párja az {亦|yì}?', a: '{也|yě}', wrong: ['{又|yòu}', '{才|cái}', '{都|dōu}'], why: 'Mindkettő „is".', point: 3 },
    { q: '„Az írásjegyekhez képest a nyelvtan viszonylag egyszerűbb."', a: '{和|hé}{汉字|Hàn zì}{相比|xiāng bǐ}，{语法|yǔ fǎ}{相对而言|xiāng duì ér yán}{简单|jiǎn·dān}{一些|yì xiē}。', wrong: ['{和|hé}{汉字|Hàn zì}{相比|xiāng bǐ}，{语法|yǔ fǎ}{简单|jiǎn·dān}{一些|yì xiē}{相对而言|xiāng duì ér yán}{了|le}。', '{相对而言|xiāng duì ér yán}{和|hé}{汉字|Hàn zì}，{语法|yǔ fǎ}{相比|xiāng bǐ}{简单|jiǎn·dān}{一些|yì xiē}。', '{和|hé}{汉字|Hàn zì}{相对而言|xiāng duì ér yán}{相比|xiāng bǐ}，{语法|yǔ fǎ}{简单|jiǎn·dān}{一些|yì xiē}。'], why: 'Az alany után, a melléknév előtt.', point: 4 },
    { q: 'Milyen ítéletet fejez ki a {相对而言|xiāngduì ér yán}?', a: 'óvatos, viszonylagos', wrong: ['abszolút, végleges', 'tagadó', 'kérdő'], why: '„Valamihez képest".', point: 4 },
    { q: '„Végső soron a kommunikációval volt a gond."', a: '{归根到底|guī gēn dào dǐ}，{问题|wèn·tí}{出|chū}{在|zài}{沟通|gōu tōng}{上|shang}。', wrong: ['{问题|wèn·tí}{出|chū}{在|zài}{沟通|gōu tōng}{上|shang}{归根到底|guī gēn dào dǐ}{了|le}。', '{问题|wèn·tí}{归根到底|guī gēn dào dǐ}{在|zài}{出|chū}{沟通|gōu tōng}{上|shang}。', '{归根到底|guī gēn dào dǐ}{出|chū}{问题|wèn·tí}{沟通|gōu tōng}{在|zài}{上|shang}。'], why: '{归根到底|guī gēn dào dǐ}, + a lényeg.', point: 5 },
    { q: 'Mit vezet be az {归根到底|guī gēn dào dǐ}?', a: 'a legfontosabb okot', wrong: ['egy új témát', 'egy példát', 'egy kérdést'], why: '„Végső soron".', point: 5 },
    { q: 'Mit jelent a {讲座|jiǎngzuò}?', a: 'előadás', wrong: ['vizsga', 'értekezlet', 'kirándulás'], why: '{做讲座|zuò jiǎngzuò} „előadást tart".' },
    { q: 'Mit jelent: {兴趣是最好的老师|xìngqù shì zuì hǎo de lǎoshī}', a: 'Az érdeklődés a legjobb tanár.', wrong: ['A tanár a legérdekesebb.', 'A legjobb tanár szigorú.', 'Tanulni unalmas.'], why: 'Kínai mondás.' },
    { q: 'Mit jelent a {规律|guīlǜ}?', a: 'törvényszerűség', wrong: ['kivétel', 'véletlen', 'szokás'], why: '{掌握了规律|zhǎngwò le guīlǜ}.' },
    { q: 'Mit jelent a {如此|rúcǐ}?', a: 'így, ilyen', wrong: ['ott', 'akkor', 'miért'], why: '{亦是如此|yì shì rúcǐ} „ugyanígy van".' },
    { q: 'Mit mondasz egy előadás végén?', a: '{谢谢大家的聆听|xièxie dàjiā de língtīng}', wrong: ['{一路顺风|yílù shùnfēng}', '{慢走|màn zǒu}', '{请多多指教|qǐng duōduō zhǐjiào}'], why: '„Köszönöm, hogy meghallgattak."' },
    { q: 'Mit jelent a {差异|chāyì}?', a: 'különbség', wrong: ['hasonlóság', 'kapcsolat', 'egyezés'], why: '{文化差异|wénhuà chāyì} „kulturális különbség".' }
  ]
},
/* ════════════════════════════════════════════════════
   HSK 6 · 7. LECKE — 历来, 不惜, 不顾, 一概, 动不动就
   ════════════════════════════════════════════════════ */
{
  id: 'l97', no: 97, badge: '7', kicker: 'HSK 6 · 7. lecke', label: 'HSK 6 · 7. lecke',
  title: 'Hagyomány és modern élet — mindig is így volt?',
  lead: 'Hagyományról és változásról vitatkozol: ami mindig is így volt (历来), amiért nem sajnálsz áldozatot (不惜), amivel nem törődsz (不顾), amit kivétel nélkül elutasítasz (一概), és ami folyton megtörténik (动不动就).',
  cando: [
    'Hosszú hagyományra hivatkozol: 历来….',
    'Elmondod, hogy valaki áldozatot is hoz (不惜), vagy valamit figyelmen kívül hagy (不顾).',
    'Egyöntetű elutasítást fejezel ki: 一概 + (不) + ige; 不能一概而论.',
    'Rosszallóan mondod, hogy valami túl gyakran történik: 动不动就….'
  ],
  intro: [
    'Zhou Jie anyja Sanghajból gyakran telefonál — és mindig ugyanarról: ideje volna megnősülni. Ebédnél Péter és Anna is szóba hozza a témát.',
    'Ebben a leckében a hagyományról, a családi elvárásokról és a változásról szóló vita kifejezéseit tanulod.'
  ],
  dialogue: {
    title: 'Megint telefonált anyám',
    scene: 'Ebédszünet az irodában. Péter, Zhou Jie és Anna.',
    lines: [
      { who: 'Péter', zh: '{周杰|Zhōu Jié}，{你|nǐ}{妈妈|mā·ma}{怎么|zěn·me}{又|yòu}{给|gěi}{你|nǐ}{打|dǎ}{电话|diàn·huà}{了|le}？', hu: 'Zhou Jie, anyukád már megint felhívott?' },
      { who: 'Zhou Jie', zh: '{还|hái}{不|bú}{是|shì}{催|cuī}{我|wǒ}{结婚|jié hūn}！{她|tā}{动不动|dòng bu dòng}{就|jiù}{说|shuō}：“{你|nǐ}{都|dōu}{三十|sān shí}{了|le}，{还|hái}{不|bù}{找|zhǎo}{对象|duì xiàng}？”', hu: 'Hát persze, hogy nősülésre sürget! Minden alkalommal azzal jön: „Már harminc vagy, és még mindig nem keresel párt?"' },
      { who: 'Anna', zh: '{中国|Zhōng·guó}{人|rén}{历来|lì lái}{重视|zhòng shì}{家庭|jiā tíng}，{父母|fù mǔ}{着急|zháo jí}{也|yě}{可以|kě·yǐ}{理解|lǐ jiě}。', hu: 'A kínaiak mindig is nagy becsben tartották a családot, érthető, hogy a szülők türelmetlenek.' },
      { who: 'Zhou Jie', zh: '{理解|lǐ jiě}{是|shì}{理解|lǐ jiě}，{可是|kě·shì}{她|tā}{给|gěi}{我|wǒ}{介绍|jiè·shào}{的|de}{对象|duì xiàng}，{我|wǒ}{一概|yí gài}{拒绝|jù jué}{了|le}。', hu: 'Érteni értem, de akiket bemutatott nekem, azokat kivétel nélkül visszautasítottam.' },
      { who: 'Péter', zh: '{我|wǒ}{有|yǒu}{个|ge}{同学|tóng xué}{不顾|bú gù}{家|jiā}{里|li}{反对|fǎn duì}，{娶|qǔ}{了|le}{一|yí}{个|ge}{中国|Zhōng·guó}{姑娘|gū·niang}，{现在|xiàn·zài}{过|guò}{得|de}{很|hěn}{幸福|xìng fú}。', hu: 'Van egy évfolyamtársam, aki a családja ellenzése ellenére feleségül vett egy kínai lányt, és most nagyon boldog.' },
      { who: 'Zhou Jie', zh: '{我|wǒ}{爸妈|bà mā}{倒|dào}{不|bú}{是|shì}{反对|fǎn duì}{外国|wài guó}{人|rén}。{他们|tā·men}{为了|wèi·le}{让|ràng}{我|wǒ}{早|zǎo}{点儿|diǎnr}{成家|chéng jiā}，{不惜|bù xī}{花|huā}{钱|qián}{请|qǐng}{婚姻|hūn yīn}{介绍所|jiè shào suǒ}{帮忙|bāng máng}。', hu: 'A szüleim nem a külföldiek ellen vannak. Csak hogy minél előbb családot alapítsak, még a pénzt sem sajnálják: házasságközvetítőt fizettek.' },
      { who: 'Anna', zh: '{看来|kàn lái}，{传统|chuán tǒng}{和|hé}{现代|xiàn dài}{之间|zhī jiān}{的|de}{矛盾|máo dùn}，{在|zài}{哪儿|nǎr}{都|dōu}{一样|yí yàng}。', hu: 'Úgy látszik, a hagyomány és a modern élet közti ellentét mindenhol ugyanaz.' }
    ],
    notes: [
      'A {对象|duìxiàng} itt „(lehetséges) pár, partner": {找对象|zhǎo duìxiàng} „párt keres".',
      'A {娶|qǔ} „feleségül vesz" (férfi nőt), párja a {嫁|jià} „férjhez megy" (nő férfihoz).',
      'A {理解是理解|lǐjiě shì lǐjiě}，{可是|kěshì} … szerkezet: „érteni értem, de …" — az ige megismétlésével elismerünk valamit, aztán ellenvetünk.'
    ]
  },
  points: [
    {
      title: '{历来|lìlái}', sub: 'mindig is, régóta',
      pattern: 'A + {历来|lì lái} + állítmány',
      body: 'A {历来|lìlái} írott határozószó: <b>„mindig is, régóta, időtlen idők óta"</b> — a múlttól a jelenig tartó, hagyományos állapotot jelöl. A HSK 5 6. leckéjében tanult {一向|yíxiàng} / {向来|xiànglái}-hoz hasonló, de a {历来|lìlái} inkább hosszú, történelmi időre, közösségekre, intézményekre utal.',
      examples: [
        { zh: '{中国|Zhōng·guó}{人|rén}{历来|lì lái}{重视|zhòng shì}{教育|jiào yù}。', hu: 'A kínaiak mindig is nagy becsben tartották a tanulást.' },
        { zh: '{这|zhè}{家|jiā}{饭馆|fàn guǎn}{的|de}{菜|cài}{历来|lì lái}{以|yǐ}{辣|là}{出名|chū míng}。', hu: 'Ennek az étteremnek az ételei mindig is a csípősségükről voltak híresek.' }
      ]
    },
    {
      title: '{不惜|bùxī}', sub: 'nem sajnálja, akár … árán is',
      pattern: 'A + {不惜|bù xī} + áldozat (ige / főnév)',
      body: 'A {不惜|bùxī} jelentése „nem sajnálja": valaki egy célért <b>áldozatot is hajlandó hozni</b>, akár nagy árat is fizet. Ige vagy főnév követi: {不惜一切代价|bùxī yíqiè dàijià} „bármi áron", {不惜花大钱|bùxī huā dà qián} „nem sajnálja rá a sok pénzt". Lehet dicsérő és bíráló is.',
      examples: [
        { zh: '{为了|wèi·le}{治|zhì}{好|hǎo}{孩子|hái·zi}{的|de}{病|bìng}，{他们|tā·men}{不惜|bù xī}{一切|yí qiè}{代价|dài jià}。', hu: 'Hogy meggyógyítsák a gyereket, minden áldozatra készek voltak.' },
        { zh: '{有些|yǒu xiē}{人|rén}{为了|wèi·le}{买|mǎi}{名牌|míng pái}，{不惜|bù xī}{借|jiè}{钱|qián}。', hu: 'Vannak, akik márkás holmiért még kölcsönt is felvesznek.' }
      ]
    },
    {
      title: '{不顾|búgù}', sub: 'nem törődve …-val, … ellenére',
      pattern: 'A + {不顾|bú gù} + (vélemény, veszély, érdek) + cselekvés',
      body: 'A {不顾|búgù} „nem törődik vele": valaki <b>valamit figyelmen kívül hagyva</b> cselekszik — mások véleményét, a veszélyt vagy a saját érdekét. {不顾父母反对|búgù fùmǔ fǎnduì} „a szülei ellenzése ellenére", {不顾一切|búgù yíqiè} „mindenre fittyet hányva".',
      examples: [
        { zh: '{他|tā}{不顾|bú gù}{医生|yī·shēng}{的|de}{劝告|quàn gào}，{又|yòu}{开始|kāi·shǐ}{抽烟|chōu yān}{了|le}。', hu: 'Az orvos tanácsa ellenére újra rágyújtott.' },
        { zh: '{妈妈|mā·ma}{不顾|bú gù}{自己|zì jǐ}{的|de}{身体|shēn·tǐ}，{每天|měi tiān}{照顾|zhào gù}{生病|shēng bìng}{的|de}{奶奶|nǎi·nai}。', hu: 'Anya a saját egészségével nem törődve minden nap ápolja a beteg nagymamát.' }
      ]
    },
    {
      title: '{一概|yígài}', sub: 'kivétel nélkül, mind',
      pattern: 'A + {一概|yí gài} + ({不|bù}) + ige · {不|bù}{能|néng}{一概|yí gài}{而|ér}{论|lùn}',
      body: 'Az {一概|yígài} „mind, kivétel nélkül": <b>egy egész csoportra</b> vonatkozó, egyöntetű elutasítást vagy elfogadást fejez ki, gyakran tagadással: {一概拒绝|yígài jùjué} „mindet elutasítja", {一概不知|yígài bù zhī} „semmiről sem tud". Állandó fordulat: {不能一概而论|bù néng yígài ér lùn} „nem lehet általánosítani". A {一律|yílǜ} (HSK 5 5. lecke) inkább szabályokra, előírásokra jellemző.',
      examples: [
        { zh: '{过期|guò qī}{的|de}{食品|shí pǐn}，{我们|wǒ·men}{一概|yí gài}{不|bú}{卖|mài}。', hu: 'A lejárt élelmiszert kivétel nélkül nem áruljuk.' },
        { zh: '{每|měi}{个|ge}{人|rén}{情况|qíng·kuàng}{不|bù}{同|tóng}，{不|bù}{能|néng}{一概|yí gài}{而|ér}{论|lùn}。', hu: 'Mindenkinek más a helyzete, nem lehet egy kalap alá venni.' }
      ]
    },
    {
      title: '{动不动就|dòng bu dòng jiù}', sub: 'minden apróságra, folyton',
      pattern: 'A + {动不动|dòng bu dòng} + {就|jiù} + (kellemetlen) cselekvés',
      body: 'A {动不动就|dòng bu dòng jiù} „minden apróságra, folyton": valami <b>túl könnyen, túl gyakran</b> történik — szinte mindig rosszalló hangvételű. Utána többnyire kellemetlen cselekvés áll: {动不动就生气|dòng bu dòng jiù shēngqì} „minden apróságon megsértődik".',
      examples: [
        { zh: '{他|tā}{脾气|pí·qi}{不|bù}{好|hǎo}，{动不动|dòng bu dòng}{就|jiù}{生气|shēng qì}。', hu: 'Rossz természetű: minden apróságon felkapja a vizet.' },
        { zh: '{孩子|hái·zi}{动不动|dòng bu dòng}{就|jiù}{哭|kū}，{父母|fù mǔ}{也|yě}{没|méi}{办法|bàn·fǎ}。', hu: 'A gyerek minden apróságra sírni kezd, a szülők sem tudnak mit tenni.' }
      ]
    }
  ],
  phrases: [
    { zh: '{你|nǐ}{有|yǒu}{对象|duì xiàng}{了|le}{吗|ma}？', hu: 'Van már párod?' },
    { zh: '{缘分|yuán·fèn}{到|dào}{了|le}{自然|zì rán}{就|jiù}{来|lái}{了|le}。', hu: 'Ha eljön az ideje, magától megjön.' },
    { zh: '{各|gè}{有|yǒu}{各|gè}{的|de}{想法|xiǎng fǎ}。', hu: 'Mindenkinek megvan a maga véleménye.' },
    { zh: '{这|zhè}{种|zhǒng}{事|shì}{急|jí}{不|bu}{得|de}。', hu: 'Az ilyesmit nem lehet siettetni.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{历来|lì lái}', pinyin: 'lìlái', hu: 'mindig is, régóta' },
        { zh: '{不惜|bù xī}', pinyin: 'bùxī', hu: 'nem sajnálja (az áldozatot)' },
        { zh: '{不顾|bú gù}', pinyin: 'búgù', hu: 'nem törődve vele' },
        { zh: '{一概|yí gài}', pinyin: 'yígài', hu: 'kivétel nélkül' },
        { zh: '{动不动|dòng bu dòng}', pinyin: 'dòng bu dòng', hu: 'minden apróságra' },
        { zh: '{催|cuī}', pinyin: 'cuī', hu: 'sürget, siettet' },
        { zh: '{对象|duì xiàng}', pinyin: 'duìxiàng', hu: 'pár, partner; célpont' },
        { zh: '{相亲|xiāng qīn}', pinyin: 'xiāngqīn', hu: 'vakrandi, ismerkedés' },
        { zh: '{成家|chéng jiā}', pinyin: 'chéngjiā', hu: 'családot alapít' },
        { zh: '{娶|qǔ}', pinyin: 'qǔ', hu: 'feleségül vesz' },
        { zh: '{矛盾|máo dùn}', pinyin: 'máodùn', hu: 'ellentmondás, ellentét' },
        { zh: '{代价|dài jià}', pinyin: 'dàijià', hu: 'ár, áldozat' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{催婚|cuī hūn}', pinyin: 'cuīhūn', hu: 'házasságra sürget' },
        { zh: '{一概而论|yí gài ér lùn}', pinyin: 'yígài ér lùn', hu: 'általánosít, egy kalap alá vesz' },
        { zh: '{名牌|míng pái}', pinyin: 'míngpái', hu: 'márkás termék, márka' },
        { zh: '{劝告|quàn gào}', pinyin: 'quàngào', hu: 'tanács, intelem' }
      ] }
  ],
  culture: [
    { title: 'Házasságra sürgetés', text: 'Kínában sok harmincas éveiben járó fiatal ismeri a {催婚|cuīhūn} jelenséget: a tavaszi ünnepen a rokonok első kérdése, van-e már párja. Egyes nagyvárosi parkokban „társkereső sarkok" is működnek, ahol a szülők a gyerekük adataival keresnek neki párt.' },
    { title: 'Szülőtisztelet', text: 'A {孝顺|xiàoshùn} „szülőtisztelet, engedelmesség a szülőknek" a konfuciánus hagyomány egyik alapértéke. Ma is sokan érzik kötelességüknek, hogy a szüleik kívánságait figyelembe vegyék — még akkor is, ha a saját életükről mást gondolnak.' }
  ],
  reading: {
    title: '{公园|gōng yuán}{里|li}{的|de}{相亲角|xiāng qīn jiǎo}', titleHu: 'A társkereső sarok a parkban',
    text: [
      { zh: '{在|zài}{上海|Shàng·hǎi}{的|de}{人民|rén mín}{公园|gōng yuán}，{有|yǒu}{一|yí}{个|ge}{有名|yǒu míng}{的|de}“{相亲角|xiāng qīn jiǎo}”。', hu: 'A sanghaji Népparkban van egy híres „társkereső sarok".' },
      { zh: '{每|měi}{个|ge}{周末|zhōu·mò}，{很|hěn}{多|duō}{父母|fù mǔ}{不顾|bú gù}{风|fēng}{吹|chuī}{日|rì}{晒|shài}，{拿|ná}{着|zhe}{孩子|hái·zi}{的|de}{照片|zhào·piàn}{和|hé}{资料|zī liào}{来|lái}{这里|zhè·lǐ}。', hu: 'Minden hétvégén sok szülő széllel-nappal nem törődve jön ide a gyereke fényképével és adataival.' },
      { zh: '{中国|Zhōng·guó}{人|rén}{历来|lì lái}{重视|zhòng shì}{家庭|jiā tíng}，{有些|yǒu xiē}{父母|fù mǔ}{为|wèi}{此|cǐ}{不惜|bù xī}{花|huā}{很|hěn}{多|duō}{时间|shí·jiān}{和|hé}{精力|jīng lì}。', hu: 'A kínaiak mindig is nagy becsben tartották a családot; egyes szülők ezért sok időt és energiát sem sajnálnak.', par: true },
      { zh: '{不过|bú·guò}，{很|hěn}{多|duō}{年轻|nián qīng}{人|rén}{对|duì}{这种|zhè zhǒng}{方式|fāng shì}{一概|yí gài}{不|bù}{接受|jiē shòu}，{觉得|jué·de}{父母|fù mǔ}{动不动|dòng bu dòng}{就|jiù}{安排|ān·pái}{相亲|xiāng qīn}{太|tài}{烦|fán}{了|le}。', hu: 'Sok fiatal azonban egyáltalán nem fogadja el ezt a módszert, és idegesítőnek tartja, hogy a szülők minden adandó alkalommal randevút szerveznek nekik.' },
      { zh: '{看来|kàn lái}，{这个|zhè ge}{问题|wèn·tí}{不|bù}{能|néng}{一概|yí gài}{而|ér}{论|lùn}——{每|měi}{个|ge}{家庭|jiā tíng}{都|dōu}{有|yǒu}{自己|zì jǐ}{的|de}{答案|dá àn}。', hu: 'Úgy tűnik, ezt a kérdést nem lehet egy kalap alá venni — minden családnak megvan a maga válasza.', par: true }
    ],
    words: [ { zh: '{相亲角|xiāng qīn jiǎo}', hu: 'társkereső sarok (a parkban)' } ],
    questions: [
      { q: 'Mi van a sanghaji Népparkban?', a: 'társkereső sarok', wrong: ['virágpiac', 'szabadtéri mozi', 'teaház'], why: '{有一个有名的“相亲角”|yǒu yí ge yǒumíng de „xiāngqīn jiǎo"}.' },
      { q: 'Mit visznek magukkal a szülők?', a: 'a gyerekük fényképét', wrong: ['ételt és italt', 'régi könyveket', 'virágokat'], why: '{拿着孩子的照片和资料|ná zhe háizi de zhàopiàn hé zīliào}.' },
      { q: 'Mit gondol sok fiatal erről a módszerről?', a: 'idegesítőnek tartja', wrong: ['nagyszerűnek tartja', 'túl drágának tartja', 'nagyon kényelmesnek tartja'], why: '{太烦了|tài fán le}.' },
      { q: 'Mi a szöveg végkövetkeztetése?', a: 'nem lehet általánosítani', wrong: ['a szülőknek igazuk van', 'a fiataloknak igazuk van', 'a sarkot be kell zárni'], why: '{不能一概而论|bù néng yígài ér lùn}.' }
    ]
  },
  quiz: [
    { q: '„A kínaiak mindig is nagy becsben tartották a tanulást."', a: '{中国|Zhōng·guó}{人|rén}{历来|lì lái}{重视|zhòng shì}{教育|jiào yù}。', wrong: ['{中国|Zhōng·guó}{人|rén}{重视|zhòng shì}{教育|jiào yù}{历来|lì lái}。', '{历来|lì lái}{重视|zhòng shì}{中国|Zhōng·guó}{人|rén}{教育|jiào yù}。', '{中国|Zhōng·guó}{人|rén}{重视|zhòng shì}{历来|lì lái}{教育|jiào yù}。'], why: 'A + {历来|lìlái} + állítmány.', point: 1 },
    { q: 'Mire utal leginkább a {历来|lìlái}?', a: 'hosszú, történelmi időre', wrong: ['a holnapi napra', 'egyetlen pillanatra', 'egy jövőbeli tervre'], why: '„Mindig is, időtlen idők óta".', point: 1 },
    { q: '„Bármi áron meg akarják csinálni."', a: '{他们|tā·men}{不惜|bù xī}{一切|yí qiè}{代价|dài jià}{要|yào}{做|zuò}{成|chéng}。', wrong: ['{他们|tā·men}{一切|yí qiè}{代价|dài jià}{不惜|bù xī}{要|yào}{做|zuò}{成|chéng}。', '{不惜|bù xī}{他们|tā·men}{要|yào}{一切|yí qiè}{做|zuò}{成|chéng}{代价|dài jià}。', '{他们|tā·men}{要|yào}{做|zuò}{成|chéng}{代价|dài jià}{一切|yí qiè}{不惜|bù xī}。'], why: 'A + {不惜|bùxī} + {一切代价|yíqiè dàijià}.', point: 2 },
    { q: 'Mit jelent a {不惜|bùxī}?', a: 'áldozatot is hoz', wrong: ['nem törődik vele', 'nem érti meg', 'nem tudja'], why: '{惜|xī} „sajnál, kímél".', point: 2 },
    { q: '„Az orvos tanácsa ellenére újra rágyújtott."', a: '{他|tā}{不顾|bú gù}{医生|yī·shēng}{的|de}{劝告|quàn gào}，{又|yòu}{抽烟|chōu yān}{了|le}。', wrong: ['{他|tā}{医生|yī·shēng}{的|de}{劝告|quàn gào}{不顾|bú gù}，{又|yòu}{抽烟|chōu yān}{了|le}。', '{不顾|bú gù}{他|tā}{又|yòu}{医生|yī·shēng}{的|de}{劝告|quàn gào}{抽烟|chōu yān}{了|le}。', '{他|tā}{又|yòu}{抽烟|chōu yān}{了|le}{医生|yī·shēng}{不顾|bú gù}{的|de}{劝告|quàn gào}。'], why: 'A + {不顾|búgù} + amit figyelmen kívül hagy + cselekvés.', point: 3 },
    { q: 'Mit jelent: {不顾一切|búgù yíqiè}', a: 'mindenre fittyet hányva', wrong: ['mindent megfontolva', 'mindenkitől kérdezve', 'semmit sem csinálva'], why: '{顾|gù} „figyel rá, törődik vele".', point: 3 },
    { q: '„A lejárt élelmiszert kivétel nélkül nem áruljuk."', a: '{过期|guò qī}{的|de}{食品|shí pǐn}{我们|wǒ·men}{一概|yí gài}{不|bú}{卖|mài}。', wrong: ['{过期|guò qī}{的|de}{食品|shí pǐn}{我们|wǒ·men}{不|bú}{卖|mài}{一概|yí gài}。', '{一概|yí gài}{过期|guò qī}{我们|wǒ·men}{的|de}{食品|shí pǐn}{不|bú}{卖|mài}。', '{过期|guò qī}{的|de}{一概|yí gài}{食品|shí pǐn}{我们|wǒ·men}{卖|mài}{不|bù}。'], why: 'A + {一概|yígài} + {不|bù} + ige.', point: 4 },
    { q: 'Mit jelent: {不能一概而论|bù néng yígài ér lùn}', a: 'nem lehet általánosítani', wrong: ['nem lehet beszélni róla', 'nem szabad vitatkozni', 'nem lehet megérteni'], why: '„Nem lehet mindent egyformán megítélni".', point: 4 },
    { q: '„Minden apróságon megsértődik."', a: '{他|tā}{动不动|dòng bu dòng}{就|jiù}{生气|shēng qì}。', wrong: ['{他|tā}{动不动|dòng bu dòng}{生气|shēng qì}{就|jiù}。', '{动不动|dòng bu dòng}{他|tā}{生气|shēng qì}{就|jiù}{了|le}。', '{他|tā}{生气|shēng qì}{动不动|dòng bu dòng}{就|jiù}。'], why: 'A + {动不动|dòng bu dòng} + {就|jiù} + ige.', point: 5 },
    { q: 'Milyen hangvételű a {动不动就|dòng bu dòng jiù}?', a: 'rosszalló', wrong: ['dicsérő', 'semleges', 'tréfás'], why: '„Túl könnyen, túl gyakran".', point: 5 },
    { q: 'Mit jelent a {催|cuī}?', a: 'sürget', wrong: ['segít', 'dicsér', 'megtilt'], why: '{催我结婚|cuī wǒ jiéhūn}.' },
    { q: 'Mit jelent a {找对象|zhǎo duìxiàng}?', a: 'párt keres', wrong: ['munkát keres', 'lakást keres', 'tárgyat keres'], why: '{对象|duìxiàng} itt „lehetséges pár".' },
    { q: 'Mit jelent a {相亲|xiāngqīn}?', a: 'vakrandi', wrong: ['esküvő', 'válás', 'eljegyzés'], why: 'Családtagok, ismerősök által szervezett ismerkedés.' },
    { q: 'Mit jelent a {成家|chéngjiā}?', a: 'családot alapít', wrong: ['házat épít', 'hazamegy', 'elköltözik'], why: '{早点儿成家|zǎo diǎnr chéngjiā}.' },
    { q: 'Mit jelent: {各有各的想法|gè yǒu gè de xiǎngfǎ}', a: 'Mindenkinek más a véleménye.', wrong: ['Mindenki egyetért.', 'Senkinek sincs ötlete.', 'Mindenki hazament.'], why: '{各|gè} „mindegyik, külön-külön".' },
    { q: 'Mit jelent a {代价|dàijià}?', a: 'ár, áldozat', wrong: ['ajándék', 'jutalom', 'kedvezmény'], why: '{不惜一切代价|bùxī yíqiè dàijià}.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 8. LECKE — 不堪, 迫不得已, 何苦, 免不了, 时不时
   ════════════════════════════════════════════════════ */
{
  id: 'l98', no: 98, badge: '8', kicker: 'HSK 6 · 8. lecke', label: 'HSK 6 · 8. lecke',
  title: 'Túl sok munka — minek gyötröd magad?',
  lead: 'A túlhajszoltságról beszélsz: amit már nem bírsz (不堪), amit kényszerből teszel (迫不得已), amivel fölöslegesen gyötröd magad (何苦), ami elkerülhetetlen (免不了), és ami időnként előfordul (时不时).',
  cando: [
    'Elmondod, hogy valamit nem bírsz, vagy valami elviselhetetlen: 不堪重负, 疲惫不堪.',
    'Kényszerű döntést írsz le: 迫不得已….',
    'Szónoki kérdéssel lebeszélsz valakit a kínlódásról: 何苦…呢？',
    'Elkerülhetetlen (免不了) és időnként előforduló (时不时) dolgokról beszélsz.'
  ],
  intro: [
    'Anna hetek óta késő estig dolgozik: új részleg, pekingi értekezletre készülő anyagok. Egy este Zhou Jie még az irodában találja.',
    'Ebben a leckében a fáradtság, a kényszer és az elkerülhetetlenség kifejezéseit tanulod — és azt, hogyan beszéljünk le valakit a túlhajszoltságról.'
  ],
  dialogue: {
    title: 'Este tízkor az irodában',
    scene: 'Csütörtök este, az üres irodában. Zhou Jie és Anna.',
    lines: [
      { who: 'Zhou Jie', zh: '{安娜|Ān·nà}，{都|dōu}{晚上|wǎn·shang}{十|shí}{点|diǎn}{了|le}，{你|nǐ}{怎么|zěn·me}{还|hái}{在|zài}{加班|jiā bān}？', hu: 'Anna, már este tíz óra van, miért dolgozol még mindig?' },
      { who: 'Anna', zh: '{下|xià}{周|zhōu}{要|yào}{去|qù}{北京|Běi·jīng}{开|kāi}{会|huì}，{材料|cái·liào}{还|hái}{没|méi}{准备|zhǔn·bèi}{好|hǎo}，{迫不得已|pò bù dé yǐ}{只|zhǐ}{能|néng}{加班|jiā bān}。', hu: 'Jövő héten Pekingbe megyek értekezletre, és még nincsenek kész az anyagok — kénytelen vagyok túlórázni.' },
      { who: 'Zhou Jie', zh: '{你|nǐ}{最近|zuì jìn}{脸色|liǎn sè}{很|hěn}{差|chà}，{还|hái}{时不时|shí bù shí}{咳嗽|ké·sou}，{何苦|hé kǔ}{把|bǎ}{自己|zì jǐ}{累|lèi}{成|chéng}{这样|zhè yàng}？', hu: 'Mostanában rosszul nézel ki, és időnként köhögsz is — minek hajszolod így magad?' },
      { who: 'Anna', zh: '{刚|gāng}{开始|kāi·shǐ}{管|guǎn}{一|yí}{个|ge}{新|xīn}{部门|bù mén}，{免不了|miǎn bu liǎo}{要|yào}{忙|máng}{一阵子|yí zhèn·zi}。', hu: 'Most kezdtem vezetni egy új részleget, elkerülhetetlen, hogy egy ideig sok legyen a munka.' },
      { who: 'Zhou Jie', zh: '{可是|kě·shì}{你|nǐ}{这样|zhè yàng}{下去|xià·qù}，{身体|shēn·tǐ}{早晚|zǎo wǎn}{会|huì}{不堪|bù kān}{重负|zhòng fù}{的|de}。', hu: 'De ha így folytatod, a tested előbb-utóbb nem fogja bírni a terhet.' },
      { who: 'Anna', zh: '{你|nǐ}{说|shuō}{得|de}{对|duì}。{明天|míng·tiān}{我|wǒ}{把|bǎ}{一|yí}{部分|bù·fen}{工作|gōng·zuò}{交|jiāo}{给|gěi}{彼得|Bǐ·dé}，{周末|zhōu·mò}{好好儿|hǎo hāor}{休息|xiū·xi}。', hu: 'Igazad van. Holnap átadok egy részt a munkából Péternek, és hétvégén rendesen kipihenem magam.' },
      { who: 'Zhou Jie', zh: '{这|zhè}{才|cái}{对|duì}{嘛|ma}！{走|zǒu}，{我|wǒ}{送|sòng}{你|nǐ}{回|huí}{家|jiā}。', hu: 'Így már jó! Gyere, hazakísérlek.' }
    ],
    notes: [
      'Az {累成这样|lèi chéng zhèyàng} „ennyire kifárasztja magát": ige + {成|chéng} + eredmény, mint a {把|bǎ}-szerkezetben (HSK 3 9. lecke).',
      'A {一阵子|yízhènzi} „egy ideig" beszélt nyelvi időtartam — a HSK 5-ös {阵|zhèn} mérőszóból.',
      'A {这才对嘛|zhè cái duì ma} „na, így már jó!" — helyeslés, amikor a másik végre megfogadja a tanácsot.'
    ]
  },
  points: [
    {
      title: '{不堪|bùkān}', sub: 'nem bírja; elviselhetetlenül',
      pattern: '{不堪|bù kān} + ige / főnév · melléknév + {不堪|bù kān}',
      body: 'A {不堪|bùkān} „nem bír el" kétféleképpen áll: <b>ige vagy főnév előtt</b> = „nem bírja": {不堪重负|bùkān zhòngfù} „roskadozik a teher alatt"; <b>melléknév után</b> = „elviselhetetlenül, borzasztóan": {疲惫不堪|píbèi bùkān} „holtfáradt", {混乱不堪|hùnluàn bùkān} „teljes a káosz". Mindig kellemetlen dologra mondjuk.',
      examples: [
        { zh: '{连续|lián xù}{加班|jiā bān}{一|yí}{个|ge}{月|yuè}，{大家|dà·jiā}{都|dōu}{疲惫|pí bèi}{不堪|bù kān}。', hu: 'Egy hónapnyi folyamatos túlóra után mindenki holtfáradt.' },
        { zh: '{下|xià}{了|le}{一|yí}{夜|yè}{的|de}{雨|yǔ}，{路|lù}{上|shang}{泥泞|ní nìng}{不堪|bù kān}。', hu: 'Egész éjjel esett, az út borzasztóan sáros.' }
      ]
    },
    {
      title: '{迫不得已|pò bù dé yǐ}', sub: 'kényszerűségből, nem tehet mást',
      pattern: '{迫不得已|pò bù dé yǐ} + cselekvés · {迫不得已|pò bù dé yǐ}{的|de} + főnév',
      body: 'A {迫不得已|pò bù dé yǐ} négy írásjegyes kifejezés: <b>„kényszerűségből, nem tehet mást"</b> — a körülmények kényszerítenek valamire, amit magunktól nem tennénk. Határozóként ({迫不得已只能加班|pò bù dé yǐ zhǐ néng jiābān}) vagy jelzőként ({迫不得已的选择|pò bù dé yǐ de xuǎnzé} „kényszerű döntés") áll. Rokona a HSK 4-ben tanult {不得不|bù dé bù}.',
      examples: [
        { zh: '{航班|háng bān}{取消|qǔ xiāo}{了|le}，{我们|wǒ·men}{迫不得已|pò bù dé yǐ}{在|zài}{机场|jī chǎng}{住|zhù}{了|le}{一|yí}{夜|yè}。', hu: 'A járatot törölték, kénytelenek voltunk a reptéren éjszakázni.' },
        { zh: '{不|bú}{到|dào}{迫不得已|pò bù dé yǐ}，{他|tā}{是|shì}{不|bú}{会|huì}{向|xiàng}{别人|bié·rén}{借|jiè}{钱|qián}{的|de}。', hu: 'Hacsak nem muszáj, nem kér kölcsön senkitől.' }
      ]
    },
    {
      title: '{何苦|hékǔ}', sub: 'minek gyötröd magad? — szónoki kérdés',
      pattern: 'A + {何苦|hé kǔ} + cselekvés + ({呢|ne})？',
      body: 'A {何苦|hékǔ} szó szerint „minek a szenvedés": szónoki kérdés, amellyel azt mondjuk, hogy valaki <b>fölöslegesen gyötri magát</b>. Közel áll a {何必|hébì}-hez (HSK 5 9. lecke), de a {何苦|hékǔ} jobban hangsúlyozza a kínlódást. A végén gyakran {呢|ne} áll; önállóan is mondható: {何苦呢|hékǔ ne}？',
      examples: [
        { zh: '{你|nǐ}{何苦|hé kǔ}{为|wèi}{这|zhè}{点儿|diǎnr}{钱|qián}{跟|gēn}{他|tā}{吵架|chǎo jià}{呢|ne}？', hu: 'Minek veszekszel vele ennyi pénzért?' },
        { zh: '{他|tā}{又|yòu}{不|bù}{领|lǐng}{情|qíng}，{你|nǐ}{这|zhè}{又|yòu}{是|shì}{何苦|hé kǔ}{呢|ne}？', hu: 'Ő úgysem értékeli — minek gyötröd magad?' }
      ]
    },
    {
      title: '{免不了|miǎnbuliǎo}', sub: 'elkerülhetetlen, óhatatlanul',
      pattern: 'A + {免不了|miǎn bu liǎo} + (ige / kifejezés)',
      body: 'A {免不了|miǎnbuliǎo} „nem kerülhető el": egy helyzetben <b>természetes, elkerülhetetlen</b>, hogy valami (többnyire kellemetlen) megtörténjen. Jelentése közel áll a HSK 5-ben tanult {难免|nánmiǎn}-hez, de beszéltebb. Ige vagy egész kifejezés követi.',
      examples: [
        { zh: '{第一|dì yī}{次|cì}{上|shàng}{台|tái}{演讲|yǎn jiǎng}，{免不了|miǎn bu liǎo}{有|yǒu}{点儿|diǎnr}{紧张|jǐn zhāng}。', hu: 'Az első szónoklatkor az ember óhatatlanul izgul egy kicsit.' },
        { zh: '{刚|gāng}{搬|bān}{到|dào}{国外|guó wài}，{免不了|miǎn bu liǎo}{会|huì}{遇到|yù dào}{一些|yì xiē}{困难|kùn·nan}。', hu: 'Ha az ember épp külföldre költözött, elkerülhetetlenül adódnak nehézségek.' }
      ]
    },
    {
      title: '{时不时|shíbùshí}', sub: 'időnként, hébe-hóba',
      pattern: 'A + {时不时|shí bù shí} + ige',
      body: 'A {时不时|shíbùshí} beszélt nyelvi: <b>„időnként, hébe-hóba, újra meg újra"</b> — rendszertelenül, de ismétlődően. Az ige elé kerül. Gyakoribb, mint az {偶尔|ǒu·ěr} (HSK 4 7. lecke), de ritkább, mint a {常常|chángcháng}.',
      examples: [
        { zh: '{他|tā}{时不时|shí bù shí}{给|gěi}{我|wǒ}{发|fā}{几|jǐ}{张|zhāng}{照片|zhào·piàn}。', hu: 'Időnként küld nekem néhány fényképet.' },
        { zh: '{窗|chuāng}{外|wài}{时不时|shí bù shí}{传|chuán}{来|lái}{几|jǐ}{声|shēng}{鸟|niǎo}{叫|jiào}。', hu: 'Az ablakon túlról időnként madárcsicsergés hallatszik.' }
      ]
    }
  ],
  phrases: [
    { zh: '{别|bié}{太|tài}{拼|pīn}{了|le}！', hu: 'Ne hajtsd túl magad!' },
    { zh: '{身体|shēn·tǐ}{是|shì}{革命|gé mìng}{的|de}{本钱|běn·qián}。', hu: 'Az egészség a legfőbb tőke. (szólás)' },
    { zh: '{该|gāi}{休息|xiū·xi}{就|jiù}{休息|xiū·xi}。', hu: 'Ha pihenni kell, pihenj.' },
    { zh: '{我|wǒ}{送|sòng}{你|nǐ}{回|huí}{家|jiā}。', hu: 'Hazakísérlek.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{不堪|bù kān}', pinyin: 'bùkān', hu: 'nem bírja; elviselhetetlenül' },
        { zh: '{迫不得已|pò bù dé yǐ}', pinyin: 'pò bù dé yǐ', hu: 'kényszerűségből' },
        { zh: '{何苦|hé kǔ}', pinyin: 'hékǔ', hu: 'minek (gyötrődni)?' },
        { zh: '{免不了|miǎn bu liǎo}', pinyin: 'miǎnbuliǎo', hu: 'elkerülhetetlen' },
        { zh: '{时不时|shí bù shí}', pinyin: 'shíbùshí', hu: 'időnként' },
        { zh: '{脸色|liǎn sè}', pinyin: 'liǎnsè', hu: 'arcszín' },
        { zh: '{疲惫|pí bèi}', pinyin: 'píbèi', hu: 'kimerült, fáradt' },
        { zh: '{重负|zhòng fù}', pinyin: 'zhòngfù', hu: 'nagy teher' },
        { zh: '{拼|pīn}', pinyin: 'pīn', hu: 'hajt, mindent belead' },
        { zh: '{演讲|yǎn jiǎng}', pinyin: 'yǎnjiǎng', hu: 'beszéd, szónoklat' },
        { zh: '{失眠|shī mián}', pinyin: 'shīmián', hu: 'álmatlanság' },
        { zh: '{本钱|běn·qián}', pinyin: 'běnqián', hu: 'tőke, alap' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{吵架|chǎo jià}', pinyin: 'chǎojià', hu: 'veszekszik' },
        { zh: '{精力|jīng lì}', pinyin: 'jīnglì', hu: 'energia, erő' },
        { zh: '{熬夜|áo yè}', pinyin: 'áoyè', hu: 'éjszakázik, virraszt' },
        { zh: '{休假|xiū jià}', pinyin: 'xiūjià', hu: 'szabadságra megy' }
      ] }
  ],
  culture: [
    { title: 'A „996"', text: 'Kínában a „996" kifejezés olyan munkarendet jelent, amelyben reggel 9-től este 9-ig, heti hat napot dolgoznak. Főleg technológiai cégeknél terjedt el, és sok vitát váltott ki: egyesek a siker árának tartják, mások a {过劳|guòláo} „túlhajszoltság" okának.' },
    { title: 'Egészségmegőrzés', text: 'A {养生|yǎngshēng} „életmegőrzés, egészségápolás" régi kínai hagyomány: meleg víz ivása, korai lefekvés, tajcsi, évszakhoz illő étkezés. Az idősebbek gyakran figyelmeztetik a fiatalokat: {身体是革命的本钱|shēntǐ shì gémìng de běnqián} — „az egészség a legfőbb tőke".' }
  ],
  reading: {
    title: '{过劳|guò láo}{的|de}{年轻|nián qīng}{人|rén}', titleHu: 'A túlhajszolt fiatalok',
    text: [
      { zh: '{在|zài}{大|dà}{城市|chéng shì}，{很|hěn}{多|duō}{年轻|nián qīng}{人|rén}{每天|měi tiān}{工作|gōng·zuò}{十|shí}{几|jǐ}{个|ge}{小时|xiǎo·shí}，{疲惫|pí bèi}{不堪|bù kān}。', hu: 'A nagyvárosokban sok fiatal napi tíz-egynéhány órát dolgozik, és teljesen kimerült.' },
      { zh: '{有|yǒu}{人|rén}{说|shuō}，{这|zhè}{是|shì}{迫不得已|pò bù dé yǐ}：{房价|fáng jià}{那么|nà·me}{高|gāo}，{不|bù}{努力|nǔ lì}{就|jiù}{买|mǎi}{不|bu}{起|qǐ}{房|fáng}。', hu: 'Vannak, akik szerint ez kényszerűség: olyan magasak a lakásárak, hogy aki nem hajt, nem tud lakást venni.' },
      { zh: '{但|dàn}{医生|yī·shēng}{提醒|tí xǐng}，{长期|cháng qī}{过劳|guò láo}{免不了|miǎn bu liǎo}{会|huì}{带来|dài lái}{各种|gè zhǒng}{健康|jiàn kāng}{问题|wèn·tí}。', hu: 'Az orvosok azonban figyelmeztetnek: a tartós túlhajszoltság elkerülhetetlenül mindenféle egészségügyi gondot okoz.', par: true },
      { zh: '{很|hěn}{多|duō}{人|rén}{时不时|shí bù shí}{头疼|tóu téng}、{失眠|shī mián}，{却|què}{不|bú}{愿意|yuàn·yì}{去|qù}{看|kàn}{病|bìng}。', hu: 'Sokan időnként fejfájással, álmatlansággal küzdenek, mégsem akarnak orvoshoz menni.' },
      { zh: '{一|yí}{位|wèi}{医生|yī·shēng}{说|shuō}：“{为了|wèi·le}{工作|gōng·zuò}{把|bǎ}{身体|shēn·tǐ}{累|lèi}{坏|huài}，{又|yòu}{是|shì}{何苦|hé kǔ}{呢|ne}？”', hu: 'Egy orvos így fogalmazott: „Minek tönkretenni az egészségünket a munka miatt?"', par: true }
    ],
    words: [ { zh: '{过劳|guò láo}', hu: 'túlhajszoltság, túlmunka' } ],
    questions: [
      { q: 'Hány órát dolgozik sok fiatal a nagyvárosokban?', a: 'tíz-egynéhány órát', wrong: ['hat órát', 'négy órát', 'nyolc órát'], why: '{每天工作十几个小时|měi tiān gōngzuò shí jǐ ge xiǎoshí}.' },
      { q: 'Miért mondják egyesek, hogy ez kényszerűség?', a: 'a magas lakásárak miatt', wrong: ['a kevés munka miatt', 'a szüleik miatt', 'a hideg idő miatt'], why: '{房价那么高|fángjià nàme gāo}.' },
      { q: 'Mire figyelmeztetnek az orvosok?', a: 'egészségügyi gondokra', wrong: ['közlekedési balesetekre', 'pénzügyi válságra', 'a rossz időjárásra'], why: '{免不了会带来各种健康问题|miǎnbuliǎo huì dàilái gè zhǒng jiànkāng wèntí}.' },
      { q: 'Mit nem akar sok fiatal, akinek fáj a feje?', a: 'orvoshoz menni', wrong: ['pihenni', 'teát inni', 'sportolni'], why: '{却不愿意去看病|què bú yuànyì qù kàn bìng}.' }
    ]
  },
  quiz: [
    { q: '„Mindenki holtfáradt."', a: '{大家|dà·jiā}{都|dōu}{疲惫|pí bèi}{不堪|bù kān}。', wrong: ['{大家|dà·jiā}{都|dōu}{不堪|bù kān}{疲惫|pí bèi}{吗|ma}。', '{不堪|bù kān}{大家|dà·jiā}{都|dōu}{疲惫|pí bèi}。', '{大家|dà·jiā}{疲惫|pí bèi}{都|dōu}{不堪|bù kān}{了|le}。'], why: 'Melléknév + {不堪|bùkān} „elviselhetetlenül".', point: 1 },
    { q: 'Mit jelent: {不堪重负|bùkān zhòngfù}', a: 'nem bírja a terhet', wrong: ['könnyen viseli', 'segítséget kér', 'terhet vállal'], why: '{不堪|bùkān} + főnév: „nem bírja".', point: 1 },
    { q: '„Kénytelenek voltunk a reptéren éjszakázni."', a: '{我们|wǒ·men}{迫不得已|pò bù dé yǐ}{在|zài}{机场|jī chǎng}{住|zhù}{了|le}{一|yí}{夜|yè}。', wrong: ['{我们|wǒ·men}{在|zài}{机场|jī chǎng}{住|zhù}{了|le}{一|yí}{夜|yè}{迫不得已|pò bù dé yǐ}{的|de}。', '{我们|wǒ·men}{住|zhù}{在|zài}{了|le}{迫不得已|pò bù dé yǐ}{机场|jī chǎng}{一|yí}{夜|yè}。', '{我们|wǒ·men}{住|zhù}{迫不得已|pò bù dé yǐ}{了|le}{在|zài}{机场|jī chǎng}{一|yí}{夜|yè}。'], why: 'A + {迫不得已|pò bù dé yǐ} + cselekvés.', point: 2 },
    { q: 'Melyik szerkezet rokona a {迫不得已|pò bù dé yǐ}?', a: '{不得不|bù dé bù}', wrong: ['{不至于|bú zhìyú}', '{不一定|bù yídìng}', '{不见得|bú jiànde}'], why: 'Mindkettő kényszert fejez ki.', point: 2 },
    { q: '„Minek veszekszel vele ennyi pénzért?"', a: '{你|nǐ}{何苦|hé kǔ}{为|wèi}{这|zhè}{点儿|diǎnr}{钱|qián}{跟|gēn}{他|tā}{吵架|chǎo jià}{呢|ne}？', wrong: ['{你|nǐ}{为|wèi}{这|zhè}{点儿|diǎnr}{钱|qián}{何苦|hé kǔ}{呢|ne}{跟|gēn}{他|tā}{吵架|chǎo jià}？', '{何苦|hé kǔ}{你|nǐ}{为|wèi}{跟|gēn}{他|tā}{这|zhè}{点儿|diǎnr}{钱|qián}{吵架|chǎo jià}{吗|ma}？', '{你|nǐ}{跟|gēn}{他|tā}{吵架|chǎo jià}{何苦|hé kǔ}{为|wèi}{钱|qián}{这|zhè}{点儿|diǎnr}{呢|ne}？'], why: 'A + {何苦|hékǔ} + cselekvés + {呢|ne}?', point: 3 },
    { q: 'Melyik HSK 5-ös szó közeli párja a {何苦|hékǔ}?', a: '{何必|hébì}', wrong: ['{何况|hékuàng}', '{何时|héshí}', '{如何|rúhé}'], why: 'Mindkettő: „minek?"', point: 3 },
    { q: '„Az első szónoklatnál óhatatlanul izgul az ember."', a: '{第一|dì yī}{次|cì}{演讲|yǎn jiǎng}{免不了|miǎn bu liǎo}{紧张|jǐn zhāng}。', wrong: ['{第一|dì yī}{次|cì}{演讲|yǎn jiǎng}{紧张|jǐn zhāng}{免不了|miǎn bu liǎo}{吗|ma}。', '{免不了|miǎn bu liǎo}{第一|dì yī}{次|cì}{紧张|jǐn zhāng}{演讲|yǎn jiǎng}。', '{第一|dì yī}{次|cì}{免不了|miǎn bu liǎo}{紧张|jǐn zhāng}{演讲|yǎn jiǎng}{的|de}。'], why: 'Helyzet + {免不了|miǎnbuliǎo} + következmény.', point: 4 },
    { q: 'Melyik szóhoz áll közel a {免不了|miǎnbuliǎo}?', a: '{难免|nánmiǎn}', wrong: ['{难得|nándé}', '{难道|nándào}', '{难怪|nánguài}'], why: 'Mindkettő: „elkerülhetetlen".', point: 4 },
    { q: '„Időnként küld nekem fényképeket."', a: '{他|tā}{时不时|shí bù shí}{给|gěi}{我|wǒ}{发|fā}{照片|zhào·piàn}。', wrong: ['{他|tā}{给|gěi}{我|wǒ}{发|fā}{照片|zhào·piàn}{时不时|shí bù shí}。', '{时不时|shí bù shí}{给|gěi}{他|tā}{我|wǒ}{发|fā}{照片|zhào·piàn}。', '{他|tā}{给|gěi}{时不时|shí bù shí}{我|wǒ}{照片|zhào·piàn}{发|fā}。'], why: 'A + {时不时|shíbùshí} + ige.', point: 5 },
    { q: 'Mit jelent a {时不时|shíbùshí}?', a: 'időnként', wrong: ['soha', 'mindig', 'azonnal'], why: '„Hébe-hóba, újra meg újra".', point: 5 },
    { q: 'Mit jelent: {别太拼了|bié tài pīn le}！', a: 'Ne hajtsd túl magad!', wrong: ['Ne késs el!', 'Ne ess el!', 'Ne félj!'], why: '{拼|pīn} „mindent belead".' },
    { q: 'Mit jelent a {脸色|liǎnsè}?', a: 'arcszín', wrong: ['hajszín', 'hangulat', 'ruhaszín'], why: '{脸色很差|liǎnsè hěn chà} „rosszul néz ki".' },
    { q: 'Mit jelent a {疲惫|píbèi}?', a: 'kimerült', wrong: ['vidám', 'éhes', 'kíváncsi'], why: '{疲惫不堪|píbèi bùkān} „holtfáradt".' },
    { q: 'Mit jelent: {身体是革命的本钱|shēntǐ shì gémìng de běnqián}', a: 'Az egészség a legfőbb tőke.', wrong: ['A forradalom drága.', 'Sportolni unalmas.', 'A pénz mindennél fontosabb.'], why: 'Régi szólás, ma tréfásan is mondják.' },
    { q: 'Mi a „996" munkarend?', a: '9-től 9-ig, heti hat nap', wrong: ['heti négy nap, napi 8 óra', 'csak éjszakai műszak', 'részmunkaidő otthonról'], why: 'Reggel 9-től este 9-ig, heti hat napon át.' },
    { q: 'Mit jelent a {失眠|shīmián}?', a: 'álmatlanság', wrong: ['fejfájás', 'láz', 'hányinger'], why: '{失|shī} „elveszít", {眠|mián} „alvás".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 9. LECKE — 旨在, 致力于, 迄今为止, 日益, 有待
   ════════════════════════════════════════════════════ */
{
  id: 'l99', no: 99, badge: '9', kicker: 'HSK 6 · 9. lecke', label: 'HSK 6 · 9. lecke',
  title: 'Értekezlet Pekingben — van még mit javítani',
  lead: 'Beszámolót tartasz: megmondod, mi egy rendezvény célja (旨在), min dolgoztok kitartóan (致力于), meddig jutottatok eddig (迄今为止), mi erősödik napról napra (日益), és mi az, amin még javítani kell (有待).',
  cando: [
    'Hivatalosan megfogalmazod egy értekezlet vagy terv célját: 旨在….',
    'Elmondod, minek szenteli magát egy cég vagy egy ember: 致力于….',
    'Összegzed az eddigi eredményeket: 迄今为止….',
    'Leírod egy folyamat erősödését (日益), és tapintatosan megnevezed a hiányosságot (有待提高).'
  ],
  intro: [
    'Eljött a pekingi értekezlet napja, amelyre Anna olyan sokat készült. Chen igazgató vezeti az ülést, és ott van Ma igazgatónő is a központból, aki híres a kényes kérdéseiről.',
    'Ebben a leckében a beszámolók és a sajtóközlemények nyelvét tanulod: célt, eredményt, folyamatot és hiányosságot megnevezni — pontosan és udvariasan.'
  ],
  dialogue: {
    title: 'Az európai iroda beszámolója',
    scene: 'Péntek délelőtt, egy pekingi konferenciateremben. Chen igazgató, Anna és Ma igazgatónő.',
    lines: [
      { who: 'Chen', zh: '{各位|gè wèi}，{今天|jīn·tiān}{的|de}{会议|huì yì}{旨在|zhǐ zài}{总结|zǒng jié}{第一|dì yī}{季度|jì dù}{的|de}{工作|gōng·zuò}，{讨论|tǎo lùn}{下|xià}{一|yí}{步|bù}{的|de}{计划|jì huà}。{先|xiān}{请|qǐng}{安娜|Ān·nà}{发言|fā yán}。', hu: 'Hölgyeim és uraim, a mai értekezlet célja, hogy összegezzük az első negyedév munkáját, és megvitassuk a következő lépések tervét. Elsőként Annát kérem, hogy szóljon.' },
      { who: 'Anna', zh: '{谢谢|xiè·xie}{陈|Chén}{经理|jīng·lǐ}。{欧洲|Ōu zhōu}{办公室|bàn gōng shì}{一直|yì zhí}{致力于|zhì lì yú}{为|wèi}{当地|dāng dì}{客户|kè hù}{提供|tí gōng}{更|gèng}{好|hǎo}{的|de}{服务|fú wù}。{迄今为止|qì jīn wéi zhǐ}，{我们|wǒ·men}{已经|yǐ·jīng}{跟|gēn}{三十|sān shí}{多|duō}{家|jiā}{公司|gōng sī}{建立|jiàn lì}{了|le}{合作|hé zuò}{关系|guān·xi}。', hu: 'Köszönöm, Chen úr. Az európai iroda kezdettől azon dolgozik, hogy minél jobb szolgáltatást nyújtson a helyi ügyfeleknek. Mostanáig több mint harminc céggel építettünk ki együttműködést.' },
      { who: 'Ma igazgatónő', zh: '{成绩|chéng jì}{不错|bú cuò}。{不过|bú guò}，{欧洲|Ōu zhōu}{市场|shì chǎng}{的|de}{竞争|jìng zhēng}{日益|rì yì}{激烈|jī liè}，{你们|nǐ·men}{打算|dǎ·suàn}{怎么|zěn·me}{办|bàn}？', hu: 'Szép eredmény. Az európai piacon azonban egyre élesebb a verseny — mit terveznek tenni?' },
      { who: 'Anna', zh: '{价格|jià gé}{上|shang}{我们|wǒ·men}{很|hěn}{难|nán}{跟|gēn}{别人|bié·rén}{比|bǐ}，{所以|suǒ yǐ}{把|bǎ}{重点|zhòng diǎn}{放|fàng}{在|zài}{服务|fú wù}{上|shang}。{当然|dāng rán}，{物流|wù liú}{速度|sù dù}{还|hái}{有待|yǒu dài}{提高|tí gāo}。', hu: 'Árban nehezen versenyzünk másokkal, ezért a szolgáltatásra helyezzük a hangsúlyt. Persze a szállítás gyorsaságán van még mit javítani.' },
      { who: 'Ma igazgatónő', zh: '{客户|kè hù}{满意|mǎn yì}{吗|ma}？', hu: 'Elégedettek az ügyfelek?' },
      { who: 'Anna', zh: '{上|shàng}{个|ge}{月|yuè}{的|de}{调查|diào chá}{显示|xiǎn shì}，{百分之九十|bǎi fēn zhī jiǔ shí}{的|de}{客户|kè hù}{表示|biǎo shì}{满意|mǎn yì}。', hu: 'A múlt havi felmérés szerint az ügyfelek kilencven százaléka elégedett.' },
      { who: 'Chen', zh: '{有|yǒu}{成绩|chéng jì}，{也|yě}{不|bú}{怕|pà}{谈|tán}{问题|wèn·tí}，{说|shuō}{得|de}{很|hěn}{实在|shí zài}。{大家|dà·jiā}{鼓掌|gǔ zhǎng}！', hu: 'Van eredmény, és a gondokról sem fél beszélni — őszinte beszámoló volt. Tapsoljuk meg!' }
    ],
    notes: [
      'A {各位|gè wèi} („mindannyian, tisztelt jelenlévők") udvarias megszólítás beszéd elején; bővebben {各位同事|gè wèi tóngshì} „kedves kollégák".',
      'A {把重点放在…上|bǎ zhòngdiǎn fàng zài … shang} „a hangsúlyt valamire helyezi" — a {把|bǎ} … {在|zài} + hely szerkezet (HSK 3 8. lecke) átvitt értelemben.',
      'A {调查显示|diàochá xiǎnshì} „a felmérés azt mutatja, hogy…" a hírek és beszámolók szokásos bevezetője.'
    ]
  },
  points: [
    {
      title: '{旨在|zhǐzài}', sub: 'célja, hogy…',
      pattern: 'rendezvény / terv / szabály + {旨在|zhǐ zài} + ige + tárgy',
      body: 'A {旨在|zhǐzài} írott, hivatalos szó: <b>„az a célja, hogy…"</b>. A {旨|zhǐ} jelentése „szándék, cél". Az alany rendszerint egy <b>dolog</b>: értekezlet, program, törvény, intézkedés. Hivatalos szövegben szervezet is lehet, de a saját, hétköznapi szándékodról ne így beszélj. Utána legalább két szótagos ige áll a tárgyával. Beszédben ugyanezt így mondjuk: {目的是|mùdì shì}….',
      examples: [
        { zh: '{这|zhè}{次|cì}{活动|huó dòng}{旨在|zhǐ zài}{帮助|bāng zhù}{留学生|liú xué shēng}{了解|liǎo jiě}{中国|Zhōng·guó}{文化|wén huà}。', hu: 'A rendezvény célja, hogy segítsen a külföldi diákoknak megismerni a kínai kultúrát.' },
        { zh: '{新|xīn}{规定|guī dìng}{旨在|zhǐ zài}{减少|jiǎn shǎo}{塑料袋|sù liào dài}{的|de}{使用|shǐ yòng}。', hu: 'Az új szabályozás célja a műanyag zacskók használatának visszaszorítása.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{旨在|zhǐ zài}{学习|xué xí}{汉语|Hàn yǔ}。', good: '{我|wǒ}{的|de}{目的|mù dì}{是|shì}{学习|xué xí}{汉语|Hàn yǔ}。', why: 'Egy ember személyes célját {我的目的是|wǒ de mùdì shì} vagy {我想|wǒ xiǎng} fejezi ki; a {旨在|zhǐzài} rendezvények, tervek, szabályok célját nevezi meg.' }
      ]
    },
    {
      title: '{致力于|zhìlìyú}', sub: 'valaminek szenteli magát',
      pattern: 'A + ({一直|yì zhí} / {长期|cháng qī}) + {致力于|zhì lì yú} + ügy / ige + tárgy',
      body: 'A {致力于|zhìlìyú} annyi, mint <b>„valaminek szenteli az erejét, kitartóan dolgozik valamin"</b>: {致|zhì} „odaad", {力|lì} „erő", {于|yú} „-nak/-ban". Az alany lehet ember, cég vagy szervezet, a cél pedig mindig komoly, hosszú távú ügy — takarításra vagy bevásárlásra nem mondjuk.',
      examples: [
        { zh: '{她|tā}{一生|yì shēng}{致力于|zhì lì yú}{教育|jiào yù}{事业|shì yè}。', hu: 'Egész életét az oktatás ügyének szentelte.' },
        { zh: '{这|zhè}{家|jiā}{公司|gōng sī}{长期|cháng qī}{致力于|zhì lì yú}{开发|kāi fā}{环保|huán bǎo}{材料|cái liào}。', hu: 'Ez a cég régóta környezetbarát anyagok fejlesztésén dolgozik.' }
      ]
    },
    {
      title: '{迄今为止|qìjīn wéizhǐ}', sub: 'mostanáig, a mai napig',
      pattern: '{迄今为止|qì jīn wéi zhǐ}，+ mondat',
      body: 'A {迄今为止|qìjīn wéizhǐ} összegző időkifejezés: <b>„mostanáig, a mai napig"</b>. Rendszerint a <b>mondat elején</b> áll, utána az eddigi eredmény vagy állapot következik, gyakran {已经|yǐjīng} vagy {还没|hái méi} kíséretében. A HSK 5 6. leckében tanult {至今|zhìjīn} ugyanezt jelenti, de az többnyire közvetlenül az ige vagy a tagadószó előtt áll: {他至今没来|tā zhìjīn méi lái} „a mai napig nem jött el".',
      examples: [
        { zh: '{迄今为止|qì jīn wéi zhǐ}，{这|zhè}{是|shì}{我们|wǒ·men}{收到|shōu dào}{的|de}{最|zuì}{大|dà}{的|de}{一|yì}{笔|bǐ}{订单|dìng dān}。', hu: 'Mostanáig ez a legnagyobb megrendelés, amit kaptunk.' },
        { zh: '{迄今为止|qì jīn wéi zhǐ}，{还|hái}{没|méi}{有|yǒu}{人|rén}{找到|zhǎo dào}{更|gèng}{好|hǎo}{的|de}{办法|bàn fǎ}。', hu: 'Mostanáig még senki sem talált jobb megoldást.' }
      ]
    },
    {
      title: '{日益|rìyì}', sub: 'napról napra, egyre inkább',
      pattern: 'A + {日益|rì yì} + két szótagos melléknév / ige',
      body: 'A {日益|rìyì} a {越来越|yuè lái yuè} (HSK 3 3. lecke) írott párja: <b>„napról napra, egyre inkább"</b>. Fokozatos, hosszú folyamatot ír le, és <b>két szótagos</b> szó követi: {日益激烈|rìyì jīliè} „egyre élesebb", {日益增加|rìyì zēngjiā} „egyre növekszik". A {越来越|yuè lái yuè} rövid szóval is jó ({越来越好|yuè lái yuè hǎo}), a {日益|rìyì} nem.',
      examples: [
        { zh: '{人们|rén·men}{日益|rì yì}{重视|zhòng shì}{自己|zì jǐ}{的|de}{健康|jiàn kāng}。', hu: 'Az emberek egyre nagyobb figyelmet fordítanak az egészségükre.' },
        { zh: '{两|liǎng}{国|guó}{之间|zhī jiān}{的|de}{关系|guān·xi}{日益|rì yì}{密切|mì qiè}。', hu: 'A két ország kapcsolata napról napra szorosabb.' }
      ],
      mistakes: [
        { bad: '{天气|tiān qì}{日益|rì yì}{热|rè}。', good: '{天气|tiān qì}{越来越|yuè lái yuè}{热|rè}。', why: 'A {日益|rìyì} után nem állhat egy szótagos melléknév, és a hétköznapi időjárásra túl ünnepélyes.' }
      ]
    },
    {
      title: '{有待|yǒudài}', sub: 'még hátravan, még szükség van rá',
      pattern: 'A + ({还|hái}) + {有待|yǒu dài} + két szótagos ige',
      body: 'A {有待|yǒudài} szó szerint „várni való van rajta": <b>valami még nincs kész, még elvégzésre vár</b>. Két szótagos ige követi, tárgy nélkül: {有待提高|yǒudài tígāo} „van még mit javítani rajta", {有待解决|yǒudài jiějué} „megoldásra vár", {有待研究|yǒudài yánjiū} „további vizsgálatot igényel". Tapintatos bírálat: nem azt mondja, hogy rossz, hanem hogy lehet még jobb.',
      examples: [
        { zh: '{这|zhè}{个|ge}{问题|wèn·tí}{还|hái}{有待|yǒu dài}{进一步|jìn yí bù}{研究|yán jiū}。', hu: 'Ez a kérdés még további vizsgálatot igényel.' },
        { zh: '{我|wǒ}{的|de}{汉语|Hàn yǔ}{水平|shuǐ píng}{还|hái}{有待|yǒu dài}{提高|tí gāo}。', hu: 'A kínaitudásomon van még mit javítani.' }
      ]
    }
  ],
  phrases: [
    { zh: '{各位|gè wèi}，{我们|wǒ·men}{开始|kāi·shǐ}{吧|ba}。', hu: 'Tisztelt jelenlévők, kezdjük el!' },
    { zh: '{我|wǒ}{简单|jiǎn dān}{汇报|huì bào}{一下|yí xià}。', hu: 'Röviden beszámolok.' },
    { zh: '{请|qǐng}{大家|dà·jiā}{多|duō}{提|tí}{意见|yì·jiàn}。', hu: 'Várom mindenkitől az észrevételeket.' },
    { zh: '{还|hái}{有|yǒu}{很|hěn}{大|dà}{的|de}{进步|jìn bù}{空间|kōng jiān}。', hu: 'Van még hová fejlődni.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{旨在|zhǐ zài}', pinyin: 'zhǐzài', hu: 'célja, hogy…' },
        { zh: '{致力于|zhì lì yú}', pinyin: 'zhìlìyú', hu: 'valaminek szenteli magát' },
        { zh: '{迄今为止|qì jīn wéi zhǐ}', pinyin: 'qìjīn wéizhǐ', hu: 'mostanáig, a mai napig' },
        { zh: '{日益|rì yì}', pinyin: 'rìyì', hu: 'napról napra, egyre inkább' },
        { zh: '{有待|yǒu dài}', pinyin: 'yǒudài', hu: 'még elvégzésre vár' },
        { zh: '{总结|zǒng jié}', pinyin: 'zǒngjié', hu: 'összegez; összegzés' },
        { zh: '{竞争|jìng zhēng}', pinyin: 'jìngzhēng', hu: 'verseny; versenyez' },
        { zh: '{激烈|jī liè}', pinyin: 'jīliè', hu: 'heves, éles' },
        { zh: '{显示|xiǎn shì}', pinyin: 'xiǎnshì', hu: 'mutat, jelez' },
        { zh: '{物流|wù liú}', pinyin: 'wùliú', hu: 'logisztika, áruszállítás' },
        { zh: '{建立|jiàn lì}', pinyin: 'jiànlì', hu: 'létrehoz, kiépít' },
        { zh: '{重点|zhòng diǎn}', pinyin: 'zhòngdiǎn', hu: 'súlypont, hangsúly' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{发言|fā yán}', pinyin: 'fāyán', hu: 'felszólal' },
        { zh: '{汇报|huì bào}', pinyin: 'huìbào', hu: 'beszámol, jelentést tesz' },
        { zh: '{季度|jì dù}', pinyin: 'jìdù', hu: 'negyedév' },
        { zh: '{鼓掌|gǔ zhǎng}', pinyin: 'gǔzhǎng', hu: 'tapsol' }
      ] }
  ],
  culture: [
    { title: 'Ki hová ül?', text: 'Hivatalos kínai értekezleten az ülésrend rangot jelez. A legfontosabb hely általában az ajtóval szemben, középen van, és gyakran névtábla mutatja, ki hová üljön. Vendégként ne foglalj helyet magadtól: várd meg, amíg a házigazda hellyel kínál — {请坐|qǐng zuò}!' },
    { title: 'Bírálat csomagolva', text: 'A nyilvános bírálat mindenkinek kínos, ezért a hiányosságot finoman fogalmazzák meg. A {有待提高|yǒudài tígāo} („van még mit javítani") vagy a {还有进步空间|hái yǒu jìnbù kōngjiān} („van még hová fejlődni") udvariasan hangzik, de érdemes komolyan venni: gyakran valódi kérés van mögötte, hogy változtassunk a dolgon.' }
  ],
  reading: {
    title: '{北京|Běi·jīng}{的|de}{会议|huì yì}', titleHu: 'A pekingi értekezlet',
    text: [
      { zh: '{上|shàng}{周|zhōu}{五|wǔ}，{公司|gōng sī}{在|zài}{北京|Běi·jīng}{开|kāi}{了|le}{一|yí}{次|cì}{会议|huì yì}，{旨在|zhǐ zài}{讨论|tǎo lùn}{海外|hǎi wài}{市场|shì chǎng}{的|de}{发展|fā zhǎn}。', hu: 'Múlt pénteken a cég értekezletet tartott Pekingben, hogy megvitassa a külföldi piacok fejlesztését.' },
      { zh: '{轮到|lún dào}{安娜|Ān·nà}{发言|fā yán}{时|shí}，{她|tā}{有点儿|yǒu diǎnr}{紧张|jǐn zhāng}，{但|dàn}{很|hěn}{快|kuài}{就|jiù}{平静|píng jìng}{下来|xià·lai}{了|le}。', hu: 'Amikor Annára került a sor, kicsit izgult, de hamar megnyugodott.' },
      { zh: '{她|tā}{说|shuō}，{欧洲|Ōu zhōu}{办公室|bàn gōng shì}{致力于|zhì lì yú}{提供|tí gōng}{最|zuì}{好|hǎo}{的|de}{服务|fú wù}，{迄今为止|qì jīn wéi zhǐ}{已经|yǐ·jīng}{有|yǒu}{三十|sān shí}{多|duō}{家|jiā}{客户|kè hù}。', hu: 'Elmondta, hogy az európai iroda a lehető legjobb szolgáltatás nyújtásán dolgozik, és mostanáig több mint harminc ügyfelük van.', par: true },
      { zh: '{不过|bú guò}，{她|tā}{也|yě}{坦率|tǎn shuài}{地|de}{承认|chéng rèn}：{市场|shì chǎng}{竞争|jìng zhēng}{日益|rì yì}{激烈|jī liè}，{物流|wù liú}{速度|sù dù}{有待|yǒu dài}{提高|tí gāo}。', hu: 'Ugyanakkor nyíltan elismerte: a piaci verseny egyre élesebb, és a szállítás gyorsaságán van még mit javítani.' },
      { zh: '{会|huì}{后|hòu}，{马|Mǎ}{总|zǒng}{对|duì}{她|tā}{说|shuō}：“{只有|zhǐ yǒu}{敢于|gǎn yú}{面对|miàn duì}{问题|wèn·tí}，{才|cái}{能|néng}{解决|jiě jué}{问题|wèn·tí}。”', hu: 'Az értekezlet után Ma igazgatónő ezt mondta neki: „Csak akkor lehet megoldani a gondokat, ha szembe merünk nézni velük."', par: true }
    ],
    words: [ { zh: '{海外|hǎi wài}', hu: 'tengerentúli, külföldi' }, { zh: '{坦率|tǎn shuài}', hu: 'nyílt, őszinte' }, { zh: '{承认|chéng rèn}', hu: 'elismer, beismer' }, { zh: '{敢于|gǎn yú}', hu: 'mer, van bátorsága' } ],
    questions: [
      { q: 'Mi volt az értekezlet célja?', a: 'megvitatni a külföldi piacok fejlesztését', wrong: ['új vezetőt választani', 'megünnepelni a cég születésnapját', 'bezárni az európai irodát'], why: '{旨在讨论海外市场的发展|zhǐzài tǎolùn hǎiwài shìchǎng de fāzhǎn}.' },
      { q: 'Hogy érezte magát Anna, amikor rá került a sor?', a: 'először izgult, aztán megnyugodott', wrong: ['végig nagyon félt', 'unatkozott', 'dühös volt'], why: '{有点儿紧张，但很快就平静下来了|yǒudiǎnr jǐnzhāng, dàn hěn kuài jiù píngjìng xiàlai le}.' },
      { q: 'Hány ügyfele van az európai irodának?', a: 'több mint harminc', wrong: ['pontosan tizenhárom', 'több mint háromszáz', 'még egy sincs'], why: '{已经有三十多家客户|yǐjīng yǒu sānshí duō jiā kèhù}.' },
      { q: 'Mit ismert el Anna nyíltan?', a: 'hogy a szállításnak gyorsabbnak kellene lennie', wrong: ['hogy túl drága az iroda', 'hogy nem beszél elég jól kínaiul', 'hogy elégedetlenek az ügyfelek'], why: '{物流速度有待提高|wùliú sùdù yǒudài tígāo}.' }
    ]
  },
  quiz: [
    { q: '„A rendezvény célja, hogy segítsen a külföldi diákoknak."', a: '{这|zhè}{次|cì}{活动|huó dòng}{旨在|zhǐ zài}{帮助|bāng zhù}{留学生|liú xué shēng}。', wrong: ['{旨在|zhǐ zài}{这|zhè}{次|cì}{活动|huó dòng}{帮助|bāng zhù}{留学生|liú xué shēng}。', '{这|zhè}{次|cì}{活动|huó dòng}{帮助|bāng zhù}{旨在|zhǐ zài}{留学生|liú xué shēng}。', '{这|zhè}{次|cì}{活动|huó dòng}{帮助|bāng zhù}{留学生|liú xué shēng}{旨在|zhǐ zài}。'], why: 'Rendezvény + {旨在|zhǐzài} + ige + tárgy.', point: 1 },
    { q: 'Melyikhez NEM illik a {旨在|zhǐzài}?', a: 'ahhoz, hogy én mit szeretnék ma csinálni', wrong: ['egy értekezlet céljához', 'egy új szabály céljához', 'egy program céljához'], why: 'A {旨在|zhǐzài} hivatalos szó: rendezvény, terv, szabály célját nevezi meg. A saját szándékodra: {我想|wǒ xiǎng}….', point: 1 },
    { q: '„Egész életét az oktatás ügyének szentelte."', a: '{她|tā}{一生|yì shēng}{致力于|zhì lì yú}{教育|jiào yù}{事业|shì yè}。', wrong: ['{她|tā}{致力于|zhì lì yú}{一生|yì shēng}{教育|jiào yù}{事业|shì yè}。', '{她|tā}{一生|yì shēng}{教育|jiào yù}{事业|shì yè}{致力于|zhì lì yú}。', '{致力于|zhì lì yú}{她|tā}{教育|jiào yù}{事业|shì yè}{一生|yì shēng}。'], why: 'A + időtartam + {致力于|zhìlìyú} + ügy.', point: 2 },
    { q: 'Melyikre illik a {致力于|zhìlìyú}?', a: 'környezetbarát anyagok fejlesztésére', wrong: ['a reggeli elmosogatására', 'egy kávé megvételére', 'a buszra várásra'], why: 'Csak komoly, hosszú távú célra mondjuk.', point: 2 },
    { q: '„Mostanáig még senki sem talált jobb megoldást."', a: '{迄今为止|qì jīn wéi zhǐ}，{还|hái}{没|méi}{有|yǒu}{人|rén}{找到|zhǎo dào}{更|gèng}{好|hǎo}{的|de}{办法|bàn fǎ}。', wrong: ['{还|hái}{没|méi}{有|yǒu}{人|rén}{找到|zhǎo dào}{更|gèng}{好|hǎo}{的|de}{迄今为止|qì jīn wéi zhǐ}{办法|bàn fǎ}。', '{迄今为止|qì jīn wéi zhǐ}，{人|rén}{还|hái}{没|méi}{有|yǒu}{更|gèng}{好|hǎo}{找到|zhǎo dào}{的|de}{办法|bàn fǎ}。', '{还|hái}{没|méi}{有|yǒu}{迄今为止|qì jīn wéi zhǐ}{人|rén}{找到|zhǎo dào}{更|gèng}{好|hǎo}{的|de}{办法|bàn fǎ}。'], why: 'A {迄今为止|qìjīn wéizhǐ} rendszerint a mondat elejére kerül, a többi szó sorrendje nem változik.', point: 3 },
    { q: 'Melyik HSK 5-ös szó jelenti ugyanezt: {迄今为止|qìjīn wéizhǐ}?', a: '{至今|zhìjīn}', wrong: ['{至于|zhìyú}', '{从此|cóngcǐ}', '{随时|suíshí}'], why: 'Mindkettő: „a mai napig".', point: 3 },
    { q: '„A piaci verseny napról napra élesebb."', a: '{市场|shì chǎng}{竞争|jìng zhēng}{日益|rì yì}{激烈|jī liè}。', wrong: ['{市场|shì chǎng}{激烈|jī liè}{日益|rì yì}{竞争|jìng zhēng}。', '{日益|rì yì}{市场|shì chǎng}{竞争|jìng zhēng}{激烈|jī liè}。', '{市场|shì chǎng}{竞争|jìng zhēng}{激烈|jī liè}{日益|rì yì}。'], why: 'A + {日益|rìyì} + két szótagos melléknév.', point: 4 },
    { q: 'Melyik szó kerülhet a {日益|rìyì} után?', a: '{密切|mìqiè}', wrong: ['{好|hǎo}', '{热|rè}', '{贵|guì}'], why: 'A {日益|rìyì} két szótagos szót kíván.', point: 4 },
    { q: '„A kínaitudásomon van még mit javítani."', a: '{我|wǒ}{的|de}{汉语|Hàn yǔ}{水平|shuǐ píng}{还|hái}{有待|yǒu dài}{提高|tí gāo}。', wrong: ['{我|wǒ}{的|de}{汉语|Hàn yǔ}{水平|shuǐ píng}{提高|tí gāo}{还|hái}{有待|yǒu dài}。', '{我|wǒ}{还|hái}{有待|yǒu dài}{的|de}{汉语|Hàn yǔ}{水平|shuǐ píng}{提高|tí gāo}。', '{有待|yǒu dài}{我|wǒ}{的|de}{汉语|Hàn yǔ}{水平|shuǐ píng}{还|hái}{提高|tí gāo}。'], why: 'A + {还|hái} + {有待|yǒudài} + két szótagos ige.', point: 5 },
    { q: 'Mit jelent: {这个问题有待解决|zhège wèntí yǒudài jiějué}', a: 'A gond még megoldásra vár.', wrong: ['A gond már megoldódott.', 'A gondot nem lehet megoldani.', 'Nincs semmi gond.'], why: '{有待|yǒudài} + ige: „még elvégzésre vár".', point: 5 },
    { q: 'Mit jelent a {竞争|jìngzhēng}?', a: 'verseny', wrong: ['együttműködés', 'háború', 'megbeszélés'], why: '{市场竞争|shìchǎng jìngzhēng} „piaci verseny".' },
    { q: 'Mit jelent: {把重点放在服务上|bǎ zhòngdiǎn fàng zài fúwù shang}', a: 'a szolgáltatásra helyezi a hangsúlyt', wrong: ['felhagy a szolgáltatással', 'panaszkodik a szolgáltatásra', 'drágábbá teszi a szolgáltatást'], why: '{重点|zhòngdiǎn} „súlypont, hangsúly".' },
    { q: 'Mit jelent: {调查显示|diàochá xiǎnshì}', a: 'a felmérés azt mutatja', wrong: ['a felmérés elmaradt', 'a kérdőív megtelt', 'a kijelző elromlott'], why: '{调查|diàochá} „felmérés", {显示|xiǎnshì} „mutat".' },
    { q: 'Mit jelent a {季度|jìdù}?', a: 'negyedév', wrong: ['hőmérséklet', 'félév', 'évszázad'], why: '{第一季度|dì yī jìdù} „első negyedév".' },
    { q: 'Hogyan érdemes helyet foglalni egy hivatalos kínai értekezleten?', a: 'Megvárom, amíg hellyel kínálnak.', wrong: ['Leülök az ajtóval szemben, középre.', 'Oda ülök, ahol kényelmes.', 'Állva maradok végig.'], why: 'Az ülésrend rangot jelez, a középső hely a legfontosabb vendégé vagy vezetőé.' },
    { q: 'Mit üzenhet udvarias formában a {还有进步空间|hái yǒu jìnbù kōngjiān}?', a: 'hogy javítani kell a dolgon', wrong: ['hogy minden tökéletes', 'hogy nagyobb terem kell', 'hogy vége a munkának'], why: 'Udvariasan csomagolt bírálat: „van még hová fejlődni".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 10. LECKE — 恨不得, 犹如, 不愧, 眼看, 索性
   ════════════════════════════════════════════════════ */
{
  id: 'l100', no: 100, badge: '10', kicker: 'HSK 6 · 10. lecke', label: 'HSK 6 · 10. lecke',
  title: 'Viszontlátás Pekingben — legszívesebben megállítanám az időt',
  lead: 'Régi barátokkal találkozol: elmondod, mit tennél legszívesebben (恨不得), hasonlatot mondasz (犹如), elismered valakinek a hírnevét (不愧), érzed, hogy mindjárt vége (眼看), és hirtelen eldöntöd: akkor már inkább maradsz (索性).',
  cando: [
    'Túlzó vágyat fejezel ki: 恨不得….',
    'Választékos hasonlatot mondasz: 犹如….',
    'Elismered, hogy valaki méltó a hírnevére: 不愧是….',
    'Jelzed, hogy valami mindjárt bekövetkezik (眼看…了), és egy huszárvágással döntesz (索性).'
  ],
  intro: [
    'Az értekezlet véget ért. Anna még aznap este találkozik két régi pekingi barátjával, Liu Fanggal és Wang Minggel — az egyetemi évek óta nem ültek így együtt, egy régi udvarház vendéglőjében.',
    'Ez a századik lecke. Nem hivatalos fordulatokról szól, hanem érzelmekről: sóvárgásról, elismerésről, búcsúzásról és hirtelen döntésekről — ahogy barátok beszélnek egymással.'
  ],
  dialogue: {
    title: 'Az udvarház vendéglőjében',
    scene: 'Péntek este, egy pekingi hutong udvarházában. Liu Fang, Anna és Wang Ming.',
    lines: [
      { who: 'Liu Fang', zh: '{安娜|Ān·nà}！{听说|tīng shuō}{你|nǐ}{来|lái}{北京|Běi·jīng}，{我|wǒ}{恨不得|hèn·bu·de}{马上|mǎ shàng}{飞|fēi}{到|dào}{你|nǐ}{那儿|nàr}{去|qù}！', hu: 'Anna! Amikor meghallottam, hogy Pekingbe jössz, legszívesebben azonnal odarepültem volna hozzád!' },
      { who: 'Anna', zh: '{我|wǒ}{也|yě}{特别|tè bié}{想|xiǎng}{你们|nǐ·men}！{坐|zuò}{在|zài}{这|zhè}{个|ge}{四合院|sì hé yuàn}{里|li}，{犹如|yóu rú}{回到|huí dào}{了|le}{大学|dà xué}{时代|shí dài}。', hu: 'Nekem is rettentően hiányoztatok! Itt ülni ebben az udvarházban olyan, mintha visszatértem volna az egyetemi évekbe.' },
      { who: 'Wang Ming', zh: '{连|lián}“{犹如|yóu rú}”{都|dōu}{用|yòng}{上|shang}{了|le}，{说|shuō}{得|de}{像|xiàng}{作家|zuò jiā}{一样|yí yàng}！{烤鸭|kǎo yā}{和|hé}{炸酱面|zhá jiàng miàn}{我|wǒ}{都|dōu}{点|diǎn}{好|hǎo}{了|le}，{都|dōu}{是|shì}{你|nǐ}{爱|ài}{吃|chī}{的|de}。', hu: 'Még a yóurú is előkerült — úgy beszélsz, mint egy író! Már megrendeltem a pekingi kacsát és a szójapasztás tésztát — a kedvenceidet.' },
      { who: 'Anna', zh: '{不愧|bú kuì}{是|shì}{老|lǎo}{朋友|péng·you}，{什么|shén·me}{都|dōu}{记得|jì·de}！', hu: 'Hiába, a régi barát az régi barát, mindenre emlékszel!' },
      { who: 'Liu Fang', zh: '{对|duì}{了|le}，{你|nǐ}{什么|shén·me}{时候|shí·hou}{回|huí}{布达佩斯|Bù dá pèi sī}？', hu: 'Apropó, mikor mész vissza Budapestre?' },
      { who: 'Anna', zh: '{明天|míng·tiān}{一|yì}{早|zǎo}{的|de}{飞机|fēi jī}。{眼看|yǎn kàn}{就|jiù}{十|shí}{点|diǎn}{了|le}，{我|wǒ}{得|děi}{回|huí}{酒店|jiǔ diàn}{收拾|shōu·shi}{行李|xíng·li}{了|le}。', hu: 'Holnap kora reggel megy a gépem. Mindjárt tíz óra, vissza kell mennem a szállodába csomagolni.' },
      { who: 'Wang Ming', zh: '{这么|zhè·me}{急|jí}？{反正|fǎn·zhèng}{周末|zhōu mò}{不|bú}{上班|shàng bān}，{你|nǐ}{索性|suǒ xìng}{改签|gǎi qiān}，{多|duō}{住|zhù}{一|yì}{天|tiān}{吧|ba}！', hu: 'Ilyen sürgős? Hétvégén úgysem dolgozol — akkor már inkább foglald át a jegyet, és maradj még egy napot!' },
      { who: 'Anna', zh: '{你|nǐ}{说|shuō}{得|de}{对|duì}，{我|wǒ}{这|zhè}{就|jiù}{改签|gǎi qiān}。{今晚|jīn wǎn}{咱们|zán·men}{好好儿|hǎo hāor}{聊聊|liáo·liao}！', hu: 'Igazad van, máris átfoglalom. Ma este jól kibeszélgetjük magunkat!' }
    ],
    notes: [
      'Wang Ming azért ugratja Annát, mert a {犹如|yóurú} választékos, írott szó. Barátok között a megszokott alak ez lenne: {好像回到了大学时代|hǎoxiàng huídào le dàxué shídài}.',
      'A {点好了|diǎn hǎo le} „már megrendelte (és kész)": ige + {好|hǎo} mint eredmény.',
      'A {对了|duì le} témaváltáskor: „apropó, jut eszembe".',
      'A {我这就…|wǒ zhè jiù} „máris, rögtön…": a {这就|zhè jiù} azonnali cselekvést ígér.'
    ]
  },
  points: [
    {
      title: '{恨不得|hènbude}', sub: 'legszívesebben (de nem lehet)',
      pattern: 'A + {恨不得|hèn·bu·de} + ({马上|mǎ shàng} / {立刻|lì kè}) + ige / mondat',
      body: 'A {恨不得|hènbude} erős, türelmetlen vágyat fejez ki valami iránt, ami <b>nem lehetséges vagy túlzás</b>: „legszívesebben…", „bárcsak azonnal…". A {恨|hèn} „gyűlöl, bánkódik": az ember szinte haragszik, hogy nem teheti meg. Beszélt nyelvi, gyakran {马上|mǎshàng} vagy {立刻|lìkè} áll utána. Reális, hétköznapi szándékra a {想|xiǎng} való, nem ez.',
      examples: [
        { zh: '{他|tā}{恨不得|hèn·bu·de}{马上|mǎ shàng}{把|bǎ}{好|hǎo}{消息|xiāo·xi}{告诉|gào·su}{所有|suǒ yǒu}{人|rén}。', hu: 'Legszívesebben azonnal mindenkinek elmondaná a jó hírt.' },
        { zh: '{工作|gōng·zuò}{太|tài}{多|duō}{了|le}，{她|tā}{恨不得|hèn·bu·de}{一|yì}{天|tiān}{有|yǒu}{四十八|sì shí bā}{个|ge}{小时|xiǎo·shí}。', hu: 'Annyi a munkája, hogy azt kívánja, bárcsak negyvennyolc órából állna egy nap.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{恨不得|hèn·bu·de}{喝|hē}{一|yì}{杯|bēi}{茶|chá}。', good: '{我|wǒ}{想|xiǎng}{喝|hē}{一|yì}{杯|bēi}{茶|chá}。', why: 'Teát inni könnyen teljesíthető kívánság; a {恨不得|hènbude} túlzó, lehetetlen vágyhoz illik.' }
      ]
    },
    {
      title: '{犹如|yóurú}', sub: 'olyan, akár a… — irodalmi hasonlat',
      pattern: 'A + {犹如|yóu rú} + B (főnév / mondat)',
      body: 'A {犹如|yóurú} írott, választékos szó: <b>„olyan, mint; akárha"</b>. Főnév vagy egész mondat állhat utána. A beszélt nyelvi {好像|hǎoxiàng} (HSK 3 19. lecke) és a HSK 5 3. leckében tanult {仿佛|fǎngfú} rokona; a {犹如|yóurú} viszont <b>mindig hasonlat</b>, nem jelent bizonytalan „úgy tűnik"-et.',
      examples: [
        { zh: '{夜晚|yè wǎn}{的|de}{城市|chéng shì}{犹如|yóu rú}{一|yí}{片|piàn}{灯海|dēng hǎi}。', hu: 'Az éjszakai város olyan, akár a fények tengere.' },
        { zh: '{老师|lǎo shī}{的|de}{鼓励|gǔ lì}{犹如|yóu rú}{冬天|dōng tiān}{里|li}{的|de}{阳光|yáng guāng}。', hu: 'A tanár bátorítása olyan volt, mint télen a napsütés.' }
      ]
    },
    {
      title: '{不愧|búkuì}', sub: 'méltó a hírnevére, hiába, ő…',
      pattern: 'A + {不愧|bú kuì} + {是|shì} / {为|wéi} + (elismerő) főnév',
      body: 'A {不愧|búkuì} szó szerint „nem kell szégyenkeznie": <b>valaki vagy valami tényleg rászolgál a nevére</b>. Mindig dicséret. Beszédben {不愧是|búkuì shì}, írásban {不愧为|búkuì wéi}; utána elismerő cím vagy szerep áll. A következő tagmondat gyakran megmondja, miért: {不愧是冠军，跑得真快|búkuì shì guànjūn, pǎo de zhēn kuài}. Rokona a {名副其实|míng fù qí shí} (HSK 5 15. lecke).',
      examples: [
        { zh: '{他|tā}{不愧|bú kuì}{是|shì}{冠军|guàn jūn}，{跑|pǎo}{得|de}{真|zhēn}{快|kuài}！', hu: 'Hiába, bajnok — micsoda tempóban fut!' },
        { zh: '{长城|Cháng chéng}{不愧|bú kuì}{为|wéi}{世界|shì jiè}{奇迹|qí jì}。', hu: 'A Nagy Fal méltán viseli a világcsoda nevet.' }
      ]
    },
    {
      title: '{眼看|yǎnkàn}', sub: 'mindjárt, a szemünk láttára',
      pattern: '{眼看|yǎn kàn} + ({就|jiù}) ({要|yào}) + … + {了|le}',
      body: 'A {眼看|yǎnkàn} („szemmel látva") azt jelzi, hogy valami <b>mindjárt bekövetkezik</b>, és már látszik is a közeledte. A mondat végén {了|le} áll, középen rendszerint {就|jiù} vagy {就要|jiù yào} — a HSK 2-ből ismert {就要…了|jiù yào … le} sürgetőbb, élénkebb változata. Az alany előtt és után is állhat: {眼看比赛就要结束了|yǎnkàn bǐsài jiù yào jiéshù le} · {比赛眼看就要结束了|bǐsài yǎnkàn jiù yào jiéshù le}. Ne keverd össze a {眼看着|yǎnkànzhe} alakkal: az azt jelenti, hogy valaki tehetetlenül végignéz valamit.',
      examples: [
        { zh: '{眼看|yǎn kàn}{就|jiù}{要|yào}{下|xià}{雨|yǔ}{了|le}，{快|kuài}{把|bǎ}{衣服|yī·fu}{收|shōu}{进来|jìn·lai}。', hu: 'Mindjárt esni fog, gyorsan szedd be a ruhákat!' },
        { zh: '{比赛|bǐ sài}{眼看|yǎn kàn}{就|jiù}{要|yào}{结束|jié shù}{了|le}，{他|tā}{突然|tū rán}{进|jìn}{了|le}{一|yí}{个|ge}{球|qiú}。', hu: 'Már majdnem vége volt a meccsnek, amikor hirtelen gólt lőtt.' }
      ]
    },
    {
      title: '{索性|suǒxìng}', sub: 'akkor már inkább, egyszerűen',
      pattern: 'helyzet，A + {索性|suǒ xìng} + határozott lépés',
      body: 'A {索性|suǒxìng} hirtelen, határozott döntést vezet be: a helyzet úgyis olyan, <b>„akkor már inkább, egyszerűen…"</b> megteszünk valami gyökeresebbet. Az alany után, az ige előtt áll, és előtte rendszerint ott a kiváltó ok, sokszor {既然|jìrán} vagy {反正|fǎnzhèng} (HSK 5 14. lecke) szóval. Beszédben ugyanígy használják a {干脆|gāncuì} szót.',
      examples: [
        { zh: '{雨|yǔ}{越|yuè}{下|xià}{越|yuè}{大|dà}，{我们|wǒ·men}{索性|suǒ xìng}{不|bù}{走|zǒu}{了|le}。', hu: 'Egyre jobban esett, úgyhogy inkább el sem indultunk.' },
        { zh: '{既然|jì rán}{睡|shuì}{不|bu}{着|zháo}，{他|tā}{索性|suǒ xìng}{起来|qǐ·lai}{看|kàn}{书|shū}。', hu: 'Ha már nem tudott elaludni, inkább felkelt olvasni.' }
      ]
    }
  ],
  phrases: [
    { zh: '{好|hǎo}{久|jiǔ}{不|bú}{见|jiàn}，{你|nǐ}{一点儿|yì diǎnr}{都|dōu}{没|méi}{变|biàn}！', hu: 'De rég láttalak, semmit sem változtál!' },
    { zh: '{还|hái}{是|shì}{老样子|lǎo yàng·zi}。', hu: 'Minden a régi.' },
    { zh: '{我|wǒ}{这|zhè}{就|jiù}{去|qù}。', hu: 'Máris megyek.' },
    { zh: '{下|xià}{次|cì}{来|lái}，{一定|yí dìng}{提前|tí qián}{告诉|gào·su}{我们|wǒ·men}！', hu: 'Ha legközelebb jössz, feltétlenül szólj előre!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{恨不得|hèn·bu·de}', pinyin: 'hènbude', hu: 'legszívesebben (túlzó vágy)' },
        { zh: '{犹如|yóu rú}', pinyin: 'yóurú', hu: 'olyan, mint (irodalmi)' },
        { zh: '{不愧|bú kuì}', pinyin: 'búkuì', hu: 'méltó a nevére' },
        { zh: '{眼看|yǎn kàn}', pinyin: 'yǎnkàn', hu: 'mindjárt, szemlátomást' },
        { zh: '{索性|suǒ xìng}', pinyin: 'suǒxìng', hu: 'akkor már inkább, egyszerűen' },
        { zh: '{四合院|sì hé yuàn}', pinyin: 'sìhéyuàn', hu: 'hagyományos pekingi udvarház' },
        { zh: '{改签|gǎi qiān}', pinyin: 'gǎiqiān', hu: 'átfoglalja a jegyet' },
        { zh: '{收拾|shōu·shi}', pinyin: 'shōushi', hu: 'összepakol, rendet rak' },
        { zh: '{冠军|guàn jūn}', pinyin: 'guànjūn', hu: 'bajnok' },
        { zh: '{奇迹|qí jì}', pinyin: 'qíjì', hu: 'csoda' },
        { zh: '{重逢|chóng féng}', pinyin: 'chóngféng', hu: 'viszontlátás; újra találkozik' },
        { zh: '{老样子|lǎo yàng·zi}', pinyin: 'lǎoyàngzi', hu: 'a régi, a megszokott' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{叙旧|xù jiù}', pinyin: 'xùjiù', hu: 'régi időkről beszélget' },
        { zh: '{干脆|gān cuì}', pinyin: 'gāncuì', hu: 'inkább rögtön; egyenes, határozott' },
        { zh: '{炸酱面|zhá jiàng miàn}', pinyin: 'zhájiàngmiàn', hu: 'pekingi szójapasztás tészta' },
        { zh: '{怀念|huái niàn}', pinyin: 'huáiniàn', hu: 'visszavágyik, nosztalgiával gondol rá' }
      ] }
  ],
  culture: [
    { title: 'Ki hol lakott az udvarházban?', text: 'A hutongokról már olvastál (HSK 2 8. lecke). A {四合院|sìhéyuàn} belül is szigorú rendet követett. Az udvart négy épület fogja közre. Az északi, délre néző főépület ({正房|zhèngfáng}) kapja a legtöbb napfényt, ezért hagyományosan a család idősei laktak ott, a fiatalabbak pedig a keleti és a nyugati szárnyban. Ma sok udvarházban étterem, teaház vagy kis szálloda működik.' },
    { title: 'Barát a messzeségből', text: 'Konfuciusz beszélgetéseinek elején áll a híres mondat: {有朋自远方来，不亦乐乎|yǒu péng zì yuǎnfāng lái, bú yì lè hū}？ — „Ha barát érkezik a messzeségből, hát nem öröm az?" Ma is ezzel köszöntik a távolról jött vendéget. A HSK 6 6. leckében tanult {亦|yì} („is") itt a régi nyelvben látható.' }
  ],
  reading: {
    title: '{胡同|hú tòng}{里|li}{的|de}{重逢|chóng féng}', titleHu: 'Viszontlátás a hutongban',
    text: [
      { zh: '{会议|huì yì}{结束|jié shù}{的|de}{当天|dàng tiān}{晚上|wǎn·shang}，{安娜|Ān·nà}{去|qù}{见|jiàn}{了|le}{大学|dà xué}{时代|shí dài}{的|de}{老|lǎo}{朋友|péng·you}{刘芳|Liú Fāng}{和|hé}{王明|Wáng Míng}。', hu: 'Még az értekezlet estéjén Anna találkozott egyetemi éveinek régi barátaival, Liu Fanggal és Wang Minggel.' },
      { zh: '{他们|tā·men}{约|yuē}{在|zài}{一|yì}{条|tiáo}{老|lǎo}{胡同|hú tòng}{里|li}，{那里|nà·li}{安静|ān jìng}{得|de}{犹如|yóu rú}{另|lìng}{一|yí}{个|ge}{世界|shì jiè}。', hu: 'Egy régi hutongban beszéltek meg találkozót, ahol olyan csend volt, mint egy másik világban.' },
      { zh: '{王明|Wáng Míng}{点|diǎn}{的|de}{每|měi}{道|dào}{菜|cài}{都|dōu}{很|hěn}{好吃|hǎo chī}，{安娜|Ān·nà}{说|shuō}{他|tā}{不愧|bú kuì}{是|shì}{北京|Běi·jīng}{通|tōng}。', hu: 'Wang Ming minden fogást remekül választott; Anna azt mondta, hiába, ő Peking igazi szakértője.', par: true },
      { zh: '{眼看|yǎn kàn}{就|jiù}{要|yào}{分别|fēn bié}{了|le}，{安娜|Ān·nà}{舍不得|shě·bu·de}{走|zǒu}，{索性|suǒ xìng}{改签|gǎi qiān}{了|le}{机票|jī piào}，{多|duō}{住|zhù}{了|le}{一|yì}{天|tiān}。', hu: 'Már majdnem elbúcsúztak, de Anna nem akart elválni tőlük, ezért inkább átfoglalta a repülőjegyét, és maradt még egy napot.' },
      { zh: '{在|zài}{回|huí}{家|jiā}{的|de}{飞机|fēi jī}{上|shang}，{她|tā}{写|xiě}{道|dào}：“{那|nà}{天|tiān}{晚上|wǎn·shang}，{我|wǒ}{真|zhēn}{恨不得|hèn·bu·de}{让|ràng}{时间|shí jiān}{停|tíng}{下来|xià·lai}。”', hu: 'A hazafelé tartó repülőn ezt írta: „Azon az estén legszívesebben megállítottam volna az időt."', par: true }
    ],
    words: [ { zh: '{当天|dàng tiān}', hu: 'aznap, még ugyanazon a napon' }, { zh: '{北京通|Běi jīng tōng}', hu: 'Peking jó ismerője' }, { zh: '{写道|xiě dào}', hu: 'ezt írta: …' } ],
    questions: [
      { q: 'Mikor találkozott Anna a barátaival?', a: 'még az értekezlet estéjén', wrong: ['egy héttel az értekezlet előtt', 'a repülőn', 'másnap reggel'], why: '{会议结束的当天晚上|huìyì jiéshù de dàngtiān wǎnshang}.' },
      { q: 'Milyen volt a hely, ahol találkoztak?', a: 'csendes, akár egy másik világ', wrong: ['zajos és zsúfolt', 'egy modern bevásárlóközpont', 'egy repülőtéri étterem'], why: '{安静得犹如另一个世界|ānjìng de yóurú lìng yí ge shìjiè}.' },
      { q: 'Miért nevezte Anna Peking szakértőjének Wang Minget?', a: 'mert minden fogást jól választott', wrong: ['mert taxisofőr', 'mert könyvet írt a városról', 'mert ő tervezte az éttermet'], why: '{点的每道菜都很好吃|diǎn de měi dào cài dōu hěn hǎochī}.' },
      { q: 'Mit tett Anna a búcsú előtt?', a: 'átfoglalta a repülőjegyét', wrong: ['elveszítette a repülőjegyét', 'azonnal kiment a reptérre', 'lakást bérelt'], why: '{索性改签了机票|suǒxìng gǎiqiān le jīpiào}.' }
    ]
  },
  quiz: [
    { q: '„Legszívesebben azonnal mindenkinek elmondaná a jó hírt."', a: '{他|tā}{恨不得|hèn·bu·de}{马上|mǎ shàng}{把|bǎ}{好|hǎo}{消息|xiāo·xi}{告诉|gào·su}{所有|suǒ yǒu}{人|rén}。', wrong: ['{他|tā}{马上|mǎ shàng}{把|bǎ}{恨不得|hèn·bu·de}{好|hǎo}{消息|xiāo·xi}{告诉|gào·su}{所有|suǒ yǒu}{人|rén}。', '{恨不得|hèn·bu·de}{把|bǎ}{他|tā}{好|hǎo}{消息|xiāo·xi}{马上|mǎ shàng}{告诉|gào·su}{所有|suǒ yǒu}{人|rén}。', '{他|tā}{把|bǎ}{好|hǎo}{消息|xiāo·xi}{告诉|gào·su}{所有|suǒ yǒu}{人|rén}{恨不得|hèn·bu·de}{马上|mǎ shàng}。'], why: 'A + {恨不得|hènbude} + {马上|mǎshàng} + ige.', point: 1 },
    { q: 'Milyen kívánsághoz illik a {恨不得|hènbude}?', a: 'túlzó, lehetetlen vágyhoz', wrong: ['hétköznapi tervhez', 'udvarias kéréshez', 'szabályhoz, tilalomhoz'], why: 'Pl. {恨不得一天有四十八个小时|hènbude yì tiān yǒu sìshíbā ge xiǎoshí} „bárcsak negyvennyolc órából állna egy nap".', point: 1 },
    { q: '„Az éjszakai város olyan, akár a fények tengere."', a: '{夜晚|yè wǎn}{的|de}{城市|chéng shì}{犹如|yóu rú}{一|yí}{片|piàn}{灯海|dēng hǎi}。', wrong: ['{夜晚|yè wǎn}{的|de}{犹如|yóu rú}{一|yí}{片|piàn}{城市|chéng shì}{灯海|dēng hǎi}。', '{夜晚|yè wǎn}{的|de}{城市|chéng shì}{一|yí}{片|piàn}{灯海|dēng hǎi}{犹如|yóu rú}。', '{夜晚|yè wǎn}{犹如|yóu rú}{的|de}{城市|chéng shì}{一|yí}{片|piàn}{灯海|dēng hǎi}。'], why: 'A + {犹如|yóurú} + B.', point: 2 },
    { q: 'Melyik szó rokona a {犹如|yóurú}?', a: '{仿佛|fǎngfú}', wrong: ['{果然|guǒrán}', '{始终|shǐzhōng}', '{尽量|jǐnliàng}'], why: 'Mindkettő hasonlít: „mintha, olyan, mint".', point: 2 },
    { q: '„Hiába, bajnok — micsoda tempóban fut!"', a: '{他|tā}{不愧|bú kuì}{是|shì}{冠军|guàn jūn}，{跑|pǎo}{得|de}{真|zhēn}{快|kuài}！', wrong: ['{他|tā}{是|shì}{不愧|bú kuì}{冠军|guàn jūn}，{跑|pǎo}{得|de}{真|zhēn}{快|kuài}！', '{他|tā}{是|shì}{冠军|guàn jūn}{不愧|bú kuì}，{跑|pǎo}{得|de}{真|zhēn}{快|kuài}！', '{他|tā}{不愧|bú kuì}{跑|pǎo}{得|de}{是|shì}{冠军|guàn jūn}{真|zhēn}{快|kuài}！'], why: 'A + {不愧是|búkuì shì} + elismerő főnév.', point: 3 },
    { q: 'Mit fejez ki a {不愧|búkuì}?', a: 'elismerést', wrong: ['csalódottságot', 'szégyent', 'bizonytalanságot'], why: 'Szó szerint „nem kell szégyenkeznie": tényleg rászolgál a nevére.', point: 3 },
    { q: '„Mindjárt esni fog."', a: '{眼看|yǎn kàn}{就|jiù}{要|yào}{下|xià}{雨|yǔ}{了|le}。', wrong: ['{就|jiù}{要|yào}{眼看|yǎn kàn}{了|le}{下|xià}{雨|yǔ}。', '{下|xià}{雨|yǔ}{就|jiù}{要|yào}{眼看|yǎn kàn}{了|le}。', '{眼看|yǎn kàn}{下|xià}{雨|yǔ}{就|jiù}{了|le}{要|yào}。'], why: '{眼看|yǎnkàn} + {就要|jiù yào} … {了|le}.', point: 4 },
    { q: 'Mit jelent: {眼看就十点了|yǎnkàn jiù shí diǎn le}', a: 'Mindjárt tíz óra.', wrong: ['Már rég elmúlt tíz.', 'Tízkor láttam.', 'Pontosan tíz perce.'], why: 'A {眼看|yǎnkàn} a közeledő időpontot jelzi.', point: 4 },
    { q: '„Ha már nem tudott elaludni, inkább felkelt olvasni."', a: '{既然|jì rán}{睡|shuì}{不|bu}{着|zháo}，{他|tā}{索性|suǒ xìng}{起来|qǐ·lai}{看|kàn}{书|shū}。', wrong: ['{既然|jì rán}{睡|shuì}{不|bu}{着|zháo}，{他|tā}{起来|qǐ·lai}{看|kàn}{书|shū}{索性|suǒ xìng}。', '{索性|suǒ xìng}{既然|jì rán}{睡|shuì}{不|bu}{着|zháo}，{他|tā}{看|kàn}{书|shū}{起来|qǐ·lai}。', '{既然|jì rán}{索性|suǒ xìng}{睡|shuì}{不|bu}{着|zháo}，{起来|qǐ·lai}{他|tā}{看|kàn}{书|shū}。'], why: 'Ok, A + {索性|suǒxìng} + határozott lépés.', point: 5 },
    { q: 'Melyik beszélt nyelvi szó jelenti ugyanezt: {索性|suǒxìng}?', a: '{干脆|gāncuì}', wrong: ['{恐怕|kǒngpà}', '{差点儿|chàdiǎnr}', '{偶尔|ǒu\'ěr}'], why: 'Mindkettő hirtelen, határozott döntést vezet be.', point: 5 },
    { q: 'Mit jelent a {改签|gǎiqiān}?', a: 'átfoglalja a jegyet', wrong: ['aláírja a szerződést', 'lemondja az állását', 'átöltözik'], why: '{改|gǎi} „megváltoztat": a megvett jegyet másik időpontra íratja át.' },
    { q: 'Mit jelent a {四合院|sìhéyuàn}?', a: 'hagyományos udvarház', wrong: ['négysávos út', 'egyetemi kollégium', 'bevásárlóközpont'], why: 'Négy épület fog közre egy belső udvart.' },
    { q: 'Mit jelent: {我这就去|wǒ zhè jiù qù}', a: 'Máris megyek.', wrong: ['Ide jöttem.', 'Nem megyek sehová.', 'Holnap megyek.'], why: 'A {这就|zhè jiù} azonnali cselekvést ígér.' },
    { q: 'Mit jelent a {重逢|chóngféng}?', a: 'viszontlátás', wrong: ['súlyos szél', 'végső búcsú', 'első találkozás'], why: 'Itt a {重|chóng} „újra", nem zhòng „nehéz".' },
    { q: 'Mivel köszöntik ma is a messziről jött barátot?', a: '{有朋自远方来，不亦乐乎|yǒu péng zì yuǎnfāng lái, bú yì lè hū}？', wrong: ['{身体是革命的本钱|shēntǐ shì gémìng de běnqián}。', '{万事开头难|wànshì kāitóu nán}。', '{时间就是金钱|shíjiān jiù shì jīnqián}。'], why: 'Konfuciusz mondata: „Ha barát érkezik a messzeségből, hát nem öröm az?"' },
    { q: 'Mit jelent: {还是老样子|háishi lǎoyàngzi}', a: 'Minden a régi.', wrong: ['Nagyon megöregedett.', 'Ez egy régi ruha.', 'Teljesen megváltozott.'], why: '{老样子|lǎoyàngzi} „a régi, megszokott állapot".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 11. LECKE — 归功于, 最…莫过于, 时而…时而, …之余, 而已
   ════════════════════════════════════════════════════ */
{
  id: 'l101', no: 101, badge: '11', kicker: 'HSK 6 · 11. lecke', label: 'HSK 6 · 11. lecke',
  title: 'Látogatás Zhang tanárnőnél — mindezt Önnek köszönhetem',
  lead: 'Hálát fejezel ki, és szerényen fogadod: megmondod, kinek az érdeme valami (归功于), minél nincs nagyobb öröm (莫过于), mi váltakozik (时而…时而), mit teszel munka mellett (之余), és kicsinyíted a saját szereped (而已).',
  cando: [
    'Megmondod, kinek vagy minek köszönhető egy siker: 归功于….',
    'Kiemeled a legfontosabbat: 最…的莫过于….',
    'Váltakozó állapotot írsz le: 时而…，时而….',
    'Elmondod, mit csinálsz egy másik tevékenység mellett (工作之余), és szerényen kicsinyítesz (…而已).'
  ],
  intro: [
    'Anna átfoglalta a repülőjegyét, így maradt egy szabad napja Pekingben. Liu Fanggal meglátogatják Zhang tanárnőt, aki egyetemista korában tanította Annát — és aki idén nyugdíjba megy.',
    'Ebben a leckében a hála, a szerénység és az emlékezés nyelvét tanulod. Egyúttal elindul valami: a beszélgetésből egy közös terv születik Budapest és Peking között.'
  ],
  dialogue: {
    title: 'Nézze csak, ki jött!',
    scene: 'Szombat délután, Zhang tanárnő pekingi lakásában. Liu Fang, Zhang tanárnő és Anna.',
    lines: [
      { who: 'Liu Fang', zh: '{张|Zhāng}{老师|lǎo shī}，{您|nín}{看|kàn}{谁|shéi}{来|lái}{了|le}！{王明|Wáng Míng}{临时|lín shí}{有|yǒu}{事|shì}，{让|ràng}{我|wǒ}{替|tì}{他|tā}{向|xiàng}{您|nín}{问好|wèn hǎo}。', hu: 'Tanárnő, nézze csak, ki jött! Wang Mingnek közbejött valami, megkért, hogy adjam át az üdvözletét.' },
      { who: 'Zhang tanárnő', zh: '{安娜|Ān·nà}！{快|kuài}{进来|jìn·lai}！{最|zuì}{让|ràng}{我|wǒ}{高兴|gāo xìng}{的|de}{事|shì}，{莫过于|mò guò yú}{以前|yǐ qián}{的|de}{学生|xué·sheng}{回来|huí·lai}{看|kàn}{我|wǒ}。', hu: 'Anna! Gyere be gyorsan! Nincs nagyobb örömöm, mint amikor egy régi tanítványom visszajön hozzám.' },
      { who: 'Anna', zh: '{张|Zhāng}{老师|lǎo shī}，{您|nín}{还|hái}{是|shì}{那么|nà·me}{有|yǒu}{精神|jīng·shen}！{我|wǒ}{能|néng}{有|yǒu}{今天|jīn tiān}，{都|dōu}{要|yào}{归功于|guī gōng yú}{您|nín}{当年|dāng nián}{的|de}{鼓励|gǔ lì}。', hu: 'Tanárnő, Ön ugyanolyan energikus, mint régen! Hogy idáig jutottam, azt mind az Ön akkori bátorításának köszönhetem.' },
      { who: 'Zhang tanárnő', zh: '{哪里|nǎ·li}，{我|wǒ}{只|zhǐ}{是|shì}{带|dài}{你|nǐ}{入|rù}{了|le}{门|mén}{而已|ér yǐ}，{后面|hòu·miàn}{的|de}{路|lù}{都|dōu}{是|shì}{你|nǐ}{自己|zì jǐ}{走|zǒu}{的|de}。', hu: 'Ugyan, én csupán a kapun vezettelek be; az utána következő utat mind magad jártad végig.' },
      { who: 'Liu Fang', zh: '{张|Zhāng}{老师|lǎo shī}{今年|jīn nián}{就|jiù}{要|yào}{退休|tuì xiū}{了|le}，{可是|kě·shì}{一点儿|yì diǎnr}{也|yě}{不|bù}{闲|xián}：{教|jiāo}{课|kè}{之余|zhī yú}，{还|hái}{在|zài}{编|biān}{一|yì}{本|běn}{汉语|Hàn yǔ}{教材|jiào cái}。', hu: 'A tanárnő idén nyugdíjba megy, de egy percre sem áll meg: a tanítás mellett még egy kínai tankönyvet is szerkeszt.' },
      { who: 'Zhang tanárnő', zh: '{编|biān}{教材|jiào cái}{的|de}{时候|shí·hou}，{我|wǒ}{常|cháng}{翻看|fān kàn}{你们|nǐ·men}{当年|dāng nián}{的|de}{作文|zuò wén}，{时而|shí ér}{大|dà}{笑|xiào}，{时而|shí ér}{感动|gǎn dòng}{得|de}{想|xiǎng}{哭|kū}。{要是|yào·shi}{有|yǒu}{更|gèng}{多|duō}{像|xiàng}{你|nǐ}{这样|zhè yàng}{的|de}{学生|xué·sheng}{来|lái}{北京|Běi·jīng}，{该|gāi}{多|duō}{好|hǎo}{啊|a}！', hu: 'Szerkesztés közben gyakran lapozgatom a régi fogalmazásaitokat; hol nagyokat nevetek, hol sírni tudnék a meghatottságtól. De jó lenne, ha több olyan diák jönne Pekingbe, mint te!' },
      { who: 'Anna', zh: '{我|wǒ}{正|zhèng}{想|xiǎng}{跟|gēn}{您|nín}{商量|shāng·liang}{这|zhè}{件|jiàn}{事|shì}{呢|ne}！{布达佩斯|Bù dá pèi sī}{的|de}{李|Lǐ}{教授|jiào shòu}{有|yǒu}{一|yì}{批|pī}{学生|xué·sheng}，{很|hěn}{想|xiǎng}{来|lái}{北京|Běi·jīng}{交流|jiāo liú}。', hu: 'Éppen erről szerettem volna beszélni Önnel! A budapesti Li professzornak van egy csapat diákja, akik nagyon szeretnének cserelátogatásra Pekingbe jönni.' },
      { who: 'Zhang tanárnő', zh: '{真|zhēn}{的|de}？{快|kuài}{坐|zuò}{下|xià}，{我们|wǒ·men}{慢慢|màn màn}{聊|liáo}！', hu: 'Tényleg? Ülj le gyorsan, beszéljük meg szépen, nyugodtan!' }
    ],
    notes: [
      'A {我能有今天|wǒ néng yǒu jīntiān} szó szerint „hogy nekem ilyen mai napom lehet": kész fordulat arra, hogy valaki idáig jutott az életben.',
      'A {入门|rùmén} „belép a kapun", vagyis elsajátítja az alapokat. Szétválasztható ige: {带你入了门|dài nǐ rù le mén}.',
      'A {该多好啊|gāi duō hǎo a} „milyen jó is lenne" egy {要是|yàoshi} kezdetű, vágyakozó mondat szokásos lezárása.'
    ]
  },
  points: [
    {
      title: '{归功于|guīgōngyú}', sub: 'valakinek az érdeme, valaminek köszönhető',
      pattern: 'eredmény + ({要|yào} / {应该|yīng gāi}) + {归功于|guī gōng yú} + személy / ok',
      body: 'A {归功于|guīgōngyú} megnevezi, <b>kinek vagy minek az érdeme</b> egy siker: {归|guī} „tartozik valahová", {功|gōng} „érdem", {于|yú} „-hoz, -nak". Az alany maga az <b>eredmény</b>, a {归功于|guīgōngyú} után pedig az áll, akit vagy amit a dicséret illet.',
      more: [
        'Ha azt akarod mondani, hogy <b>valaki kinek tulajdonítja</b> a sikert, a {把|bǎ} szerkezet segít: {他把成绩归功于父母|tā bǎ chéngjì guīgōngyú fùmǔ} „a sikerét a szüleinek tulajdonítja".',
        'Csak jó dologra való. Kudarcnál, hibánál a párja a {归咎于|guījiùyú} „valakinek a rovására ír, hibáztat": {把失败归咎于天气|bǎ shībài guījiùyú tiānqì} „az időjárást okolja a kudarcért".'
      ],
      examples: [
        { zh: '{这|zhè}{次|cì}{成功|chéng gōng}{应该|yīng gāi}{归功于|guī gōng yú}{整个|zhěng gè}{团队|tuán duì}{的|de}{努力|nǔ lì}。', hu: 'Ez a siker az egész csapat erőfeszítésének köszönhető.' },
        { zh: '{他|tā}{把|bǎ}{自己|zì jǐ}{的|de}{进步|jìn bù}{归功于|guī gōng yú}{老师|lǎo shī}{的|de}{耐心|nài xīn}。', hu: 'A fejlődését a tanára türelmének tulajdonítja.' },
        { zh: '{比赛|bǐ sài}{赢|yíng}{了|le}，{教练|jiào liàn}{说|shuō}{这|zhè}{要|yào}{归功于|guī gōng yú}{每|měi}{一|yí}{位|wèi}{队员|duì yuán}。', hu: 'Megnyerték a meccset, és az edző szerint ez minden egyes játékos érdeme.' }
      ],
      mistakes: [
        { bad: '{这|zhè}{次|cì}{失败|shī bài}{要|yào}{归功于|guī gōng yú}{天气|tiān qì}。', good: '{他|tā}{把|bǎ}{这|zhè}{次|cì}{失败|shī bài}{归咎于|guī jiù yú}{天气|tiān qì}。', why: 'A {功|gōng} „érdem": a {归功于|guīgōngyú} csak sikerhez illik, kudarcnál a {归咎于|guījiùyú} kell.' }
      ]
    },
    {
      title: '{最|zuì} … {莫过于|mòguòyú}', sub: 'semmi sem …-bb, mint',
      pattern: '{最|zuì} + melléknév / ige + {的|de} ({事|shì}) + {莫过于|mò guò yú} + a „győztes"',
      body: 'A {莫过于|mòguòyú} írottabb, nyomatékos <b>felsőfok</b>: {莫|mò} „semmi sem", {过|guò} „túlszárnyal", {于|yú} „-nál". Szó szerint: „ami a leg…, azt semmi sem múlja felül". Elöl áll a szempont {最|zuì}…{的|de} szerkezettel, a végén pedig az, ami minden másnál inkább ilyen.',
      more: [
        'Hétköznapi párja az egyszerű {最…的是|zuì … de shì}: {最重要的是坚持|zuì zhòngyào de shì jiānchí}. A {莫过于|mòguòyú} ünnepélyesebb, ezért beszédekben, írásban, meghatott pillanatokban gyakori.',
        'Utána állhat főnév ({莫过于健康|mòguòyú jiànkāng}) vagy egész mondat ({莫过于全家人在一起|mòguòyú quán jiārén zài yìqǐ}) is.'
      ],
      examples: [
        { zh: '{对|duì}{我|wǒ}{来说|lái shuō}，{最|zuì}{大|dà}{的|de}{幸福|xìng fú}{莫过于|mò guò yú}{全|quán}{家人|jiā rén}{坐|zuò}{在|zài}{一起|yì qǐ}{吃|chī}{饭|fàn}。', hu: 'Számomra nincs nagyobb boldogság, mint amikor az egész család együtt ül az asztalnál.' },
        { zh: '{最|zuì}{让|ràng}{人|rén}{头疼|tóu téng}{的|de}{莫过于|mò guò yú}{临时|lín shí}{改|gǎi}{计划|jì huà}。', hu: 'Semmi sem bosszantóbb, mint amikor az utolsó pillanatban változik a terv.' },
        { zh: '{学|xué}{外语|wài yǔ}，{最|zuì}{重要|zhòng yào}{的|de}{莫过于|mò guò yú}{坚持|jiān chí}。', hu: 'A nyelvtanulásban semmi sem fontosabb a kitartásnál.' }
      ],
      mistakes: [
        { bad: '{重要|zhòng yào}{的|de}{莫过于|mò guò yú}{坚持|jiān chí}。', good: '{最|zuì}{重要|zhòng yào}{的|de}{莫过于|mò guò yú}{坚持|jiān chí}。', why: 'A szempont elé kell a {最|zuì}: a {莫过于|mòguòyú} a „leg…"-et nevezi meg.' }
      ]
    },
    {
      title: '{时而|shí\'ér} … {时而|shí\'ér} …', sub: 'hol …, hol …',
      pattern: 'A + {时而|shí ér} + állapot 1，{时而|shí ér} + állapot 2',
      body: 'A megkettőzött {时而|shí\'ér} két állapot vagy cselekvés <b>váltakozását</b> írja le: „hol ez, hol az". Írott, leíró stílusú szó; elbeszélésben, időjárásról, hangokról, hangulatról gyakori.',
      more: [
        'A két tag rövid és hasonló felépítésű, sokszor ellentétes: {时而高，时而低|shí\'ér gāo, shí\'ér dī}. Az alany általában közös, és csak egyszer, az elején áll.',
        'Ne keverd össze a {时不时|shíbùshí} szóval (HSK 6 8. lecke): az egyetlen dolog ismétlődését jelenti („időnként"), a {时而|shí\'ér} … {时而|shí\'ér} pedig két dolog váltakozását.'
      ],
      examples: [
        { zh: '{山|shān}{里|li}{的|de}{天气|tiān qì}{时而|shí ér}{出|chū}{太阳|tài·yáng}，{时而|shí ér}{下|xià}{雨|yǔ}，{出|chū}{门|mén}{别|bié}{忘|wàng}{了|le}{带|dài}{伞|sǎn}。', hu: 'A hegyekben hol süt a nap, hol esik; ha elindulsz, ne felejts el esernyőt vinni.' },
        { zh: '{她|tā}{时而|shí ér}{看看|kàn·kan}{手表|shǒu biǎo}，{时而|shí ér}{望望|wàng·wang}{门口|mén kǒu}，{好像|hǎo xiàng}{在|zài}{等|děng}{人|rén}。', hu: 'Hol az óráját nézi, hol az ajtó felé pillant, mintha várna valakit.' },
        { zh: '{电话|diàn huà}{里|li}{的|de}{声音|shēng yīn}{时而|shí ér}{清楚|qīng·chu}，{时而|shí ér}{模糊|mó·hu}。', hu: 'A telefonban a hang hol tiszta, hol elmosódott.' }
      ]
    },
    {
      title: '… {之余|zhīyú}', sub: '… mellett, a fennmaradó időben',
      pattern: '{工作|gōng zuò} / {学习|xué xí} / {高兴|gāo xìng} + {之余|zhī yú}，+ mondat',
      body: 'A {余|yú} „maradék": a {工作之余|gōngzuò zhīyú} szó szerint „a munka maradékában", vagyis <b>„munka mellett, szabadidőben"</b>. Két szótagos ige, főnév vagy érzelmet jelentő szó áll előtte. Az egész rendszerint a mondat elejére kerül, de az alany után is állhat: {他工作之余学画画儿|tā gōngzuò zhīyú xué huà huàr}.',
      more: [
        'Érzelem után a jelentése kicsit más: <b>„amellett, hogy …"</b> — {高兴之余|gāoxìng zhīyú} „az öröme mellett", {感动之余|gǎndòng zhīyú} „a meghatottsága mellett". Ilyenkor egy másik érzés vagy gondolat társul az elsőhöz.',
        'A {之|zhī} itt az írott nyelv {的|de}-je, ezért a kettő nem áll egymás mellett.'
      ],
      examples: [
        { zh: '{工作|gōng·zuò}{之余|zhī yú}，{他|tā}{常|cháng}{去|qù}{公园|gōng yuán}{打|dǎ}{太极拳|tài jí quán}。', hu: 'Munka mellett gyakran jár a parkba tajcsizni.' },
        { zh: '{学习|xué xí}{之余|zhī yú}，{她|tā}{还|hái}{在|zài}{一|yì}{家|jiā}{书店|shū diàn}{打工|dǎ gōng}。', hu: 'A tanulás mellett még egy könyvesboltban is dolgozik.' },
        { zh: '{高兴|gāo xìng}{之余|zhī yú}，{他|tā}{也|yě}{有点儿|yǒu diǎnr}{担心|dān xīn}。', hu: 'Az öröme mellett kicsit aggódott is.' }
      ],
      mistakes: [
        { bad: '{工作|gōng·zuò}{的|de}{之余|zhī yú}，{他|tā}{学|xué}{画|huà}{画儿|huàr}。', good: '{工作|gōng·zuò}{之余|zhī yú}，{他|tā}{学|xué}{画|huà}{画儿|huàr}。', why: 'A {之|zhī} maga a birtokos szócska, ezért nem kell elé {的|de}.' }
      ]
    },
    {
      title: '… {而已|éryǐ}', sub: 'csupán, mindössze ennyi',
      pattern: '({只是|zhǐ shì} / {不过是|bú guò shì}) + … + {而已|ér yǐ}',
      body: 'A {而已|éryǐ} a mondat <b>legvégén</b> áll, és kicsinyít: <b>„csupán, mindössze ennyi"</b>. Rendszerint van előtte egy korlátozó szó: {只是|zhǐshì}, {不过是|búguò shì}, {就是|jiùshì}, vagy a {只不过|zhǐbúguò} (HSK 5 10. lecke).',
      more: [
        'Szerény válasz dicséretre: {我只是运气好而已|wǒ zhǐshì yùnqì hǎo éryǐ} „csak szerencsém volt". Megnyugtatásra is jó: {小问题而已|xiǎo wèntí éryǐ} „csak apróság".',
        'Beszédben ugyanígy használják a {罢了|bàle} szót: {开个玩笑罢了|kāi ge wánxiào bàle} „csak vicceltem". Vigyázz: ha <b>más</b> teljesítményére mondod, könnyen lekicsinylőnek hangzik.'
      ],
      examples: [
        { zh: '{别|bié}{紧张|jǐn zhāng}，{我|wǒ}{只|zhǐ}{是|shì}{开|kāi}{个|ge}{玩笑|wán xiào}{而已|ér yǐ}。', hu: 'Ne izgulj, csak vicceltem.' },
        { zh: '{这|zhè}{不过|bú guò}{是|shì}{个|ge}{小|xiǎo}{问题|wèn·tí}{而已|ér yǐ}，{很|hěn}{快|kuài}{就|jiù}{能|néng}{解决|jiě jué}。', hu: 'Ez csupán apró gond, hamar megoldjuk.' },
        { zh: '{他|tā}{就|jiù}{是|shì}{说说|shuō·shuo}{而已|ér yǐ}，{你|nǐ}{别|bié}{当真|dàng zhēn}。', hu: 'Csak mondja, ennyi az egész — ne vedd komolyan.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{而已|ér yǐ}{开|kāi}{个|ge}{玩笑|wán xiào}。', good: '{我|wǒ}{只|zhǐ}{是|shì}{开|kāi}{个|ge}{玩笑|wán xiào}{而已|ér yǐ}。', why: 'A {而已|éryǐ} nem határozószó: a mondat végén áll, az ige előtt a {只是|zhǐshì} korlátoz.' }
      ]
    }
  ],
  phrases: [
    { zh: '{我|wǒ}{能|néng}{有|yǒu}{今天|jīn tiān}，{多|duō}{亏|kuī}{了|le}{您|nín}。', hu: 'Hogy idáig jutottam, az Önnek köszönhető.' },
    { zh: '{哪里|nǎ·li}，{哪里|nǎ·li}，{您|nín}{过奖|guò jiǎng}{了|le}。', hu: 'Ugyan, ugyan, túloz. (dicséretre)' },
    { zh: '{请|qǐng}{替|tì}{我|wǒ}{向|xiàng}{他|tā}{问好|wèn hǎo}。', hu: 'Kérem, adja át neki az üdvözletemet.' },
    { zh: '{改天|gǎi tiān}{我|wǒ}{再|zài}{来|lái}{看|kàn}{您|nín}。', hu: 'Majd máskor megint meglátogatom.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{归功于|guī gōng yú}', pinyin: 'guīgōngyú', hu: 'valakinek az érdeme, köszönhető valaminek' },
        { zh: '{莫过于|mò guò yú}', pinyin: 'mòguòyú', hu: 'semmi sem inkább, mint' },
        { zh: '{时而|shí ér}', pinyin: 'shí\'ér', hu: 'hol… (hol…)' },
        { zh: '{之余|zhī yú}', pinyin: 'zhīyú', hu: 'mellett, a fennmaradó időben' },
        { zh: '{而已|ér yǐ}', pinyin: 'éryǐ', hu: 'csupán, ennyi az egész' },
        { zh: '{入门|rù mén}', pinyin: 'rùmén', hu: 'elsajátítja az alapokat; bevezetés' },
        { zh: '{教材|jiào cái}', pinyin: 'jiàocái', hu: 'tananyag, tankönyv' },
        { zh: '{编|biān}', pinyin: 'biān', hu: 'szerkeszt, összeállít' },
        { zh: '{作文|zuò wén}', pinyin: 'zuòwén', hu: 'iskolai fogalmazás' },
        { zh: '{耐心|nài xīn}', pinyin: 'nàixīn', hu: 'türelem; türelmes' },
        { zh: '{模糊|mó·hu}', pinyin: 'móhu', hu: 'homályos, elmosódott' },
        { zh: '{当真|dàng zhēn}', pinyin: 'dàngzhēn', hu: 'komolyan vesz' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{罢了|bà·le}', pinyin: 'bàle', hu: 'csak ennyi (beszélt nyelvi)' },
        { zh: '{归咎于|guī jiù yú}', pinyin: 'guījiùyú', hu: 'valakit, valamit okol' },
        { zh: '{感激|gǎn jī}', pinyin: 'gǎnjī', hu: 'hálás; hála' },
        { zh: '{队员|duì yuán}', pinyin: 'duìyuán', hu: 'csapattag, játékos' }
      ] }
  ],
  culture: [
    { title: 'A mester a kapuig vezet', text: 'Zhang tanárnő válasza egy közismert mondásra utal: {师傅领进门，修行在个人|shīfu lǐng jìn mén, xiūxíng zài gèrén} — „a mester bevezet a kapun, a gyakorlás rajtad áll". A tanár megmutatja az alapokat, a többi a tanítvány szorgalmán múlik. Dicséret elhárítására is kiváló.' },
    { title: 'Egy napig tanárod…', text: 'A régi mondás szerint {一日为师，终身为父|yí rì wéi shī, zhōngshēn wéi fù}: „aki egy napig tanárod volt, egész életedre atyád". Ma kevesen veszik szó szerint, de sokan évtizedek múlva is felkeresik egykori tanárukat, főleg ünnepek előtt. Gyümölcs, tea vagy virág illendő ajándék; a megszólítás pedig nyugdíj után is {老师|lǎoshī} marad.' }
  ],
  reading: {
    title: '{张|Zhāng}{老师|lǎo shī}{的|de}{明信片|míng xìn piàn}', titleHu: 'Zhang tanárnő képeslapjai',
    text: [
      { zh: '{张|Zhāng}{老师|lǎo shī}{教|jiāo}{了|le}{三十|sān shí}{多|duō}{年|nián}{汉语|Hàn yǔ}{了|le}，{她|tā}{的|de}{学生|xué·sheng}{来自|lái zì}{世界|shì jiè}{各|gè}{地|dì}。', hu: 'Zhang tanárnő már több mint harminc éve tanít kínait; diákjai a világ minden tájáról jöttek.' },
      { zh: '{她|tā}{家|jiā}{有|yǒu}{一|yí}{面|miàn}{墙|qiáng}，{贴满|tiē mǎn}{了|le}{学生|xué·sheng}{寄来|jì lái}{的|de}{明信片|míng xìn piàn}。', hu: 'Az otthonában van egy fal, amelyet teljesen beborítanak a diákjaitól kapott képeslapok.' },
      { zh: '{教|jiāo}{课|kè}{之余|zhī yú}，{她|tā}{喜欢|xǐ·huan}{一|yì}{张|zhāng}{一|yì}{张|zhāng}{地|de}{看|kàn}，{时而|shí ér}{微笑|wēi xiào}，{时而|shí ér}{感叹|gǎn tàn}{时间|shí jiān}{过|guò}{得|de}{真|zhēn}{快|kuài}。', hu: 'Tanítás mellett szívesen nézegeti őket egyenként: hol elmosolyodik, hol felsóhajt, milyen gyorsan múlik az idő.', par: true },
      { zh: '{学生|xué·sheng}{们|men}{常|cháng}{把|bǎ}{自己|zì jǐ}{的|de}{进步|jìn bù}{归功于|guī gōng yú}{她|tā}，{她|tā}{却|què}{说|shuō}：“{我|wǒ}{只|zhǐ}{是|shì}{喜欢|xǐ·huan}{教|jiāo}{书|shū}{而已|ér yǐ}。”', hu: 'A diákok gyakran neki tulajdonítják a fejlődésüket, ő azonban ezt feleli: „Én csupán szeretek tanítani."' },
      { zh: '{对|duì}{她|tā}{来说|lái shuō}，{最|zuì}{大|dà}{的|de}{幸福|xìng fú}{莫过于|mò guò yú}{听到|tīng dào}{学生|xué·sheng}{说|shuō}：“{老师|lǎo shī}，{我|wǒ}{终于|zhōng yú}{懂|dǒng}{了|le}！”', hu: 'Számára nincs nagyobb boldogság, mint amikor egy diák azt mondja: „Tanárnő, végre megértettem!"', par: true }
    ],
    words: [ { zh: '{来自|lái zì}', hu: 'valahonnan származik' }, { zh: '{贴满|tiē mǎn}', hu: 'teleragaszt' }, { zh: '{明信片|míng xìn piàn}', hu: 'képeslap' }, { zh: '{微笑|wēi xiào}', hu: 'mosolyog' } ],
    questions: [
      { q: 'Mióta tanít Zhang tanárnő?', a: 'több mint harminc éve', wrong: ['pontosan három éve', 'idén kezdte', 'több mint ötven éve'], why: '{教了三十多年汉语了|jiāo le sānshí duō nián Hànyǔ le}.' },
      { q: 'Mi borítja az egyik falat a lakásában?', a: 'a diákjai képeslapjai', wrong: ['oklevelek', 'térképek', 'családi fényképek'], why: '{贴满了学生寄来的明信片|tiēmǎn le xuésheng jìlái de míngxìnpiàn}.' },
      { q: 'Hogyan nézegeti a képeslapokat?', a: 'hol mosolyog, hol felsóhajt', wrong: ['mindig sír', 'gyorsan átlapozza őket', 'hangosan felolvassa őket'], why: '{时而微笑，时而感叹|shí\'ér wēixiào, shí\'ér gǎntàn}.' },
      { q: 'Mi számára a legnagyobb boldogság?', a: 'ha egy diák végre megért valamit', wrong: ['ha drága ajándékot kap', 'ha rövid az óra', 'ha külföldre utazhat'], why: '{莫过于听到学生说：“老师，我终于懂了！”|mòguòyú tīngdào xuésheng shuō: „Lǎoshī, wǒ zhōngyú dǒng le!"}' }
    ]
  },
  quiz: [
    { q: '„Ez a siker az egész csapat erőfeszítésének köszönhető."', a: '{这|zhè}{次|cì}{成功|chéng gōng}{应该|yīng gāi}{归功于|guī gōng yú}{整个|zhěng gè}{团队|tuán duì}{的|de}{努力|nǔ lì}。', wrong: ['{整个|zhěng gè}{团队|tuán duì}{的|de}{努力|nǔ lì}{应该|yīng gāi}{归功于|guī gōng yú}{这|zhè}{次|cì}{成功|chéng gōng}。', '{这|zhè}{次|cì}{成功|chéng gōng}{整个|zhěng gè}{团队|tuán duì}{的|de}{努力|nǔ lì}{归功于|guī gōng yú}{应该|yīng gāi}。', '{归功于|guī gōng yú}{这|zhè}{次|cì}{成功|chéng gōng}{应该|yīng gāi}{整个|zhěng gè}{团队|tuán duì}{的|de}{努力|nǔ lì}。'], why: 'Eredmény + {归功于|guīgōngyú} + akinek vagy aminek az érdeme.', point: 1 },
    { q: 'Mikor mondunk {归功于|guīgōngyú} helyett {归咎于|guījiùyú}-t?', a: 'ha kudarcért okolunk valamit', wrong: ['ha a siker nagyon nagy', 'ha önmagunkról beszélünk', 'ha a jövőről van szó'], why: '{功|gōng} „érdem", {咎|jiù} „hiba, vétek".', point: 1 },
    { q: '„A nyelvtanulásban semmi sem fontosabb a kitartásnál."', a: '{学|xué}{外语|wài yǔ}，{最|zuì}{重要|zhòng yào}{的|de}{莫过于|mò guò yú}{坚持|jiān chí}。', wrong: ['{学|xué}{外语|wài yǔ}，{莫过于|mò guò yú}{最|zuì}{重要|zhòng yào}{的|de}{坚持|jiān chí}。', '{学|xué}{外语|wài yǔ}，{坚持|jiān chí}{莫过于|mò guò yú}{重要|zhòng yào}{的|de}{最|zuì}。', '{学|xué}{外语|wài yǔ}，{最|zuì}{莫过于|mò guò yú}{重要|zhòng yào}{坚持|jiān chí}{的|de}。'], why: '{最|zuì} + melléknév + {的|de} + {莫过于|mòguòyú} + a „győztes".', point: 2 },
    { q: 'Mit fejez ki a {最…莫过于|zuì … mòguòyú}?', a: 'nyomatékos felsőfokot', wrong: ['kételyt', 'két dolog egyenlőségét', 'udvarias kérést'], why: 'Szó szerint: „semmi sem múlja felül".', point: 2 },
    { q: '„A telefonban a hang hol tiszta, hol elmosódott."', a: '{电话|diàn huà}{里|li}{的|de}{声音|shēng yīn}{时而|shí ér}{清楚|qīng·chu}，{时而|shí ér}{模糊|mó·hu}。', wrong: ['{时而|shí ér}{时而|shí ér}{电话|diàn huà}{里|li}{的|de}{声音|shēng yīn}{清楚|qīng·chu}{模糊|mó·hu}。', '{电话|diàn huà}{里|li}{的|de}{声音|shēng yīn}{清楚|qīng·chu}{时而|shí ér}，{模糊|mó·hu}{时而|shí ér}。', '{电话|diàn huà}{里|li}{时而|shí ér}{的|de}{声音|shēng yīn}{清楚|qīng·chu}{模糊|mó·hu}{时而|shí ér}。'], why: 'A + {时而|shí\'ér} + állapot 1，{时而|shí\'ér} + állapot 2.', point: 3 },
    { q: 'Mi a különbség: {时不时|shíbùshí} és {时而…时而|shí\'ér … shí\'ér}?', a: 'az első ismétlődés, a második váltakozás', wrong: ['az első múlt idejű, a második jövő idejű', 'az első tagadás, a második állítás', 'nincs különbség, bármikor felcserélhetők'], why: '{时不时|shíbùshí} „időnként", {时而…时而|shí\'ér … shí\'ér} „hol…, hol…".', point: 3 },
    { q: '„Munka mellett gyakran jár a parkba tajcsizni."', a: '{工作|gōng·zuò}{之余|zhī yú}，{他|tā}{常|cháng}{去|qù}{公园|gōng yuán}{打|dǎ}{太极拳|tài jí quán}。', wrong: ['{之余|zhī yú}{工作|gōng·zuò}，{他|tā}{常|cháng}{去|qù}{公园|gōng yuán}{打|dǎ}{太极拳|tài jí quán}。', '{他|tā}{常|cháng}{去|qù}{之余|zhī yú}{公园|gōng yuán}{打|dǎ}{太极拳|tài jí quán}{工作|gōng·zuò}。', '{工作|gōng·zuò}{的|de}{之余|zhī yú}，{他|tā}{常|cháng}{去|qù}{公园|gōng yuán}{打|dǎ}{太极拳|tài jí quán}。'], why: 'Tevékenység + {之余|zhīyú}, {的|de} nélkül, az ige előtt.', point: 4 },
    { q: 'Mit jelent: {高兴之余，他也有点儿担心|gāoxìng zhīyú, tā yě yǒudiǎnr dānxīn}', a: 'Az öröme mellett kicsit aggódott is.', wrong: ['Mivel örült, már nem aggódott.', 'Az aggodalma miatt nem örült.', 'Csak szabadidejében volt vidám.'], why: 'Érzelem + {之余|zhīyú}: egy másik érzés társul hozzá.', point: 4 },
    { q: '„Csak vicceltem."', a: '{我|wǒ}{只|zhǐ}{是|shì}{开|kāi}{个|ge}{玩笑|wán xiào}{而已|ér yǐ}。', wrong: ['{我|wǒ}{而已|ér yǐ}{只|zhǐ}{是|shì}{开|kāi}{个|ge}{玩笑|wán xiào}。', '{而已|ér yǐ}{我|wǒ}{开|kāi}{个|ge}{玩笑|wán xiào}{只|zhǐ}{是|shì}。', '{我|wǒ}{只|zhǐ}{是|shì}{而已|ér yǐ}{开|kāi}{个|ge}{玩笑|wán xiào}。'], why: '{只是|zhǐshì} + … + {而已|éryǐ} a mondat végén.', point: 5 },
    { q: 'Mikor lehet sértő a {而已|éryǐ}?', a: 'ha más teljesítményéről mondjuk', wrong: ['ha a saját sikerünkről mondjuk', 'ha megnyugtatunk valakit', 'ha viccelünk'], why: 'Kicsinyít, ezért másra mondva lekicsinylő: „csak ennyi az egész".', point: 5 },
    { q: 'Mit jelent: {我能有今天|wǒ néng yǒu jīntiān}', a: 'hogy idáig jutottam az életben', wrong: ['ma ráérek', 'ma még van időm', 'tegnap jobb volt'], why: 'Kész fordulat hálás visszatekintéskor.' },
    { q: 'Mit jelent a {入门|rùmén}?', a: 'elsajátítja az alapokat', wrong: ['bezárja az ajtót', 'felvételizik', 'költözik'], why: 'Szó szerint „belép a kapun".' },
    { q: 'Mit jelent: {你别当真|nǐ bié dàngzhēn}', a: 'Ne vedd komolyan.', wrong: ['Ne mondd el senkinek.', 'Ne légy lusta.', 'Ne siess annyira.'], why: '{当真|dàngzhēn} „komolyan vesz, valódinak hisz"; a {当|dàng} itt negyedik tónusú.' },
    { q: 'Mit üzen a mondás: {师傅领进门，修行在个人|shīfu lǐng jìn mén, xiūxíng zài gèrén}?', a: 'A tanár elindít, a többi rajtad múlik.', wrong: ['A mestert mindig előre kell engedni.', 'Egyedül nem lehet tanulni.', 'A kapu előtt várni kell.'], why: 'A mester bevezet a kapun, a gyakorlás az emberen magán múlik.' },
    { q: 'Hogyan szólítjuk meg nyugdíjas, egykori tanárunkat?', a: 'továbbra is {老师|lǎoshī}', wrong: ['a keresztnevén', '{同学|tóngxué}', '{师傅|shīfu}'], why: 'A tanári megszólítás nyugdíj után is megmarad: {张老师|Zhāng lǎoshī}.' },
    { q: 'Mit jelent a {编教材|biān jiàocái}?', a: 'tankönyvet szerkeszt', wrong: ['tankönyvet vásárol', 'dolgozatot javít', 'órát tart'], why: '{编|biān} „szerkeszt", {教材|jiàocái} „tananyag, tankönyv".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 12. LECKE — 为…起见, 尚未, 加以 · 予以, 得以, 再…不过了
   ════════════════════════════════════════════════════ */
{
  id: 'l102', no: 102, badge: '12', kicker: 'HSK 6 · 12. lecke', label: 'HSK 6 · 12. lecke',
  title: 'Csereprogram Budapest és Peking között — ennél jobb nem is lehetne',
  lead: 'Közös programot szervezel hivatalos nyelven: óvatosságból döntesz (为…起见), jelzed, mi nincs még kész (尚未), intézkedést jelentesz be (加以, 予以), elmondod, mi vált lehetővé (得以), és lelkesen helyeselsz (再…不过了).',
  cando: [
    'Megindokolsz egy óvatos vagy praktikus döntést: 为保险起见, 为方便起见.',
    'Hivatalosan jelzed, hogy valami még nincs kész: 尚未….',
    'Írott stílusú intézkedést értesz meg és fogalmazol meg: 加以分析, 予以支持.',
    'Elmondod, mi vált végre lehetővé (得以…), és teljes szívvel egyetértesz (再好不过了).'
  ],
  intro: [
    'Zhang tanárnő nappalijában született az ötlet, és néhány hét múlva már terv lett belőle: Li professzor budapesti diákjai ősszel két hetet töltenek Pekingben. Anna videóhíváson egyeztet Zhang tanárnővel, Liu Fanggal és a sanghaji Chen igazgatóval.',
    'Ebben a leckében a szervezés és a közlemények nyelvét tanulod: hogyan jelzi a hivatalos kínai az óvatosságot, a hiányt, a támogatást és az eredményt. A végén te is el tudsz olvasni egy egyetemi felhívást.'
  ],
  dialogue: {
    title: 'Szeptemberben Pekingben!',
    scene: 'Csütörtök délelőtt, videóhívás. Anna Budapesten, Zhang tanárnő és Liu Fang Pekingben, Chen igazgató Sanghajban.',
    lines: [
      { who: 'Anna', zh: '{各位|gè wèi}{好|hǎo}！{李|Lǐ}{教授|jiào shòu}{的|de}{学生|xué·sheng}{报名|bào míng}{非常|fēi cháng}{积极|jī jí}。{不过|bú guò}，{有|yǒu}{几|jǐ}{位|wèi}{同学|tóng xué}{的|de}{签证|qiān zhèng}{尚未|shàng wèi}{办|bàn}{好|hǎo}。', hu: 'Üdvözlök mindenkit! Li professzor diákjai nagyon lelkesen jelentkeznek. Néhányuk vízuma azonban még nincs kész.' },
      { who: 'Chen', zh: '{为|wèi}{保险|bǎo xiǎn}{起见|qǐ jiàn}，{机票|jī piào}{等|děng}{签证|qiān zhèng}{下来|xià·lai}{以后|yǐ hòu}{再|zài}{买|mǎi}{吧|ba}。', hu: 'A biztonság kedvéért a repülőjegyet csak akkor vegyék meg, ha már megvan a vízum.' },
      { who: 'Zhang tanárnő', zh: '{好|hǎo}{的|de}。{日程|rì chéng}{我|wǒ}{会|huì}{根据|gēn jù}{大家|dà·jiā}{的|de}{意见|yì·jiàn}{加以|jiā yǐ}{修改|xiū gǎi}。{陈|Chén}{经理|jīng·lǐ}，{住宿费|zhù sù fèi}{的|de}{问题|wèn·tí}，{公司|gōng sī}{讨论|tǎo lùn}{过|guo}{了|le}{吗|ma}？', hu: 'Rendben. A programot az észrevételeik alapján még átdolgozom. Chen igazgató úr, a szállásköltségről tárgyalt már a cég?' },
      { who: 'Chen', zh: '{讨论|tǎo lùn}{过|guo}{了|le}。{公司|gōng sī}{决定|jué dìng}{对|duì}{这|zhè}{个|ge}{项目|xiàng mù}{予以|yǔ yǐ}{支持|zhī chí}，{住宿费|zhù sù fèi}{由|yóu}{我们|wǒ·men}{承担|chéng dān}。', hu: 'Igen. A cég úgy döntött, hogy támogatja a programot: a szállásköltséget mi álljuk.' },
      { who: 'Zhang tanárnő', zh: '{太|tài}{感谢|gǎn xiè}{了|le}！{有|yǒu}{了|le}{公司|gōng sī}{的|de}{支持|zhī chí}，{这|zhè}{个|ge}{计划|jì huà}{才|cái}{得以|dé yǐ}{实现|shí xiàn}。{这|zhè}{也|yě}{是|shì}{我|wǒ}{退休|tuì xiū}{以前|yǐ qián}{的|de}{最后|zuì hòu}{一|yì}{批|pī}{学生|xué·sheng}，{我|wǒ}{一定|yí dìng}{好好儿|hǎo hāor}{准备|zhǔn bèi}。', hu: 'Nagyon köszönjük! A cég támogatásának köszönhető, hogy a terv megvalósulhat. Ők lesznek a nyugdíjazásom előtti utolsó diákjaim is, alaposan felkészülök.' },
      { who: 'Liu Fang', zh: '{时间|shí jiān}{定|dìng}{在|zài}{九月|jiǔ yuè}{真|zhēn}{好|hǎo}！{九月|jiǔ yuè}{的|de}{北京|Běi·jīng}{不|bù}{冷|lěng}{不|bú}{热|rè}，{再|zài}{舒服|shū·fu}{不过|bú guò}{了|le}。{王明|Wáng Míng}{还|hái}{说|shuō}，{周末|zhōu mò}{他|tā}{带|dài}{大家|dà·jiā}{逛|guàng}{胡同|hú tòng}。', hu: 'De jó, hogy szeptemberre esik! Szeptemberben Pekingben se hideg, se meleg nincs, kellemesebb nem is lehetne. Wang Ming pedig azt mondta, hétvégén elviszi a csapatot hutongokat nézni.' },
      { who: 'Anna', zh: '{那|nà}{就|jiù}{这么|zhè·me}{定|dìng}{了|le}，{九月|jiǔ yuè}{北京|Běi·jīng}{见|jiàn}！', hu: 'Akkor ezt megbeszéltük: szeptemberben, Pekingben!' }
    ],
    notes: [
      'A {签证下来了|qiānzhèng xiàlai le} „megjött a vízum": a {下来|xiàlai} itt azt jelzi, hogy a hivatal „leadta" a jóváhagyott iratot. Hogy egy útra kell-e vízum, az az állampolgárságtól, az út céljától és az éppen érvényes szabálytól függ: indulás előtt mindig nézz utána.',
      'A {由|yóu} + személy + ige (HSK 4 3. lecke) megmondja, kinek a feladata valami: {由我们承担|yóu wǒmen chéngdān} „mi álljuk".',
      'A {不冷不热|bù lěng bú rè} „se hideg, se meleg": {不|bù} + melléknév + {不|bù} + ellentéte — „éppen jó".'
    ]
  },
  points: [
    {
      title: '{为|wèi} … {起见|qǐjiàn}', sub: 'a … kedvéért, … okán',
      pattern: '{为|wèi} + két szótagos szó + {起见|qǐ jiàn}，+ döntés / kérés',
      body: 'A {为|wèi} … {起见|qǐjiàn} <b>megindokol egy döntést vagy kérést</b>: „a … kedvéért". A mondat elején áll, közrefogja a szempontot, utána jön, hogy mit teszünk emiatt. Hivatalos és udvarias, de beszédben is természetes.',
      more: [
        'Középen csak néhány elvont, többnyire két szótagos szó fordul elő: {安全|ānquán} „biztonság", {保险|bǎoxiǎn} „biztosra menés", {方便|fāngbiàn} „kényelem", {谨慎|jǐnshèn} „óvatosság", {公平|gōngpíng} „méltányosság".',
        'A {为了|wèile} (HSK 3 12. lecke) tágabb: utána bármilyen cél, személy vagy hosszabb kifejezés jöhet, és önmagában is teljes. Szempont után a kettő együtt is állhat: {为了安全起见|wèile ānquán qǐjiàn}.'
      ],
      examples: [
        { zh: '{为|wèi}{安全|ān quán}{起见|qǐ jiàn}，{请|qǐng}{大家|dà·jiā}{系|jì}{好|hǎo}{安全带|ān quán dài}。', hu: 'A biztonság érdekében kérjük, mindenki csatolja be az övét.' },
        { zh: '{为|wèi}{方便|fāng biàn}{起见|qǐ jiàn}，{我们|wǒ·men}{建|jiàn}{了|le}{一|yí}{个|ge}{微信|Wēi xìn}{群|qún}。', hu: 'Az egyszerűség kedvéért létrehoztunk egy WeChat-csoportot.' },
        { zh: '{为|wèi}{谨慎|jǐn shèn}{起见|qǐ jiàn}，{他|tā}{又|yòu}{检查|jiǎn chá}{了|le}{一|yí}{遍|biàn}{合同|hé·tong}。', hu: 'Óvatosságból még egyszer átnézte a szerződést.' }
      ],
      mistakes: [
        { bad: '{为|wèi}{我|wǒ}{妈妈|mā·ma}{起见|qǐ jiàn}，{我|wǒ}{学|xué}{做|zuò}{菜|cài}。', good: '{为了|wèi·le}{我|wǒ}{妈妈|mā·ma}，{我|wǒ}{学|xué}{做|zuò}{菜|cài}。', why: 'A {为…起见|wèi … qǐjiàn} közé nem kerülhet személy, csak szempont (biztonság, kényelem…).' }
      ]
    },
    {
      title: '{尚未|shàngwèi}', sub: 'még nem — hivatalosan',
      pattern: 'A + {尚未|shàng wèi} + (két szótagos) ige',
      body: 'A {尚未|shàngwèi} a {还没(有)|hái méi(yǒu)} írott párja: <b>„még nem …, mind ez ideig nem"</b>. {尚|shàng} „még", {未|wèi} „nem" — ugyanaz a {未|wèi}, mint a {从未|cóngwèi} „soha" szóban (HSK 6 2. lecke). Hírekben, közleményekben, hivatalos levélben és szakmai megbeszélésen szokásos.',
      more: [
        'A {尚|shàng} más írott szó elé is kerül: {尚需|shàng xū} „még szükség van rá", {尚可|shàng kě} „még elmegy, elfogadható".',
        'A mondat végére nem kell {呢|ne}: az a beszélt {还没…呢|hái méi … ne} szerkezet része (HSK 2 14. lecke).'
      ],
      examples: [
        { zh: '{比赛|bǐ sài}{结果|jié guǒ}{尚未|shàng wèi}{公布|gōng bù}。', hu: 'A verseny eredményét még nem hirdették ki.' },
        { zh: '{会议|huì yì}{时间|shí jiān}{尚未|shàng wèi}{确定|què dìng}，{请|qǐng}{等|děng}{通知|tōng zhī}。', hu: 'Az értekezlet időpontja még nincs meghatározva, kérjük, várjon az értesítésre.' },
        { zh: '{这|zhè}{个|ge}{问题|wèn·tí}{尚|shàng}{需|xū}{进一步|jìn yí bù}{讨论|tǎo lùn}。', hu: 'Ezt a kérdést még tovább kell tárgyalni.' }
      ],
      mistakes: [
        { bad: '{妈|mā}，{我|wǒ}{尚未|shàng wèi}{吃|chī}{饭|fàn}{呢|ne}！', good: '{妈|mā}，{我|wǒ}{还|hái}{没|méi}{吃|chī}{饭|fàn}{呢|ne}！', why: 'Otthon, családi beszédben a {尚未|shàngwèi} nevetségesen hivatalos.' }
      ]
    },
    {
      title: '{加以|jiāyǐ} · {予以|yǔyǐ}', sub: 'hivatalos „segédigék": elvégez, megad',
      pattern: '{对|duì} + tárgy + {加以|jiā yǐ} / {予以|yǔ yǐ} + két szótagos ige',
      body: 'A hivatalos írott kínai gyakran nem egyszerűen azt mondja, hogy „elemzi" vagy „támogatja", hanem hogy „elemzés alá veszi", „támogatásban részesíti". Ezt végzi a két szó: a <b>{加以|jiāyǐ}</b> valamin elvégzett műveletet vezet be, a <b>{予以|yǔyǐ}</b> pedig azt, amit valaki (hivatal, cég, iskola) <b>ad</b> a másiknak.',
      more: [
        'Utánuk mindig két szótagos ige áll, <b>saját tárgy nélkül</b>. A tárgy előre kerül: {对|duì}, {对于|duìyú} vagy {把|bǎ} vezeti be, vagy a mondat témája lesz.',
        'A mondat a két szó nélkül is helyes volna ({支持这个项目|zhīchí zhège xiàngmù}); a {加以|jiāyǐ} és a {予以|yǔyǐ} a stílust teszi hivatalossá.'
      ],
      tables: [
        { caption: 'Melyik mivel áll gyakran?',
          head: ['Szó', 'Jelentés', 'Gyakori társak'],
          rows: [
            ['{加以|jiāyǐ}', 'műveletet végez rajta', '{加以分析|jiāyǐ fēnxī} elemez · {加以说明|jiāyǐ shuōmíng} megmagyaráz · {加以保护|jiāyǐ bǎohù} védelem alá helyez'],
            ['{予以|yǔyǐ}', 'megad, részesít benne', '{予以支持|yǔyǐ zhīchí} támogat · {予以奖励|yǔyǐ jiǎnglì} jutalmaz · {予以批准|yǔyǐ pīzhǔn} jóváhagy']
          ] }
      ],
      examples: [
        { zh: '{医生|yī shēng}{对|duì}{病人|bìng rén}{的|de}{情况|qíng kuàng}{加以|jiā yǐ}{分析|fēn xī}，{然后|rán hòu}{才|cái}{决定|jué dìng}{治疗|zhì liáo}{方法|fāng fǎ}。', hu: 'Az orvos előbb elemzi a beteg állapotát, és csak azután dönt a kezelés módjáról.' },
        { zh: '{学校|xué xiào}{对|duì}{成绩|chéng jì}{优秀|yōu xiù}{的|de}{学生|xué·sheng}{予以|yǔ yǐ}{奖励|jiǎng lì}。', hu: 'Az iskola jutalomban részesíti a kiváló eredményű diákokat.' },
        { zh: '{对于|duì yú}{您|nín}{的|de}{申请|shēn qǐng}，{我们|wǒ·men}{会|huì}{尽快|jǐn kuài}{予以|yǔ yǐ}{回复|huí fù}。', hu: 'Kérelmére mielőbb választ adunk.' }
      ],
      mistakes: [
        { bad: '{我们|wǒ·men}{要|yào}{加以|jiā yǐ}{分析|fēn xī}{问题|wèn·tí}。', good: '{我们|wǒ·men}{要|yào}{对|duì}{问题|wèn·tí}{加以|jiā yǐ}{分析|fēn xī}。', why: 'A {加以|jiāyǐ} utáni ige mögé nem kerülhet tárgy: a {对|duì} hozza előre.' }
      ]
    },
    {
      title: '{得以|déyǐ}', sub: 'sikerül, lehetővé válik',
      pattern: 'kedvező feltétel，A + ({才|cái} / {终于|zhōng yú}) + {得以|dé yǐ} + ige',
      body: 'A {得以|déyǐ} írott szó: <b>„(valaminek köszönhetően) sikerül, lehetővé válik"</b>. Előtte ott a kedvező körülmény — segítség, támogatás, erőfeszítés —, utána az, ami ennek köszönhetően megvalósul. A {能|néng}-nél több: azt is mondja, hogy a lehetőség nem volt magától értetődő.',
      more: [
        'Kedvező, kívánt eredményre használjuk, és {不|bù}-val nem tagadjuk. Ha valami nem sikerült, rendszerint {没能|méi néng} vagy {无法|wúfǎ} áll.',
        'Ne keverd össze a hasonló hangzású {不得已|bùdéyǐ} szóval („kényszerűségből"): az a HSK 6 8. leckében tanult {迫不得已|pò bù dé yǐ} rokona, és más írásjeggyel, {已|yǐ}-vel írják.'
      ],
      examples: [
        { zh: '{在|zài}{大家|dà·jiā}{的|de}{帮助|bāng zhù}{下|xià}，{他|tā}{得以|dé yǐ}{完成|wán chéng}{学业|xué yè}。', hu: 'Mindenki segítségével sikerült befejeznie a tanulmányait.' },
        { zh: '{由于|yóu yú}{保护|bǎo hù}{得|de}{好|hǎo}，{这|zhè}{座|zuò}{老|lǎo}{剧院|jù yuàn}{得以|dé yǐ}{保存|bǎo cún}{下来|xià·lai}。', hu: 'Mivel jól óvták, ez a régi színház fennmaradhatott.' },
        { zh: '{经过|jīng guò}{双方|shuāng fāng}{的|de}{努力|nǔ lì}，{问题|wèn·tí}{终于|zhōng yú}{得以|dé yǐ}{解决|jiě jué}。', hu: 'A két fél erőfeszítésének köszönhetően végre sikerült megoldani a gondot.' }
      ]
    },
    {
      title: '{再|zài} … {不过(了)|búguò (le)}', sub: 'ennél …-bb nem is lehetne',
      pattern: '{再|zài} + melléknév + {不过|bú guò} + ({了|le})',
      body: 'Beszélt nyelvi, lelkes <b>felsőfok</b>: {再好不过了|zài hǎo búguò le} „ennél jobb nem is lehetne". A melléknév vagy érzelmet, állapotot jelentő ige a {再|zài} és a {不过|búguò} <b>közé</b> kerül, és nem kap más fokhatározót ({很|hěn}, {非常|fēicháng}).',
      more: [
        'Helyeslésre, ajánlat elfogadására kiváló: {那再好不过了！|nà zài hǎo búguò le!} „az lenne a legjobb!". Kellemetlen dologra is mondható: {再糟糕不过了|zài zāogāo búguò le} „ennél rosszabb nem is lehetne".',
        'Más, mint a {再…也|zài … yě} „akármennyire is…" (HSK 4 12. lecke): {再难也要学|zài nán yě yào xué} „akármilyen nehéz, meg kell tanulni".'
      ],
      examples: [
        { zh: '{你|nǐ}{能|néng}{来|lái}{帮忙|bāng máng}，{那|nà}{再|zài}{好|hǎo}{不过|bú guò}{了|le}！', hu: 'Ha el tudsz jönni segíteni, az lenne a legjobb!' },
        { zh: '{这|zhè}{条|tiáo}{路|lù}，{他|tā}{再|zài}{熟悉|shú·xī}{不过|bú guò}{了|le}。', hu: 'Ezt az utat úgy ismeri, mint a tenyerét.' },
        { zh: '{做法|zuò fǎ}{再|zài}{简单|jiǎn dān}{不过|bú guò}{了|le}，{十|shí}{分钟|fēn zhōng}{就|jiù}{能|néng}{学会|xué huì}。', hu: 'Az elkészítése a világ legegyszerűbb dolga, tíz perc alatt megtanulható.' }
      ],
      mistakes: [
        { bad: '{这样|zhè yàng}{再|zài}{很|hěn}{好|hǎo}{不过|bú guò}{了|le}。', good: '{这样|zhè yàng}{再|zài}{好|hǎo}{不过|bú guò}{了|le}。', why: 'A szerkezet már felsőfok, a {很|hěn} fölösleges.' }
      ]
    }
  ],
  phrases: [
    { zh: '{那|nà}{就|jiù}{这么|zhè·me}{定|dìng}{了|le}！', hu: 'Akkor ezt megbeszéltük!' },
    { zh: '{那|nà}{再|zài}{好|hǎo}{不过|bú guò}{了|le}！', hu: 'Az lenne a legjobb!' },
    { zh: '{如|rú}{有|yǒu}{问题|wèn·tí}，{请|qǐng}{随时|suí shí}{联系|lián xì}。', hu: 'Kérdés esetén bármikor keressenek. (hivatalos)' },
    { zh: '{感谢|gǎn xiè}{各位|gè wèi}{的|de}{支持|zhī chí}{与|yǔ}{配合|pèi hé}。', hu: 'Köszönjük mindenkinek a támogatást és az együttműködést. (hivatalos)' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{起见|qǐ jiàn}', pinyin: 'qǐjiàn', hu: '(wèi … után) a … kedvéért' },
        { zh: '{尚未|shàng wèi}', pinyin: 'shàngwèi', hu: 'még nem (hivatalos)' },
        { zh: '{加以|jiā yǐ}', pinyin: 'jiāyǐ', hu: 'műveletet végez valamin (hivatalos)' },
        { zh: '{予以|yǔ yǐ}', pinyin: 'yǔyǐ', hu: 'megad, részesít valamiben (hivatalos)' },
        { zh: '{得以|dé yǐ}', pinyin: 'déyǐ', hu: 'sikerül, lehetővé válik' },
        { zh: '{保险|bǎo xiǎn}', pinyin: 'bǎoxiǎn', hu: 'biztosítás; biztonságos, biztos' },
        { zh: '{谨慎|jǐn shèn}', pinyin: 'jǐnshèn', hu: 'óvatos, körültekintő' },
        { zh: '{积极|jī jí}', pinyin: 'jījí', hu: 'aktív, lelkes' },
        { zh: '{承担|chéng dān}', pinyin: 'chéngdān', hu: 'vállal, visel (költséget, felelősséget)' },
        { zh: '{实现|shí xiàn}', pinyin: 'shíxiàn', hu: 'megvalósul, megvalósít' },
        { zh: '{公布|gōng bù}', pinyin: 'gōngbù', hu: 'közzétesz, kihirdet' },
        { zh: '{优秀|yōu xiù}', pinyin: 'yōuxiù', hu: 'kiváló' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{住宿费|zhù sù fèi}', pinyin: 'zhùsùfèi', hu: 'szállásköltség' },
        { zh: '{安全带|ān quán dài}', pinyin: 'ānquándài', hu: 'biztonsági öv' },
        { zh: '{奖励|jiǎng lì}', pinyin: 'jiǎnglì', hu: 'jutalom; jutalmaz' },
        { zh: '{配合|pèi hé}', pinyin: 'pèihé', hu: 'együttműködik, összehangol' }
      ] }
  ],
  culture: [
    { title: 'Hogyan épül fel egy kínai közlemény?', text: 'A {通知|tōngzhī} „értesítés, közlemény" kötött forma: középen a cím, alatta sokszor a címzettek kettősponttal ({各位同学：|gè wèi tóngxué} „Kedves hallgatók!"), majd a cél, az időpont, a hely és a teendők. A végén, jobbra lent áll a kiadó neve és alatta a dátum.' },
    { title: 'Az ősz Pekingben', text: 'Sokak szerint az ősz Peking legszebb évszaka. Négy írásjegyű kifejezés is van rá: {秋高气爽|qiū gāo qì shuǎng} „magas az őszi ég, és friss a levegő". Szeptemberben és októberben sokan kirándulnak — csak az október eleji ünnepi hetet érdemes kikerülni, amikor az egész ország utazik.' }
  ],
  reading: {
    title: '{活动|huó dòng}{通知|tōng zhī}', titleHu: 'Felhívás',
    text: [
      { zh: '{为|wèi}{增进|zēng jìn}{两|liǎng}{国|guó}{学生|xué·sheng}{之间|zhī jiān}{的|de}{了解|liǎo jiě}，{学生|xué·sheng}{交流|jiāo liú}{活动|huó dòng}{将|jiāng}{于|yú}{九月|jiǔ yuè}{在|zài}{北京|Běi·jīng}{举办|jǔ bàn}，{为期|wéi qī}{两|liǎng}{周|zhōu}。', hu: 'A két ország diákjai közötti megértés elmélyítésére szeptemberben kéthetes diákcsereprogramot tartunk Pekingben.' },
      { zh: '{活动|huó dòng}{内容|nèi róng}{包括|bāo kuò}{汉语|Hàn yǔ}{课程|kè chéng}、{参观|cān guān}{名胜古迹|míng shèng gǔ jì}{以及|yǐ jí}{与|yǔ}{中国|Zhōng·guó}{学生|xué·sheng}{交流|jiāo liú}。', hu: 'A program része a kínai nyelvtanfolyam, a nevezetességek megtekintése, valamint a kínai diákokkal való találkozás.' },
      { zh: '{在|zài}{一|yì}{家|jiā}{公司|gōng sī}{的|de}{支持|zhī chí}{下|xià}，{住宿费|zhù sù fèi}{的|de}{问题|wèn·tí}{得以|dé yǐ}{解决|jiě jué}，{参加者|cān jiā zhě}{只|zhǐ}{需|xū}{自己|zì jǐ}{购买|gòu mǎi}{机票|jī piào}。', hu: 'Egy cég támogatásának köszönhetően megoldódott a szállásköltség kérdése, a résztvevőknek csak a repülőjegyet kell megvenniük.', par: true },
      { zh: '{具体|jù tǐ}{日程|rì chéng}{尚未|shàng wèi}{确定|què dìng}，{将|jiāng}{于|yú}{六月|liù yuè}{底|dǐ}{公布|gōng bù}。', hu: 'A részletes program még nem végleges, június végén tesszük közzé.' },
      { zh: '{为|wèi}{方便|fāng biàn}{起见|qǐ jiàn}，{请|qǐng}{在|zài}{网|wǎng}{上|shang}{报名|bào míng}；{对于|duì yú}{大家|dà·jiā}{的|de}{问题|wèn·tí}，{老师|lǎo shī}{会|huì}{及时|jí shí}{予以|yǔ yǐ}{回复|huí fù}。', hu: 'Az egyszerűség kedvéért kérjük, az interneten jelentkezzenek; a kérdésekre a tanárok időben válaszolnak.' },
      { zh: '{看到|kàn dào}{通知|tōng zhī}，{一|yí}{个|ge}{学生|xué·sheng}{高兴|gāo xìng}{地|de}{说|shuō}：“{能|néng}{亲自|qīn zì}{去|qù}{北京|Běi·jīng}{看看|kàn·kan}，{真|zhēn}{是|shì}{再|zài}{好|hǎo}{不过|bú guò}{了|le}！”', hu: 'A felhívás láttán az egyik diák boldogan így szólt: „Hogy a saját szememmel láthatom Pekinget — ennél jobb nem is lehetne!"', par: true }
    ],
    words: [ { zh: '{增进|zēng jìn}', hu: 'elmélyít, növel' }, { zh: '{举办|jǔ bàn}', hu: 'megrendez' }, { zh: '{为期|wéi qī}', hu: 'időtartama: …' }, { zh: '{参加者|cān jiā zhě}', hu: 'résztvevő' }, { zh: '{购买|gòu mǎi}', hu: 'megvásárol (írott)' }, { zh: '{具体|jù tǐ}', hu: 'konkrét, részletes' } ],
    questions: [
      { q: 'Mennyi ideig tart a program?', a: 'két hétig', wrong: ['két hónapig', 'egy félévig', 'két napig'], why: '{为期两周|wéiqī liǎng zhōu}.' },
      { q: 'Mit kell a résztvevőknek maguknak kifizetniük?', a: 'a repülőjegyet', wrong: ['a szállást', 'a tanfolyamot és a szállást', 'semmit sem'], why: '{只需自己购买机票|zhǐ xū zìjǐ gòumǎi jīpiào}.' },
      { q: 'Mi nincs még meg?', a: 'a részletes program', wrong: ['a támogató cég', 'a helyszín', 'a hónap'], why: '{具体日程尚未确定|jùtǐ rìchéng shàngwèi quèdìng}.' },
      { q: 'Hogyan lehet jelentkezni?', a: 'az interneten', wrong: ['levélben', 'személyesen Pekingben', 'telefonon'], why: '{请在网上报名|qǐng zài wǎngshang bàomíng}.' }
    ]
  },
  quiz: [
    { q: '„A biztonság érdekében kérjük, mindenki csatolja be az övét."', a: '{为|wèi}{安全|ān quán}{起见|qǐ jiàn}，{请|qǐng}{大家|dà·jiā}{系|jì}{好|hǎo}{安全带|ān quán dài}。', wrong: ['{起见|qǐ jiàn}{为|wèi}{安全|ān quán}，{请|qǐng}{大家|dà·jiā}{系|jì}{好|hǎo}{安全带|ān quán dài}。', '{为|wèi}{起见|qǐ jiàn}{安全|ān quán}，{请|qǐng}{大家|dà·jiā}{系|jì}{好|hǎo}{安全带|ān quán dài}。', '{请|qǐng}{大家|dà·jiā}{为|wèi}{系|jì}{好|hǎo}{安全带|ān quán dài}{安全|ān quán}{起见|qǐ jiàn}。'], why: '{为|wèi} + szempont + {起见|qǐjiàn}，+ kérés.', point: 1 },
    { q: 'Melyik szó NEM állhat a {为 … 起见|wèi … qǐjiàn} közepén?', a: '{妈妈|māma}', wrong: ['{方便|fāngbiàn}', '{保险|bǎoxiǎn}', '{谨慎|jǐnshèn}'], why: 'Csak szempont állhat ott, személy nem; ahhoz a {为了|wèile} kell.', point: 1 },
    { q: '„A verseny eredményét még nem hirdették ki." (hivatalosan)', a: '{比赛|bǐ sài}{结果|jié guǒ}{尚未|shàng wèi}{公布|gōng bù}。', wrong: ['{比赛|bǐ sài}{结果|jié guǒ}{公布|gōng bù}{尚未|shàng wèi}。', '{尚未|shàng wèi}{公布|gōng bù}{结果|jié guǒ}{比赛|bǐ sài}。', '{比赛|bǐ sài}{尚未|shàng wèi}{结果|jié guǒ}{公布|gōng bù}。'], why: 'A + {尚未|shàngwèi} + ige.', point: 2 },
    { q: 'Mi a {尚未|shàngwèi} hétköznapi párja?', a: '{还没|hái méi}', wrong: ['{再也没|zài yě méi}', '{差点儿|chàdiǎnr}', '{已经|yǐjīng}'], why: 'Mindkettő „még nem", de a {尚未|shàngwèi} hivatalos, írott.', point: 2 },
    { q: '„Az iskola jutalomban részesíti a kiváló eredményű diákokat."', a: '{学校|xué xiào}{对|duì}{成绩|chéng jì}{优秀|yōu xiù}{的|de}{学生|xué·sheng}{予以|yǔ yǐ}{奖励|jiǎng lì}。', wrong: ['{学校|xué xiào}{予以|yǔ yǐ}{奖励|jiǎng lì}{对|duì}{成绩|chéng jì}{优秀|yōu xiù}{的|de}{学生|xué·sheng}。', '{学校|xué xiào}{对|duì}{予以|yǔ yǐ}{成绩|chéng jì}{优秀|yōu xiù}{的|de}{学生|xué·sheng}{奖励|jiǎng lì}。', '{予以|yǔ yǐ}{学校|xué xiào}{对|duì}{奖励|jiǎng lì}{成绩|chéng jì}{优秀|yōu xiù}{的|de}{学生|xué·sheng}。'], why: '{对|duì} + akit érint + {予以|yǔyǐ} + két szótagos ige, tárgy nélkül.', point: 3 },
    { q: 'Melyik mondat helyes?', a: '{我们|wǒ·men}{要|yào}{对|duì}{问题|wèn·tí}{加以|jiā yǐ}{分析|fēn xī}。', wrong: ['{我们|wǒ·men}{要|yào}{加以|jiā yǐ}{分析|fēn xī}{问题|wèn·tí}。', '{我们|wǒ·men}{要|yào}{问题|wèn·tí}{对|duì}{分析|fēn xī}{加以|jiā yǐ}。', '{我们|wǒ·men}{加以|jiā yǐ}{要|yào}{对|duì}{问题|wèn·tí}{分析|fēn xī}。'], why: 'A {加以|jiāyǐ} utáni igének nem lehet saját tárgya; a tárgyat a {对|duì} hozza előre.', point: 3 },
    { q: '„A két fél erőfeszítésének köszönhetően végre sikerült megoldani a gondot."', a: '{经过|jīng guò}{双方|shuāng fāng}{的|de}{努力|nǔ lì}，{问题|wèn·tí}{终于|zhōng yú}{得以|dé yǐ}{解决|jiě jué}。', wrong: ['{经过|jīng guò}{双方|shuāng fāng}{的|de}{努力|nǔ lì}，{问题|wèn·tí}{解决|jiě jué}{终于|zhōng yú}{得以|dé yǐ}。', '{得以|dé yǐ}{双方|shuāng fāng}{的|de}{努力|nǔ lì}，{问题|wèn·tí}{经过|jīng guò}{终于|zhōng yú}{解决|jiě jué}。', '{经过|jīng guò}{得以|dé yǐ}{双方|shuāng fāng}{的|de}{努力|nǔ lì}，{终于|zhōng yú}{问题|wèn·tí}{解决|jiě jué}。'], why: 'Kedvező feltétel，A + {终于|zhōngyú} + {得以|déyǐ} + ige.', point: 4 },
    { q: 'Melyik szó jelenti azt, hogy „kényszerűségből"? (Könnyű összekeverni a {得以|déyǐ} szóval.)', a: '{不得已|bùdéyǐ}', wrong: ['{不得了|bùdéliǎo}', '{得到|dédào}', '{所以|suǒyǐ}'], why: 'A {不得已|bùdéyǐ} végén {已|yǐ} áll, és kényszert jelent; a {得以|déyǐ} kedvező lehetőséget.', point: 4 },
    { q: '„Ha el tudsz jönni segíteni, az lenne a legjobb!"', a: '{你|nǐ}{能|néng}{来|lái}{帮忙|bāng máng}，{那|nà}{再|zài}{好|hǎo}{不过|bú guò}{了|le}！', wrong: ['{你|nǐ}{能|néng}{来|lái}{帮忙|bāng máng}，{那|nà}{不过|bú guò}{再|zài}{好|hǎo}{了|le}！', '{你|nǐ}{能|néng}{来|lái}{帮忙|bāng máng}，{那|nà}{再|zài}{不过|bú guò}{好|hǎo}{了|le}！', '{你|nǐ}{能|néng}{来|lái}{帮忙|bāng máng}，{那|nà}{好|hǎo}{再|zài}{了|le}{不过|bú guò}！'], why: '{再|zài} + melléknév + {不过了|búguò le}.', point: 5 },
    { q: 'Mit jelent: {这条路，他再熟悉不过了|zhè tiáo lù, tā zài shúxī búguò le}', a: 'Ezt az utat nagyon-nagyon jól ismeri.', wrong: ['Ezt az utat már nem ismeri fel.', 'Megint eltévedt ezen az úton.', 'Még egyszer végigmegy ezen az úton.'], why: '{再…不过了|zài … búguò le}: „ennél jobban nem is lehetne".', point: 5 },
    { q: 'Mit jelent: {那就这么定了|nà jiù zhème dìng le}', a: 'Akkor ezt megbeszéltük.', wrong: ['Akkor ezt még átgondoljuk.', 'Akkor ezt lemondjuk.', 'Így nem jó.'], why: 'Megállapodás lezárása.' },
    { q: 'Mit jelent a {承担|chéngdān}?', a: 'vállal, visel (költséget, felelősséget)', wrong: ['visszautasít', 'kölcsönkér', 'elhalaszt'], why: '{费用由公司承担|fèiyòng yóu gōngsī chéngdān} „a költséget a cég állja".' },
    { q: 'Mit jelent: {报名非常积极|bàomíng fēicháng jījí}', a: 'nagyon lelkesen jelentkeznek', wrong: ['alig jelentkezik valaki', 'lejárt a jelentkezés', 'drága a jelentkezés'], why: '{报名|bàomíng} „jelentkezik", {积极|jījí} „aktív, lelkes".' },
    { q: 'Hol áll a dátum egy kínai közleményben?', a: 'a végén, jobbra lent', wrong: ['a cím előtt', 'az első mondatban', 'középen, a cím alatt'], why: 'Alul a kiadó neve, alatta a dátum.' },
    { q: 'Mit mondanak a pekingi őszről?', a: '{秋高气爽|qiū gāo qì shuǎng}', wrong: ['{半途而废|bàn tú ér fèi}', '{一举两得|yì jǔ liǎng dé}', '{万事如意|wàn shì rú yì}'], why: '„Magas az őszi ég, és friss a levegő."' },
    { q: 'Mit jelent: {不冷不热|bù lěng bú rè}', a: 'se hideg, se meleg, éppen jó', wrong: ['hol hideg, hol meleg', 'nagyon hideg', 'egyre melegebb'], why: '{不|bù} + melléknév + {不|bù} + ellentéte: „éppen megfelelő".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 13. LECKE — 有助于, 取决于, 善于 · 乐于, …之类, 大不了
   ════════════════════════════════════════════════════ */
{
  id: 'l103', no: 103, badge: '13', kicker: 'HSK 6 · 13. lecke', label: 'HSK 6 · 13. lecke',
  title: 'Indulás előtt — legfeljebb mutogatunk!',
  lead: 'Útnak indítasz másokat: elmondod, mi segít (有助于), min múlik a siker (取决于), ki miben ügyes és mit tesz szívesen (善于, 乐于), példákkal sorolsz fel (…之类), és megnyugtatsz: mi a legrosszabb, ami történhet (大不了).',
  cando: [
    'Elmondod, mi segít elérni egy célt: 多听录音有助于提高听力.',
    'Megnevezed, min múlik valami: 取决于天气.',
    'Jellemzel valakit: miben ügyes (善于) és mit tesz szívesen (乐于).',
    'Felsorolást zársz le (…之类的), és bátorítasz valakit (大不了再来一次).'
  ],
  intro: [
    'Augusztus vége van, egy hét múlva indul a budapesti csoport Pekingbe. Li professzor az utolsó felkészítő estre meghívja Annát, aki pontosan tudja, mit érdemes becsomagolni — és mitől nem kell félni.',
    'Ebben a leckében a tanácsadás és a bátorítás nyelvét tanulod. Két írott szerkezet ({有助于|yǒuzhùyú}, {取决于|qǔjuéyú}) és egy nagyon is hétköznapi szó ({大不了|dàbùliǎo}) kerül egymás mellé: a jó tanács egyszerre tárgyilagos és emberi.'
  ],
  dialogue: {
    title: 'Ne felejtsétek otthon az útlevelet!',
    scene: 'Augusztus végi este, a budapesti egyetem egyik tanterme. Li professzor, Anna és Zsófi.',
    lines: [
      { who: 'Li professzor', zh: '{同学们|tóng xué·men}，{下|xià}{周|zhōu}{你们|nǐ·men}{就|jiù}{要|yào}{出发|chū·fā}{了|le}。{今天|jīn·tiān}{请|qǐng}{安娜|Ān·nà}{来|lái}{给|gěi}{大家|dà·jiā}{讲讲|jiǎng·jiang}{去|qù}{北京|Běi·jīng}{要|yào}{注意|zhù yì}{什么|shén·me}。', hu: 'Kedves diákok, jövő héten indultok. Ma arra kértük Annát, hogy mesélje el, mire kell figyelni Pekingben.' },
      { who: 'Anna', zh: '{护照|hù·zhào}、{学生证|xué·sheng zhèng}{之类|zhī lèi}{的|de}{证件|zhèng jiàn}{一定|yí dìng}{要|yào}{随身|suí shēn}{携带|xié dài}。{手机|shǒu·jī}{上|shang}{先|xiān}{装|zhuāng}{好|hǎo}{地图|dì tú}、{翻译|fān yì}{之类|zhī lèi}{的|de}{软件|ruǎn jiàn}。', hu: 'Az útlevelet, a diákigazolványt és a hasonló iratokat mindig hordjátok magatoknál. A telefonra pedig előre telepítsetek térképet, fordítót és hasonló alkalmazásokat.' },
      { who: 'Zsófi', zh: '{安娜|Ān·nà}{老师|lǎo·shī}，{我|wǒ}{有点儿|yǒu diǎnr}{担心|dān xīn}。{万一|wàn yī}{听|tīng}{不|bu}{懂|dǒng}{北京|Běi·jīng}{人|rén}{说话|shuō huà}，{怎么|zěn·me}{办|bàn}？', hu: 'Anna tanárnő, én egy kicsit aggódom. Mi lesz, ha nem értem meg, amit a pekingiek mondanak?' },
      { who: 'Anna', zh: '{别|bié}{担心|dān xīn}，{大不了|dà bù liǎo}{请|qǐng}{他们|tā·men}{再|zài}{说|shuō}{一|yí}{遍|biàn}。{北京|Běi·jīng}{人|rén}{乐于|lè yú}{助人|zhù rén}，{你|nǐ}{一|yí}{问|wèn}，{他们|tā·men}{就|jiù}{会|huì}{热情|rè qíng}{地|de}{帮|bāng}{你|nǐ}。', hu: 'Ne aggódj, legfeljebb megkéred őket, hogy mondják el még egyszer. A pekingiek szívesen segítenek: ha kérdezel, rögtön melléd állnak.' },
      { who: 'Li professzor', zh: '{安娜|Ān·nà}{说|shuō}{得|de}{对|duì}。{两|liǎng}{周|zhōu}{能|néng}{学|xué}{到|dào}{多少|duō·shao}，{取决于|qǔ jué yú}{你们|nǐ·men}{敢|gǎn}{不|bu}{敢|gǎn}{开口|kāi kǒu}。', hu: 'Annának igaza van. Hogy két hét alatt mennyit tanultok, az azon múlik, meg mertek-e szólalni.' },
      { who: 'Zsófi', zh: '{那|nà}{我们|wǒ·men}{每|měi}{天|tiān}{都|dōu}{要|yào}{跟|gēn}{当地|dāng dì}{人|rén}{聊天儿|liáo tiānr}，{这|zhè}{肯定|kěn·dìng}{有助于|yǒu zhù yú}{提高|tí gāo}{口语|kǒu yǔ}！', hu: 'Akkor minden nap beszélgetnünk kell a helyiekkel, az biztosan segít a beszédkészségen!' },
      { who: 'Anna', zh: '{对|duì}，{不过|bú guò}{别|bié}{忘|wàng}{了|le}：{善于|shàn yú}{交流|jiāo liú}{的|de}{人|rén}{不|bù}{一定|yí dìng}{说|shuō}{得|de}{最多|zuì duō}，{但|dàn}{一定|yí dìng}{听|tīng}{得|de}{最|zuì}{认真|rèn·zhēn}。', hu: 'Igen, de ne felejtsétek el: aki jó a beszélgetésben, nem feltétlenül az beszél a legtöbbet, viszont biztosan ő figyel a legjobban.' },
      { who: 'Li professzor', zh: '{记住|jì zhù}{这|zhè}{句|jù}{话|huà}！{好|hǎo}，{下|xià}{周一|zhōu yī}{机场|jī chǎng}{见|jiàn}，{别|bié}{忘|wàng}{了|le}{带|dài}{护照|hù·zhào}！', hu: 'Ezt jegyezzétek meg! Jól van, jövő hétfőn a reptéren találkozunk, az útlevelet el ne felejtsétek!' }
    ],
    notes: [
      'A {随身携带|suíshēn xiédài} „magánál hord": {随身|suíshēn} „a testével együtt", {携带|xiédài} a {带|dài} írottabb párja. Táblákon, tájékoztatókban sokszor látod.',
      'A {开口|kāikǒu} szó szerint „kinyitja a száját", vagyis megszólal. A {敢不敢|gǎn bu gǎn} (HSK 4 18. lecke) itt mellékmondat: „mertek-e".',
      'A {你一问，他们就…|nǐ yí wèn, tāmen jiù …} a {一…就|yī … jiù} szerkezet (HSK 3 11. lecke): „amint kérdezel, máris …".'
    ]
  },
  points: [
    {
      title: '{有助于|yǒuzhùyú}', sub: 'segít, hozzájárul valamihez',
      pattern: 'A + {有助于|yǒu zhù yú} + B (ige / elvont dolog)',
      body: 'A {有助于|yǒuzhùyú} azt mondja el, hogy <b>egy dolog segít elérni egy másikat</b>. Szó szerint: {有|yǒu} „van", {助|zhù} „segítség", {于|yú} „-hoz, -nak". Tárgyilagos, kissé írott; tanácsban, cikkben, előadásban gyakori. Az A tag többnyire egy cselekvés vagy körülmény, nem személy.',
      more: [
        'Közeli rokona a {有利于|yǒulìyú} (HSK 5 18. lecke). A {有利于|yǒulìyú} a kedvező feltételt emeli ki („előnyös a számára"), a {有助于|yǒuzhùyú} a segítő hatást; sok mondatban mindkettő jó.',
        'Beszélt nyelven inkább így mondják: {多听录音对提高听力有帮助|duō tīng lùyīn duì tígāo tīnglì yǒubāngzhù}. Tagadva: {无助于|wúzhùyú} „nem segít rajta".'
      ],
      examples: [
        { zh: '{多|duō}{听|tīng}{录音|lù yīn}{有助于|yǒu zhù yú}{提高|tí gāo}{听力|tīng lì}。', hu: 'Ha sok hanganyagot hallgatsz, az segít fejleszteni a hallás utáni értést.' },
        { zh: '{适当|shì dàng}{的|de}{运动|yùn·dòng}{有助于|yǒu zhù yú}{睡眠|shuì mián}。', hu: 'A megfelelő mennyiségű mozgás segíti az alvást.' },
        { zh: '{了解|liǎo·jiě}{对方|duì fāng}{的|de}{文化|wén huà}，{有助于|yǒu zhù yú}{减少|jiǎn shǎo}{误会|wù huì}。', hu: 'Ha ismerjük a másik fél kultúráját, az segít csökkenteni a félreértéseket.' }
      ],
      mistakes: [
        { bad: '{张|Zhāng}{老师|lǎo·shī}{有助于|yǒu zhù yú}{我|wǒ}。', good: '{张|Zhāng}{老师|lǎo·shī}{对|duì}{我|wǒ}{帮助|bāng zhù}{很|hěn}{大|dà}。', why: 'A {有助于|yǒuzhùyú} után cselekvés vagy elvont dolog áll, nem személy.' }
      ]
    },
    {
      title: '{取决于|qǔjuéyú}', sub: 'azon múlik, attól függ',
      pattern: 'A (ami még nem dőlt el) + {取决于|qǔ jué yú} + B (ami eldönti)',
      body: 'A {取决于|qǔjuéyú} megnevezi, <b>min múlik valami</b>. A {取决|qǔjué} jelentése „eldől", a {于|yú} pedig azt vezeti be, ami eldönti. Az A tag gyakran eldöntendő vagy kérdőszavas rész: {去不去|qù bu qù} „megyünk-e", {能学到多少|néng xué dào duōshao} „mennyit lehet megtanulni".',
      more: [
        'Hétköznapi párja a {要看|yào kàn}: {那要看天气|nà yào kàn tiānqì} „az az időjárástól függ".',
        'Ne keverd össze a {在于|zàiyú} szóval (HSK 5 18. lecke): az a dolog lényegét nevezi meg („abban rejlik"), a {取决于|qǔjuéyú} pedig egy még nyitott eredmény feltételét. Tagadva: {不取决于|bù qǔjuéyú} A，{而取决于|ér qǔjuéyú} B.'
      ],
      examples: [
        { zh: '{明天|míng·tiān}{去|qù}{不|bu}{去|qù}{爬山|pá shān}，{取决于|qǔ jué yú}{天气|tiān·qì}。', hu: 'Hogy holnap megyünk-e hegyet mászni, az időjárástól függ.' },
        { zh: '{房子|fáng·zi}{的|de}{价格|jià gé}{主要|zhǔ·yào}{取决于|qǔ jué yú}{位置|wèi·zhì}。', hu: 'A lakás ára főleg az elhelyezkedésén múlik.' },
        { zh: '{一|yí}{个|ge}{人|rén}{能|néng}{走|zǒu}{多|duō}{远|yuǎn}，{不|bù}{取决于|qǔ jué yú}{速度|sù dù}，{而|ér}{取决于|qǔ jué yú}{能|néng}{不|bu}{能|néng}{坚持|jiān chí}。', hu: 'Hogy valaki milyen messzire jut, nem a gyorsaságán múlik, hanem azon, hogy kitart-e.' }
      ],
      mistakes: [
        { bad: '{去|qù}{不|bu}{去|qù}{取决|qǔ jué}{天气|tiān·qì}。', good: '{去|qù}{不|bu}{去|qù}{取决于|qǔ jué yú}{天气|tiān·qì}。', why: 'A {取决|qǔjué} mellől nem maradhat el a {于|yú}: az vezeti be, min múlik a dolog.' }
      ]
    },
    {
      title: '{善于|shànyú} · {乐于|lèyú}', sub: 'ügyes valamiben · szívesen tesz valamit',
      pattern: 'A + {善于|shàn yú} / {乐于|lè yú} + ige (+ tárgy)',
      body: 'A két szó felépítése azonos: jellemző szó ({善|shàn} „ügyes", {乐|lè} „örömteli") + {于|yú}, utána ige. A {善于|shànyú} azt jelenti, hogy <b>valakinek jó érzéke van valamihez</b>; a {乐于|lèyú} azt, hogy <b>örömmel, szívesen teszi</b>. Mindkettő írottabb jellemzés, például ajánlólevélben.',
      more: [
        'A {善于|shànyú} elvontabb készségre való: {善于思考|shànyú sīkǎo} „jól gondolkodik", {善于表达|shànyú biǎodá} „jól fejezi ki magát". Főnév, például tantárgy előtt a {擅长|shàncháng} a jó választás: {擅长数学|shàncháng shùxué} „jó matekból". Tagadva: {不善于|bú shànyú}.',
        'A {乐于助人|lèyú zhùrén} „szívesen segít másokon" kész kifejezés, dicséretnek is kiváló.'
      ],
      examples: [
        { zh: '{她|tā}{善于|shàn yú}{发现|fā·xiàn}{别人|bié·rén}{的|de}{优点|yōu·diǎn}。', hu: 'Jó érzéke van ahhoz, hogy észrevegye mások erősségeit.' },
        { zh: '{他|tā}{不|bú}{太|tài}{善于|shàn yú}{表达|biǎo dá}{自己|zì jǐ}{的|de}{感情|gǎn qíng}。', hu: 'Nem igazán tudja jól kifejezni az érzéseit.' },
        { zh: '{王|Wáng}{阿姨|ā·yí}{乐于|lè yú}{助人|zhù rén}，{邻居们|lín jū·men}{都|dōu}{喜欢|xǐ·huan}{她|tā}。', hu: 'Wang néni szívesen segít másokon, minden szomszéd szereti.' }
      ],
      mistakes: [
        { bad: '{他|tā}{善于|shàn yú}{数学|shù xué}。', good: '{他|tā}{擅长|shàn cháng}{数学|shù xué}。', why: 'A {善于|shànyú} után ige kell; tantárgy neve előtt a {擅长|shàncháng} áll.' }
      ]
    },
    {
      title: '… {之类|zhīlèi}', sub: '… meg hasonlók, … és effélék',
      pattern: 'A、B + {之类|zhī lèi} + {的|de} + főnév',
      body: 'A {…之类|… zhīlèi} <b>egy-két példával jelöl ki egy csoportot</b>: „ilyenek és hasonlók". A példák között {、|、} áll, a {之类|zhīlèi} után pedig {的|de} és a csoport neve következik: {护照、学生证之类的证件|hùzhào、 xuéshengzhèng zhīlèi de zhèngjiàn} „útlevél, diákigazolvány és hasonló iratok".',
      more: [
        'Egyetlen példa is elég: {可乐之类的饮料|kělè zhīlèi de yǐnliào}. A főnév elmaradhat, ha egyértelmű: {笔、本子之类的|bǐ、 běnzi zhīlèi de}.',
        'Rokonai a {什么的|shénmede} és a {等|děng} (HSK 4 7. lecke). A {什么的|shénmede} beszélt nyelvi, és lezárja a felsorolást; a {等|děng} hivatalosabb; a {之类的|zhīlèi de} azt hangsúlyozza, hogy <b>azonos fajta</b> dolgokról van szó.'
      ],
      examples: [
        { zh: '{飞机|fēi·jī}{上|shang}{不|bù}{能|néng}{带|dài}{水果刀|shuǐ guǒ dāo}{之类|zhī lèi}{的|de}{东西|dōng·xi}。', hu: 'A repülőre nem lehet gyümölcskést és hasonló dolgokat felvinni.' },
        { zh: '{他|tā}{不|bú}{爱|ài}{喝|hē}{可乐|kě lè}{之类|zhī lèi}{的|de}{甜|tián}{饮料|yǐn liào}。', hu: 'Nem szereti a kólát meg a hasonló édes üdítőket.' },
        { zh: '{桌子|zhuō·zi}{上|shang}{放|fàng}{着|zhe}{笔|bǐ}、{本子|běn·zi}{之类|zhī lèi}{的|de}{文具|wén jù}。', hu: 'Az asztalon tollak, füzetek és hasonló írószerek vannak.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{喜欢|xǐ·huan}{游泳|yóu yǒng}、{跑步|pǎo bù}{之类|zhī lèi}{运动|yùn·dòng}。', good: '{我|wǒ}{喜欢|xǐ·huan}{游泳|yóu yǒng}、{跑步|pǎo bù}{之类|zhī lèi}{的|de}{运动|yùn·dòng}。', why: 'A {之类|zhīlèi} és a főnév közé kell a {的|de}.' }
      ]
    },
    {
      title: '{大不了|dàbùliǎo}', sub: 'legfeljebb, legrosszabb esetben',
      pattern: '(gond) + ，{大不了|dà bù liǎo} + a legrosszabb, még elviselhető megoldás',
      body: 'A {大不了|dàbùliǎo} megnevezi <b>a legrosszabbat, ami történhet — és azt is, hogy az sem tragédia</b>. Beszélt nyelvi, magabiztos vagy bátorító szó. Gyakran áll előtte {没关系|méi guānxi} vagy {怕什么|pà shénme}.',
      more: [
        'A kiejtésre figyelj: a {了|liǎo} itt teljes harmadik tónusú, <i>liǎo</i>, nem a könnyű <i>le</i>.',
        'Van egy másik használata is: {没什么大不了的|méi shénme dàbùliǎo de} „nem nagy ügy". Ott jelző, és azt jelenti: „komoly, jelentős".'
      ],
      examples: [
        { zh: '{赶|gǎn}{不|bu}{上|shàng}{这|zhè}{班|bān}{车|chē}{也|yě}{没|méi}{关系|guān·xi}，{大不了|dà bù liǎo}{等|děng}{下|xià}{一|yì}{班|bān}。', hu: 'Az sem baj, ha ezt a járatot nem érjük el, legfeljebb megvárjuk a következőt.' },
        { zh: '{怕|pà}{什么|shén·me}？{大不了|dà bù liǎo}{从头|cóng tóu}{再|zài}{来|lái}。', hu: 'Mitől félsz? Legfeljebb elölről kezdjük.' },
        { zh: '{这|zhè}{不|bú}{是|shì}{什么|shén·me}{大不了|dà bù liǎo}{的|de}{事|shì}，{别|bié}{放|fàng}{在|zài}{心|xīn}{上|shang}。', hu: 'Ez nem olyan nagy ügy, ne vedd a szívedre.' }
      ],
      mistakes: [
        { bad: '{大不了|dà bù liǎo}{就|jiù}{赢|yíng}{一|yì}{场|chǎng}{比赛|bǐ sài}。', good: '{大不了|dà bù liǎo}{就|jiù}{输|shū}{一|yì}{场|chǎng}{比赛|bǐ sài}。', why: 'A {大不了|dàbùliǎo} után a legrosszabb eshetőség jön, nem a kívánt eredmény.' }
      ]
    }
  ],
  phrases: [
    { zh: '{不好意思|bù hǎo yì·si}，{请|qǐng}{您|nín}{说|shuō}{慢|màn}{一点儿|yì diǎnr}。', hu: 'Elnézést, kérem, beszéljen egy kicsit lassabban.' },
    { zh: '{出门在外|chū mén zài wài}，{安全第一|ān quán dì yī}。', hu: 'Úton a biztonság az első.' },
    { zh: '{没|méi}{什么|shén·me}{大不了|dà bù liǎo}{的|de}！', hu: 'Nem nagy ügy!' },
    { zh: '{有|yǒu}{什么|shén·me}{事|shì}，{随时|suí shí}{给|gěi}{我|wǒ}{打|dǎ}{电话|diàn huà}。', hu: 'Ha bármi van, hívj fel bármikor.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{有助于|yǒu zhù yú}', pinyin: 'yǒuzhùyú', hu: 'segít, hozzájárul valamihez' },
        { zh: '{取决于|qǔ jué yú}', pinyin: 'qǔjuéyú', hu: 'valamin múlik, valamitől függ' },
        { zh: '{善于|shàn yú}', pinyin: 'shànyú', hu: 'ügyes valamiben, jó érzéke van hozzá' },
        { zh: '{乐于|lè yú}', pinyin: 'lèyú', hu: 'szívesen tesz valamit' },
        { zh: '{之类|zhī lèi}', pinyin: 'zhīlèi', hu: '… meg hasonlók, … és effélék' },
        { zh: '{大不了|dà bù liǎo}', pinyin: 'dàbùliǎo', hu: 'legfeljebb, legrosszabb esetben; nagy ügy' },
        { zh: '{证件|zhèng jiàn}', pinyin: 'zhèngjiàn', hu: 'igazolvány, személyes okmány' },
        { zh: '{随身|suí shēn}', pinyin: 'suíshēn', hu: 'magánál (hord)' },
        { zh: '{携带|xié dài}', pinyin: 'xiédài', hu: 'magával visz, hord (írott)' },
        { zh: '{开口|kāi kǒu}', pinyin: 'kāikǒu', hu: 'megszólal' },
        { zh: '{表达|biǎo dá}', pinyin: 'biǎodá', hu: 'kifejez (gondolatot, érzést)' },
        { zh: '{听力|tīng lì}', pinyin: 'tīnglì', hu: 'hallás utáni értés' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{擅长|shàn cháng}', pinyin: 'shàncháng', hu: 'jó valamiben (tantárgy, terület)' },
        { zh: '{睡眠|shuì mián}', pinyin: 'shuìmián', hu: 'alvás' },
        { zh: '{饮料|yǐn liào}', pinyin: 'yǐnliào', hu: 'üdítő, ital' },
        { zh: '{文具|wén jù}', pinyin: 'wénjù', hu: 'írószer' }
      ] }
  ],
  culture: [
    { title: 'Az útlevél mindig nálad legyen', text: 'Kínában a külföldieknek 16 éves kortól maguknál kell tartaniuk az útlevelüket. Nemcsak az ellenőrzés miatt hasznos: a gyorsvasúti jegy, a szállodai bejelentkezés és sok múzeum időpontfoglalása is névre és okmányszámra szól. A pályaudvaron ezért az útlevél gyakran maga a „jegy".' },
    { title: 'Miért nehéz a pekingi beszéd?', text: 'A köznyelv kiejtése a pekingin alapul, az utcán mégis másképp hangzik. A pekingiek sok szó végére <i>r</i> hangot illesztenek ({儿化|érhuà}), és gyors beszédben összevonják a szótagokat: a {不知道|bù zhīdào} szinte egyetlen elmosódott szónak hallatszik. A {您|nín} viszont mindenhol ott van — udvariasan kérdezz, és lassítani fognak.' }
  ],
  reading: {
    title: '{给|gěi}{同学们|tóng xué·men}{的|de}{一|yì}{封|fēng}{信|xìn}', titleHu: 'Levél a diákoknak',
    text: [
      { zh: '{亲爱|qīn ài}{的|de}{同学们|tóng xué·men}：{再过|zài guò}{三|sān}{天|tiān}，{我们|wǒ·men}{就|jiù}{要|yào}{出发|chū·fā}{去|qù}{北京|Běi·jīng}{了|le}。', hu: 'Kedves diákok! Három nap múlva indulunk Pekingbe.' },
      { zh: '{证件|zhèng jiàn}、{药品|yào pǐn}{之类|zhī lèi}{的|de}{重要|zhòng yào}{物品|wù pǐn}，{请|qǐng}{放|fàng}{在|zài}{随身|suí shēn}{携带|xié dài}{的|de}{包|bāo}{里|li}。', hu: 'Az igazolványokat, a gyógyszereket és a hasonló fontos holmikat tegyétek a kézipoggyászba.' },
      { zh: '{九月|jiǔ yuè}{的|de}{北京|Běi·jīng}{早晚|zǎo wǎn}{温差|wēn chā}{大|dà}，{最好|zuì hǎo}{带|dài}{一|yí}{件|jiàn}{外套|wài·tào}。', hu: 'Szeptemberben Pekingben nagy a különbség a nappali és az esti hőmérséklet között, jó, ha hoztok egy kabátot.' },
      { zh: '{这|zhè}{次|cì}{能|néng}{收获|shōu·huò}{多少|duō·shao}，{不|bù}{取决于|qǔ jué yú}{你|nǐ}{认识|rèn·shi}{多少|duō·shao}{汉字|Hàn zì}，{而|ér}{取决于|qǔ jué yú}{你|nǐ}{愿|yuàn}{不|bu}{愿意|yuàn·yì}{开口|kāi kǒu}。', hu: 'Hogy mennyit nyertek ezzel az úttal, nem azon múlik, hány írásjegyet ismertek, hanem azon, hajlandók vagytok-e megszólalni.', par: true },
      { zh: '{多|duō}{跟|gēn}{当地|dāng dì}{人|rén}{交流|jiāo liú}，{不仅|bù·jǐn}{有助于|yǒu zhù yú}{提高|tí gāo}{汉语|Hàn yǔ}{水平|shuǐ píng}，{还|hái}{能|néng}{让|ràng}{你|nǐ}{了解|liǎo·jiě}{真实|zhēn shí}{的|de}{中国|Zhōng·guó}。', hu: 'Ha sokat beszélgettek a helyiekkel, az nemcsak a kínaitokat fejleszti, hanem a valódi Kínát is megismerteti veletek.' },
      { zh: '{说|shuō}{错|cuò}{了|le}{也|yě}{别|bié}{怕|pà}，{大不了|dà bù liǎo}{大家|dà·jiā}{一起|yì qǐ}{笑|xiào}{一|yi}{笑|xiào}。{祝|zhù}{大家|dà·jiā}{旅途|lǚ tú}{愉快|yú kuài}！', hu: 'Attól se féljetek, ha rosszul mondtok valamit: legfeljebb együtt nevetünk rajta. Jó utat mindenkinek!', par: true }
    ],
    words: [ { zh: '{药品|yào pǐn}', hu: 'gyógyszer, gyógyszerkészítmény' }, { zh: '{物品|wù pǐn}', hu: 'holmi, tárgy (írott)' }, { zh: '{温差|wēn chā}', hu: 'hőmérséklet-különbség' }, { zh: '{收获|shōu·huò}', hu: 'nyereség; tapasztalatot szerez' }, { zh: '{真实|zhēn shí}', hu: 'valódi' }, { zh: '{旅途|lǚ tú}', hu: 'út, utazás' } ],
    questions: [
      { q: 'Mikor indul a csoport Pekingbe?', a: 'három nap múlva', wrong: ['három hét múlva', 'holnap reggel', 'három hónap múlva'], why: '{再过三天|zàiguò sān tiān} „három nap elteltével".' },
      { q: 'Hová kerüljenek a gyógyszerek?', a: 'a kézipoggyászba', wrong: ['a nagy bőröndbe', 'a szállodai széfbe', 'Li professzorhoz'], why: '{放在随身携带的包里|fàng zài suíshēn xiédài de bāo li}.' },
      { q: 'Miért jó, ha visznek kabátot?', a: 'mert reggel és este sokkal hűvösebb van', wrong: ['mert szeptemberben már havazik', 'mert sokat esik az eső', 'mert hideg van a repülőn'], why: '{早晚温差大|zǎowǎn wēnchā dà}: nagy a napi hőingás.' },
      { q: 'Min múlik, mennyit tanulnak az úton?', a: 'azon, hogy hajlandók-e megszólalni', wrong: ['azon, hány írásjegyet ismernek', 'azon, hány múzeumba mennek el', 'azon, milyen drága a tanfolyam'], why: '{不取决于…，而取决于你愿不愿意开口|bù qǔjuéyú …, ér qǔjuéyú nǐ yuàn bu yuànyì kāikǒu}.' }
    ]
  },
  quiz: [
    { q: '„A megfelelő mennyiségű mozgás segíti az alvást."', a: '{适当|shì dàng}{的|de}{运动|yùn·dòng}{有助于|yǒu zhù yú}{睡眠|shuì mián}。', wrong: ['{适当|shì dàng}{的|de}{运动|yùn·dòng}{睡眠|shuì mián}{有助于|yǒu zhù yú}。', '{有助于|yǒu zhù yú}{适当|shì dàng}{的|de}{运动|yùn·dòng}{睡眠|shuì mián}。', '{睡眠|shuì mián}{有助于|yǒu zhù yú}{运动|yùn·dòng}{的|de}{适当|shì dàng}。'], why: 'A (ami segít) + {有助于|yǒuzhùyú} + B (aminek segít).', point: 1 },
    { q: 'Mi NEM állhat természetesen a {有助于|yǒuzhùyú} után?', a: 'egy személy: {我|wǒ}', wrong: ['egy ige: {提高听力|tígāo tīnglì}', 'egy elvont dolog: {睡眠|shuìmián}', 'egy cselekvés: {减少误会|jiǎnshǎo wùhuì}'], why: 'Személynél így mondjuk: {对我帮助很大|duì wǒ bāngzhù hěn dà}.', point: 1 },
    { q: '„Hogy holnap megyünk-e hegyet mászni, az időjárástól függ."', a: '{明天|míng·tiān}{去|qù}{不|bu}{去|qù}{爬山|pá shān}，{取决于|qǔ jué yú}{天气|tiān·qì}。', wrong: ['{天气|tiān·qì}{取决于|qǔ jué yú}{明天|míng·tiān}{去|qù}{不|bu}{去|qù}{爬山|pá shān}。', '{明天|míng·tiān}{去|qù}{不|bu}{去|qù}{爬山|pá shān}，{天气|tiān·qì}{取决于|qǔ jué yú}。', '{取决于|qǔ jué yú}{明天|míng·tiān}{去|qù}{不|bu}{去|qù}{爬山|pá shān}{天气|tiān·qì}。'], why: 'Elöl áll, ami még nem dőlt el, a {取决于|qǔjuéyú} után pedig az, ami eldönti.', point: 2 },
    { q: 'Mi a {取决于|qǔjuéyú} hétköznapi párja?', a: '{要看|yào kàn}', wrong: ['{难怪|nánguài}', '{多亏|duōkuī}', '{好像|hǎoxiàng}'], why: '{那要看天气|nà yào kàn tiānqì} „az az időjárástól függ".', point: 2 },
    { q: '„Jó érzéke van ahhoz, hogy észrevegye mások erősségeit."', a: '{她|tā}{善于|shàn yú}{发现|fā·xiàn}{别人|bié·rén}{的|de}{优点|yōu·diǎn}。', wrong: ['{她|tā}{发现|fā·xiàn}{善于|shàn yú}{别人|bié·rén}{的|de}{优点|yōu·diǎn}。', '{她|tā}{别人|bié·rén}{的|de}{优点|yōu·diǎn}{善于|shàn yú}{发现|fā·xiàn}。', '{善于|shàn yú}{她|tā}{别人|bié·rén}{发现|fā·xiàn}{的|de}{优点|yōu·diǎn}。'], why: 'A + {善于|shànyú} + ige + tárgy.', point: 3 },
    { q: 'Milyen ember az, aki {乐于助人|lèyú zhùrén}?', a: 'szívesen segít másokon', wrong: ['mindig segítségre szorul', 'szeret viccelődni', 'csak pénzért segít'], why: '{乐于|lèyú} „örömmel teszi", {助人|zhùrén} „segít az embereknek".', point: 3 },
    { q: '„Nem szereti a kólát meg a hasonló édes üdítőket."', a: '{他|tā}{不|bú}{爱|ài}{喝|hē}{可乐|kě lè}{之类|zhī lèi}{的|de}{甜|tián}{饮料|yǐn liào}。', wrong: ['{他|tā}{不|bú}{爱|ài}{喝|hē}{之类|zhī lèi}{的|de}{可乐|kě lè}{甜|tián}{饮料|yǐn liào}。', '{他|tā}{不|bú}{爱|ài}{喝|hē}{可乐|kě lè}{的|de}{之类|zhī lèi}{甜|tián}{饮料|yǐn liào}。', '{他|tā}{之类|zhī lèi}{不|bú}{爱|ài}{喝|hē}{可乐|kě lè}{的|de}{甜|tián}{饮料|yǐn liào}。'], why: 'Példa + {之类|zhīlèi} + {的|de} + a csoport neve.', point: 4 },
    { q: 'Mit jelent: {护照、学生证之类的证件|hùzhào、 xuéshengzhèng zhīlèi de zhèngjiàn}', a: 'útlevél, diákigazolvány és hasonló iratok', wrong: ['csak az útlevél és a diákigazolvány', 'minden irat, kivéve az útlevelet', 'az útlevélhez tartozó diákigazolvány'], why: 'A {之类|zhīlèi} példákkal jelöl ki egy csoportot.', point: 4 },
    { q: '„Mitől félsz? Legfeljebb elölről kezdjük."', a: '{怕|pà}{什么|shén·me}？{大不了|dà bù liǎo}{从头|cóng tóu}{再|zài}{来|lái}。', wrong: ['{怕|pà}{什么|shén·me}？{从头|cóng tóu}{大不了|dà bù liǎo}{来|lái}{再|zài}。', '{大不了|dà bù liǎo}{怕|pà}{什么|shén·me}？{来|lái}{再|zài}{从头|cóng tóu}。', '{怕|pà}{什么|shén·me}？{再|zài}{从头|cóng tóu}{来|lái}{大不了|dà bù liǎo}。'], why: 'A {大不了|dàbùliǎo} a legrosszabb, de még vállalható megoldás előtt áll.', point: 5 },
    { q: 'Hogyan ejtjük a {了|liǎo} írásjegyet a {大不了|dàbùliǎo} szóban?', a: '<i>liǎo</i>', wrong: ['<i>le</i>', '<i>lè</i>', '<i>liào</i>'], why: 'Itt teljes harmadik tónusú: <i>dàbùliǎo</i>.', point: 5 },
    { q: 'Mit jelent: {没什么大不了的|méi shénme dàbùliǎo de}', a: 'Nem nagy ügy.', wrong: ['Nincs belőle nagyobb.', 'Nem történt még meg.', 'Ez nagyon komoly baj.'], why: 'Itt a {大不了|dàbùliǎo} jelző: „komoly, jelentős".' },
    { q: 'Mit jelent: {随身携带|suíshēn xiédài}', a: 'magánál hord', wrong: ['felad a poggyásszal', 'otthon hagy', 'elküld postán'], why: '{随身|suíshēn} „a testével együtt", {携带|xiédài} „visz".' },
    { q: 'Mit jelent: {敢不敢开口|gǎn bu gǎn kāikǒu}', a: 'meg mer-e szólalni', wrong: ['ki meri-e nyitni az ajtót', 'szabad-e enni', 'tud-e énekelni'], why: '{敢|gǎn} „mer", {开口|kāikǒu} „megszólal".' },
    { q: 'Mit kérsz ezzel: {请您说慢一点儿|qǐng nín shuō màn yìdiǎnr}', a: 'hogy lassabban beszéljen', wrong: ['hogy hangosabban beszéljen', 'hogy várjon egy kicsit', 'hogy írja le'], why: '{慢一点儿|màn yìdiǎnr} „egy kicsit lassabban".' },
    { q: 'Mi az {儿化|érhuà}?', a: 'a szóvégi <i>r</i> hang a pekingi beszédben', wrong: ['a gyerekek beszédstílusa', 'a tónusok elhagyása', 'az írásjegyek egyszerűsítése'], why: '{哪儿|nǎr}, {聊天儿|liáotiānr}: a szótag végéhez <i>r</i> kapcsolódik.' },
    { q: 'Miért jó, ha a külföldinél Kínában mindig ott az útlevele?', a: 'vonatjegyhez, szállodához és sok múzeumhoz is kell', wrong: ['mert azzal lehet fizetni a boltban', 'mert helyettesíti a repülőjegyet', 'csak emlékbélyegzők miatt'], why: 'Sok jegy és foglalás névre és okmányszámra szól.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 14. LECKE — 特意 · 特地, 顿时, 颇, 莫非, 恰恰
   ════════════════════════════════════════════════════ */
{
  id: 'l104', no: 104, badge: '14', kicker: 'HSK 6 · 14. lecke', label: 'HSK 6 · 14. lecke',
  title: 'Hutong-séta Wang Minggel — pont ellenkezőleg!',
  lead: 'Úgy mesélsz el egy sétát, hogy élni kezd: valaki külön miattatok csinált valamit (特意, 特地), egy pillanat alatt minden megváltozik (顿时), valami igencsak különleges (颇), játékosan találgatsz (莫非), és rámutatsz a lényegre: épp ellenkezőleg (恰恰).',
  cando: [
    'Elmondod, hogy valaki külön a kedvedért tett valamit: 特意选了一条胡同.',
    'Hirtelen változást írsz le: 顿时安静了.',
    'Írott, választékos szóval fokozol: 颇有特色.',
    'Játékosan találgatsz (莫非…？), és rámutatsz a váratlan lényegre (恰恰相反).'
  ],
  intro: [
    'Szeptember eleje, Peking. A budapesti diákok megérkeztek, délelőttönként Zhang tanárnő órájára járnak. Az első szombaton Wang Ming beváltja az ígéretét: Liu Fanggal együtt elviszi a csapatot egy régi hutongba. (Anna csak a második héten csatlakozik.)',
    'Ebben a leckében az elbeszélés eszközeit tanulod: hogyan lesz a „bementünk, és csend volt" mondatból olyan jelenet, amelyet a hallgató maga előtt lát.'
  ],
  dialogue: {
    title: 'Egy teaház és egy macska',
    scene: 'Szombat délután, egy régi pekingi hutong. Wang Ming, Zsófi, Liu Fang és egy teaház idős gazdája.',
    lines: [
      { who: 'Wang Ming', zh: '{欢迎|huān·yíng}{大家|dà·jiā}{来|lái}{到|dào}{北京|Běi·jīng}！{今天|jīn·tiān}{我|wǒ}{特意|tè yì}{选|xuǎn}{了|le}{一|yì}{条|tiáo}{游客|yóu·kè}{少|shǎo}{的|de}{胡同|hú tòng}，{带|dài}{你们|nǐ·men}{看看|kàn·kan}{老北京|lǎo Běi·jīng}{人|rén}{的|de}{生活|shēng·huó}。', hu: 'Üdv mindenkinek Pekingben! Ma külön olyan hutongot választottam, ahol kevés a turista, hogy lássátok, hogyan élnek az igazi régi pekingiek.' },
      { who: 'Zsófi', zh: '{真|zhēn}{安静|ān·jìng}！{从|cóng}{大街|dà jiē}{上|shang}{一|yì}{拐|guǎi}{进来|jìn·lai}，{汽车|qì chē}{的|de}{声音|shēng yīn}{顿时|dùn shí}{就|jiù}{听|tīng}{不|bu}{见|jiàn}{了|le}。', hu: 'De csend van! Ahogy bekanyarodtunk a főutcáról, egyszeriben eltűnt az autók zaja.' },
      { who: 'Liu Fang', zh: '{你们|nǐ·men}{看|kàn}，{这|zhè}{家|jiā}{小|xiǎo}{茶馆|chá·guǎn}{颇有|pō yǒu}{特色|tè sè}，{门口|mén kǒu}{还|hái}{挂|guà}{着|zhe}{两|liǎng}{个|ge}{红|hóng}{灯笼|dēng·long}。', hu: 'Nézzétek, ennek a kis teaháznak igencsak megvan a maga hangulata, a kapuban még két piros lampion is lóg.' },
      { who: 'Zsófi', zh: '{可是|kě·shì}{里面|lǐ·miàn}{没有|méi·yǒu}{人|rén}，{只有|zhǐ yǒu}{一|yì}{只|zhī}{猫|māo}{坐|zuò}{在|zài}{椅子|yǐ·zi}{上|shang}。{莫非|mò fēi}{它|tā}{就|jiù}{是|shì}{老板|lǎo·bǎn}？', hu: 'De bent nincs senki, csak egy macska ül a széken. Csak nem ő a tulajdonos?' },
      { who: 'Wang Ming', zh: '{哈哈|hā·hā}，{老板|lǎo·bǎn}{来|lái}{了|le}！{大爷|dà·ye}，{您|nín}{好|hǎo}！{这些|zhè·xiē}{同学|tóng xué}{是|shì}{特地|tè dì}{从|cóng}{匈牙利|Xiōng·yá·lì}{来|lái}{学|xué}{汉语|Hàn yǔ}{的|de}。', hu: 'Haha, ott jön a tulajdonos! Jó napot, bácsi! Ezek a diákok külön azért jöttek Magyarországról, hogy kínaiul tanuljanak.' },
      { who: 'Zsófi', zh: '{您|nín}{好|hǎo}！{不过|bú guò}{北京|Běi·jīng}{人|rén}{说话|shuō huà}{太|tài}{快|kuài}{了|le}，{我|wǒ}{常常|cháng·cháng}{听|tīng}{不|bu}{懂|dǒng}。', hu: 'Jó napot! Csak hát a pekingiek olyan gyorsan beszélnek, hogy gyakran nem értem.' },
      { who: 'Teaházas', zh: '{听|tīng}{不|bu}{懂|dǒng}{才|cái}{好|hǎo}{呢|ne}！{恰恰|qià qià}{因为|yīn·wèi}{听|tīng}{不|bu}{懂|dǒng}，{你|nǐ}{才|cái}{会|huì}{多|duō}{问|wèn}、{多|duō}{聊|liáo}。{来|lái}，{进来|jìn·lai}{喝茶|hē chá}！', hu: 'Annál jobb! Éppen azért fogsz többet kérdezni és beszélgetni, mert nem érted. Gyertek, igyatok egy teát!' }
    ],
    notes: [
      'A {大爷|dàye} idős férfi udvarias, közvetlen megszólítása Észak-Kínában, nagyjából „bácsi". A második szótag itt könnyű: <i>dàye</i>.',
      'A {才…呢|cái … ne} élénk ellentmondás: {听不懂才好呢|tīng bu dǒng cái hǎo ne} „épp az a jó, ha nem érted!" A mondat végén a {呢|ne} nyomatékosít.',
      'A {一拐进来，…就…|yì guǎi jìnlai, … jiù …} a {一…就|yī … jiù} szerkezet (HSK 3 11. lecke): „amint bekanyarodtunk, máris …".'
    ]
  },
  points: [
    {
      title: '{特意|tèyì} · {特地|tèdì}', sub: 'külön azért, kifejezetten',
      pattern: 'A + {特意|tè yì} / {特地|tè dì} + ige',
      body: 'A {特意|tèyì} és a {特地|tèdì} azt mondja el, hogy valaki <b>külön, egy bizonyos célért vagy valakinek a kedvéért</b> tesz valamit: figyelmesség vagy fáradság van mögötte. Az ige előtt áll, és legtöbbször felcserélhetők.',
      more: [
        'Árnyalatnyi különbség: a {特意|tèyì} a szándékot, a figyelmességet emeli ki, a {特地|tèdì} inkább a külön fáradságot, például a külön megtett utat.',
        'Ne keverd össze a {故意|gùyì} szóval (HSK 5 9. lecke): az is „szándékosan", de rendszerint rosszallással. A {特别|tèbié} pedig „különösen": fokozat, nem szándék.'
      ],
      examples: [
        { zh: '{他|tā}{特意|tè yì}{早起|zǎo qǐ}，{给|gěi}{我们|wǒ·men}{做|zuò}{了|le}{早饭|zǎo·fàn}。', hu: 'Külön korán kelt, hogy reggelit készítsen nekünk.' },
        { zh: '{为了|wèi·le}{见|jiàn}{老同学|lǎo tóng xué}，{她|tā}{特地|tè dì}{从|cóng}{广州|Guǎng·zhōu}{飞|fēi}{来|lái}。', hu: 'Külön azért repült ide Kantonból, hogy találkozzon a régi osztálytársaival.' },
        { zh: '{这|zhè}{块|kuài}{蛋糕|dàn·gāo}{是|shì}{我|wǒ}{特意|tè yì}{给|gěi}{你|nǐ}{留|liú}{的|de}。', hu: 'Ezt a szelet tortát kifejezetten neked tettem félre.' }
      ],
      mistakes: [
        { bad: '{他|tā}{生气|shēng qì}{了|le}，{特意|tè yì}{打破|dǎ pò}{了|le}{我|wǒ}{的|de}{杯子|bēi·zi}。', good: '{他|tā}{生气|shēng qì}{了|le}，{故意|gù yì}{打破|dǎ pò}{了|le}{我|wǒ}{的|de}{杯子|bēi·zi}。', why: 'Rossz szándéknál {故意|gùyì} kell; a {特意|tèyì} figyelmességet, jó célt sejtet.' }
      ]
    },
    {
      title: '{顿时|dùnshí}', sub: 'egyszeriben, abban a pillanatban',
      pattern: 'ok / esemény + ，A + {顿时|dùn shí} + változás',
      body: 'A {顿时|dùnshí} azt írja le, hogy egy esemény hatására <b>egyetlen pillanat alatt megváltozik a helyzet vagy a hangulat</b>. Elbeszélésben használjuk, már megtörtént dologról. Utána többnyire változás áll, ezért gyakori a mondatban a {了|le} és a {起来|qǐlai}.',
      more: [
        'Kérésben, felszólításban és jövőbeli tervnél nem állhat: ott a {马上|mǎshàng} vagy a {立刻|lìkè} a megfelelő szó.',
        'Gyakori társai: {顿时安静下来|dùnshí ānjìng xiàlai} „egyszeriben elcsendesedik", {顿时明白了|dùnshí míngbai le} „egy pillanat alatt megérti".'
      ],
      examples: [
        { zh: '{听|tīng}{到|dào}{这|zhè}{个|ge}{好|hǎo}{消息|xiāo·xi}，{大家|dà·jiā}{顿时|dùn shí}{欢呼|huān hū}{起来|qǐ·lai}。', hu: 'A jó hír hallatán egyszeriben mindenki ujjongani kezdett.' },
        { zh: '{灯|dēng}{一|yì}{关|guān}，{房间|fáng·jiān}{里|li}{顿时|dùn shí}{暗|àn}{了|le}{下来|xià·lai}。', hu: 'Ahogy lekapcsolták a lámpát, a szobában egy pillanat alatt sötét lett.' },
        { zh: '{她|tā}{一|yì}{开口|kāi kǒu}，{全场|quán chǎng}{顿时|dùn shí}{安静|ān·jìng}{了|le}。', hu: 'Amint megszólalt, az egész terem egyszeriben elcsendesedett.' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{顿时|dùn shí}{来|lái}{我|wǒ}{办公室|bàn gōng shì}！', good: '{你|nǐ}{马上|mǎ shàng}{来|lái}{我|wǒ}{办公室|bàn gōng shì}！', why: 'A {顿时|dùnshí} megtörtént változást mesél el, felszólításban nem állhat.' }
      ]
    },
    {
      title: '{颇|pō}', sub: 'igencsak, meglehetősen — írottan',
      pattern: '{颇|pō} + egy szótag · {颇为|pō wéi} + két szótag · {颇有|pō yǒu} + főnév',
      body: 'A {颇|pō} <b>a {很|hěn} választékos, írott párja</b>: „igencsak, meglehetősen". Cikkekben, ismertetőkben, művelt beszédben gyakori. Rendszerint rövid, kész kapcsolatokban áll: {颇有特色|pōyǒu tèsè} „igencsak egyedi", {颇受欢迎|pōshòu huānyíng} „igen népszerű".',
      more: [
        'Két szótagos melléknév elé inkább a {颇为|pōwéi} kerül, így lesz jó a mondat ritmusa: {颇为复杂|pōwéi fùzá} „meglehetősen bonyolult".',
        'Laza csevegésben mesterkéltnek hat: barátnak mondd azt, hogy {挺有意思的|tǐng yǒuyìsi de}. Más fokozó szóval ({很|hěn}, {非常|fēicháng}, {…极了|jíle}) nem állhat együtt.'
      ],
      examples: [
        { zh: '{这|zhè}{家|jiā}{小|xiǎo}{店|diàn}{颇受|pō shòu}{年轻|nián·qīng}{人|rén}{欢迎|huān·yíng}。', hu: 'Ez a kis üzlet igen népszerű a fiatalok körében.' },
        { zh: '{他|tā}{对|duì}{中国|Zhōng·guó}{历史|lì·shǐ}{颇有|pō yǒu}{研究|yán jiū}。', hu: 'Igencsak jártas a kínai történelemben.' },
        { zh: '{这|zhè}{个|ge}{问题|wèn·tí}{颇为|pō wéi}{复杂|fù zá}，{一时|yì shí}{说|shuō}{不|bu}{清|qīng}。', hu: 'Ez a kérdés meglehetősen bonyolult, így hirtelen nem lehet elmagyarázni.' }
      ],
      mistakes: [
        { bad: '{这|zhè}{家|jiā}{茶馆|chá·guǎn}{颇|pō}{很|hěn}{有|yǒu}{特色|tè sè}。', good: '{这|zhè}{家|jiā}{茶馆|chá·guǎn}{颇有|pō yǒu}{特色|tè sè}。', why: 'A {颇|pō} maga a fokozó szó, nem kell mellé {很|hěn}.' }
      ]
    },
    {
      title: '{莫非|mòfēi}', sub: 'csak nem …? talán …?',
      pattern: '(jel / megfigyelés) + ，{莫非|mò fēi} + feltételezés + ？',
      body: 'A {莫非|mòfēi} <b>egy megfigyelésből találgat</b>: „csak nem …?" A beszélő sejt valamit, de nem biztos benne. Elsősorban írott, irodalmias szó; beszédben kicsit színpadias, ezért játékos hatású.',
      more: [
        'A mondat elején vagy az alany után is állhat: {莫非你忘了？|mòfēi nǐ wàng le?} és {你莫非忘了？|nǐ mòfēi wàng le?} egyaránt jó.',
        'A {难道|nándào} (HSK 4 9. lecke) erősebb: azzal rendszerint nem találgatunk, hanem vitatkozunk („csak nem azt akarod mondani, hogy …?"). A {莫非|mòfēi} valódi sejtés.'
      ],
      examples: [
        { zh: '{灯|dēng}{都|dōu}{关|guān}{了|le}，{莫非|mò fēi}{他们|tā·men}{已经|yǐ·jīng}{睡|shuì}{了|le}？', hu: 'Minden lámpa ki van kapcsolva — csak nem alszanak már?' },
        { zh: '{他|tā}{一直|yì zhí}{没|méi}{回信|huí xìn}，{莫非|mò fēi}{出|chū}{了|le}{什么|shén·me}{事|shì}？', hu: 'Azóta sem válaszolt, csak nem történt vele valami?' },
        { zh: '{你|nǐ}{今天|jīn·tiān}{这么|zhè·me}{高兴|gāo·xìng}，{莫非|mò fēi}{有|yǒu}{什么|shén·me}{好|hǎo}{消息|xiāo·xi}？', hu: 'Ma olyan jókedvű vagy, talán van valami jó híred?' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{觉得|jué·de}{莫非|mò fēi}{他|tā}{病|bìng}{了|le}。', good: '{他|tā}{没|méi}{来|lái}，{莫非|mò fēi}{是|shì}{病|bìng}{了|le}？', why: 'A {莫非|mòfēi} kérdő sejtés: nem állhat a {我觉得|wǒ juéde} mögött, és kérdőjellel zárjuk.' }
      ]
    },
    {
      title: '{恰恰|qiàqià}', sub: 'éppen, pontosan (az); épp ellenkezőleg',
      pattern: '{恰恰|qià qià} + {是|shì} / {因为|yīn·wèi} / {相反|xiāng·fǎn} …',
      body: 'A {恰恰|qiàqià} <b>rámutat arra az egy pontra, amely a vártnak ellentmond vagy a lényeg</b>: „éppen az, pontosan az". Leggyakoribb kapcsolata a {恰恰相反|qiàqià xiāngfǎn} „épp ellenkezőleg", amely önálló válasz is lehet.',
      more: [
        'Ne keverd össze a {恰好|qiàhǎo} szóval (HSK 5 4. lecke): az szerencsés egybeesés („épp jókor, épp annyi"), a {恰恰|qiàqià} pedig érvel és kiemel.',
        'Mindig az elé kerül, amit kiemel: {问题恰恰出在这里|wèntí qiàqià chū zài zhèlǐ} „a baj épp itt van".'
      ],
      examples: [
        { zh: '{我|wǒ}{以为|yǐ wéi}{他|tā}{会|huì}{生气|shēng qì}，{恰恰|qià qià}{相反|xiāng·fǎn}，{他|tā}{笑|xiào}{了|le}。', hu: 'Azt hittem, mérges lesz. Épp ellenkezőleg: elnevette magát.' },
        { zh: '{问题|wèn·tí}{恰恰|qià qià}{出|chū}{在|zài}{这里|zhè·lǐ}。', hu: 'A baj épp itt van.' },
        { zh: '{他|tā}{什么|shén·me}{都|dōu}{有|yǒu}，{最|zuì}{缺|quē}{的|de}{恰恰|qià qià}{是|shì}{时间|shí·jiān}。', hu: 'Mindene megvan, és éppen idője van a legkevesebb.' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{来|lái}{得|de}{恰恰|qià qià}，{我们|wǒ·men}{正要|zhèng yào}{吃|chī}{饭|fàn}。', good: '{你|nǐ}{来|lái}{得|de}{正好|zhèng hǎo}，{我们|wǒ·men}{正要|zhèng yào}{吃|chī}{饭|fàn}。', why: 'A {恰恰|qiàqià} nem állhat az ige után kiegészítőként; „épp jókor" = {正好|zhènghǎo}.' }
      ]
    }
  ],
  phrases: [
    { zh: '{恰恰|qià qià}{相反|xiāng·fǎn}！', hu: 'Épp ellenkezőleg!' },
    { zh: '{麻烦|má·fan}{您|nín}{帮|bāng}{我们|wǒ·men}{拍|pāi}{张|zhāng}{照|zhào}，{好|hǎo}{吗|ma}？', hu: 'Megkérhetem, hogy készítsen rólunk egy képet?' },
    { zh: '{我们|wǒ·men}{随便|suí biàn}{看看|kàn·kan}。', hu: 'Csak nézelődünk.' },
    { zh: '{您|nín}{慢走|màn zǒu}，{有|yǒu}{空儿|kòngr}{再|zài}{来|lái}！', hu: 'Minden jót, jöjjön máskor is! (búcsúzó házigazda)' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{特意|tè yì}', pinyin: 'tèyì', hu: 'külön azért, kifejezetten (figyelmességből)' },
        { zh: '{特地|tè dì}', pinyin: 'tèdì', hu: 'külön azért (fáradságot vállalva)' },
        { zh: '{顿时|dùn shí}', pinyin: 'dùnshí', hu: 'egyszeriben, abban a pillanatban' },
        { zh: '{颇|pō}', pinyin: 'pō', hu: 'igencsak, meglehetősen (írott)' },
        { zh: '{莫非|mò fēi}', pinyin: 'mòfēi', hu: 'csak nem …? talán …?' },
        { zh: '{恰恰|qià qià}', pinyin: 'qiàqià', hu: 'éppen, pontosan (az)' },
        { zh: '{特色|tè sè}', pinyin: 'tèsè', hu: 'jellegzetesség, egyedi hangulat' },
        { zh: '{大爷|dà·ye}', pinyin: 'dàye', hu: 'bácsi (idős férfi megszólítása)' },
        { zh: '{欢呼|huān hū}', pinyin: 'huānhū', hu: 'ujjong, éljenez' },
        { zh: '{消失|xiāo shī}', pinyin: 'xiāoshī', hu: 'eltűnik' },
        { zh: '{复杂|fù zá}', pinyin: 'fùzá', hu: 'bonyolult' },
        { zh: '{相反|xiāng·fǎn}', pinyin: 'xiāngfǎn', hu: 'ellentétes; ellenkezőleg' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{全场|quán chǎng}', pinyin: 'quánchǎng', hu: 'az egész terem, az összes jelenlévő' },
        { zh: '{大街|dà jiē}', pinyin: 'dàjiē', hu: 'főutca, széles utca' },
        { zh: '{有年头|yǒu nián tóu}', pinyin: 'yǒuniántóu', hu: 'régi, sok éves (múltja van)' },
        { zh: '{回信|huí xìn}', pinyin: 'huíxìn', hu: 'válaszol (levélre); válaszlevél' }
      ] }
  ],
  culture: [
    { title: 'A kapu elárulja a gazdáját', text: 'A hutongok kapui sokat mesélnek. A bejárat két oldalán faragott kőtámasz, fölötte díszes fagerendavégek ülnek: régen minél rangosabb volt a család, annál díszesebb lehetett a kapu. Házasságnál a hasonló rangú családokra ma is azt mondják: {门当户对|méndānghùduì} — „a kapuk összeillenek".' },
    { title: 'Rokonnak szólítani az idegent', text: 'Kínában az ismeretlent is családtagként szólítják meg: idős férfi Északon {大爷|dàye} „bácsi", idős nő {大妈|dàmā} „néni", középkorú nő {阿姨|āyí}. Barátságos és tisztelettudó. A korral azért óvatosan: ha valaki csak néhány évvel idősebb nálad, a {大妈|dàmā} sértő lehet.' }
  ],
  reading: {
    title: '{胡同|hú tòng}{里|li}{的|de}{下午|xià·wǔ}', titleHu: 'Délután a hutongban',
    text: [
      { zh: '{星期六|xīng·qī·liù}{下午|xià·wǔ}，{王明|Wáng Míng}{特意|tè yì}{带|dài}{学生们|xué·sheng·men}{去|qù}{了|le}{一|yì}{条|tiáo}{游客|yóu·kè}{不|bù}{多|duō}{的|de}{胡同|hú tòng}。', hu: 'Szombat délután Wang Ming külön egy olyan hutongba vitte a diákokat, ahol kevés a turista.' },
      { zh: '{一|yì}{走|zǒu}{进|jìn}{胡同|hú tòng}，{大街|dà jiē}{上|shang}{的|de}{声音|shēng yīn}{顿时|dùn shí}{消失|xiāo shī}{了|le}，{只|zhǐ}{听见|tīng·jiàn}{几|jǐ}{只|zhī}{鸟|niǎo}{在|zài}{叫|jiào}。', hu: 'Amint beléptek a hutongba, a főutca zaja egyszeriben eltűnt, csak néhány madár hangja hallatszott.' },
      { zh: '{他们|tā·men}{走|zǒu}{进|jìn}{一|yì}{家|jiā}{颇有|pō yǒu}{年头|nián tóu}{的|de}{茶馆|chá·guǎn}，{墙|qiáng}{上|shang}{挂|guà}{满|mǎn}{了|le}{老照片|lǎo zhào piàn}。', hu: 'Bementek egy igencsak régi teaházba, amelynek a falait beborították a régi fényképek.', par: true },
      { zh: '{老板|lǎo·bǎn}{说|shuō}，{这|zhè}{座|zuò}{房子|fáng·zi}{是|shì}{他|tā}{爷爷|yé·ye}{留下来|liú xià·lai}{的|de}，{已经|yǐ·jīng}{快|kuài}{一百|yì bǎi}{年|nián}{了|le}。', hu: 'A tulajdonos elmondta, hogy a házat a nagyapja hagyta rá, és lassan százéves.' },
      { zh: '{一|yí}{个|ge}{学生|xué·sheng}{问|wèn}：“{现在|xiàn·zài}{的|de}{年轻|nián·qīng}{人|rén}{都|dōu}{爱|ài}{喝|hē}{咖啡|kā·fēi}，{您|nín}{不|bù}{担心|dān xīn}{没有|méi·yǒu}{客人|kè·rén}{吗|ma}？”', hu: 'Az egyik diák megkérdezte: „A mai fiatalok mind a kávét szeretik. Nem aggódik, hogy nem lesz vendége?"', par: true },
      { zh: '{老板|lǎo·bǎn}{笑|xiào}{着|zhe}{说|shuō}：“{恰恰|qià qià}{相反|xiāng·fǎn}！{最近|zuì jìn}{来|lái}{得|de}{最多|zuì duō}{的|de}{就|jiù}{是|shì}{年轻|nián·qīng}{人|rén}。”', hu: 'A tulajdonos nevetve felelt: „Épp ellenkezőleg! Mostanában a fiatalok járnak ide a legtöbbet."' }
    ],
    words: [ { zh: '{消失|xiāo shī}', hu: 'eltűnik' }, { zh: '{鸟|niǎo}', hu: 'madár' }, { zh: '{有年头|yǒu nián tóu}', hu: 'régi, sok éves' }, { zh: '{挂满|guà mǎn}', hu: 'teleaggat, beborít' }, { zh: '{留下来|liú xià·lai}', hu: 'hátrahagy, örökül hagy' }, { zh: '{客人|kè·rén}', hu: 'vendég' } ],
    questions: [
      { q: 'Milyen hutongba vitte Wang Ming a diákokat?', a: 'ahol kevés a turista', wrong: ['ahol a legtöbb a bolt', 'ahol ő maga lakik', 'ahol az egyetem áll'], why: '{游客不多的胡同|yóukè bù duō de hútòng}.' },
      { q: 'Mit hallottak, amikor beléptek a hutongba?', a: 'néhány madarat', wrong: ['autók zaját', 'zenét egy teaházból', 'gyerekek nevetését'], why: '{只听见几只鸟在叫|zhǐ tīngjiàn jǐ zhī niǎo zài jiào}.' },
      { q: 'Kitől maradt a ház a tulajdonosra?', a: 'a nagyapjától', wrong: ['a tanárától', 'egy szomszédjától', 'a nagynénjétől'], why: '{是他爷爷留下来的|shì tā yéye liúxiàlai de}.' },
      { q: 'Kik járnak mostanában legtöbbet a teaházba?', a: 'a fiatalok', wrong: ['a külföldi turisták', 'a nyugdíjasok', 'a szomszéd üzlet dolgozói'], why: '{最近来得最多的就是年轻人|zuìjìn lái de zuìduō de jiù shì niánqīng rén}.' }
    ]
  },
  quiz: [
    { q: '„Ezt a szelet tortát kifejezetten neked tettem félre."', a: '{这|zhè}{块|kuài}{蛋糕|dàn·gāo}{是|shì}{我|wǒ}{特意|tè yì}{给|gěi}{你|nǐ}{留|liú}{的|de}。', wrong: ['{这|zhè}{块|kuài}{蛋糕|dàn·gāo}{是|shì}{我|wǒ}{给|gěi}{你|nǐ}{留|liú}{特意|tè yì}{的|de}。', '{特意|tè yì}{这|zhè}{块|kuài}{蛋糕|dàn·gāo}{是|shì}{你|nǐ}{给|gěi}{我|wǒ}{留|liú}{的|de}。', '{这|zhè}{块|kuài}{蛋糕|dàn·gāo}{特意|tè yì}{是|shì}{我|wǒ}{留|liú}{给|gěi}{的|de}{你|nǐ}。'], why: 'A {特意|tèyì} az igés rész ({给你留|gěi nǐ liú}) elé kerül.', point: 1 },
    { q: 'Valaki rosszindulatból összetöri a poharadat. Melyik szó illik ide?', a: '{故意|gùyì}', wrong: ['{特意|tèyì}', '{特地|tèdì}', '{特别|tèbié}'], why: 'A {故意|gùyì} rosszalló „szándékosan"; a {特意|tèyì} és a {特地|tèdì} jó célt sejtet.', point: 1 },
    { q: '„Amint megszólalt, az egész terem egyszeriben elcsendesedett."', a: '{她|tā}{一|yì}{开口|kāi kǒu}，{全场|quán chǎng}{顿时|dùn shí}{安静|ān·jìng}{了|le}。', wrong: ['{她|tā}{一|yì}{开口|kāi kǒu}，{全场|quán chǎng}{安静|ān·jìng}{顿时|dùn shí}{了|le}。', '{她|tā}{顿时|dùn shí}{开口|kāi kǒu}，{一|yì}{全场|quán chǎng}{安静|ān·jìng}{了|le}。', '{全场|quán chǎng}{一|yí}{顿时|dùn shí}，{她|tā}{安静|ān·jìng}{开口|kāi kǒu}{了|le}。'], why: 'Esemény + ，A + {顿时|dùnshí} + változás.', point: 2 },
    { q: 'Melyik mondatba NEM illik a {顿时|dùnshí}?', a: '„Azonnal gyere ide!"', wrong: ['„Egyszeriben csend lett."', '„Egy pillanat alatt mindent megértett."', '„A hírre mindenki ujjongani kezdett."'], why: 'Felszólításban {马上|mǎshàng} vagy {立刻|lìkè} kell; a {顿时|dùnshí} elbeszélő szó.', point: 2 },
    { q: '„Igencsak jártas a kínai történelemben."', a: '{他|tā}{对|duì}{中国|Zhōng·guó}{历史|lì·shǐ}{颇有|pō yǒu}{研究|yán jiū}。', wrong: ['{他|tā}{颇有|pō yǒu}{对|duì}{中国|Zhōng·guó}{历史|lì·shǐ}{研究|yán jiū}。', '{他|tā}{对|duì}{颇有|pō yǒu}{中国|Zhōng·guó}{历史|lì·shǐ}{研究|yán jiū}。', '{颇有|pō yǒu}{他|tā}{研究|yán jiū}{对|duì}{中国|Zhōng·guó}{历史|lì·shǐ}。'], why: '{对|duì} + téma + {颇有研究|pōyǒu yánjiū}.', point: 3 },
    { q: 'Hol hangzik legtermészetesebben a {颇|pō}?', a: 'egy kiállítás ismertetőjében', wrong: ['baráti csevegésben', 'kisgyerekhez beszélve', 'telefonos rendelésnél'], why: 'Írott, választékos szó; csevegésben {很|hěn} vagy {挺…的|tǐng … de}.', point: 3 },
    { q: '„Minden lámpa ki van kapcsolva — csak nem alszanak már?"', a: '{灯|dēng}{都|dōu}{关|guān}{了|le}，{莫非|mò fēi}{他们|tā·men}{已经|yǐ·jīng}{睡|shuì}{了|le}？', wrong: ['{莫非|mò fēi}{灯|dēng}{都|dōu}{关|guān}{了|le}，{他们|tā·men}{已经|yǐ·jīng}{睡|shuì}{了|le}。', '{灯|dēng}{都|dōu}{关|guān}{了|le}，{他们|tā·men}{已经|yǐ·jīng}{睡|shuì}{莫非|mò fēi}{了|le}？', '{灯|dēng}{莫非|mò fēi}{都|dōu}，{关|guān}{了|le}{他们|tā·men}{已经|yǐ·jīng}{睡|shuì}{了|le}？'], why: 'Megfigyelés + ，{莫非|mòfēi} + feltételezés + ？', point: 4 },
    { q: 'Mit fejez ki a {莫非|mòfēi}?', a: 'egy jelből levont, bizonytalan sejtést', wrong: ['biztos tudást', 'szigorú tiltást', 'udvarias kérést'], why: '„Csak nem …?" — a beszélő találgat.', point: 4 },
    { q: '„Azt hittem, mérges lesz. Épp ellenkezőleg: elnevette magát."', a: '{我|wǒ}{以为|yǐ wéi}{他|tā}{会|huì}{生气|shēng qì}，{恰恰|qià qià}{相反|xiāng·fǎn}，{他|tā}{笑|xiào}{了|le}。', wrong: ['{我|wǒ}{以为|yǐ wéi}{他|tā}{会|huì}{生气|shēng qì}，{相反|xiāng·fǎn}{恰恰|qià qià}，{他|tā}{笑|xiào}{了|le}。', '{恰恰|qià qià}{我|wǒ}{相反|xiāng·fǎn}{以为|yǐ wéi}{他|tā}{会|huì}{生气|shēng qì}，{他|tā}{笑|xiào}{了|le}。', '{我|wǒ}{以为|yǐ wéi}{他|tā}{恰恰|qià qià}{会|huì}{笑|xiào}，{相反|xiāng·fǎn}{他|tā}{生气|shēng qì}{了|le}。'], why: 'A {恰恰相反|qiàqià xiāngfǎn} kész kapcsolat, ebben a sorrendben.', point: 5 },
    { q: 'Mi a különbség: {恰好|qiàhǎo} és {恰恰|qiàqià}?', a: 'az első szerencsés egybeesés, a második a lényegre mutat rá', wrong: ['az első tagadás, a második kérdés', 'az első jövő idejű, a második múlt idejű', 'az első a mondat végén, a második az elején áll'], why: '{恰好|qiàhǎo} „épp jókor", {恰恰|qiàqià} „éppen az (és nem más)".', point: 5 },
    { q: 'Mit jelent: {听不懂才好呢|tīng bu dǒng cái hǎo ne}', a: 'Épp az a jó, ha nem érted!', wrong: ['Csak akkor jó, ha mindent értesz.', 'Nem baj, majd megtanulod.', 'Milyen kár, hogy nem érted!'], why: 'A {才…呢|cái … ne} élénken ellentmond a várakozásnak.' },
    { q: 'Kit szólítanak Észak-Kínában így: {大爷|dàye}?', a: 'egy idős férfit', wrong: ['egy fiatal nőt', 'a főnököt', 'egy kisfiút'], why: 'Udvarias, közvetlen „bácsi".' },
    { q: 'Mit jelent: {颇有年头|pōyǒu niántóu}', a: 'igencsak régi, nagy múltú', wrong: ['még egy éve sincs meg', 'minden évben megújul', 'évekig zárva volt'], why: '{有年头|yǒuniántóu} „sok éves, múltja van".' },
    { q: 'Mit mondasz, ha csak nézelődsz egy boltban?', a: '{我们随便看看|wǒmen suíbiàn kànkan}', wrong: ['{您慢走|nín mànzǒu}', '{恰恰相反|qiàqià xiāngfǎn}', '{有空儿再来|yǒu kòngr zài lái}'], why: '{随便看看|suíbiàn kànkan} „csak úgy nézelődünk".' },
    { q: 'Mit jelent: {门当户对|méndānghùduì}?', a: 'hasonló rangú, összeillő családok', wrong: ['szomszédok, akik nem beszélnek egymással', 'nyitott kapu a vendégeknek', 'ház két bejárattal'], why: '„A kapuk összeillenek" — házasságnál mondják.' },
    { q: 'Mit jelent: {挂满了老照片|guà mǎn le lǎozhàopiàn}', a: 'tele van aggatva régi fényképekkel', wrong: ['eladtak néhány régi fényképet', 'leesett egy régi fénykép', 'lefényképezték az idős embert'], why: 'Ige + {满|mǎn}: „tele-".' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 15. LECKE — 无不, 有所, 足以, 出于, 巴不得
   ════════════════════════════════════════════════════ */
{
  id: 'l105', no: 105, badge: '15', kicker: 'HSK 6 · 15. lecke', label: 'HSK 6 · 15. lecke',
  title: 'Búcsúest Pekingben — két hét is elég egy barátsághoz',
  lead: 'Búcsúzol, értékelsz és köszönetet mondasz: kivétel nélkül mindenkiről beszélsz (无不), mértéktartóan jelzed a fejlődést (有所), megmondod, mi mire elég (足以), milyen indíték van valami mögött (出于), és mit szeretnél a legjobban (巴不得).',
  cando: [
    'Kivétel nélkül mindenkiről állítasz valamit: 在场的人无不感动.',
    'Mértéktartóan jelzed a változást: 口语有所提高.',
    'Megmondod, mi mire elég vagy kevés: 足以…, 不足以….',
    'Megnevezed egy tett belső indítékát (出于好奇), és elmondod, mire vágysz igazán (巴不得…).'
  ],
  intro: [
    'Elrepült a két hét. Az utolsó estén a diákok, a tanárok és a támogatók együtt ünnepelnek: Anna a második hétre érkezett meg Budapestről, Chen igazgató pedig Sanghajból utazott fel. Zhang tanárnő az utolsó oklevelét adja át a nyugdíj előtt.',
    'Ebben a leckében a rövid ünnepi beszédek nyelvét tanulod: hogyan lehet választékosan, de szívből szólni. Írott fordulatok ({无不|wúbù}, {有所|yǒusuǒ}, {足以|zúyǐ}, {出于|chūyú}) és egy nagyon is élő beszélt szó ({巴不得|bābude}) váltja egymást.'
  ],
  dialogue: {
    title: 'Az utolsó oklevél',
    scene: 'Péntek este, a pekingi egyetem kisterme. Zhang tanárnő, Chen igazgató, Zsófi és Anna.',
    lines: [
      { who: 'Zhang tanárnő', zh: '{同学们|tóng xué·men}，{两|liǎng}{周|zhōu}{过|guò}{得|de}{真|zhēn}{快|kuài}！{你们|nǐ·men}{的|de}{口语|kǒu yǔ}{都|dōu}{有所|yǒu suǒ}{提高|tí gāo}，{我|wǒ}{非常|fēi·cháng}{高兴|gāo·xìng}。', hu: 'Kedves diákok, de gyorsan elszaladt ez a két hét! Mindannyiótok beszédkészsége fejlődött valamelyest, nagyon örülök.' },
      { who: 'Chen', zh: '{听说|tīng shuō}{大家|dà·jiā}{每|měi}{天|tiān}{都|dōu}{去|qù}{胡同|hú tòng}{里|li}{跟|gēn}{大爷|dà·ye}{大妈|dà mā}{聊天儿|liáo tiānr}，{老师们|lǎo shī·men}{无不|wú bù}{称赞|chēng zàn}{你们|nǐ·men}{的|de}{勇气|yǒng qì}。', hu: 'Úgy hallom, minden nap a hutongokba jártatok, hogy a bácsikkal, nénikkel beszélgessetek. Nincs olyan tanár, aki ne dicsérné a bátorságotokat.' },
      { who: 'Zsófi', zh: '{谢谢|xiè·xie}{陈|Chén}{经理|jīng·lǐ}！{说实话|shuō shí huà}，{我|wǒ}{巴不得|bā·bu·de}{再|zài}{住|zhù}{两|liǎng}{个|ge}{月|yuè}！', hu: 'Köszönjük, Chen igazgató úr! Őszintén szólva, én örömmel maradnék még két hónapot!' },
      { who: 'Anna', zh: '{两|liǎng}{周|zhōu}{不足以|bù zú yǐ}{了解|liǎo·jiě}{一|yí}{个|ge}{国家|guó jiā}，{却|què}{足以|zú yǐ}{交|jiāo}{到|dào}{几|jǐ}{个|ge}{好|hǎo}{朋友|péng·you}。', hu: 'Két hét nem elég ahhoz, hogy megismerjünk egy országot, de elég ahhoz, hogy néhány jó barátra leljünk.' },
      { who: 'Zsófi', zh: '{张|Zhāng}{老师|lǎo·shī}，{当初|dāng chū}{我|wǒ}{学|xué}{汉语|Hàn yǔ}{只是|zhǐ shì}{出于|chū yú}{好奇|hào qí}，{现在|xiàn·zài}{我|wǒ}{想|xiǎng}{当|dāng}{汉语|Hàn yǔ}{老师|lǎo·shī}{了|le}！', hu: 'Zhang tanárnő, annak idején puszta kíváncsiságból kezdtem kínaiul tanulni, most viszont kínaitanár szeretnék lenni!' },
      { who: 'Zhang tanárnő', zh: '{听|tīng}{到|dào}{这|zhè}{句|jù}{话|huà}，{我|wǒ}{比|bǐ}{收|shōu}{到|dào}{什么|shén·me}{礼物|lǐ·wù}{都|dōu}{高兴|gāo·xìng}。{这|zhè}{是|shì}{你们|nǐ·men}{的|de}{证书|zhèng shū}，{也|yě}{是|shì}{我|wǒ}{发|fā}{的|de}{最后|zuì·hòu}{一|yì}{批|pī}{了|le}。', hu: 'Ennek a mondatnak minden ajándéknál jobban örülök. Itt vannak az okleveleitek — és egyben ezek az utolsók, amelyeket én adok át.' },
      { who: 'Anna', zh: '{张|Zhāng}{老师|lǎo·shī}，{您|nín}{的|de}{故事|gù·shi}{还|hái}{没|méi}{完|wán}{呢|ne}！{明年|míng·nián}{春天|chūn·tiān}，{我们|wǒ·men}{想|xiǎng}{请|qǐng}{您|nín}{去|qù}{布达佩斯|Bù·dá·pèi·sī}{讲课|jiǎng kè}。', hu: 'Tanárnő, az Ön története még nem ért véget! Jövő tavasszal szeretnénk meghívni Budapestre, hogy tartson nálunk órákat.' }
    ],
    notes: [
      'A {比…什么…都…|bǐ … shénme … dōu …} „bárminél …-bb": {比收到什么礼物都高兴|bǐ shōu dào shénme lǐwù dōu gāoxìng} „bármilyen ajándéknál jobban örülök".',
      'A {交朋友|jiāo péngyou} „barátkozik", a {交到朋友|jiāo dào péngyou} „barátra lel": a {到|dào} itt az eredményt jelzi.',
      'A {还没完呢|hái méi wán ne} „még nincs vége": a beszélt {还没…呢|hái méi … ne} szerkezet (HSK 2 14. lecke).'
    ]
  },
  points: [
    {
      title: '{无不|wúbù}', sub: 'kivétel nélkül mindenki',
      pattern: 'többes alany + {无不|wú bù} + ige / érzelem',
      body: 'A {无不|wúbù} <b>tagadással állít</b>: {无|wú} „nincs", {不|bù} „nem" — „nincs, aki ne …", vagyis kivétel nélkül mindenki. Írott, ünnepélyes; beszédekben, beszámolókban, cikkekben gyakori.',
      more: [
        'Hétköznapi párja a {没有一个不…|méiyǒuyígèbù …} vagy egyszerűen a {都|dōu}. A kettős tagadásról már tanultál (HSK 5 10. lecke).',
        'Az alany mindig több ember vagy dolog, gyakran így: {…的人|… de rén} „akik …". Mivel a {无不|wúbù} maga jelenti azt, hogy „mind", nem kell mellé {都|dōu}.'
      ],
      examples: [
        { zh: '{听|tīng}{了|le}{这|zhè}{个|ge}{故事|gù·shi}，{在场|zài chǎng}{的|de}{人|rén}{无不|wú bù}{感动|gǎn dòng}。', hu: 'A történet hallatán a jelenlévők közül mindenki meghatódott.' },
        { zh: '{看|kàn}{过|guo}{这|zhè}{部|bù}{电影|diàn·yǐng}{的|de}{人|rén}{无不|wú bù}{称赞|chēng zàn}。', hu: 'Aki csak látta ezt a filmet, mind dicséri.' },
        { zh: '{认识|rèn·shi}{他|tā}{的|de}{人|rén}{无不|wú bú}{佩服|pèi·fú}{他|tā}{的|de}{耐心|nài xīn}。', hu: 'Nincs olyan ismerőse, aki ne csodálná a türelmét.' }
      ],
      mistakes: [
        { bad: '{他|tā}{听|tīng}{了|le}{无不|wú bù}{高兴|gāo·xìng}。', good: '{大家|dà·jiā}{听|tīng}{了|le}{无不|wú bù}{高兴|gāo·xìng}。', why: 'A {无不|wúbù} „kivétel nélkül mind", ezért egyetlen személyről nem mondható.' }
      ]
    },
    {
      title: '{有所|yǒusuǒ}', sub: 'valamelyest, némileg',
      pattern: 'A + {有所|yǒu suǒ} + két szótagos ige',
      body: 'A {有所|yǒusuǒ} azt jelzi, hogy <b>valamekkora változás vagy eredmény van, de nem túlozzuk el a mértékét</b>: {有所提高|yǒusuǒ tígāo} „valamelyest fejlődött". Hivatalos értékelésben, hírekben, orvosi és üzleti nyelvben gyakori.',
      more: [
        'Leggyakrabban ezekkel az igékkel áll: {提高|tígāo}, {改善|gǎishàn} „javul", {好转|hǎozhuǎn} „jobbra fordul", {下降|xiàjiàng} „csökken", {了解|liǎojiě} „ismer".',
        'Az ige után nem áll tárgy: ami változik, az az alany; amit ismersz, azt a {对|duì} hozza előre: {对…有所了解|duì … yǒusuǒ liǎojiě}.'
      ],
      examples: [
        { zh: '{休息|xiū·xi}{了|le}{几|jǐ}{天|tiān}，{他|tā}{的|de}{身体|shēn·tǐ}{有所|yǒu suǒ}{好转|hǎo zhuǎn}。', hu: 'Néhány nap pihenés után valamelyest jobban van.' },
        { zh: '{今年|jīn·nián}{这里|zhè·lǐ}{的|de}{房价|fáng jià}{有所|yǒu suǒ}{下降|xià jiàng}。', hu: 'Idén itt némileg csökkentek a lakásárak.' },
        { zh: '{出国|chū guó}{以前|yǐ qián}，{最好|zuì hǎo}{对|duì}{当地|dāng dì}{的|de}{文化|wén huà}{有所|yǒu suǒ}{了解|liǎo·jiě}。', hu: 'Mielőtt külföldre mész, jó, ha valamennyire ismered a helyi kultúrát.' }
      ],
      mistakes: [
        { bad: '{他|tā}{有所|yǒu suǒ}{提高|tí gāo}{了|le}{汉语|Hàn yǔ}{水平|shuǐ píng}。', good: '{他|tā}{的|de}{汉语|Hàn yǔ}{水平|shuǐ píng}{有所|yǒu suǒ}{提高|tí gāo}。', why: 'Az ige után nem állhat tárgy: ami fejlődik, az a mondat alanya.' }
      ]
    },
    {
      title: '{足以|zúyǐ}', sub: 'elég ahhoz, hogy …',
      pattern: 'A + ({不|bù}) {足以|zú yǐ} + ige (+ tárgy)',
      body: 'A {足以|zúyǐ} azt fejezi ki, hogy <b>valami elegendő egy eredmény eléréséhez</b>: {足|zú} „elég", {以|yǐ} „azzal, arra". Érvelésben erős szó: {这足以说明…|zhè zúyǐ shuōmíng …} „ez elég bizonyíték arra, hogy …".',
      more: [
        'Tagadva: {不足以|bùzúyǐ} „nem elég ahhoz, hogy". Beszédben inkább így mondják: {够…了|gòu … le} vagy {不够…|bú gòu …}.',
        'A {足够|zúgòu} (HSK 6 3. lecke) közvetlenül főnév előtt áll: {足够的时间|zúgòu de shíjiān} „elegendő idő". A {足以|zúyǐ} után viszont mindig ige jön.'
      ],
      examples: [
        { zh: '{这些|zhè·xiē}{证据|zhèng jù}{足以|zú yǐ}{说明|shuō míng}{他|tā}{没有|méi·yǒu}{错|cuò}。', hu: 'Ezek a bizonyítékok elegendők annak igazolására, hogy nem ő hibázott.' },
        { zh: '{一|yí}{个|ge}{小小|xiǎo xiǎo}{的|de}{误会|wù huì}，{就|jiù}{足以|zú yǐ}{影响|yǐng xiǎng}{两|liǎng}{个|ge}{人|rén}{的|de}{关系|guān·xi}。', hu: 'Egyetlen apró félreértés is elég ahhoz, hogy megrontsa két ember kapcsolatát.' },
        { zh: '{他|tā}{的|de}{工资|gōng·zī}{还|hái}{不足以|bù zú yǐ}{在|zài}{上海|Shàng·hǎi}{买|mǎi}{房子|fáng·zi}。', hu: 'A fizetése még nem elég ahhoz, hogy Sanghajban lakást vegyen.' }
      ],
      mistakes: [
        { bad: '{我们|wǒ·men}{有|yǒu}{足以|zú yǐ}{的|de}{时间|shí·jiān}。', good: '{我们|wǒ·men}{有|yǒu}{足够|zú gòu}{的|de}{时间|shí·jiān}。', why: 'Főnév elé {足够的|zúgòu de} kell; a {足以|zúyǐ} után ige áll.' }
      ]
    },
    {
      title: '{出于|chūyú}', sub: 'valamiből fakadóan, …ból / …ből',
      pattern: '{出于|chū yú} + érzés / indíték + ，+ tett  ·  tett + {是|shì}{出于|chū yú} + indíték',
      body: 'A {出于|chūyú} <b>egy tett belső indítékát</b> nevezi meg: kíváncsiságból, udvariasságból, jóakaratból. Szó szerint „valamiből ered". Állhat a mondat elején vagy {是出于…|shì chūyú …} alakban a végén.',
      more: [
        'Jellemző párosítások: {出于好奇|chūyú hàoqí} „kíváncsiságból", {出于礼貌|chūyú lǐmào} „udvariasságból", {出于关心|chūyú guānxīn} „törődésből", {出于安全考虑|chūyú ānquán kǎolǜ} „biztonsági megfontolásból".',
        'A {由于|yóuyú} (HSK 4 7. lecke) külső okot ad meg, például az időjárást vagy a forgalmat; a {出于|chūyú} mindig valakinek a szándékát, érzését.'
      ],
      examples: [
        { zh: '{出于|chū yú}{礼貌|lǐ mào}，{他|tā}{没有|méi·yǒu}{拒绝|jù jué}。', hu: 'Udvariasságból nem utasította vissza.' },
        { zh: '{我|wǒ}{这么|zhè·me}{说|shuō}，{完全|wán quán}{是|shì}{出于|chū yú}{关心|guān xīn}。', hu: 'Kizárólag azért mondom ezt, mert törődöm veled.' },
        { zh: '{出于|chū yú}{安全|ān quán}{考虑|kǎo lǜ}，{这|zhè}{条|tiáo}{路|lù}{暂时|zàn shí}{不|bù}{开放|kāi fàng}。', hu: 'Biztonsági megfontolásból ez az út átmenetileg le van zárva.' }
      ],
      mistakes: [
        { bad: '{出于|chū yú}{下雨|xià yǔ}，{比赛|bǐ sài}{取消|qǔ xiāo}{了|le}。', good: '{由于|yóu yú}{下雨|xià yǔ}，{比赛|bǐ sài}{取消|qǔ xiāo}{了|le}。', why: 'Az eső külső ok, nem indíték: oda {由于|yóuyú} kell.' }
      ]
    },
    {
      title: '{巴不得|bābude}', sub: 'alig várja, nagyon is szeretné',
      pattern: 'A + {巴不得|bā·bu·de} + ige / egész mondat',
      body: 'A {巴不得|bābude} erős, beszélt nyelvi vágy: <b>„alig várom, nekem csak öröm lenne"</b>. Olyasmire mondjuk, ami megvalósulhat. Válaszként önmagában is megáll: {我巴不得呢！|wǒ bābude ne!} „naná, hogy szeretném!"',
      more: [
        'A {恨不得|hènbude} (HSK 6 10. lecke) lehetetlen vagy túlzó vágy („legszívesebben odarepülnék"), a {巴不得|bābude} teljesülhet, sőt sokszor épp most kínálkozik.',
        'A {巴不得|bābude} magát nem lehet tagadni, és nem kell elé {很|hěn}: már önmagában is erős.'
      ],
      examples: [
        { zh: '{孩子们|hái·zi·men}{巴不得|bā·bu·de}{天天|tiān tiān}{放假|fàng jià}。', hu: 'A gyerekek örülnének, ha minden nap szünet lenne.' },
        { zh: '{奶奶|nǎi·nai}{巴不得|bā·bu·de}{你|nǐ}{早|zǎo}{点儿|diǎnr}{回来|huí·lai}。', hu: 'A nagymama alig várja, hogy hazagyere.' },
        { zh: '{你|nǐ}{要|yào}{帮|bāng}{我|wǒ}{搬家|bān jiā}？{我|wǒ}{巴不得|bā·bu·de}{呢|ne}！', hu: 'Segítenél költözni? Naná, hogy örülnék neki!' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{巴不得|bā·bu·de}{变成|biàn chéng}{一|yì}{只|zhī}{鸟|niǎo}，{马上|mǎ shàng}{飞|fēi}{到|dào}{你|nǐ}{身边|shēn biān}。', good: '{我|wǒ}{恨不得|hèn·bu·de}{变成|biàn chéng}{一|yì}{只|zhī}{鸟|niǎo}，{马上|mǎ shàng}{飞|fēi}{到|dào}{你|nǐ}{身边|shēn biān}。', why: 'Lehetetlen, túlzó vágyhoz a {恨不得|hènbude} illik.' }
      ]
    }
  ],
  phrases: [
    { zh: '{感谢|gǎn xiè}{大家|dà·jiā}{两|liǎng}{周|zhōu}{来|lái}{的|de}{陪伴|péi bàn}{与|yǔ}{帮助|bāng zhù}。', hu: 'Köszönjük mindenkinek, hogy ezalatt a két hét alatt velünk voltak és segítettek. (beszédben)' },
    { zh: '{这|zhè}{两|liǎng}{周|zhōu}{让|ràng}{我|wǒ}{终生难忘|zhōng shēng nán wàng}。', hu: 'Ezt a két hetet egész életemben nem felejtem el.' },
    { zh: '{以后|yǐ·hòu}{常|cháng}{联系|lián·xì}！', hu: 'Maradjunk kapcsolatban!' },
    { zh: '{您|nín}{太|tài}{客气|kè·qi}{了|le}，{这|zhè}{是|shì}{我|wǒ}{应该|yīng gāi}{做|zuò}{的|de}。', hu: 'Igazán nincs mit, ez csak természetes.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{无不|wú bù}', pinyin: 'wúbù', hu: 'kivétel nélkül mind' },
        { zh: '{有所|yǒu suǒ}', pinyin: 'yǒusuǒ', hu: 'valamelyest, némileg' },
        { zh: '{足以|zú yǐ}', pinyin: 'zúyǐ', hu: 'elég ahhoz, hogy …' },
        { zh: '{出于|chū yú}', pinyin: 'chūyú', hu: 'valamiből fakadóan, …ból / …ből' },
        { zh: '{巴不得|bā·bu·de}', pinyin: 'bābude', hu: 'alig várja, nagyon szeretné' },
        { zh: '{称赞|chēng zàn}', pinyin: 'chēngzàn', hu: 'dicsér' },
        { zh: '{佩服|pèi·fú}', pinyin: 'pèifú', hu: 'csodál, nagyra tart' },
        { zh: '{勇气|yǒng qì}', pinyin: 'yǒngqì', hu: 'bátorság' },
        { zh: '{好奇|hào qí}', pinyin: 'hàoqí', hu: 'kíváncsi; kíváncsiság' },
        { zh: '{证书|zhèng shū}', pinyin: 'zhèngshū', hu: 'oklevél, tanúsítvány' },
        { zh: '{好转|hǎo zhuǎn}', pinyin: 'hǎozhuǎn', hu: 'jobbra fordul (állapot)' },
        { zh: '{在场|zài chǎng}', pinyin: 'zàichǎng', hu: 'jelen van' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{证据|zhèng jù}', pinyin: 'zhèngjù', hu: 'bizonyíték' },
        { zh: '{下降|xià jiàng}', pinyin: 'xiàjiàng', hu: 'csökken' },
        { zh: '{暂时|zàn shí}', pinyin: 'zànshí', hu: 'átmenetileg, egyelőre' },
        { zh: '{依依不舍|yī yī bù shě}', pinyin: 'yīyībùshě', hu: 'nehéz szívvel búcsúzik' }
      ] }
  ],
  culture: [
    { title: 'A tanárok napja', text: 'Kínában szeptember 10-e a tanárok napja ({教师节|jiàoshījié}). A diákok virággal, kézzel írt lappal vagy üzenettel köszönik meg a tanáraik munkáját — a régi tanítványok is ilyenkor jelentkeznek legtöbbször. Drága ajándékot nem illik adni: az értékes ajándék elfogadását a tanároknak szabály is tiltja.' },
    { title: 'Nincs lakoma, amely véget ne érne', text: 'Búcsúzáskor gyakran idézik: {天下没有不散的筵席|tiānxià méiyǒu bú sàn de yánxí} — „nincs a világon olyan lakoma, amely véget ne érne". A klasszikus regényekből is ismert mondás szelíden vigasztal: minden együttlétnek vége szakad egyszer, ezért érdemes megbecsülni. Figyeld meg benne a kettős tagadást!' }
  ],
  reading: {
    title: '{在|zài}{北京|Běi·jīng}{的|de}{两|liǎng}{周|zhōu}', titleHu: 'Két hét Pekingben — Zsófi beszámolója',
    text: [
      { zh: '{来|lái}{北京|Běi·jīng}{以前|yǐ qián}，{我|wǒ}{对|duì}{中国|Zhōng·guó}{虽然|suī·rán}{有所|yǒu suǒ}{了解|liǎo·jiě}，{但|dàn}{大多|dà duō}{是|shì}{从|cóng}{书|shū}{上|shang}{看|kàn}{来|lái}{的|de}。', hu: 'Mielőtt Pekingbe jöttem, ismertem ugyan valamelyest Kínát, de jórészt csak könyvekből.' },
      { zh: '{在|zài}{胡同|hú tòng}{里|li}，{我|wǒ}{认识|rèn·shi}{了|le}{一|yí}{位|wèi}{开|kāi}{茶馆|chá guǎn}{的|de}{大爷|dà·ye}，{他|tā}{每|měi}{天|tiān}{都|dōu}{教|jiāo}{我|wǒ}{几|jǐ}{句|jù}{北京话|Běi jīng huà}。', hu: 'A hutongban megismertem egy bácsit, aki teaházat vezet; minden nap megtanított nekem néhány pekingi mondást.' },
      { zh: '{我|wǒ}{问|wèn}{他|tā}{为什么|wèi·shén·me}{对|duì}{我|wǒ}{这么|zhè·me}{好|hǎo}，{他|tā}{说|shuō}：“{出于|chū yú}{好奇|hào qí}{啊|a}！{我|wǒ}{以前|yǐ qián}{从来|cóng·lái}{没|méi}{见|jiàn}{过|guo}{匈牙利|Xiōng·yá·lì}{人|rén}。”', hu: 'Megkérdeztem, miért ilyen kedves velem. Azt felelte: „Kíváncsiságból! Azelőtt még sosem láttam magyart."', par: true },
      { zh: '{离开|lí kāi}{的|de}{前|qián}{一|yì}{天|tiān}，{我|wǒ}{去|qù}{跟|gēn}{他|tā}{告别|gào bié}，{茶馆|chá guǎn}{里|li}{的|de}{老|lǎo}{客人|kè·rén}{无不|wú bú}{祝|zhù}{我|wǒ}{一路顺风|yí lù shùn fēng}。', hu: 'Az indulás előtti napon elmentem tőle elbúcsúzni, és a teaház törzsvendégei közül mindenki jó utat kívánt nekem.' },
      { zh: '{大家|dà·jiā}{依依不舍|yī yī bù shě}，{大爷|dà·ye}{送|sòng}{了|le}{我|wǒ}{一|yì}{盒|hé}{茶|chá}，{让|ràng}{我|wǒ}{带|dài}{给|gěi}{爸爸|bà·ba}{妈妈|mā·ma}。', hu: 'Nehéz szívvel búcsúztunk; a bácsi adott egy doboz teát, hogy vigyem el a szüleimnek.' },
      { zh: '{两|liǎng}{周|zhōu}{不足以|bù zú yǐ}{学|xué}{好|hǎo}{一|yì}{门|mén}{语言|yǔ yán}，{却|què}{足以|zú yǐ}{改变|gǎi biàn}{一|yí}{个|ge}{人|rén}{的|de}{想法|xiǎng fǎ}。', hu: 'Két hét nem elég egy nyelv elsajátításához, de elég ahhoz, hogy megváltoztassa az ember gondolkodását.', par: true }
    ],
    words: [ { zh: '{大多|dà duō}', hu: 'többnyire, jórészt' }, { zh: '{告别|gào bié}', hu: 'elbúcsúzik' }, { zh: '{老|lǎo}{客人|kè·rén}', hu: 'törzsvendég' }, { zh: '{依依不舍|yī yī bù shě}', hu: 'nehéz szívvel búcsúzik' }, { zh: '{盒|hé}', hu: 'doboz (számlálószó is)' }, { zh: '{想法|xiǎng fǎ}', hu: 'gondolat, elképzelés' } ],
    questions: [
      { q: 'Honnan ismerte Zsófi korábban Kínát?', a: 'főleg könyvekből', wrong: ['egy korábbi utazásból', 'a szüleitől', 'filmekből'], why: '{大多是从书上看来的|dàduō shì cóng shū shang kàn lái de}.' },
      { q: 'Mit tanított neki a teaházas bácsi?', a: 'pekingi kifejezéseket', wrong: ['teát főzni', 'írásjegyeket ecsettel írni', 'tajcsizni'], why: '{教我几句北京话|jiāo wǒ jǐ jù Běijīnghuà}.' },
      { q: 'Miért volt a bácsi olyan kedves vele?', a: 'kíváncsiságból', wrong: ['udvariasságból', 'mert ismerte Zhang tanárnőt', 'mert teát akart eladni'], why: '{出于好奇啊|chūyú hàoqí a}.' },
      { q: 'Mire elég két hét Zsófi szerint?', a: 'hogy megváltoztassa az ember gondolkodását', wrong: ['egy nyelv megtanulására', 'egy egész ország bejárására', 'semmire'], why: '{足以改变一个人的想法|zúyǐ gǎibiàn yí ge rén de xiǎngfǎ}.' }
    ]
  },
  quiz: [
    { q: '„A történet hallatán a jelenlévők közül mindenki meghatódott."', a: '{听|tīng}{了|le}{这|zhè}{个|ge}{故事|gù·shi}，{在场|zài chǎng}{的|de}{人|rén}{无不|wú bù}{感动|gǎn dòng}。', wrong: ['{听|tīng}{了|le}{这|zhè}{个|ge}{故事|gù·shi}，{无不|wú bú}{在场|zài chǎng}{的|de}{人|rén}{感动|gǎn dòng}。', '{听|tīng}{了|le}{这|zhè}{个|ge}{故事|gù·shi}，{在场|zài chǎng}{的|de}{人|rén}{感动|gǎn dòng}{无不|wú bù}。', '{无不|wú bù}{听|tīng}{了|le}{这|zhè}{个|ge}{故事|gù·shi}，{感动|gǎn dòng}{在场|zài chǎng}{的|de}{人|rén}。'], why: 'Többes alany + {无不|wúbù} + érzelem.', point: 1 },
    { q: 'Miért hibás: {他无不高兴|tā wúbù gāoxìng}?', a: 'mert egyetlen személyről szól', wrong: ['mert a {高兴|gāoxìng} elé {很|hěn} kell', 'mert hiányzik a {都|dōu}', 'mert a {无不|wúbù} a mondat végén áll'], why: 'A {无不|wúbù} „kivétel nélkül mind": több ember kell hozzá.', point: 1 },
    { q: '„Idén itt némileg csökkentek a lakásárak."', a: '{今年|jīn·nián}{这里|zhè·lǐ}{的|de}{房价|fáng jià}{有所|yǒu suǒ}{下降|xià jiàng}。', wrong: ['{今年|jīn·nián}{这里|zhè·lǐ}{有所|yǒu suǒ}{下降|xià jiàng}{房价|fáng jià}{的|de}。', '{今年|jīn·nián}{有所|yǒu suǒ}{这里|zhè·lǐ}{的|de}{房价|fáng jià}{下降|xià jiàng}。', '{今年|jīn·nián}{这里|zhè·lǐ}{的|de}{房价|fáng jià}{下降|xià jiàng}{有所|yǒu suǒ}。'], why: 'Ami változik + {有所|yǒusuǒ} + két szótagos ige.', point: 2 },
    { q: 'Mit jelent: {他的身体有所好转|tā de shēntǐ yǒusuǒ hǎozhuǎn}', a: 'Valamelyest jobban van.', wrong: ['Teljesen meggyógyult.', 'Egyre rosszabbul van.', 'Sosem volt beteg.'], why: 'A {有所|yǒusuǒ} mértéktartó: van javulás, de nem túlozzuk el.', point: 2 },
    { q: '„Két hét nem elég ahhoz, hogy megismerjünk egy országot."', a: '{两|liǎng}{周|zhōu}{不足以|bù zú yǐ}{了解|liǎo·jiě}{一|yí}{个|ge}{国家|guó jiā}。', wrong: ['{不足以|bù zú yǐ}{两|liǎng}{周|zhōu}{一|yí}{个|ge}{国家|guó jiā}{了解|liǎo·jiě}。', '{两|liǎng}{周|zhōu}{了解|liǎo·jiě}{不足以|bù zú yǐ}{一|yí}{个|ge}{国家|guó jiā}。', '{两|liǎng}{周|zhōu}{一|yí}{个|ge}{国家|guó jiā}{不足以|bù zú yǐ}{的|de}{了解|liǎo·jiě}。'], why: 'A + {不足以|bùzúyǐ} + ige + tárgy.', point: 3 },
    { q: 'Melyik szó illik ide: „elegendő idő" — {…的时间|… de shíjiān}?', a: '{足够|zúgòu}', wrong: ['{足以|zúyǐ}', '{有所|yǒusuǒ}', '{无不|wúbù}'], why: 'Főnév előtt {足够的|zúgòu de}, ige előtt {足以|zúyǐ}.', point: 3 },
    { q: '„Udvariasságból nem utasította vissza."', a: '{出于|chū yú}{礼貌|lǐ mào}，{他|tā}{没有|méi·yǒu}{拒绝|jù jué}。', wrong: ['{礼貌|lǐ mào}{出于|chū yú}，{他|tā}{没有|méi·yǒu}{拒绝|jù jué}。', '{他|tā}{没有|méi·yǒu}{出于|chū yú}{拒绝|jù jué}{礼貌|lǐ mào}。', '{出于|chū yú}{他|tā}{没有|méi·yǒu}{拒绝|jù jué}，{礼貌|lǐ mào}。'], why: '{出于|chūyú} + indíték + ，+ tett.', point: 4 },
    { q: 'Melyik NEM állhat a {出于|chūyú} után?', a: '{下雨|xiàyǔ}', wrong: ['{好奇|hàoqí}', '{礼貌|lǐmào}', '{关心|guānxīn}'], why: 'Az eső külső ok, nem emberi indíték: ahhoz {由于|yóuyú} kell.', point: 4 },
    { q: '„A nagymama alig várja, hogy hazagyere."', a: '{奶奶|nǎi·nai}{巴不得|bā·bu·de}{你|nǐ}{早|zǎo}{点儿|diǎnr}{回来|huí·lai}。', wrong: ['{奶奶|nǎi·nai}{你|nǐ}{巴不得|bā·bu·de}{早|zǎo}{点儿|diǎnr}{回来|huí·lai}。', '{巴不得|bā·bu·de}{奶奶|nǎi·nai}{早|zǎo}{你|nǐ}{点儿|diǎnr}{回来|huí·lai}。', '{奶奶|nǎi·nai}{早|zǎo}{点儿|diǎnr}{你|nǐ}{回来|huí·lai}{巴不得|bā·bu·de}。'], why: 'Aki vágyik rá + {巴不得|bābude} + egész mondat.', point: 5 },
    { q: 'Barátod: „Segítsek költözni?" Mit felelsz, ha nagyon örülsz?', a: '{我巴不得呢！|wǒ bābude ne!}', wrong: ['{恰恰相反！|qiàqià xiāngfǎn!}', '{我无不高兴！|wǒ wúbù gāoxìng!}', '{没什么大不了的！|méi shénme dàbùliǎo de!}'], why: '„Naná, hogy örülnék neki!"', point: 5 },
    { q: 'Mit jelent: {比收到什么礼物都高兴|bǐ shōu dào shénme lǐwù dōu gāoxìng}', a: 'bármilyen ajándéknál jobban örül', wrong: ['örül, hogy ajándékot kapott', 'nem szereti az ajándékokat', 'minden ajándéknak egyformán örül'], why: '{比…什么…都…|bǐ … shénme … dōu …} „bárminél …-bb".' },
    { q: 'Mit jelent: {当初只是出于好奇|dāngchū zhǐshì chūyú hàoqí}', a: 'annak idején csak kíváncsiságból', wrong: ['mostanában egyre kíváncsibb', 'először kényszerből', 'csak udvariasságból'], why: '{当初|dāngchū} „annak idején", {出于好奇|chūyú hàoqí} „kíváncsiságból".' },
    { q: 'Mit jelent: {您的故事还没完呢|nín de gùshi hái méi wán ne}', a: 'Az Ön története még nem ért véget.', wrong: ['Az Ön meséje túl hosszú.', 'Még nem hallottam a történetét.', 'Fejezze be a történetet!'], why: '{还没…呢|hái méi … ne} „még nem …".' },
    { q: 'Mikor van Kínában a tanárok napja?', a: 'szeptember 10-én', wrong: ['június 1-jén', 'október 1-jén', 'május 4-én'], why: 'A {教师节|jiàoshījié} szeptember 10-én van.' },
    { q: 'Mire mondják: {天下没有不散的筵席|tiānxià méiyǒu bú sàn de yánxí}?', a: 'egyszer minden együttlét véget ér', wrong: ['a lakomán illik mindent megenni', 'jó barátnak mindig jut hely', 'a vendég sose siessen haza'], why: '„Nincs a világon lakoma, amely véget ne érne" — búcsúzáskor vigasztal.' },
    { q: 'Mit jelent: {依依不舍|yīyībùshě}?', a: 'nehéz szívvel búcsúzik', wrong: ['örömmel indul útnak', 'késve érkezik', 'feladja félúton'], why: '{舍|shě} „megválik valamitől"; aki {依依不舍|yīyībùshě}, nehezen válik el.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 16. LECKE — 误以为, 反倒, 一连, 当场, 意味着
   ════════════════════════════════════════════════════ */
{
  id: 'l106', no: 106, badge: '16', kicker: 'HSK 6 · 16. lecke', label: 'HSK 6 · 16. lecke',
  title: '„Majd meghívlak!" — Zsófi első napjai Pekingben',
  lead: 'Elmesélsz egy félreértést: mit hittél tévesen (误以为), mi lett belőle a várttal ellentétben (反倒), hányszor egymás után történt (一连), mi történt ott helyben (当场), és mit jelentett — vagy nem jelentett — valójában (意味着).',
  cando: [
    'Elmeséled, mit értettél félre: 我误以为他要请客.',
    'Elmondod, hogy a várttal ellentétes dolog történt: 他反倒笑了.',
    'Egymás utáni ismétlődést (一连等了三天) és azonnali reakciót (当场答应) írsz le.',
    'Elmagyarázod, mit jelent valójában egy gesztus vagy mondat: 笑并不意味着同意.'
  ],
  intro: [
    'Október van, a csoport rég hazaért Pekingből. Li professzor megkéri Zsófit, hogy a tanszéki estén mesélje el az új hallgatóknak, milyenek voltak az első napjai: a megérkezés, a menza és a félreértések.',
    'Ebben a leckében a félreértések elmesélését tanulod. Közben kiderül, hogy egy udvarias kínai mondat nem mindig azt jelenti, ami szó szerint benne van — és hogy egy jól kezelt félreértésből barátság is lehet.'
  ],
  dialogue: {
    title: 'Három nap a telefon mellett',
    scene: 'Októberi este, a budapesti egyetem klubja. Li professzor, Zsófi és Anna.',
    lines: [
      { who: 'Li professzor', zh: '{今天|jīn·tiān}{我们|wǒ·men}{请|qǐng}{佐菲|Zuǒ fēi}{讲讲|jiǎng·jiang}{她|tā}{刚到|gāng dào}{北京|Běi·jīng}{那|nà}{几|jǐ}{天|tiān}{的|de}{经历|jīng lì}。{大家|dà·jiā}{欢迎|huān·yíng}！', hu: 'Ma Zsófit kértük meg, hogy meséljen az első pekingi napjairól. Fogadjuk szeretettel!' },
      { who: 'Zsófi', zh: '{谢谢|xiè·xie}！{说实话|shuō shí huà}，{刚到|gāng dào}{北京|Běi·jīng}{的|de}{时候|shí·hou}，{我|wǒ}{闹|nào}{了|le}{不少|bù shǎo}{笑话|xiào·hua}。', hu: 'Köszönöm! Őszintén szólva, amikor megérkeztem Pekingbe, jó párszor nevetségessé tettem magam.' },
      { who: 'Anna', zh: '{快|kuài}{说说|shuō·shuo}，{出|chū}{了|le}{什么|shén·me}{事|shì}？', hu: 'Na, meséld gyorsan, mi történt?' },
      { who: 'Zsófi', zh: '{第一|dì yī}{天|tiān}，{一|yí}{位|wèi}{中国|Zhōng·guó}{同学|tóng xué}{对|duì}{我|wǒ}{说|shuō}：“{改天|gǎi tiān}{请|qǐng}{你|nǐ}{吃|chī}{饭|fàn}！”{我|wǒ}{误以为|wù yǐ wéi}{他|tā}{这|zhè}{几|jǐ}{天|tiān}{就|jiù}{要|yào}{请客|qǐng kè}，{一连|yì lián}{等|děng}{了|le}{三|sān}{天|tiān}{电话|diàn huà}。', hu: 'Az első napon egy kínai diáktársam azt mondta: „Majd egyszer meghívlak enni!" Én azt hittem, hogy még azon a héten meg is hív, és három napig vártam a hívását.' },
      { who: 'Li professzor', zh: '{哈哈|hā·hā}，“{改天|gǎi tiān}”{并|bìng}{不|bú}{意味着|yì wèi·zhe}{有|yǒu}{具体|jù tǐ}{的|de}{时间|shí·jiān}，{有时候|yǒu shí·hou}{只是|zhǐ shì}{一|yí}{句|jù}{客气话|kè·qi huà}。', hu: 'Haha, a „majd egyszer" nem jelent konkrét időpontot, néha csak udvarias fordulat.' },
      { who: 'Zsófi', zh: '{后来|hòu·lái}{我|wǒ}{把|bǎ}{这|zhè}{件|jiàn}{事|shì}{告诉|gào·su}{了|le}{他|tā}。{他|tā}{没|méi}{笑|xiào}{我|wǒ}，{反倒|fǎn dào}{当场|dāng chǎng}{就|jiù}{带|dài}{我|wǒ}{去|qù}{吃|chī}{了|le}{一|yì}{碗|wǎn}{牛肉面|niú ròu miàn}！', hu: 'Később elmondtam neki a dolgot. Nem nevetett ki, sőt: azon nyomban elvitt egy tál marhahúsos tésztára!' },
      { who: 'Anna', zh: '{你|nǐ}{看|kàn}，{一|yí}{个|ge}{误会|wù huì}{反倒|fǎn dào}{让|ràng}{你们|nǐ·men}{成|chéng}{了|le}{朋友|péng·you}。', hu: 'Látod, egy félreértés miatt még barátok is lettetek.' }
    ],
    notes: [
      'A {佐菲|Zuǒfēi} Zsófi kínai neve: a hangzását utánozza. Külföldi nevet gyakran így, hasonló hangzású írásjegyekkel írnak át.',
      'A {闹笑话|nào xiàohua} „nevetségessé teszi magát", rendszerint tudatlanságból vagy félreértésből. Szétválasztható: {闹了不少笑话|nào le bùshǎo xiàohua}.',
      'A {并不|bìng bù} (HSK 4 4. lecke) a várakozásnak mond ellent: „egyáltalán nem, valójában nem".'
    ]
  },
  points: [
    {
      title: '{误以为|wùyǐwéi}', sub: 'tévesen azt hitte, hogy …',
      pattern: 'A + {误以为|wù yǐ wéi} + téves feltevés (egész mondat)',
      body: 'A {误以为|wùyǐwéi} <b>kimondja, hogy a feltevés téves volt</b>: {误|wù} „hibásan", {以为|yǐwéi} „azt hiszi". A {以为|yǐwéi} (HSK 3 13. lecke) már maga is sejteti a tévedést; a {误以为|wùyǐwéi} egyértelművé teszi. Elbeszélésben és írásban gyakori.',
      more: [
        'Utána egész mondat áll. A folytatásban gyakran jön, mi volt az igazság: {原来…|yuánlái …} „kiderült, hogy …".',
        'Saját véleményre nem jó: „úgy gondolom" = {我认为|wǒ rènwéi} vagy {我觉得|wǒ juéde}.'
      ],
      examples: [
        { zh: '{他|tā}{误以为|wù yǐ wéi}{今天|jīn·tiān}{放假|fàng jià}，{没|méi}{去|qù}{上班|shàng bān}。', hu: 'Tévesen azt hitte, hogy ma szünnap van, és nem ment be dolgozni.' },
        { zh: '{我|wǒ}{误以为|wù yǐ wéi}{她|tā}{是|shì}{新|xīn}{来|lái}{的|de}{老师|lǎo·shī}，{原来|yuán·lái}{她|tā}{是|shì}{学生|xué·sheng}。', hu: 'Azt hittem, hogy ő az új tanár, de kiderült, hogy diák.' },
        { zh: '{很|hěn}{多|duō}{人|rén}{误以为|wù yǐ wéi}{这|zhè}{家|jiā}{店|diàn}{已经|yǐ·jīng}{关门|guān mén}{了|le}。', hu: 'Sokan tévesen azt hiszik, hogy ez az üzlet már bezárt.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{误以为|wù yǐ wéi}{你|nǐ}{说|shuō}{得|de}{对|duì}，{就|jiù}{这么|zhè·me}{办|bàn}{吧|ba}。', good: '{我|wǒ}{认为|rèn·wéi}{你|nǐ}{说|shuō}{得|de}{对|duì}，{就|jiù}{这么|zhè·me}{办|bàn}{吧|ba}。', why: 'A {误以为|wùyǐwéi} téves hiedelmet jelez; valódi véleményhez {认为|rènwéi} kell.' }
      ]
    },
    {
      title: '{反倒|fǎndào}', sub: 'épp ellenkezőleg, sőt inkább',
      pattern: 'helyzet + ，(A) + {反倒|fǎn dào} + a várttal ellentétes eredmény',
      body: 'A {反倒|fǎndào} azt jelzi, hogy <b>a dolog a várttal ellentétesen alakult</b>. Az első rész felkelt egy várakozást, a második megcáfolja. Az alany után, az ige előtt áll.',
      more: [
        'Jelentése azonos a {反而|fǎn\'ér} szóval (HSK 5 14. lecke), csak beszéltebb; az írott szöveg inkább a {反而|fǎn\'ér} alakot kedveli.',
        'Gyakori páros: {没…，反倒…|méi…， fǎndào …} vagy {不但没…，反倒…|búdàn méi…， fǎndào …} „nemhogy nem …, hanem épp …".'
      ],
      examples: [
        { zh: '{吃|chī}{了|le}{药|yào}，{他|tā}{的|de}{病|bìng}{反倒|fǎn dào}{更|gèng}{重|zhòng}{了|le}。', hu: 'Bevette a gyógyszert, a betegsége mégis inkább rosszabbodott.' },
        { zh: '{我|wǒ}{帮|bāng}{了|le}{他|tā}{的|de}{忙|máng}，{他|tā}{反倒|fǎn dào}{怪|guài}{我|wǒ}。', hu: 'Segítettem neki, erre ő még engem hibáztat.' },
        { zh: '{住|zhù}{得|de}{最|zuì}{近|jìn}{的|de}{人|rén}，{反倒|fǎn dào}{来|lái}{得|de}{最|zuì}{晚|wǎn}。', hu: 'Aki a legközelebb lakik, épp az ér ide a legkésőbb.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{来|lái}{晚|wǎn}{了|le}，{反倒|fǎn dào}{他|tā}{没|méi}{生气|shēng qì}。', good: '{我|wǒ}{来|lái}{晚|wǎn}{了|le}，{他|tā}{反倒|fǎn dào}{没|méi}{生气|shēng qì}。', why: 'A {反倒|fǎndào} határozószó: az alany után, az ige elé kerül.' }
      ]
    },
    {
      title: '{一连|yìlián}', sub: 'egymás után, egyfolytában',
      pattern: '{一连|yì lián} + ige + ({了|le}) + szám + számlálószó / idő',
      body: 'A {一连|yìlián} azt mondja el, hogy valami <b>megszakítás nélkül, egymás után ismétlődött vagy tartott</b>. Mindig van utána mennyiség: hány nap, hányszor, hány darab.',
      more: [
        'A {连续|liánxù} (HSK 5 13. lecke) hivatalosabb, és jelzőként is állhat: {连续三天|liánxù sān tiān}. A {一连|yìlián} elbeszélő szó, az ige elé kerül.',
        'Bizonytalan mennyiséggel is jó: {一连好几天|yìlián hǎojǐ tiān} „napokon át".'
      ],
      examples: [
        { zh: '{这个|zhè·ge}{星期|xīng·qī}{一连|yì lián}{下|xià}{了|le}{四|sì}{天|tiān}{雨|yǔ}。', hu: 'Ezen a héten négy napig egyfolytában esett.' },
        { zh: '{他|tā}{一连|yì lián}{喝|hē}{了|le}{两|liǎng}{杯|bēi}{水|shuǐ}。', hu: 'Egymás után két pohár vizet ivott meg.' },
        { zh: '{孩子|hái·zi}{一连|yì lián}{问|wèn}{了|le}{好几|hǎo jǐ}{个|ge}{问题|wèn·tí}。', hu: 'A gyerek egymás után több kérdést is feltett.' }
      ],
      mistakes: [
        { bad: '{这个|zhè·ge}{星期|xīng·qī}{一连|yì lián}{下雨|xià yǔ}。', good: '{这个|zhè·ge}{星期|xīng·qī}{一连|yì lián}{下|xià}{了|le}{四|sì}{天|tiān}{雨|yǔ}。', why: 'A {一连|yìlián} mellett meg kell mondani, mennyi ideig vagy hányszor.' }
      ]
    },
    {
      title: '{当场|dāngchǎng}', sub: 'ott helyben, azon nyomban',
      pattern: 'A + {当场|dāng chǎng} + ({就|jiù}) + ige',
      body: 'A {当场|dāngchǎng} azt jelenti, hogy valami <b>az esemény helyszínén és pillanatában</b> történik: valaki ott helyben dönt, válaszol, elárulja magát. A {当|dāng} itt első tónusú.',
      more: [
        'A {马上|mǎshàng} csak azt mondja, hogy hamar; a {当场|dāngchǎng} azt is, hogy <b>ott, mindenki előtt</b>, mielőtt a helyzet véget érne.',
        'Gyakori társai: {当场答应|dāngchǎng dāying} „ott helyben igent mond", {当场决定|dāngchǎng juédìng} „azon nyomban dönt".'
      ],
      examples: [
        { zh: '{我|wǒ}{一|yì}{说|shuō}，{他|tā}{当场|dāng chǎng}{就|jiù}{答应|dā·ying}{了|le}。', hu: 'Amint szóba hoztam, ott helyben igent mondott.' },
        { zh: '{老师|lǎo·shī}{当场|dāng chǎng}{回答|huí dá}{了|le}{学生|xué·sheng}{的|de}{问题|wèn·tí}。', hu: 'A tanár ott helyben megválaszolta a diákok kérdéseit.' },
        { zh: '{小偷|xiǎo tōu}{在|zài}{车|chē}{上|shang}{被|bèi}{当场|dāng chǎng}{抓住|zhuā zhù}{了|le}。', hu: 'A tolvajt ott helyben, a buszon elkapták.' }
      ],
      mistakes: [
        { bad: '{你|nǐ}{到|dào}{家|jiā}{以后|yǐ·hòu}{当场|dāng chǎng}{给|gěi}{我|wǒ}{打|dǎ}{电话|diàn huà}。', good: '{你|nǐ}{到|dào}{家|jiā}{以后|yǐ·hòu}{马上|mǎ shàng}{给|gěi}{我|wǒ}{打|dǎ}{电话|diàn huà}。', why: 'Ha nincs közös helyszín, csak gyorsaságról van szó, {马上|mǎshàng} kell.' }
      ]
    },
    {
      title: '{意味着|yìwèizhe}', sub: 'azt jelenti, azzal jár',
      pattern: 'A (tény, helyzet) + ({并|bìng}{不|bù}) {意味着|yì wèi·zhe} + B (következmény, üzenet)',
      body: 'A {意味着|yìwèizhe} megmondja, <b>mi következik egy helyzetből, vagy mit üzen valójában</b>: „ez azt jelenti, hogy …". Írásban és átgondolt beszédben gyakori. Utána főnév vagy egész mondat is állhat.',
      more: [
        'Tagadva {并不意味着|bìng bú yìwèizhe} „nem jelenti azt, hogy": ezzel lehet egy elhamarkodott következtetést udvariasan kijavítani.',
        'Szó jelentésére nem ezt használjuk, hanem a {意思|yìsi} szót: {这个词是什么意思？|zhè ge cí shì shénme yìsi?}'
      ],
      examples: [
        { zh: '{笑|xiào}{并|bìng}{不|bú}{意味着|yì wèi·zhe}{同意|tóng yì}。', hu: 'A mosoly nem jelenti azt, hogy egyetért.' },
        { zh: '{毕业|bì yè}{意味着|yì wèi·zhe}{新|xīn}{的|de}{开始|kāi shǐ}。', hu: 'A diploma új kezdetet jelent.' },
        { zh: '{他|tā}{不|bù}{来|lái}{了|le}，{这|zhè}{意味着|yì wèi·zhe}{我们|wǒ·men}{得|děi}{重新|chóng xīn}{做|zuò}{计划|jì huà}。', hu: 'Mégsem jön, ami azt jelenti, hogy új tervet kell készítenünk.' }
      ],
      mistakes: [
        { bad: '{这|zhè}{个|ge}{词|cí}{意味着|yì wèi·zhe}{是|shì}“{朋友|péng·you}”。', good: '{这|zhè}{个|ge}{词|cí}{的|de}{意思|yì·si}{是|shì}“{朋友|péng·you}”。', why: 'Szó jelentésénél {…的意思是|… de yìsi shì}; a {意味着|yìwèizhe} helyzetek következményéről szól, és mellé nem kell {是|shì}.' }
      ]
    }
  ],
  phrases: [
    { zh: '{改天|gǎi tiān}{一起|yì qǐ}{吃|chī}{饭|fàn}{吧|ba}！', hu: 'Majd egyszer együnk együtt! (gyakran csak udvariasság)' },
    { zh: '{今天|jīn·tiān}{我|wǒ}{请客|qǐng kè}，{别|bié}{客气|kè·qi}。', hu: 'Ma én fizetek, érezd magad otthon.' },
    { zh: '{我|wǒ}{没|méi}{听|tīng}{明白|míng·bai}，{您|nín}{能|néng}{再|zài}{解释|jiě shì}{一下|yí xià}{吗|ma}？', hu: 'Nem értettem pontosan, elmagyarázná még egyszer?' },
    { zh: '{不好意思|bù hǎo yì·si}，{是|shì}{我|wǒ}{误会|wù huì}{了|le}。', hu: 'Elnézést, én értettem félre.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{误以为|wù yǐ wéi}', pinyin: 'wùyǐwéi', hu: 'tévesen azt hiszi' },
        { zh: '{反倒|fǎn dào}', pinyin: 'fǎndào', hu: 'épp ellenkezőleg, sőt inkább' },
        { zh: '{一连|yì lián}', pinyin: 'yìlián', hu: 'egymás után, egyfolytában' },
        { zh: '{当场|dāng chǎng}', pinyin: 'dāngchǎng', hu: 'ott helyben, azon nyomban' },
        { zh: '{意味着|yì wèi·zhe}', pinyin: 'yìwèizhe', hu: 'azt jelenti, azzal jár' },
        { zh: '{闹笑话|nào xiào·hua}', pinyin: 'nàoxiàohua', hu: 'nevetségessé teszi magát' },
        { zh: '{客气话|kè·qi huà}', pinyin: 'kèqihuà', hu: 'udvariassági fordulat' },
        { zh: '{解释|jiě shì}', pinyin: 'jiěshì', hu: 'magyaráz, megmagyaráz' },
        { zh: '{重新|chóng xīn}', pinyin: 'chóngxīn', hu: 'újra, elölről' },
        { zh: '{答应|dā·ying}', pinyin: 'dāying', hu: 'igent mond, megígér' },
        { zh: '{具体|jù tǐ}', pinyin: 'jùtǐ', hu: 'konkrét, részletes' },
        { zh: '{新鲜|xīn·xiān}', pinyin: 'xīnxiān', hu: 'friss; újszerű, érdekes' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{小偷|xiǎo tōu}', pinyin: 'xiǎotōu', hu: 'tolvaj' },
        { zh: '{窗口|chuāng kǒu}', pinyin: 'chuāngkǒu', hu: 'ablak, kiszolgálópult' },
        { zh: '{酸奶|suān nǎi}', pinyin: 'suānnǎi', hu: 'joghurt' },
        { zh: '{丢脸|diū liǎn}', pinyin: 'diūliǎn', hu: 'szégyent vall' }
      ] }
  ],
  culture: [
    { title: 'Mikor meghívás a meghívás?', text: 'A {改天请你吃饭|gǎitiān qǐng nǐ chī fàn} sokszor csak kedves lezárása a beszélgetésnek, mint nálunk a „majd összefutunk". Komoly a meghívás, ha nap, hely vagy kérdés is van mellette: {星期六有空儿吗？|xīngqīliù yǒu kòngr ma?} Ha bizonytalan vagy, bátran felelj így: {好啊，你什么时候方便？|hǎo a, nǐ shénme shíhou fāngbiàn?} — a válaszból kiderül.' },
    { title: 'Az egyetemi menza', text: 'A kínai egyetemi {食堂|shítáng} külön világ: sok kis pult, mindegyiknél más vidék étele, és szinte mindenhol kártyával vagy telefonnal fizetnek. A pult mögött dolgozó nőt a diákok {阿姨|āyí} „néni" néven szólítják. Csúcsidő dél körül van: aki később megy, annak kevesebb marad.' }
  ],
  reading: {
    title: '{食堂|shí·táng}{里|li}{的|de}{误会|wù huì}', titleHu: 'Félreértés a menzán — Zsófi beszámolójából',
    text: [
      { zh: '{刚到|gāng dào}{北京|Běi·jīng}{的|de}{时候|shí·hou}，{一切|yí qiè}{对|duì}{我|wǒ}{来说|lái shuō}{都|dōu}{很|hěn}{新鲜|xīn·xiān}。', hu: 'Amikor megérkeztem Pekingbe, minden újdonság volt számomra.' },
      { zh: '{学校|xué xiào}{食堂|shí·táng}{有|yǒu}{几十|jǐ shí}{个|ge}{窗口|chuāng kǒu}，{我|wǒ}{一连|yì lián}{去|qù}{了|le}{五|wǔ}{天|tiān}，{每|měi}{天|tiān}{都|dōu}{吃|chī}{不同|bù tóng}{的|de}{菜|cài}。', hu: 'Az egyetemi menzának több tucat pultja van; öt napig egymás után oda jártam, és mindennap mást ettem.' },
      { zh: '{有|yǒu}{一|yì}{天|tiān}，{打饭|dǎ fàn}{的|de}{阿姨|ā·yí}{问|wèn}{我|wǒ}：“{辣|là}{的|de}{吗|ma}？”{我|wǒ}{误以为|wù yǐ wéi}{她|tā}{问|wèn}{的|de}{是|shì}“{累|lèi}{了|le}{吗|ma}”，{就|jiù}{点|diǎn}{了|le}{点头|diǎn tóu}。', hu: 'Egyik nap a pultos néni megkérdezte: „Csípőset?" Én azt hittem, azt kérdezi: „Elfáradtál?", és bólintottam.', par: true },
      { zh: '{结果|jié guǒ}，{那|nà}{碗|wǎn}{面|miàn}{辣|là}{得|de}{我|wǒ}{当场|dāng chǎng}{流|liú}{下|xià}{了|le}{眼泪|yǎn lèi}。', hu: 'Az lett a vége, hogy az a tál tészta olyan csípős volt, hogy ott helyben kicsordult a könnyem.' },
      { zh: '{阿姨|ā·yí}{没|méi}{笑|xiào}{我|wǒ}，{反倒|fǎn dào}{送|sòng}{了|le}{我|wǒ}{一|yì}{杯|bēi}{酸奶|suān nǎi}。', hu: 'A néni nem nevetett ki, sőt még egy pohár joghurttal is megajándékozott.' },
      { zh: '{从那以后|cóng nà yǐ hòu}{我|wǒ}{明白|míng·bai}{了|le}：{听错|tīng cuò}{一|yí}{个|ge}{词|cí}{并|bìng}{不|bú}{意味着|yì wèi·zhe}{丢脸|diū liǎn}，{有时候|yǒu shí·hou}{还|hái}{能|néng}{多|duō}{交|jiāo}{一|yí}{个|ge}{朋友|péng·you}。', hu: 'Azóta tudom: félrehallani egy szót nem szégyen, néha még egy új barátot is hoz.', par: true }
    ],
    words: [ { zh: '{新鲜|xīn·xiān}', hu: 'újszerű, érdekes; friss' }, { zh: '{窗口|chuāng kǒu}', hu: 'pult, ablak' }, { zh: '{打饭|dǎ fàn}', hu: 'ételt oszt / kér a menzán' }, { zh: '{眼泪|yǎn lèi}', hu: 'könny' }, { zh: '{酸奶|suān nǎi}', hu: 'joghurt' }, { zh: '{丢脸|diū liǎn}', hu: 'szégyent vall' } ],
    questions: [
      { q: 'Hány napig járt Zsófi egymás után a menzára?', a: 'öt napig', wrong: ['három napig', 'két hétig', 'egyetlen napig'], why: '{一连去了五天|yìlián qù le wǔ tiān}.' },
      { q: 'Mit értett félre?', a: 'a „csípős" szót „fáradtnak" hallotta', wrong: ['azt hitte, hogy fizetnie kell', 'azt hitte, zárva a menza', 'a joghurtot levesnek nézte'], why: '{辣的吗|là de ma} „csípőset?" — {累了吗|lèi le ma} „elfáradtál?": gyors beszédben könnyű összekeverni.' },
      { q: 'Mi történt, amikor megkóstolta a tésztát?', a: 'kicsordult a könnye', wrong: ['elnevette magát', 'otthagyta a tányért', 'még egy adagot kért'], why: '{辣得我当场流下了眼泪|là de wǒ dāngchǎng liú xià le yǎnlèi}.' },
      { q: 'Hogyan reagált a pultos néni?', a: 'adott neki egy joghurtot', wrong: ['kinevette', 'megharagudott rá', 'visszaadta a pénzét'], why: '{反倒送了我一杯酸奶|fǎndào sòng le wǒ yì bēi suānnǎi}.' }
    ]
  },
  quiz: [
    { q: '„Tévesen azt hitte, hogy ma szünnap van, és nem ment be dolgozni."', a: '{他|tā}{误以为|wù yǐ wéi}{今天|jīn·tiān}{放假|fàng jià}，{没|méi}{去|qù}{上班|shàng bān}。', wrong: ['{他|tā}{今天|jīn·tiān}{误以为|wù yǐ wéi}{没|méi}{去|qù}{上班|shàng bān}，{放假|fàng jià}。', '{误以为|wù yǐ wéi}{他|tā}{放假|fàng jià}{今天|jīn·tiān}，{没|méi}{去|qù}{上班|shàng bān}。', '{他|tā}{今天|jīn·tiān}{放假|fàng jià}，{没|méi}{误以为|wù yǐ wéi}{去|qù}{上班|shàng bān}。'], why: 'A + {误以为|wùyǐwéi} + a téves feltevés.', point: 1 },
    { q: 'Melyik szó illik valódi véleményhez: „úgy gondolom, igazad van"?', a: '{认为|rènwéi}', wrong: ['{误以为|wùyǐwéi}', '{误会|wùhuì}', '{误解|wùjiě}'], why: 'A többi mind tévedést jelent.', point: 1 },
    { q: '„Segítettem neki, erre ő még engem hibáztat."', a: '{我|wǒ}{帮|bāng}{了|le}{他|tā}{的|de}{忙|máng}，{他|tā}{反倒|fǎn dào}{怪|guài}{我|wǒ}。', wrong: ['{我|wǒ}{帮|bāng}{了|le}{他|tā}{的|de}{忙|máng}，{他|tā}{怪|guài}{反倒|fǎn dào}{我|wǒ}。', '{反倒|fǎn dào}{我|wǒ}{帮|bāng}{了|le}{他|tā}{的|de}{忙|máng}，{他|tā}{怪|guài}{我|wǒ}。', '{我|wǒ}{反倒|fǎn dào}{怪|guài}{他|tā}，{他|tā}{帮|bāng}{了|le}{我|wǒ}{的|de}{忙|máng}。'], why: 'Helyzet + ，A + {反倒|fǎndào} + a várttal ellentétes eredmény.', point: 2 },
    { q: 'Melyik szó áll jelentésben a legközelebb a {反倒|fǎndào} szóhoz?', a: '{反而|fǎn\'ér}', wrong: ['{反正|fǎnzhèng}', '{反复|fǎnfù}', '{果然|guǒrán}'], why: 'A {反而|fǎn\'ér} az írottabb párja (HSK 5 14. lecke).', point: 2 },
    { q: '„Ezen a héten négy napig egyfolytában esett."', a: '{这个|zhè·ge}{星期|xīng·qī}{一连|yì lián}{下|xià}{了|le}{四|sì}{天|tiān}{雨|yǔ}。', wrong: ['{这个|zhè·ge}{星期|xīng·qī}{下|xià}{了|le}{一连|yì lián}{雨|yǔ}{四|sì}{天|tiān}。', '{这个|zhè·ge}{一连|yì lián}{星期|xīng·qī}{四|sì}{天|tiān}{下|xià}{了|le}{雨|yǔ}。', '{一连|yì lián}{雨|yǔ}{这个|zhè·ge}{星期|xīng·qī}{下|xià}{四|sì}{天|tiān}{了|le}。'], why: '{一连|yìlián} + ige + {了|le} + mennyiség.', point: 3 },
    { q: 'Mi hiányzik: {他一连喝水|tā yìlián hē shuǐ}?', a: 'a mennyiség (hány pohár, hány nap)', wrong: ['a tagadás', 'a kérdőszó', 'a {都|dōu}'], why: 'Helyesen: {他一连喝了两杯水|tā yìlián hē le liǎng bēi shuǐ}.', point: 3 },
    { q: '„A tanár ott helyben megválaszolta a diákok kérdéseit."', a: '{老师|lǎo·shī}{当场|dāng chǎng}{回答|huí dá}{了|le}{学生|xué·sheng}{的|de}{问题|wèn·tí}。', wrong: ['{老师|lǎo·shī}{回答|huí dá}{当场|dāng chǎng}{了|le}{学生|xué·sheng}{的|de}{问题|wèn·tí}。', '{学生|xué·sheng}{当场|dāng chǎng}{回答|huí dá}{了|le}{老师|lǎo·shī}{的|de}{问题|wèn·tí}。', '{老师|lǎo·shī}{回答|huí dá}{了|le}{学生|xué·sheng}{当场|dāng chǎng}{的|de}{问题|wèn·tí}。'], why: 'A + {当场|dāngchǎng} + ige.', point: 4 },
    { q: '„Hívj fel, amint hazaértél!" Melyik szó illik ide?', a: '{马上|mǎshàng}', wrong: ['{当场|dāngchǎng}', '{一连|yìlián}', '{反倒|fǎndào}'], why: 'Itt csak a gyorsaság számít; a {当场|dāngchǎng} közös helyszínt feltételez.', point: 4 },
    { q: '„A mosoly nem jelenti azt, hogy egyetért."', a: '{笑|xiào}{并|bìng}{不|bú}{意味着|yì wèi·zhe}{同意|tóng yì}。', wrong: ['{笑|xiào}{意味着|yì wèi·zhe}{并|bìng}{不|bú}{是|shì}{同意|tóng yì}{的|de}。', '{并|bìng}{不|bú}{笑|xiào}{意味着|yì wèi·zhe}{同意|tóng yì}。', '{同意|tóng yì}{并|bìng}{不|bú}{意味着|yì wèi·zhe}{笑|xiào}。'], why: 'A + {并不意味着|bìng bú yìwèizhe} + B.', point: 5 },
    { q: 'Hogyan kérdezzük meg egy szó jelentését?', a: '{这个词是什么意思？|zhè ge cí shì shénme yìsi?}', wrong: ['{这个词意味着吗？|zhè ge cí yìwèizhe ma?}', '{这个词怎么误会？|zhè ge cí zěnme wùhuì?}', '{这个词当场是什么？|zhè ge cí dāngchǎng shì shénme?}'], why: 'Szó jelentése: {意思|yìsi}; helyzet következménye: {意味着|yìwèizhe}.', point: 5 },
    { q: 'Mit jelent: {我闹了不少笑话|wǒ nào le bùshǎo xiàohua}', a: 'Jó párszor nevetségessé tettem magam.', wrong: ['Sok viccet meséltem.', 'Mindenkit megnevettettem a műsorommal.', 'Sokat nevettem másokon.'], why: 'A {闹笑话|nào xiàohua} saját ügyetlenségből fakadó, nevetséges helyzet.' },
    { q: 'Egy ismerősöd elköszönéskor ezt mondja: {改天请你吃饭！|gǎitiān qǐng nǐ chī fàn!} Mit jelent ez leggyakrabban?', a: 'kedves lezárás, konkrét időpont nélkül', wrong: ['ma este vár vacsorára', 'te hívd meg őt másnap', 'tartozol neki egy ebéddel'], why: 'Komoly meghívásnál időpont vagy hely is elhangzik.' },
    { q: 'Mit jelent az, hogy valami {客气话|kèqihuà}?', a: 'udvariassági fordulat', wrong: ['éles kritika', 'titok', 'hosszú beszéd'], why: '{客气|kèqi} „udvarias", {话|huà} „beszéd, mondat".' },
    { q: 'Mit jelent: {重新做计划|chóngxīn zuò jìhuà}', a: 'újratervez', wrong: ['fontos tervet készít', 'elveti a tervet', 'betartja a tervet'], why: 'A {重新|chóngxīn} itt <i>chóngxīn</i>: „újra, elölről".' },
    { q: 'Hogyan kérsz udvariasan újabb magyarázatot?', a: '{您能再解释一下吗？|nín néng zài jiěshì yíxià ma?}', wrong: ['{今天我请客。|jīntiān wǒ qǐngkè.}', '{改天一起吃饭吧！|gǎitiān yìqǐ chī fàn ba!}', '{您别解释了。|nín bié jiěshì le.}'], why: '{再解释一下|zài jiěshì yíxià} „magyarázza el még egyszer".' },
    { q: 'Hogyan szólítják a diákok a menzán dolgozó nőt?', a: '{阿姨|āyí}', wrong: ['{老板|lǎobǎn}', '{大爷|dàye}', '{同学|tóngxué}'], why: 'Barátságos megszólítás középkorú nőknek.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 17. LECKE — 针对, 相比之下, 源于, 不乏, 基于
   ════════════════════════════════════════════════════ */
{
  id: 'l107', no: 107, badge: '17', kicker: 'HSK 6 · 17. lecke', label: 'HSK 6 · 17. lecke',
  title: 'Közös szeminárium Pekinggel — ki mikor kérdez?',
  lead: 'Egyetemi vitában szólalsz meg: egy adott kérdésre irányítod a figyelmet (针对), összevetsz (相比之下), megnevezed a gyökerét (源于), jelzed, hogy bőven akad ellenpélda (不乏), és megmondod, mire alapozod a következtetésedet (基于).',
  cando: [
    'Megnevezed, mire irányul egy vita vagy intézkedés: 针对这个问题.',
    'Két dolgot vetsz össze egyetlen szóval: 相比之下.',
    'Elmondod, miből ered egy szokás (源于尊重), és hogy bőven van ellenpélda (不乏).',
    'Megalapozott következtetést vonsz le: 基于大家的意见.'
  ],
  intro: [
    'Novemberben a két egyetem közös online órát tart. Zhang tanárnő nyugdíjba vonulása óta először tanít: Budapestről Li professzor csoportja, Pekingből néhány kínai diák és Liu Fang kapcsolódik be.',
    'Ebben a leckében az egyetemi vita nyelvét tanulod: hogyan lehet összehasonlítani, okot keresni és következtetni úgy, hogy közben senkit sem egyszerűsítünk le „a kínaiakra" vagy „a magyarokra".'
  ],
  dialogue: {
    title: 'Kérdezzünk vagy várjunk?',
    scene: 'Novemberi délután, közös online szeminárium. Zhang tanárnő és Liu Fang Pekingben, Li professzor és Zsófi Budapesten.',
    lines: [
      { who: 'Zhang tanárnő', zh: '{同学们|tóng xué·men}{好|hǎo}！{今天|jīn·tiān}{我们|wǒ·men}{针对|zhēn duì}{一|yí}{个|ge}{问题|wèn·tí}{进行|jìn·xíng}{讨论|tǎo lùn}：{课堂|kè táng}{上|shang}，{学生|xué·sheng}{应不应该|yīng bu yīng gāi}{随时|suí shí}{提问|tí wèn}？', hu: 'Üdvözlök mindenkit! Ma egy kérdést járunk körül: kérdezhet-e a diák óra közben bármikor?' },
      { who: 'Zsófi', zh: '{在|zài}{匈牙利|Xiōng·yá·lì}，{很|hěn}{多|duō}{学生|xué·sheng}{想|xiǎng}{到|dào}{问题|wèn·tí}{就|jiù}{问|wèn}。{相比之下|xiāng bǐ zhī xià}，{我|wǒ}{在|zài}{北京|Běi·jīng}{认识|rèn·shi}{的|de}{同学|tóng xué}{上课|shàng kè}{很|hěn}{少|shǎo}{提问|tí wèn}，{下课|xià kè}{以后|yǐ·hòu}{才|cái}{去|qù}{找|zhǎo}{老师|lǎo·shī}。', hu: 'Magyarországon sok diák rögtön kérdez, amint eszébe jut valami. Ehhez képest azok, akiket Pekingben megismertem, órán ritkán kérdeztek, inkább utána keresték meg a tanárt.' },
      { who: 'Zhang tanárnő', zh: '{这|zhè}{种|zhǒng}{习惯|xí·guàn}{往往|wǎng wǎng}{源于|yuán yú}{对|duì}{老师|lǎo·shī}{的|de}{尊重|zūn zhòng}：{学生|xué·sheng}{怕|pà}{打断|dǎ duàn}{老师|lǎo·shī}，{也|yě}{怕|pà}{影响|yǐng xiǎng}{别人|bié·rén}。', hu: 'Ez a szokás gyakran a tanár iránti tiszteletből ered: a diák nem akarja félbeszakítani a tanárt, és a többieket sem akarja zavarni.' },
      { who: 'Liu Fang', zh: '{不过|bú guò}，{每|měi}{个|ge}{人|rén}{都|dōu}{不|bù}{一样|yí yàng}。{现在|xiàn·zài}{的|de}{学生|xué·sheng}{当中|dāng zhōng}，{也|yě}{不乏|bù fá}{喜欢|xǐ·huan}{当场|dāng chǎng}{提问|tí wèn}{的|de}{人|rén}。', hu: 'De nem vagyunk egyformák. A mai diákok között is bőven akad, aki szeret ott helyben kérdezni.' },
      { who: 'Li professzor', zh: '{基于|jī yú}{大家|dà·jiā}{的|de}{意见|yì·jiàn}，{我|wǒ}{看|kàn}{可以|kě·yǐ}{这样|zhè yàng}：{每节课|měi jié kè}{留|liú}{十|shí}{分钟|fēn zhōng}，{专门|zhuān mén}{回答|huí dá}{问题|wèn·tí}。', hu: 'Az elhangzottak alapján szerintem csinálhatnánk így: minden órán hagyjunk tíz percet kifejezetten a kérdésekre.' },
      { who: 'Zsófi', zh: '{太|tài}{好|hǎo}{了|le}！{那|nà}{我|wǒ}{现在|xiàn·zài}{就|jiù}{有|yǒu}{一|yí}{个|ge}{问题|wèn·tí}：{今天|jīn·tiān}{有|yǒu}{作业|zuò yè}{吗|ma}？', hu: 'Remek! Akkor nekem máris van egy kérdésem: van mára házi feladat?' },
      { who: 'Zhang tanárnő', zh: '{哈哈|hā·hā}，{有|yǒu}！{请|qǐng}{大家|dà·jiā}{针对|zhēn duì}{今天|jīn·tiān}{的|de}{内容|nèi róng}{写|xiě}{一|yì}{篇|piān}{小|xiǎo}{文章|wén zhāng}，{下|xià}{周|zhōu}{交|jiāo}{给|gěi}{我|wǒ}。', hu: 'Haha, van! Írjatok egy rövid fogalmazást a mai témáról, és jövő héten adjátok be.' }
    ],
    notes: [
      'A {进行讨论|jìnxíng tǎolùn} „megbeszélést folytat": a {进行|jìnxíng} hivatalos stílusban két szótagos cselekvés elé kerül.',
      'A {想到…就问|xiǎng dào … jiù wèn} „amint eszébe jut, kérdez": a {就|jiù} a két cselekvés közvetlen egymásutánját jelzi.',
      'A {…当中|… dāngzhōng} „… között, … körében": {学生当中|xuésheng dāngzhōng} „a diákok között".'
    ]
  },
  points: [
    {
      title: '{针对|zhēnduì}', sub: 'valamire irányulva, valamivel kapcsolatban',
      pattern: '{针对|zhēn duì} + probléma / célcsoport + ，+ ige   ·   A + {是|shì}{针对|zhēn duì} + B + {的|de}',
      body: 'A {针对|zhēnduì} azt mondja meg, <b>mire vagy kire irányul célzottan egy lépés</b>: egy problémára, egy betegségre, egy korosztályra. Szó szerint: „tűhegyként ráirányul". Szakmai és egyetemi nyelvben nagyon gyakori.',
      more: [
        'Személyre is irányulhat, ilyenkor támadó színezete van: {你是不是针对我？|nǐ shì bu shì zhēnduì wǒ?} „Rám célzol?"',
        'A {对|duì} általánosabb: érzelem és hozzáállás is jöhet vele ({对音乐感兴趣|duì yīnyuè gǎnxìngqù}). A {针对|zhēnduì} után mindig célzott cselekvés áll.'
      ],
      examples: [
        { zh: '{医生|yī·shēng}{针对|zhēn duì}{他|tā}{的|de}{情况|qíng·kuàng}{制定|zhì dìng}{了|le}{治疗|zhì liáo}{计划|jì huà}。', hu: 'Az orvos az ő állapotára szabott kezelési tervet készített.' },
        { zh: '{公司|gōng·sī}{针对|zhēn duì}{年轻|nián·qīng}{人|rén}{推出|tuī chū}{了|le}{新|xīn}{产品|chǎn pǐn}。', hu: 'A cég a fiataloknak szánt új terméket dobott piacra.' },
        { zh: '{他|tā}{的|de}{话|huà}{不|bú}{是|shì}{针对|zhēn duì}{你|nǐ}{的|de}，{别|bié}{生气|shēng qì}。', hu: 'Nem rád célzott, ne haragudj meg.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{针对|zhēn duì}{音乐|yīn yuè}{很|hěn}{感兴趣|gǎn xìng qù}。', good: '{我|wǒ}{对|duì}{音乐|yīn yuè}{很|hěn}{感兴趣|gǎn xìng qù}。', why: 'Érdeklődéshez, érzelemhez {对|duì} kell; a {针对|zhēnduì} célzott lépést vezet be.' }
      ]
    },
    {
      title: '{相比之下|xiāngbǐzhīxià}', sub: 'ehhez képest, összevetve',
      pattern: 'A-ról szóló mondat + 。/ ，{相比之下|xiāng bǐ zhī xià} + ，+ B-ről szóló mondat',
      body: 'A {相比之下|xiāngbǐzhīxià} <b>két már megnevezett dolgot állít szembe</b>: először elmondjuk az egyiket, aztán „ehhez képest" a másikat. Önálló fordulat, vesszővel választjuk el.',
      more: [
        'Közvetlenül utána nem állhat az, amihez hasonlítunk; ahhoz a {与…相比|yǔ … xiāngbǐ} kell (HSK 5 18. lecke).',
        'A {相对而言|xiāngduì ér yán} (HSK 6 6. lecke) viszonylagos értékelés („viszonylag"), a {相比之下|xiāngbǐzhīxià} konkrét szembeállítás.'
      ],
      examples: [
        { zh: '{上海|Shàng·hǎi}{的|de}{夏天|xià·tiān}{又|yòu}{热|rè}{又|yòu}{湿|shī}，{相比之下|xiāng bǐ zhī xià}，{昆明|Kūn míng}{舒服|shū·fu}{多|duō}{了|le}。', hu: 'Sanghajban a nyár forró és párás; ehhez képest Kunmingban sokkal kellemesebb.' },
        { zh: '{坐|zuò}{飞机|fēi·jī}{要|yào}{提前|tí qián}{两|liǎng}{个|ge}{小时|xiǎo·shí}{到|dào}{机场|jī chǎng}。{相比之下|xiāng bǐ zhī xià}，{坐|zuò}{高铁|gāo tiě}{更|gèng}{方便|fāng·biàn}。', hu: 'Repülőhöz két órával előbb ki kell érni a reptérre. Ehhez képest a gyorsvasút egyszerűbb.' },
        { zh: '{两|liǎng}{家|jiā}{公司|gōng·sī}{都|dōu}{不错|bú cuò}，{相比之下|xiāng bǐ zhī xià}，{我|wǒ}{更|gèng}{喜欢|xǐ·huan}{第一|dì yī}{家|jiā}。', hu: 'Mindkét cég jó, de összevetve nekem az első tetszik jobban.' }
      ],
      mistakes: [
        { bad: '{相比之下|xiāng bǐ zhī xià}{上海|Shàng·hǎi}，{昆明|Kūn míng}{更|gèng}{舒服|shū·fu}。', good: '{与|yǔ}{上海|Shàng·hǎi}{相比|xiāng bǐ}，{昆明|Kūn míng}{更|gèng}{舒服|shū·fu}。', why: 'A {相比之下|xiāngbǐzhīxià} után nem állhat az összehasonlítás alapja; ahhoz {与…相比|yǔ … xiāngbǐ} való.' }
      ]
    },
    {
      title: '{源于|yuányú}', sub: 'valamiből ered',
      pattern: 'A (szokás, érzés, jelenség) + {源于|yuán yú} + B (eredet)',
      body: 'A {源于|yuányú} <b>a gyökerét nevezi meg</b> valaminek: {源|yuán} „forrás", {于|yú} „-ból, -tól". Szokásról, kifejezésről, érzésről, konfliktusról mondjuk, írásban és átgondolt beszédben.',
      more: [
        'A {出于|chūyú} (HSK 6 15. lecke) egy konkrét tett indítékát adja meg („udvariasságból tette"), a {源于|yuányú} egy tartós jelenség eredetét.',
        'Ember származására nem használjuk: arra a {来自|láizì} való.'
      ],
      examples: [
        { zh: '{很|hěn}{多|duō}{成语|chéng yǔ}{源于|yuán yú}{古代|gǔ dài}{的|de}{故事|gù·shi}。', hu: 'Sok négy írásjegyű kifejezés ókori történetekből ered.' },
        { zh: '{她|tā}{的|de}{自信|zì xìn}{源于|yuán yú}{认真|rèn·zhēn}{的|de}{准备|zhǔn·bèi}。', hu: 'A magabiztossága az alapos felkészülésből fakad.' },
        { zh: '{误会|wù huì}{往往|wǎng wǎng}{源于|yuán yú}{不|bù}{了解|liǎo·jiě}。', hu: 'A félreértés gyakran abból ered, hogy nem ismerjük egymást.' }
      ],
      mistakes: [
        { bad: '{他|tā}{源于|yuán yú}{匈牙利|Xiōng·yá·lì}。', good: '{他|tā}{来自|lái zì}{匈牙利|Xiōng·yá·lì}。', why: 'Ember származásánál {来自|láizì}; a {源于|yuányú} jelenségek eredetéről szól.' }
      ]
    },
    {
      title: '{不乏|bùfá}', sub: 'bőven akad, nincs híján',
      pattern: '(hely / csoport) + {不乏|bù fá} + főnév',
      body: 'A {不乏|bùfá} <b>tagadással állít</b>: {乏|fá} „hiányzik", vagyis „nem hiányzik belőle, akad bőven". Választékos, írott szó, jó arra, hogy egy általánosítást finomítsunk.',
      more: [
        'Ami utána áll, abból több van: egyetlen konkrét tárgyra nem mondható.',
        'Gyakran előzi meg {…当中|… dāngzhōng} vagy {…中|… zhōng}: {参加比赛的人当中，不乏…|cānjiā bǐsài de rén dāngzhōng, bùfá …}.'
      ],
      examples: [
        { zh: '{这|zhè}{座|zuò}{城市|chéng shì}{不乏|bù fá}{有意思|yǒu yì·si}{的|de}{博物馆|bó·wù·guǎn}。', hu: 'Ebben a városban bőven akad érdekes múzeum.' },
        { zh: '{参加|cān·jiā}{比赛|bǐ sài}{的|de}{人|rén}{当中|dāng zhōng}，{不乏|bù fá}{高手|gāo shǒu}。', hu: 'A versenyzők között jó néhány igazi mester is van.' },
        { zh: '{历史|lì shǐ}{上|shang}{不乏|bù fá}{这样|zhè yàng}{的|de}{例子|lì·zi}。', hu: 'A történelemben nem ritkák az ilyen példák.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{不乏|bù fá}{一|yì}{本|běn}{词典|cí diǎn}。', good: '{我|wǒ}{有|yǒu}{一|yì}{本|běn}{词典|cí diǎn}。', why: 'A {不乏|bùfá} „bőven akad"; egyetlen tárgyhoz az egyszerű {有|yǒu} kell.' }
      ]
    },
    {
      title: '{基于|jīyú}', sub: 'valami alapján, valamire építve',
      pattern: '{基于|jī yú} + alap (tény, adat, tapasztalat) + ，+ döntés / következtetés',
      body: 'A {基于|jīyú} megnevezi, <b>mire épül egy döntés vagy vélemény</b>: tényekre, tapasztalatra, bizalomra. A {基|jī} „alap". Hivatalos és tudományos szövegben mindennapos.',
      more: [
        'A {由于|yóuyú} (HSK 4 7. lecke) egyszerű ok, akár egy dugó; a {基于|jīyú} átgondolt alap, amelyből döntés következik.',
        'A {鉴于|jiànyú} (HSK 6 1. lecke) közel áll hozzá: „tekintettel arra, hogy" — egy körülményt vesz figyelembe, a {基于|jīyú} viszont építkezik rá.'
      ],
      examples: [
        { zh: '{基于|jī yú}{以上|yǐ shàng}{原因|yuán yīn}，{我们|wǒ·men}{决定|jué·dìng}{推迟|tuī·chí}{会议|huì yì}。', hu: 'A fenti okok alapján úgy döntöttünk, hogy elhalasztjuk az értekezletet.' },
        { zh: '{基于|jī yú}{对|duì}{他|tā}{的|de}{信任|xìn rèn}，{公司|gōng·sī}{把|bǎ}{这|zhè}{个|ge}{项目|xiàng mù}{交|jiāo}{给|gěi}{了|le}{他|tā}。', hu: 'A cég, bízva benne, őrá bízta ezt a projektet.' },
        { zh: '{这|zhè}{部|bù}{电影|diàn·yǐng}{是|shì}{基于|jī yú}{真实|zhēn shí}{的|de}{故事|gù·shi}{拍|pāi}{的|de}。', hu: 'Ez a film igaz történet alapján készült.' }
      ],
      mistakes: [
        { bad: '{基于|jī yú}{堵车|dǔ chē}，{我|wǒ}{迟到|chí dào}{了|le}。', good: '{由于|yóu yú}{堵车|dǔ chē}，{我|wǒ}{迟到|chí dào}{了|le}。', why: 'A dugó egyszerű külső ok, nem döntés alapja: {由于|yóuyú} kell.' }
      ]
    }
  ],
  phrases: [
    { zh: '{不好意思|bù hǎo yì·si}，{打断|dǎ duàn}{一下|yí xià}。', hu: 'Elnézést, hadd szakítsam félbe egy pillanatra.' },
    { zh: '{我|wǒ}{想|xiǎng}{补充|bǔ chōng}{一|yì}{点|diǎn}。', hu: 'Szeretnék hozzátenni valamit.' },
    { zh: '{这|zhè}{个|ge}{问题|wèn·tí}{问|wèn}{得|de}{很|hěn}{好|hǎo}！', hu: 'Ez nagyon jó kérdés!' },
    { zh: '{请|qǐng}{大家|dà·jiā}{自由|zì yóu}{发言|fā yán}。', hu: 'Kérem, szóljanak hozzá szabadon.' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{针对|zhēn duì}', pinyin: 'zhēnduì', hu: 'valamire irányulva, célzottan' },
        { zh: '{相比之下|xiāng bǐ zhī xià}', pinyin: 'xiāngbǐzhīxià', hu: 'ehhez képest, összevetve' },
        { zh: '{源于|yuán yú}', pinyin: 'yuányú', hu: 'valamiből ered' },
        { zh: '{不乏|bù fá}', pinyin: 'bùfá', hu: 'bőven akad' },
        { zh: '{基于|jī yú}', pinyin: 'jīyú', hu: 'valami alapján, valamire építve' },
        { zh: '{提问|tí wèn}', pinyin: 'tíwèn', hu: 'kérdést tesz fel' },
        { zh: '{打断|dǎ duàn}', pinyin: 'dǎduàn', hu: 'félbeszakít' },
        { zh: '{专门|zhuān mén}', pinyin: 'zhuānmén', hu: 'kifejezetten, külön erre a célra' },
        { zh: '{结论|jié lùn}', pinyin: 'jiélùn', hu: 'következtetés' },
        { zh: '{判断|pàn duàn}', pinyin: 'pànduàn', hu: 'megítél, eldönt' },
        { zh: '{课堂|kè táng}', pinyin: 'kètáng', hu: 'tanóra, tanterem' },
        { zh: '{往往|wǎng wǎng}', pinyin: 'wǎngwǎng', hu: 'gyakran, rendszerint' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{治疗|zhì liáo}', pinyin: 'zhìliáo', hu: 'kezel, gyógykezelés' },
        { zh: '{推出|tuī chū}', pinyin: 'tuīchū', hu: 'piacra dob, bemutat' },
        { zh: '{高手|gāo shǒu}', pinyin: 'gāoshǒu', hu: 'mestere valaminek, profi' },
        { zh: '{例子|lì·zi}', pinyin: 'lìzi', hu: 'példa' }
      ] }
  ],
  culture: [
    { title: 'Kérdezni órán vagy óra után?', text: 'Sok kínai iskolában nagy létszámú osztályok vannak, és a kérdező úgy érezheti, mindenki idejét veszi el. Ezért gyakori, hogy óra után sor áll a tanár asztalánál. Ez szokás, nem szabály: egyetemen, kis csoportban sokan bátran közbekérdeznek. Tanárként segít, ha külön időt adsz a kérdésekre.' },
    { title: 'A tudás: tanulás és kérdés', text: 'A „tudás, műveltség" kínaiul {学问|xuéwen}: {学|xué} „tanul" és {问|wèn} „kérdez". Konfuciusz a {不耻下问|bùchǐxiàwèn} erényét dicséri: nem szégyelli megkérdezni azt sem, aki nála alacsonyabb rangú vagy kevésbé képzett. A kérdezés tehát a kínai hagyományban is a tanulás fele.' }
  ],
  reading: {
    title: '{安静|ān·jìng}{的|de}{课堂|kè táng}', titleHu: 'A csendes óra — Zsófi házi feladata',
    text: [
      { zh: '{在|zài}{我们|wǒ·men}{大学|dà xué}{的|de}{课堂|kè táng}{上|shang}，{学生|xué·sheng}{常常|cháng·cháng}{打断|dǎ duàn}{老师|lǎo·shī}，{直接|zhí jiē}{提问|tí wèn}，{总是|zǒng·shì}{很|hěn}{热闹|rè·nao}。', hu: 'A mi egyetemünkön az órákon a diákok gyakran közbekérdeznek, mindig élénk a hangulat.' },
      { zh: '{相比之下|xiāng bǐ zhī xià}，{我|wǒ}{在|zài}{北京|Běi·jīng}{听|tīng}{的|de}{几|jǐ}{节|jié}{课|kè}{安静|ān·jìng}{得|de}{多|duō}。', hu: 'Ehhez képest az a néhány óra, amelyen Pekingben részt vettem, sokkal csendesebb volt.' },
      { zh: '{刚|gāng}{开始|kāi shǐ}，{我|wǒ}{误以为|wù yǐ wéi}{那里|nà·lǐ}{的|de}{同学|tóng xué}{对|duì}{课|kè}{没有|méi·yǒu}{兴趣|xìng qù}。', hu: 'Eleinte tévesen azt hittem, hogy az ottani diákokat nem érdekli az óra.', par: true },
      { zh: '{后来|hòu·lái}{我|wǒ}{发现|fā·xiàn}，{下课|xià kè}{以后|yǐ·hòu}{老师|lǎo·shī}{身边|shēn biān}{总是|zǒng·shì}{围|wéi}{着|zhe}{很|hěn}{多|duō}{人|rén}，{其中|qí zhōng}{不乏|bù fá}{问|wèn}{得|de}{特别|tè bié}{好|hǎo}{的|de}{同学|tóng xué}。', hu: 'Később észrevettem, hogy óra után mindig sokan veszik körül a tanárt, és bőven akad köztük, aki kiváló kérdéseket tesz fel.' },
      { zh: '{原来|yuán·lái}，{这|zhè}{种|zhǒng}{安静|ān·jìng}{往往|wǎng wǎng}{源于|yuán yú}{尊重|zūn zhòng}，{并|bìng}{不|bú}{意味着|yì wèi·zhe}{没有|méi·yǒu}{想法|xiǎng fǎ}。', hu: 'Kiderült, hogy ez a csend sokszor tiszteletből ered, és nem azt jelenti, hogy nincs gondolatuk.' },
      { zh: '{基于|jī yú}{这|zhè}{次|cì}{经历|jīng lì}，{我|wǒ}{得出|dé chū}{了|le}{一|yí}{个|ge}{结论|jié lùn}：{不要|bú yào}{急着|jí zhe}{用|yòng}{自己|zì jǐ}{的|de}{习惯|xí·guàn}{去|qù}{判断|pàn duàn}{别人|bié·rén}。', hu: 'E tapasztalat alapján arra jutottam: ne siessünk a saját szokásaink alapján megítélni másokat.', par: true }
    ],
    words: [ { zh: '{热闹|rè·nao}', hu: 'élénk, nyüzsgő' }, { zh: '{围|wéi}', hu: 'körbevesz' }, { zh: '{尊重|zūn zhòng}', hu: 'tisztelet; tisztel' }, { zh: '{得出|dé chū}', hu: 'levon (következtetést)' }, { zh: '{结论|jié lùn}', hu: 'következtetés' }, { zh: '{判断|pàn duàn}', hu: 'megítél' } ],
    questions: [
      { q: 'Milyenek az órák Zsófi egyetemén?', a: 'élénkek, sok a közbekérdezés', wrong: ['mindig csendesek', 'csak a tanár beszél', 'nagyon rövidek'], why: '{常常打断老师，直接提问，总是很热闹|chángcháng dǎduàn lǎoshī, zhíjiē tíwèn, zǒngshì hěn rènao}.' },
      { q: 'Mit hitt Zsófi eleinte a pekingi diákokról?', a: 'hogy nem érdekli őket az óra', wrong: ['hogy túl sokat kérdeznek', 'hogy nem készültek fel', 'hogy haragszanak rá'], why: '{误以为…对课没有兴趣|wùyǐwéi … duì kè méiyǒu xìngqù}.' },
      { q: 'Mi történt óra után?', a: 'sokan körbevették a tanárt', wrong: ['mindenki azonnal hazament', 'a tanár dolgozatot íratott', 'a diákok csendben olvastak'], why: '{老师身边总是围着很多人|lǎoshī shēnbiān zǒngshì wéi zhe hěn duō rén}.' },
      { q: 'Mi Zsófi következtetése?', a: 'ne ítéljünk másokról a saját szokásaink alapján', wrong: ['a csendes óra unalmas', 'mindenhol egyformák a diákok', 'órán tilos kérdezni'], why: '{不要急着用自己的习惯去判断别人|búyào jízhe yòng zìjǐ de xíguàn qù pànduàn biérén}.' }
    ]
  },
  quiz: [
    { q: '„Az orvos az ő állapotára szabott kezelési tervet készített."', a: '{医生|yī·shēng}{针对|zhēn duì}{他|tā}{的|de}{情况|qíng·kuàng}{制定|zhì dìng}{了|le}{治疗|zhì liáo}{计划|jì huà}。', wrong: ['{医生|yī·shēng}{制定|zhì dìng}{了|le}{针对|zhēn duì}{治疗|zhì liáo}{他|tā}{的|de}{情况|qíng·kuàng}{计划|jì huà}。', '{针对|zhēn duì}{医生|yī·shēng}{他|tā}{的|de}{情况|qíng·kuàng}{制定|zhì dìng}{了|le}{计划|jì huà}{治疗|zhì liáo}。', '{医生|yī·shēng}{他|tā}{的|de}{情况|qíng·kuàng}{针对|zhēn duì}{制定|zhì dìng}{了|le}{治疗|zhì liáo}{计划|jì huà}。'], why: 'A + {针对|zhēnduì} + amire irányul + ige + tárgy.', point: 1 },
    { q: 'Mit jelent: {他的话不是针对你的|tā de huà bú shì zhēnduì nǐ de}', a: 'Nem rád célzott.', wrong: ['Nem hozzád beszélt a telefonban.', 'Nem érted, amit mond.', 'Nem mondott igazat neked.'], why: 'Személynél a {针对|zhēnduì} „valaki ellen irányul".', point: 1 },
    { q: 'Melyik mondat helyes?', a: '{与|yǔ}{上海|Shàng·hǎi}{相比|xiāng bǐ}，{昆明|Kūn míng}{更|gèng}{舒服|shū·fu}。', wrong: ['{相比之下|xiāng bǐ zhī xià}{上海|Shàng·hǎi}，{昆明|Kūn míng}{更|gèng}{舒服|shū·fu}。', '{上海|Shàng·hǎi}{与|yǔ}{相比|xiāng bǐ}，{昆明|Kūn míng}{更|gèng}{舒服|shū·fu}。', '{与|yǔ}{相比之下|xiāng bǐ zhī xià}{上海|Shàng·hǎi}，{昆明|Kūn míng}{更|gèng}{舒服|shū·fu}。'], why: 'A {相比之下|xiāngbǐzhīxià} önállóan áll; ha megnevezed az alapot, {与…相比|yǔ … xiāngbǐ} kell.', point: 2 },
    { q: 'Hol áll a {相比之下|xiāngbǐzhīxià}?', a: 'a két összevetett dolog leírása között', wrong: ['mindig a mondat legvégén', 'közvetlenül a melléknév után', 'csak kérdésben'], why: 'Előbb az egyik, aztán {相比之下|xiāngbǐzhīxià}, aztán a másik.', point: 2 },
    { q: '„Sok négy írásjegyű kifejezés ókori történetekből ered."', a: '{很|hěn}{多|duō}{成语|chéng yǔ}{源于|yuán yú}{古代|gǔ dài}{的|de}{故事|gù·shi}。', wrong: ['{很|hěn}{多|duō}{古代|gǔ dài}{的|de}{故事|gù·shi}{源于|yuán yú}{成语|chéng yǔ}。', '{源于|yuán yú}{很|hěn}{多|duō}{成语|chéng yǔ}{古代|gǔ dài}{的|de}{故事|gù·shi}。', '{很|hěn}{多|duō}{成语|chéng yǔ}{古代|gǔ dài}{的|de}{故事|gù·shi}{源于|yuán yú}。'], why: 'Jelenség + {源于|yuányú} + eredet.', point: 3 },
    { q: '„Magyarországról származom." Melyik szó kell?', a: '{来自|láizì}', wrong: ['{源于|yuányú}', '{基于|jīyú}', '{出于|chūyú}'], why: 'Ember származásánál {来自|láizì}.', point: 3 },
    { q: '„A versenyzők között jó néhány igazi mester is van."', a: '{参加|cān·jiā}{比赛|bǐ sài}{的|de}{人|rén}{当中|dāng zhōng}，{不乏|bù fá}{高手|gāo shǒu}。', wrong: ['{参加|cān·jiā}{比赛|bǐ sài}{的|de}{人|rén}{不乏|bù fá}{当中|dāng zhōng}，{高手|gāo shǒu}。', '{不乏|bù fá}{参加|cān·jiā}{比赛|bǐ sài}，{高手|gāo shǒu}{的|de}{人|rén}{当中|dāng zhōng}。', '{高手|gāo shǒu}{当中|dāng zhōng}，{参加|cān·jiā}{不乏|bù fá}{比赛|bǐ sài}{的|de}{人|rén}。'], why: 'Csoport + {当中|dāngzhōng} + ，{不乏|bùfá} + főnév.', point: 4 },
    { q: 'Mit jelent a {不乏|bùfá}?', a: 'bőven akad', wrong: ['egyáltalán nincs', 'alig van', 'túl sok van'], why: '{乏|fá} „hiányzik" — „nem hiányzik".', point: 4 },
    { q: '„A fenti okok alapján úgy döntöttünk, hogy elhalasztjuk az értekezletet."', a: '{基于|jī yú}{以上|yǐ shàng}{原因|yuán yīn}，{我们|wǒ·men}{决定|jué·dìng}{推迟|tuī·chí}{会议|huì yì}。', wrong: ['{以上|yǐ shàng}{原因|yuán yīn}{基于|jī yú}，{我们|wǒ·men}{决定|jué·dìng}{推迟|tuī·chí}{会议|huì yì}。', '{我们|wǒ·men}{基于|jī yú}{推迟|tuī·chí}{会议|huì yì}，{决定|jué·dìng}{以上|yǐ shàng}{原因|yuán yīn}。', '{基于|jī yú}{我们|wǒ·men}，{以上|yǐ shàng}{原因|yuán yīn}{决定|jué·dìng}{推迟|tuī·chí}{会议|huì yì}。'], why: '{基于|jīyú} + alap + ，+ döntés.', point: 5 },
    { q: '„A dugó miatt elkéstem." Melyik szó illik ide?', a: '{由于|yóuyú}', wrong: ['{基于|jīyú}', '{针对|zhēnduì}', '{源于|yuányú}'], why: 'Egyszerű külső ok: {由于|yóuyú}. A {基于|jīyú} átgondolt döntés alapja.', point: 5 },
    { q: 'Mit mondasz, ha udvariasan közbeszólnál?', a: '{不好意思，打断一下|bùhǎoyìsi, dǎduàn yíxià}', wrong: ['{请大家自由发言|qǐng dàjiā zìyóu fāyán}', '{这个问题问得很好|zhè ge wèntí wèn de hěn hǎo}', '{下周交给我|xià zhōu jiāo gěi wǒ}'], why: '{打断一下|dǎduàn yíxià} „egy pillanatra félbeszakítom".' },
    { q: 'Mit jelent: {专门回答问题|zhuānmén huídá wèntí}', a: 'kifejezetten kérdésekre válaszol', wrong: ['szakembereknek válaszol', 'nem válaszol minden kérdésre', 'előbb kérdez, aztán válaszol'], why: '{专门|zhuānmén} „külön erre a célra".' },
    { q: 'Mit jelent: {得出结论|déchū jiélùn}', a: 'következtetésre jut', wrong: ['befejezi az órát', 'megkapja a jegyét', 'kijelöli a témát'], why: '{结论|jiélùn} „következtetés"; a {得|de} itt <i>dé</i>.' },
    { q: 'Milyen két írásjegyből áll a „tudás, műveltség" szó ({学问|xuéwen})?', a: 'tanul + kérdez', wrong: ['olvas + ír', 'iskola + tanár', 'hall + ismétel'], why: '{学|xué} „tanul", {问|wèn} „kérdez".' },
    { q: 'Mit jelent: {不耻下问|bùchǐxiàwèn}?', a: 'nem szégyell megkérdezni nála kevésbé képzettet sem', wrong: ['nem illik lefelé nézni', 'szégyelli, hogy nem tudja a választ', 'csak a főnökét kérdezi'], why: '{不耻|bùchǐ} „nem szégyelli", {下问|xiàwèn} „lefelé kérdez".' },
    { q: 'Mit jelent: {这种安静并不意味着没有想法|zhè zhǒng ānjìng bìng bú yìwèizhe méiyǒu xiǎngfǎ}', a: 'Ez a csend nem azt jelenti, hogy nincs gondolatuk.', wrong: ['Csendben nem lehet gondolkodni.', 'A csend mindig egyetértést jelent.', 'Csak az szól, akinek van gondolata.'], why: '{并不意味着|bìng bú yìwèizhe} „nem jelenti azt, hogy" (HSK 6 16. lecke).' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 18. LECKE — 要不是, 任凭, 况且, 倒不如, 没准儿
   ════════════════════════════════════════════════════ */
{
  id: 'l108', no: 108, badge: '18', kicker: 'HSK 6 · 18. lecke', label: 'HSK 6 · 18. lecke',
  title: 'Meghívás Budapestre — hiába győzködik?',
  lead: 'Rábeszélsz valakit, és kifogásokat hárítasz el: mi lett volna nélküle (要不是), hiába minden próbálkozás (任凭), és még egy érv (况且), akkor már inkább (倒不如), és hátha sikerül (没准儿).',
  cando: [
    'Elmondod, mi lett volna, ha valami nem történik meg: 要不是你提醒我…',
    'Kifejezed, hogy hiába minden: 任凭我怎么劝…',
    'Újabb érvet teszel hozzá (况且…), és jobb ötletet ajánlasz (倒不如…).',
    'Lazán, bizakodva találgatsz: 没准儿…'
  ],
  intro: [
    'Január van. Anna és Li professzor hivatalos meghívólevelet küldött Zhang tanárnőnek: tavasszal három hétre Budapestre várják. A tanárnő viszont habozik — hosszú az út, és nem akar a terhükre lenni.',
    'Ebben a leckében a baráti rábeszélés nyelvét tanulod: érveket halmozol, kifogásokat hárítasz el, és közben végig tiszteletteljes maradsz.'
  ],
  dialogue: {
    title: 'Hátha Budapesten születik meg az utolsó lecke',
    scene: 'Januári este, videóhívás. Zhang tanárnő és Liu Fang a tanárnő pekingi lakásában, Anna Budapesten.',
    lines: [
      { who: 'Anna', zh: '{张|Zhāng}{老师|lǎo·shī}，{邀请信|yāo qǐng xìn}{您|nín}{收|shōu}{到|dào}{了|le}{吗|ma}？{四月|sì·yuè}{我们|wǒ·men}{在|zài}{布达佩斯|Bù·dá·pèi·sī}{等|děng}{您|nín}！', hu: 'Tanárnő, megkapta a meghívólevelet? Áprilisban várjuk Budapesten!' },
      { who: 'Zhang tanárnő', zh: '{收|shōu}{到|dào}{了|le}，{谢谢|xiè·xie}{你们|nǐ·men}。{可是|kě·shì}{我|wǒ}{都|dōu}{这个|zhè·ge}{年纪|nián jì}{了|le}，{坐|zuò}{那么|nà·me}{久|jiǔ}{的|de}{飞机|fēi·jī}，{还是|hái·shi}{算了吧|suàn·le ba}。', hu: 'Megkaptam, köszönöm. De az én koromban ilyen sokat repülni… inkább hagyjuk.' },
      { who: 'Liu Fang', zh: '{安娜|Ān·nà}，{任凭|rèn píng}{我|wǒ}{怎么|zěn·me}{劝|quàn}，{张|Zhāng}{老师|lǎo·shī}{都|dōu}{说|shuō}{不|bú}{去|qù}。', hu: 'Anna, hiába győzködöm akárhogy, a tanárnő azt mondja, nem megy.' },
      { who: 'Anna', zh: '{张|Zhāng}{老师|lǎo·shī}，{要不是|yào·bu shì}{您|nín}{当年|dāng nián}{鼓励|gǔ lì}{我|wǒ}，{我|wǒ}{早就|zǎo jiù}{放弃|fàng qì}{汉语|Hàn yǔ}{了|le}。{这|zhè}{次|cì}{请|qǐng}{让|ràng}{我们|wǒ·men}{来|lái}{照顾|zhào·gù}{您|nín}！', hu: 'Tanárnő, ha Ön akkoriban nem biztat, én már rég feladtam volna a kínait. Most engedje meg, hogy mi gondoskodjunk Önről!' },
      { who: 'Zhang tanárnő', zh: '{你们|nǐ·men}{工作|gōng·zuò}{那么|nà·me}{忙|máng}，{况且|kuàng qiě}{我|wǒ}{又|yòu}{不|bú}{会|huì}{说|shuō}{匈牙利语|Xiōng yá lì yǔ}，{去|qù}{了|le}{只|zhǐ}{会|huì}{给|gěi}{你们|nǐ·men}{添麻烦|tiān má·fan}。', hu: 'Annyi a dolgotok, ráadásul magyarul sem tudok, csak a terhetekre lennék.' },
      { who: 'Liu Fang', zh: '{您|nín}{一|yí}{个|ge}{人|rén}{在|zài}{家|jiā}{也|yě}{没|méi}{意思|yì·si}，{倒不如|dào bù rú}{出去|chū·qu}{走走|zǒu·zou}。{没准儿|méi zhǔnr}{教材|jiào cái}{的|de}{最后|zuì·hòu}{一课|yí kè}，{您|nín}{在|zài}{布达佩斯|Bù·dá·pèi·sī}{就|jiù}{写|xiě}{出来|chū·lai}{了|le}{呢|ne}！', hu: 'Egyedül otthon sem olyan érdekes, akkor már inkább mozduljon ki. Hátha épp Budapesten írja meg a tankönyv utolsó leckéjét!' },
      { who: 'Zhang tanárnő', zh: '{你们|nǐ·men}{俩|liǎ}{真|zhēn}{会说话|huì shuō huà}……{好|hǎo}{吧|ba}，{我|wǒ}{去|qù}！{不过|bú guò}，{我|wǒ}{得|děi}{先|xiān}{学|xué}{几|jǐ}{句|jù}{匈牙利语|Xiōng yá lì yǔ}。', hu: 'Ti aztán tudtok beszélni… Jól van, megyek! De előbb meg kell tanulnom néhány mondatot magyarul.' }
    ],
    notes: [
      'A {算了吧|suànleba} „inkább hagyjuk": lemondás vagy enyhe visszautasítás. A {还是…吧|háishi … ba} javaslatot puhít.',
      'A {添麻烦|tiānmáfan} „gondot okoz, terhére van": udvarias szerénykedés, amelyre a jó válasz: {一点儿也不麻烦|yìdiǎnr yě bù máfan}.',
      'A {会说话|huìshuōhuà} itt nem azt jelenti, hogy „tud beszélni", hanem hogy „jól forgatja a szót, meggyőző".'
    ]
  },
  points: [
    {
      title: '{要不是|yàobushì}', sub: 'ha nem lett volna …',
      pattern: '{要不是|yào·bu shì} + ami valóban megtörtént，A + ({就|jiù}) + ami másképp lett volna',
      body: 'A {要不是|yàobushì} <b>a valósággal ellentétes feltételt</b> vezet be: amit utána mondasz, az valóban megtörtént, és épp ezért alakultak jól vagy rosszul a dolgok. Sokszor hálát fejez ki: „ha te nem vagy …".',
      more: [
        'A második részben gyakori a {就|jiù}, a {早就|zǎojiù} „már rég" és a mondatvégi {了|le}.',
        'Jövőbeli, még nyitott feltételhez nem jó: ott a {要是不…|yàoshi bù …} szerkezet kell.'
      ],
      examples: [
        { zh: '{要不是|yào·bu shì}{你|nǐ}{提醒|tí xǐng}{我|wǒ}，{我|wǒ}{就|jiù}{忘|wàng}{了|le}。', hu: 'Ha nem emlékeztetsz, elfelejtettem volna.' },
        { zh: '{要不是|yào·bu shì}{堵车|dǔ chē}，{我们|wǒ·men}{早就|zǎo jiù}{到|dào}{了|le}。', hu: 'Ha nincs dugó, már rég ott lennénk.' },
        { zh: '{要不是|yào·bu shì}{亲眼|qīn yǎn}{看见|kàn jiàn}，{我|wǒ}{真|zhēn}{不敢|bù gǎn}{相信|xiāng xìn}。', hu: 'Ha nem a saját szememmel látom, el sem hiszem.' }
      ],
      mistakes: [
        { bad: '{要不是|yào·bu shì}{你|nǐ}{明天|míng·tiān}{来|lái}，{我|wǒ}{就|jiù}{自己|zì jǐ}{去|qù}。', good: '{要是|yào·shi}{你|nǐ}{明天|míng·tiān}{不|bù}{来|lái}，{我|wǒ}{就|jiù}{自己|zì jǐ}{去|qù}。', why: 'A holnapi nap még nyitott feltétel: {要是…不…|yàoshi … bù …}. A {要不是|yàobushì} megtörtént dologról szól.' }
      ]
    },
    {
      title: '{任凭|rènpíng}', sub: 'hiába, akárhogy / bármennyire is',
      pattern: '{任凭|rèn píng} + kérdőszós rész ({怎么|zěn·me}、{多|duō}、{什么|shén·me}) + ，A + {都|dōu} / {也|yě} + változatlan eredmény',
      body: 'A {任凭|rènpíng} azt fejezi ki, hogy <b>bármi történik is, az eredmény nem változik</b>: „hiába …, akárhogyan is …". Nyomatékos, kissé írott.',
      more: [
        'Az első részben mindig van kérdőszó: {怎么劝|zěnme quàn} „akárhogy győzködi", {多冷|duō lěng} „bármilyen hideg van".',
        'A {不管|bùguǎn} és a {无论|wúlùn} (HSK 4 2. lecke) ugyanígy épül fel, és semlegesebb. A {任凭|rènpíng} az ellenállást, a hiábavaló erőfeszítést hangsúlyozza.'
      ],
      examples: [
        { zh: '{任凭|rèn píng}{大家|dà·jiā}{怎么|zěn·me}{劝|quàn}，{他|tā}{都|dōu}{不|bù}{听|tīng}。', hu: 'Hiába győzködi mindenki, nem hallgat senkire.' },
        { zh: '{任凭|rèn píng}{我|wǒ}{怎么|zěn·me}{敲门|qiāo mén}，{里面|lǐ·miàn}{都|dōu}{没有|méi·yǒu}{人|rén}{回答|huí dá}。', hu: 'Hiába kopogtam, bentről senki sem válaszolt.' },
        { zh: '{任凭|rèn píng}{天气|tiān·qì}{多|duō}{冷|lěng}，{爷爷|yé·ye}{每|měi}{天|tiān}{都|dōu}{去|qù}{散步|sàn bù}。', hu: 'Bármilyen hideg van is, nagypapa mindennap elmegy sétálni.' }
      ],
      mistakes: [
        { bad: '{任凭|rèn píng}{天气|tiān·qì}{很|hěn}{冷|lěng}，{他|tā}{都|dōu}{去|qù}{散步|sàn bù}。', good: '{任凭|rèn píng}{天气|tiān·qì}{多|duō}{冷|lěng}，{他|tā}{都|dōu}{去|qù}{散步|sàn bù}。', why: 'A {任凭|rènpíng} után kérdőszós rész kell: {多冷|duō lěng}, nem {很冷|hěn lěng}.' }
      ]
    },
    {
      title: '{况且|kuàngqiě}', sub: 'ráadásul, és hozzá még',
      pattern: '1. érv + ，{况且|kuàng qiě} + ({又|yòu} / {还|hái} / {也|yě}) + 2. érv',
      body: 'A {况且|kuàngqiě} <b>újabb, erősítő érvet fűz az előzőhöz</b>: „ráadásul, meg aztán". Indoklásban, rábeszélésben, kifogásban gyakori. A második tagmondat elején áll.',
      more: [
        'Ne keverd össze a {何况|hékuàng} szóval (HSK 5 2. lecke): az fokoz és szónokian kérdez („hát még …?"), a {况且|kuàngqiě} egyszerűen hozzátesz még egy érvet.',
        'Az {而且|érqiě} szintén „ráadásul", de az bármit hozzákapcsolhat, a {况且|kuàngqiě} csak érvet.'
      ],
      examples: [
        { zh: '{这|zhè}{件|jiàn}{衣服|yī·fu}{太|tài}{贵|guì}{了|le}，{况且|kuàng qiě}{你|nǐ}{已经|yǐ·jīng}{有|yǒu}{一|yí}{件|jiàn}{差不多|chà·bu duō}{的|de}。', hu: 'Ez a ruha túl drága, ráadásul már van egy majdnem ugyanilyened.' },
        { zh: '{时间|shí·jiān}{不|bù}{早|zǎo}{了|le}，{况且|kuàng qiě}{外面|wài·miàn}{还|hái}{在|zài}{下雨|xià yǔ}，{你|nǐ}{就|jiù}{住|zhù}{一晚|yì wǎn}{吧|ba}。', hu: 'Későre jár, ráadásul még esik is, aludj itt ma éjjel.' },
        { zh: '{他|tā}{还|hái}{年轻|nián·qīng}，{况且|kuàng qiě}{没有|méi·yǒu}{经验|jīng yàn}，{出|chū}{点儿|diǎnr}{错|cuò}{很|hěn}{正常|zhèng cháng}。', hu: 'Még fiatal, és tapasztalata sincs, természetes, hogy hibázik.' }
      ],
      mistakes: [
        { bad: '{连|lián}{老师|lǎo·shī}{都|dōu}{不|bú}{会|huì}，{况且|kuàng qiě}{学生|xué·sheng}{呢|ne}？', good: '{连|lián}{老师|lǎo·shī}{都|dōu}{不|bú}{会|huì}，{何况|hé kuàng}{学生|xué·sheng}{呢|ne}？', why: '„Hát még a diákok!" — ez fokozó, szónoki kérdés: {何况|hékuàng} kell.' }
      ]
    },
    {
      title: '{倒不如|dàobùrú}', sub: 'akkor már inkább, okosabb lenne',
      pattern: 'nem túl jó helyzet + ，{倒不如|dào bù rú} + jobb megoldás',
      body: 'A {倒不如|dàobùrú} <b>egy rosszabb helyzettel szemben ajánl jobb megoldást</b>: „akkor már inkább …". Az első rész megmutatja, miért nem jó az eddigi helyzet, a {倒不如|dàobùrú} után pedig a javaslat jön.',
      more: [
        'Erősebb formája a {与其…，倒不如…|yǔqí…， dàobùrú …}: ugyanaz a szerkezet, mint a {与其…不如…|yǔqí … bùrú …} (HSK 5 2. lecke), a {倒|dào} csak nyomatékot ad.',
        'Állító javaslat, ezért nem zárjuk {吗|ma} szócskával. Ha kérdeznél, használd a {要不…吧|yàobù … ba} vagy a {…，好吗|…, hǎo ma} formát.'
      ],
      examples: [
        { zh: '{堵车|dǔ chē}{堵|dǔ}{得|de}{这么|zhè·me}{厉害|lì·hai}，{倒不如|dào bù rú}{走路|zǒu lù}{去|qù}。', hu: 'Ekkora dugóban már inkább gyalog kellene menni.' },
        { zh: '{反正|fǎn·zhèng}{睡不着|shuì bu zháo}，{倒不如|dào bù rú}{起来|qǐ·lai}{看|kàn}{书|shū}。', hu: 'Úgysem tudok elaludni, akkor már inkább felkelek olvasni.' },
        { zh: '{与其|yǔ qí}{在|zài}{家|jiā}{生气|shēng qì}，{倒不如|dào bù rú}{找|zhǎo}{他|tā}{谈谈|tán·tan}。', hu: 'Ahelyett, hogy otthon mérgelődsz, inkább beszélj vele.' }
      ],
      mistakes: [
        { bad: '{我们|wǒ·men}{倒不如|dào bù rú}{走路|zǒu lù}{去|qù}{吗|ma}？', good: '{我们|wǒ·men}{倒不如|dào bù rú}{走路|zǒu lù}{去|qù}。', why: 'A {倒不如|dàobùrú} állítva javasol, nem kérdez: a végére nem kell {吗|ma}.' }
      ]
    },
    {
      title: '{没准儿|méizhǔnr}', sub: 'lehet, hogy …; hátha',
      pattern: '{没准儿|méi zhǔnr} + feltételezés   ·   ({这|zhè}{件|jiàn}{事|shì}) + {还|hái}{没准儿|méi zhǔnr}{呢|ne}',
      body: 'A {没准儿|méizhǔnr} laza, beszélt nyelvi <b>„lehet, hogy …, hátha"</b>. Főleg Észak-Kínában hallod. Szó szerint: „nincs róla biztos". Többnyire a mondat elején vagy az alany után áll.',
      more: [
        'Jelentése azonos a {说不定|shuōbudìng} szóéval (HSK 5 9. lecke), amelyet mindenhol használnak.',
        'Állítmányként azt jelenti, hogy valami még nem dőlt el: {这件事还没准儿呢|zhè jiàn shì hái méizhǔnr ne} „ez még bizonytalan".'
      ],
      examples: [
        { zh: '{没准儿|méi zhǔnr}{他|tā}{已经|yǐ·jīng}{到|dào}{了|le}，{你|nǐ}{打|dǎ}{个|ge}{电话|diàn huà}{问问|wèn·wen}。', hu: 'Lehet, hogy már meg is érkezett, hívd fel, és kérdezd meg.' },
        { zh: '{你|nǐ}{再|zài}{找找|zhǎo·zhao}，{没准儿|méi zhǔnr}{在|zài}{包|bāo}{里|li}。', hu: 'Keresd csak még egyszer, hátha a táskában van.' },
        { zh: '{这|zhè}{件|jiàn}{事|shì}{还|hái}{没准儿|méi zhǔnr}{呢|ne}，{先|xiān}{别|bié}{告诉|gào·su}{别人|bié·rén}。', hu: 'Ez még nem biztos, egyelőre ne mondd el senkinek.' }
      ],
      mistakes: [
        { bad: '{没准儿|méi zhǔnr}{他|tā}{一定|yí dìng}{会|huì}{来|lái}。', good: '{没准儿|méi zhǔnr}{他|tā}{会|huì}{来|lái}。', why: 'A {没准儿|méizhǔnr} bizonytalanságot jelez, nem fér össze a biztosat állító {一定|yídìng} szóval.' }
      ]
    }
  ],
  phrases: [
    { zh: '{给|gěi}{您|nín}{添麻烦|tiān má·fan}{了|le}。', hu: 'Elnézést, hogy a terhére vagyok. / Köszönöm a fáradozását.' },
    { zh: '{一点儿|yì diǎnr}{也|yě}{不|bù}{麻烦|má·fan}！', hu: 'Egyáltalán nem teher!' },
    { zh: '{您|nín}{就|jiù}{放心|fàng xīn}{吧|ba}，{一切|yí qiè}{都|dōu}{安排|ān pái}{好|hǎo}{了|le}。', hu: 'Legyen nyugodt, mindent elintéztünk.' },
    { zh: '{那|nà}{我|wǒ}{就|jiù}{不客气|bú kè·qi}{了|le}。', hu: 'Akkor elfogadom. (szívélyes kínálásra)' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{要不是|yào·bu shì}', pinyin: 'yàobushì', hu: 'ha nem lett volna …' },
        { zh: '{任凭|rèn píng}', pinyin: 'rènpíng', hu: 'hiába; akárhogy, bármennyire is' },
        { zh: '{况且|kuàng qiě}', pinyin: 'kuàngqiě', hu: 'ráadásul, és hozzá még' },
        { zh: '{倒不如|dào bù rú}', pinyin: 'dàobùrú', hu: 'akkor már inkább' },
        { zh: '{没准儿|méi zhǔnr}', pinyin: 'méizhǔnr', hu: 'lehet, hogy …; hátha' },
        { zh: '{邀请信|yāo qǐng xìn}', pinyin: 'yāoqǐngxìn', hu: 'meghívólevél' },
        { zh: '{年纪|nián jì}', pinyin: 'niánjì', hu: 'életkor' },
        { zh: '{劝|quàn}', pinyin: 'quàn', hu: 'győzköd, tanácsol' },
        { zh: '{照顾|zhào·gù}', pinyin: 'zhàogù', hu: 'gondoskodik valakiről' },
        { zh: '{添麻烦|tiān má·fan}', pinyin: 'tiānmáfan', hu: 'gondot okoz, terhére van' },
        { zh: '{提醒|tí xǐng}', pinyin: 'tíxǐng', hu: 'emlékeztet, figyelmeztet' },
        { zh: '{放弃|fàng qì}', pinyin: 'fàngqì', hu: 'felad, lemond róla' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{敲门|qiāo mén}', pinyin: 'qiāomén', hu: 'kopog (az ajtón)' },
        { zh: '{正常|zhèng cháng}', pinyin: 'zhèngcháng', hu: 'normális, természetes' },
        { zh: '{亲眼|qīn yǎn}', pinyin: 'qīnyǎn', hu: 'a saját szemével' },
        { zh: '{俩|liǎ}', pinyin: 'liǎ', hu: 'kettő ember, mindketten (beszélt)' }
      ] }
  ],
  culture: [
    { title: 'Nyugdíjban, de nem tétlenül', text: 'Kínában a nyugdíjkorhatár sokáig alacsony volt: férfiaknak 60, nőknek 50 vagy 55 év; 2025 óta fokozatosan emelik. A nyugdíjasok közül sokan járnak {老年大学|lǎoniándàxué} „idősek egyetemére": kalligráfiát, éneklést, nyelvet, okostelefon-használatot tanulnak, esténként pedig a parkokban táncolnak.' },
    { title: 'A hivatalos meghívólevél', text: 'A {邀请信|yāoqǐngxìn} nemcsak udvariasság: kínai látogató vízumkérelméhez sokszor hivatalos irat is. Benne van a meghívott neve, a látogatás célja és ideje, a szállás, és az, hogy ki állja a költségeket. Személyes, meleg hangú levelet emellé külön szokás írni — Anna is így tett.' }
  ],
  reading: {
    title: '{张|Zhāng}{老师|lǎo·shī}{的|de}{回信|huí xìn}', titleHu: 'Zhang tanárnő válasza',
    text: [
      { zh: '{亲爱|qīn ài}{的|de}{安娜|Ān·nà}：{你们|nǐ·men}{的|de}{邀请信|yāo qǐng xìn}，{我|wǒ}{看|kàn}{了|le}{好几|hǎo jǐ}{遍|biàn}，{心|xīn}{里|li}{很|hěn}{感动|gǎn dòng}。', hu: 'Kedves Anna! Többször is elolvastam a meghívóleveleteket, nagyon meghatott.' },
      { zh: '{说实话|shuō shí huà}，{刚|gāng}{开始|kāi·shǐ}{我|wǒ}{不|bù}{想|xiǎng}{去|qù}：{我|wǒ}{年纪|nián jì}{大|dà}{了|le}，{况且|kuàng qiě}{从来|cóng·lái}{没|méi}{去|qù}{过|guo}{欧洲|Ōu zhōu}。', hu: 'Őszintén szólva, eleinte nem akartam menni: idős vagyok már, ráadásul még sosem jártam Európában.' },
      { zh: '{刘|Liú}{芳|Fāng}{天天|tiān tiān}{来|lái}{劝|quàn}{我|wǒ}，{任凭|rèn píng}{我|wǒ}{说|shuō}{什么|shén·me}，{她|tā}{都|dōu}{不|bú}{放弃|fàng qì}。', hu: 'Liu Fang mindennap eljött győzködni, és bármit mondtam, nem adta fel.', par: true },
      { zh: '{昨天|zuó·tiān}{晚上|wǎn·shang}{我|wǒ}{睡不着|shuì bu zháo}，{心想|xīn xiǎng}：{与其|yǔ qí}{在|zài}{家|jiā}{担心|dān xīn}，{倒不如|dào bù rú}{亲自|qīn zì}{去|qù}{看看|kàn·kan}。', hu: 'Tegnap este nem tudtam elaludni, és azt gondoltam: ahelyett, hogy itthon aggódom, inkább megnézem magam.' },
      { zh: '{要不是|yào·bu shì}{你们|nǐ·men}{这么|zhè·me}{热情|rè qíng}，{我|wǒ}{一辈子|yí bèi·zi}{也|yě}{不|bú}{会|huì}{有|yǒu}{这个|zhè·ge}{勇气|yǒng qì}。', hu: 'Ha nem vagytok ilyen szívélyesek, egész életemben nem lett volna hozzá bátorságom.' },
      { zh: '{我|wǒ}{已经|yǐ·jīng}{开始|kāi·shǐ}{学|xué}{匈牙利语|Xiōng yá lì yǔ}{了|le}，{没准儿|méi zhǔnr}{四月|sì·yuè}{就|jiù}{能|néng}{用|yòng}{匈牙利语|Xiōng yá lì yǔ}{跟|gēn}{你们|nǐ·men}{打招呼|dǎ zhāo·hu}{呢|ne}！', hu: 'Már el is kezdtem magyarul tanulni, hátha áprilisban már magyarul köszönök nektek!', par: true }
    ],
    words: [ { zh: '{回信|huí xìn}', hu: 'válaszlevél' }, { zh: '{欧洲|Ōu zhōu}', hu: 'Európa' }, { zh: '{睡不着|shuì bu zháo}', hu: 'nem tud elaludni' }, { zh: '{心想|xīn xiǎng}', hu: 'azt gondolja magában' }, { zh: '{勇气|yǒng qì}', hu: 'bátorság' }, { zh: '{打招呼|dǎ zhāo·hu}', hu: 'köszön, üdvözöl' } ],
    questions: [
      { q: 'Miért nem akart eleinte Zhang tanárnő utazni?', a: 'a kora miatt, és mert sosem járt Európában', wrong: ['mert nem kapott meghívót', 'mert sok volt a tanítása', 'mert Liu Fang lebeszélte'], why: '{年纪大了，况且从来没去过欧洲|niánjì dà le, kuàngqiě cónglái méi qù guo Ōuzhōu}.' },
      { q: 'Mit csinált Liu Fang?', a: 'mindennap győzködte', wrong: ['megvette a repülőjegyet', 'írt Li professzornak', 'magyarul tanította'], why: '{天天来劝我|tiāntiān lái quàn wǒ}.' },
      { q: 'Mire jutott a tanárnő álmatlan éjszakáján?', a: 'hogy aggódás helyett inkább megnézi maga', wrong: ['hogy inkább otthon marad', 'hogy előbb orvoshoz megy', 'hogy Liu Fang menjen helyette'], why: '{与其在家担心，倒不如亲自去看看|yǔqí zài jiā dānxīn, dàobùrú qīnzì qù kànkan}.' },
      { q: 'Mit kezdett el tanulni?', a: 'magyarul', wrong: ['angolul', 'németül', 'kalligráfiát'], why: '{已经开始学匈牙利语了|yǐjīng kāishǐ xué Xiōngyálìyǔ le}.' }
    ]
  },
  quiz: [
    { q: '„Ha nem emlékeztetsz, elfelejtettem volna."', a: '{要不是|yào·bu shì}{你|nǐ}{提醒|tí xǐng}{我|wǒ}，{我|wǒ}{就|jiù}{忘|wàng}{了|le}。', wrong: ['{你|nǐ}{要不是|yào·bu shì}{忘|wàng}{了|le}，{我|wǒ}{就|jiù}{提醒|tí xǐng}{我|wǒ}。', '{要不是|yào·bu shì}{我|wǒ}{忘|wàng}{了|le}，{你|nǐ}{就|jiù}{提醒|tí xǐng}{我|wǒ}。', '{我|wǒ}{就|jiù}{忘|wàng}{了|le}，{你|nǐ}{提醒|tí xǐng}{要不是|yào·bu shì}{我|wǒ}。'], why: '{要不是|yàobushì} + ami megtörtént ({你提醒我|nǐ tíxǐng wǒ}) + ，+ ami különben lett volna.', point: 1 },
    { q: '{要不是你提醒我，我就忘了|yàobushì nǐ tíxǐng wǒ, wǒ jiù wàng le}: mi történt valójában?', a: 'Emlékeztetett, és nem felejtettem el.', wrong: ['Nem emlékeztetett, és elfelejtettem.', 'Emlékeztetett, de elfelejtettem.', 'Én emlékeztettem őt.'], why: 'A {要不是|yàobushì} után az áll, ami tényleg megtörtént.', point: 1 },
    { q: '„Hiába győzködi mindenki, nem hallgat senkire."', a: '{任凭|rèn píng}{大家|dà·jiā}{怎么|zěn·me}{劝|quàn}，{他|tā}{都|dōu}{不|bù}{听|tīng}。', wrong: ['{大家|dà·jiā}{任凭|rèn píng}{劝|quàn}{怎么|zěn·me}，{他|tā}{不|bù}{都|dōu}{听|tīng}。', '{他|tā}{任凭|rèn píng}{不|bù}{听|tīng}，{大家|dà·jiā}{怎么|zěn·me}{都|dōu}{劝|quàn}。', '{任凭|rèn píng}{他|tā}{都|dōu}{不|bù}{听|tīng}，{大家|dà·jiā}{劝|quàn}{怎么|zěn·me}。'], why: '{任凭|rènpíng} + kérdőszós rész + ，A + {都|dōu} + eredmény.', point: 2 },
    { q: 'Melyik folytatás helyes: {任凭天气…，他都去散步|rènpíng tiānqì…， tā dōu qù sànbù}?', a: '{多冷|duō lěng}', wrong: ['{很冷|hěn lěng}', '{非常冷|fēicháng lěng}', '{冷极了|lěng jíle}'], why: 'A {任凭|rènpíng} után kérdőszós rész kell ({多|duō}, {怎么|zěnme}, {什么|shénme}).', point: 2 },
    { q: '„Ez a ruha túl drága, ráadásul már van egy majdnem ugyanilyened."', a: '{这|zhè}{件|jiàn}{衣服|yī·fu}{太|tài}{贵|guì}{了|le}，{况且|kuàng qiě}{你|nǐ}{已经|yǐ·jīng}{有|yǒu}{一|yí}{件|jiàn}{差不多|chà·bu duō}{的|de}。', wrong: ['{况且|kuàng qiě}{这|zhè}{件|jiàn}{衣服|yī·fu}{太|tài}{贵|guì}，{你|nǐ}{差不多|chà·bu duō}{的|de}{已经|yǐ·jīng}{有|yǒu}{一|yí}{件|jiàn}{了|le}。', '{这|zhè}{件|jiàn}{衣服|yī·fu}{太|tài}{贵|guì}{了|le}，{你|nǐ}{已经|yǐ·jīng}{况且|kuàng qiě}{一|yí}{件|jiàn}{有|yǒu}{差不多|chà·bu duō}{的|de}。', '{这|zhè}{件|jiàn}{衣服|yī·fu}{况且|kuàng qiě}{你|nǐ}{太|tài}{贵|guì}{了|le}，{已经|yǐ·jīng}{有|yǒu}{差不多|chà·bu duō}{一|yí}{件|jiàn}{的|de}。'], why: '1. érv + ，{况且|kuàngqiě} + 2. érv.', point: 3 },
    { q: '„Még a tanár sem tudja, hát még a diákok!" Melyik szó kell?', a: '{何况|hékuàng}', wrong: ['{况且|kuàngqiě}', '{而且|érqiě}', '{并且|bìngqiě}'], why: 'Fokozó, szónoki kérdés: {何况|hékuàng}. A {况且|kuàngqiě} újabb érvet fűz hozzá.', point: 3 },
    { q: '„Úgysem tudok elaludni, akkor már inkább felkelek olvasni."', a: '{反正|fǎn·zhèng}{睡不着|shuì bu zháo}，{倒不如|dào bù rú}{起来|qǐ·lai}{看|kàn}{书|shū}。', wrong: ['{倒不如|dào bù rú}{睡不着|shuì bu zháo}，{反正|fǎn·zhèng}{起来|qǐ·lai}{看|kàn}{书|shū}。', '{反正|fǎn·zhèng}{倒不如|dào bù rú}，{睡不着|shuì bu zháo}{起来|qǐ·lai}{看|kàn}{书|shū}。', '{反正|fǎn·zhèng}{起来|qǐ·lai}{看|kàn}{书|shū}，{倒不如|dào bù rú}{睡不着|shuì bu zháo}。'], why: 'Nem jó helyzet + ，{倒不如|dàobùrú} + jobb megoldás.', point: 4 },
    { q: 'Mi jön a {倒不如|dàobùrú} után?', a: 'a jobbnak tartott megoldás', wrong: ['a rosszabb lehetőség', 'egy személy neve', 'a probléma oka'], why: '„Akkor már inkább …"', point: 4 },
    { q: '„Keresd csak még egyszer, hátha a táskában van."', a: '{你|nǐ}{再|zài}{找找|zhǎo·zhao}，{没准儿|méi zhǔnr}{在|zài}{包|bāo}{里|li}。', wrong: ['{你|nǐ}{没准儿|méi zhǔnr}{再|zài}，{找找|zhǎo·zhao}{在|zài}{包|bāo}{里|li}。', '{你|nǐ}{再|zài}{找找|zhǎo·zhao}，{在|zài}{没准儿|méi zhǔnr}{里|li}{包|bāo}。', '{没准儿|méi zhǔnr}{你|nǐ}{在|zài}{包|bāo}{里|li}，{再|zài}{找找|zhǎo·zhao}。'], why: '{没准儿|méizhǔnr} + feltételezés.', point: 5 },
    { q: 'Mit jelent: {这件事还没准儿呢|zhè jiàn shì hái méizhǔnr ne}', a: 'Ez még nem biztos.', wrong: ['Ez már biztos.', 'Ezt nem engedik meg.', 'Ez nem fontos.'], why: 'Állítmányként: „még nem dőlt el".', point: 5 },
    { q: 'Mit jelent: {还是算了吧|háishi suànleba}', a: 'Inkább hagyjuk.', wrong: ['Számoljuk ki újra!', 'Fizessünk külön!', 'Csináljuk meg gyorsan!'], why: 'A {算了|suànle} „hagyjuk, felejtsük el".' },
    { q: 'Mi a legjobb udvarias válasz erre: {给您添麻烦了|gěi nín tiānmáfan le}?', a: '{一点儿也不麻烦|yìdiǎnr yě bù máfan}', wrong: ['{还是算了吧|háishi suànleba}', '{是很麻烦|shì hěn máfan}', '{这件事还没准儿呢|zhè jiàn shì hái méizhǔnr ne}'], why: '„Egyáltalán nem teher!"' },
    { q: 'Mit jelent itt a {会说话|huìshuōhuà}: {你们俩真会说话|nǐmen liǎ zhēn huìshuōhuà}?', a: 'jól tudnak érvelni, meggyőzők', wrong: ['két nyelven beszélnek', 'túl hangosan beszélnek', 'most tanulnak beszélni'], why: '„Tudtok ti beszélni!" — elismerő, kedves megjegyzés.' },
    { q: 'Mi az a {老年大学|lǎoniándàxué}?', a: 'nyugdíjasoknak tartott tanfolyamok helye', wrong: ['a legrégebbi egyetem', 'öregdiákok találkozója', 'idősek otthona'], why: '„Idősek egyeteme": kalligráfia, ének, nyelvek.' },
    { q: 'Mikor mondod: {那我就不客气了|nà wǒ jiù búkèqi le}?', a: 'amikor elfogadod a kínálást', wrong: ['amikor visszautasítasz valamit', 'amikor megsértődsz', 'amikor búcsúzol'], why: '„Akkor nem kéretem magam."' },
    { q: 'Mire való a {邀请信|yāoqǐngxìn} egy kínai látogatónál?', a: 'a vízumkérelemhez is kellhet', wrong: ['helyettesíti az útlevelet', 'repülőjegyként használható', 'csak emléklap'], why: 'Tartalmazza a látogatás célját, idejét és a költségviselőt.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 19. LECKE — 随处, 想必, 尽情, 不约而同, 值得一提的是
   ════════════════════════════════════════════════════ */
{
  id: 'l109', no: 109, badge: '19', kicker: 'HSK 6 · 19. lecke', label: 'HSK 6 · 19. lecke',
  title: 'Zhang tanárnő Budapesten — amerre csak nézel',
  lead: 'Várost mutatsz a vendégednek: ami lépten-nyomon ott van (随处), amit biztosra veszel (想必), kedvére élvezhet mindent (尽情), mindenki egyszerre ugyanazt teszi (不约而同), és kiemelsz egy érdekességet (值得一提的是).',
  cando: [
    'Leírod, mit látni lépten-nyomon: 老房子随处可见.',
    'Udvariasan feltételezel valamit a másikról: 您想必很累吧.',
    'Biztatsz valakit, hogy érezze jól magát: 尽情地玩儿.',
    'Közös, meg nem beszélt reakciót írsz le (不约而同), és kiemelsz egy részletet (值得一提的是).'
  ],
  intro: [
    'Április, Budapest. Megérkezett Zhang tanárnő: három hétig vendégelőadó az egyetemen. Az első szabadnapján Anna, Zsófi és Anna kollégája, Péter viszik körbe a városban.',
    'Most fordul a kocka: ezúttal a kínai vendég csodálkozik rá mindenre. Ebben a leckében a városnézés és a vendégfogadás nyelvét tanulod, a figyelmes kérdéstől az érdekes részletek kiemeléséig.'
  ],
  dialogue: {
    title: 'Csípős vagy nem csípős?',
    scene: 'Áprilisi szombat délelőtt, Budapest belvárosa, majd a vásárcsarnok. Anna, Zhang tanárnő, Péter és Zsófi.',
    lines: [
      { who: 'Anna', zh: '{张|Zhāng}{老师|lǎo·shī}，{欢迎|huān·yíng}{来到|lái dào}{布达佩斯|Bù·dá·pèi·sī}！{坐|zuò}{了|le}{十几|shí jǐ}{个|ge}{小时|xiǎo·shí}{的|de}{飞机|fēi·jī}，{您|nín}{想必|xiǎng bì}{很|hěn}{累|lèi}{吧|ba}？', hu: 'Tanárnő, üdvözöljük Budapesten! Több mint tíz óra repülés után bizonyára nagyon elfáradt.' },
      { who: 'Zhang tanárnő', zh: '{一点儿|yì diǎnr}{也|yě}{不|bú}{累|lèi}！{你们|nǐ·men}{看|kàn}，{漂亮|piào·liang}{的|de}{老房子|lǎo fáng·zi}{随处可见|suí chù kě jiàn}，{我|wǒ}{都|dōu}{看|kàn}{不|bu}{过来|guò·lai}{了|le}。', hu: 'Egy cseppet sem! Nézzétek, lépten-nyomon gyönyörű régi házak — nem győzöm nézni őket.' },
      { who: 'Péter', zh: '{张|Zhāng}{老师|lǎo·shī}，{您|nín}{好|hǎo}！{我|wǒ}{是|shì}{安娜|Ān·nà}{的|de}{同事|tóng shì}。{今天|jīn·tiān}{我们|wǒ·men}{先|xiān}{去|qù}{老市场|lǎo shì chǎng}，{您|nín}{可以|kě·yǐ}{尽情|jìn qíng}{地|de}{逛|guàng}，{尽情|jìn qíng}{地|de}{尝|cháng}。', hu: 'Jó napot, tanárnő! Anna kollégája vagyok. Ma először a vásárcsarnokba megyünk, ott kedvére nézelődhet és kóstolgathat.' },
      { who: 'Zhang tanárnő', zh: '{好|hǎo}{啊|a}！{这|zhè}{是|shì}{什么|shén·me}？{红红|hóng hóng}{的|de}，{想必|xiǎng bì}{很|hěn}{辣|là}{吧|ba}？', hu: 'Remek! Ez itt mi? Ilyen piros, ez biztosan nagyon csípős!' },
      { who: 'Zsófi', zh: '{这|zhè}{是|shì}{匈牙利|Xiōng·yá·lì}{的|de}{红椒粉|hóng jiāo fěn}。{值得一提的是|zhí·de yì tí de shì}，{它|tā}{看|kàn}{起来|qǐ·lai}{很|hěn}{辣|là}，{其实|qí shí}{大多|dà duō}{不|bú}{辣|là}。', hu: 'Ez a magyar fűszerpaprika. Érdekessége, hogy csípősnek látszik, pedig a legtöbb fajtája nem az.' },
      { who: 'Péter', zh: '{每|měi}{次|cì}{有|yǒu}{中国|Zhōng·guó}{客人|kè·rén}{来|lái}，{大家|dà·jiā}{都|dōu}{会|huì}{不约而同|bù yuē ér tóng}{地|de}{问|wèn}：“{匈牙利|Xiōng·yá·lì}{人|rén}{也|yě}{这么|zhè·me}{爱|ài}{吃|chī}{辣|là}{吗|ma}？”', hu: 'Valahányszor kínai vendég jön, mind ugyanazt kérdezi: „A magyarok is ennyire szeretik a csípőset?"' },
      { who: 'Zhang tanárnő', zh: '{哈哈|hā·hā}，{我|wǒ}{也|yě}{正|zhèng}{想|xiǎng}{问|wèn}{呢|ne}！', hu: 'Haha, épp én is ezt akartam kérdezni!' }
    ],
    notes: [
      'A {看不过来|kàn bu guòlai} „nem győzi nézni": az ige + {不过来|bu guòlai} azt jelzi, hogy túl sok van valamiből.',
      'A {红红的|hónghóng de} megkettőzött melléknév, mint a {高高的|gāogāo de} vagy a {大大的|dàdà de}: élénkebb, képszerűbb leírás.',
      'A {正想…呢|zhèng xiǎng … ne} „épp … akartam": {我也正想问呢|wǒ yě zhèng xiǎng wèn ne}.'
    ]
  },
  points: [
    {
      title: '{随处|suíchù}', sub: 'mindenütt, lépten-nyomon',
      pattern: '(hely) + {随处|suí chù} + {可见|kě jiàn} / {都|dōu}{能|néng} + ige',
      body: 'A {随处|suíchù} azt mondja, hogy <b>bárhol járunk, valamit mindenütt megtalálunk vagy megtehetünk</b>. Leggyakrabban a {随处可见|suíchùkějiàn} „mindenütt látható" kapcsolatban találkozol vele.',
      more: [
        'A dolog, amit látunk, állhat elöl ({老房子随处可见|lǎofángzi suíchùkějiàn}) vagy hátul ({随处可见老房子|suíchùkějiàn lǎofángzi}).',
        'A {到处|dàochù} hétköznapibb és tágabb: keresgélésre, jövés-menésre is jó ({到处找|dàochù zhǎo}). A {随处|suíchù} inkább azt jelenti: „bármelyik ponton".'
      ],
      examples: [
        { zh: '{春天|chūn·tiān}，{公园|gōng yuán}{里|li}{随处可见|suí chù kě jiàn}{拍照|pāi zhào}{的|de}{人|rén}。', hu: 'Tavasszal a parkban lépten-nyomon fényképező embereket látni.' },
        { zh: '{现在|xiàn·zài}{随处|suí chù}{都|dōu}{能|néng}{用|yòng}{手机|shǒu·jī}{付钱|fù qián}。', hu: 'Ma már bárhol lehet telefonnal fizetni.' },
        { zh: '{请|qǐng}{不要|bú yào}{随处|suí chù}{扔|rēng}{垃圾|lā jī}。', hu: 'Kérjük, ne szemeteljenek (ne dobják el a szemetet akárhol).' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{随处|suí chù}{找|zhǎo}{你|nǐ}，{都|dōu}{没|méi}{找|zhǎo}{到|dào}。', good: '{我|wǒ}{到处|dào chù}{找|zhǎo}{你|nǐ}，{都|dōu}{没|méi}{找|zhǎo}{到|dào}。', why: 'Aki egyik helyről a másikra járva keres, a {到处|dàochù} keres.' }
      ]
    },
    {
      title: '{想必|xiǎngbì}', sub: 'bizonyára, gondolom',
      pattern: '(megfigyelés) + ，A + {想必|xiǎng bì} + feltételezés + ({吧|ba})',
      body: 'A {想必|xiǎngbì} <b>magabiztos, udvarias következtetés</b>: a jelek alapján szinte biztosak vagyunk valamiben. Vendégnek, idősebbnek mondva figyelmes: megmutatja, hogy a másik helyzetébe képzeljük magunkat.',
      more: [
        'A {莫非|mòfēi} (HSK 6 14. lecke) bizonytalan, kérdő találgatás; a {想必|xiǎngbì} már majdnem állítás.',
        'Saját magunkról nem mondjuk: a saját fáradtságunkat nem kell kikövetkeztetni.'
      ],
      examples: [
        { zh: '{您|nín}{走|zǒu}{了|le}{一|yì}{天|tiān}，{想必|xiǎng bì}{累|lèi}{了|le}{吧|ba}？', hu: 'Egész nap járt-kelt, bizonyára elfáradt.' },
        { zh: '{他|tā}{一直|yì zhí}{没|méi}{回信|huí xìn}，{想必|xiǎng bì}{很|hěn}{忙|máng}。', hu: 'Azóta sem válaszolt, bizonyára sok a dolga.' },
        { zh: '{您|nín}{想必|xiǎng bì}{就|jiù}{是|shì}{王|Wáng}{教授|jiào shòu}{吧|ba}？', hu: 'Ön bizonyára Wang professzor.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{想必|xiǎng bì}{很|hěn}{累|lèi}。', good: '{我|wǒ}{很|hěn}{累|lèi}。', why: 'Saját állapotunkat tudjuk, nem következtetjük ki.' }
      ]
    },
    {
      title: '{尽情|jìnqíng}', sub: 'kedvére, szíve szerint',
      pattern: 'A + {尽情|jìn qíng} + ({地|de}) + ige',
      body: 'A {尽情|jìnqíng} azt fejezi ki, hogy valaki <b>visszafogás nélkül, szíve szerint</b> tesz valamit: énekel, nevet, élvezi a szabadságát. A {尽|jìn} itt negyedik tónusú: <i>jìnqíng</i>.',
      more: [
        'Élvezethez vagy érzelemhez illik: {尽情地玩儿|jìnqíng de wánr}, {尽情地笑|jìnqíng de xiào}, {尽情地哭|jìnqíng de kū}.',
        'Munkára, kötelességre nem ezt használjuk, hanem például a {努力|nǔlì} szót.'
      ],
      examples: [
        { zh: '{考完|kǎo wán}{试|shì}，{大家|dà·jiā}{尽情|jìn qíng}{地|de}{唱歌|chàng gē}、{跳舞|tiào wǔ}。', hu: 'A vizsga után mindenki kedvére énekelt és táncolt.' },
        { zh: '{假期|jià qī}{里|li}，{孩子们|hái·zi·men}{可以|kě·yǐ}{尽情|jìn qíng}{地|de}{玩儿|wánr}。', hu: 'A szünetben a gyerekek kedvükre játszhatnak.' },
        { zh: '{你|nǐ}{想|xiǎng}{哭|kū}{就|jiù}{尽情|jìn qíng}{地|de}{哭|kū}{吧|ba}。', hu: 'Ha sírni szeretnél, sírd ki magad nyugodtan.' }
      ],
      mistakes: [
        { bad: '{为了|wèi·le}{通过|tōng·guò}{考试|kǎo shì}，{他|tā}{尽情|jìn qíng}{地|de}{学习|xué xí}。', good: '{为了|wèi·le}{通过|tōng·guò}{考试|kǎo shì}，{他|tā}{努力|nǔ lì}{地|de}{学习|xué xí}。', why: 'A {尽情|jìnqíng} felszabadult élvezet; a vizsgára készüléshez {努力|nǔlì} illik.' }
      ]
    },
    {
      title: '{不约而同|bùyuē\'értóng}', sub: 'megbeszélés nélkül, egyszerre ugyanazt',
      pattern: 'többes alany + {不约而同|bù yuē ér tóng} + {地|de} + ige',
      body: 'A {不约而同|bùyuē\'értóng} négy írásjegyű kifejezés: {不约|bù yuē} „nem beszélték meg", {而同|ér tóng} „mégis azonos". Azt írja le, hogy <b>többen egyszerre, összebeszélés nélkül ugyanazt teszik vagy gondolják</b>.',
      more: [
        'Mindig legalább két szereplő kell hozzá, és a cselekvés közös.',
        'Ha előre megbeszélték, akkor épp az ellenkezője igaz: {约好了一起…|yuēhǎo le yìqǐ …}.'
      ],
      examples: [
        { zh: '{听|tīng}{到|dào}{这|zhè}{句|jù}{话|huà}，{大家|dà·jiā}{不约而同|bù yuē ér tóng}{地|de}{笑|xiào}{了|le}。', hu: 'Erre a mondatra mindenki egyszerre elnevette magát.' },
        { zh: '{她们|tā·men}{俩|liǎ}{不约而同|bù yuē ér tóng}{地|de}{穿|chuān}{了|le}{一样|yí yàng}{的|de}{衣服|yī·fu}。', hu: 'Mindketten, összebeszélés nélkül, ugyanolyan ruhát vettek fel.' },
        { zh: '{铃|líng}{一|yì}{响|xiǎng}，{学生们|xué·sheng·men}{不约而同|bù yuē ér tóng}{地|de}{站|zhàn}{了|le}{起来|qǐ·lai}。', hu: 'Ahogy megszólalt a csengő, a diákok egyszerre felálltak.' }
      ],
      mistakes: [
        { bad: '{我们|wǒ·men}{约好|yuē hǎo}{了|le}，{不约而同|bù yuē ér tóng}{地|de}{来|lái}{了|le}。', good: '{我们|wǒ·men}{是|shì}{约好|yuē hǎo}{了|le}{一起|yì qǐ}{来|lái}{的|de}。', why: 'Ami meg volt beszélve, az nem {不约而同|bùyuē\'értóng}.' }
      ]
    },
    {
      title: '{值得一提的是|zhídeyìtídeshì}', sub: 'említést érdemel, hogy …',
      pattern: 'általános ismertetés + 。/ ，{值得一提的是|zhí·de yì tí de shì} + ，+ érdekes részlet',
      body: 'A {值得一提的是|zhídeyìtídeshì} <b>egy érdekes részletre hívja fel a figyelmet</b>, miután a lényeget már elmondtuk. Ismertetőben, beszámolóban, idegenvezetésben kiváló kötőelem.',
      more: [
        'Szó szerint: „ami megér egy említést, az …". A végén a {是|shì} nem hagyható el, utána szünet, írásban vessző áll.',
        'Ne vezess be vele hétköznapi apróságot: a hallgató valami meglepőt vagy fontosat vár utána.'
      ],
      examples: [
        { zh: '{他|tā}{会|huì}{说|shuō}{五|wǔ}{种|zhǒng}{语言|yǔ yán}。{值得一提的是|zhí·de yì tí de shì}，{他|tā}{都|dōu}{是|shì}{自学|zì xué}{的|de}。', hu: 'Öt nyelven beszél. Említést érdemel, hogy mindet egyedül tanulta meg.' },
        { zh: '{这|zhè}{家|jiā}{餐厅|cān tīng}{很|hěn}{受|shòu}{欢迎|huān·yíng}，{值得一提的是|zhí·de yì tí de shì}，{老板|lǎo·bǎn}{才|cái}{二十三|èr shí sān}{岁|suì}。', hu: 'Ez az étterem nagyon népszerű, és ami külön érdekes: a tulajdonos mindössze huszonhárom éves.' },
        { zh: '{值得一提的是|zhí·de yì tí de shì}，{这|zhè}{次|cì}{活动|huó dòng}{的|de}{志愿者|zhì yuàn zhě}{都|dōu}{是|shì}{大学生|dà xué shēng}。', hu: 'Érdemes megemlíteni, hogy a rendezvény önkéntesei mind egyetemisták.' }
      ],
      mistakes: [
        { bad: '{值得一提|zhí·de yì tí}{他|tā}{都|dōu}{是|shì}{自学|zì xué}{的|de}。', good: '{值得一提的是|zhí·de yì tí de shì}，{他|tā}{都|dōu}{是|shì}{自学|zì xué}{的|de}。', why: 'Kész fordulat: a {的是|de shì} nem hagyható el a végéről.' }
      ]
    }
  ],
  phrases: [
    { zh: '{一路|yí lù}{辛苦|xīn kǔ}{了|le}！', hu: 'Biztosan fárasztó volt az út! (érkező vendégnek)' },
    { zh: '{您|nín}{尝尝|cháng·chang}，{看|kàn}{合|hé}{不|bu}{合|hé}{您|nín}{的|de}{口味|kǒu·wèi}。', hu: 'Kóstolja meg, ízlik-e.' },
    { zh: '{慢慢|màn màn}{吃|chī}，{别|bié}{着急|zháo jí}。', hu: 'Egyen csak nyugodtan, nem sietünk.' },
    { zh: '{这里|zhè·lǐ}{的|de}{风景|fēng jǐng}{真|zhēn}{美|měi}！', hu: 'Milyen gyönyörű itt a kilátás!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{随处可见|suí chù kě jiàn}', pinyin: 'suíchùkějiàn', hu: 'mindenütt látható' },
        { zh: '{想必|xiǎng bì}', pinyin: 'xiǎngbì', hu: 'bizonyára, gondolom' },
        { zh: '{尽情|jìn qíng}', pinyin: 'jìnqíng', hu: 'kedvére, szíve szerint' },
        { zh: '{不约而同|bù yuē ér tóng}', pinyin: 'bùyuē\'értóng', hu: 'összebeszélés nélkül, egyszerre' },
        { zh: '{值得一提的是|zhí·de yì tí de shì}', pinyin: 'zhídeyìtídeshì', hu: 'említést érdemel, hogy …' },
        { zh: '{到处|dào chù}', pinyin: 'dàochù', hu: 'mindenfelé' },
        { zh: '{风景|fēng jǐng}', pinyin: 'fēngjǐng', hu: 'táj, kilátás' },
        { zh: '{志愿者|zhì yuàn zhě}', pinyin: 'zhìyuànzhě', hu: 'önkéntes' },
        { zh: '{自学|zì xué}', pinyin: 'zìxué', hu: 'egyedül, önállóan tanul' },
        { zh: '{付钱|fù qián}', pinyin: 'fùqián', hu: 'fizet' },
        { zh: '{市场|shì chǎng}', pinyin: 'shìchǎng', hu: 'piac' },
        { zh: '{其实|qí shí}', pinyin: 'qíshí', hu: 'valójában' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{红椒粉|hóng jiāo fěn}', pinyin: 'hóngjiāofěn', hu: 'fűszerpaprika, őrölt paprika' },
        { zh: '{铃|líng}', pinyin: 'líng', hu: 'csengő' },
        { zh: '{垃圾|lā jī}', pinyin: 'lājī', hu: 'szemét' },
        { zh: '{跳舞|tiào wǔ}', pinyin: 'tiàowǔ', hu: 'táncol' }
      ] }
  ],
  culture: [
    { title: 'Egy növény, két konyha', text: 'A paprika Amerikából indult, és nagyjából ugyanakkor, a 16. század körül jutott el Magyarországra és Kínába is. Magyarországon édes őrlemény lett belőle, Szecsuanban és Hunanban csípős alapfűszer. Kínai vendégnek ez hálás téma: ugyanaz a piros szín egészen mást ígér nála.' },
    { title: 'Mire figyelj, ha kínai vendéged van?', text: 'Sok kínai vendég meleg vagy szobahőmérsékletű vizet kér, a szénsavas víz pedig meglepheti: érdemes megkérdezni. A közös, középre tett tálakat otthonosabbnak érezheti a külön tányéroknál. És ne lepődj meg, ha elsőre azt mondja, nem kér: kínáld meg még egyszer.' }
  ],
  reading: {
    title: '{布达佩斯|Bù·dá·pèi·sī}{日记|rì jì}', titleHu: 'Budapesti napló — Zhang tanárnő feljegyzése',
    text: [
      { zh: '{四月|sì·yuè}{的|de}{布达佩斯|Bù·dá·pèi·sī}，{随处|suí chù}{都|dōu}{能|néng}{看|kàn}{到|dào}{花|huā}。', hu: 'Áprilisban Budapesten mindenütt virágot látni.' },
      { zh: '{早上|zǎo·shang}，{学生们|xué·sheng·men}{带|dài}{我|wǒ}{坐|zuò}{船|chuán}{游|yóu}{多瑙河|Duō nǎo Hé}，{两岸|liǎng àn}{的|de}{风景|fēng jǐng}{美极了|měi jí·le}。', hu: 'Reggel a diákok hajóval vittek a Dunán; a két part látványa csodaszép.' },
      { zh: '{中午|zhōng·wǔ}{我|wǒ}{喝|hē}{了|le}{一|yì}{碗|wǎn}{红红|hóng hóng}{的|de}{鱼汤|yú tāng}。{我|wǒ}{心想|xīn xiǎng}：“{想必|xiǎng bì}{很|hěn}{辣|là}！”{没想到|méi xiǎng dào}{一点儿|yì diǎnr}{也|yě}{不|bú}{辣|là}。', hu: 'Délben egy tál piros halászlevet ettem. Azt gondoltam magamban: „Ez bizonyára nagyon csípős!" De egyáltalán nem volt az.', par: true },
      { zh: '{下午|xià·wǔ}，{他们|tā·men}{让|ràng}{我|wǒ}{在|zài}{老城|lǎo chéng}{里|li}{尽情|jìn qíng}{地|de}{逛|guàng}，{不用|bú yòng}{担心|dān xīn}{时间|shí·jiān}。', hu: 'Délután hagyták, hogy kedvemre bóklásszak az óvárosban, az idővel nem kellett törődnöm.' },
      { zh: '{值得一提的是|zhí·de yì tí de shì}，{一|yí}{位|wèi}{卖花|mài huā}{的|de}{老奶奶|lǎo nǎi·nai}{用|yòng}{汉语|Hàn yǔ}{对|duì}{我|wǒ}{说|shuō}{了|le}{一|yí}{句|jù}“{你|nǐ}{好|hǎo}”。', hu: 'Külön említést érdemel, hogy egy virágárus néni kínaiul köszönt rám: „Nǐ hǎo!"' },
      { zh: '{我们|wǒ·men}{不约而同|bù yuē ér tóng}{地|de}{笑|xiào}{了|le}。{语言|yǔ yán}{真|zhēn}{的|de}{能|néng}{把|bǎ}{人|rén}{连|lián}{在|zài}{一起|yì qǐ}。', hu: 'Mindannyian egyszerre elnevettük magunkat. A nyelv valóban összeköti az embereket.', par: true }
    ],
    words: [ { zh: '{日记|rì jì}', hu: 'napló' }, { zh: '{多瑙河|Duō nǎo Hé}', hu: 'a Duna' }, { zh: '{两岸|liǎng àn}', hu: 'a (folyó) két partja' }, { zh: '{鱼汤|yú tāng}', hu: 'halleves; itt: halászlé' }, { zh: '{老城|lǎo chéng}', hu: 'óváros' }, { zh: '{卖花|mài huā}', hu: 'virágot árul' } ],
    questions: [
      { q: 'Hol jártak reggel?', a: 'hajóval a Dunán', wrong: ['a vásárcsarnokban', 'egy múzeumban', 'az egyetemen'], why: '{坐船游多瑙河|zuò chuán yóu Duōnǎo Hé}.' },
      { q: 'Milyen volt a halászlé?', a: 'piros, de egyáltalán nem csípős', wrong: ['nagyon csípős', 'hideg', 'túl sós'], why: '{没想到一点儿也不辣|méixiǎngdào yìdiǎnr yě bú là}.' },
      { q: 'Mit csinált a tanárnő délután?', a: 'kedvére bóklászott az óvárosban', wrong: ['órát tartott', 'pihent a szállodában', 'virágot árult'], why: '{在老城里尽情地逛|zài lǎochéng li jìnqíng de guàng}.' },
      { q: 'Ki köszönt rá kínaiul?', a: 'egy virágárus néni', wrong: ['a hajó kapitánya', 'egy pincér', 'egy kínai turista'], why: '{一位卖花的老奶奶|yí wèi màihuā de lǎonǎinai}.' }
    ]
  },
  quiz: [
    { q: '„Ma már bárhol lehet telefonnal fizetni."', a: '{现在|xiàn·zài}{随处|suí chù}{都|dōu}{能|néng}{用|yòng}{手机|shǒu·jī}{付钱|fù qián}。', wrong: ['{现在|xiàn·zài}{都|dōu}{能|néng}{随处|suí chù}{手机|shǒu·jī}{用|yòng}{付钱|fù qián}。', '{随处|suí chù}{现在|xiàn·zài}{手机|shǒu·jī}{付钱|fù qián}{都|dōu}{能|néng}{用|yòng}。', '{现在|xiàn·zài}{用|yòng}{手机|shǒu·jī}{能|néng}{都|dōu}{付钱|fù qián}{随处|suí chù}。'], why: '{随处|suíchù} + {都能|dōu néng} + ige.', point: 1 },
    { q: '„Mindenfelé kerestelek." Melyik szó illik ide?', a: '{到处|dàochù}', wrong: ['{随处|suíchù}', '{随便|suíbiàn}', '{随时|suíshí}'], why: 'Jövés-menéssel keresni: {到处找|dàochù zhǎo}.', point: 1 },
    { q: '„Azóta sem válaszolt, bizonyára sok a dolga."', a: '{他|tā}{一直|yì zhí}{没|méi}{回信|huí xìn}，{想必|xiǎng bì}{很|hěn}{忙|máng}。', wrong: ['{他|tā}{一直|yì zhí}{想必|xiǎng bì}，{没|méi}{很|hěn}{忙|máng}{回信|huí xìn}。', '{想必|xiǎng bì}{他|tā}{没|méi}{很|hěn}{忙|máng}，{一直|yì zhí}{回信|huí xìn}。', '{他|tā}{没|méi}{一直|yì zhí}{很|hěn}{忙|máng}，{回信|huí xìn}{想必|xiǎng bì}。'], why: 'Megfigyelés + ，{想必|xiǎngbì} + következtetés.', point: 2 },
    { q: 'Miért furcsa: {我想必很累|wǒ xiǎngbì hěn lèi}?', a: 'mert a saját állapotunkat nem kell kikövetkeztetni', wrong: ['mert hiányzik a {吗|ma}', 'mert a {累|lèi} nem melléknév', 'mert a {想必|xiǎngbì} csak múlt idejű'], why: 'A {想必|xiǎngbì} másokról tett, magabiztos feltevés.', point: 2 },
    { q: '„A szünetben a gyerekek kedvükre játszhatnak."', a: '{假期|jià qī}{里|li}，{孩子们|hái·zi·men}{可以|kě·yǐ}{尽情|jìn qíng}{地|de}{玩儿|wánr}。', wrong: ['{假期|jià qī}{里|li}，{孩子们|hái·zi·men}{可以|kě·yǐ}{玩儿|wánr}{地|de}{尽情|jìn qíng}。', '{尽情|jìn qíng}{假期|jià qī}{里|li}，{孩子们|hái·zi·men}{玩儿|wánr}{地|de}{可以|kě·yǐ}。', '{假期|jià qī}{里|li}，{可以|kě·yǐ}{孩子们|hái·zi·men}{地|de}{尽情|jìn qíng}{玩儿|wánr}。'], why: 'A + {可以|kěyǐ} + {尽情地|jìnqíng de} + ige.', point: 3 },
    { q: 'Melyikhez NEM illik a {尽情|jìnqíng}?', a: 'vizsgára készülni', wrong: ['énekelni', 'nevetni', 'bóklászni'], why: 'Felszabadult élvezethez illik; tanuláshoz {努力|nǔlì}.', point: 3 },
    { q: '„Erre a mondatra mindenki egyszerre elnevette magát."', a: '{听|tīng}{到|dào}{这|zhè}{句|jù}{话|huà}，{大家|dà·jiā}{不约而同|bù yuē ér tóng}{地|de}{笑|xiào}{了|le}。', wrong: ['{不约而同|bù yuē ér tóng}{这|zhè}{句|jù}{话|huà}，{大家|dà·jiā}{听|tīng}{到|dào}{地|de}{笑|xiào}{了|le}。', '{听|tīng}{到|dào}{这|zhè}{句|jù}{话|huà}，{大家|dà·jiā}{笑|xiào}{了|le}{地|de}{不约而同|bù yuē ér tóng}。', '{大家|dà·jiā}{听|tīng}{到|dào}{不约而同|bù yuē ér tóng}，{这|zhè}{句|jù}{话|huà}{笑|xiào}{了|le}。'], why: 'Többes alany + {不约而同地|bùyuē\'értóng de} + ige.', point: 4 },
    { q: 'Mi igaz arra, ami {不约而同|bùyuē\'értóng} történik?', a: 'nem beszélték meg előre', wrong: ['pontosan megbeszélték', 'csak egy ember tette', 'senki sem tette meg'], why: '{不约|bù yuē} „nem beszélték meg", {而同|ér tóng} „mégis azonos".', point: 4 },
    { q: '„Öt nyelven beszél. Említést érdemel, hogy mindet egyedül tanulta meg."', a: '{他|tā}{会|huì}{说|shuō}{五|wǔ}{种|zhǒng}{语言|yǔ yán}。{值得一提的是|zhí·de yì tí de shì}，{他|tā}{都|dōu}{是|shì}{自学|zì xué}{的|de}。', wrong: ['{他|tā}{会|huì}{说|shuō}{五|wǔ}{种|zhǒng}{语言|yǔ yán}。{他|tā}{值得一提|zhí·de yì tí}，{都|dōu}{自学|zì xué}{是|shì}{的|de}。', '{值得一提的是|zhí·de yì tí de shì}{自学|zì xué}，{他|tā}{语言|yǔ yán}{都|dōu}{会|huì}{说|shuō}{五|wǔ}{种|zhǒng}{的|de}。', '{他|tā}{都|dōu}{是|shì}{自学|zì xué}{的|de}{五|wǔ}{种|zhǒng}。{语言|yǔ yán}{会|huì}{说|shuō}，{值得一提|zhí·de yì tí}。'], why: 'Lényeg + 。{值得一提的是|zhídeyìtídeshì} + ，+ részlet.', point: 5 },
    { q: 'Mire való a {值得一提的是|zhídeyìtídeshì}?', a: 'egy érdekes részlet kiemelésére', wrong: ['bocsánatkérésre', 'a téma lezárására', 'ellentmondásra'], why: '„Ami megér egy említést, az …"', point: 5 },
    { q: 'Mit jelent: {我都看不过来了|wǒ dōu kàn bu guòlai le}', a: 'Nem győzöm nézni, annyi minden van.', wrong: ['Nem látok át a túloldalra.', 'Nem akarok többet nézni.', 'Senki sem nézett vissza.'], why: 'Ige + {不过来|bu guòlai}: túl sok ahhoz, hogy győzze.' },
    { q: 'Mit mondasz a hosszú útról érkező vendégnek?', a: '{一路辛苦了！|yílù xīnkǔ le!}', wrong: ['{恰恰相反！|qiàqià xiāngfǎn!}', '{还是算了吧。|háishi suànleba.}', '{改天再说吧。|gǎitiān zài shuō ba.}'], why: 'Szokásos, figyelmes üdvözlés.' },
    { q: 'Mit jelent: {看合不合您的口味|kàn hé bu hé nín de kǒuwèi}', a: 'nézze meg, ízlik-e Önnek', wrong: ['nézze meg, elég friss-e', 'mondja meg, mennyibe kerül', 'döntse el, kér-e még'], why: '{合口味|hé kǒuwèi} „ízlésének megfelel".' },
    { q: 'Mi a {红椒粉|hóngjiāofěn}?', a: 'őrölt fűszerpaprika', wrong: ['piros tea', 'csípős szósz', 'vörösbor'], why: '{红|hóng} „piros", {椒|jiāo} „paprika, bors", {粉|fěn} „por".' },
    { q: 'Honnan származik eredetileg a paprika?', a: 'Amerikából', wrong: ['Szecsuanból', 'Magyarországról', 'Indiából'], why: 'Magyarországra és Kínába is a 16. század körül jutott el.' },
    { q: 'Milyen vizet kér gyakran egy kínai vendég?', a: 'meleget vagy szobahőmérsékletűt', wrong: ['jégkockásat', 'szénsavasat', 'sósat'], why: 'A jeges és a szénsavas víz sokaknak szokatlan.' }
  ]
},

/* ════════════════════════════════════════════════════
   HSK 6 · 20. LECKE — 截至, 与此同时, 除此之外, 愈…愈…, 由衷
   ════════════════════════════════════════════════════ */
{
  id: 'l110', no: 110, badge: '20', kicker: 'HSK 6 · 20. lecke', label: 'HSK 6 · 20. lecke',
  title: 'A tankönyv utolsó leckéje — az út innen egyre szélesebb',
  lead: 'Ünnepélyesen összegzel: hol tart most valami (截至), mi történik közben (与此同时), mi van még ezen kívül (除此之外), mi erősíti egymást (愈…愈…), és szívből gratulálsz vagy köszönsz meg valamit (由衷).',
  cando: [
    'Megmondod, egy adott időpontig meddig jutott valami: 截至今天…',
    'Két párhuzamos eseményt kötsz össze: 与此同时.',
    'Újabb elemet teszel hozzá, vagy lezárod a sort: 除此之外.',
    'Együtt erősödő változást írsz le (愈走愈宽), és szívből jövő köszönetet mondasz (由衷地感谢).'
  ],
  intro: [
    'Április vége: letelt a három hét. Zhang tanárnő utolsó budapesti előadása egyben búcsú is — és kiderül, hogy a tankönyve végre elkészült. Zsófinak szintén van egy nagy híre.',
    'Ez a HSK 6 utolsó leckéje. Az összegzés és az ünnepi köszönet választékos nyelvét tanulod, amellyel egy hosszú munkát — akár a saját nyelvtanulásodat — méltón lezárhatsz.'
  ],
  dialogue: {
    title: 'A tanár, aki új tanárt nevelt',
    scene: 'Április végi délután, a budapesti egyetem előadóterme. Li professzor, Zhang tanárnő, Anna és Zsófi.',
    lines: [
      { who: 'Li professzor', zh: '{今天|jīn·tiān}{是|shì}{张|Zhāng}{老师|lǎo·shī}{在|zài}{布达佩斯|Bù·dá·pèi·sī}{的|de}{最后|zuì hòu}{一|yí}{次|cì}{讲座|jiǎng zuò}。{截至|jié zhì}{今天|jīn·tiān}，{已经|yǐ·jīng}{有|yǒu}{两百|liǎng bǎi}{多个|duō ge}{人|rén}{听|tīng}{过|guo}{她|tā}{的|de}{课|kè}。', hu: 'Ma tartja Zhang tanárnő az utolsó budapesti előadását. A mai napig már több mint kétszázan hallgatták az óráit.' },
      { who: 'Zhang tanárnő', zh: '{谢谢|xiè·xie}{大家|dà·jiā}！{这|zhè}{三|sān}{周|zhōu}，{我|wǒ}{愈|yù}{教|jiāo}{愈|yù}{高兴|gāo·xìng}。{与此同时|yǔ cǐ tóng shí}，{我|wǒ}{的|de}{教材|jiào cái}{也|yě}{终于|zhōng yú}{写|xiě}{完|wán}{了|le}！', hu: 'Köszönöm mindenkinek! Ebben a három hétben egyre nagyobb örömmel tanítottam. És közben végre elkészült a tankönyvem is!' },
      { who: 'Anna', zh: '{恭喜|gōng xǐ}{您|nín}！{最后|zuì hòu}{一课|yí kè}{写|xiě}{的|de}{是|shì}{什么|shén·me}？', hu: 'Gratulálok! Miről szól az utolsó lecke?' },
      { who: 'Zhang tanárnő', zh: '{写|xiě}{的|de}{是|shì}{你们|nǐ·men}：{一群|yì qún}{匈牙利|Xiōng·yá·lì}{学生|xué·sheng}{去|qù}{北京|Běi·jīng}，{又|yòu}{请|qǐng}{老师|lǎo·shī}{来|lái}{布达佩斯|Bù·dá·pèi·sī}{的|de}{故事|gù·shi}。', hu: 'Rólatok: egy csapat magyar diákról, akik elmentek Pekingbe, aztán meghívták a tanárukat Budapestre.' },
      { who: 'Zsófi', zh: '{真|zhēn}{的|de}{吗|ma}？{我|wǒ}{也|yě}{有|yǒu}{一|yí}{个|ge}{好消息|hǎo xiāo·xi}：{我|wǒ}{拿|ná}{到|dào}{了|le}{奖学金|jiǎng xué jīn}，{九月|jiǔ yuè}{去|qù}{北京|Běi·jīng}{读|dú}{研究生|yán jiū shēng}！{除此之外|chú cǐ zhī wài}，{我|wǒ}{还|hái}{要|yào}{去|qù}{学校|xué xiào}{实习|shí xí}，{教|jiāo}{汉语|Hàn yǔ}。', hu: 'Tényleg? Nekem is van egy jó hírem: megkaptam az ösztöndíjat, szeptembertől Pekingben tanulok a mesterképzésen! Ezenkívül tanítási gyakorlatra is megyek, kínait fogok tanítani.' },
      { who: 'Zhang tanárnő', zh: '{我|wǒ}{由衷|yóu zhōng}{地|de}{为|wèi}{你|nǐ}{高兴|gāo·xìng}！{你们|nǐ·men}{看|kàn}，{一|yí}{个|ge}{老师|lǎo·shī}{退休|tuì xiū}{了|le}，{又|yòu}{有|yǒu}{一|yí}{个|ge}{新|xīn}{老师|lǎo·shī}{来|lái}{了|le}。', hu: 'Szívből örülök neked! Látjátok: egy tanár nyugdíjba ment, és máris jön egy új.' },
      { who: 'Anna', zh: '{汉语|Hàn yǔ}{这|zhè}{条|tiáo}{路|lù}{愈|yù}{走|zǒu}{愈|yù}{宽|kuān}，{咱们|zán·men}{一起|yì qǐ}{走|zǒu}{下去|xià·qu}{吧|ba}！', hu: 'A kínai nyelv útja egyre szélesebb lesz, ahogy haladunk rajta. Menjünk tovább együtt!' }
    ],
    notes: [
      'A {两百多个人|liǎngbǎi duōge rén} „több mint kétszáz ember": a {多|duō} a kerek szám után, a számlálószó előtt áll.',
      'A {读研究生|dú yánjiūshēng} „mesterképzésen vagy doktori képzésen tanul"; a {读|dú} itt „tanul valahol".',
      'Az ige + {下去|xiàqu} a folytatást fejezi ki: {走下去|zǒu xiàqu} „megy tovább", {学下去|xué xiàqu} „tovább tanul".'
    ]
  },
  points: [
    {
      title: '{截至|jiézhì}', sub: '… állapot szerint, …-ig',
      pattern: '{截至|jié zhì} + időpont + ，+ addig elért állapot',
      body: 'A {截至|jiézhì} <b>egy időpontig összegzi, hol tart valami</b>: jelentésben, hírben, beszámolóban számadatok előtt áll. A dolog utána folytatódhat is — csak a pillanatnyi állást adjuk meg.',
      more: [
        'Ne keverd össze a {截止|jiézhǐ} szóval: az azt jelenti, hogy valami lezárul, és az időpont <b>után</b> áll: {报名到五月底截止|bàomíng dào wǔyuè dǐ jiézhǐ}.',
        'A {迄今为止|qìjīnwéizhǐ} (HSK 6 9. lecke) mindig „mostanáig"; a {截至|jiézhì} után bármelyik időpont állhat.'
      ],
      examples: [
        { zh: '{截至|jié zhì}{昨天|zuó·tiān}，{已经|yǐ·jīng}{有|yǒu}{三百|sān bǎi}{人|rén}{报名|bào míng}。', hu: 'Tegnapig háromszázan jelentkeztek.' },
        { zh: '{截至|jié zhì}{目前|mù qián}，{还|hái}{没有|méi·yǒu}{人|rén}{受伤|shòu shāng}。', hu: 'Eddig senki sem sérült meg.' },
        { zh: '{截至|jié zhì}{三月|sān·yuè}{底|dǐ}，{公司|gōng·sī}{一共|yí gòng}{卖出|mài chū}{了|le}{一千|yì qiān}{辆|liàng}{车|chē}。', hu: 'Március végéig a cég összesen ezer autót adott el.' }
      ],
      mistakes: [
        { bad: '{报名|bào míng}{五月|wǔ·yuè}{底|dǐ}{截至|jié zhì}。', good: '{报名|bào míng}{到|dào}{五月|wǔ·yuè}{底|dǐ}{截止|jié zhǐ}。', why: 'Ami lezárul, a {截止|jiézhǐ}; a {截至|jiézhì} után az időpont áll, és egy állapotot vezet be.' }
      ]
    },
    {
      title: '{与此同时|yǔcǐtóngshí}', sub: 'eközben, ezzel egy időben',
      pattern: '1. esemény + 。/ ，{与此同时|yǔ cǐ tóng shí} + ，+ 2. esemény',
      body: 'A {与此同时|yǔcǐtóngshí} <b>két párhuzamos folyamatot vagy eseményt köt össze</b>: {与此|yǔ cǐ} „ezzel", {同时|tóngshí} „egyszerre". Írott, elbeszélő és elemző szövegben gyakori, önállóan, vesszővel áll.',
      more: [
        'Ha ugyanaz az ember két egyszerű dolgot csinál egyszerre, a {一边…一边…|yìbiān … yìbiān …} (HSK 3 1. lecke) a természetes.',
        'Ellentétes folyamatokat is összeköthet: „fejlődik, de eközben gondok is jelentkeznek".'
      ],
      examples: [
        { zh: '{城市|chéng shì}{发展|fā zhǎn}{得|de}{很|hěn}{快|kuài}，{与此同时|yǔ cǐ tóng shí}，{也|yě}{出现|chū xiàn}{了|le}{不少|bù shǎo}{问题|wèn·tí}。', hu: 'A város gyorsan fejlődik, eközben azonban jó néhány gond is felmerült.' },
        { zh: '{他|tā}{在|zài}{公司|gōng·sī}{上班|shàng bān}，{与此同时|yǔ cǐ tóng shí}，{还|hái}{在|zài}{大学|dà xué}{学习|xué xí}{法语|Fǎ yǔ}。', hu: 'Egy cégnél dolgozik, és ezzel egy időben franciául is tanul az egyetemen.' },
        { zh: '{弟弟|dì·di}{在|zài}{做|zuò}{饭|fàn}，{与此同时|yǔ cǐ tóng shí}，{姐姐|jiě·jie}{在|zài}{打扫|dǎ sǎo}{房间|fáng·jiān}。', hu: 'Az öcsém főz, eközben a nővérem a szobát takarítja.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{吃|chī}{饭|fàn}{与此同时|yǔ cǐ tóng shí}{看|kàn}{电视|diàn·shì}。', good: '{我|wǒ}{一边|yì biān}{吃|chī}{饭|fàn}，{一边|yì biān}{看|kàn}{电视|diàn·shì}。', why: 'Egy ember két egyszerű, egyidejű cselekvése: {一边…一边…|yìbiān … yìbiān …}.' }
      ]
    },
    {
      title: '{除此之外|chúcǐzhīwài}', sub: 'ezenkívül',
      pattern: 'már említett dolog + 。/ ，{除此之外|chú cǐ zhī wài} + ，+ {还|hái} / {也|yě} … vagy {没有|méi·yǒu} …',
      body: 'A {除此之外|chúcǐzhīwài} <b>visszautal az imént mondottakra</b>, és vagy hozzátesz valamit ({还|hái}, {也|yě}), vagy lezárja a sort ({没有|méiyǒu}, {都不|dōu bù}): „ezenkívül még …", illetve „ezen kívül semmi".',
      more: [
        'A {除了…以外|chúle … yǐwài} (HSK 3 10. lecke) szerkezetben meg kell nevezni a dolgot; itt a {此|cǐ} „ez" már helyettesíti.',
        'Ezért közvetlenül utána nem állhat főnév, csak vessző és új tagmondat.'
      ],
      examples: [
        { zh: '{他|tā}{会|huì}{说|shuō}{英语|Yīng·yǔ}，{除此之外|chú cǐ zhī wài}，{还|hái}{会|huì}{说|shuō}{法语|Fǎ yǔ}。', hu: 'Tud angolul, ezenkívül franciául is beszél.' },
        { zh: '{这里|zhè·lǐ}{只有|zhǐ yǒu}{一|yì}{家|jiā}{小|xiǎo}{店|diàn}，{除此之外|chú cǐ zhī wài}，{什么|shén·me}{都|dōu}{没有|méi·yǒu}。', hu: 'Itt csak egy kis bolt van, ezen kívül semmi.' },
        { zh: '{周末|zhōu·mò}{我|wǒ}{要|yào}{打扫|dǎ sǎo}{房间|fáng·jiān}，{除此之外|chú cǐ zhī wài}，{没有|méi·yǒu}{别的|bié·de}{安排|ān pái}。', hu: 'Hétvégén ki kell takarítanom, ezen kívül nincs más programom.' }
      ],
      mistakes: [
        { bad: '{除此之外|chú cǐ zhī wài}{英语|Yīng·yǔ}，{他|tā}{还|hái}{会|huì}{说|shuō}{法语|Fǎ yǔ}。', good: '{除了|chú·le}{英语|Yīng·yǔ}{以外|yǐ·wài}，{他|tā}{还|hái}{会|huì}{说|shuō}{法语|Fǎ yǔ}。', why: 'Ha megnevezed a dolgot, {除了…以外|chúle … yǐwài} kell; a {除此之外|chúcǐzhīwài} egymaga visszautal.' }
      ]
    },
    {
      title: '{愈|yù} … {愈|yù} …', sub: 'minél …, annál … — választékosan',
      pattern: 'A + {愈|yù} + ige / melléknév 1 + {愈|yù} + ige / melléknév 2   ·   {愈|yù}{来|lái}{愈|yù} + melléknév',
      body: 'A {愈|yù} <b>a {越|yuè} írott, választékos párja</b>: {愈走愈宽|yù zǒu yù kuān} „ahogy haladunk, egyre szélesebb". Felépítése ugyanaz, mint a {越…越…|yuè … yuè …} szerkezeté (HSK 3 3. lecke). Beszédekben, irodalmi szövegben, szólásokban él.',
      more: [
        'Mindkét helyre ugyanaz a szó kerüljön: {愈…愈…|yù … yù …} vagy {越…越…|yuè … yuè …}, ne keverd őket.',
        'A fokozás már benne van, ezért nem állhat mellette {很|hěn} vagy {非常|fēicháng}.'
      ],
      examples: [
        { zh: '{山路|shān lù}{愈|yù}{走|zǒu}{愈|yù}{窄|zhǎi}。', hu: 'A hegyi út egyre keskenyebb, ahogy haladunk rajta.' },
        { zh: '{冬天|dōng tiān}{到|dào}{了|le}，{天气|tiān·qì}{愈|yù}{来|lái}{愈|yù}{冷|lěng}。', hu: 'Megjött a tél, egyre hidegebb van.' },
        { zh: '{问题|wèn·tí}{愈|yù}{复杂|fù zá}，{愈|yù}{要|yào}{冷静|lěng jìng}。', hu: 'Minél bonyolultabb a gond, annál inkább meg kell őrizni a nyugalmat.' }
      ],
      mistakes: [
        { bad: '{天气|tiān·qì}{愈|yù}{来|lái}{愈|yù}{很|hěn}{冷|lěng}。', good: '{天气|tiān·qì}{愈|yù}{来|lái}{愈|yù}{冷|lěng}。', why: 'A {愈来愈|yù lái yù} maga fokoz, nem kell mellé {很|hěn}.' }
      ]
    },
    {
      title: '{由衷|yóuzhōng}', sub: 'szívből jövő, őszinte',
      pattern: '{由衷|yóu zhōng} + {地|de} + érzelmi ige   ·   {由衷|yóu zhōng} + {的|de} + főnév',
      body: 'A {由衷|yóuzhōng} azt jelenti, hogy valami <b>a szív mélyéről jön</b>: {由|yóu} „-ból", {衷|zhōng} „a szív belseje". Köszönethez, örömhöz, csodálathoz, gratulációhoz illik, ünnepélyes hangnemben.',
      more: [
        'Jellemző párosítások: {由衷地感谢|yóuzhōng de gǎnxiè}, {由衷地高兴|yóuzhōng de gāoxìng}, {由衷地佩服|yóuzhōng de pèifú}, {由衷的笑容|yóuzhōng de xiàoróng}.',
        'Hétköznapi vágyra túl ünnepélyes: „nagyon szeretnék egy kávét" = {特别想|tèbié xiǎng}.'
      ],
      examples: [
        { zh: '{我|wǒ}{由衷|yóu zhōng}{地|de}{感谢|gǎn xiè}{大家|dà·jiā}。', hu: 'Szívből köszönöm mindenkinek.' },
        { zh: '{他|tā}{的|de}{努力|nǔ lì}{让|ràng}{我|wǒ}{由衷|yóu zhōng}{地|de}{佩服|pèi·fú}。', hu: 'A szorgalmát őszintén csodálom.' },
        { zh: '{她|tā}{脸|liǎn}{上|shang}{露出|lù chū}{了|le}{由衷|yóu zhōng}{的|de}{笑容|xiào róng}。', hu: 'Az arcán őszinte mosoly jelent meg.' }
      ],
      mistakes: [
        { bad: '{我|wǒ}{由衷|yóu zhōng}{地|de}{想|xiǎng}{喝|hē}{咖啡|kā·fēi}。', good: '{我|wǒ}{特别|tè bié}{想|xiǎng}{喝|hē}{咖啡|kā·fēi}。', why: 'Hétköznapi kívánsághoz {特别|tèbié} illik; a {由衷|yóuzhōng} mély, őszinte érzelemé.' }
      ]
    }
  ],
  phrases: [
    { zh: '{恭喜|gōng xǐ}{恭喜|gōng xǐ}！', hu: 'Gratulálok!' },
    { zh: '{祝|zhù}{您|nín}{身体|shēn·tǐ}{健康|jiàn kāng}，{一切|yí qiè}{顺利|shùn lì}！', hu: 'Jó egészséget és minden jót kívánok!' },
    { zh: '{感谢|gǎn xiè}{您|nín}{一路|yí lù}{的|de}{陪伴|péi bàn}。', hu: 'Köszönöm, hogy végig mellettem volt.' },
    { zh: '{学无止境|xué wú zhǐ jìng}，{我们|wǒ·men}{继续|jì xù}{努力|nǔ lì}！', hu: 'A tanulásnak nincs vége — folytassuk!' }
  ],
  words: [
    { title: 'Szavak',
      items: [
        { zh: '{截至|jié zhì}', pinyin: 'jiézhì', hu: '… állapot szerint, …-ig' },
        { zh: '{与此同时|yǔ cǐ tóng shí}', pinyin: 'yǔcǐtóngshí', hu: 'eközben, ezzel egy időben' },
        { zh: '{除此之外|chú cǐ zhī wài}', pinyin: 'chúcǐzhīwài', hu: 'ezenkívül' },
        { zh: '{愈|yù}', pinyin: 'yù', hu: 'minél / annál (írott)' },
        { zh: '{由衷|yóu zhōng}', pinyin: 'yóuzhōng', hu: 'szívből jövő, őszinte' },
        { zh: '{截止|jié zhǐ}', pinyin: 'jiézhǐ', hu: 'lezárul, lejár (határidő)' },
        { zh: '{奖学金|jiǎng xué jīn}', pinyin: 'jiǎngxuéjīn', hu: 'ösztöndíj' },
        { zh: '{实习|shí xí}', pinyin: 'shíxí', hu: 'szakmai gyakorlaton van; gyakorlat' },
        { zh: '{冷静|lěng jìng}', pinyin: 'lěngjìng', hu: 'higgadt, nyugodt' },
        { zh: '{超过|chāo guò}', pinyin: 'chāoguò', hu: 'meghalad, túllép' },
        { zh: '{继续|jì xù}', pinyin: 'jìxù', hu: 'folytat' },
        { zh: '{笑容|xiào róng}', pinyin: 'xiàoróng', hu: 'mosoly (az arcon)' }
      ] },
    { title: 'Ráadás',
      items: [
        { zh: '{宽|kuān}', pinyin: 'kuān', hu: 'széles' },
        { zh: '{窄|zhǎi}', pinyin: 'zhǎi', hu: 'keskeny' },
        { zh: '{受伤|shòu shāng}', pinyin: 'shòushāng', hu: 'megsérül' },
        { zh: '{恭喜|gōng xǐ}', pinyin: 'gōngxǐ', hu: 'gratulál' }
      ] }
  ],
  culture: [
    { title: 'A tanulásnak nincs partja', text: 'A {学无止境|xuéwúzhǐjìng} „a tanulásnak nincs határa" iskolák falán, tanárok beszédeiben gyakori mondás. Párja a {活到老学到老|huódàolǎoxuédàolǎo}: „amíg élsz, tanulj". Nem fenyegetés, hanem biztatás: nem kell „kész lenni", elég mindennap menni egy kicsit.' },
    { title: 'Mi jön a HSK 6 után?', text: 'A 2021-ben bevezetett új szintrendszer kilenc szintet ír le, és a hetedik–kilencedik szintnek közös vizsgája van: fordítás, hosszabb fogalmazás és szóbeli is szerepel benne. A leghasznosabb gyakorlás innen már az igazi kínai szöveg: hírek, podcastok, regények — és persze a beszélgetés.' }
  ],
  reading: {
    title: '{教材|jiào cái}{的|de}{后记|hòu jì}', titleHu: 'Utószó a tankönyvhöz',
    text: [
      { zh: '{这|zhè}{本|běn}{教材|jiào cái}，{我|wǒ}{前后|qián hòu}{写|xiě}{了|le}{五|wǔ}{年|nián}。', hu: 'Ezen a tankönyvön összesen öt évig dolgoztam.' },
      { zh: '{截至|jié zhì}{今天|jīn·tiān}，{我|wǒ}{教|jiāo}{过|guo}{的|de}{学生|xué·sheng}{已经|yǐ·jīng}{超过|chāo guò}{两千|liǎng qiān}{人|rén}，{他们|tā·men}{来自|lái zì}{五十|wǔ shí}{多个|duō ge}{国家|guó jiā}。', hu: 'A mai napig több mint kétezer diákot tanítottam, akik több mint ötven országból jöttek.' },
      { zh: '{我|wǒ}{教|jiāo}{他们|tā·men}{汉语|Hàn yǔ}，{与此同时|yǔ cǐ tóng shí}，{他们|tā·men}{也|yě}{教会|jiāo huì}{了|le}{我|wǒ}{怎样|zěn yàng}{看|kàn}{世界|shì jiè}。', hu: 'Én kínaira tanítottam őket, ők pedig közben megtanítottak arra, hogyan nézzem a világot.', par: true },
      { zh: '{有人|yǒu rén}{问|wèn}{我|wǒ}，{学|xué}{汉语|Hàn yǔ}{最|zuì}{难|nán}{的|de}{是|shì}{什么|shén·me}。{我|wǒ}{说|shuō}，{是|shì}{第一步|dì yī bù}。{走|zǒu}{出|chū}{了|le}{第一步|dì yī bù}，{路|lù}{就|jiù}{愈|yù}{走|zǒu}{愈|yù}{宽|kuān}。', hu: 'Egyszer megkérdezték tőlem, mi a legnehezebb a kínaitanulásban. Azt feleltem: az első lépés. Ha azt megtetted, az út egyre szélesebb lesz.' },
      { zh: '{语法|yǔ fǎ}{和|hé}{生词|shēng cí}，{忘|wàng}{了|le}{可以|kě·yǐ}{再|zài}{学|xué}。{除此之外|chú cǐ zhī wài}，{请|qǐng}{你们|nǐ·men}{记住|jì zhù}{那些|nà·xiē}{帮助|bāng zhù}{过|guo}{你们|nǐ·men}{的|de}{人|rén}。', hu: 'A nyelvtant és a szavakat, ha elfelejtitek, újra megtanulhatjátok. Ezen kívül azt kérem: emlékezzetek azokra, akik segítettek nektek.', par: true },
      { zh: '{最后|zuì hòu}，{由衷|yóu zhōng}{地|de}{感谢|gǎn xiè}{每|měi}{一|yí}{位|wèi}{学生|xué·sheng}。{没有|méi·yǒu}{你们|nǐ·men}，{就|jiù}{没有|méi·yǒu}{这|zhè}{本|běn}{书|shū}。', hu: 'Végül szívből köszönöm minden egyes diákomnak. Nélkületek ez a könyv nem született volna meg.' }
    ],
    words: [ { zh: '{后记|hòu jì}', hu: 'utószó' }, { zh: '{前后|qián hòu}', hu: 'összesen, elejétől a végéig' }, { zh: '{超过|chāo guò}', hu: 'meghalad' }, { zh: '{教会|jiāo huì}', hu: 'megtanít valamire' }, { zh: '{世界|shì jiè}', hu: 'világ' }, { zh: '{生词|shēng cí}', hu: 'új szó' } ],
    questions: [
      { q: 'Mennyi ideig írta Zhang tanárnő a tankönyvet?', a: 'öt évig', wrong: ['három hétig', 'ötven évig', 'két évig'], why: '{前后写了五年|qiánhòu xiě le wǔ nián}.' },
      { q: 'Hány diákot tanított eddig?', a: 'több mint kétezret', wrong: ['pontosan ötvenet', 'kétszázat', 'több mint húszezret'], why: '{已经超过两千人|yǐjīng chāoguò liǎngqiān rén}.' },
      { q: 'Mi szerinte a legnehezebb a kínaitanulásban?', a: 'az első lépés', wrong: ['az írásjegyek', 'a tónusok', 'a nyelvtan'], why: '{我说，是第一步|wǒ shuō, shì dìyībù}.' },
      { q: 'Mire kéri a diákokat az utószóban?', a: 'hogy emlékezzenek azokra, akik segítettek nekik', wrong: ['hogy sose felejtsenek el egy szót sem', 'hogy vegyék meg a következő könyvét', 'hogy költözzenek Kínába'], why: '{请你们记住那些帮助过你们的人|qǐng nǐmen jìzhù nàxiē bāngzhù guo nǐmen de rén}.' }
    ]
  },
  quiz: [
    { q: '„Tegnapig háromszázan jelentkeztek."', a: '{截至|jié zhì}{昨天|zuó·tiān}，{已经|yǐ·jīng}{有|yǒu}{三百|sān bǎi}{人|rén}{报名|bào míng}。', wrong: ['{昨天|zuó·tiān}{截至|jié zhì}，{有|yǒu}{已经|yǐ·jīng}{三百|sān bǎi}{人|rén}{报名|bào míng}。', '{截至|jié zhì}{三百|sān bǎi}{人|rén}，{昨天|zuó·tiān}{报名|bào míng}{有|yǒu}{已经|yǐ·jīng}。', '{已经|yǐ·jīng}{有|yǒu}{三百|sān bǎi}{人|rén}{截至|jié zhì}，{报名|bào míng}{昨天|zuó·tiān}。'], why: '{截至|jiézhì} + időpont + ，+ addig elért állapot.', point: 1 },
    { q: '„A jelentkezés május végén lezárul." Melyik szó kell?', a: '{截止|jiézhǐ}', wrong: ['{截至|jiézhì}', '{迄今为止|qìjīnwéizhǐ}', '{与此同时|yǔcǐtóngshí}'], why: '{报名到五月底截止|bàomíng dào wǔyuè dǐ jiézhǐ}: a {截止|jiézhǐ} „lezárul".', point: 1 },
    { q: '„A város gyorsan fejlődik, eközben azonban jó néhány gond is felmerült."', a: '{城市|chéng shì}{发展|fā zhǎn}{得|de}{很|hěn}{快|kuài}，{与此同时|yǔ cǐ tóng shí}，{也|yě}{出现|chū xiàn}{了|le}{不少|bù shǎo}{问题|wèn·tí}。', wrong: ['{与此同时|yǔ cǐ tóng shí}{城市|chéng shì}，{发展|fā zhǎn}{不少|bù shǎo}{问题|wèn·tí}，{也|yě}{出现|chū xiàn}{了|le}{很|hěn}{快|kuài}。', '{城市|chéng shì}{发展|fā zhǎn}{与此同时|yǔ cǐ tóng shí}{得|de}{很|hěn}{快|kuài}，{也|yě}{不少|bù shǎo}{出现|chū xiàn}{了|le}{问题|wèn·tí}。', '{城市|chéng shì}{出现|chū xiàn}{得|de}{很|hěn}{快|kuài}，{也|yě}{与此同时|yǔ cǐ tóng shí}{了|le}{发展|fā zhǎn}{不少|bù shǎo}{问题|wèn·tí}。'], why: '1. esemény + ，{与此同时|yǔcǐtóngshí} + ，+ 2. esemény.', point: 2 },
    { q: 'Hogyan mondod a legtermészetesebben: „evés közben tévézek"?', a: '{我一边吃饭，一边看电视。|wǒ yìbiān chī fàn, yìbiān kàn diànshì.}', wrong: ['{我吃饭与此同时看电视。|wǒ chī fàn yǔcǐtóngshí kàn diànshì.}', '{与此同时我吃饭电视。|yǔcǐtóngshí wǒ chī fàn diànshì.}', '{我与此同时吃饭和看电视。|wǒ yǔcǐtóngshí chī fàn hé kàn diànshì.}'], why: 'Egy ember két egyszerű, egyidejű cselekvése.', point: 2 },
    { q: '„Itt csak egy kis bolt van, ezen kívül semmi."', a: '{这里|zhè·lǐ}{只有|zhǐ yǒu}{一|yì}{家|jiā}{小|xiǎo}{店|diàn}，{除此之外|chú cǐ zhī wài}，{什么|shén·me}{都|dōu}{没有|méi·yǒu}。', wrong: ['{这里|zhè·lǐ}{除此之外|chú cǐ zhī wài}{一|yì}{家|jiā}{小|xiǎo}{店|diàn}，{只有|zhǐ yǒu}{什么|shén·me}{都|dōu}{没有|méi·yǒu}。', '{除此之外|chú cǐ zhī wài}{什么|shén·me}，{这里|zhè·lǐ}{都|dōu}{没有|méi·yǒu}{只有|zhǐ yǒu}{一|yì}{家|jiā}{小|xiǎo}{店|diàn}。', '{这里|zhè·lǐ}{只有|zhǐ yǒu}{什么|shén·me}，{一|yì}{家|jiā}{小|xiǎo}{店|diàn}{除此之外|chú cǐ zhī wài}{都|dōu}{没有|méi·yǒu}。'], why: 'Említett dolog + ，{除此之外|chúcǐzhīwài} + ，+ lezárás.', point: 3 },
    { q: 'Mi állhat közvetlenül a {除此之外|chúcǐzhīwài} után?', a: 'vessző és új tagmondat', wrong: ['egy főnév, amit kiveszünk', 'a {以外|yǐwài} szó', 'egy számlálószó'], why: 'A {此|cǐ} „ez" már helyettesíti a megnevezést.', point: 3 },
    { q: '„Minél bonyolultabb a gond, annál inkább meg kell őrizni a nyugalmat."', a: '{问题|wèn·tí}{愈|yù}{复杂|fù zá}，{愈|yù}{要|yào}{冷静|lěng jìng}。', wrong: ['{愈|yù}{问题|wèn·tí}{复杂|fù zá}，{要|yào}{愈|yù}{冷静|lěng jìng}。', '{问题|wèn·tí}{复杂|fù zá}{愈|yù}，{冷静|lěng jìng}{要|yào}{愈|yù}。', '{问题|wèn·tí}{愈|yù}{冷静|lěng jìng}，{愈|yù}{要|yào}{复杂|fù zá}。'], why: 'A + {愈|yù} + 1，{愈|yù} + 2.', point: 4 },
    { q: 'Mi a {愈|yù} hétköznapi párja?', a: '{越|yuè}', wrong: ['{更|gèng}', '{最|zuì}', '{太|tài}'], why: '{越…越…|yuè … yuè …} = {愈…愈…|yù … yù …}, csak az utóbbi írottabb.', point: 4 },
    { q: '„Szívből köszönöm mindenkinek."', a: '{我|wǒ}{由衷|yóu zhōng}{地|de}{感谢|gǎn xiè}{大家|dà·jiā}。', wrong: ['{我|wǒ}{感谢|gǎn xiè}{由衷|yóu zhōng}{地|de}{大家|dà·jiā}。', '{由衷|yóu zhōng}{我|wǒ}{大家|dà·jiā}{地|de}{感谢|gǎn xiè}。', '{我|wǒ}{大家|dà·jiā}{由衷|yóu zhōng}{的|de}{感谢|gǎn xiè}{地|de}。'], why: '{由衷地|yóuzhōng de} + érzelmi ige.', point: 5 },
    { q: 'Melyikhez NEM illik a {由衷|yóuzhōng}?', a: '„szeretnék egy kávét"', wrong: ['„köszönöm"', '„gratulálok"', '„csodállak"'], why: 'Mély, őszinte érzelemhez való, hétköznapi kívánsághoz nem.', point: 5 },
    { q: 'Mit jelent: {咱们一起走下去吧|zánmen yìqǐ zǒu xiàqu ba}', a: 'Menjünk tovább együtt!', wrong: ['Menjünk le együtt a lépcsőn!', 'Szálljunk le itt!', 'Forduljunk vissza!'], why: 'Ige + {下去|xiàqu}: a cselekvés folytatása.' },
    { q: 'Mit jelent: {读研究生|dú yánjiūshēng}', a: 'mesterképzésen vagy doktori képzésen tanul', wrong: ['kutatókról olvas', 'felolvas a diákoknak', 'kutatóintézetet vezet'], why: 'A {读|dú} itt „tanul valahol".' },
    { q: 'Mit jelent: {两百多个人|liǎngbǎi duōge rén}', a: 'több mint kétszáz ember', wrong: ['majdnem kétszáz ember', 'pontosan kétszáz ember', 'kétszázszor több ember'], why: 'A szám utáni {多|duō}: „valamivel több, mint".' },
    { q: 'Mit üzen: {学无止境|xuéwúzhǐjìng}?', a: 'a tanulásnak nincs vége', wrong: ['tanulni határidőre kell', 'a tanulás nehéz', 'aki sokat tanul, elfárad'], why: '{无止境|wú zhǐjìng} „nincs határa".' },
    { q: 'Mit mondasz annak, aki megkapta az ösztöndíjat?', a: '{恭喜恭喜！|gōngxǐ gōngxǐ!}', wrong: ['{一路辛苦了！|yílù xīnkǔ le!}', '{给您添麻烦了。|gěi nín tiānmáfan le.}', '{慢慢吃，别着急。|mànmàn chī, bié zháojí.}'], why: 'A gratuláció szokásos formája.' },
    { q: 'Mit jelent: {感谢您一路的陪伴|gǎnxiè nín yílù de péibàn}', a: 'Köszönöm, hogy végig mellettem volt.', wrong: ['Köszönöm, hogy kikísért a reptérre.', 'Köszönöm, hogy megvárt az úton.', 'Köszönöm az útbaigazítást.'], why: '{一路|yílù} „az egész úton", {陪伴|péibàn} „kíséri, mellette van".' }
  ]
}

);
