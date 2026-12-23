# HanziFlow 2.0 — szakaszterv

Új külső, komoly szókincstanulás, a mostani tananyag és minden funkció megtartásával.
Arculatterv (vászon, a user fiókjában): https://claude.ai/artifact/AUxn9RNsZCwAyjhY2tdD9x

**Állapot (2026-12-23):** az arculat javaslat, a user jóváhagyására vár. Az app kódja még a régi.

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
| Egyedi szó a leckékben | 1611 (HSK 1–6: 212 · 198 · 277 · 293 · 320 · 311) | ez a szókincsmodul induló készlete |
| Ebből van saját mondata a leckékben | 1509 | 102 szóhoz példamondatot kell írni |
| Szólista mérete önállóan | kb. 71 KB | a szókincshez nem kell a teljes tananyag |
| `course.js` | 2,4 MB (tömörítve 621 KB) | minden lecke megnyitása az összes leckét betölti; szintenként szét kell bontani |
| Felhő-dokumentum korlátja | 1 MiB | 1611 szó állapota kb. 215 KB: a szókincsnek saját dokumentum kell |
| Mostani betű (Figtree) | hiányzik belőle: ǐ ǒ ǔ ǖ ǘ ǚ ǜ | ma ezek másik betűvel jelennek meg; az Onest mindet tudja |

A hivatalos HSK 1–6 lista a régi rendszerben kb. 5000 szó. Az 1611 szó tehát a leckék szókincse, nem a teljes HSK-lista;
a felületen ezt így is kell kiírni.

## Szakaszok

### 1. A jelenlegi változat lezárása
- Kész: a teljes tesztcsomag hibátlan (`2079ad3`).
- Hátravan, csak kézzel ellenőrizhető: hang valódi telefonon, belépés és szinkron két eszközön, offline mód.

### 2. Arculat és elemkészlet
- A tokenek (`css/style.css` `:root`) cseréje; a nevek maradnak, így az oldalak nem törnek el.
- Közös elemek: fejléc, oldalsáv, alsó sáv, gomb, kártya, címke, haladássáv, kérdéskártya, visszajelzés, táblázat; világos és sötét.
- Kész, ha: minden elem egy próbaoldalon mindkét témában látszik, a szövegkontraszt legalább 4,5:1.

### 3. Kezdőlap és navigáció
- Asztali oldalsáv: Kezdőlap · Tanulási út · Szókincs · Gyakorlás · Vizsgák · Statisztika. Mobil lebegő sáv: Kezdőlap · Út · Szókincs · Gyakorlás · Profil.
- Kezdőlap: folytatás, mai cél és sorozat, esedékes ismétlés, haladás szintenként. A tanulási út saját oldalt kap; a régi `index.html#path` cím is odavisz.
- A Szókincs menüpont csak az 5. szakasszal együtt jelenik meg (addig nem vezethet üres oldalra).

### 4. A meglévő oldalak
- Sorrend: lecke → gyakorló modulok → dolgozatok és próbavizsga → statisztika → belépés.
- Közben a `course.js` szintenkénti bontása. A leckék és a kvízkérdések azonosítója nem változhat.
- Oldalanként külön commit; az elemek `id`-je marad, hogy a meglévő tesztek végig őrizzék a működést.

### 5. Szókincs és FSRS
- Adat: a leckékből gépileg előállított szólista (`js/data/vocab.js`); teszt ellenőrzi, hogy egyezik a leckékkel.
- A szó azonosítója az írásjegy + pinyin, nem a listabeli sorszám (长, 还, 得: két-két olvasat, így 1614 kártya).
  48 szónak több leckében eltérő a magyar jelentése: ezeket egy kártyán kell összevonni.
- Ütemező: FSRS négy válasszal (Újra, Nehéz, Jó, Könnyű); a nyílt `ts-fsrs` (MIT) vagy annak elve alapján írt kis saját modul. A leckekérdések mostani ismétlése (`srs_v1`) változatlan marad mellette.
- Irányok: írásjegy → jelentés, jelentés → írásjegy, hang → jelentés. Napi új szavak száma állítható.
- Egy szó akkor kerül be, ha a leckéje elkészült, vagy ha a tanuló kézzel hozzáadja.

### 6. Ismétlés, statisztika, szinkron
- Közös „Ma esedékes" sor: szavak és leckekérdések együtt.
- Statisztika: megtartás, várható napi terhelés, nehéz szavak.
- A szókincs saját felhő-dokumentumban, szavanként összefésülve: két eszköz nem írhatja felül egymást.

### 7. Teljes ellenőrzés
- Telefon, tablet, asztal; világos és sötét; a teljes tesztcsomag; régi mentésből frissítés adatvesztés nélkül; betöltési idő.

## Adatvédelem az átállásnál

- A meglévő `hanziflow_*` kulcsok neve és szerkezete nem változik; az új adat új kulcsba kerül.
- Új teszt: egy mai mentéssel megnyitott új változat minden oldalon végigfut, utána a régi kulcsok tartalma azonos.

## Nyitott döntések

1. Arculat: a „Kék porcelán" irány jóváhagyása.
2. Szókincs köre: induláskor a leckék 1611 szava (javaslat), a teljes HSK-lista később, külön szakaszban.
