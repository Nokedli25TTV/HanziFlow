# Az új arculat külön kiadása: leválasztási terv

> User-kérés, 2026-12-25. Állapot: **terv, felépített és tesztelt próbaváltozattal.** Kiadási ág a GitHubon nincs, a `main` és a GitHub Pages érintetlen.
> Merge, Pages-átállítás és éles kiadás csak külön jóváhagyással.

## 1. Cél és határ

Az új arculat, navigáció, kezdőlap, leckeoldal és a többi átrendezett oldal a teljes 2.0 előtt, külön kiadható legyen úgy, hogy a még nem jóváhagyott szinkron, adattörlés és szókincsmodul
semmilyen formában ne kerüljön élesbe. A teljes 2.0 feltétele változatlan: Firebase-tesztprojekt, valódi két eszközös próba, telefonos ellenőrzés.

**A lényeg: szétválasztható.** Az utolsó nagy arculati commit (`9ce2b19`) megelőzi az első szinkronmódosítást (`9e25c13`). Addig egyetlen kiveendő rész van, a szókincsmodul.

## 2. Mi kerül bele

| Rész | Forrás | Megjegyzés |
|---|---|---|
| HSK 6, 9–20. lecke, modulanyag, próbavizsga, témazárók | `24fba17`…`2079ad3` | **új tananyag, nem arculat**: külön értékelendő (7. pont, 3. lépés). Az arculat commitjai erre épülnek; 99 → 111 adatelem, 353 → 400 lépés |
| Tokenek, betű, ikonok, navigáció, kezdőlap, `pages/path.html`, állapotjelek, leckeoldal | `e39f76e`…`e6c8c48` | idáig a munkaág commitjai **változatlanul**, ugyanazzal az azonosítóval |
| Gyakorló modulok, körök, dolgozatok, próbavizsga, statisztika, belépő oldalak kinézete | `1a34f6d`…`9ce2b19` | a szókincsmodul nélkül |
| Offline mód javításai, 320 px-es telefon, fejlesztői mappák kizárása | `b8a80b5`, `628d64c`, `d046595` | csak a felületi részük |
| Jóváhagyott fordításjavítások (hibajegyzék 17–21. sor, 以上) | `7cfeec0`, `4b5bda3`, `d7a405d` | egyetlen `course.js`-re átvezetve |
| Védelem a kevert gyorstár ellen | **új**, lásd 5. pont | a munkaágon még nincs meg |

## 3. Mi marad ki

| Rész | Commit | Miért |
|---|---|---|
| Szókincsmodul (FSRS, Szókincs oldal, kezdőlapi és statisztikai kártyái) | `2e2191b`, `ade0231`, `12dd1cd`, `d7a405d` adatai | saját felhő-dokumentumba ír; valódi próbája nincs |
| Új szinkron és javításai | `9e25c13`, `b91ea8b` | nincs jóváhagyva |
| Adattörlés, lapzár, régi lap kezelése | `987a43f`…`9bc3ea2` | nincs jóváhagyva |
| Ma esedékes, várható ismétlések, nehéz szavak | `3d544e5`, `ae9cf05`, `3b2cbe9`, `6d4eca8` | a szókincsmodulra épülnek |
| Jelszó-visszaállítás | `2cf8067` | az `auth.js`-t módosítaná; valódi levél még nem ment ki |
| Tananyag szintenkénti betöltése | `fb55289` | teljesítmény, nem arculat; a leckeoldal addig is a mostanihoz hasonlóan, egy fájlból tölt (tömörítve 0,54 → 0,64 MB) |
| Hiányos ismétlésbejegyzés kezelése | `39fb660` | a mentő kódot érinti; itt a cél az, hogy az betűre változatlan legyen |

**Ami emiatt az élő oldalon megmarad:** a `main` régi szinkronjának ismert adatvesztési hibája (`docs/hanziflow-2.md`, „Kiadási sorrend"). A felületi kiadás ezen nem javít és nem ront: ugyanaz a fájl fut tovább.

## 4. Hogyan készül

`node kiadas/arculat.js <új mappa>` — egy távoli nélküli másolatban felépíti az ágat: a `main`-ből indul, `e6c8c48`-ig előreteker, majd hat commitot tesz rá (négy a kiadás maga, az ötödik az első GitHub-futás utáni javítás, a hatodik az oldalőr). Csak rögzített commitokból és a `kiadas/` fájljaiból dolgozik,
ezért bármikor ugyanazt a fát adja: a feltöltött változatétól eltérő fánál megáll. Újabb módosítás ezért új, hetedik lépés. Minden szövegcsere pontosan egy helyre illik, különben megáll. A repóhoz nem nyúl, feltölteni nem tud.

A sima `cherry-pick` nem járható: a kipróbált 12 commit mind ütközött, mert az arculat és a szókincs szomszédos sorokban áll.

### Kapuk (a kiadási ág tesztcsomagjának részei)

- `tests/data/hatar.js`: a `js/sync.js` és a `js/auth.js` betűre a `main`-é; a szókincs, az adattörlés és az új szinkron neve egyetlen fájlban sem szerepel; az app csak a kiadott szinkronban létező hívást használja; nincs új
  tárolási kulcs (egy kivétel: `hanziflow_lesson_seen_v1`, az elolvasott lapok, csak az eszközön); a haladást mentő 14 függvény szövege azonos; egyetlen kiadott lecke kérdéssora sem rendeződött át; az oldalőr minden oldalon az első script.
- `tests/regression/atmenet.js`: a `main` **valódi** kódjával és Service Workerével indul (6. pont).
- `tests/self/kiadas-hibak.js`: 33 szándékos hiba; a kapuknak mindet jelezniük kell.

## 5. Talált kiadási kockázat: kevert gyorstár

A GitHub Pages a fájlokat pár percig a böngésző gyorstárában hagyja (szokásos beállítása 10 perc; az élő címen innen nem mérhető). A `main` és az új változat oldalai annyira eltérnek, hogy a kettő keveréke hibás:
régi oldal + új script esetén a leckeoldal, a dolgozat és a próbavizsga leáll; új oldal + régi script esetén ugyanez a három. Régi oldal + régi script új adatfájlokkal hibátlan.

**Védelem:**

- Az új oldalak a saját változatú fájljaikat kérik (`?v=65`), és az új Service Worker minden saját fájlt visszaellenőriztet.
- **Változatőr** (`kiadas/valtozator.js`, az `app.js` legelső utasítása): ha az oldal és az `app.js` változata eltér, az app **semmilyen körülmények között nem indul el**. A fájl megáll, és a belépés meg a szinkron sem indul.
- A lap egyszer magától újratölt. Ha ez nem segít, vagy a `sessionStorage` nem használható, kézi újratöltést kérő üzenet marad; az őr döntése nem függ a tárolótól.

Az első változat őre hibás volt (a user találta, 2026-12-25): ha másodszor is a régi oldal jött, vagy a `sessionStorage` nem volt elérhető, mégis elindította az appot. Ráadásul az `app.js` végén állt, ezért a menü, a belépés
és a szinkron az ilyen lapon is elindult. A próbák azóta ezt a régi őrt is visszateszik szándékos hibaként, és jelzik.

**Amit az őr nem tud: új oldal + a `main` régi `app.js`-e.** A kiadott fájlba utólag semmi nem kerülhet. Ez a párosítás akkor állhat elő, ha a tárhely a `?v=65` címre a régi fájlt adja (például a kiadás vagy egy visszaállítás
utáni percekben). Megmérve a `main` valódi `app.js`-ével, 16 címen (2026-12-25):

- **Hibás:** a leckeoldal nem indul el, a dolgozat és a próbavizsga az indításkor leáll. A többi oldal a régi appal működik.
- **Adat nem sérül:** a leálló dolgozat egyetlen kulcsot sem ír, a régi appal ilyenkor befejezett kör megmarad, és az új app változatlanul olvassa.
- **Zárható:** az új oldalak fejlécébe kerülő őr a régi `app.js`-t az első utasításánál megállítja (ez a `main` mind a 16 kiadott `app.js`-ében ugyanaz), a belépést és a szinkront pedig csak a helyes `app.js` után engedi elindulni.
  **Elkészült és feltöltve** (`kiadas/oldalor.js`, a user engedélyével, 2026-12-25; feladat: L-09). A munkaág alkalmazáskódjába nem került be, a teljes 2.0-hoz az L-07 hozza át.
  A hatcommitos változat fája `15b37b37127dae8c5fdbaab9e0116533e4ab7125` (két építésből azonos), a helyi teljes tesztje 510 175 ellenőrzés, 0 hiba. A 872f4aff fához képest 19 fájl tér el: a 14 oldal fejléce és 5 tesztfájl;
  a `js/`, a `css/` és az `sw.js` nem változott.
- **Mellékes megfigyelés:** erősen túlterhelt gépen, ha a lapváltás pont a Service Worker cseréjének pillanatába esik, a lap ritkán nem tölt be (a `main` mostani változatával is: 672-ből 9). Új lapon rögtön jó. Csak a teszt
  kéréselfogása mellett láttuk; valódi oldalon nem mértük.
- **Nem az `app.js`, hanem egy adatfájl a régi** (megmérve, 16 címen): mentett adat nem változik, tanulás közben sem vész el semmi, HSK 6-os haladással sem. Két látható hiba van: régi `core.js`-sel a Statisztika üres, régi `course.js`-sel
  az új leckéknél „még nem készült el” áll. Újratöltésre megszűnik. **A `core.js`-re és a `course.js`-re nincs verzióvédelem**, a kiadás előtt kell (feladat: L-13).

A teljes 2.0-hoz ugyanez a védelem kell (feladat: L-07). A gyorstár szerepét a teszt utánozza, valódi GitHub Pagesen nem próbáltuk (feladat: L-14).

## 6. Átmenet, visszaállítás, két változat együtt

Mind a `main` valódi kódjával, hamis felhővel próbálva:

| Helyzet | Eredmény |
|---|---|
| Frissítés a régi Service Worker alól, minden oldal megnyitva | a régi mentés betűre azonos, a haladás látszik, a NihonCore tára megmarad |
| Visszaállítás a `main`-re az új változattal tanulás után | minden új kör, lépés és ismétlés megmarad, a régi app folytatja |
| Régi és új lap egyszerre nyitva | egyik lap köre sem vész el |
| Egy fiók, egyik eszköz régi, másik új | a felhő alakja nem változik, mindkét irányban átjön a haladás |
| Később a teljes 2.0 a felületi változatról | a régi lap próbái (`regi-lap.js`) ezzel a változattal is sikeresek |

**Visszaállítás élesben:** visszavonó commit a `main`-re, és közben a `CACHE_VERSION` léptetése egy új értékre (nem vissza `v57`-re). Force push nem kell.

## 7. Lépések és jóváhagyási pontok

1. ✔ Terv és próbaváltozat, a kapukkal és a teljes tesztcsomaggal: 485 486 ellenőrzés, 0 hiba (2026-12-25). A fa ujjlenyomata `175167ff` (`git rev-parse HEAD^{tree}`; a változatőr
   javítása előtt `afa9c02f` volt, a kettő csak az `app.js`-ben és a három kapuban tér el); a feltöltött ágénak is ennek kell lennie,
   hacsak közben szándékos módosítás nem történt.
2. ✔ **Kiadási ág** (a user engedélyével, 2026-12-25): `claude/kiadas-arculat`, commit `fb17fda`, fa `175167ff`; a `main` előtt 47 committal, lemaradás nincs. Az engedély csak az ágra és a tesztjeire szól: PR, merge és éles kiadás nem.
   - **Az első GitHub-futás piros** (`51725733046`, 4 feladatból 3 sikeres): a HSK 6 szintzáró egyik sorsolt kérdése telefonon kilógott. Valódi, régi hiba: a pinyinből hiányoztak a szóközök (`l105`, 15. kérdés), ezért a mondat nem
     tört sorba. A munkaágon javítva (`ee94d53`), és a próba azóta mind a hat szint minden kérdését végigméri.
   - ✔ **Ötödik commit** (a user engedélyével, 2026-12-25): `3f733cb`, szülője a változatlan `fb17fda`, fája `872f4aff9913c8fc43ff715d393f2246d01429a3`, a helyben tesztelttel azonos. Három fájl változott (`style.css`, `course.js`,
     `paper.js`). GitHub-futás `51733703333`: zöld.
   - ✔ **Hatodik commit** (a user engedélyével, 2026-12-25): `d0b1f9c`, szülője a változatlan `3f733cb`, fája `15b37b37127dae8c5fdbaab9e0116533e4ab7125`, a helyben tesztelttel azonos. 19 fájl változott: a 14 oldal fejléce és
     5 tesztfájl. GitHub-futás `51753076123`: zöld. Az ág a `main` előtt 49 committal, lemaradás nincs.
3. A user átnézi a változatot. Ez nem a teljes 2.0 telefonos próbája: hangot és szinkront nem dönt el. **Két külön kérdés:** (a) az új felület, (b) a 12 új HSK 6-os lecke mint tananyag. Az utóbbit anyanyelvi lektor nem
   látta; a géppel ellenőrzött pinyin és szerkezet ezt nem pótolja. Az (a) elfogadása nem jelenti a (b) elfogadását.
   - **Számítógépen:** az ág letöltése ZIP-ben, majd az `index.html` megnyitása (kipróbálva, hét oldal hibátlanul nyílik); a böngésző keskenyre húzva a telefonos elrendezést mutatja. 🔴 Itt **ne lépj be**: ez a változat
     az éles Firebase-projektre mutat, és a valódi fiók adatait módosítaná.
   - **Telefonon:** az ág feltöltése nem ad megnyitható címet, a Pages pedig nem állítható át. Külön https-es tesztcím kell, például a Firebase-tesztprojekt tárhelye (`tesztkornyezet/README.md`, 1. lépés); a készítő ma csak
     a munkaág változatát tudja feltölteni, ehhez kis bővítés szükséges. A user dönt: megvárja-e ezt, vagy a merge-höz elég a számítógépes átnézés.
4. 🔑 **Külön jóváhagyás a merge-höz.** Az ág **ettől még nem kiadásra kész** (user, 2026-12-25). Előtte: védelem a régi `core.js` és `course.js` ellen (L-13) és a valódi GitHub Pages gyorstár próbája (L-14). A 12 új lecke
   külön értékelése (L-10) ✔ kész: a user 2027-01-02-án elfogadta, 19 javítással; anyanyelvi lektor nem látta. A Firebase-tesztprojekt és a két eszközös próba is hátravan. Csak ekkor: PR a `main`-re, zöld futás, merge. A Pages forrása marad a `main`.
5. Ellenőrzés az élő oldalon: régi mentéssel minden lecke és jegy megvan; belépés és szinkron működik; a `/tests/`, `/docs/`, `/lektoralas/` cím nem létezik; telepített app frissül.
6. Visszavezetés a munkaágba: `git merge -s ours origin/main`, majd annak ellenőrzése, hogy a fa nem változott. Kipróbálva: a teljes 2.0 így ütközés nélkül mehet a `main`-re. E nélkül 25 fájl ütközne.
   Ezután a `tests/lib/old-app.js` a felületi kiadást is ismerje mint régi változatot (feladat: L-06).

A kiadás után a felületet a munkaágon javítjuk tovább; ha az élő oldalon sürgős javítás kell, az a `main`-ről induló külön ágon készül, és ugyanígy visszakerül.

## 8. Döntések

| Kérdés | Javaslat | A próbaváltozatban |
|---|---|---|
| A HSK 6 hátralévő 12 leckéje bekerüljön? | a user szerint elfogadható irány (2026-12-25), de új tananyagként, külön értékelve. Anyanyelvi lektor nem látta | benne van |
| Jóváhagyott fordításjavítások, offline-javítások? | igen | benne van |
| Jelszó-visszaállítás? | nem: az `auth.js` maradjon azonos a kiadottal | nincs benne |
| Szókincsmodul felhő nélkül, csak helyben? | nem: később a felhős változattal össze kellene fésülni | nincs benne |

Az ÁSZF és az adatvédelmi nyilatkozat hiánya ugyanaz, mint a mostani élő oldalon; a felületi kiadás nem változtat rajta.
