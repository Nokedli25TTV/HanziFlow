# A szókincs adatainak készítése

Az app nem tölti be ezt a mappát. A Szókincs oldal két adatfájlja és a Pinyin-tábla szólistája innen készül, **kézzel egyiket se szerkeszd**:

```bash
node szokincs/keszit.js
```

| Fájl | Mi ez |
|---|---|
| `dontesek.js` | a kézi döntések: azonos írású szavak összevonása vagy szétválasztása, szófaj, a mondatválasztás felülbírálatai |
| `keszit.js` | a leckék szólistáiból és a döntésekből előállítja a kimenetet |
| `pinyin-lista.js` | a Pinyin-tábla szavainak és hangpéldáinak szabályai (a `keszit.js` hívja) |
| `atnezes.js` | a pontosan illő leckemondat nélküli kártyák szófaja és a mondatjelöltek: előzetes vélemény, megjegyzés, állapot |
| `mondat-nelkul.md`, `mondat-nelkul.csv` | kimenet: ugyanezek a kártyák, a jelöltek és a saját mondatok állapota (olvasható, illetve táblázatkezelőbe való) |
| `sajat.js` | saját mondatok azokhoz a kártyákhoz, amelyekhez az appban nem volt illő mondat: mondat, fordítás, előzetes vélemény, megjegyzés, állapot |
| `sajat-mondatok.md`, `sajat-mondatok.csv` | kimenet: ugyanezek olvashatóan, HSK-szintenként, az állapotukkal |
| `../js/data/vocab.js`, `../js/data/vocab-examples.js` | kimenet: a szavak és a példamondatok |
| `../js/data/pinyin-words.js` | kimenet: a Pinyin-tábla szavai és hangpéldái |
| `../tests/fixtures/szokincs-azonositok.txt` | a kiadott azonosítók; csak bővülhet |

## Szó és kártya

- **Szó:** lexikai egység, egy írásalak. Most 1611.
- **Kártya:** egy tanulható jelentés vagy olvasat; ehhez tartozik az azonosító, a példamondat és a tanuló haladása. Most 1619, mert nyolc szónak két
  kártyája van (口 站 花 交 包: két jelentés; 长 还 得: két olvasat).
- **Mondat:** mind az 1619 kártyának van: 1492-nek a szó leckéiből, 32-nek az app más, külön jóváhagyott mondata, 95-nek jóváhagyott saját mondat. Kártyaszámot szószámból kivonni nem szabad.
- **Az 1619 a kártyák száma, nem a mondatoké.** A `HANZIFLOW_VOCAB_EXAMPLES` kártyánként egy bejegyzés, mind az 1619 érvényes mondatindex. A mondatlista (`HANZIFLOW_VOCAB_SENTENCES`) 1275 soros, mert 289 mondat több
  kártyán is áll (legfeljebb négyen); a saját mondat mindig csak egyen. Egyetlen régi mondat (这次我花的钱相当多。) két sorban is szerepel, azonos szöveggel; ez a kártyákon nem látszik. Az index érvényességét a teszt figyeli (`szókincs:mondatindex`).

## Mikor kell futtatni

Ha egy leckében szó vagy példamondat változik. A `node tests/run.js --static` jelzi, ha a kimenet elavult.

## Szabályok

- **Azonosító:** `írásjegy|pinyin`; ha ugyanannak az írásképnek és ejtésnek több jelentése külön szó, a másodiktól `|2`, `|3`. A tanuló haladása
  ehhez kötődik, ezért kiadott azonosító nem tűnhet el: a készítő ilyenkor hibával megáll.
- **Azonos írású szavak:** semmi nem vonódik össze magától. Ha egy szó második helyen is felbukkan, a készítő addig nem készít fájlt, amíg a
  `dontesek.js`-ben nincs róla sor (jelentés és szófaj szerint átnézve). Most 107 ilyen írásjegy + ejtés pár van: 102 összevonva, 5 kettéválasztva (口 站 花 交 包).
- **Példamondat:** magától csak meglévő, teljes leckemondat kerül a kártyára, változtatás nélkül; minden más mondathoz a user jóváhagyása kell. Találat az, ahol a mondat jelölésében pontosan ez a szó áll, vagy egymás melletti
  jelölések pontos összege (吃 + 饭 = 吃饭). A szórészlet nem számít (亮 a 漂亮-ban). Elsőként a szó saját leckéje jön; a kettéválasztott szavaknál csak az.

## Mondat nélküli kártyák

Most egy sincs. A szabályok a később felvett szavakra is érvényesek.

- A rossz példamondat rosszabb, mint a hiányzó. Más jelentésű vagy más szófajú mondat nem kerülhet be azért, hogy ne legyen üres a kártya.
- A mondat nélküli kártya teljes értékűen tanulható: ugyanúgy sorra kerül, ismételhető és számít a haladásba.
- Minden jelöltnél öt dolgot kell ellenőrizni: a jelentés pontosan a kártyáé · a szófaj egyezik · a kínai mondat természetes · a pinyin és a tónusok helyesek · a magyar
  fordítás pontos és természetes.
- **Állás (user-döntés, 2026-12-23):** a 41 jelöltből 32 jóváhagyva és bekötve (hatnak a magyar fordítása javítva), 9 elutasítva. A maradék 95 kártya saját mondatot kapott (lásd „Saját mondatok”).
- Az `atnezes.js` előzetes véleménye (megfelel / kérdéses / nem) géppel segített első szűrés, nem anyanyelvi ellenőrzés. Az állapotot (átnézésre vár / jóváhagyva / elutasítva;
  „nem használt" = a kártya másik mondatot kapott) csak a user döntése után szabad átírni. A készítő csak a jóváhagyott mondatot teszi az app adataiba; a javított magyar fordítás a sor utolsó mezője.
- A jelölt csak az app szó szerint meglévő mondata lehet; ezt, a fordítás egyezését és a pinyin teljességét a készítő ellenőrzi.
- Később minden szóhoz saját, természetes mondat készül, pinyinnel és magyar fordítással. Ezek is külön tartalmi ellenőrzési állapotot kapnak, és jóváhagyásig nem jelennek meg.

## Saját mondatok

- 95 kártyának egy-egy saját mondata van (`sajat.js`). **Mind a 95-öt a user hagyta jóvá (2026-12-24), és bekerült az appba.**
- 🔴 **A jóváhagyás nem anyanyelvi lektorálás.** A mondatokat mesterséges intelligencia írta, anyanyelvi beszélő nem ellenőrizte őket; ezt sehol ne állítsuk másként. A négy „kérdéses” előzetes vélemény (零, 冲动, 新能源, 换句话说)
  és a megjegyzések megmaradtak, hogy egy későbbi átnézés ezekkel kezdhesse.
- Új vagy átírt mondat megint „átnézésre vár” állapotból indul (a sor ötödik mezője nélkül).
- **Döntés átvezetése:** a sor ötödik mezője `'jóváhagyva'` vagy `'elutasítva'` lesz (csak a user döntése után), aztán `node szokincs/keszit.js`. A jóváhagyott mondat ekkor kerül a kártyára.
- **Írás közben:** rövid, magában is érthető mondat, amelyből látszik a szó jelentése; a szavak lehetőleg a kártya szintjéig tanultak közül valók, a pinyin a leckék jelölését követi. Az eltérés a megjegyzésben áll.
- A készítő ellenőrzi, hogy a szó önálló szóként és a kártya ejtésével áll-e a mondatban, teljes-e a jelölés, és van-e fordítás. A teszt ugyanazt a szótag- és tónusellenőrzést futtatja, mint a leckéken, és
  figyeli, hogy jóváhagyás nélküli mondat ne legyen az app adatai között (`tests/regression/szokincs-keszito.js`: mind a 95 sor minden állapotban, elírt állapottal is, és maga a parancs egy másolaton). **Azt, hogy a mondat természetes-e, egyik sem tudja eldönteni.**

## Bővítés az általános HSK-szólistával (később)

Az új forrás szavai ugyanezen az úton jönnek: a meglévő azonosítóval egyező szóról döntés kell (ugyanaz a jelentés, vagy új `|2`), az új szavak a lista
bővítéseként új azonosítót kapnak. A meglévő azonosítók és a rájuk épülő haladás közben nem változnak.
