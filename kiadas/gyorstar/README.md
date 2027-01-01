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
- **Két kulcs bővülhet**, de meglévő értéke nem változhat: `lesson_pos_v1` (hol tart a leckében) és `path_seen_v1` (mely lépéseket látta az úton). Ezeket az app puszta megnyitáskor is írja. Ez mérésből jön, nem feltételezés:
  a régi és az új app 15 oldalát végignyitva a többi tizenegy kulcs betűre azonos maradt.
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
és a böngésző saját naplója igazolja.

| Út | Mi zárja el |
|---|---|
| Minden TCP-kapcsolat: kérés, kép, betű, script, WebSocket, jelzés, Service Worker, a böngésző saját háttérkérései | `--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE <a tesztoldal gazdagépe>`: a hálózati réteg minden nevet és minden IP-címet „nem létezik"-re fordít, még kapcsolódás előtt |
| WebRTC IP-címre, UDP-n | `--force-webrtc-ip-handling-policy=disable_non_proxied_udp`. A névtiltás ezt **nem** fogja meg: a mérő első változatában ez az út nyitva volt. Az app nem használ WebRTC-t, adat ezen nem ment ki. |
| QUIC (HTTP/3), UDP-n | `--disable-quic`. Így a böngészőnek semmire nem kell UDP-csomagot küldenie. |
| Névfeloldás | a névtiltás miatt a tesztoldal nevén kívül minden más név még a kérdés előtt elbukik |
| A gépen beállított proxy | a névtiltás a proxy nevére is érvényes. Ilyen gépen a tesztoldal sem érhető el, tehát a mérés el sem indul. |
| A mérő Node-része | egyetlen `fetch` van benne, a tesztoldal címére; átirányítást nem követ |

**A bizonyíték a hálózati napló** (`--log-net-log`), nem a két próbacím. Minden mérő böngésző naplózza az összes megnyitott kapcsolatát, a mérő pedig bezáráskor végignézi:

- Minden TCP-kapcsolatnak a tesztoldal gazdagépéhez kell tartoznia. Bármi más hiba, a címmel együtt.
- Névfeloldás csak a tesztoldal nevére indulhat. Más név, illetve név nélküli bejegyzés hiba.
- A böngésző egyetlen UDP-csomagot sem küldhet, az 53-as portra sem. A névfeloldást ugyanis az operációs rendszer végzi, a böngésző saját névfeloldója nem működik; ha mégis megszólal, az is hiba.
- **Egyetlen megnevezett kivétel:** a Chromium induláskor megnézi, van-e a gépnek IPv6-útvonala. Ehhez egy UDP-socketet a `[2001:4860:4860::8888]:443` címre állít, de csomagot nem küld (IPv6-os gépet utánozva megmérve; a fejlesztői
  gépen nincs IPv6). A mérő ezt megszámolja és kiírja. Ugyanez egyetlen csomaggal, vagy bármely más címre vagy kapura már hiba.
- Ha egy naplóban kapcsolat van, de a tesztoldal nevének feloldása nincs, a mérés nem zöld.
- Ha egyik naplóban sincs meg a gép beállított névkiszolgálója, a mérés nem zöld. Böngészőnként ez nem várható el: 2–8%-uk a beállítást még a naplózás indulása előtt olvassa be. Kapcsolat ugyanígy nem maradt ki: 40
  böngésző kapcsolódásait a naplótól függetlenül is figyelve mind ott volt a naplóban.
- Ugyanazon a gazdagépen a tesztoldal mappáján kívüli lap is hiba. A névtiltás gazdagépre szól, ezért az élő HanziFlow-t önmagában nem zárná el.
- Csonka vagy olvashatatlan napló, illetve olyan, amelyben a tesztoldalhoz sincs kapcsolat, nem számít igazolásnak: ez is hiba.

Az app csak ezután indulhat el. Előbb egy külön böngésző próbál minden úton kiszólni (a két fenti címre, és senkihez nem tartozó, fenntartott nevekre és IP-címekre), és a naplójának is tisztának kell lennie.

**Amit a mérő nem tud igazolni: a DNS-csomag célcímét.** A tesztoldal nevét az operációs rendszer oldja fel, és a böngésző naplója az ő csomagját nem látja. A jelentés ezért a gépen beállított névkiszolgáló címét írja ki; azt,
hogy a kérdés onnan hová jut tovább, senki nem ellenőrzi. Ami ellenőrzött: a böngésző egyetlen nevet kérdez meg, a tesztoldalét, és maga nem küld DNS-csomagot.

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

`node kiadas/gyorstar/proba.js` (kb. két perc). Egy része külön is futtatható, például: `node kiadas/gyorstar/proba.js azonosító`.

| Rész | Mit ellenőriz |
|---|---|
| `azonosító` | a mérő névképzése a recept tényleges képletével egyezik; valódi lapon a kötőjeles fájlok jó és régi változata; a korábbi hibás mintával ugyanez elbukik |
| `elszigetelés` | név, IPv4, IPv6, WebSocket, kép, jelzés és WebRTC sem jut ki; a napló minden szándékosan nyitva hagyott rést jelez |
| `névfeloldás` | (az `elszigetelés` résszel együtt fut) külső név valódi feloldása hiba; kiegészített vagy átírt valódi naplóval: külső DNS-cím, ismeretlen cél, név nélküli kérdés, a böngésző saját névfeloldója és a hiányos napló is hiba; mérés közben egyetlen böngésző ilyen találata is pirosra állítja az eredményt |
| `mentés` | a próbamentés minden értéke egyenként elrontva és törölve: mindet jelzi; öt eset böngészőben is, ahol az app egyetlen értéket ront el, vagy a tároló nem olvasható |
| `emberzár` | mindkét változat minden oldalán normál böngészőben semmi nem fut, a tároló betűre változatlan |
| `mérő` | a rendes váltást elfogadja, a szándékosan elrontottat jelzi |
| `látogató` | a kiszolgáló mindenütt az újat adja, de az egyik látogató régi vagy ismeretlen fájlt kap: ezt is jelzi |

A böngésző közben csak zárt helyi portokra és fenntartott nevekre próbálkozik, külső oldalt nem ér el. Egy eset szándékosan feloldat egy fenntartott, senkihez nem tartozó nevet (`kulso.example`), ez a kérdés a gép névkiszolgálójáig jut. A GitHub Pagest itt utánozzuk, ezért ez a valódi próbát nem váltja ki.
