# Tesztkörnyezet

Egy külön Firebase-projekt adja a próbafiókokat, az adatbázist **és** a https-es címet (Firebase Hosting). Az éles projekthez, a `main` ághoz és a GitHub Pageshez egyik lépés sem nyúl.
Az app itt „TESZT" jelet visel a lap tetején, a címsorban és a telepített ikon alatt.

## Egyszeri beállítás

1. **Projekt:** [Firebase-konzol](https://console.firebase.google.com) → új projekt, például `hanziflow-proba`. Google Analytics nem kell. Utána: Project settings → Your apps → Web app (`</>`) → a megjelenő
   `firebaseConfig = { … }` részletet mentsd ide: `tesztkornyezet/beallitas.txt`. A fájl nem kerül a repóba.
2. **Belépés:** Authentication → Sign-in method → kapcsold be: Email/Password és Google.
3. **Adatbázis:** Firestore Database → Create database → **production mode**, európai hely (például `eur3`). A helyet később nem lehet módosítani.
4. **Gép:** Node.js 22 vagy újabb, és a munkaág letöltve. Belépés egyszer: `npx firebase-tools login`.

## Feltöltés (minden új változatnál)

```
node tesztkornyezet/keszit.js
cd tesztkornyezet/ki
npx firebase-tools deploy --only hosting,firestore:rules
```

Cím: `https://<projekt>.web.app`. A készítő megáll, ha a beállítás az éles projekté, vagy ha az éles azonosító a másolatban bárhol megmaradna.

## A próbák

| Sorrend | Leírás |
|---|---|
| 1. Szabályok, két eszköz, fiókváltás, jelszó-levél | `docs/szinkron-proba.md` |
| 2. Telefon: hang, telepítés, offline | `docs/telefonos-proba.md` |

Csak próbafiókkal, kitalált adatokkal. Ha egy lépés mást mutat, mint a leírás, írd fel az eszközt, a böngészőt és a lépés számát: ebből javítható.

**Amit ez a környezet nem igazol:** az éles projekt szabályait. Ott a NihonCore szabályai is élnek, ezért kiadás előtt az éles konzol Rules Playground részében is végig kell nézni a
`docs/szinkron-proba.md` 1. pontjának táblázatát.

## Utána

A tesztprojekt a konzolban törölhető (Project settings → Delete project); a próbafiókok és az adataik ezzel megszűnnek.
