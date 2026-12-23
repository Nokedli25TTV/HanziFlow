# A szókincs éles szinkronpróbája

A szókincs haladása a Firestore `users/{uid}/apps/hanziflow-szokincs` dokumentumába kerül. A tesztcsomag ezt hamis Firestore-ral ellenőrzi
(`tests/regression/vocab-sync.js`). Hogy a **valódi** szabályok átengedik-e, és a valódi tranzakció két eszközön is jól fut-e, azt csak bejelentkezve lehet kipróbálni.
**Állapot: még nem történt meg.**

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

A `main`-en élő változatban még nincs szókincsmodul, ezért a próbához a munkaágnak kell elérhetőnek lennie. Két lehetőség:

- a GitHub Pages forrását átmenetileg a munkaágra állítani (a `main` nem változik, de az élő oldalon addig az új változat látszik), vagy
- a próbát a `main`-be olvasztás utánra hagyni.

Érdemes külön próbafiókot használni, hogy a saját haladásod ne keveredjen a próbaadatokkal.

## 3. Két eszköz

Mindkét eszközön ugyanaz a próbafiók. A felhőmentés magától fél percenként fut; azonnal: fiók menü → „Szinkronizálás most".

| # | Lépés | Várt eredmény |
|---|---|---|
| 1 | A: néhány szó ismétlése, szinkronizálás. B: bejelentkezés, szinkronizálás. | B-n ugyanazok a szavak és számok látszanak. |
| 2 | Mindkettőn repülő üzemmód. A: egy szó ismétlése. B: **ugyanannak** a szónak az ismétlése később, más válasszal. Hálózat vissza, A, majd B, majd ismét A szinkronizál. | Mindkettőn a későbbi (B) válasz ütemezése áll. A korábbi válasz nem adódik hozzá. |
| 3 | Offline. A: egy szó ismétlése. B: ugyanez a szó „Tudom" jelölést kap. Hálózat vissza, szinkron mindkettőn. | Mindkettő megmarad: az ismétlés és a jelölés is. |
| 4 | Offline. A és B: **különböző** szavak ismétlése. Szinkron mindkettőn. | Minden szó haladása megvan mindkét eszközön. |
| 5 | A konzolban nézd meg az `apps/hanziflow` és az `apps/hanziflow-szokincs` dokumentumot. | Mindkettő létezik; a második `vocab` mezője nem üres. |

Ha a fiók menüben hiba látszik, vagy a böngésző konzolján `[Sync] SZÓKINCS HIBA` áll, a szabály nem engedi az írást. A haladás ilyenkor is megmarad az eszközön.
