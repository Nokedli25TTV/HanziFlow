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
2. 🔴 **Nincs fióktörlés és adatletöltés az appban.** Az „Előzmények törlése" csak a körök naplóját törli. Dönteni kell: saját funkció készüljön, vagy kérésre, kézzel történjen, megadott határidővel. A fiók
   közös, ezért a törlés a NihonCore-t is érinti.
3. 🔴 **A felolvasó nem hivatalos, szerződött szolgáltatás**: a Google Fordító nyilvános végpontja. Megszűnhet, korlátozhat, és tisztázandó, hogy nyilvános appban használható-e. Kiváltható a telefon saját
   hangjával vagy fizetős felolvasóval.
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
