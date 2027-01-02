# HanziFlow — Claude projekt-kontextus

> Rövid, aktuális leírás: mi a projekt, hol mi van, milyen szabályok szerint dolgozunk.
> Utoljára rendbe téve: 2026-12-24.

## 1. Mi a projekt

**HanziFlow** — magyar nyelvű kínai (mandarin) nyelvtanuló webapp kezdőknek. Középpontjában a vezetett
**tanulási út** áll (előkészítő fejezet: pinyin és tónusok, utána a HSK 1–6 szint témái leckénként),
mellette **gyakorló modulok**, **időzített ismétlés** és **statisztika**.

- **Alap:** a NihonCore (japán testvér-app) váza — kör-keret, lobbi, tanulási út, lecke-oldal, ismétlés-ütemező,
  statisztika, szinkron, PWA —, a japán-specifikus részek nélkül, **saját arculattal**.
- **Stack:** sima HTML / CSS / JS, nincs keretrendszer, nincs build. Élesítés: GitHub Pages a `main` ágról
  (`github.com/Nokedli25TTV/HanziFlow`).
- **Fiók:** ugyanaz a Firebase-projekt, mint a NihonCore-é (egy belépés mindkettőhöz). A HanziFlow a
  `users/{uid}/apps/hanziflow…` dokumentumokba ír (szabály: `tesztkornyezet/firestore.rules`).
- **A user nyelve magyar: válaszolj magyarul**, a felület magyar.
- **Írás:** egyszerűsített (简体). **Állapot:** HSK 1–6 kész (110 lecke: l1–l110, előttük az l0 előkészítő, amely nem számozott lecke; együtt 111 adatelem; témazárók, szintzárók, próbavizsgák, gyakorló modulok). A `main`-en még a HSK 6 előtti változat él.

## 2. Munkaszabályok (user-döntések)

- **Minden commit után push a GitHubra, kérdés nélkül** (user-kérés, 2026-10-17).
- **A forrásokból csak ötletet merítünk**: a `Tananyagok/` könyveiből legfeljebb a leckék címeit, témáit és
  sorrendjét nézzük meg; **minden magyarázat, párbeszéd és példamondat saját szöveg**. A `Tananyagok/` soha
  nem kerülhet a repóba (`.gitignore`).
- **A leckékben a pinyin a szövegben áll**, `{汉字|hànzì}` jelöléssel (ezt nem a motor számolja).
- **Pinyin-motor** (`js/pinyin.js`, user-kérés 2026-10-18): számos ↔ jeles átalakítás, szótagolás (erhua is),
  válasz-ellenőrzés, `renderRuby()` (csak `textContent`). **Hosszú tónusjel-táblát és bonyolult regexet ne
  generálj** — a `TONE_MARKS` táblát és a ~410 szótagos `SYLLABLES` listát a user adta meg, azokat ne írd újra.
  Próba (scratchpad): `test-pinyin.js` (ASCII-próbajelek) és `test-pinyin-real.js` (valódi tábla + a leckék
  összes `{汉字|pinyin}` jelölése: szótagszám és oda-vissza alakítás).
- Ellenőrzés **szerver nélkül**: `node --check` és a repó tesztjei. **Ne indíts localhostot, ne hozz létre `.claude/launch.json`-t.**
- **Tesztek a repóban** (`tests/`, user-kérés 2026-12-22; részletek: `tests/README.md`): `node tests/run.js` (minden, kb. 3–4 perc) ·
  `--static` (böngésző nélkül) · `--lessons=106-110` · `--only=quiz` (csomagok: data, content, quiz, regression, self; vesszővel több is).
  Új lecke után a saját leckéire, kiadás előtt egyszer teljesen. Szándékos eltérés → `tests/known.js` indoklással; valódi hibát javítani kell.
  A jelentés szintjei (ellenőrizve / elindítva / csak betöltve) nem keverhetők össze a beszámolóban. **A kínai szöveg nyelvi átnézése
  ettől külön, kötelező lépés**: a gép nem dönti el, természetes-e egy mondat, vagy helyes-e egyszerre két kvízválasz.
- **A böngészős tesztek módszere** (`tests/lib/browser.js`): fej nélküli Chromium a `http://hanziflow.test/HanziFlow/` címen. Szerver és nyitott
  port nincs: a teszt elfogja a böngésző kéréseit, és a repó fájljait adja vissza; minden más hálózati kérés tiltva, a hiányzó fájl hiba.
  Az appot `file://` címről ne teszteld: ott a Chromium oldalváltáskor néha elveszíti a frissen írt localStorage-értéket.
  - **Elkülönített tárolás:** minden feladat új, üres böngésző-környezetet kap, amely a végén megsemmisül; előkészített állapot: `t.seed()`.
  - **Mentés visszaellenőrzése:** oldalváltás előtt `t.untilStored(kulcs, feltétel)` — egy másik, frissen betöltött lapról olvassa vissza
    az értéket; ha 3 mp alatt nem ér célba, a tesztnek hibát kell jelentenie. Az önteszt szándékos mentési hibákkal igazolja, hogy el is bukik.
  - **PDF-készítés:** a `node lektoralas/keszit.js` ugyanezt a `browser.js`-t használja, de a saját ideiglenes HTML-jét `file://` címről nyitja;
    ez így jó (nem ír tárolót), ezért a `file:` kéréseket a `browser.js`-ben ne tiltsd le. A `browser.js` módosítása után a PDF-készítést is próbáld ki.
- **A lektor javításait nem építjük be automatikusan** (user-döntés, 2026-12-22): előbb `lektoralas/hibajegyzek.csv` (eredeti, javasolt
  javítás, indoklás), és csak a user által jóváhagyott sor javítható.
- **A GitHub Pages forrását a fejlesztői ágra átállítani tilos** (user-döntés, 2026-12-23). A `main` merge előtti kötelező lépések sorrendje: `docs/hanziflow-2.md`, „Kiadási sorrend".
- **Automatikus futás** (user-kérés, 2026-12-23): `.github/workflows/tesztek.yml` minden feltöltéskor. Feltöltés után nézd meg az eredményét; piros futást hagyni nem szabad.
- **Fejlesztői központ** (`admin/`; user-kérés, 2026-12-24; leírás: `admin/README.md`): minden lezárt munkánál frissítsd az `admin/data/tasks.json` és a `worklog.json` fájlt, majd `node admin/keszit.js`. A commit a saját
  azonosítóját nem ismerheti, ezt a következő commit írja be. Százalék csak a nyilvántartott feladatokból számolható, becslés nem. `done` csak bizonyíték alapján (commit vagy `evidence`), kézi próba csak akkor, ha valóban megtörtént.
  A tanulói felülettel nem keveredhet: az app nem hivatkozhat rá. A repó nyilvános: személyes adat, kulcs ide nem kerülhet. Helyi használatra való; interneten csak valódi hozzáférés-védelemmel tehető elérhetővé (user-döntés).
- **Offline** (`sw.js`, próba: `tests/regression/offline.js`): új oldal vagy script → az `APP_SHELL` listára. A tárban az oldalak címparaméter nélkül állnak.
- Kiadásnál a `sw.js` `CACHE_VERSION`-jét léptetni kell (ellenőrzi: `node tests/kiadas.js`). A Service Worker csak a `hanziflow-` kezdetű
  tárakat törli (a NihonCore ugyanazon a címen fut).

## 3. Fájlszerkezet

```
index.html            kezdőlap: szintválasztó, utána folytatás · ma esedékes (szókincs + leckekérdések) · mai cél · sorozat · szókincs szintenként
pages/path.html       a tanulási út térképe és tartalomjegyzéke (#itt = a következő lépéshez görget; a régi index.html#path ide visz)
pages/lesson.html     lecke (?id=l0…l110 · l1–l15 HSK 1, l16–l30 HSK 2, l31–l50 HSK 3, l51–l70 HSK 4, l71–l90 HSK 5, l91– HSK 6 · &round=listen | read · ?review=1 = napi ismétlés)
pages/vocab.html      Szókincs (mai kör · beállítások · szintenkénti állapot · szólista leckénként, keresés, szólap; ?lesson=12, ?level=3, ?word=azonosító)
pages/tones.html      Tónus-tréner (hallás után · jelölés · szópárok)
pages/pinyin.html     Pinyin-tábla (a tábla a négy tónussal · beírás és diktálás élő ellenőrzéssel)
pages/measure.html    Mérőszavak (tábla csoportonként · párosítás · mondatban · számolás)
pages/sentence.html   Mondat-Mester (szórend-szabályok szintenként · sorba rakás · szócskák)
pages/numbers.html    Dátum, idő, pénz (tudnivalók + „Próbáld ki" · olvasás · kimondás · hallás után)
pages/exam.html       HSK 1–6 próbavizsga (hallás · olvasás · HSK 3-tól írás; időre, a végén pontszám és átnézés)
pages/tests.html      Dolgozatok: 22 témazáró (öt-öt lecke, HSK 1–6) + 6 szintzáró (HSK 1–6), jegy 1–5, átnézés
pages/modules.html    a modulok kártyái („Szabad gyakorlás")
pages/stats.html      statisztika · login.html · register.html
css/style.css         a teljes stíluslap (tokenek → váz → kezdőlap → kör-keret → statisztika → lecke → tónusok)
css/auth.css          a belépő oldalak kiegészítése
js/app.js             minden logika: közös részek + oldalanként egy init…Page()
js/auth.js · sync.js  HanziFlowAuth (Firebase Auth) · HanziFlowSync (Firestore)
js/pinyin.js          HanziFlowPinyin — pinyin-motor (a pages/pinyin.html használja)
js/vocab.js           HanziFlowVocab — a szókincs ütemezője (FSRS-6) és tárolója; a sync.js elé kell betölteni
js/data/vocab.js      a szókincs szavai · vocab-examples.js: a példamondataik (mindkettő készül: node szokincs/keszit.js)
js/data/core.js       HANZIFLOW_PATH + HANZIFLOW_PATH_UNITS (a tanulási út) + HANZIFLOW_LEVEL_WORDS (új szavak leckénként) + HANZIFLOW_QUIZ_COUNTS (kérdések leckénként)
js/course.js          a leckék sémája és HanziFlowCourse: a szintek betöltése igény szerint (need, byId)
js/data/course-hsk1…6.js  a leckék szintenként (HANZIFLOW_COURSE.push); az l0 a hsk1-ben
js/data/pinyin-words.js   a Pinyin-tábla szavai és hangpéldái (készül: node szokincs/keszit.js)
js/data/tones.js      a Tónus-tréner adatai
js/data/measure.js    a Mérőszavak adatai (62 mérőszó HSK 1–6, főnevek, mondatok, szabályok; a séma a fájl elején)
js/data/sentence.js   a Mondat-Mester adatai (41 szabály, 87 sorba rakós és 72 szócskás mondat, HSK 1–6; séma a fájl elején)
js/data/numbers.js    a Dátum, idő, pénz alapelemei és szabályai; a kínai alakot az app.js generátora állítja elő
js/data/exam.js       a próbavizsga részei szintenként és a saját feladatbank (443 feladat, 11 típus; séma a fájl elején)
js/data/tests.js      a dolgozatok listája, részei és a jegyhatárok; a kérdések a leckékből jönnek
sw.js · manifest.webmanifest · img/ (ikonok)
docs/                 hanziflow-2.md: a 2.0 szakaszterve · szinkron-proba.md, telefonos-proba.md: a kézi próbák lépései · adatkezeles-tenyek.md: alapanyag a jogi szövegekhez · adattorles-terv.md: az adattörlés terve · arculat-kiadas-terv.md: az új arculat külön kiadása
kiadas/               az új arculat külön kiadásának receptje és kapui: node kiadas/arculat.js <új mappa> (nem tölt fel; terv: docs/arculat-kiadas-terv.md)
admin/                fejlesztői központ: állapot, roadmap, napló, feladatok, kiadás, statisztika (az app nem tölti be; leírás: admin/README.md)
_config.yml           GitHub Pages: a fejlesztői mappák kizárása az élő oldalról; új fejlesztői mappa → ide is
tesztkornyezet/       a tesztváltozat készítője: külön Firebase-projekt, https-es cím (az app nem tölti be; leírás: tesztkornyezet/README.md)
tests/                a tesztek · .github/workflows/tesztek.yml: automatikus futás (az app nem tölti be; leírás: tests/README.md)
szokincs/             a szókincs adatainak készítője és a kézi döntések (leírás: szokincs/README.md)
lektoralas/           nyomtatható lektori anyag készítője, hivatkozási tábla, hibajegyzék (leírás: lektoralas/README.md)
```

Oldal-felismerő (`initCurrentPage`, az `app.js` végén) a `<main>` azonosítója szerint: `statsMain`,
`tonesMain`, `pinyinMain`, `vocabMain`, `measureMain`, `sentenceMain`, `numbersMain`, `examMain`, `testsMain`, `lessonMain`, `.auth-card`, `homeMain`, `pathMain`.
A modulok a `{汉字|pinyin}` jelölést a közös `HanziFlowZh` segéddel jelenítik meg (`rich`: ruby, `prose`: a pinyin
a szó után, folyó szövegben; `reading`: felolvasáshoz).

## 4. Kínai szöveg a leckékben

- Jelölés: `{我|wǒ}{是|shì}{学生|xué·sheng}。` — a hanzi fölé a pinyin kerül. Ha a pinyin szótagjai
  (szóköz vagy `·`) annyian vannak, ahány írásjegy, **írásjegyenként** áll fölötte; a `·` a kiírt
  pinyinből eltűnik (xuésheng). A felolvasás az írásjegyeket kapja (Google TTS `zh-CN`, tartalék: a böngésző hangja).
- Ha egy jelölésben egész mondat áll (`{我是学生|wǒ shì xuésheng}`), a `HanziFlowZh.splitWords` szavakra bontja, hogy telefonon törhető legyen.
- Minden kínai szöveg `lang="zh-CN"` (különben japán írásjegy-változat jelenhet meg). Betű: Noto Sans SC.
- **Jóváhagyott szóhasználat** (user-döntés, 2026-12-24): 除夕 = a holdújév előestéje, 年夜饭 = holdújévi családi lakoma, 守岁 = virraszt a holdújév előestéjén (egyik sem „szilveszter”); 分公司 = fiókcég, fióktelep (nem
  leányvállalat); 新能源 = új (alternatív) energiaforrások, tágabb a megújulónál. Lista: `TERMS` (`tests/content/structures.js`).
- A `不` és `一` tónusváltását a pinyin a ténylegesen ejtett tónussal írja (bú kèqi), a 3+3 változást nem (nǐ hǎo).
- 🔴 A lecke `quiz` tömbjének sorrendje azonosító (ismétlés-ütemező kulcs: `lesson:<id>:<sorszám>`): új kérdés a végére, és a `HANZIFLOW_QUIZ_COUNTS` is nő (core.js).
- **Szintenkénti betöltés** (user-kérés, 2026-12-24): egy oldal csak a szükséges HSK-szint leckéit töltheti be, az összeset egyszerre soha. Leckét olvasó új kód a `withLessons(sorszámok, hely, fn)`-en
  (`app.js`) át kérje: ez kezeli a várakozást, a hibát és az újrapróbálást. Ami minden szintből kell (szólista, kérdésszám), az kis, géppel ellenőrzött kivonatból jöjjön. Próba: `tests/regression/course-load.js`.
  Az offline tár telepítéskor mind a hat szintet letölti a háttérben, hogy hálózat nélkül minden lecke megnyíljon.

## 5. Tárolás (localStorage, minden kulcs `hanziflow_` előtagú)

Szinkronizált: `sessions_v1` (munkamenet-napló), `srs_v1` (ismétlés), `path_v1` (út), `goal_v1` (napi cél),
`tones_profile_v1`, `tones_settings_v1`, `pinyin_settings_v1`, `measure_profile_v1`, `measure_settings_v1`, `sentence_profile_v1`, `sentence_settings_v1`, `numbers_profile_v1`, `numbers_settings_v1`, `exam_profile_v1`, `exam_settings_v1`, `tests_profile_v1`, `tests_settings_v1`, `vocab_settings_v1`; külön
felhő-dokumentumban (`apps/hanziflow-szokincs`), szavankénti összefésüléssel: `vocab_v1`. Eszköz-helyi: `sync_v2` (a szinkron nyilvántartása), `sync_epoch` (lapjel), `backup_v1`, `theme`, `helpers_*`, `audio_on`, `toc_v1`, `lesson_pos_v1` (hol tart), `lesson_seen_v1` (elolvasott lapok, `HanziFlowRead`; ha nincs bejegyzés, a `lesson_pos_v1` előtti lapok számítanak olvasottnak) stb.
Új szinkronizálandó kulcs → a `sync.js` `EXACT_KEYS` listájára (beállításként fésülődik; modulprofilnál a `PROFILES`-ba is).

### Szinkron (`js/sync.js`; user-döntés, 2026-12-23)

- Egy szinkron = egy tranzakció, amely összefésül; dokumentumot vagy kulcsot egészben cserélni tilos. Szabály adattípusonként (a `sync.js` fejében): napló és kísérletek
  azonosító szerint, ismétlés és szókincskártya a későbbi válasz **teljes** állapotával, út lépésenként, számlálók eszközönként összeadva, beállítás a későbbi módosítás szerint.
- Vizsga vagy dolgozat mentésekor a kísérlet a kör azonosítójával a profil `tries` mezőjébe is bekerül: ebből fésülődik össze.
- Tanulói adatot törölni csak a `HanziFlowSync.erase()`-en (szókincs: `HanziFlowVocab.clear()`) át szabad: törlési jelet hagy. A nyers `removeItem` után az adat visszajönne.
- A felhő `data` mezője a régi formában marad (a `main` mostani változata is olvassa és írja); a többlet a `sync` mezőben áll. Az eredeti mentés: `hanziflow_backup_v1`, illetve a
  felhőben `before`; visszaállítás: `HanziFlowSync.restoreBackup()`.
- Másik fiók belépésekor az előző fiók itteni adata félreteve marad (`hanziflow_account_<uid>`), nem keveredik. Felhőbe írni és onnan visszaírni csak akkor szabad, ha az itteni adat
  gazdája (`META.uid`, `owned()`) a belépett fiók: a félretétel meghiúsulhat (megtelt tároló), és közben egy másik lap is válthat fiókot.
- A dokumentum mérete miatt a legrégebbi körök csak a **felhőből** maradhatnak ki (`fit()`), a helyi naplóból soha.
- Próba: `tests/regression/sync.js` (Node, 4 mp). Szinkronhoz nyúlni csak ennek a bővítésével szabad.
- **„HanziFlow-adataim törlése"** (user-döntés, 2026-12-24; terv: `docs/adattorles-terv.md`; felület: `HanziFlowErase`, `app.js`): `HanziFlowSync.eraseAll()` egy tranzakcióban lépteti a törlési jelet (`apps/hanziflow-torles`, `gen`)
  és törli a két dokumentumot; az adat új helyre kerül (`hanziflow-g1`…). Minden tranzakció a jel olvasásával kezdődik, és csak `owned(uid, gen)` adat mehet fel vagy íródhat be.
  - A generációt az eszköz kötése (`META.uid`, `META.gen`) igazolja, **időbélyeg soha**. Nem igazolt haladás a fiókhoz nem kerülhet: külön marad, a tanuló dönt (`apart`).
  - 🔴 **Az eszközön is generációnként más a hely:** teljes törlés után a tanulói kulcsok neve `hanziflow_path_v1@<sync_epoch>`; a fordítást a `sync.js` őre végzi, az oldalak a szokásos nevet használják. Így egy nyitva maradt
    régi (`main`-es) lap a szokásos néven hiába ír: az új app nem olvassa, és eltakarítja (`sweep`), a Service Worker pedig újratölti azt a lapot (`CLOSE_OLD_TABS`). Tanulói kulcsot ezért csak a `localStorage.getItem / setItem / removeItem`
    hívásokkal szabad elérni (`localStorage[k]` és `Object.keys(localStorage)` a nyers nevet látja).
  - Lapzár: a törlés előtt megnyitott új változatú lap tanulói kulcsba nem írhat. Új tanulói kulcs → a `sync.js` `EXACT_KEYS` vagy `DEVICE_KEYS` listájára, különben túlélné a törlést (teszt figyeli).
  - `localStorage.clear()` és előtag szerinti törlés tilos: a NihonCore és más fiók félretett adata ugyanitt van.
  - Próba: `tests/regression/torles.js` (Node), `torles-lap.js` (böngésző), `regi-lap.js` (a `main` valódi kódja és az új app egy böngészőben; a git-történetből veszi, ezért teljes klón kell), önteszt: `tests/self/torles-hibak.js`; a szabályok: `node tests/szabalyok.js`.

### Szókincsmodul (user-döntések, 2026-12-23)

- Első készlet a leckék szókincse; az általános HSK-lista későbbi bővítés, a haladás elvesztése nélkül. Kiadott szó-azonosító (`írásjegy|pinyin`, 2. jelentéstől `|2`) nem tűnhet el.
- Azonos írású, de más jelentésű vagy szófajú szót automatikusan összevonni tilos: minden ilyen szóról sor kell a `szokincs/dontesek.js`-be, különben a készítő megáll.
- **Szó ≠ kártya.** Szó = lexikai egység (írásalak): 1611. Kártya = egy tanulható jelentés vagy olvasat: 1619 (nyolc szónak két kártyája van). A mondatok kártyákhoz
  tartoznak: mind az 1619 kártyának van (1492 a szó leckéiből, 32 az app más mondata, 95 saját mondat; az utóbbi kettő a user külön jóváhagyásával). A mondatlista 1275 soros: egy leckemondat több kártyán is állhat.
  Kártya- és szószámot egymásból kivonni nem szabad.
- Példamondat a szó leckéjének változatlan mondata, vagy a user által jóváhagyott mondat (`atnezes.js`, `sajat.js`) lehet; jóváhagyás nélkül egyik sem kerül az appba (kapu: `keszit.js`; próba: `tests/regression/szokincs-keszito.js`, önteszt: `tests/self/kapu-hibak.js`). **A rossz példamondat rosszabb, mint a hiányzó**: más jelentésű mondat nem kerülhet be azért, hogy ne legyen
  üres a kártya. A mondat nélküli kártya (később felvett szónál lehet ilyen) teljes értékűen tanulható.
- Mondatjelöltek: `szokincs/atnezes.js` (előzetes vélemény + állapot: átnézésre vár / jóváhagyva / elutasítva / nem használt), olvasható lista: `szokincs/mondat-nelkul.md`; saját mondatok: `szokincs/sajat.js`, olvashatóan `szokincs/sajat-mondatok.md`. Öt szempont: jelentés,
  szófaj, nyelvtan, pinyin, magyar fordítás. Később minden szóhoz saját mondat készül (pinyin + magyar), külön tartalmi ellenőrzési állapottal.
- A szókincs napi ismétlése külön halad a leckekérdésekétől (`srs_v1`): saját ütemező, saját tároló, saját számok, az úthoz nem ír (`skipPath`).
- **Ma esedékes** (user-döntés, 2026-12-24; `HanziFlowToday`, `app.js`): a két ismétlőnek csak az áttekintője és a belépési pontja közös, az algoritmusuk külön marad. Az összeg az esedékes ismétléseké;
  az új szó nem esedékes, külön áll mellette. Hiányos vagy sérült bejegyzés (nincs valódi mentett időpontja) sehol nem számít esedékesnek vagy várhatónak (user-döntés, 2026-12-24; `planned()`, illetve `seen()`): `|| 0` időpontot ne vezess be. Kör végén, ha az egyik elfogyott és a másikban van esedékes, a „Tovább" gomb oda visz. Próba: `tests/regression/today.js`.
- Lecke szövegének változása után: `node szokincs/keszit.js` (a Pinyin-tábla kivonatát is ez készíti; a teszt jelzi, ha elavult), és szükség szerint a `HANZIFLOW_LEVEL_WORDS`.
- Egy szó akkor kerül sorra, ha valamelyik leckéje elvégzett, vagy ha a tanuló felveszi. Tudom: 21 napos stabilitástól vagy kézi jelöléssel; Nehéz: 3 elfelejtéstől.

## 6. Design: „Kék porcelán" (user-döntés, 2026-12-23; `style.css` `:root`)

- **Színek:** kobalt `--brand` #1D3FBF (gomb, kijelölés), mélykék `--deep` #12267A (oldalsáv), cinóber `--seal` #D63B22 (logó, ritka kiemelés),
  sárga `--sun` #FFC83D (folytatás, cél, sorozat), zöld `--ok` #14734F (kész), kártya `--card-bg` #F1F4FC, alap `--paper` #FFFFFF; tónusok: `--tone1…4`.
  `--brand` = kitöltés fehér szöveggel, `--brand-mark` = vonal és haladássáv, `--brand-deep` = szöveg, `--brand-pale` = halvány szöveg kobalton.
- **Sötét téma** (`html.theme-ink`): saját színkészlet, nem invertálás. A nagy írásjegy sötétben is fehér gyakorlólapon (米字格) áll.
- **Betű:** Onest + Noto Sans SC. Lapos kártyák, árnyék csak lebegő rétegen; porcelán-hullám (`--wave-img`) csak kobalt felületen.
- **Navigáció** (`app.js` `initAppNav`): 1024 px-től bal oldalsáv (`.hf-side`), alatta lebegő sáv (`.hf-tabbar`). Rögzített réteg bal széle: `var(--side-w)`.
- **Modulkártya** (Gyakorlás oldal; user-kérés, 2027-01-02): `--card-strong` #DBE4F9, egy árnyalattal erősebb a többi kártyánál. **„Folytatás" jel** az úton: a kocka mellett áll, a lépésnév a térképen legfeljebb három sor (teszt figyeli).
- **Haladásjel** (`HanziFlowState.mark`): zöld pipa = elvégzett, töltődő gyűrű = folyamatban, üres gyűrű = még nem kezdted el. Az úton, a lecke tartalmában és a gyakorlólistán
  ugyanez; más jelet ne vezess be.
- **Leckeoldal:** cím és szöveg az alapon, kártya csak a listáé (nincs kártya a kártyában). Mondatsor: fent a kínai, alatta a magyar és a lejátszás. Egy `{汉字|pinyin}` jelölés
  egy szó, sor végén nem törik ketté (`.zh-w`); a példákban a pont címének szavai kiemelve (`.zh-key`). A párbeszédben beszélőnként más buborék. 1280 px-től a tartalomjegyzék
  rögzített jobb sáv (`--ls-dock`).
- **Gyakorló oldalak** (Tónus-tréner, Pinyin-tábla, Mérőszavak, Mondat-Mester, Dátum/idő/pénz; `main.practice`): fejléc, indító és összesítő a közös `HanziFlowPractice`-ből
  (`stats`, `lobby`, `summary`, `ring`); új modul is ezt használja. Az indítógomb a menü fölé tapad, hogy a legkisebb telefonon se takarja semmi (teszt figyeli). A `data-mode` / `data-level` / `data-topic` és az `active` osztály szerződés (út, tesztek).
  A visszajelző lap (`.conj-feedback`) és a találatgyűrű (`.summary-score`) a leckében és a szókincsben is ugyanaz.
- **Dolgozat és próbavizsga** (`main.practice` is): a közös menet a `HanziFlowPaper`-ben (`app.js`): felső sáv, kérdések áttekintése (beadáskor ez kérdez rá az üresekre), eredménylap,
  átnézés (alapból csak a hibásak). A léptetés a képernyő aljához tapad. Pinyin nélkül a `ruby` folyó szöveg (`.ex-nopy`).
- **Statisztika** (`initStatsPage`; user-döntés, 2026-12-23): csak ténylegesen mentett eredmény; becsült vagy összevont pontszám nem kerülhet vissza. A leckekérdések, a szókincs, a gyakorló
  modulok és a vizsgák eredménye külön csoport (`GROUPS`), arányuk nem átlagolható; közös csak a sorozat, a naptár, a kör, a kérdés és az idő. Az oldal csak olvas (a törlés kivétel).
  „Várható ismétlések" (user-kérés, 2026-12-24): ma és a következő 7 nap, csak a már kitűzött időpontokból (`HanziFlowVocab.ahead`, `HanziFlowSRS.ahead`), a két ismétlő külön oszlopban; jóslat nem kerülhet bele.
  „Nehéz szavak" (user-kérés, 2026-12-24): a lista a mentett adatból (`HanziFlowVocab.hard`); a szólista csak a „Kiejtés és jelentés" gombra töltődik le, máskor az oldal nem kérheti le (teszt figyeli).
- **Belépés** (`initAuthPages`, `css/auth.css`): a megjelenés változhat, a belépés és a regisztráció működése nem (user-döntés, 2026-12-23). A mezőknek ne legyen `name`-jük. Hatástalan elem
  (link vagy jelölő, amely mögött nincs funkció) ne kerüljön vissza.
- **Jelszó-visszaállítás** (`login.html` második nézete, `HanziFlowAuth.resetPassword`): a válasz létező, nem létező és letiltott fióknál szóról szóra ugyanaz; ezt új hibaüzenet sem törheti meg.
- Állapotcímkék a szókincshez: Tudom / Tanulom / Nehéz / Új.
- Színt csak tokenből; 12 px alatt nincs szöveg; érintési célpont ≥ 44 px; nincs dőlt és talpas betű.
- A kezdőlapon csak a tanuló valódi adata jelenhet meg. A szó- és kérdésszámok (`HANZIFLOW_LEVEL_WORDS`, `HANZIFLOW_QUIZ_COUNTS`, core.js) új lecke vagy szó után frissítendők; teszt figyeli.

## 7. Nyitott

- [ ] **Külön felületi kiadás** (user-döntés, 2026-12-25): az új arculat a teljes 2.0 előtt, külön, `main`-alapú ágon kiadható, de szinkron-, adattörlési és szókincsrész nem kerülhet bele. Terv és próbaváltozat
  kész (`docs/arculat-kiadas-terv.md`); az ág a user engedélyével feltöltve (`claude/kiadas-arculat`, kilenc commit, benne a régi adatfájlok elleni védelem, L-13, a 19 HSK 6-os javítás és az átnézés módosításai; csak ellenőrzésre), módosítása, PR és merge külön engedéllyel. Nem kiadásra kész:
  hátravan a valódi GitHub Pages gyorstár próbája (L-14). A 12 új HSK 6-os leckét (L-10; nem anyanyelvi lektorálás) és az új arculatot (L-03) a user elfogadta (2027-01-02). A teljes 2.0 feltétele változatlan: Firebase-tesztprojekt, két eszközös próba, telefonos ellenőrzés.
- [ ] **Kiadás előtti próbák** (user-döntés, 2026-12-24): nincsenek elvégezve, és ezt sehol ne állítsuk másként, de **a további fejlesztést nem blokkolják**, csak a kiadást. Tesztkörnyezet (`tesztkornyezet/README.md`) → fiók és szinkron (`docs/szinkron-proba.md`) →
  telefon (`docs/telefonos-proba.md`) → ÁSZF és adatvédelem (tények: `docs/adatkezeles-tenyek.md`), majd jogi ellenőrzés. A `main` és a GitHub Pages addig érintetlen, és az élesítéshez a user külön jóváhagyása kell.
- [ ] **Adattörlés** (user-döntés, 2026-12-24): a HanziFlowban csak a HanziFlow-adatok törölhetők („HanziFlow-adataim törlése"); a közös fiók és a NihonCore adatai maradnak. Terv, D1–D5 és a
  négy kötelező pontosítás (P-1…P-4): `docs/adattorles-terv.md`. A munkaágon megvalósítva és hamis Firestore-ral tesztelve; hátravan a tesztprojekt a **teljes** éles szabálykészlettel (`docs/szinkron-proba.md`, 1. és 4. pont). A közös fiók törlése induláskor e-mailes kérelem; mindkét appra kiterjedő teljes törlésnek nem nevezhető,
  amíg a NihonCore helyi adatai megmaradnak. 🔴 A valódi Firebase-szabályokat átírni vagy telepíteni csak külön jóváhagyással szabad.
- [ ] **Hang** (user-döntés, 2026-12-24): fizetős szolgáltatót egyelőre nem választunk; a készülék saját kínai hangjáról a telefonos próba után döntünk (`docs/telefonos-proba.md`, E rész).
- [ ] **HanziFlow 2.0** (user-döntés, 2026-12-23): teljes arculatváltás, utána szókincsmodul (FSRS), a mostani tananyag és minden funkció
  megtartásával, ezen a munkaágon. Szakaszok, mérések, nyitott döntések: **`docs/hanziflow-2.md`** — új munka előtt olvasd el.
  A user sorrendje (2026-12-24): várható ismétlések (kész) → „Nehéz" szókártyák listája a Statisztikában (kész) → tananyag-minőségi munkák. A kiadáshoz hátravan a kiadás előtti kézi próbák sora. Minden nagyobb UI-átalakítás külön commit.

- [x] HSK 1: előkészítő + mind a 15 lecke (párbeszéd, 5 nyelvtani pont, olvasmány, 16–19 kérdés leckénként).
- [x] HSK 2: mind a 15 lecke (l16–l30; kicker és jelvény a HSK 2-n belüli sorszámot mutatja, a kereszthivatkozások „HSK 2 N. lecke" alakúak).
- [x] HSK 3: mind a 20 lecke (l31–l50; kicker és jelvény „HSK 3 · N. lecke", kereszthivatkozás „HSK 3 N. lecke").
- [x] HSK 4: mind a 20 lecke (l51–l70; Anna Sanghajban dolgozik, kollégák: Zhou Jie, Chen igazgató, Xiao Li; barátok: Wang Li,
  Lin Jing, Wang Ming). Kicker „HSK 4 · N. lecke". A dolgozatoknál h4a–h4d + h4z, a pinyin-táblán `hsk4` szint, az úton
  témazáró-fejezetek és szintzáró + próbavizsga. A szavak `hu` mezőjében ne legyen `{汉字|pinyin}` jelölés
  (a lecke szólistája, a pinyin-tábla és a dolgozat nyers szövegként írja ki) — írásjegy helyett pinyin.
- [x] HSK 5: mind a 20 lecke (l71–l90; Anna második sanghaji éve, a végén hazamegy vezetni a budapesti európai irodát).
  Kicker „HSK 5 · N. lecke", kereszthivatkozás „HSK 5 N. lecke". Dolgozatok h5a–h5d + h5z, a pinyin-táblán `hsk5` szint,
  az úton témazáró-fejezetek és szintzáró + próbavizsga.
- [x] HSK 6: mind a 20 lecke kész (l91–l110). Anna a budapesti európai irodát vezeti; Zhou Jie egy évre Budapesten, Péter magyar
  kolléga, Li professzor és Zsófi az egyetemről; l99–l100 Pekingben (Chen igazgató, Ma igazgatónő a központból, Liu Fang, Wang Ming).
  l101: látogatás a nyugdíjba készülő Zhang tanárnőnél (归功于, 最…莫过于, 时而…时而, …之余, 而已); l102: videóhívás a
  csereprogramról (为…起见, 尚未, 加以 · 予以, 得以, 再…不过了) — Li professzor diákjai szeptemberben két hétre Pekingbe mennek,
  a szállást Chen igazgató cége állja;
  l103: felkészítő est Budapesten (有助于, 取决于, 善于 · 乐于, …之类, 大不了); l104: hutong-séta Wang Minggel, a teaházas bácsi (特意 · 特地, 顿时, 颇, 莫非, 恰恰);
  l105: búcsúest, Zhang tanárnő utolsó oklevelei (无不, 有所, 足以, 出于, 巴不得) — Zsófi kínaitanár szeretne lenni, Zhang tanárnőt jövő
  tavaszra Budapestre hívják órákat tartani: innen folytatható a történet.
  l106: októberi élménybeszámoló Budapesten, Zsófi (佐菲) első pekingi napjai (误以为, 反倒, 一连, 当场, 意味着); l107: novemberi közös online
  szeminárium, kérdezés az órán (针对, 相比之下, 源于, 不乏, 基于); l108: januári videóhívás, Zhang tanárnőt meghívják (要不是, 任凭, 况且, 倒不如, 没准儿);
  l109: április, Zhang tanárnő Budapesten (随处, 想必, 尽情, 不约而同, 值得一提的是); l110: utolsó előadás, elkészült a tankönyv, Zsófi
  ösztöndíjjal Pekingbe megy (截至, 与此同时, 除此之外, 愈…愈…, 由衷) — a HSK 6 története itt lezárul.
  Kicker „HSK 6 · N. lecke", kereszthivatkozás „HSK 6 N. lecke". Bekötve: h6a–h6d témazáró az úton is, `hsk6` szint a pinyin-táblán.
  Az út végén: `u-practice-h6` (mw-pick-h6, mw-sent-h6, sm-build-h6, sm-fill-h6), majd `u-z-h6` (test-h6z, py-write-h6, exam-hsk6).
- [x] HSK 6-os modulanyag: 8 mérőszó (枚 艘 副 尊 盏 滴 缕 轮), 16 mondat; 8 szórend-szabály, 15 sorba rakós és 16 szócskás mondat. Új, zárt
  szócska-család: `conn` (归功于, 截至, 要不是…) — csak egymás rossz válaszai. 🔴 A szócskás mondat 4. mezője (és a mérőszók 4. mezője) a
  **szintén helyes** válaszok listája, nem a rossz válaszoké. Új szintet a modul `LEVELS` listájába is fel kell venni (`js/app.js`).
- [x] HSK 6 próbavizsga: 12 + 12 + 12 kérdés, 60 perc; készlet: 27 hallás, 32 olvasás (blank, passage, judge), 28 írás (order, correct).
  Az order kártyáinak végén vessző is állhat. Egy rész készlete legalább kétszerese legyen egy vizsgának (a teszt ellenőrzi).
- **Külső lektorálás: kihagyva** (user-döntés, 2026-12-22), nem várunk rá. A HSK 6 kínai szövegét tehát anyanyelvi beszélő nem ellenőrizte;
  ezt sehol ne állítsuk másként. Ha mégis érkezik észrevétel, a hibajegyzék fenti rendje érvényes. A `main`-be olvasztásról a user külön dönt.
- [x] Pinyin-tábla modul (pages/pinyin.html): a szavak a leckék szólistáiból, a hangpélda az írásjegy leggyakoribb olvasata.
- [x] Mérőszavak modul (pages/measure.html): a rossz válaszok közé nem kerül olyan mérőszó, amely az adott főnévvel
  szintén helyes lehet (a főnév saját listája, a közös főnevek, a `free` / `any` jelű mérőszavak — lásd a measure.js fejét).
- [x] Mondat-Mester (pages/sentence.html): sorba rakásnál több jó sorrend is lehet (pl. 明天我… / 我明天…), a szócskáknál
  a nyelvtanilag szintén helyes szócska nem kerül a rossz válaszok közé.
- [x] Dátum, idő, pénz (pages/numbers.html): a feladatokat generátor sorsolja (initNumbersPage → num, dateParts,
  timeParts, moneyParts); a rossz válaszok tipikus hibák (二/两, hiányzó 零, „fél négy", napszak, sorrend, 块/毛).
  Próba (scratchpad): `nm-test.js` (kényes értékek kiírása, 3000 kártya, minden pinyin érvényes-e).
- [x] HSK 1–4 próbavizsga (pages/exam.html): részenként 100 pont, 60% az átmenő; a hallás kétszer hallgatható,
  hang nélkül a szöveg megmutatható; HSK 3–4-ben a pinyin alapból rejtve. HSK 4: 12 + 12 + 8 kérdés, 45 perc, két saját
  típussal: `hearJudge` (hallás utáni igaz–hamis) és `sort` (mondatrészek sorba rakása, az `order` motorjával). HSK 5: 12 + 12 + 10
  kérdés, 50 perc, négy válaszlehetőség (3 rossz válasz), a hallásban rövid szövegek is, az Írásban `correct` (melyik mondat helyes);
  a `hu` mezőben jelölés is állhat (prose). Szintenként 26–30 feladat jut egy 10–12 kérdéses részre; az előző vizsga kérdései
  (profil: recent) hátrébb kerülnek. Bővítés: új feladat a HANZIFLOW_EXAM_ITEMS-be. Tónusváltás-próba (scratchpad): `sandhi.js`.
- [x] Dolgozatok (pages/tests.html): Szavak · Mondatok · Nyelvtan (a leckék quiz-kérdései) · Olvasás; a rossz nyelvtani
  válasz a HanziFlowSRS-be kerül (`lesson:<id>:<sorszám>`), újraíráskor az előző kérdések hátrébb kerülnek.
- [x] A dolgozatok és a próbavizsgák nem kötelező lépésként az úton (core.js, `optional: true`): 5 leckénként egy
  témazáró-fejezet, a szint végén szintzáró + próbavizsga. Nem állítják meg az utat, 60%-tól pipát kapnak; a lépésről
  nyitott oldalon csak a lépés saját dolgozata / szintje teljesíti a lépést (`skipPath`).
- [x] A gyakorló modulok (Pinyin, Mérőszavak, Mondat-Mester, Dátum/idő/pénz) 35 nem kötelező lépéssel a leckék
  fejezeteiben, előre beállított körrel (`preset.set`); a lépést csak a beállított mód teljesíti (onSession).
  A lecke-oldal „Gyakorlás" listája ezeket is mutatja.
- Élő oldal: https://nokedli25ttv.github.io/HanziFlow/ (GitHub Pages, main ág, 2026-10-18 óta).
- [x] Mérőszavak és Mondat-Mester HSK 4-es anyaga: 11 új mérőszó (座 层 场 棵 封 首 段 道 片 群 部), 14 mondat; 6 új szórend-szabály
  (kötőszó helye, 却/就/否则, határozók sorrendje, irány + tárgy, szónoki kérdés, 使/让), 14 sorba rakós és 12 szócskás mondat.
  A szintválasztóban a régi `all` azonosító maradt „HSK 1–3" (az út HSK 3-as lépései erre állnak), az új `hsk4` = „HSK 1–4".
- [x] Mérőszavak és Mondat-Mester HSK 5-ös anyaga (`hsk5` = „HSK 1–5"): 14 új mérőszó (套 项 幅 颗 根 朵 阵 批 架 支 届 串 门 间),
  21 mondat, 5 szabály (颗/棵, 根/条, 支/只, 套/间, 阵/场); a régi főnevek és mondatok „más jó" listái kiegészítve. 6 új szórend-szabály
  (írott szócskák, téma elöl, kötőszó-párok, keret elöl, összehasonlítás, kettős tagadás), 17 sorba rakós és 16 szócskás mondat;
  új szócska-család: `lit` (之 所 而 以) — ezek csak egymás rossz válaszai. Út: mw-pick-l78, sm-build-l80, sm-fill-l82, mw-sent-l84.
  Próba (scratchpad): `mw5-pools.js` (mely mérőszó lehet rossz válasz), `mw5-cards.js`, `sm5-cards.js`, `sm5-rounds.js`.
- [ ] A NihonCore `sw.js`-ében a cache-törlést a saját előtagra kell szűkíteni (különben a HanziFlow offline-tárát is törli).
- [x] Minden kártyának van példamondata: a 41 jelöltből a user 32-t fogadott el (2026-12-23), a maradék 95 kártya saját mondatát mind jóváhagyta (2026-12-24; `szokincs/sajat.js`).
- [ ] A 95 saját mondatot mesterséges intelligencia írta; a jóváhagyás **nem anyanyelvi lektorálás**, ezt sehol ne állítsuk másként. A szókincsadatok minőségi ellenőrzése nem lezárt; a hibajegyzék 17–21. sora (分公司, 守岁, 年夜饭, 新能源) jóváhagyva és javítva, nyitott sor nincs (`lektoralas/hibajegyzek.csv`).
- [ ] A szinkron (tanulói adat és szókincs) csak hamis Firestore-ral próbált: éles, hitelesített teszt és kétgépes próba kell (lépések: `docs/szinkron-proba.md`).
- [ ] Firestore-szabály a `users/{uid}/apps/{app}` helyre (szövege: `tesztkornyezet/firestore.rules`): előbb a tesztprojektben, a teljes éles készlettel együtt; az élesbe csak külön jóváhagyással, és **az app kiadása előtt**.
- [ ] A kínai mondatokat és a pinyint anyanyelvi lektor nem látta; a hangot valódi telefonon kell kipróbálni.
