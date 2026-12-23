# A szókincs adatainak készítése

Az app nem tölti be ezt a mappát. A Szókincs oldal két adatfájlja innen készül, **kézzel egyiket se szerkeszd**:

```bash
node szokincs/keszit.js
```

| Fájl | Mi ez |
|---|---|
| `dontesek.js` | a kézi döntések: azonos írású szavak összevonása vagy szétválasztása, szófaj, a mondatválasztás felülbírálatai |
| `keszit.js` | a leckék szólistáiból és a döntésekből előállítja a kimenetet |
| `mondat-nelkul.csv` | a példamondat nélküli szavak, átnézésre; ahol van, meglévő szövegrészből vett jelöltekkel |
| `../js/data/vocab.js`, `../js/data/vocab-examples.js` | kimenet: a szavak és a példamondatok |
| `../tests/fixtures/szokincs-azonositok.txt` | a kiadott azonosítók; csak bővülhet |

## Mikor kell futtatni

Ha egy leckében szó vagy példamondat változik. A `node tests/run.js --static` jelzi, ha a kimenet elavult.

## Szabályok

- **Azonosító:** `írásjegy|pinyin`; ha ugyanannak az írásképnek és ejtésnek több jelentése külön szó, a másodiktól `|2`, `|3`. A tanuló haladása
  ehhez kötődik, ezért kiadott azonosító nem tűnhet el: a készítő ilyenkor hibával megáll.
- **Azonos írású szavak:** semmi nem vonódik össze magától. Ha egy szó második helyen is felbukkan, a készítő addig nem készít fájlt, amíg a
  `dontesek.js`-ben nincs róla sor (jelentés és szófaj szerint átnézve). Most 107 ilyen szó van: 102 összevonva, 5 kettéválasztva (口 站 花 交 包).
- **Példamondat:** csak meglévő, teljes leckemondat, változtatás nélkül. Találat az, ahol a mondat jelölésében pontosan ez a szó áll, vagy egymás melletti
  jelölések pontos összege (吃 + 饭 = 吃饭). A szórészlet nem számít (亮 a 漂亮-ban). Elsőként a szó saját leckéje jön; a kettéválasztott szavaknál csak az.
- **Mondat nélküli szó:** mondat nélkül kerül be, és a `mondat-nelkul.csv`-be. Mondatot ide írni csak jóváhagyás után szabad.

## Bővítés az általános HSK-szólistával (később)

Az új forrás szavai ugyanezen az úton jönnek: a meglévő azonosítóval egyező szóról döntés kell (ugyanaz a jelentés, vagy új `|2`), az új szavak a lista
bővítéseként új azonosítót kapnak. A meglévő azonosítók és a rájuk épülő haladás közben nem változnak.
