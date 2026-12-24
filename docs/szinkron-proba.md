# Az éles szinkronpróba

A haladás két Firestore-dokumentumba kerül: `users/{uid}/apps/hanziflow` (út, jegyek, napló, ismétlés, beállítások) és `users/{uid}/apps/hanziflow-szokincs` (szókincs).
A tesztcsomag mindkettőt hamis Firestore-ral ellenőrzi (`tests/regression/sync.js`, `vocab-sync.js`). Hogy a **valódi** szabályok átengedik-e, és a valódi tranzakció két eszközön
is jól fut-e, azt csak bejelentkezve lehet kipróbálni. **Állapot: még nem történt meg.**

## 1. A Firestore-szabály

Firebase-konzol → Firestore Database → Rules. A meglévő szabályok maradjanak; a `match /databases/{database}/documents { … }` blokkon belülre kerüljön:

```
match /users/{uid}/apps/{app} {
  allow read, write: if request.auth != null
                     && request.auth.uid == uid
                     && app in ['hanziflow', 'hanziflow-szokincs'];
}
```

A szabályt először a konzol Rules Playground részében próbáld ki, mindkét dokumentumra:

| Művelet | Bejelentkezve | Várt eredmény |
|---|---|---|
| get és update: `/users/A/apps/hanziflow-szokincs` | A felhasználóként | engedélyezve |
| get és update: `/users/A/apps/hanziflow-szokincs` | B felhasználóként | tiltva |
| get: `/users/A/apps/hanziflow-szokincs` | bejelentkezés nélkül | tiltva |

Ha egy tiltott sor átmegy, egy másik, tágabb meglévő szabály engedi: azt kell szűkíteni.

## 2. Hol próbálható

**User-döntés (2026-12-23): a GitHub Pages forrását nem állítjuk át a fejlesztői ágra.** Az élő oldal minden látogatója a fejlesztés alatt álló
változatot kapná. A próba **külön tesztkörnyezetben** történik, a `main`-be olvasztás **előtt**. Ami ehhez kell:

- a munkaág egy másik, https-es címen (nem az élő oldalon), és
- egy külön Firebase-projekt, hogy a próba ne érje el az éles tanulói adatokat és szabályokat.

Mindkettőt egyetlen külön Firebase-projekt adja; a beállítás és a feltöltés lépései: `tesztkornyezet/README.md`. A készítő a beállítást csak a másolatban cseréli le, a repóban
a `js/auth.js` változatlan marad. A projektet a tulajdonos hozza létre; amíg nincs meg, a kétgépes próba nem végezhető el.

## 3. Két eszköz

Mindkét eszközön ugyanaz a próbafiók. A felhőmentés magától fél percenként fut; azonnal: fiók menü → „Szinkronizálás most".

| # | Lépés | Várt eredmény |
|---|---|---|
| 1 | A: néhány szó ismétlése, szinkronizálás. B: bejelentkezés, szinkronizálás. | B-n ugyanazok a szavak és számok látszanak. |
| 2 | Mindkettőn repülő üzemmód. A: egy szó ismétlése. B: **ugyanannak** a szónak az ismétlése később, más válasszal. Hálózat vissza, A, majd B, majd ismét A szinkronizál. | Mindkettőn a későbbi (B) válasz ütemezése áll. A korábbi válasz nem adódik hozzá. |
| 3 | Offline. A: egy szó ismétlése. B: ugyanez a szó „Tudom" jelölést kap. Hálózat vissza, szinkron mindkettőn. | Mindkettő megmarad: az ismétlés és a jelölés is. |
| 4 | Offline. A és B: **különböző** szavak ismétlése. Szinkron mindkettőn. | Minden szó haladása megvan mindkét eszközön. |
| 5 | A konzolban nézd meg az `apps/hanziflow` és az `apps/hanziflow-szokincs` dokumentumot. | Mindkettő létezik; a második `vocab` mezője nem üres. |

A tanulói adat ugyanígy, ugyanazzal a fiókkal:

| # | Lépés | Várt eredmény |
|---|---|---|
| 6 | C: egy harmadik böngésző, fiók nélkül: egy lecke elvégzése, majd belépés. | A lecke megmarad, és mellette megjelenik A és B minden leckéje. |
| 7 | Offline. A: egy dolgozat 5-ösre. B: **ugyanaz** a dolgozat rosszabb jegyre, később. Szinkron A, B, A. | Mindkettőn 2 kísérlet, a legjobb jegy 5, az utolsó a B-é. |
| 8 | Offline. A és B: egy-egy tónuskör. Szinkron A, B, A. | A Statisztika kérdésszáma mindkettőn a kettő összege; újabb szinkron nem növeli. |
| 9 | A: Statisztika → Előzmények törlése, szinkron. B: szinkron. | B-n is eltűnnek a körök; a leckék, jegyek megmaradnak. |
| 10 | A: kijelentkezés, belépés egy **másik** próbafiókkal, majd vissza az elsővel. | A másik fiók üresen indul; visszatérve az első fiók haladása hiánytalan. |
| 11 | Jelszó-visszaállítás a próbafiókkal: levél kérése, új jelszó, belépés. | A levél magyarul megérkezik, a haladás változatlan. |
| 12 | Hálózattal, egyszerre: A és B ugyanabban a percben fejez be egy-egy kört, majd mindkettőn „Szinkronizálás most". | Egyik kör sem vész el; még egy szinkron után a két eszköz számai egyeznek. |
| 13 | Jelszó-visszaállítás olyan címre, amelyhez nincs fiók. | Szóról szóra ugyanaz az üzenet, mint a 11. lépésnél; levél nem jön. |

## 4. Próba a saját mentésed másolatával

A böngésző konzoljában (az élő oldalon, F12) ez csak olvas, és a vágólapra másolja a mentést:
`copy(JSON.stringify(Object.fromEntries(Object.keys(localStorage).filter(k => /^hanziflow_.*_v1$/.test(k) && k !== 'hanziflow_backup_v1').map(k => [k, JSON.parse(localStorage[k])])), null, 1))`

Mentsd el `tests/fixtures/sajat/enyem.json` néven (a mappa nem kerül a repóba), majd `node tests/run.js --only=regression --static`: az átalakítás, az ismétlés és a visszaállítás
ezzel a másolattal is lefut. Az élő adathoz a próba nem fér hozzá.

## 5. Visszaállítás

- **Régi app-változatra** semmi teendő: a felhő `data` mezőjét a régi változat is olvassa.
- **Az első összefésülés előtti állapotra**, eszközönként, belépve, a konzolból: `await HanziFlowSync.restoreBackup()`. Ez a felhő dokumentumát is visszaállítja, és megállítja a szinkront
  azon az eszközön. Az azóta szerzett eredmény ezzel elvész (a körök naplója nem), ezért csak végszükségre. Újraindítás: `HanziFlowSync.resume()`.

Ha a fiók menüben hiba látszik, vagy a böngésző konzolján `[Sync] HIBA` vagy `[Sync] SZÓKINCS HIBA` áll, a szabály nem engedi az írást. A haladás ilyenkor is megmarad az eszközön.
