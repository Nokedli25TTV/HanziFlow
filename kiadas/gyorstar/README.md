# A gyorstár próbája valódi GitHub Pagesen (L-14)

**Állapot: a készlet kész, a valódi próba még NEM futott.** Eddig minden gyorstár-tesztünk utánzás volt. A zöld eredményük ezt a próbát nem helyettesíti.

A próba egy külön, eldobható tesztrepóban fut. A HanziFlow repójához, a `main`-hez, az élő oldalhoz és a Firebase-hez egyik lépés sem nyúl.

## Mit dönt el

A kiadás és egy esetleges visszaállítás perceiben a böngésző gyorstára és a GitHub Pages régi és új fájlt keverhet. A próba ugyanazt a váltást játssza végig valódi kiszolgálóval: a `main` mostani változata →
a kiadási ág (fa `e9421e47`) → vissza a régire, új verziószámmal. Közben három látogató nyitogatja az oldalakat: visszatérő (Service Workerrel), gyorstáras (anélkül) és új.

| Hiba | Csak mérjük |
|---|---|
| kevert változat elindul | hányszor és mikor jelenik meg a „Töltsd újra az oldalt" lap |
| egy oldal elszáll | melyik fájl mikor váltott a kiszolgálón, és visszaesett-e a régire |
| a mentett haladás bármely értéke megváltozik vagy eltűnik (lásd lent) | mit ír a `Cache-Control` fejléc |
| 15 perc türelmi idő után sem a **teljes** várt változat jön: az oldal minden HTML-, JS- és CSS-fájlja számít, és mindhárom látogató mind a nyolc oldalt megnyitja | futó oldal más változatú stíluslappal: melyik látogatónál, hányszor |
| egy látogató olyan fájlt kap, amely egyik változattal sem egyezik, vagy nem olvasható | régi oldal és régi app új adatfájllal (ez a terv 5. pontja szerint hibátlan) |
| a váltás elmarad, vagy a gyorstár egyszer sem adott fájlt (a mérés semmitmondó) | melyik látogató mikor kapta meg először a teljes új változatot, és mikor kapott utoljára mást is |
| a mérő böngészője a tesztoldalon kívül bárhová kapcsolódott | |

**Két külön mérés, egyik sem helyettesíti a másikat.** A kiszolgáló oldaláról a mérő nyolc fájl lenyomatát kéri le rendszeresen: ebből látszik, mikor váltott a GitHub Pages. A látogató oldaláról minden megnyitásnál
az oldal **ténylegesen kapott** fájljainak tartalmából számol lenyomatot, akár a hálózatról, akár a böngésző gyorstárából, akár a Service Workertől jöttek. Így az is kiderül, ha a kiszolgáló már az újat adja, de az
egyik látogatónál régi fájl ragadt.

## Mit ellenőriz a mentett haladásból

A visszatérő és a gyorstáras látogató böngészőjébe a mérés elején a próbamentés kerül (`tests/fixtures/regi-mentes.json`, 13 kulcs, kitalált adat). A mérő visszaolvassa, hogy valóban bekerült-e, utána minden megnyitás
után újra kiolvassa, és az **összes értéket** összeveti az eredetivel: a körök pontszámát, válaszszámait és idejét, a lépések legjobb eredményét, az ismétlés ütemezését, a dolgozat-, vizsga- és modulprofilokat, a napi célt
és a beállítást is.

- A mérő nem tanul, csak oldalakat nyit. Ezért minden mentett értéknek változatlannak kell maradnia, és a meglévő kulcsokban új kör, lépés vagy kártya sem keletkezhet.
- **Két kulcs bővülhet**, de meglévő értéke nem változhat: `lesson_pos_v1` (hol tart a leckében) és `path_seen_v1` (mely lépéseket látta az úton). Ezeket az app puszta megnyitáskor is írja.
  A többi tizenegy kulcsra nincs kivétel: ha a rendes váltás közben bármelyikük egyetlen értéke változna, a készlet saját próbája (`mérő`) elbukna.
- Ha a tároló nem olvasható vissza, az is hiba.
- **Nem vizsgálja**, hogy az app milyen új, a próbamentésben nem szereplő kulcsot hoz létre, és azt sem, hogy a tanulás közbeni mentés jó-e.

## Miért kell külön védelem a tesztoldalra

A fiók minden projektoldala egy webcímen osztozik (`nokedli25ttv.github.io`), ezért **közös a tárolójuk is**. Ha valaki a saját böngészőjében nyitná meg a tesztoldalt, az app a valódi HanziFlow-haladását látná és
írná, a Service Worker pedig az élő app offline tárát törölné. Ezért:

- **Emberzár:** minden oldal legelső scriptje a `navigator.webdriver` jelet nézi. Normál, nem automatizált böngészőben az app nem indul el: egy rövid szöveg látszik, és más script nem fut le.
- **Firebase nélkül:** a másolatban használhatatlan beállítás áll. A készítő megáll, ha az éles projekt azonosítója bárhol megmaradna.
- A mérő az élő oldal címén nem indul el.

🔴 **Az emberzár nem biztonsági határ.** Véletlen megnyitás ellen véd, szándékos megkerülés ellen nem: a `navigator.webdriver` értékét a böngésző mondja magáról. Automatizált böngészőben (Selenium, Playwright, Puppeteer),
illetve kézzel vagy bővítménnyel módosított böngészőben az app elindul. Ha ilyen böngészőben valódi HanziFlow-haladás van, a tesztoldal azt is eléri. Más haladásához ott sem fér hozzá, mert a tároló böngészőnként külön
van, a Firebase-beállítás pedig használhatatlan. Ezért a tesztoldal címét ne add tovább, automatizált böngésződet saját profillal ne nyisd meg rajta, és a mérés után töröld a tesztrepót.

## Mi garantálja, hogy a mérő böngészője máshová nem jut ki

A mérő induláskor két valódi címet is megpróbál elérni (`www.gstatic.com`, `firestore.googleapis.com`). Ez a két próba önmagában a többi címről semmit nem mond. A garanciát az alábbi kapcsolók adják (`seal()`, `meres.js`),
és a mérő a böngésző saját naplójából ellenőrzi. A napló sem teljes, a korlátai lentebb állnak.

| Út | Mi zárja el |
|---|---|
| Minden TCP-kapcsolat: kérés, kép, betű, script, WebSocket, jelzés, Service Worker, a böngésző saját háttérkérései | `--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE <a tesztoldal gazdagépe>`: a hálózati réteg minden nevet és minden IP-címet „nem létezik"-re fordít, még kapcsolódás előtt |
| WebRTC IP-címre, UDP-n | `--force-webrtc-ip-handling-policy=disable_non_proxied_udp`. A névtiltás ezt **nem** fogja meg. Az app nem használ WebRTC-t. |
| QUIC (HTTP/3), UDP-n | `--disable-quic`. Így a böngészőnek semmire nem kell UDP-csomagot küldenie. |
| Névfeloldás | a névtiltás miatt a tesztoldal nevén kívül minden más név még a kérdés előtt elbukik |
| A gépen beállított proxy | a névtiltás a proxy nevére is érvényes. Ilyen gépen a tesztoldal sem érhető el, tehát a mérés nem igazolt. |
| A mérő Node-része | egyetlen `fetch` van benne, a tesztoldal címére; átirányítást nem követ |

**A bizonyíték a hálózati napló** (`--log-net-log`), nem a két próbacím. Minden mérő böngésző naplózza a hálózati eseményeit, a mérő pedig bezáráskor végignézi (`network()`, `meres.js`):

- Minden TCP-kapcsolatnak a tesztoldal gazdagépéhez kell tartoznia. Bármi más hiba, a címmel együtt.
- Névfeloldás csak a tesztoldal nevére indulhat. Az összekapcsolhatatlan vagy befejezetlen is hiba (lásd lent).
- A naplóban egyetlen elküldött UDP-csomag sem állhat, az 53-as portra sem. A névfeloldást az operációs rendszer végzi; ha a böngésző saját névfeloldója szólal meg, az is hiba.
- Ha egy naplóban kapcsolat van, de a tesztoldal nevének teljes feloldása nincs, a mérés nem zöld.
- Ha egyik naplóban sincs meg a gép beállított névkiszolgálója, a mérés nem zöld. Elég, ha egy böngészőében megvan.
- Ugyanazon a gazdagépen a tesztoldal mappáján kívüli lap is hiba. A névtiltás gazdagépre szól, ezért az élő HanziFlow-t önmagában nem zárná el.
- Csonka vagy olvashatatlan napló, illetve olyan, amelyben a tesztoldalhoz sincs kapcsolat, nem számít igazolásnak: ez is hiba.

**Hogyan tartoznak össze az események.** A napló minden eseménye egy forráshoz tartozik (sorszám és fajta), és egy forrás egy másikra hivatkozhat (`source_dependency`). A mérő ezeket a hivatkozásokat követi:

| Mit köt össze | Mikor fogadja el |
|---|---|
| a rendszer kérdezése (`HOST_RESOLVER_SYSTEM_TASK`, név nélkül) → a feladat (`HOST_RESOLVER_MANAGER_JOB`, itt áll a név) | a kérdés forrása maga a feladat, vagy hivatkozik rá, **és** a kérdés a feladat kezdete és vége közé esik. A rögzített Chromiumban a kettő forrása közös, de a közös sorszám önmagában nem elég, és nem is feltétel |
| a feladat ↔ a kapcsolat, amely kérte | mindkettő a másikra hivatkozik, és mindkettőnél ugyanaz a név áll |
| az IPv6-vizsgálat: kérelmező → `UDP_CLIENT_SOCKET` → `UDP_SOCKET` | lásd a következő bekezdést |

**Egyetlen megnevezett UDP-kivétel: a Chromium IPv6-vizsgálata.** Névfeloldás előtt megnézi, van-e a gépnek IPv6-útvonala: egy UDP-socketet a `[2001:4860:4860::8888]:443` címre állít, kiolvassa a saját címét, és lezárja. A cím egyezése önmagában nem
elég. A mérő csak akkor fogadja el, ha a naplóban az egész lánc megvan, pontosan ebben a sorrendben, a socketen más esemény nincs, és a kérelmező legközelebbi eseménye maga a vizsgálat eredménye
(`HOST_RESOLVER_MANAGER_IPV6_REACHABILITY_CHECK`, `cached: false`). Egy eredmény egy socketet igazol. Egyetlen csomag, más kapu, hiányzó láncszem vagy ismeretlen esemény már hiba. Ezért IPv6-os gépen a mérés akkor is piros lehet, ha
a Chromium csak másképp naplóz, mint a rögzített változat (Playwright 1.63.0).

Az app csak ezután indulhat el. Előbb egy külön böngésző próbál minden úton kiszólni (a két fenti címre, és senkihez nem tartozó, fenntartott nevekre és IP-címekre), és a naplójának is tisztának kell lennie.

### Amit a napló nem mutat

A napló (NetLog) a Chromium saját elbeszélése: amit a böngésző nem ír bele, azt a mérő sem látja. A készlet próbája ezért a rendszermag szintjén is megnézte, mit küld valójában a böngésző (lásd „A próba zárt névtere"). Az ismert hiányok:

- **Teljesen hiányzó socket.** A mérő a naplóban lévő eseményeket veti össze egymással. Ha egy UDP-socketből legalább egy esemény benne van, a hiányos sor hiba; ha egyetlen eseménye sincs, azt semmi nem jelzi. A próba ezt meg is mutatja: egy
  valódi, csomagot küldő WebRTC-socket minden eseményét elhagyva a napló hibátlannak látszik.
- **IGMP.** WebRTC használatakor a Chromium belép az mDNS csoportjába (`224.0.0.251`), és ezt a rendszermag a helyi hálózatnak bejelenti: WebRTC-használatonként **legfeljebb négy IGMP-csomag** megy a `224.0.0.22` címre (egy belépés és egy
  kilépés, mindkettő egyszer megismételve). A **zárt** böngésző is küldi, mert a mérő a kiszólási próbában WebRTC-t is indít. A csomagban csak a csoport címe áll, tartalom nem; helyi hálózatra szóló csomag, az útválasztók nem továbbítják. Sem a napló, sem a megfigyelő nem látja, csak
  a rendszermag. WebRTC-próba nélkül a zárt böngésző egyetlen csomagot sem küldött.
- **mDNS** (`224.0.0.251:5353`). WebRTC-zár nélkül a Chromium ide küld is, és ez nincs a naplójában. A zárral nem küld.
- **A DNS-csomag célcíme.** A tesztoldal nevét az operációs rendszer oldja fel, és a böngésző naplója az ő csomagját nem látja. A jelentés ezért a gépen beállított névkiszolgáló címét írja ki; azt, hogy a kérdés onnan hová jut tovább, senki
  nem ellenőrzi.
- **A WebRTC útvonalnézése.** A lezárt böngésző is a `8.8.8.8:53` és a `[2001:4860:4860::8888]:53` címre állíthat egy-egy UDP-socketet, csomag nélkül; a Chromium ezt nem írja a naplójába.

🔴 **A valódi mérés nem a zárt névtérben fut.** Nem is futhat ott, mert a GitHub Pagest el kell érnie. Rendszermag-szintű tanú ezért a valódi mérésnél nincs: ott a garancia a fenti kapcsolókból és a naplóból áll, az itt felsorolt hiányokkal együtt.
Amit a zárt névtérben a rögzített Chromiumról megmértünk (a lezárt böngésző ezen az egy IGMP-bejelentésen kívül semmit nem küld), az erős érv, de nem a valódi futás ellenőrzése.

**A valódi IPv6 nincs ellenőrizve.** A zárt névtérben nincs IPv6, a fejlesztői gép rendszermagjából pedig teljesen hiányzik. A próba IPv6-os gépet **utánoz** a valódi Chromiumnak (útvonallal és anélkül): a böngésző hívásai és naplója valódiak, a gép
válaszai nem. Az „IPv6-vizsgálat" nevű zöld sorok erről szólnak. A próba a valódi IPv6-ot minden futáskor külön, `NEM ELLENŐRIZVE` sorban írja ki.

**Ami így is nyitva marad:** a tesztoldal nevének feloldása és maga a tesztoldal. A garancia a mérő böngészőire szól; a munkafolyamat többi lépése (a Playwright telepítése, a melléklet feltöltése) a GitHub gépén rendes
hálózattal fut, és ott az app nem indul el.

## Mi változik az app fájljaiban

Az app többi fájlja betűre a valódi. Az emberzár az oldalakat módosítja, a `js`, a `css` és az `sw.js` fájlokat nem (kivétel az `auth.js` fenti beállítása).

## Lépések

Az 1. és a 3. lépést a repó gazdája végzi, a többit az ügynök is elvégezheti, külön engedéllyel.

1. **Új, üres, nyilvános repó:** `hanziflow-gyorstar-proba`. Nyilvánosnak kell lennie, mert ingyenes fiókkal csak az ilyenhez jár GitHub Pages. Csak olyan fájl kerül bele, amely most is nyilvános.
2. Készítés és az első állapot feltöltése:

   ```
   node kiadas/gyorstar/keszit.js ../gyorstar-proba
   cd ../gyorstar-proba
   git remote add origin https://github.com/<fiók>/hanziflow-gyorstar-proba.git
   git push origin regi:main
   ```
3. **A tesztrepóban** (nem a HanziFlow-ban!): Settings → Pages → Deploy from a branch → `main`, `/ (root)`. Az élő oldal is így települ, ezért a próba is ezt használja. Pár perc múlva az oldal válaszol.
4. A mérés indítása: `git push origin meres`. A tesztrepó Actions lapján látszik a napló.
5. Amikor a napló azt írja, hogy `JÖHET A VÁLTÁS: uj`: `git push origin uj:main`.
6. Amikor azt írja, hogy `JÖHET A VÁLTÁS: vissza`: `git push origin vissza:main`.
7. Az eredmény a futás összefoglalójában és a `gyorstar-meres` mellékletben áll. Piros futás = hiba, az okával együtt.
8. Utána a tesztrepó törölhető.

A három `main` nevű feltöltés a **tesztrepó** ágára megy. Force push egyik lépésben sem kell: a három állapot egymásra épülő commit. A mérés a két türelmi idő miatt legalább 40 perc.

## Amit ez sem mér

- Csak Chromium, egyetlen hálózati helyről. Safari, Firefox és valódi telefon nincs benne.
- Belépés és szinkron nem fut; ezek próbája a külön Firebase-projekt (`tesztkornyezet/README.md`).
- Az oldalakat megnyitja, de nem tanul végig kört. Ezt a kiadási ág `atmenet.js` próbája végzi, utánzott gyorstárral.

## Ismert korlát: kötőjeles adatfájlnév

A mérő a kötőjeles adatfájlokat (`course-hsk1.js`, `pinyin-words.js`) is a teljes nevükkel azonosítja, ahogy a recept. A mostani kiadási fában nincs ilyen fájl, a munkaágon viszont nyolc van. Mielőtt a védelem oda kerülne,
két további helyet javítani kell, ezek **nem** ennek a készletnek a részei:

- `kiadas/arculat.js`: a recept kötőjeles névből érvénytelen JavaScript-sort írna (`var HANZIFLOW_ID_COURSE-HSK1 = …`);
- `kiadas/oldalor.js`: az oldalőr ugyanazt a rövidítő mintát használja, mint korábban a mérő, ezért jó fájlnál is megállítaná az appot.

## A készlet saját próbája

`node kiadas/gyorstar/proba.js` (kb. három perc). Egy része külön is futtatható, például: `node kiadas/gyorstar/proba.js azonosító`. Az `elszigetelés`, a `névfeloldás` és az `IPv6` együtt fut. Linux, C-fordító (`cc`) és hálózati névtér kell hozzá; ha
bármelyik hiányzik, a próba hibával leáll.

| Rész | Mit ellenőriz |
|---|---|
| `névtér` | a zárt környezet elkészül és igazolható; harmincnégy szándékosan hibás helyzetben a próba nem indul el, és közben a gazdagép csatolásai és hálózata sem változnak; a teljes próba négy ilyen helyzetben hibával leáll; az indulás **után** létrejött gazdagépi Unix-socket nem érhető el; az io_uring nem használható; a tanú minden kimenő csomagot látott |
| `IGMP` | az egyetlen megengedett kimenő csomag szabálya (`igmp.js`): szerkesztett csomagokkal minden mező egyenként elrontva, és a rendszermag valódi, de szabálytalan csomagjaival is |
| `megfigyelő` | az `utanzat.c` minden elfogott függvénye egyenként, 86 esetben: amit feljegyzett, és amit a rendszermag látott |
| `azonosító` | a mérő névképzése a recept tényleges képletével egyezik; valódi lapon a kötőjeles fájlok jó és régi változata; a korábbi hibás mintával ugyanez elbukik |
| `elszigetelés` | név, IPv4, IPv6, WebSocket, kép, jelzés, WebRTC és beállított proxy útján sem jut ki; a napló minden szándékosan nyitva hagyott rést jelez; a rendszermag tanúja szerint a zárt böngésző a szabályos csoportbejelentésen kívül semmit nem küld, a nyitott viszont valóban küldene |
| `névfeloldás` | valódi naplóval: a tesztoldal neve rendben, külső név hiba, félbeszakadt feloldás nem igazolás. Szerkesztett valódi naplóval: a feloldás mind a 13 eseménye egyenként törölve, más forrás alá téve, onnantól levágva; kérdés feladat nélkül, lezárt vagy nem létező feladattal; a próbálkozás a kérdésen kívül, hibás vagy megkettőzött záró és kezdő esemény; külső DNS-cím; olvashatatlan sor. Mérés közben egyetlen böngésző ilyen találata is pirosra állítja az eredményt |
| `IPv6` | valódi naplóval, utánzott IPv6-tal: a vizsgálat elfogadva; ugyanerre a címre, ugyanazon a socketen **ténylegesen küldött** csomag hiba (a Chromium QUIC-kel küldi, a megfigyelő ugyanannyit számol, mint a napló). Szerkesztett valódi naplóval: küldés a vizsgálat saját socketjén, a lezárása után, ismeretlen és más fajtájú forráson; a lánc minden eseménye egyenként törölve, áthelyezve, levágva; csak az egyik socket zárul későn; nem létező kliensre hivatkozó socket; más kapu; lánc nélküli cím |
| `mentés` | a próbamentés minden értéke egyenként elrontva és törölve: mindet jelzi; öt eset böngészőben is, ahol az app egyetlen értéket ront el, vagy a tároló nem olvasható |
| `emberzár` | mindkét változat minden oldalán normál böngészőben semmi nem fut, a tároló betűre változatlan |
| `mérő` | a rendes váltást elfogadja, a szándékosan elrontottat jelzi |
| `látogató` | a kiszolgáló mindenütt az újat adja, de az egyik látogató régi vagy ismeretlen fájlt kap: ezt is jelzi |

A GitHub Pagest itt utánozzuk, ezért ez a valódi próbát nem váltja ki.

### A próba zárt névtere

Minden böngésző egy külön hálózati névtérben fut. A zárást a **rendszermag** adja (`nevter.c`), nem a böngésző kapcsolói és nem az `utanzat.c`.

**Amit garantál**

- A névtérben két hálózati eszköz van: a helyi hurok (`lo`) és a `tanu0`. A gazdagép hálózati kártyája, útvonalai, figyelő kapui és névkiszolgálója nem érhető el.
- Az IP-hálózat egyetlen kifelé vezető útja a `tanu0`. Az ide küldött csomagot a rendszermag a tanúnak adja át, amely feljegyzi és eldobja. Továbbító kód nincs benne. Ezt a csomagot bármilyen program, bármilyen módon küldte: a közvetlen rendszerhívás is ide jut.
- Ami nem IP, azt a rendszermag szűrője (seccomp) zárja el. Bent csak IPv4-, IPv6- és netlink-socket nyitható; más család (például a virtuális gép és a gazdája közti vsock) nem.
- **A gazdagép egyetlen Unix-socketje sem érhető el, akkor sem, ha az csak az indulás után jött létre.** Ez nem a socketek listáján múlik: bent egyáltalán nem nyitható Unix-socket. Egyedül összekapcsolt pár készíthető (`socketpair`, `SOCK_STREAM` vagy
  `SOCK_SEQPACKET`), mert a böngésző folyamatai ezen beszélnek egymással; az ilyen pár máshová nem irányítható. A `SOCK_DGRAM` pár igen, ezért az is tiltott.
- **Az io_uring nem használható.** Mindhárom hívása (`io_uring_setup`, `io_uring_enter`, `io_uring_register`) tiltott, mert a gyűrűn át nyitott socketet a szűrő nem látná. Sem a Chromium, sem a node nem igényli; a node nélküle a szokásos módon vár.
- Saját `/run`, `/proc`, `resolv.conf`, `hosts` és `nsswitch.conf` van; a gazdagép indításkor nyitott, fájlként látszó Unix-socketjei második védelemként le is vannak takarva. Örökölt hálózati leíró nem marad nyitva, és a kimenet sem lehet máshová irányítható socket.
- A bent futó programnak nincs rendszergazdai joga (`NET_ADMIN`, `NET_RAW`, `SYS_ADMIN`, `SYS_PTRACE` és társai), és újat sem szerezhet, ezért a hálózatot nem állíthatja át (a `/proc/sys` is csak olvasható), és a gazdagép névterébe nem léphet vissza.
- **Hibánál leáll.** Ha egy lépés nem sikerül, a parancs el sem indul. A bent futó próba ráadásul a készítő szavát sem fogadja el: a fentieket maga kérdezi meg a rendszermagtól, minden tiltott hívást ténylegesen megkísérel (`zaras-proba.c`), kipróbálja, hogy a tanú megkapja-e a jelét és a névkérdését, és hogy a
  gazdagép figyelő kapui elérhetetlenek-e. Ha bármelyik nem teljesül, kivétellel leáll, mielőtt egyetlen böngésző elindulna. Névtér nélkül futó ág, kapcsoló vagy környezeti változó nincs.

**Hogyan igazoljuk a két tiltást.** Mindkettőhöz kontroll tartozik: ugyanaz a próba egy szándékosan nyitva hagyott névtérben valóban eléri a gazdagépet. A gazdagépi program csak akkor hoz létre socketeket, amikor a bent futó kliens már jelentkezett, tehát
biztosan a felmérés után; az egyiket olyan helyen, ahol előtte egy már letakart socket állt. Ha egy gépen az io_uring eleve nem használható (sok konténerben ilyen), a kontroll nem végezhető el: a próba ekkor a tiltást nem sikeresnek írja ki, hanem
`NEM ELLENŐRIZVE` sorban jelzi. A tiltás maga ilyenkor is megvan: az igazolás csak a saját szűrőnk válaszát (`EACCES`) fogadja el.

**Az egyetlen megengedett csomag** a WebRTC miatti csoportbejelentés (`igmp.js`). A tanú a teljes IGMP-csomagot feljegyzi, és a szabály minden bájtját ellenőrzi: IGMPv3-jelentés, a névtér saját címéről (`10.77.0.2`) a `224.0.0.22` címre, 1-es TTL-lel, pontosan
egy csoportrekorddal, amely be- vagy kilépés a `224.0.0.251` csoportból, forráslista, kiegészítő adat és maradék bájt nélkül, helyes ellenőrzőösszegekkel. Mennyiség: WebRTC-használatonként legfeljebb két belépés és két kilépés; ahol nem volt WebRTC, ott
egy sem. Az egyetlen zárt böngészőnél ez böngészőnkénti korlát. Ahol több böngésző fut egyszerre, ott a használatok számával szorzott közös korlát, mert a csomagban nem áll, melyik böngésző miatt ment ki.

**A végén mérleg:** a rendszermag számlálója szerint elküldött csomagok száma egyezik a tanú naplójával, és egy sem veszett el.

**Amit nem garantál**

- Nem virtuális gép: a rendszermag és a fájlrendszer közös a gazdagéppel. Rendszermaghiba ellen, vagy egy olyan gazdagépi program ellen, amely fájlokon át szándékosan együttműködne, nem véd. Ilyen út a közös mappába tett nevesített cső (FIFO) is: ehhez a gazdagépen valakinek olvasnia kell.
- A szűrő csak a fenti hívásokat tiltja; nem általános hívásszűrő. Az x32 hívásrendet is elutasítja, de ezt csak olyan gépen lehetne bizonyítani, amelynek a rendszermagja ismeri; a fejlesztői gépé nem ilyen.
- Csak IPv4-et mér. Ha a gép rendszermagjában van IPv6, azt a névtérben kikapcsolja.
- A próba anyagának elkészítése (`keszit.js`: a recept git-műveletei) és a hibás készítők kipróbálása a névtéren **kívül** fut, mert a névtérből új névtér nem nyitható, a git aláírása pedig hálózatot kérhet. Böngésző ekkor nem indul. A hibás készítőkkel indított
  igazolás csak olvas: jelet csak akkor küld, ha előtte minden feltétel teljesült.
- A valódi mérés (`meres.js`) nem ebben fut (lásd fent).
- Nem rendszergazdaként a `/dev/net/tun` írásához jog kell; ha nincs, a próba leáll.

### A megfigyelő és a hiányosságai

Az `utanzat.c` (LD_PRELOAD) két dolgot tesz: feljegyzi a böngésző libc-hívásait, és IPv6-os gépet, illetve névfeloldást utánoz neki. **Nem biztonsági határ, és valódi forgalmat nem tart vissza**; egyedül az utánzott IPv6-socketre írt adatot nyeli el, mert nincs mögötte valódi
IPv6. A Chromium naplójának második, független forrása.

- **Látja:** `connect`, `send`, `sendto`, `sendmsg`, `sendmmsg` (minden üzenetet külön, a saját címzettjével), `write`, `writev`, `pwritev2`, `sendfile`, `splice`; a másolt (`dup`, `dup2`, `dup3`, `fcntl`), az örökölt és a más folyamatnak átadott socketen is;
  névfeloldásnál a `getaddrinfo`, `getaddrinfo_a`, `gethostby…`, `getnameinfo` és `res_…` hívásokat.
- **Nem látja:** a közvetlen rendszerhívást, a libc saját belső küldését (stdio, a névfeloldó DNS-csomagja), és azt a folyamatot, amelybe nem töltődik be. Az io_uringot sem látná, de az a névtérben nem használható. Az első kettőt a próba meg is mutatja: a rendszermag tanúja látja a csomagot, a megfigyelő nem.
- A korábbi változat (`c64895d`) ennél többet hagyott ki, pedig a leírás csak a közvetlen rendszerhívást nevezte meg: a `sendmmsg` első címzettje utáni üzeneteket, a `writev`, `sendfile`, `dup` és átadás utáni küldést és a `getaddrinfo`-n kívüli névfeloldást;
  `dup2` és `close_range` után pedig egy fájlba írt adatot is elnyelhetett.

### A próba próbája: visszarontás

`node kiadas/gyorstar/visszarontas.js` (kb. két perc; a `typescript` csomag is kell hozzá). Ez is a zárt névtérben fut.

- **`mérő`**: a `meres.js` hálózati részének minden feltételét gépileg, válogatás nélkül elrontja (305 elrontás), és megnézi, jelzi-e a próba. Az összehasonlítási alap (`visszarontas-alap.json`) a `c64895d` állapota: 234 jelzett, 12 bizonyítottan hiányzó próba,
  59 bizonytalan. A 12 eset mindegyikéhez saját negatív próba tartozik, és a készlet azt is megköveteli, hogy az adott elrontást éppen az jelezze.
- **A bizonytalan eset nem megoldott eset.** Ezeknél az elrontott mérő minden próbán ugyanazt adja, mint az ép, és nincs igazolva, hogy a különbség számít-e. A jelentés tételesen felsorolja őket. Most 55 van belőlük; négyet az új próbák már jeleznek.
- **`igmp`**: az `igmp.js` szabályainak mind a 97 elrontását jeleznie kell valamelyik szerkesztett csomagnak. Itt nincs bizonytalan eset.
- **`megfigyelő`**: az `utanzat.c` mind a 44 elfogott függvényét egyenként kiveszi; a próbának mindegyiket észre kell vennie.

A zöld eredmény tehát ennyit jelent: nincs visszaesés, és a 12 ismert hiány pótolva van. Azt nem, hogy a mérő minden feltétele igazolt.
