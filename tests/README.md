# HanziFlow — tesztek

Reprodukálható ellenőrzések a leckékhez, a kvízekhez és a felülethez. Az apphoz nem kellenek: az továbbra is build és
függőség nélkül fut, a GitHub Pages-en ez a mappa csak ott van, de semmi nem tölti be.

## Telepítés

Kell hozzá Node.js 20 vagy újabb.

```bash
cd tests
npm install                          # a Playwright (rögzített verzió) a tests/node_modules mappába
npx playwright install chromium      # a hozzá tartozó böngésző letöltése (egyszer kell)
```

Ha a gépen globálisan már van Playwright és Chromium, mindkét lépés kihagyható: a futtató azt is megtalálja.
Más helyen lévő böngésző: `CHROMIUM_PATH=/út/a/chromium node tests/run.js`.

## Futtatás (a repó gyökeréből)

```bash
node tests/run.js                    # minden: kb. 3–4 perc
node tests/run.js --static           # böngésző nélkül: néhány másodperc, telepítés sem kell hozzá
node tests/run.js --lessons=99-102   # csak ezek a leckék (új lecke írásakor)
node tests/run.js --only=quiz        # csomagok: data, content, quiz, regression, self (vesszővel több is)
```

Kilépési kód: `0` nincs hiba · `1` van hiba · `2` a futás megszakadt. A jelentés a konzolon és a
`tests/report/report.md` fájlban van (géppel olvasható változata: `report.json`); ezek nem kerülnek a repóba.

## Mi hol van

| Mappa | Mit néz |
|---|---|
| `data/` | leckeazonosítók, sorszámok, hiányzó mezők, a `{汉字\|pinyin}` jelölés, létező szótagok, szótagszám, a 不 / 一 tónusváltása; az út lépései és fejezetei, a dolgozatok leckéi; a szókincs (`vocab.js`: a készítő kimenete, megmaradó azonosítók, leckemondatok) és ütemezője (`fsrs.js`: egyezés a ts-fsrs 5.4.2 rögzített értékeivel); a gyakorló modulok és a próbavizsga feladatbankja; a fejlesztői központ nyilvántartása (`admin.js`: létező commitok és feladatok, hiánytalan napló, friss pillanatkép, elkülönülés az apptól, nincs benne kulcs vagy e-mail-cím) |
| `content/` | a példamondatokban tényleg benne van-e a tanított szerkezet; a „HSK 5 11. lecke" alakú hivatkozás olyan leckére mutat-e, ahol a szó szerepel; a jóváhagyott szóhasználat (`TERMS`) minden mezőben, ahol a szó előfordul, akkor is, ha a lecke nem tanítja |
| `quiz/` | `static.js`, `pinyin-engine.js`: egyedi válaszok, indoklás, elfogadott és elutasított pinyin-alakok · `play-*.js`: böngészőben végigjátszott körök jó és rossz válasszal, elfogadott alternatívákkal, pontszámmal, indoklással, ismétlés-ütemezővel |
| `regression/` | minden oldal mobil és asztali méretben, világos és sötét témában; a leckék minden lapja; a tanulási út lépései; a navigáció minden oldalon; a statisztika számai a mentett adatból újraszámolva (régi mentés, új felhasználó, vegyes adat), a várható ismétlések napokra bontva (rögzített órával, óraátállításkor és éjfél után is), a nehéz szavak listája (a szólista csak kérésre töltődik-e le), a hiányos és sérült mentés (nem esedékes, nem törik el tőle az oldal, a tár nem változik), a tároló változatlansága; a belépés, a regisztráció és a jelszó-visszaállítás, külön is és egy végigjárt körben a statisztikával és két fiókkal (`auth.js`: a valódi `js/auth.js` és `js/sync.js` fut, csak a Firebase SDK hamis); az indítógomb hét képernyőméreten (nem takarja-e semmi, és érintésre indul-e); a dolgozat és a próbavizsga kerete (áttekintő, beadás üres kérdésekkel, lejáró idő, kilépés, az átnézés szűrője); a haladásjelek az úton és a leckében (régi mentésből is); egy korábbi változat mentése (`fixtures/regi-mentes.json`) változatlan marad-e; a szintenkénti betöltés (`course-load.js`: melyik oldal melyik leckefájlt kéri le, a napi leckeismétlés két szintről, sikertelen letöltés és újrapróbálás); a „Ma esedékes" kártya (`today.js`: a számok a mentett adatból, mindkét kör végig, a két ütemező tárolója külön marad); az offline mód és a frissítés (`offline.js`: a valódi `sw.js` települ, minden oldal és még meg nem nyitott lecke hálózat nélkül, mentés offline, félbemaradt és sikeres frissítés, a NihonCore tára érintetlen); a Szókincs oldal (`vocab.js`) és a két eszközös összefésülése (`vocab-sync.js`, hamis Firestore-ral, böngésző nélkül); a tanulói adatok szinkronja (`sync.js`, ugyanígy: üres fiók, meglévő felhős mentés, fiók nélküli tanulás, egyidejű módosítás, későn visszatérő és régi változatú eszköz, offline újrapróbálkozás, törlés, visszaállítás, fiókváltás hibával és másik lapról is, méretkorlát, véletlen műveletsorok; `SYNC_RUNS=1200 SYNC_SEED=99` nagyobb mintával); az elkülönítés; a szókincs készítője (`szokincs-keszito.js`): jóváhagyás nélküli saját mondat nem kerülhet az appba, és az előszűrő nem változtat a kimeneten; a fejlesztői központ (`admin.js`): mind a hat része négy méretben, a számok a nyilvántartásból újraszámolva, kattintható napok, szűrők, élő GitHub-adat utánzott válasszal, GitHub-hiba |
| `self/` | önteszt: szándékosan elrontott másolatokon jeleznek-e az ellenőrzések (külön a jóváhagyási kapura: `kapu-hibak.js`, és a fejlesztői nyilvántartásra: `admin-hibak.js`) |
| `lib/`, `known.js`, `run.js` | közös segédek, az elfogadott eltérések listája, a futtató |

## Hogyan olvasd a jelentést

A böngészős rész három szintet különböztet meg, és ezek **nem** ugyanazt jelentik:

- **ellenőrizve** — válaszok mentek be, és az eredmény egyezett azzal, amit az adatfájlokból számoltunk ki;
- **elindítva** — a kör elindult vagy végigvihető, de azt nem vizsgáltuk, helyesen értékel-e;
- **csak betöltve** — az oldal hiba nélkül megnyílt, ennyi.

A válaszkulcs mindig a `js/data/` fájlokból készül, nem az app futásidejű állapotából; így az is kiderül, ha az app rossz
választ fogad el. Kivétel a Dátum, idő, pénz modul: ott a feladatot az app generátora állítja elő, független kulcs nincs,
ezért csak „elindítva" szintet kap.

A 3. rész felsorolja, amit a futás **nem** igazol. A legfontosabb: **a gép nem tudja eldönteni, hogy egy kínai mondat
természetes-e, vagy hogy két kvízválasz egyszerre helyes-e.** A zöld eredmény nem nyelvi lektorálás; azt minden új
leckénél külön, emberi átnézéssel kell elvégezni.

## A tanulói adatok biztonsága

- Minden próba új, üres böngésző-környezetben fut, saját tárolóval, amely a próba végén megsemmisül. A saját böngésződben
  lévő haladáshoz nem fér hozzá.
- Minden hálózati kérés le van tiltva, bejelentkezés nincs: a Firebase-ben tárolt adat nem érhető el. Ha mégis kimenne
  egy kérés, a futás hibát jelez.
- Az app saját `http://hanziflow.test/HanziFlow/` címről nyílik, de szerver nem indul és port nem nyílik: a böngésző kéréseit
  a teszt elfogja, és a repó fájljait adja vissza (`lib/browser.js`). A hiányzó fájl hibának számít.
- A futás elején és végén a futtató összeveti az app fájljainak ujjlenyomatát: a teszt nem írhat beléjük.
- A tesztkörnyezetben a jó válasz utáni automatikus továbblépés (0,7–1,9 mp) le van rövidítve, hogy a futás gyors
  legyen (`lib/in-page.js`). Más nem változik az app működésében.

## Mentés és oldalváltás

Ami a tárolóba ír, majd oldalt vált, az előbb várja meg, hogy a mentés célba érjen. Ehhez a böngészős feladatok három segédet kapnak:

- `t.untilStored(kulcs, feltétel)`: egy másik, frissen betöltött lapról olvassa vissza az értéket, amíg a feltétel igaz nem lesz;
  3 mp után `ok: false`, és a feladat ezt hibaként jelenti;
- `t.seed({ kulcs: érték })`: előkészített állapot az app első betöltése előtt, ellenőrzött írással;
- `t.stored()`: a tároló teljes tartalma.

A tanulási út térkép-próbái (`regression/path.js`) mind külön, üres környezetben futnak. A `térkép:mentés` az app saját mentését
nézi végig: szintválasztás, befejezett kör, oldalváltás, folytatás. A `self/self-browser.js` négyféle szándékos mentési hibával
igazolja, hogy ez a próba tényleg elbukik.

Korábban az app `file://` címről nyílt. Ott a Chromium oldalváltáskor néha elveszíti a frissen kiírt értéket, ezért a
kezdőlapi próba terhelés alatt véletlenszerűen elbukott; az app nem volt hibás.

## Szinkron és adattörlés

- `lib/cloud.js`: hamis Firestore a memóriában, több dokumentumos tranzakcióval. Minden kérésnél a `tesztkornyezet/firestore.rules` szövegét értékeli ki (`lib/rules.js`); ismeretlen szerkezetnél megáll, nem találgat.
- `lib/devices.js`: Node-os eszközök és lapok (`regression/sync.js`, `regression/torles.js`); `lib/fb-page.js`: ugyanez a felhő böngészőben (`regression/torles-lap.js`).
- `regression/regi-lap.js`: a kiadott app-változat és az új egyszerre, egy böngészőben. A régi kód a git-történetből jön (`lib/old-app.js`), ezért **teljes klón** kell (`git fetch --unshallow`); enélkül a próba hibát jelez, nem marad ki.
- Teljes törlés után a tanulói kulcsok a lapjelhez kötött néven állnak (`…@1.x7k2p9`). A próbák ezért az app szemével néznek: `t.view()` és `t.untilStored()` böngészőben, `b.val()` és `b.get()` a Node-os eszközökön; `t.stored()` és
  `b.data` a tároló nyers tartalma.
- `regression/torles.js`: a törölt haladás semmilyen úton nem térhet vissza. Több véletlen műveletsor: `SYNC_RUNS=2000 SYNC_SEED=5 node tests/run.js --only=regression --static`.
- `self/torles-hibak.js`: ha a `sync.js` egy itt felsorolt sora változik, az önteszt jelzi; a sort igazítani kell, nem törölni.
- A tesztek hálózat nélkül futnak, ezért a készülék betűje látszik, és az gépenként más széles: ami itt kifér, a GitHubon kilóghat. Új elrendezést szélesebb betűvel is próbálj (`lib/wide-font.js`; minden oldalra:
  `oldalak:legkisebb`, `regression/pages.js`).
- A `page.waitForFunction` aszinkron (`async`) feltételt azonnal igaznak vesz: ilyenkor ismételt `page.evaluate` kell.
- `node tests/szabalyok.js [fájl]`: egy teljes szabálykészlet összevetése a tervvel (`lib/rule-table.js`). A Google saját kiértékelőjét nem helyettesíti.

## Új lecke vagy új ellenőrzés

1. Új lecke után: `node tests/run.js --lessons=106-110`, a végén egyszer a teljes futás.
2. Ha egy jelzés valódi hiba, **javítsd az adatot**. Ha átnézted, és szándékos (pl. ellenpélda), vedd fel a `known.js`-be az
   azonosítóját és az okát. A már fölösleges sorokra a teljes futás figyelmeztet.
3. Statikus ellenőrzés: `module.exports = (D, P, r, inScope) => { r.check('azonosító', feltétel, 'részlet'); }`. Böngészős:
   feladatok listáját adja vissza, `{ name, run(page, r, tools) }` alakban. Mindkettőt a `run.js` elején kell felsorolni.
4. Új ellenőrzéshez tegyél esetet a `self/` mappába is: egy elrontott másolatot, amelyre jeleznie kell.

## Automatikus futás (GitHub Actions)

A `.github/workflows/tesztek.yml` minden feltöltéskor lefut a `main`-en és a `claude/` ágakon, a `main`-be nyitott pull requesteknél is; kézzel az Actions fülön indítható. Négy
párhuzamos rész: böngésző nélküli csomagok, `quiz`, `regression`, `self`. A böngészős részek jelentése a futás oldaláról 14 napig letölthető. Csak ellenőriz: nem telepít, nem ír a
repóba, titkot nem használ.

Pull requestnél a `tests/kiadas.js` is fut: ha az app változott, de az `sw.js` `CACHE_VERSION`-je nem, hibát jelez. Kézzel: `node tests/kiadas.js origin/main`.

## Futás friss klónból

Azt mutatja, hogy a tesztek a repóból önmagukban, a fejlesztő gépén maradt fájlok nélkül is működnek. Külön vezetjük, mert mást
igazol, mint a munkamappában végzett futás.

| Mikor | Állapot | Honnan | Mi futott | Eredmény |
|---|---|---|---|---|
| 2026-12-22 | `f93810d` | helyi klón | `--static`; `--lessons=101-102 --only=quiz` | nincs hiba — a többi csomag itt **nem** futott |
| 2026-12-22 | `30ce445` | GitHub, a munkaág új klónja | a teljes csomag (`node tests/run.js`) | nincs hiba, kilépési kód 0 |
| 2026-12-23 | `ee0c561` | GitHub Actions, üres Ubuntu | mind az öt csomag, négy részben | nincs hiba, 4 perc |

Az első kettő olyan gépen futott, ahol a Playwright és a Chromium már telepítve volt; a harmadik üres gépen, a telepítéssel együtt.
