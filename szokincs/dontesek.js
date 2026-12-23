// Kézi döntések a szókincshez. A készítő (keszit.js) semmit nem von össze magától: ha egy szó több leckében is szerepel,
// itt kell lennie róla sornak, különben a készítés hibával megáll.
//
// AZONOS: több leckében tanított, azonos írásképű és ejtésű szavak, jelentés és szófaj szerint átnézve.
//   'szó|pinyin': [szófaj, jelentés]            egy szó: a leckék ugyanazt tanítják, a kártyán ez a jelentés áll
//   'szó|pinyin': [{ l, pos, hu }, …]           külön szavak: más jelentés vagy szófaj; mindegyik saját kártyát és haladást kap
//     l: mely leckékben ez a jelentés szerepel. 🔴 A sorrend azonosító: új jelentés csak a lista végére kerülhet.
const AZONOS = {
  '八|bā': ['számnév', 'nyolc'],
  '七|qī': ['számnév', 'hét (7)'],
  '四|sì': ['számnév', 'négy'],
  '人|rén': ['főnév', 'ember'],
  '中国|Zhōngguó': ['tulajdonnév', 'Kína'],
  '谢谢|xièxie': ['kifejezés', 'köszönöm'],
  '对不起|duìbuqǐ': ['kifejezés', 'elnézést, bocsánat'],
  '没关系|méiguānxi': ['kifejezés', 'semmi baj'],
  '老师|lǎoshī': ['főnév', 'tanár'],
  '我|wǒ': ['névmás', 'én'],
  '我们|wǒmen': ['névmás', 'mi'],
  '明天|míngtiān': ['időszó', 'holnap'],
  '见|jiàn': ['ige', 'lát, találkozik'],
  '爸爸|bàba': ['főnév', 'apa'],
  '名字|míngzi': ['főnév', 'név'],
  '匈牙利|Xiōngyálì': ['tulajdonnév', 'Magyarország'],
  '同学|tóngxué': ['főnév', 'osztálytárs, évfolyamtárs'],
  '也|yě': ['határozószó', 'is'],
  '这|zhè': ['névmás', 'ez'],
  '口|kǒu': [
    { l: [5], pos: 'mérőszó', hu: 'fő (családtagok mérőszava)' },
    { l: [33], pos: 'főnév, mérőszó', hu: 'száj; korty (mérőszó)' }],
  '没有|méiyǒu': ['ige', 'nincs'],
  '儿子|érzi': ['főnév', 'fia valakinek'],
  '好吃|hǎochī': ['melléknév', 'finom (étel)'],
  '读|dú': ['ige', 'olvas (hangosan); tanul (iskolában)'],
  '阿姨|āyí': ['főnév', 'néni (megszólítás)'],
  '英语|Yīngyǔ': ['főnév', 'angol nyelv'],
  '难|nán': ['melléknév', 'nehéz (bonyolult)'],
  '年|nián': ['főnév', 'év'],
  '大学|dàxué': ['főnév', 'egyetem'],
  '下午|xiàwǔ': ['időszó', 'délután'],
  '本|běn': ['mérőszó', 'könyvek mérőszava'],
  '猫|māo': ['főnév', 'macska'],
  '狗|gǒu': ['főnév', 'kutya'],
  '医院|yīyuàn': ['főnév', 'kórház'],
  '这儿|zhèr': ['névmás', 'itt'],
  '桌子|zhuōzi': ['főnév', 'asztal'],
  '中学|zhōngxué': ['főnév', 'középiskola'],
  '电脑|diànnǎo': ['főnév', 'számítógép'],
  '都|dōu': ['határozószó', 'mind, mindnyájan'],
  '早上|zǎoshang': ['időszó', 'reggel'],
  '上午|shàngwǔ': ['időszó', 'délelőtt'],
  '开始|kāishǐ': ['ige', 'kezd, kezdődik'],
  '身体|shēntǐ': ['főnév', 'test; egészség'],
  '爱|ài': ['ige', 'szeret'],
  '漂亮|piàoliang': ['melléknév', 'szép, csinos'],
  '喜欢|xǐhuan': ['ige', 'szeret, kedvel'],
  '贵|guì': ['melléknév', 'drága'],
  '一起|yìqǐ': ['határozószó', 'együtt'],
  '跟|gēn': ['elöljáró', '-val, -vel'],
  '东西|dōngxi': ['főnév', 'dolog, holmi'],
  '看见|kànjiàn': ['ige', 'meglát'],
  '开|kāi': ['ige', 'nyit; nyitva van; (autót) vezet'],
  '分钟|fēnzhōng': ['mérőszó', 'perc (időtartam)'],
  '休息|xiūxi': ['ige', 'pihen'],
  '高兴|gāoxìng': ['melléknév', 'boldog, örül'],
  '开车|kāichē': ['ige', 'autót vezet'],
  '为了|wèile': ['elöljáró', 'azért, hogy; valamiért, érdekében'],
  '远|yuǎn': ['melléknév', 'messze'],
  '帮忙|bāngmáng': ['ige', 'segít, besegít'],
  '礼物|lǐwù': ['főnév', 'ajándék'],
  '但是|dànshì': ['kötőszó', 'de'],
  '一定|yídìng': ['határozószó', 'biztosan, mindenképp'],
  '茶馆|cháguǎn': ['főnév', 'teaház'],
  '发烧|fāshāo': ['ige', 'lázas'],
  '感冒|gǎnmào': ['főnév, ige', 'megfázás; megfázik'],
  '药|yào': ['főnév', 'gyógyszer'],
  '嗓子|sǎngzi': ['főnév', 'torok'],
  '跳舞|tiàowǔ': ['ige', 'táncol'],
  '可是|kěshì': ['kötőszó', 'de, azonban'],
  '站|zhàn': [
    { l: [28, 32], pos: 'ige', hu: 'áll' },
    { l: [44], pos: 'főnév', hu: 'állomás, megálló' }],
  '笑|xiào': ['ige', 'nevet, mosolyog'],
  '健康|jiànkāng': ['főnév, melléknév', 'egészség; egészséges'],
  '欢迎|huānyíng': ['ige', 'üdvözöl; isten hozott'],
  '暖和|nuǎnhuo': ['melléknév', 'kellemesen meleg'],
  '花|huā': [
    { l: [33], pos: 'főnév', hu: 'virág' },
    { l: [50], pos: 'ige', hu: 'költ (pénzt, időt)' }],
  '相反|xiāngfǎn': ['melléknév, kötőszó', 'ellentétes; ellenkezőleg'],
  '突然|tūrán': ['határozószó, melléknév', 'hirtelen; váratlan'],
  '惊喜|jīngxǐ': ['főnév', '(kellemes) meglepetés'],
  '办法|bànfǎ': ['főnév', 'megoldás, mód'],
  '辣|là': ['melléknév', 'csípős'],
  '俩|liǎ': ['számnév', 'ketten, mindketten (beszélt)'],
  '南方|nánfāng': ['főnév', 'dél (az ország déli része)'],
  '北方|běifāng': ['főnév', 'észak (az ország északi része)'],
  '交|jiāo': [
    { l: [38], pos: 'ige', hu: 'átad, bead' },
    { l: [70], pos: 'ige', hu: '(barátot) szerez' }],
  '包|bāo': [
    { l: [38], pos: 'főnév', hu: 'táska' },
    { l: [48], pos: 'ige', hu: 'becsomagol; (gombócot) készít' }],
  '经理|jīnglǐ': ['főnév', 'vezető, menedzser'],
  '翻译|fānyì': ['ige, főnév', 'fordít; fordító'],
  '而且|érqiě': ['kötőszó', 'hanem … is; ráadásul'],
  '租|zū': ['ige', 'bérel'],
  '房东|fángdōng': ['főnév', 'főbérlő, a lakás tulajdonosa'],
  '房租|fángzū': ['főnév', 'lakbér'],
  '加班|jiābān': ['ige', 'túlórázik'],
  '合适|héshì': ['melléknév', 'megfelelő, alkalmas'],
  '只好|zhǐhǎo': ['határozószó', 'kénytelen'],
  '迟到|chídào': ['ige', 'elkésik'],
  '习惯|xíguàn': ['ige, főnév', 'megszokik; szokás'],
  '同事|tóngshì': ['főnév', 'kolléga, munkatárs'],
  '所有|suǒyǒu': ['melléknév', 'az összes, minden'],
  '篇|piān': ['mérőszó', 'cikkek, írások mérőszava'],
  '负责|fùzé': ['ige', 'felel valamiért'],
  '干杯|gānbēi': ['ige, kifejezés', 'koccint, „fenékig"; egészségedre'],
  '志愿者|zhìyuànzhě': ['főnév', 'önkéntes'],
  '实习|shíxí': ['ige, főnév', 'szakmai gyakorlaton van; szakmai gyakorlat'],
  '继续|jìxù': ['ige', 'folytat'],
  '往往|wǎngwǎng': ['határozószó', 'gyakran, rendszerint'],
  '垃圾|lājī': ['főnév', 'szemét'],
  '市场|shìchǎng': ['főnév', 'piac']
};

// Ugyanaz az írásjegy, más ejtés: ezek mindig külön szavak (a pinyin az azonosító része). A szófaj a kártyán segít megkülönböztetni őket.
const TOBB_OLVASAT = {
  '长|cháng': 'melléknév', '长|zhǎng': 'ige',
  '还|hái': 'határozószó', '还|huán': 'ige',
  '得|de': 'szócska', '得|děi': 'segédige'
};

// PÉLDAMONDAT: a készítő a szó saját leckéjéből választ, pontos jelölés-egyezéssel. Itt a kézi felülbírálatok állnak:
//   'szó|pinyin': 'a mondat szövege'   ezt a meglévő leckemondatot kapja (a gépi választás más jelentést mutatott volna)
//   'szó|pinyin': null                 egyik meglévő mondat sem ezt a jelentést mutatja → a listára kerül (atnezes.js), és csak jóváhagyott mondatot kaphat
const MONDAT = {
  '日|rì': null,                  // 早日 (mielőbb), 风吹日晒 (nap és szél): nem a keltezésben használt „nap"
  '不客气|búkèqi': null,          // 那我就不客气了: „akkor elfogadom", nem „szívesen"
  '以上|yǐshàng': null,           // 以上原因 „a fenti okok": a user 2026-12-23-án jóváhagyta (atnezes.js), a jelentés bővült
  '说明|shuōmíng': '她以自己在中国的经历为例，说明了语言和文化之间的关系。',
  '努力|nǔlì': '与其说他聪明，不如说他努力。',
  '停|tíng': '前面停一下就行。',
  '压力|yālì': '父母帮我，我不但不轻松，反而压力更大了。',
  '人工|réngōng': '与人工翻译相比，机器翻译快得多。',
  '份|fèn': '今天我先把一份材料翻译成了英语。',
  '最后|zuìhòu': '我们先包饺子，然后煮，最后一起吃。',
  '车|chē': '北京的车越来越多。'
};

module.exports = { AZONOS, TOBB_OLVASAT, MONDAT };
