# Az új arculat külön kiadása: leválasztási terv

> User-kérés, 2026-12-25. Állapot: **a kiadási ág fent van a GitHubon, csak ellenőrzésre** (`claude/kiadas-arculat`, hét commit, utolsó: `fd88e47`), és **nem kiadásra kész** (7. pont, 4. lépés). A `main` és a GitHub Pages érintetlen.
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

`node kiadas/arculat.js <új mappa>` — egy távoli nélküli másolatban felépíti az ágat: a `main`-ből indul, `e6c8c48`-ig előreteker, majd hét commitot tesz rá (négy a kiadás maga, az ötödik az első GitHub-futás utáni javítás, a hatodik az oldalőr, a hetedik az adatfájlok azonosítója). Csak rögzített commitokból és a `kiadas/` fájljaiból dolgozik,
ezért bármikor ugyanazt a fát adja: a feltöltött változatétól eltérő fánál megáll. Újabb módosítás ezért új, nyolcadik lépés. Minden szövegcsere pontosan egy helyre illik, különben megáll. A repóhoz nem nyúl, feltölteni nem tud.

A sima `cherry-pick` nem járható: a kipróbált 12 commit mind ütközött, mert az arculat és a szókincs szomszédos sorokban áll.

### Kapuk (a kiadási ág tesztcsomagjának részei)

- `tests/data/hatar.js`: a `js/sync.js` és a `js/auth.js` betűre a `main`-é; a szókincs, az adattörlés és az új szinkron neve egyetlen fájlban sem szerepel; az app csak a kiadott szinkronban létező hívást használja; nincs új
  tárolási kulcs (egy kivétel: `hanziflow_lesson_seen_v1`, az elolvasott lapok, csak az eszközön); a haladást mentő 14 függvény szövege azonos; egyetlen kiadott lecke kérdéssora sem rendeződött át; az oldalőr minden oldalon az első script;
  minden adatfájl azonosítója a saját tartalmából számolódik, és minden oldal pontosan ezt írja elő.
- `tests/regression/atmenet.js`: a `main` **valódi** kódjával és Service Workerével indul (6. pont).
- `tests/self/kiadas-hibak.js`: 59 szándékos hiba (22 böngésző nélkül, 37 böngészőben); a kapuknak mindet jelezniük kell.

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
  az új leckéknél „még nem készült el” áll. Újratöltésre megszűnik. A hatcommitos változatban erre nem volt védelem, a hetedik commit pótolta.

**Adatfájlok azonosítója (hetedik lépés, L-13; a kiadási ágon fent van a user engedélyével, 2026-12-25).** Az alapmérés a hatcommitos változaton: régi, hiányzó, félbeszakadt vagy hibás adatfájllal az app egyetlen esetben sem állt meg, félkészen
elindult, és vele a belépés is. Nem csak a két nevezett fájlnál: régi `exam.js`-sel a HSK 6 próbavizsga összeomlott. Ezért a védelem mind a nyolc `js/data/` fájlra és a `js/pinyin.js`-re kiterjed.

- **Azonosító:** a fájl legutolsó sora, a kiadási szám és a fölötte álló tartalom SHA-256 lenyomatának első 12 jegye. Az oldal a script `data-id` jelében ugyanezt írja elő, az oldalőr a kettőt veti össze. Ami félbeszakadt
  vagy hibára futott, abban nincs meg. A `main` valaha kiadott egyetlen adatfájljában sincs ilyen sor.
- **Futásidejű korlát:** a böngésző nem számolja újra a fájl SHA-256 lenyomatát. Az oldalőr csak a betöltött adatfájlban található azonosítót hasonlítja össze az oldalban rögzített értékkel. Emiatt egy tartalmában
  módosított, de változatlan záróazonosítójú, szintaktikailag érvényes fájl átjuthat az ellenőrzésen. A tényleges hash-ellenőrzést a buildrecept és a tesztkapu végzi. Ez verziópárosítási védelem, nem kriptográfiai
  integritásvédelem.
- **Eltérésnél** az app, a belépés és a szinkron sem indul el; egy automatikus újratöltés a gyorstár megkerülésével, utána kézi. A régi adatot semmi nem alakítja át és nem javítja.
- Amelyik oldal a hibás fájlt nem használja, az rendesen elindul.
- **Az „egyszer már újratöltött" jelet** mostantól az oldalőr törli, amikor minden fájl összeillik. Korábban az `app.js` törölte az elején: hibás adatfájlnál ez végtelen újratöltés lett volna. A próba ezt a hibát külön is jelzi.
- **Mérés:** a hétcommitos változat fája `e9421e470e3a8eacffd910743adce902ebba6133` (két építésből azonos), a helyi teljes tesztje 511 373 ellenőrzés, 0 hiba. Az alapmérés 85 esete közül most mind megáll, belépési kísérlet nélkül.
  A `15b37b37` fához képest 29 fájl tér el: 14 oldal, az `app.js`, 9 adatfájl és 5 tesztfájl; a `css/`, az `sw.js`, a `sync.js` és az `auth.js` nem változott.
- **Határa:** a `sync.js` és az `auth.js` nem kap azonosítót, mert betűre a `main` kiadott fájljai. Ha valamelyik egyáltalán nem töltődik be, az app szinkron, illetve belépés nélkül indul (a `main`-en ma is így van).
  A gyorstárat a próba itt is csak utánozza (L-14).

A teljes 2.0-hoz ugyanez a védelem kell (feladat: L-07).

🔴 **Valódi GitHub Pagesen a gyorstár-védelmet még nem ellenőriztük** (L-14, nyitott; a user megerősítette, 2026-12-27). Minden eddigi próba utánozza a gyorstárat, a zöld eredményük a valódi próbát **nem helyettesíti**.
A próba készlete elkészült (`kiadas/gyorstar/`, leírás: `kiadas/gyorstar/README.md`): külön, eldobható tesztrepóban méri végig a régi → új → visszaállított váltást, a `main`, az élő oldal és a Firebase érintése nélkül.
Csak utánzott kiszolgálóval, szándékos hibákkal kipróbálva. A user átnézése után (2027-01-01) a mérő javítva: a kötőjeles adatfájlokat is a teljes nevükkel azonosítja, látogatónként a ténylegesen kapott fájlok változatát is ellenőrzi,
és a böngésző saját hálózati naplójában ellenőrzi, hogy a tesztoldalon kívül máshová nem kapcsolódott, és más nevet nem kérdezett meg. A mentett haladásnak már minden értékét összeveti, nem csak azt, megvan-e még.
A napló nem teljes: a tesztoldal nevét az operációs rendszer oldja fel, az ő DNS-csomagjának célcímét a mérő nem látja, és a Chromium sem ír fel mindent (README, „Amit a napló nem mutat"). Az IPv6-vizsgálat kivétele csak utánzott IPv6-os gépen próbált. Lefuttatásához a user külön engedélye és egy új, nyilvános tesztrepó kell.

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
   javítása előtt `afa9c02f` volt, a kettő csak az `app.js`-ben és a három kapuban tér el); a feltöltött ág első négy commitjának ez a fája,
   a mostani, hétcommitos ágé `e9421e47` (2. lépés).
2. ✔ **Kiadási ág** (a user engedélyével, 2026-12-25): `claude/kiadas-arculat`, commit `fb17fda`, fa `175167ff`; a `main` előtt 47 committal, lemaradás nincs. Az engedély csak az ágra és a tesztjeire szól: PR, merge és éles kiadás nem.
   - **Az első GitHub-futás piros** (`51725733046`, 4 feladatból 3 sikeres): a HSK 6 szintzáró egyik sorsolt kérdése telefonon kilógott. Valódi, régi hiba: a pinyinből hiányoztak a szóközök (`l105`, 15. kérdés), ezért a mondat nem
     tört sorba. A munkaágon javítva (`ee94d53`), és a próba azóta mind a hat szint minden kérdését végigméri.
   - ✔ **Ötödik commit** (a user engedélyével, 2026-12-25): `3f733cb`, szülője a változatlan `fb17fda`, fája `872f4aff9913c8fc43ff715d393f2246d01429a3`, a helyben tesztelttel azonos. Három fájl változott (`style.css`, `course.js`,
     `paper.js`). GitHub-futás `51733703333`: zöld.
   - ✔ **Hatodik commit** (a user engedélyével, 2026-12-25): `d0b1f9c`, szülője a változatlan `3f733cb`, fája `15b37b37127dae8c5fdbaab9e0116533e4ab7125`, a helyben tesztelttel azonos. 19 fájl változott: a 14 oldal fejléce és
     5 tesztfájl. GitHub-futás `51753076123`: zöld.
   - ✔ **Hetedik commit** (a user engedélyével, a folt átnézése után, 2026-12-25): `fd88e47`, szülője a változatlan `d0b1f9c`, fája `e9421e470e3a8eacffd910743adce902ebba6133`, a helyben tesztelttel azonos.
     29 fájl változott. GitHub-futás `51835476480`: zöld. Az ág a `main` előtt 50 committal, lemaradás nincs.
     A futás pontosan ezen a commiton ment, és a három kapu mind lefutott: `hatar.js` 779, `atmenet.js` 1611, `kiadas-hibak.js` 22 + 74 ellenőrzés, 0 hiba (a naplóból visszaolvasva, 2026-12-27).
   - **Ismert eltérések:** a `tests/known.js` 103 tétele a kiadási ágon és a munkaágon azonos, mindegyik indoklással. A user elfogadta kiadás előtti ismert eltérésként (2026-12-27), amíg változatlanok; új tételhez új döntés kell.
   - A recept és a próbák forrása (`9ebcdf9`) nem ezzel, hanem külön jóváhagyással kerül a munkaágra.
3. A user átnézi a változatot. Ez nem a teljes 2.0 telefonos próbája: hangot és szinkront nem dönt el. **Két külön kérdés:** (a) az új felület, (b) a 12 új HSK 6-os lecke mint tananyag. Az utóbbit anyanyelvi lektor nem
   látta; a géppel ellenőrzött pinyin és szerkezet ezt nem pótolja. Az (a) elfogadása nem jelenti a (b) elfogadását.
   - **Számítógépen:** az ág letöltése ZIP-ben, majd az `index.html` megnyitása (kipróbálva, hét oldal hibátlanul nyílik); a böngésző keskenyre húzva a telefonos elrendezést mutatja. 🔴 Itt **ne lépj be**: ez a változat
     az éles Firebase-projektre mutat, és a valódi fiók adatait módosítaná.
   - **Telefonon:** az ág feltöltése nem ad megnyitható címet, a Pages pedig nem állítható át. Külön https-es tesztcím kell, például a Firebase-tesztprojekt tárhelye (`tesztkornyezet/README.md`, 1. lépés); a készítő ma csak
     a munkaág változatát tudja feltölteni, ehhez kis bővítés szükséges. A user dönt: megvárja-e ezt, vagy a merge-höz elég a számítógépes átnézés.
4. 🔑 **Külön jóváhagyás a merge-höz.** Az ág **ettől még nem kiadásra kész** (user, 2026-12-25). Előtte: a valódi GitHub Pages gyorstár próbája (L-14, `kiadas/gyorstar/README.md`) és a 12 új lecke
   külön értékelése (L-10). A Firebase-tesztprojekt és a két eszközös próba is hátravan. Csak ekkor: PR a `main`-re, zöld futás, merge. A Pages forrása marad a `main`.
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
