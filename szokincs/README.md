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
| `atnezes.js` | a mondat nélküli kártyák szófaja és a mondatjelöltek: előzetes vélemény, megjegyzés, állapot |
| `mondat-nelkul.md`, `mondat-nelkul.csv` | kimenet: a mondat nélküli kártyák és a jelöltek, átnézésre (olvasható, illetve táblázatkezelőbe való) |
| `sajat.js` | saját mondatok tervezetei a mondat nélküli kártyákhoz: mondat, fordítás, előzetes vélemény, megjegyzés, állapot |
| `sajat-mondatok.md`, `sajat-mondatok.csv` | kimenet: ugyanezek átnézésre, HSK-szintenként |
| `../js/data/vocab.js`, `../js/data/vocab-examples.js` | kimenet: a szavak és a példamondatok |
| `../js/data/pinyin-words.js` | kimenet: a Pinyin-tábla szavai és hangpéldái |
| `../tests/fixtures/szokincs-azonositok.txt` | a kiadott azonosítók; csak bővülhet |

## Szó és kártya

- **Szó:** lexikai egység, egy írásalak. Most 1611.
- **Kártya:** egy tanulható jelentés vagy olvasat; ehhez tartozik az azonosító, a példamondat és a tanuló haladása. Most 1619, mert nyolc szónak két
  kártyája van (口 站 花 交 包: két jelentés; 长 还 得: két olvasat).
- **Mondat:** 1524 kártyának van (1492 a szó leckéiből, 32 külön jóváhagyva), 95-nek nincs. Szavakban számolva 1516-nak minden kártyáján van, 95-nek egyen sincs.
  Kártyaszámot szószámból kivonni nem szabad (1611 − 1524 nem jelent semmit).

## Mikor kell futtatni

Ha egy leckében szó vagy példamondat változik. A `node tests/run.js --static` jelzi, ha a kimenet elavult.

## Szabályok

- **Azonosító:** `írásjegy|pinyin`; ha ugyanannak az írásképnek és ejtésnek több jelentése külön szó, a másodiktól `|2`, `|3`. A tanuló haladása
  ehhez kötődik, ezért kiadott azonosító nem tűnhet el: a készítő ilyenkor hibával megáll.
- **Azonos írású szavak:** semmi nem vonódik össze magától. Ha egy szó második helyen is felbukkan, a készítő addig nem készít fájlt, amíg a
  `dontesek.js`-ben nincs róla sor (jelentés és szófaj szerint átnézve). Most 107 ilyen írásjegy + ejtés pár van: 102 összevonva, 5 kettéválasztva (口 站 花 交 包).
- **Példamondat:** csak meglévő, teljes leckemondat, változtatás nélkül. Találat az, ahol a mondat jelölésében pontosan ez a szó áll, vagy egymás melletti
  jelölések pontos összege (吃 + 饭 = 吃饭). A szórészlet nem számít (亮 a 漂亮-ban). Elsőként a szó saját leckéje jön; a kettéválasztott szavaknál csak az.

## Mondat nélküli kártyák

- A rossz példamondat rosszabb, mint a hiányzó. Más jelentésű vagy más szófajú mondat nem kerülhet be azért, hogy ne legyen üres a kártya.
- A mondat nélküli kártya teljes értékűen tanulható: ugyanúgy sorra kerül, ismételhető és számít a haladásba.
- Minden jelöltnél öt dolgot kell ellenőrizni: a jelentés pontosan a kártyáé · a szófaj egyezik · a kínai mondat természetes · a pinyin és a tónusok helyesek · a magyar
  fordítás pontos és természetes.
- **Állás (user-döntés, 2026-12-23):** a 41 jelöltből 32 jóváhagyva és bekötve (hatnak a magyar fordítása javítva), 9 elutasítva. A maradék 95 kártyára mondat automatikusan nem kerül (tervezetek: „Saját mondatok”).
- Az `atnezes.js` előzetes véleménye (megfelel / kérdéses / nem) géppel segített első szűrés, nem anyanyelvi ellenőrzés. Az állapotot (átnézésre vár / jóváhagyva / elutasítva;
  „nem használt" = a kártya másik mondatot kapott) csak a user döntése után szabad átírni. A készítő csak a jóváhagyott mondatot teszi az app adataiba; a javított magyar fordítás a sor utolsó mezője.
- A jelölt csak az app szó szerint meglévő mondata lehet; ezt, a fordítás egyezését és a pinyin teljességét a készítő ellenőrzi.
- Később minden szóhoz saját, természetes mondat készül, pinyinnel és magyar fordítással. Ezek is külön tartalmi ellenőrzési állapotot kapnak, és jóváhagyásig nem jelennek meg.

## Saját mondatok

- A 95 mondat nélküli kártyához egy-egy saját tervezet készült (`sajat.js`), **mind átnézésre vár, egy sincs az appban**. Mesterséges intelligencia írta őket, anyanyelvi beszélő nem ellenőrizte.
- **Döntés átvezetése:** a sor ötödik mezője `'jóváhagyva'` vagy `'elutasítva'` lesz (csak a user döntése után), aztán `node szokincs/keszit.js`. A jóváhagyott mondat ekkor kerül a kártyára.
- **Írás közben:** rövid, magában is érthető mondat, amelyből látszik a szó jelentése; a szavak lehetőleg a kártya szintjéig tanultak közül valók, a pinyin a leckék jelölését követi. Az eltérés a megjegyzésben áll.
- A készítő ellenőrzi, hogy a szó önálló szóként és a kártya ejtésével áll-e a mondatban, teljes-e a jelölés, és van-e fordítás. A teszt ugyanazt a szótag- és tónusellenőrzést futtatja, mint a leckéken, és
  figyeli, hogy jóváhagyás nélküli mondat ne legyen az app adatai között. **Azt, hogy a mondat természetes-e, egyik sem tudja eldönteni.**

## Bővítés az általános HSK-szólistával (később)

Az új forrás szavai ugyanezen az úton jönnek: a meglévő azonosítóval egyező szóról döntés kell (ugyanaz a jelentés, vagy új `|2`), az új szavak a lista
bővítéseként új azonosítót kapnak. A meglévő azonosítók és a rájuk épülő haladás közben nem változnak.
