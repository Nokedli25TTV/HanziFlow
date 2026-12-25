# HanziFlow 2.0 — szakaszterv

Új külső, komoly szókincstanulás, a mostani tananyag és minden funkció megtartásával.
Arculatterv (vászon, a user fiókjában): https://claude.ai/artifact/AUxn9RNsZCwAyjhY2tdD9x

**Állapot (2026-12-24):** minden tervezett fejlesztés kész a munkaágon; a kiadás előtt a lenti kézi próbák vannak hátra.
A „Kék porcelán" arculatot a user elfogadta, a vázlat kezdőlapjával és navigációjával együtt.

| Szakasz | Állapot |
|---|---|
| 1. Lezárás | a gépi tesztek kész; hang, belépés, szinkron kézi próbája hátravan |
| 2. Arculat | kész: tokenek, betű, gombok, kártyák, önálló sötét téma |
| 3. Kezdőlap és navigáció | kész: oldalsáv, lebegő alsó sáv, `pages/path.html`, ötblokkos kezdőlap |
| 4. Meglévő oldalak | a leckeoldal kész (áttekintés, párbeszéd, nyelvtan, szavak, olvasás, körök); az öt gyakorló modul kész (közös fejléc, indító, visszajelzés, összesítő); a dolgozatok és a próbavizsga kész (közös vizsgakeret, áttekintő, eredmény, átnézés); a statisztika és a két belépő oldal kész |
| 5. Szókincs és FSRS | kész: `pages/vocab.html`, saját napi ismétlés, felhő-összefésülés, minden kártyán példamondat; hátravan az éles szinkronpróba |
| 6. Ismétlés, statisztika, szinkron | kész: statisztika (várható ismétlések, nehéz szavak), szinkron, közös „Ma esedékes" |
| 7. Teljes ellenőrzés | a gépi része kész; a valódi eszközös próbák hátravannak |
| 10. Automatikus tesztek és offline | kész; telepítés valódi telefonon hátravan |
| 11. Tananyag szintenként | kész |
| 12. Ma esedékes | kész |

**Amit a kiadás előtt csak a user végezhet el:** külön Firebase-tesztprojekt és https-es tesztcím · kétgépes szinkronpróba és valódi jelszó-visszaállító levél (`docs/szinkron-proba.md`) · hang valódi telefonon ·
ÁSZF és adatvédelmi nyilatkozat.

## Keretek (user-döntés, 2026-12-23)

- A munka a jelenlegi munkaágon folyik, a `main` nem módosul. A külső lektorálást nem indítjuk újra.
- Meglévő funkció, tananyag, dolgozat és haladás nem veszhet el; a vizuális átalakítás nem írhat felül tanulói adatot.
- A mobil önálló nézet, nem a kicsinyített asztali.
- Ugyanaz a kártya, gomb, fejléc és navigáció minden oldalon.
- Nincs fölösleges betöltés.
- A szókincsmodul már az új arculattal készül, a régi felületbe nem építjük be.

## Felmérés: amire a terv épül

| Mérés | Érték | Következmény |
|---|---|---|
| Szó (írásalak) a leckékben | 1611 (HSK 1–6: 212 · 198 · 277 · 293 · 320 · 311) | ez a szókincsmodul induló készlete |
| Kártya (tanulható jelentés vagy olvasat) | 1619 (212 · 198 · 284 · 294 · 320 · 311) | nyolc szónak két kártyája van; az app számlálói kártyát számolnak |
| Kártya példamondattal | mind az 1619 (1492 a szó leckéiből, 32 az app más mondata, 95 saját mondat); a mondatlista 1275 soros, mert egy leckemondat több kártyán is állhat | a 32 és a 95 a user jóváhagyásával (2026-12-23, 2026-12-24): `szokincs/mondat-nelkul.md`, `szokincs/sajat-mondatok.md`; anyanyelvi beszélő nem ellenőrizte őket |
| Szólista mérete önállóan | kb. 71 KB | a szókincshez nem kell a teljes tananyag |
| `course.js` (a bontás előtt) | 2,4 MB (tömörítve 621 KB) | minden lecke megnyitása az összes leckét betöltötte; szintenként szétbontva (11. szakasz) |
| Felhő-dokumentum korlátja | 1 MiB | a teljes szókincs állapota kb. 215 KB: a szókincsnek saját dokumentum kell |
| Mostani betű (Figtree) | hiányzik belőle: ǐ ǒ ǔ ǖ ǘ ǚ ǜ | ma ezek másik betűvel jelennek meg; az Onest mindet tudja |

A hivatalos HSK 1–6 lista a régi rendszerben kb. 5000 szó. Az 1611 szó tehát a leckék szókincse, nem a teljes HSK-lista;
a felületen ezt így is kell kiírni.

## Szakaszok

### 1. A jelenlegi változat lezárása
- Kész: a teljes tesztcsomag hibátlan (`2079ad3`).
- Hátravan, csak kézzel ellenőrizhető: hang valódi telefonon, belépés és szinkron két eszközön, telepítés a kezdőképernyőre.

### 2. Arculat és elemkészlet
- A tokenek (`css/style.css` `:root`) cseréje; a nevek maradnak, így az oldalak nem törnek el.
- Közös elemek: fejléc, oldalsáv, alsó sáv, gomb, kártya, címke, haladássáv, kérdéskártya, visszajelzés, táblázat; világos és sötét.
- Kész, ha: minden elem egy próbaoldalon mindkét témában látszik, a szövegkontraszt legalább 4,5:1.

### 3. Kezdőlap és navigáció
- Asztali oldalsáv (1024 px-től): Kezdőlap · Tanulási út · Gyakorlás · Vizsgák · Statisztika · Fiók. Alatta lebegő sáv: Kezdőlap · Út · Gyakorlás · Statisztika · Fiók.
  Az 5. szakasszal kerül be a Szókincs; a lebegő sávban a Statisztika helyére (az a kezdőlapról és a sorozat-jelzőről nyílik).
- Kezdőlap: folytatás, mai ismétlés, mai cél, szókincs szintenként, tanulási sorozat. A szószám az elvégzett leckék új szavaiból jön; az 5. szakasz után a szavankénti állapotból. A tanulási út saját oldalt kap; a régi `index.html#path` cím is odavisz.
- A Szókincs menüpont csak az 5. szakasszal együtt jelenik meg (addig nem vezethet üres oldalra).

### Kiadási sorrend (user-döntés, 2026-12-23)

1. Fejlesztés és böngészős tesztelés a munkaágon.
2. Külön tesztkörnyezetben a Firebase-szabályok és a kétgépes szinkron ellenőrzése (`tesztkornyezet/README.md`, `docs/szinkron-proba.md`).
3. A kis kijelzőn takart indítógomb javítása — **kész** (`tests/regression/start-button.js`).
4. Valódi telefonon: hang, telepítés, offline leckék és ismétlés (`docs/telefonos-proba.md`).
5. ÁSZF és adatvédelmi nyilatkozat, majd jogi ellenőrzés (alapanyag: `docs/adatkezeles-tenyek.md`; user-döntés, 2026-12-24).
6. Csak ezután, a user külön jóváhagyásával, `main` merge és éles kiadás. **Előbb a kipróbált Firestore-szabályok, utána az app** (`docs/adattorles-terv.md`, 11. pont): fordítva az új változat nem tudna szinkronizálni. A GitHub Pages forrását a fejlesztői ágra átállítani tilos.

**Külön felületi kiadás** (user-döntés, 2026-12-25): az új arculat a fenti próbák előtt, külön ágon is kiadható, ha a szinkron, az adattörlés és a szókincsmodul nem kerül bele. Terv, kapuk, jóváhagyási
pontok: `docs/arculat-kiadas-terv.md`. A teljes 2.0-ra a fenti sorrend változatlanul érvényes. Merge, Pages-átállítás és éles kiadás mindkettőnél csak külön jóváhagyással.

**Kiadás utáni ellenőrzőlista az élő oldalon** (user-kérés, 2026-12-23):

- [ ] Vizsgából és dolgozatból kilépve a részeredmény bekerül az előzményekbe. A javítás csak a munkaágon van (`331048d`), a `main`-en a hiba ma is él.
- [ ] Régi mentéssel (kiadás előtt használt eszközön) minden elvégzett lecke, jegy és ismétlés megvan.
- [ ] Bejelentkezés, kijelentkezés, felhő-szinkron, jelszó-visszaállító levél.
- [ ] Belépés egy régi, több hete nem használt eszközön: a két eszköz haladása összeadódik, egyik sem tűnik el.

**Az adatvesztési hiba a szinkronban a munkaágon javítva, a `main`-en ma is él** (user-döntés, 2026-12-23). A régi `pull()` az utat, a jegyeket, a modulprofilokat és a beállításokat
egészben cserélte. Az új szinkron összefésül; a szabályok a `js/sync.js` fejében, a próba a `tests/regression/sync.js`-ben. Amit tudni kell:

- Amíg a `main` él, egy ottani eszköz a **saját** még fel nem töltött válaszait a régi hiba miatt elveszítheti; a már összefésült adatot nem tudja törölni.
- A frissítés előtti vizsgáknak, dolgozatoknak nincs azonosítójuk. Ha az eszköz korábban már szinkronizált, nem dönthető el, hogy két szám közös múlt-e: ilyenkor a nagyobb marad, nem az összegük.
  A legjobb eredmény és a jegy mindig megmarad; a „hány kérdés" szám lehet kisebb a valódinál, nagyobb soha.
- Nullázás után a régi app-változat írása az adott modulprofilban nem számít.
- A második átvizsgálás (2026-12-23) három további hibát talált és javított: megtelt tárolónál fiókváltáskor az előző fiók szókincse az új fiókba került volna; egy másik lapon közben történt
  fiókváltásnál az előző fiók haladása az új fiók itteni adatai közé íródott; a felhő méretkorlátja a helyi naplóból is levágta a legrégebbi köröket.

### 4. A meglévő oldalak
- Ismert teendők: a hatelemű szintválasztókban a HSK 6 egyedül kerül új sorba; a Tónus-tréner „Magyar" kapcsolója a többi oldalétól eltér.
- Sorrend: lecke (kész) → **5. szakasz: szókincsmodul és napi ismétlése** → gyakorló modulok (kész) → dolgozatok és próbavizsga (kész) → statisztika (kész) → belépés (kész).
- Belépés: az új oldalak ugyanazokat a hívásokat küldik, mint a régiek (`tests/regression/auth.js` a régi oldalakon is lefuttatva); a `js/auth.js` az átalakításkor nem változott.
  Jelszó-visszaállítás: kész, hamis Firebase-zel próbálva; valódi levél még nem ment ki. A levél feladóját és szövegét a Firebase-konzol adja (Authentication → Templates), a NihonCore-ral közösen.
  Hiányzik: ÁSZF és adatvédelmi nyilatkozat (az elfogadás kötelező, de a két dokumentum nem létezik).
- A kezdőlapon a „Mai leckeismétlés" és a „Mai szókincsismétlés" kártya helyén a közös „Ma esedékes" áll (12. szakasz); a leckeismétlés oldala megtartotta a nevét.
- A `course.js` szintenkénti bontása: kész (11. szakasz).
- Oldalanként külön commit; az elemek `id`-je marad, hogy a meglévő tesztek végig őrizzék a működést.

### 5. Szókincs és FSRS
- Adat: a leckékből gépileg előállított szólista (`js/data/vocab.js`); teszt ellenőrzi, hogy egyezik a leckékkel.
- A szó azonosítója az írásjegy + pinyin, nem a listabeli sorszám (长, 还, 得: két-két olvasat, 口, 站, 花, 交, 包: két-két jelentés), így 1619 kártya.
  107 szó több leckében is új szóként szerepel; mindegyikről kézi döntés van (`szokincs/dontesek.js`).
- Ütemező: FSRS négy válasszal (Újra, Nehéz, Jó, Könnyű); a nyílt `ts-fsrs` (MIT) vagy annak elve alapján írt kis saját modul. A leckekérdések mostani ismétlése (`srs_v1`) változatlan marad mellette.
- Irányok: írásjegy → jelentés, jelentés → írásjegy, hang → jelentés. Napi új szavak száma állítható.
- Egy szó akkor kerül be, ha a leckéje elkészült, vagy ha a tanuló kézzel hozzáadja.

### 6. Ismétlés, statisztika, szinkron
- Közös „Ma esedékes" sor: kész (12. szakasz).
- Statisztika (kész): csak mentett eredmény, összevont pontszám nincs; leckekérdések, szókincs, gyakorló modulok és vizsgák külön csoportban.
- Várható ismétlések (kész): 13. szakasz. Nehéz szavak listája (kész): 14. szakasz.
- A szókincs saját felhő-dokumentumban, szavanként összefésülve: két eszköz nem írhatja felül egymást.

### 7. Teljes ellenőrzés
- Telefon, tablet, asztal; világos és sötét; a teljes tesztcsomag; régi mentésből frissítés adatvesztés nélkül; betöltési idő.

### 10. GitHub Actions és offline/PWA ellenőrzés (user-kérés, 2026-12-23)
- Kész: minden feltöltéskor lefutó tesztek (`.github/workflows/tesztek.yml`), kiadás-ellenőrző (`tests/kiadas.js`), offline tesztcsomag (`tests/regression/offline.js`) öntesztekkel.
- Az offline csomag négy hibát talált, mind javítva a munkaágon (a `main`-en a kiadásig él):
  hálózat nélkül a még meg nem nyitott leckék helyett hibás kezdőlap jelent meg · a betűk és könyvtárak nem kerültek a tárba · ismeretlen címnél a kezdőlap törött hivatkozásokkal jött ·
  a „Frissítés" gomb nem töltötte újra az oldalt.
- Korlát: a kínai betűk szeletekben töltődnek, offline csak a már látott írásjegyek állnak Noto Sans SC-vel, a többi a készülék betűjével. A felolvasáshoz mindig hálózat kell.

### 11. Tananyag szintenként (user-kérés, 2026-12-24)
- A 2,4 MB-os `course.js` helyett hat fájl: `js/data/course-hsk1.js` … `course-hsk6.js` (313–479 KB, tömörítve 82–142 KB). A 110 lecke, az `l0` előkészítő és az összesen 1790 kérdés tartalma, azonosítója és sorrendje
  a bontás után betűre ugyanaz (a régi fájllal összevetve).

| Oldal | Előtte | Most |
|---|---|---|
| Lecke | mind a hat szint, 2379 KB | a lecke szintje, 313–479 KB |
| Dolgozat | 2379 KB megnyitáskor | megnyitáskor semmi, indításkor a dolgozat szintje |
| Napi leckeismétlés | 2379 KB | azok a szintek, amelyekből a kör tíz kérdése jön |
| Pinyin-tábla | 2379 KB | saját kivonat, 100 KB (`js/data/pinyin-words.js`) |

- Sikertelen letöltésnél üzenet és újrapróbálás; üres kör nem indul, a tárolt adat nem változik.
- Offline: a Service Worker telepítéskor a háttérben mind a hat szintet letölti, így hálózat nélkül minden lecke megnyílik. Ez a letöltés összesen ugyanakkora, mint korábban.
- Próba: `tests/regression/course-load.js`, `offline.js`, `tests/data/path.js`.

### 12. Ma esedékes (user-kérés, 2026-12-24)
- A kezdőlapon egy kártya: az esedékes ismétlések összege, alatta a Szókincs és a Leckekérdések sora a saját számával. Mindkét sor a saját oldalára visz, a gomb az elsőre, amelyikben van esedékes.
- A két ismétlőrendszer külön maradt: a szókincs FSRS-t használ (`vocab_v1`), a leckekérdések a saját ütemezőjüket (`srs_v1`). Az áttekintő csak olvas (`HanziFlowToday`).
- Az új szavak nem esedékesek: külön állnak („+ 10 új szó"), az összegbe nem számítanak.
- Kör végén, ha az egyik elfogyott, de a másikban van esedékes, „Tovább" gomb visz át.
- Olyan mentett kérdés, amely a tananyagban nem létezik, nem számít bele (eddig a kezdőlap beleszámolta, az ismétlő viszont nem tudta feltenni); a tárban megmarad.
- Próba: `tests/regression/today.js`.

### 13. Várható ismétlések (user-kérés, 2026-12-24)
- A Statisztika áttekintésén egy kártya: hány ismétlés vár ma és a következő hét napon, naponként. A szókincs és a leckekérdések külön oszlop; a két oszlop sávjai azonos léptékűek.
- Csak a két ismétlő már elmentett időpontjait számolja össze (`HanziFlowVocab.ahead`, `HanziFlowSRS.ahead`): minden szó és kérdés egyszer szerepel, a következő időpontjánál. Nem becslés, és ezt a kártya ki is írja.
  A később elrontott vagy felvett szavak növelhetik a számokat; ezt az app nem próbálja megjósolni.
- A lejárt ismétlés a mai naphoz tartozik. A leckekérdésnek óra szerinti időpontja is van: ami ma, de később jár le, a mai számban benne van, a „most esedékes" számban még nincs; a különbséget a kártya szövege megmondja.
- Nem számít bele: a kézzel „már tudom" jelölésű szó, a felvett, de még nem tanult szó, a tananyagban nem létező kérdés.
- Az oldal csak olvas, új adatfájlt nem tölt le. A nyitva hagyott oldal visszatéréskor frissül, így éjfél után is a mai nap áll az élen.
- Közben javítva: egy üres (sérült) szókártya-bejegyzéstől a szókincs összesítője leállt, és vele a kezdőlap meg a Statisztika is; most átlépi.
- **Hiányos mentés (a user találta hiba, javítva 2026-12-24).** A következő időpont nélküli kérdés (`{ box: 1 }`) eddig 1970 óta lejártnak, tehát ma esedékesnek számított, és a teszt is ezt várta el; a `null` bejegyzéstől a kezdőlap, a Statisztika
  és az ismétlő leállt. Most csak valódi, mentett időpont számít: a hiányos bejegyzés sehol nem esedékes és nem várható, a kérdés még nem ütemezettnek, a szó újnak számít. A tárban változatlanul megmarad, a következő válasz teljes állapotot ment
  helyette. Egy helyen dől el: `planned()` (`HanziFlowSRS`) és `seen()` (`HanziFlowVocab`). Próba: `tests/regression/today.js`, „hiányos és sérült bejegyzések".
- Próba: `tests/regression/stats.js` (rögzített órával, az őszi óraátállítás hetén; 320, 360, 820 és 1280 px-en, világos és sötét témában), önteszt: `tests/self/self-browser.js`.

### 14. Nehéz szavak listája (user-kérés, 2026-12-24)
- A Statisztika áttekintésén: a „Nehéz" állapotú szavak (legalább háromszor elfelejtve, 21 nap alatti stabilitás, nincs „már tudom" jelölés), elöl a legtöbbször elfelejtett. Tíz látszik, gombra mind.
- **Betöltés.** A lista a tanuló mentett adatából áll össze (`HanziFlowVocab.hard`): az írásjegy a szó azonosítójában, az elfelejtések száma és a következő időpont a kártyán van. A kiejtéshez és a jelentéshez kell a szólista
  (`js/data/vocab.js`, tömörítve 34 KB). Ez csak a „Kiejtés és jelentés" gombra töltődik le, egyszer; a példamondatok (88 KB) soha. Nehéz szó nélkül a kártya sem látszik. Az első nézet így felidézésre is jó.
- A pinyint az azonosítóból kiírni nem szabad: abból hiányzik a szóköz és az elválasztó jel (`Xī’ān`).
- Sikertelen letöltésnél üzenet, a lista marad, a gomb újra nyomható. A szóra koppintva a Szókincsben a szó lapja nyílik meg (`vocab.html?word=花|huā|2`).
- Próba: `tests/regression/stats.js`, önteszt: `tests/self/self-browser.js`.

### 15. Fejlesztői központ (user-kérés, 2026-12-24)
- Külön oldal az `admin/` mappában, keretrendszer nélkül; az app nem hivatkozik rá. Leírás és munkarend: `admin/README.md`. A feladatok, a kiadási ellenőrzőlista és a munkanapló ettől kezdve ott vezetett.
- Fájlból, szerver nélkül nyílik meg, ezért a négy JSON-nyilvántartásból és a git-történetből egy készítő (`admin/keszit.js`) állít elő pillanatképet; a friss commitokat és a gépi futásokat az oldal kulcs nélkül kéri le a GitHubról.
- A GitHub Pages a teljes `main` ágat kiszolgálja, ezért a `_config.yml` a fejlesztői mappákat kizárja. Helyi Jekyll-próbával ellenőrizve (az app minden fájlja változatlan); az élő címen csak a kiadás után ellenőrizhető.
- Próba: `tests/data/admin.js`, `tests/self/admin-hibak.js`, `tests/regression/admin.js`.

## Adatvédelem az átállásnál

- A meglévő `hanziflow_*` kulcsok neve és szerkezete nem változik; az új adat új kulcsba kerül.
- Kész teszt (`tests/regression/save.js`): az átalakítás előtti változat mentésével minden oldal megnyílik, utána a szinkronizált kulcsok tartalma betűre azonos.

## Nyitott döntések

1. Szókincs köre: induláskor a leckék 1611 szava (javaslat), a teljes HSK-lista később, külön szakaszban.
