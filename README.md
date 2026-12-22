# HanziFlow 汉

Kínai (mandarin) nyelvtanuló webapp magyarul, kezdőknek.

- **Tanulási út**: előkészítő fejezet a kiejtésről (pinyin, a négy tónus, semleges tónus), utána leckék a HSK 1–6 szint témái szerint (110 lecke; a HSK 6 szintzárója és próbavizsgája készül).
- **Leckék** lapozós menetben: párbeszéd, nyelvtani pontok saját magyarázattal, példamondatok felolvasással, gyors kérdések, ellenőrző kör, hallás utáni kör, olvasás.
- **Pinyin a hanzi fölött**, ki- és bekapcsolható; minden kínai mondat meghallgatható.
- **Tónus-tréner**: a négy tónus hallás után, az ékezetekből és kétszótagú szavakban.
- **Pinyin-tábla**: minden szótag a négy tónussal, és a szavak pinyinjének beírása ellenőrzéssel (HSK 1–6).
- **Mérőszavak**: 个, 本, 张, 条… (HSK 1–5) csoportonként, gyakorlás szókapcsolatban, mondatban és számolásban.
- **Mondat-Mester**: a kínai szórend szabályai (HSK 1–5), a szavak sorba rakása és a szócskák (吗, 呢, 的, 了, 得, 之, 所…) kitöltése.
- **Dátum, idő, pénz**: számok, dátumok, időpontok és árak olvasása, kimondása és hallás utáni felismerése, minden körben új feladatokkal.
- **HSK próbavizsga**: HSK 1–5 szintű próbavizsga időre (hallás, olvasás, írás), pontszámmal és a válaszok átnézésével.
- **Dolgozatok**: témazáró öt-öt lecke után és szintzáró (HSK 1–6; a HSK 6 szintzárója még készül), iskolai jeggyel; a hibák bekerülnek a napi ismétlésbe.
- **Időzített ismétlés** a leckék kérdéseiből, **napi cél** és **sorozat**, **statisztika** aktivitás-naptárral.
- Bejelentkezés nélkül is teljes (minden a böngészőben marad); fiókkal szinkronizál. Telepíthető (PWA).

Sima HTML / CSS / JavaScript, keretrendszer és build nélkül. Élő változat: GitHub Pages.

A tananyag (magyarázatok, párbeszédek, példamondatok, kérdések) saját szöveg.

## Tesztek

A leckék, a kvízek és a felület ellenőrzései a `tests/` mappában vannak: `node tests/run.js`
(böngésző nélkül: `node tests/run.js --static`). Telepítés és leírás: [tests/README.md](tests/README.md).
