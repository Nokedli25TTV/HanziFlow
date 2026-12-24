# Telefonos próba

Cím: a tesztkörnyezeté (`tesztkornyezet/README.md`). **Állapot: még nem történt meg.** Legalább egy Android (Chrome) és egy iPhone (Safari) kell hozzá; ami csak az egyiken sikerül, az nem kész.
Eredmény: ✔ jó · ✘ hibás (mit láttál) · – nem próbáltam.

## A. Hang

A hang a Google felolvasójától jön; ha az nem érhető el, a telefon saját kínai hangja szól. A gépi teszt hangot nem hall, ezért ez csak így ellenőrizhető.

| # | Lépés | Várt eredmény | Android | iPhone |
|---|---|---|---|---|
| A1 | HSK 1 · 1. lecke: egy mondat lejátszása. | Azonnal, kínaiul szól, érthető tempóban. | | |
| A2 | Ugyanott a párbeszéd végighallgatása. | A mondatok sorban jönnek, nem vágják el egymást. | | |
| A3 | Tónus-tréner → hallás után, 10 kérdés. | Minden kérdésnél szól; a négy tónus megkülönböztethető. | | |
| A4 | Pinyin-tábla: ugyanaz a szótag négy tónussal. | Négy különböző tónus, a jelöltnek megfelelő. | | |
| A5 | Próbavizsga, HSK 2, hallás rész. | Kétszer hallgatható meg; a kérdés léptetésekor az előző hang elhallgat. | | |
| A6 | Szókincs-kör, hang kérdésként. | Szól, vagy látható üzenet jelzi, hogy nem elérhető. | | |
| A7 | iPhone: néma kapcsoló bekapcsolva, majd A1 újra. | Írd fel, szól-e. | – | |
| A8 | Fülhallgatóval, közben a képernyő zárolása és feloldása. | Az app nem fagy le, a következő hang rendben szól. | | |

## B. Telepítés

| # | Lépés | Várt eredmény | Android | iPhone |
|---|---|---|---|---|
| B1 | Android: a felajánlott „Telepítés" gomb vagy a Chrome menüje. iPhone: Megosztás → Főképernyőhöz adás. | Ikon a kezdőképernyőn, „HF TESZT" néven. | | |
| B2 | Megnyitás az ikonról. | Címsor nélkül, teljes képernyőn indul; a menü nem lóg a telefon alsó sávjába. | | |
| B3 | Belépés e-maillel, majd kijelentkezés és belépés Google-fiókkal a telepített appban. | Mindkettő sikerül, és az app belépve marad. | | |
| B4 | Az app bezárása, egy nap múlva újranyitása. | A haladás megvan, a „Ma esedékes" az új nap számait mutatja. | | |

## C. Hálózat nélkül

Előtte: az app megnyitása wifin, várakozás kb. egy percig (a leckék a háttérben töltődnek le), majd **repülő üzemmód**, és az app teljes bezárása.

| # | Lépés | Várt eredmény | Android | iPhone |
|---|---|---|---|---|
| C1 | Megnyitás az ikonról. | A kezdőlap a saját haladással megjelenik. | | |
| C2 | Egy-egy lecke megnyitása a HSK 1-ből, 3-ból és 6-ból (olyat is, amelyet még nem nyitottál meg). | Mind megnyílik, a kínai szöveg helyes írásjegyekkel látszik. | | |
| C3 | „Ma esedékes": szavak ismétlése, utána a leckekérdések. | Mindkét kör végigvihető, a szám a kezdőlapon csökken. | | |
| C4 | Egy lecke gyakorló köre és egy témazáró. | Végigvihető, az eredmény megjelenik. | | |
| C5 | Hang lejátszása. | A telefon saját hangja szól, vagy üzenet jön; az app használható marad. | | |
| C6 | Hálózat vissza, „Szinkronizálás most", majd megnézés egy másik eszközön. | A hálózat nélkül elért eredmény ott is megjelenik. | | |

## D. Kezelhetőség

| # | Lépés | Várt eredmény | Android | iPhone |
|---|---|---|---|---|
| D1 | Minden gyakorló modul elindítása. | Az indítógombot semmi nem takarja. | | |
| D2 | Pinyin beírása, nyitott billentyűzettel. | A mező és az ellenőrző gomb látszik. | | |
| D3 | Sötét téma, a rendszer nagyított betűmérete. | Semmi nem lóg ki, minden olvasható. | | |

## E. A készülék saját kínai hangja (döntéshez)

Hálózattal az app a Google hangját játssza, ezért ezt **repülő üzemmódban** kell kipróbálni, az app teljes bezárása és újranyitása után. A csend is eredmény: írd fel, ha nem szól, és hogy jött-e üzenet.
Ha nem szól, nézd meg a telefon beállításaiban, van-e letöltött kínai (kínai szárazföldi, 普通话) felolvasóhang, és azzal is próbáld meg.

| # | Lépés | Mit írj fel | Android | iPhone |
|---|---|---|---|---|
| E1 | Egy HSK 1-es lecke mondata. | Szól-e; mandarin-e (nem kantoni); kellett-e hozzá hangot letölteni. | | |
| E2 | Tónus-tréner → hallás után, 10 kérdés. | Hány tónus volt tisztán felismerhető a 10-ből. | | |
| E3 | Pinyin-tábla: egy szótag négy tónussal. | Egy-egy szótagnál is jól szól-e, vagy elnyeli a tónust. | | |
| E4 | Egy párbeszéd végig. | Természetes-e a tempó, sorban jönnek-e a mondatok. | | |
| E5 | Ugyanez a mondat hálózattal, a Google hangjával. | Melyik jobb, és mennyivel. | | |

A döntés ezután születik meg; fizetős szolgáltatót addig nem választunk (user-döntés, 2026-12-24).
