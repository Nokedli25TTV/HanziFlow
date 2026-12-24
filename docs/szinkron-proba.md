# Az éles szinkronpróba

A haladás két Firestore-dokumentumba kerül: `users/{uid}/apps/hanziflow` (út, jegyek, napló, ismétlés, beállítások) és `users/{uid}/apps/hanziflow-szokincs` (szókincs). A „HanziFlow-adataim törlése"
után ezek új néven indulnak (`…-g1`, `…-g2`), és mellettük áll a törlési jel (`hanziflow-torles`).
A tesztcsomag ezt hamis Firestore-ral ellenőrzi (`tests/regression/sync.js`, `vocab-sync.js`, `torles.js`). Hogy a **valódi** szabályok átengedik-e, és a valódi tranzakció két eszközön
is jól fut-e, azt csak bejelentkezve lehet kipróbálni. **Állapot: még nem történt meg.**

## 1. A Firestore-szabály

A szabály szövege: `tesztkornyezet/firestore.rules`. A tesztprojektbe a **teljes éles szabálykészlet másolata** kerül, benne ezzel a blokkal; a lépések: `tesztkornyezet/README.md`, „A szabályok".
Előzetes ellenőrzés hálózat nélkül: `node tests/szabalyok.js <fájl>`. Az éles projekt szabályaihoz a próba alatt nem nyúlunk.

Feltöltés után a tesztprojekt konzoljában, a Rules Playground részben (A és B két próbafiók uid-je):

| Művelet | Bejelentkezve | Várt eredmény |
|---|---|---|
| get és update: `/users/A/apps/hanziflow-szokincs` | A | engedélyezve |
| get és update: `/users/A/apps/hanziflow-szokincs` | B, majd bejelentkezés nélkül | tiltva |
| get: `/users/A/apps/hanziflow-torles` | A | engedélyezve |
| get: `/users/A/apps/hanziflow-g1`, amíg A nem törölt | A | tiltva |
| delete: `/users/A/apps/hanziflow` | A | tiltva (törölni csak a jellel együtt lehet) |
| create: `/users/A/apps/hanziflow-torles`, `{ gen: 1 }` | A | tiltva |

Ha egy tiltott sor átmegy, egy másik, tágabb szabály engedi: azt kell szűkíteni.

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

## 4. „HanziFlow-adataim törlése"

Csak próbafiókkal. Előkészület: A és B eszközön ugyanaz a fiók, mindkettőn van haladás (lecke, dolgozat, szókincs), és szinkronizálva vannak. Ugyanebben a böngészőben a NihonCore tesztadata is legyen meg, ha
elérhető ugyanazon a címen; ha nem, a konzolban vegyél fel egy `users/{uid}` dokumentumot egy tetszőleges mezővel.

| # | Lépés | Várt eredmény |
|---|---|---|
| 14 | B: repülő üzemmód, egy lecke elvégzése. A: fiók menü → „HanziFlow-adataim törlése" → Tovább. | A lap felsorolja, mi törlődik és mi marad. „Mégsem" után minden megvan. |
| 15 | A: újra, a szó beírása, „Végleges törlés". | Kezdőlap a szintválasztóval, belépve marad. A téma és a hang beállítása változatlan. |
| 16 | A konzolban: `users/{uid}/apps`. | Csak a `hanziflow-torles` van ott (`gen: 1`). A `users/{uid}` dokumentum változatlan. |
| 17 | A: egy lecke elvégzése, szinkronizálás. | Megjelenik a `hanziflow-g1`; a régi nevű dokumentumok nem. |
| 18 | B: hálózat vissza, az app megnyitása. | Üzenet a törlésről, a dátummal. A régi haladás és az offline tanult lecke is eltűnt; csak A új leckéje látszik. |
| 19 | A és B: még két szinkronizálás, majd belépés egy harmadik böngészőben. | A régi haladás sehol nem jelenik meg. |
| 20 | A: két lapon egy-egy megkezdett kör; az egyiken törlés. | A másik lap magától újraindul; egyik félbehagyott kör sem kerül a Statisztikába. |
| 21 | B-n a régi app-változat nyitva (`--regi`, lásd lent), törlés az A-n, majd B régi lapján egy kör. | A régi hibát jelez a szinkronnál; a felhőben nem jelenik meg régi nevű dokumentum. |
| 22 | Új böngészőben fiók nélkül egy lecke, majd belépés ezzel a fiókkal. | Kérdez: „Maradjon külön" vagy „Tiszta kezdés". A lecke egyik esetben sem kerül a felhőbe. |
| 23 | Repülő üzemmódban: törlés indítása. | Megmondja, hogy semmi nem törlődött. |
| 24 | Kijelentkezés, majd Statisztika → Előzmények → „HanziFlow-adataim törlése". | Belépést kér, semmi nem törlődik. |
| 25 | Telepített appban a 15. és a 18. lépés. | Ugyanaz. |
| 26 | **Régi és új lap egy böngészőben.** A régi változat feltöltése, belépés, egy lapon egy megkezdett kör, egy másikon egy lecke. Az új változat feltöltése, majd megnyitása egy **harmadik** lapon; a két régit ne frissítsd. Az újon törlés. | A két régi lap legkésőbb néhány másodperc múlva magától újratöltődik, és eltűnik róla a „RÉGI" felirat. (Ha a böngésző rákérdez a lap elhagyására, az igen a helyes.) |
| 27 | Mint a 26., de a régi lapon rögtön a törlés után fejezd be a kört, a leckét és egy dolgozatot, mielőtt újratöltene; ha nem érsz oda, a „Mégse" választásával maradj a lapon. Utána az új lap bezárása, megnyitása és két szinkronizálás. | A régi lapon szerzett eredmény sem a kezdőlapon, sem a Statisztikában, sem a konzolban (`users/{uid}/apps`) nem jelenik meg. Az új lapon közben tanultak megmaradnak. |
| 28 | A 27. után a konzolban a `users/{uid}`, a böngésző tárolójában (F12 → Application → Local Storage) a nem `hanziflow_` kezdetű sorok. | Változatlanok. |

A régi változat feltöltése (21., 26., 27. lépés): `tesztkornyezet/README.md`, „Feltöltés".

## 5. Próba a saját mentésed másolatával

A böngésző konzoljában (az élő oldalon, F12) ez csak olvas, és a vágólapra másolja a mentést:
`copy(JSON.stringify(Object.fromEntries(Object.keys(localStorage).filter(k => /^hanziflow_.*_v1$/.test(k) && k !== 'hanziflow_backup_v1').map(k => [k, JSON.parse(localStorage[k])])), null, 1))`

Mentsd el `tests/fixtures/sajat/enyem.json` néven (a mappa nem kerül a repóba), majd `node tests/run.js --only=regression --static`: az átalakítás, az ismétlés és a visszaállítás
ezzel a másolattal is lefut. Az élő adathoz a próba nem fér hozzá.

## 6. Visszaállítás

- **Régi app-változatra** semmi teendő: a felhő `data` mezőjét a régi változat is olvassa.
- **Az első összefésülés előtti állapotra**, eszközönként, belépve, a konzolból: `await HanziFlowSync.restoreBackup()`. Ez a felhő dokumentumát is visszaállítja, és megállítja a szinkront
  azon az eszközön. Az azóta szerzett eredmény ezzel elvész (a körök naplója nem), ezért csak végszükségre. Újraindítás: `HanziFlowSync.resume()`.
  Ha a tanuló azóta törölte a HanziFlow-adatait, a visszaállítás nem fut le (`false`), és a mentés is törlődik; hálózat nélkül sem fut.

Ha a fiók menüben hiba látszik, vagy a böngésző konzolján `[Sync] HIBA` vagy `[Sync] SZÓKINCS HIBA` áll, a szabály nem engedi az írást. A haladás ilyenkor is megmarad az eszközön.
