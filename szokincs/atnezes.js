// A példamondat nélküli kártyák átnézése: szófajok és mondatjelöltek. Leírás: README.md, „Mondat nélküli kártyák".
// 🔴 Az appba csak a „jóváhagyva" állapotú mondat kerül. Az előzetes vélemény nem anyanyelvi ellenőrzés; a döntés a useré (41 döntés: 2026-12-23).

// Szófaj minden mondat nélküli kártyához (a kártya azonosítója szerint).
const SZOFAJ = {
  'főnév': '妈|mā 日|rì 狗|gǒu 裤子|kùzi 肚子|dùzi 秘密|mìmì 简历|jiǎnlì 桥|qiáo 水乡|shuǐxiāng 室友|shìyǒu 缺点|quēdiǎn 小摊|xiǎotān 喜糖|xǐtáng 年终奖|niánzhōngjiǎng 观点|guāndiǎn 记者|jìzhě ' +
    '猎头|liètóu 首都|shǒudū 针灸|zhēnjiǔ 时差|shíchā 夜景|yèjǐng 司机|sījī 长寿面|chángshòumiàn 寿星|shòuxing 寿桃|shòutáo 春联|chūnlián 毛笔|máobǐ 墨|mò 字帖|zìtiè 母语|mǔyǔ 购物车|gòuwùchē ' +
    '新能源|xīnnéngyuán 少数民族|shǎoshùmínzú 丈母娘|zhàngmuniáng 学区房|xuéqūfáng 典故|diǎngù 含义|hányì 风俗|fēngsú 程序|chéngxù 机器人|jīqìrén 算法|suànfǎ 分公司|fēngōngsī ' +
    '视频会议|shìpínhuìyì 澡堂|zǎotáng 措辞|cuòcí 形声字|xíngshēngzì',
  'tulajdonnév': '新加坡|Xīnjiāpō',
  'számnév': '二|èr 千|qiān 零|líng',
  'mértékegység': '厘米|límǐ',
  'melléknév': '相同|xiāngtóng 胖|pàng 瘦|shòu 守时|shǒushí 圆|yuán 亮|liàng',
  'melléknév, főnév': '意外|yìwài 专业|zhuānyè 冲动|chōngdòng',
  'melléknév (kettőzött)': '马马虎虎|mǎmǎhūhū',
  'ige': '寄|jì 摔倒|shuāidǎo 花|huā|2 舍得|shěde 购物|gòuwù 原谅|yuánliàng 应聘|yìngpìn 醒|xǐng 团圆|tuányuán 出汗|chūhàn 羡慕|xiànmù 跳槽|tiàocáo 成长|chéngzhǎng 签约|qiānyuē 碰到|pèngdào ' +
    '接待|jiēdài 祝寿|zhùshòu 守岁|shǒusuì 收货|shōuhuò 退款|tuìkuǎn 节约|jiéyuē 欠|qiàn 买房|mǎifáng 献爱心|xiànàixīn 送礼|sònglǐ 回礼|huílǐ 欢送|huānsòng 留念|liúniàn 上任|shàngrèn ' +
    '订货|dìnghuò 催婚|cuīhūn 熬夜|áoyè 休假|xiūjià 叙旧|xùjiù 怀念|huáiniàn 归咎于|guījiùyú 擅长|shàncháng 闹笑话|nàoxiàohua 截止|jiézhǐ 聊天|liáotiān',
  'ige, főnév': '祝福|zhùfú 回忆|huíyì 直播|zhíbō 宣传|xuānchuán 重逢|chóngféng 入门|rùmén 感激|gǎnjī',
  'főnév, melléknév': '优惠|yōuhuì',
  'ige, buzdítás': '加油|jiāyóu',
  'határozószó': '岂|qǐ 颇|pō 到处|dàochù',
  'helyzetszó': '以上|yǐshàng',
  'kötőszó': '例如|lìrú 总之|zǒngzhī',
  'szócska': '罢了|bàle',
  'kifejezés': '有年头|yǒuniántóu 不客气|búkèqi 一言为定|yìyánwéidìng 后会有期|hòuhuìyǒuqī 换句话说|huànjùhuàshuō 恭喜发财|gōngxǐfācái',
  'állandósult kifejezés': '各种各样|gèzhǒnggèyàng 画蛇添足|huàshétiānzú 对牛弹琴|duìniútánqín 归根结底|guīgēnjiédǐ'
};

// Jelöltek: meglévő mondatok az app anyagából, változtatás nélkül; hosszú szövegből egy teljes mondat.
//   [kínai, magyar (az eredeti fordításnak a mondathoz tartozó része, '' = nincs), előzetes vélemény, megjegyzés, állapot, javított magyar fordítás?]
//   előzetes vélemény: 'megfelel' | 'kérdéses' | 'nem'      állapot: 'átnézésre vár' | 'jóváhagyva' | 'elutasítva' (csak a user döntése után)
//   'nem használt' = ugyanennek a kártyának egy másik mondatát hagyta jóvá a user
const M = 'megfelel', K = 'kérdéses', N = 'nem', VAR = 'átnézésre vár', IGEN = 'jóváhagyva', NEM = 'elutasítva', MAS = 'nem használt';
const JELOLTEK = {
  '妈|mā': [
    ['听说大家每天都去胡同里跟大爷大妈聊天儿，老师们无不称赞你们的勇气。', 'Úgy hallom, minden nap a hutongokba jártatok, hogy a bácsikkal, nénikkel beszélgessetek. Nincs olyan tanár, aki ne dicsérné a bátorságotokat.', N, 'Más szó: a 大妈 (dàmā) „néni", nem „anya".', NEM],
    ['我爸妈倒不是反对外国人。', 'A szüleim nem a külföldiek ellen vannak.', N, 'A 爸妈 együtt „szülők"; a 妈 itt nem önálló szó.', VAR]],
  '不客气|búkèqi': [
    ['那我就不客气了。', 'Akkor elfogadom. (szívélyes kínálásra)', N, 'Más jelentés: „akkor elfogadom", nem „szívesen".', NEM]],
  '二|èr': [
    ['我二十岁。', 'Húszéves vagyok.', N, 'User-döntés: helyes példa a 二 számnévi használatára.', IGEN],
    ['二十八块。', 'Huszonnyolc jüan.', N, 'A 二 itt a 二十八 (huszonnyolc) része, nem az önálló 2.', MAS]],
  '日|rì': [
    ['祝你早日康复！', 'Jobbulást!', N, 'Más szó: 早日 „mielőbb".', NEM],
    ['万一下雨，生日会就改到里面。', 'Ha esetleg esne, az ünnepséget bent tartjuk.', N, 'Más szó: 生日 „születésnap".', VAR]],
  '狗|gǒu': [
    ['我家有三只狗。', 'Három kutyánk van.', M, 'Önálló 狗, rövid, HSK 1-es. (A vizsgafeladatban hamis állítás, példamondatnak ez nem számít.)', IGEN],
    ['我很喜欢小狗，我家有两只。', 'Nagyon szeretem a kiskutyákat, kettő van otthon.', K, 'Jó mondat, de benne 小狗 „kiskutya" áll, nem 狗.', MAS],
    ['我以前很怕狗，后来邻居家养了一只小狗，我常常跟它玩儿，现在一点儿也不怕了。', 'Régen féltem a kutyáktól; aztán a szomszédék kiskutyát vettek, gyakran játszottam vele, és most már egyáltalán nem félek.', K, 'A jelentés jó, de HSK 1-es szóhoz hosszú és nehéz.', MAS]],
  '千|qiān': [
    ['我的手机两千块。', 'A telefonom kétezer jüan volt.', M, 'A 千 „ezer" jelentésben, a számnév részeként; önmagában nem is állhat.', IGEN],
    ['那就一千吧。', 'Akkor legyen ezer.', M, 'Alkudozás a szó saját leckéjéből; az „ezer" jelentés közvetlenül látszik.', MAS]],
  '裤子|kùzi': [
    ['这条裤子有点儿短，有长一点儿的吗？', 'Ez a nadrág kicsit rövid, van hosszabb?', M, 'Önálló szó, a helyes mérőszóval (条).', IGEN]],
  '聊天|liáotiān': [
    ['她们到的时候连续下了几天雨，只好在客栈里喝茶聊天儿。', 'Amikor megérkeztek, napokig egyfolytában esett, így a vendégházban teáztak és beszélgettek.', K, 'A jelentés jó, de a mondatban a -儿 végű alak áll (聊天儿, liáotiānr), a kártyán 聊天.', IGEN],
    ['可是他始终没有换工作，因为他喜欢跟乘客聊天儿。', 'Ő mégsem váltott soha munkát, mert szeret az utasokkal beszélgetni.', K, 'Ugyanaz a -儿 végű alak; a 跟…聊天 szerkezetet jobban mutatja, de előzményre utal (可是).', MAS],
    ['于是她把每一次聊天儿都看作一节课，把新学的词记在本子上。', 'Ezért minden beszélgetést tanórának tekintett, és a tanult új szavakat felírta egy füzetbe.', N, 'Itt főnévként áll („beszélgetés"), a kártya ige.', MAS]],
  '寄|jì': [
    ['她家有一面墙，贴满了学生寄来的明信片。', 'Az otthonában van egy fal, amelyet teljesen beborítanak a diákjaitól kapott képeslapok.', K, 'A kínai mondat megfelel. A magyar „kapott" elrejti az igét; pontosabb volna: „a diákjai küldte képeslapok".', IGEN, 'Az otthonában van egy fal, tele a diákjai által küldött képeslapokkal.']],
  '新加坡|Xīnjiāpō': [
    ['他不是中国人，而是新加坡人。', 'Nem kínai, hanem szingapúri.', K, 'Helyes mondat, de benne 新加坡人 „szingapúri (ember)" áll, nem maga az országnév.', NEM]],
  '花|huā|2': [
    ['公园里的花漂亮极了！', 'Gyönyörűek a virágok a parkban!', N, 'Más jelentés és szófaj: itt „virág" (főnév).', MAS],
    ['这次我花的钱相当多。', 'Ezúttal elég sok pénzt költöttem.', M, 'A „költ" jelentés, ige, természetes mondat.', IGEN]],
  '桥|qiáo': [
    ['晚上走在多瑙河边，看着灯光下的链桥，我不禁停下了脚步。', 'Este a Duna-parton sétálva, a kivilágított Lánchidat nézve önkéntelenül megálltam.', N, 'Csak a 链桥 (Lánchíd) név részeként szerepel, nem önálló szóként.', NEM]],
  '购物|gòuwù': [
    ['很多人觉得网上购物又方便又便宜，但是也有人不这么认为。', 'Sokan úgy gondolják, hogy a netes vásárlás kényelmes és olcsó, de vannak, akik nem így látják.', M, 'A szöveg első mondata, önmagában is teljes. Magyarul főnév („vásárlás"), ez a kártyán is szerepel.', IGEN],
    ['如今网上购物极其方便，很多人一看到优惠就纷纷下单。', 'Ma a netes vásárlás rendkívül kényelmes, sokan rögtön rendelnek, amint kedvezményt látnak.', K, 'Helyes, de HSK 5-ös szavak vannak benne, a kártya HSK 4-es.', MAS]],
  '室友|shìyǒu': [
    ['我的室友上夜班，白天在家睡觉，所以白天我们家总是很安静。', 'A lakótársam éjszakás, napközben otthon alszik, ezért nappal mindig csend van nálunk.', M, 'Pontos jelentés, a kártya szintjén.', IGEN]],
  '专业|zhuānyè': [
    ['除了专业知识，我们还学会了如何协调不同团队。', 'A szakmai tudáson kívül azt is megtanultuk, hogyan hangoljuk össze a különböző csapatokat.', M, 'A „szakmai" jelentést mutatja; a „szak" (egyetemi) jelentésre nem példa.', IGEN]],
  '圆|yuán': [
    ['今天的月亮圆圆的，亮亮的。', 'Ma kerek és fényes a hold.', K, 'A jelentés és a mondat jó, de a kettőzött alak áll benne (圆圆的).', IGEN],
    ['安娜，快来看，今天的月亮圆圆的，亮亮的！', 'Anna, gyere gyorsan, nézd, milyen kerek és fényes ma a hold!', K, 'Ugyanaz: kettőzött alak.', MAS]],
  '亮|liàng': [
    ['房间里亮着一盏灯。', 'A szobában egy lámpa világít.', N, 'Itt ige („világít"), a kártya melléknév.', MAS],
    ['今天的月亮圆圆的，亮亮的。', 'Ma kerek és fényes a hold.', K, 'A jelentés és a szófaj jó, de a kettőzött alak áll benne (亮亮的).', IGEN]],
  '醒|xǐng': [
    ['要不是你提醒我，我就忘了。', 'Ha nem figyelmeztettél volna, elfelejtettem volna.', N, 'Más szó: 提醒 „figyelmeztet".', NEM]],
  '团圆|tuányuán': [
    ['对很多在外地工作的人来说，中秋节最重要的就是团圆。', 'Sokaknak, akik távol dolgoznak, az a legfontosabb, hogy újra együtt legyen a család.', K, 'A kínai mondat megfelel. A magyarból önmagában hiányzik a „Holdünnepen" (中秋节).', IGEN, 'Sokaknak, akik távol dolgoznak, a Közép-őszi Fesztiválon (Holdünnepen) az a legfontosabb, hogy újra együtt legyen a család.']],
  '以上|yǐshàng': [
    ['基于以上原因，我们决定推迟会议。', 'A fenti okok alapján úgy döntöttünk, hogy elhalasztjuk az értekezletet.', N, 'User-döntés: természetes és helyes; a kártya jelentése bővült („fenti, előzőleg említett").', IGEN]],
  '喜糖|xǐtáng': [
    ['他昨天给大家发了喜糖，难道你没收到？', 'Tegnap mindenkinek lakodalmi cukorkát osztott, csak nem kaptál?', M, 'Pontos jelentés; a 发喜糖 a szokásos szókapcsolat.', IGEN]],
  '观点|guāndiǎn': [
    ['观点很有启发性，不过有些结论还缺乏数据支持。', 'Az álláspont gondolatébresztő, de néhány következtetést még nem támasztanak alá kellőképpen az adatok.', K, 'A jelentés jó, de HSK 6-os szavak vannak benne, a kártya HSK 4-es.', NEM]],
  '回忆|huíyì': [
    ['他回忆说，那三年看起来是浪费时间，实际上却让他学会了耐心，打下了坚实的基础。', 'Visszaemlékezve azt mondta: az a három év elvesztegetett időnek látszott, valójában türelemre tanította, és szilárd alapot adott neki.', K, 'Az ige jelentése jó, de előzményre utal („az a három év"), és HSK 4-es kártyához hosszú, nehéz.', IGEN]],
  '时差|shíchā': [
    ['她本想在酒店睡一觉，同事却劝她千万别睡，最好坚持到晚上再休息，否则时差很难倒过来。', 'Lefeküdt volna aludni a szállodában, de a kollégája azt tanácsolta, semmiképp ne aludjon, inkább tartson ki estig, különben nehezen áll át az időeltolódásra.', M, 'Pontos jelentés, szokásos szókapcsolat (倒时差). Hosszú.', IGEN]],
  '接待|jiēdài': [
    ['我临时被安排去接待来访代表，实在抽不开身。', 'Váratlanul rám bízták a vendégdelegáció fogadását, egyszerűen nem tudtam elszabadulni.', M, 'Pontos jelentés, ige.', IGEN]],
  '优惠|yōuhuì': [
    ['今天优惠格外多，不买简直是浪费。', 'Ma különösen sok volt a kedvezmény, kész pazarlás lett volna kihagyni.', M, 'Rövid, a „kedvezmény" jelentés.', IGEN],
    ['如今网上购物极其方便，很多人一看到优惠就纷纷下单。', 'Ma a netes vásárlás rendkívül kényelmes, sokan rögtön rendelnek, amint kedvezményt látnak.', M, 'A hosszú szöveg első mondata, önmagában is teljes.', MAS]],
  '购物车|gòuwùchē': [
    ['专家建议，下单之前不妨先把商品放进购物车，等三天再决定。', 'A szakértők azt javasolják: rendelés előtt nyugodtan tedd a terméket a kosárba, és várj három napot.', K, 'A kínai mondat megfelel. A magyarból kimaradt a 再决定 („és csak utána dönts").', IGEN, 'A szakértők azt javasolják: rendelés előtt nyugodtan tedd a terméket a kosárba, várj három napot, és csak utána dönts.']],
  '节约|jiéyuē': [
    ['这样好，一来保护环境，二来也能节约不少钱。', 'Ez jó: egyrészt védi a környezetet, másrészt sok pénzt is megtakarítunk.', K, 'Jó mondat, de a magyarban „megtakarít" áll, a kártyán „takarékoskodik"; előzményre utal („ez jó").', NEM]],
  '买房|mǎifáng': [
    ['他的工资还不足以在上海买房子。', 'A fizetése még nem elég ahhoz, hogy Sanghajban lakást vegyen.', K, 'A jelentés azonos, de a mondatban 买房子 áll, nem a kártya 买房 alakja.', IGEN],
    ['安娜，我在考虑买房子。', 'Anna, azon gondolkodom, hogy lakást veszek.', K, 'Ugyanaz: 买房子. Rövidebb, a kártya saját leckéjéből.', MAS]],
  '风俗|fēngsú': [
    ['语言学家却提醒我们，方言不仅是交流的工具，还保存着一个地方的历史和风俗。', 'A nyelvészek azonban figyelmeztetnek: a nyelvjárás nemcsak a kommunikáció eszköze, hanem egy vidék történelmét és szokásait is őrzi.', M, 'Pontos jelentés. Az „azonban" (却) egy előző mondatra utal, de önmagában is érthető.', IGEN]],
  '宣传|xuānchuán': [
    ['看来宣传活动确实起了作用。', 'Úgy tűnik, a kampány valóban hatásos volt.', K, 'A kínai mondat megfelel, de a magyar „kampány" (宣传活动) nem mutatja meg a kártya jelentését.', IGEN, 'Úgy tűnik, a népszerűsítő kampány valóban hatásos volt.']],
  '送礼|sònglǐ': [
    ['另外，送礼也很讲究数字：人们喜欢“六”，因为它代表顺利；“八”听起来像“发”；而“四”因为发音像“死”，送礼时一般会避开。', 'Az ajándékozásnál a számok is sokat számítanak: a hatot szeretik, mert a zökkenőmentességet jelképezi; a nyolc úgy hangzik, mint a „meggazdagodni"; a négyet viszont, mert úgy hangzik, mint a „halál", általában kerülik.', K, 'A jelentés jó, de példamondatnak túl hosszú, és előzményre utal (另外).', IGEN]],
  '订货|dìnghuò': [
    ['于是她提出：倘若订货量足够大，就降价百分之五，再加上免费培训。', 'Ezért azt javasolta: ha a rendelés elég nagy, öt százalékot engednek, és ingyenes képzést is adnak.', N, 'Csak a 订货量 (rendelési mennyiség) főnév részeként szerepel, a kártya ige.', NEM],
    ['这样吧：倘若贵公司的订货量超过一万件，我们可以降价百分之五，另外免费提供培训。', 'Mit szólna ehhez: amennyiben az Önök rendelése meghaladja a tízezer darabot, öt százalékot engedünk, és ingyenes képzést is biztosítunk.', N, 'Ugyanaz: 订货量.', VAR]],
  '岂|qǐ': [
    ['要是每封邮件都写这么长，岂不是太浪费时间了？', 'Ha minden e-mailt ilyen hosszúra írunk, hát nem túl nagy időpocsékolás?', M, 'A kártya jelentése, a szokásos 岂不是 szerkezetben.', IGEN],
    ['你现在走，岂不是白来了？', 'Ha most elmész, akkor hát hiába jöttél?', K, 'A kínai mondat megfelel. A magyar nem adja vissza a szónoki kérdést; pontosabb volna: „akkor nem hiába jöttél?"', MAS]],
  '熬夜|áoyè': [
    ['你不是说再也不熬夜了吗？', 'Nem azt mondtad, hogy soha többé nem éjszakázol?', M, 'Pontos jelentés, ige, természetes beszélt mondat.', IGEN]],
  '归咎于|guījiùyú': [
    ['他把这次失败归咎于准备不足。', 'A kudarcot az elégtelen felkészülésnek tulajdonította.', M, 'Szokásos szerkezet: 把…归咎于….', IGEN],
    ['他把比赛的失败归咎于准备不足。', 'A vereséget az elégtelen felkészülésnek tulajdonította.', M, 'Majdnem azonos az elsővel; elég az egyik.', MAS]],
  '擅长|shàncháng': [
    ['他擅长数学。', '', K, 'A kínai mondat megfelel, az appban nem volt magyar fordítása; a fordítást a user adta meg.', IGEN, 'Jó matematikából.']],
  '颇|pō': [
    ['这家小店颇受年轻人欢迎。', 'Ez a kis üzlet igen népszerű a fiatalok körében.', M, 'Pontos jelentés; a 颇受欢迎 szokásos írott fordulat.', IGEN],
    ['他对中国历史颇有研究。', 'Igencsak jártas a kínai történelemben.', M, 'Pontos jelentés; a 颇有研究 szokásos írott fordulat.', MAS]],
  '有年头|yǒuniántóu': [
    ['他们走进一家颇有年头的茶馆，墙上挂满了老照片。', 'Bementek egy igencsak régi teaházba, amelynek a falait beborították a régi fényképek.', M, 'Pontos jelentés, a szó saját leckéjéből.', IGEN]],
  '到处|dàochù': [
    ['跟十年前比起来，这个城市的变化非常大，到处都是高楼。', 'Tíz évvel ezelőtthöz képest ez a város rengeteget változott, mindenhol toronyházak állnak.', M, 'Pontos jelentés, szokásos szerkezet (到处都是…).', IGEN]],
  '截止|jiézhǐ': [
    ['报名到五月底截止。', '', K, 'A kínai mondat megfelel, az appban nem volt magyar fordítása; a fordítást a user adta meg.', IGEN, 'A jelentkezés május végén zárul.']]
};

module.exports = { SZOFAJ, JELOLTEK };
