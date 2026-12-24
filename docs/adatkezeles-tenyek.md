# Adatkezelési tények a jogi dokumentumokhoz

Alapanyag az ÁSZF-hez és az adatvédelmi nyilatkozathoz, **nem jogi szöveg és nem jogi tanács**. Csak azt írja le, mit csinál a program (a munkaág kódja, 2026-12-24).
A kész szöveget jogásznak kell ellenőriznie.

## 1. Milyen adat, hol

| Adat | Mikor | Hol |
|---|---|---|
| E-mail-cím, jelszó, megadott vagy Google-fiókból kapott név | regisztráció, belépés | Firebase Authentication (Google); a jelszót a HanziFlow nem tárolja |
| Tanulási haladás: út, válaszok ismétlési állapota, szókincs, jegyek, körök naplója időponttal, beállítások | belépve, kb. félpercenként | Firestore: `users/{uid}/apps/hanziflow` és `…/hanziflow-szokincs` |
| E-mail-cím még egyszer | belépve, minden mentéskor | ugyanott, az `email` mezőben |
| Ugyanez a haladás, valamint a belépett név és e-mail-cím | mindig, fiók nélkül is | a böngésző helyi tárolója; kijelentkezéskor a haladás az eszközön marad |

- A Firebase-projekt **közös a NihonCore-ral**: egy fiók mindkét apphoz tartozik.
- Süti, látogatottság-mérés, hirdetés nincs a kódban. (A Firebase-beállításban van mérési azonosító, de az Analytics nincs betöltve.)

## 2. Külső szolgáltatások, amelyek felé a böngésző kérést küld (az IP-cím is hozzájuk kerül)

| Szolgáltatás | Mire | Mit kap |
|---|---|---|
| GitHub Pages | az oldal kiszolgálása | a megnyitott oldal címe |
| Google Fonts | betűk | betűkérés |
| Google Fordító felolvasója (`translate.google.com/translate_tts`) | kiejtés | a felolvasott kínai szöveg |
| gstatic.com | Firebase-könyvtár | fájlkérés |
| Firebase Authentication, Firestore | fiók, felhőmentés | az 1. pont adatai |
| jsDelivr | animációs könyvtár | fájlkérés |

## 3. Amit a kiadás előtt el kell dönteni

1. 🔴 **A regisztráció olyan dokumentumok elfogadását kéri, amelyek még nem léteznek** (`pages/register.html`), és hivatkozás sincs hozzájuk. Google-belépésnél az elfogadás nem is jelenik meg.
2. 🔴 **Nincs fióktörlés és adatletöltés az appban.** Az „Előzmények törlése" csak a körök naplóját törli. Az elfogadott irány: 6. pont; a terv: `docs/adattorles-terv.md`.
3. 🔴 **A felolvasó nem hivatalos, szerződött szolgáltatás**: a Google Fordító nyilvános végpontja. Megszűnhet, korlátozhat, és tisztázandó, hogy nyilvános appban használható-e. Fizetős szolgáltatót
   egyelőre nem választunk (user-döntés, 2026-12-24): előbb a készülék saját kínai hangját kell valódi telefonon meghallgatni (`docs/telefonos-proba.md`, E rész).
4. Az e-mail-cím a Firestore-ban is tárolódik, pedig a fiókban már megvan. Ha nem kell, elhagyható.

## 4. Amit csak te tudsz megadni

- Az üzemeltető neve, címe, kapcsolattartó e-mail-címe; magánszemély vagy vállalkozás.
- Az éles Firestore helye (konzol → Firestore Database): EU-ban vagy azon kívül van-e.
- Meddig maradjon meg egy régóta nem használt fiók adata.
- Ingyenes marad-e az app, vagy lesz fizetős része.

## 5. Kérdések a jogásznak

- Kiskorúak: milyen életkortól regisztrálhatnak önállóan, és kell-e szülői hozzájárulás?
- A Google-betűk, a felolvasó és a jsDelivr betöltése előtt kell-e hozzájárulás, vagy elég a tájékoztatás?
- Az EU-n kívüli adattovábbítás (Google, GitHub, jsDelivr) jogalapja és leírása.
- A HSK név használata: az app nem hivatalos HSK-kiadvány, és ezt hol kell jelezni?
- A HanziFlow-adatok törlése, a közös fiók megtartásával elég-e a törlési joghoz, ha a teljes fiók törlése külön, kérésre történik? Milyen határidővel?

## 6. Fióktörlés: tények a döntéshez

**Döntés (user, 2026-12-24): B.** A HanziFlowban csak a HanziFlow-adatok törölhetők; a közös fiók törlése induláskor e-mailes kérelem, és csak átmeneti megoldás.
🔴 A kérelem a fiókot és mindkét app **felhőben** tárolt adatát törli; a NihonCore haladása az eszközökön megmarad, amíg annak nincs törlési funkciója. Mindkét appra kiterjedő teljes adattörlésnek ezért
nem nevezhető (user-döntés, 2026-12-24). Részletes terv: `docs/adattorles-terv.md` (a munkaágon megvalósítva; a valódi Firebase-próba még hátravan). Forrás: a két app kódja (HanziFlow munkaág, NihonCore `eddf822`). A Firebase saját viselkedését (★) a tesztprojektben kell igazolni.

| Mi | Hol | Kié |
|---|---|---|
| Fiók: e-mail-cím, jelszó, név | Firebase Authentication | közös |
| `users/{uid}` dokumentum: haladás, e-mail-cím | Firestore | NihonCore |
| `users/{uid}/apps/hanziflow`, `…/hanziflow-szokincs` | Firestore | HanziFlow |
| `hanziflow_…` kulcsok, köztük a mentés másolata és a félretett fiókok | minden használt böngésző | HanziFlow |
| `nihoncore_…` és `nc_…` kulcsok | minden használt böngésző, ugyanazon a címen | NihonCore |

Amire a terv épül:

1. **A felhőbeli dokumentum puszta törlése nem elég.** Mindkét app újra feltölti az itteni adatot, ha a felhőben nem talál semmit: egy másik eszköz visszahozná a törölt haladást. A HanziFlow-ban
   törlési jel kell, amelyet a többi eszköz is végrehajt. A mostani `erase()` ehhez kevés: a másik eszközön később szerzett eredményt szándékosan megtartja.
2. **A mentések is adatok:** a felhő `before` mezője, a `hanziflow_backup_v1` és a `hanziflow_account_<uid>` is törlendő, minden eszközön.
3. ★ **A fiók törlése az adatokat nem törli** a Firestore-ból, és a `users/{uid}` dokumentum törlése kódból sem törli az alatta lévő `apps` dokumentumokat (a konzolból igen). Előbb az adat, utoljára a fiók: fordított sorrendben a
   tanuló már nem férne hozzá a saját adatához.
4. ★ Más eszközön a belépés a fiók törlése után is érvényes maradhat legfeljebb kb. egy óráig: ezalatt egy nyitott NihonCore vagy HanziFlow gazdátlan adatot írhat vissza.
5. ★ Fiókot törölni csak friss belépéssel lehet, ezért jelszót vagy Google-megerősítést kell kérni közvetlenül előtte.
6. A NihonCore-ban nincs törlési jel, és nem ismeri fel, hogy a fiókot máshol törölték. A teljes törlés ezért **a NihonCore módosítása nélkül nem oldható meg biztonságosan** az appból.

| | A: a közös fiók és mindkét app adata | B: csak a HanziFlow-adatok |
|---|---|---|
| Mi vész el | a kínai **és** a japán haladás, a fiók | a kínai haladás |
| Rossz kattintás kára | a másik appban is visszavonhatatlan | csak itt |
| Mihez kell nyúlni | mindkét app, valószínűleg szerveroldali takarítás is | csak a HanziFlow |
| Mi marad meg | semmi | a fiók (e-mail-cím) és a NihonCore adatai |

**Elfogadott irány:** B készül el az appban, „HanziFlow-adataim törlése" néven, és ne „Fiók törlése" legyen a felirata, mert a fiók megmarad. A közös fiók törlése külön út: a kiadáskor e-mailben kérhető, és az
üzemeltető végzi a Firebase-konzolban; saját gomb csak akkor, ha a NihonCore is felkészült rá. A nyilatkozatnak mindkét utat le kell írnia, azzal együtt, hogy mi marad meg az eszközökön.
