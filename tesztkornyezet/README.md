# Tesztkörnyezet

Egy külön Firebase-projekt adja a próbafiókokat, az adatbázist **és** a https-es címet (Firebase Hosting). Az éles projekthez, a `main` ághoz és a GitHub Pageshez egyik lépés sem nyúl.
Az app itt „TESZT" jelet visel a lap tetején, a címsorban és a telepített ikon alatt.

## Egyszeri beállítás

1. **Projekt:** [Firebase-konzol](https://console.firebase.google.com) → új projekt, például `hanziflow-proba`. Google Analytics nem kell. Utána: Project settings → Your apps → Web app (`</>`) → a megjelenő
   `firebaseConfig = { … }` részletet mentsd ide: `tesztkornyezet/beallitas.txt`. A fájl nem kerül a repóba.
2. **Belépés:** Authentication → Sign-in method → kapcsold be: Email/Password és Google.
3. **Adatbázis:** Firestore Database → Create database → **production mode**, európai hely (például `eur3`). A helyet később nem lehet módosítani.
4. **Gép:** Node.js 22 vagy újabb, és a munkaág letöltve. Belépés egyszer: `npx firebase-tools login`.

## A szabályok: mindig a teljes készlet

A Firestore-szabályok összeadódnak: ha bármelyik blokk enged valamit, azt egy másik nem tudja megtiltani. Ezért nem elég a HanziFlow új blokkját próbálni.

1. Az **éles** projekt konzolján (Firestore → Rules) másold ki a **teljes** szöveget. Ott semmit ne módosíts.
2. Tedd a `tesztkornyezet/szabalyok-teljes.rules` fájlba (nem kerül a repóba), és a HanziFlow régi blokkját cseréld a `firestore.rules` új `match /users/{uid}/apps/{app}` blokkjára. A NihonCore blokkja maradjon.
3. Előzetes ellenőrzés, hálózat nélkül: `node tests/szabalyok.js tesztkornyezet/szabalyok-teljes.rules`. Ha tilos művelet megy át, egy tágabb blokk engedi: azt kell szűkíteni, és ez külön döntés.
4. Hibátlan eredmény után a készítő ezt a fájlt teszi a tesztprojektbe a repó szabálya helyett.

Az éles projekt szabályait átírni vagy telepíteni csak külön jóváhagyással szabad.

## Feltöltés (minden új változatnál)

```
node tesztkornyezet/keszit.js
cd tesztkornyezet/ki
npx firebase-tools deploy --only hosting,firestore:rules
```

**A régi (kiadott) változat ugyanerre a címre** (`docs/szinkron-proba.md`, 21. és 26. lépés): `node tesztkornyezet/keszit.js --regi`, majd a másolatból csak `npx firebase-tools deploy --only hosting`. A lap tetején
„TESZT · RÉGI" áll. A git-történetből készül, a `main` ághoz nem nyúl; teljes klón kell hozzá. Utána a fenti paranccsal töltsd vissza az újat.

Cím: `https://<projekt>.web.app`. A készítő megáll, ha a beállítás az éles projekté, vagy ha az éles azonosító a másolatban bárhol megmaradna.

## A próbák

| Sorrend | Leírás |
|---|---|
| 1. Szabályok, két eszköz, fiókváltás, jelszó-levél | `docs/szinkron-proba.md` |
| 2. Telefon: hang, telepítés, offline | `docs/telefonos-proba.md` |

Csak próbafiókkal, kitalált adatokkal. Ha egy lépés mást mutat, mint a leírás, írd fel az eszközt, a böngészőt és a lépés számát: ebből javítható.

**Amit ez a környezet nem igazol:** hogy az éles projektben valóban ugyanaz a szabálykészlet áll. Kiadás előtt az éles konzol szövegét újra össze kell vetni a kipróbálttal.

## Utána

A tesztprojekt a konzolban törölhető (Project settings → Delete project); a próbafiókok és az adataik ezzel megszűnnek.
