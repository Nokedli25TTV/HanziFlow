# Fejlesztői központ

Projektoldal a HanziFlow fejlesztéséhez: mi készült el, mi van hátra, mi tartja vissza a kiadást. Nem része a tanulói appnak: az app nem hivatkozik rá, az offline-tárba nem kerül,
tanulói adatot nem olvas és nem ír.

**Megnyitás:** az `admin/index.html` fájl megnyitása böngészőben, szerver nélkül. Megosztható, egyetlen fájlból álló változat: `node admin/keszit.js --egyben=hanziflow-kozpont.html`.

| Rész | Mit mutat |
|---|---|
| Áttekintés | kiadható-e, mi a következő lépés, mi vár rád, szakaszok, aktivitás, legutóbbi fejlesztések |
| Roadmap | szakaszonként a cél, a hátralévő és az elkészült feladatok |
| Munkanapló | naponként és munkafajtánként, mi készült, commitokkal és tesztfutásokkal |
| Feladatok | minden feladat szűrhetően: indoklás, felelős, akadály, commitok |
| Kiadási központ | ellenőrzőlista, akadályok, kiadásra váró módosítások, az élő oldalon meglévő hibák, előzmények |
| Statisztikák | commitok, lezárt feladatok, tesztek, tananyagmutatók, nyitott nyelvi tételek |

## Honnan jönnek az adatok

| Forrás | Ki vezeti |
|---|---|
| `data/tasks.json`, `data/worklog.json`, `data/roadmap.json`, `data/releases.json` | a fejlesztői ügynök, minden lezárt munkánál |
| commitok, ágak, tananyagmutatók, hibajegyzék, tesztjelentés | a készítő olvassa ki a repóból |
| friss commitok és GitHub Actions-futások | az oldal kéri le megnyitáskor a nyilvános GitHub-felületről, kulcs nélkül (óránként 60 kérés, egy frissítés 4) |

`data/pillanatkep.js` ezekből készül, **kézzel ne szerkeszd**. Ha a GitHub nem érhető el, az oldal ezt mutatja, és kiírja a mentés idejét.

```bash
node admin/keszit.js             # a pillanatkép frissítése, hálózat nélkül
node admin/keszit.js --github    # a GitHub-futások mentett listáját is frissíti
```

Az utolsó **teljes** helyi tesztfutást (`tests/report/report.json`) magától átveszi; részleges futás nem írja felül.

## Munkarend

1. A munka végén: a feladat állapota a `tasks.json`-ban, és bejegyzés a mai naphoz a `worklog.json`-ban (a legfrissebb nap áll elöl). Külön bejegyzés az adat, a felület, a javítás, a teszt és a leírás.
2. `node admin/keszit.js`, majd commit és feltöltés.
3. A commit a saját azonosítóját nem ismerheti: a következő commitban kell beírni a naplóba és a feladathoz. Az oldalon addig „Még nincs a naplóban” címmel látszik. A teszt a legutolsó kivételével minden
   commitot keres a naplóban; a csak az `admin/` mappát érintő commit nem számít.

## Szabályok

- **A százalék mindig kész feladat / nyilvántartott feladat**, becslés nem kerülhet bele. Az elhagyott (`skipped`) feladat nem számít.
- `done` csak az lehet, aminek van commitja vagy `evidence` mezője. Kézi próba csak akkor kész, ha valóban megtörtént.
- `blocked`: a `blockedBy` feladatokra vár, vagy a `blocker` szerinti döntésre. Ha az akadály elkészült, kikerül a `blockedBy` listából (ezt a teszt figyeli), és ha nem marad más, az állapotot is váltani kell.
- `manual`: az a kézi próba, amely a feladatot valódi eszközön még ellenőrzi. `live`: a hiba, amely az élő oldalon ma is megvan.
- `owner`: `agent` fejlesztői ügynök · `user` projektgazda · `both` közös.
- **A repó nyilvános:** név, e-mail-cím, kulcs, jelszó, tanulói adat ide nem kerülhet.

## Hozzáférés

Az oldalnak nincs jelszava, ezért csak helyi használatra való. A kiadás után a `_config.yml` tartja távol az élő oldaltól (az `admin`, `docs`, `kiadas`, `lektoralas`, `szokincs`, `tests` és `tesztkornyezet` mappát
a GitHub Pages kihagyja); ezt a kiadás után az élő címen is ellenőrizni kell. Interneten csak valódi belépést adó tárhelyen szabad elérhetővé tenni: egy titkos cím nem védelem.

Tesztek: `tests/data/admin.js`, `tests/self/admin-hibak.js`, `tests/regression/admin.js`.
