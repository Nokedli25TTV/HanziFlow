# „HanziFlow-adataim törlése" — műszaki terv

**Állapot: a munkaágon megvalósítva** (2026-12-24), a tesztcsomag zöld. **Hátravan a 10. E rész:** a valódi Firestore, a teljes éles szabálykészlet másolata és két valódi eszköz; addig a funkció nem tekinthető késznek.
A user jóváhagyása: D1–D5 és a megvalósítás a munkaágon, tesztekkel kezdve, négy kötelező pontosítással (P-1…P-4 az 1. pontban).
**Nem engedélyezett** külön jóváhagyás nélkül: a `main` módosítása, a GitHub Pages élesítése, a valódi Firebase-szabályok átírása vagy telepítése.
A ★ jelű állítás a Firebase saját viselkedése: a tesztprojektben kell igazolni.

## 1. Mit kell tudnia

| # | Követelmény (user, 2026-12-24) | Hol teljesül |
|---|---|---|
| K1 | A HanziFlow helyi és felhőbeli tanulási adatai törlődnek. | 3., 5. |
| K2 | A NihonCore adatai és a közös fiók megmaradnak. | 3., 8. |
| K3 | A többi eszköz nem töltheti vissza a régi adatot. | 4., 6. |
| K4 | Szerveroldali törlési jel vagy generációszám, amelyet minden eszköz a feltöltés előtt ellenőriz. | 4. |
| K5 | Régi biztonsági másolat visszaállítása sem éleszti újjá a törölt haladást. | 7. |
| K6 | Utána a HanziFlow tiszta állapotból indul. | 5. |

**A legfontosabb elfogadási feltétel** (user): se egy régi eszköz, se egy régi mentés, se egy félbehagyott kör ne tudja visszahozni a már törölt HanziFlow-adatokat.

| Kötelező pontosítás (user, 2026-12-24) | Hol teljesül |
|---|---|
| **P-1** A generációhoz tartozás bizonyítéka nem lehet időbélyeg: az eszköz órája vagy egy visszaállított mentés is befolyásolja. Ami nem igazolhatóan az aktuális generációban keletkezett, automatikusan nem kerülhet a fiókhoz. | 4. „Mi igazolja a generációt?" |
| **P-2** A szabály csak az aktuális generáció dokumentumait és a törlési jelet engedi olvasni; a régi generációk a kliensnek nem hozzáférhetők. | 4. „A szerver is ellenőriz" |
| **P-3** A teljes fióktörlés nem ígérhet többet a tényleges törlésnél: a NihonCore helyi adatainak eltávolítása nincs megoldva. | 9. |
| **P-4** A tesztprojektben a teljes, tényleges szabálykészletet kell vizsgálni, és a törlési jel meg a dokumentumtörlések atomikus együttműködését is (`getAfter`). | 4., 10. E |

**Korlát, amelyet a felület is kimond:** az éppen offline eszközről távolról nem lehet törölni. Ott az adat a következő kapcsolódásig megmarad, akkor viszont a törlési jel az erősebb.

## 2. Miért nem elég a dokumentumok törlése

A megvalósítás előtti kóddal, hamis Firestore-ral és böngészőben kipróbálva (2026-12-24). Mindegyikből állandó teszt lett (10. pont).

| # | Próba | Eredmény a védelem nélkül |
|---|---|---|
| P1 | A felhő két dokumentuma törölve, egy másik eszköz szinkronizál. | A haladás és a szókincs is visszakerül. |
| P2 | Generációszám ugyanabban a dokumentumban; a régi app-változat ír. | A szám ott marad (`merge: true`), mellette a régi adat: a jel hamisan „tisztát" mutat. |
| P3 | `restoreBackup()`, majd `resume()` a törlés után. | A régi haladás az eszközön és a felhőben is visszajön. |
| P4 | Közös gépen félretett fiók (`hanziflow_account_<uid>`) visszalép. | Visszatölti a régi haladást. |
| P5 | Kézi másolat a kulcsokról, a szinkron nyilvántartása nélkül, új eszközön. | Visszatölti a régi haladást. |
| P6 | Helyi törlés, majd újratöltés kör közben. | Az oldal elhagyásakor mentett félkör visszaír a naplóba. |

A meglévő `erase()` sem elég: szándékosan megtartja, amit egy másik eszköz később szerzett. Részleges törlésre (Előzmények törlése) marad, ahogy van.

## 3. Mi törlődik, mi marad

**Felhő:** törlődik az aktuális `apps/hanziflow…` és `apps/hanziflow-szokincs…` dokumentum egészben, a bennük lévő `before` mentéssel és `email` mezővel együtt. Marad a törlési jel (generációszám és időpont,
tanulási adat nélkül), a `users/{uid}` dokumentum (NihonCore) és a fiók.

**Eszköz:**

| Törlődik | Marad |
|---|---|
| az `EXACT_KEYS` minden kulcsa: napló, ismétlés, út, napi cél, modulprofilok, modulbeállítások | `theme`, `audio_on`, `helpers_*`, `dlg_zhonly`, `timer`, `toc_v1`, `lobby_custom_open`, `pwa_install_dismissed_ts`: megjelenés, nem haladás |
| `vocab_v1` | `cached_user`: a fiók neve a fejlécben; a belépés megmarad |
| `lesson_pos_v1`, `lesson_seen_v1`, `path_seen_v1` | `account_<másik uid>`: **egy másik ember adata, hozzányúlni tilos** |
| `backup_v1`, `sync_updatedAt`, a saját `account_<uid>` | minden, ami nem `hanziflow_` kezdetű (`nihoncore_…`, `nc_…`, a Firebase belépési adatai) |
| `focus_hint`, `last_readiness_tier`, `listening_profile_v1`: a 2.0 előtti app tanulásból származó kulcsai | `sync_epoch`: a lapjel; megmondja, melyik néven áll az érvényes adat (5. pont) |
| `sync_v2`: új, üres nyilvántartás az új generációval | |

- A törlés név szerinti listából dolgozik. `localStorage.clear()` és előtag szerinti tömeges törlés tilos.
- Teszt gyűjti ki a kódból az összes `hanziflow_` kulcsot: amelyik nincs besorolva, azon elbukik. A `main` kulcsait is nézi. Így új kulcs nem maradhat ki csendben.
- A Service Worker tárában és a Firestore könyvtárában nincs tanulói adat (a Firestore helyi tára nincs bekapcsolva), ott nincs teendő.

## 4. A protokoll: generációszám

**Generáció** = hányszor törölte a tanuló a HanziFlow-adatait. Ma mindenki a 0.-ban van. A törlés eggyel növeli, és soha nem csökken.

```
users/{uid}/apps/hanziflow-torles        { gen: 1, at: <szerveridő> }     a jel; nincs, amíg a tanuló nem törölt
users/{uid}/apps/hanziflow               a 0. generáció adata (a mostani helyek, változatlanul)
users/{uid}/apps/hanziflow-szokincs
users/{uid}/apps/hanziflow-g1            az 1. generáció adata, ugyanazzal a szerkezettel
users/{uid}/apps/hanziflow-szokincs-g1
```

**Miért külön dokumentumnév, és miért nem mező?** A `main`-en élő változat a jelet nem ismeri, és a mezőt megőrizve ír a dokumentumba (P2). Külön névnél a régi app a régi helyre ír, amelyet az új már nem olvas, és
amelyet a szabály is elutasít. Aki soha nem töröl, annál semmi nem változik: marad a két mostani hely és a visszaállás lehetősége.

### Mi igazolja a generációt?

Csak az eszköz nyilvántartása (`sync_v2`): **melyik fiókhoz és melyik generációhoz kötött** az itteni adat (`uid`, `gen`). A kötés akkor jön létre, amikor az eszköz a jelet a szerverről elolvasta, és ettől kezdve
az itt keletkező adat ahhoz a generációhoz tartozik, kijelentkezve is. Időbélyeg (`ts`, `lastTs`, `at`, `sync_updatedAt`) sehol nem dönt: a `sync_updatedAt`-nek csak a **léte** számít.

| Az itteni adat | Mit tudunk róla | Generáció |
|---|---|---|
| `uid` egyezik, `gen` megvan | Ebben a generációban, ehhez a fiókhoz kötve keletkezett. | `gen` |
| `uid` egyezik, `gen` nincs | A generációszám bevezetése előtti változat írta. | bizonyíthatóan 0 |
| nincs `uid`, van `sync_updatedAt`, és a lap megnyitásakor is ez a fiók volt belépve | A régi app szinkronizálta, ezzel a fiókkal; az csak a 0. generációt ismeri. | bizonyíthatóan 0 |
| nincs `uid`, minden más eset | Fiók nélküli tanulás, kézi másolat (P5), vagy a régi app adata, amelyről nem tudni, kié volt. **Nem különböztethető meg.** | nem igazolt |

### Minden szinkron ezzel kezdődik

A jel olvasása **ugyanabban a tranzakcióban** van, mint a feltöltés; külön a fő dokumentumnál és külön a szókincsnél is.

| Itteni | Felhő | Teendő |
|---|---|---|
| azonos | azonos | A mostani összefésülés, az adott generáció dokumentumaival. |
| kisebb | nagyobb | **Feltöltés tilos.** Helyi törlés (5. pont), utána az új generáció letöltése. Ugyanaz a tranzakció a lemaradt generáció dokumentumait is törli, ha lazább szabály mellett bármi odakerült volna. |
| nagyobb | kisebb vagy nincs jel | A szerver elvesztette a jelet (például visszaállított adatbázis). Az eszköz visszaírja a nagyobb számot, és törli a régebbi dokumentumokat. |
| nem igazolt | 0 | Mint eddig: a helyi haladás a fiókhoz kerül. Itt még nem volt törlés, nincs mit visszahozni. |
| nem igazolt, van benne haladás | 1 vagy több | **Nem kerül a fiókhoz.** Az adat az eszközön marad, fiók nélküli állapotban, ezen az eszközön nincs felhőmentés, és a tanuló választ: „Maradjon külön", vagy „Tiszta kezdés a fiókommal" (az itteni törlődik, a fiók adata letöltődik). Feltöltési lehetőség nincs, mert a régi másolat és a valódi vendég-haladás nem különböztethető meg. |
| nem igazolt, csak beállítás van benne | 1 vagy több | Tiszta kezdés kérdés nélkül: haladás nem vész el. |
| bármi | nem olvasható | Se feltöltés, se törlés; hibajelzés, később újra. |

- Törlés és feltöltés versenye: a tranzakció a csak olvasott dokumentumokat is visszaellenőrzi a mentéskor (a használt 10.12.2-es SDK forrásában: `VerifyMutation`), ezért ha a jel közben változott, a mentés meghiúsul, és
  az újrafutás már az új számot látja. Ha a szerver a szabályt nézi előbb, elutasítást kapunk: ilyenkor az app egyszer elölről kezdi. Ha a feltöltés volt az első, a törlés azt is elviszi.
- A felhőből kapott eredményt helyben csak akkor szabad beírni, ha a fiók **és a generáció** még ugyanaz (a mostani `owned()` bővítése). Enélkül egy folyamatban lévő szókincsletöltés visszaírhatna a törlés után.
- 1. generációtól `before` és `backup_v1` mentés nem készül: ezek csak a régi adatformátumról való átállásra szolgálnak.

**Korlát:** a törlés után a szokásos néven visszaírt régi kulcsot az app nem olvassa, és eltakarítja (5. pont). Aki viszont a böngésző fejlesztői eszközével a **mostani** lapjelhez kötött névre ír régi adatot, azt az app
nem ismeri fel. Az appnak nincs ilyen betöltő funkciója, és ne is legyen generációellenőrzés nélkül.

### A szerver is ellenőriz

A kliens ellenőrzése az új változatot köti, a szabály a régit is. A szabály teljes szövege: `tesztkornyezet/firestore.rules` (a tesztprojekté; az élesbe csak külön jóváhagyással kerülhet).

| Művelet a saját `apps/…` dokumentumokon | Engedélyezve |
|---|---|
| olvasás | a törlési jel, és **csak az aktuális generáció** két dokumentuma (P-2) |
| létrehozás, módosítás | csak az aktuális generáció két dokumentuma |
| törlés | régi generáció dokumentuma: mindig. Az aktuálisé: **csak ha ugyanabban a tranzakcióban a jel is nő** (`getAfter`) |
| a jel írása | csak nagyobb számra, `{ gen, at }` tartalommal, szerveridővel, és **csak ha a tranzakció után a lezárt generáció egyik dokumentuma sem létezik** (`existsAfter`) |
| a jel törlése | soha |

Így a jel és a törlés csak együtt mehet át (P-4): jel nélkül törölni, vagy törlés nélkül jelet léptetni a szerver sem enged, hibás kliensnek sem.

- 🔴 A szabályok összeadódnak: ha egy tágabb szabály a `users/{uid}` alatt mindent enged, ezt a specifikusabb nem tudja szűkíteni. Ezért a tesztprojektbe a **teljes éles szabálykészlet másolata** kerül az új blokkal
  együtt, nem csak az új részlet. Előzetes ellenőrzés: `node tests/szabalyok.js <a teljes szabályfájl>` ugyanazt a táblázatot futtatja le bármely szabályfájlon, és kiírja, melyik tiltott művelet megy át.
- A `users/{uid}` szabályához (NihonCore) nem nyúlunk.
- Költség: egy szinkron egy olvasással több, írásnál a szabály is olvas ★. Tétlen eszköz ma sem kérdez, ezután sem fog.

## 5. A törlés menete

**Hol:** a fiók menüjében és a Statisztika oldalon, „HanziFlow-adataim törlése". Két lépés: előbb a következmények, utána a `TÖRLÉS` szó beírása. A belépés kódja nem változik, jelszót nem kérünk.

Az első lap (a pontos szöveg: `HanziFlowErase`, `app.js`) kimondja, hogy a törlés végleges; felsorolja, mi törlődik; hogy a többi eszközről a következő szinkronizáláskor tűnik el, az ott közben internet nélkül
tanulttal együtt; és mi marad meg (a fiók, a NihonCore, a téma, a hang, a segédletek). Azt nem állítja, hogy sehol nem marad másolat: az adatbázis esetleges mentéseit (7. pont) az app nem látja.

| Helyzet | Mi történik |
|---|---|
| Belépve, van hálózat | Egy tranzakció: jel olvasása → `gen + 1` → a két dokumentum törlése. Ha sikerült, helyi törlés. |
| Belépve, nincs hálózat | Nem indul el: „Ehhez internetkapcsolat kell." Fél törlés nem lehet. |
| Kilépve, de az eszköz fiókhoz kötött | Belépést kér: különben a felhőbeli példány megmaradna, és visszajönne. |
| Soha nem volt fiókhoz kötve | Csak helyi törlés, hálózat nélkül is. |
| A szinkron vészleállítva (`sync_off`) | Nem indul el, megmondja, miért. |
| A válasz elveszett | „Nem biztos, hogy sikerült." A következő szinkron a jelből eldönti: vagy befejezi a helyi törlést, vagy újra lehet kérni. |
| Közben más eszközön már törölték | A szám nem nő még egyszer, csak az itteni régi adat törlődik, és ezt meg is mondja: a törlés óta máshol szerzett haladás megmaradt, mert azt a tanuló itt nem is látta. Ha azt is törölné, újra indíthatja. |
| Az itteni adat fiók nélküli (nem igazolt), a fiókban már volt törlés | Előbb a 4. pont választása jön: így nem törlődik olyasmi, amit a tanuló nem lát. |

### A hely az eszközön is generációnként más

A helyi tároló közös minden megnyitott lappal, és ott a kiadás után a `main` régi kódja is futhat egy nyitva maradt lapon. Az a törlésről és a lapjelről nem tud, ezért **bármikor és bármennyit írhat a szokásos kulcsokba**.
Az első megvalósításban emiatt a törlés után mentett összes régi eredmény az új generáció adatának látszott, és a felhőbe is felkerült (a user találta meg, 2026-12-24; a `main` valódi kódjával igazolva).

A javítás elve ugyanaz, mint a felhőben: nem felismerni kell a régi app írását, hanem **más helyre** kell tenni az érvényes adatot.

| | Hol áll a tanulói adat |
|---|---|
| Az eszközön még nem volt teljes törlés | a szokásos néven: `hanziflow_path_v1` |
| Volt | a lapjelhez kötött néven: `hanziflow_path_v1@1.x7k2p9` |

A lapjel (`hanziflow_sync_epoch`) = hányadik törlés ezen az eszközön, és egy véletlen rész. A nevet a `sync.js` őre fordítja, az oldalak a szokásos nevet használják. Amit a régi app a szokásos névre ír, azt senki nem olvassa,
és az új változat eltakarítja: a tároló változásakor azonnal, különben a következő indulásnál vagy szinkronnál. Aki soha nem töröl, annál semmi nem változik.

**A helyi törlés** ugyanaz a kód a kezdeményező és a többi eszközön:

1. Az új név alá bekerül az új, üres nyilvántartás (`sync_v2`) az új `gen` értékkel. Megtelt tárolónál előbb a régi adat törlődik, hogy elférjen.
2. **Egyetlen írás teszi érvényessé:** az új lapjel. Előtte minden a régi, utána semmi régi nem látszik; félkész állapot nincs. Ha a tároló nem ír, a törlés hibát jelez.
3. A korábbi nevű kulcsok törlődnek, az oldal újratölt. Ha ez félbeszakad (bezárt lap, lemerült telefon), a következő indulás fejezi be, még az `app.js` előtt.
4. **Zárolás:** minden új változatú lap megjegyzi, melyik lapjellel indult, és **minden tanulói írás előtt** összeveti: ha más, az írás elmarad, és a lap újratölt. Ez a félbehagyott kört is kizárja, eseményre várás nélkül (P6).
   A lapok nemcsak íráskor néznek utána, hanem a tároló változásakor, előtérbe kerüléskor és a Vissza gombbal előhozva is.
5. **A nyitva maradt régi lapok bezárása:** a Service Worker minden HanziFlow-lapot megkérdez, és amelyik nem felel, azon még a régi kód fut: azt újratölti. Ez második védelem: az eszközön enélkül sem látszik, amit a régi lap ír,
   de az egy olyan fiókba, amelyben nem volt törlés, maga is feltölthetne.

Utána a kezdőlap a szintválasztóval indul, mint új tanulónál. A másik eszközön egyszer megjelenik, hogy a törlést mikor kérte a tanuló egy másik eszközén, és ezért innen is eltűntek az adatok.

## 6. Régi eszközök

| Eszköz | Mi történik |
|---|---|
| Új változat, a törlés óta offline | A következő szinkronnál törlődik. **Az is elvész, amit a törlés után, még offline tanult rajta:** a régi állapotra épült, és nem választható szét. |
| A `main` mostani változata, nyitva maradt lapon | A régi helyre próbál írni, a szabály elutasítja. Ott hibajelzés látszik, a helyi adat megmarad, amíg az app nem frissül. |
| Ugyanez, frissülés után | Ha ugyanaz a fiók van belépve: 0. generáció, törlődik. A régi változat nem jegyezte fel, melyik fióké az itteni adat; ezért ha a frissüléskor senki vagy más van belépve, nem törlődik kérdés nélkül, hanem külön marad, és a tanuló dönt. A fiókhoz akkor sem kerülhet. |
| Közös gép, más van belépve | A félretett csomagban a `gen` is benne van. Visszalépéskor a képernyő csak a jel ellenőrzése után frissül belőle (ha a felhő nem érhető el, ellenőrizni sem lehet, ezért addig a régi látszik); a régi generációjú csomag törlődik, és a felhőbe sem kerül belőle semmi. Amíg a tulajdonosa vissza nem lép, a csomag az eszközön marad. |
| Ugyanabban a böngészőben a régi app is nyitva van egy lapon | Amit a törlés után ment (leckét, kört, dolgozatot, bármennyit), az a szokásos kulcsokba kerül: az új változat nem olvassa, nem tölti fel, és eltakarítja (5. pont). A régi lapot a Service Worker újratölti. A felhőben a saját feltöltését a szabály utasítja el. |
| Ugyanez, de a régi lap olyan fiókba tölt fel, amelyben **nem volt** törlés (fiók nélküli törlés, majd belépés; vagy fiókváltás) | Ott a szabály nem állítja meg, mert annak a fióknak a 0. generáció az érvényes. Ezért kell a régi lap újratöltése. **Maradék korlát:** ahol nincs Service Worker (például egyes böngészők privát ablaka), vagy a tanuló a lap elhagyását kérdező ablakban a maradást választja, ott a régi lap a bezárásáig feltölthet. Ugyanez törlés nélkül is fennáll: közös gépen, fiókváltáskor egy nyitva maradt régi lap az előző ember eredményét a másik fiókhoz keverheti (a `main` mai hibája, a régi lapok eltűnésével megszűnik). |
| Soha többé nem kapcsolódó eszköz | Ott az adat megmarad. Ezt a leírásnak és a nyilatkozatnak is ki kell mondania. |

A régi változat csak nyitva maradt lapon él tovább: a `main` és a munkaág Service Workere is előbb a hálózatról tölt, így a következő megnyitás már az új kódot hozza.

## 7. Biztonsági másolatok

| Másolat | Védelem |
|---|---|
| `hanziflow_backup_v1` | A törlés elviszi. A `restoreBackup()` előbb a jelet olvassa: ha volt törlés, nem állít vissza, hanem a mentést is törli. Fiókhoz kötött eszközön hálózat nélkül nem fut. A visszaállított adat kötése (`uid`, `gen`) megmarad, így egy későbbi törlés arra is érvényes. |
| `before` a felhőben | A dokumentummal együtt törlődik. |
| Telefon vagy böngésző visszaállított mentése | A lapjel és a `sync_v2` is visszaáll, a régi számmal, így a következő szinkron törli. |
| Kézi másolat a nyilvántartás nélkül (P5) | A generációja nem igazolt: a 4. pont szerint a fiókhoz nem kerülhet, bármilyen időbélyeg áll benne. |
| Az adatbázis időponthoz kötött visszaállítása (PITR, legfeljebb 7 nap; alapból kikapcsolva) vagy mentése | A jel is visszaállhat. Ha van olyan eszköz, amely az új számot ismeri, visszaírja. Erre számítani nem szabad, ezért az üzemeltető dolga: visszaállítás előtt a `hanziflow-torles` dokumentumokat ki kell menteni, és utána visszaírni. |

Üzemeltetői teendő: megnézni a konzolban, hogy az éles adatbázison van-e PITR vagy ütemezett mentés; a nyilatkozatnak ezt az időt is tartalmaznia kell.

## 8. A NihonCore védelme

- A két app **ugyanazon a címen** fut, ezért közös a helyi tároló és a belépés. A törlés után a tanuló belépve marad: kiléptetni nem szabad, mert az a NihonCore-ból is kiléptetné.
- A kód a `users/{uid}` dokumentumot nem olvassa és nem írja.
- A segítségben ne szerepeljen a „webhelyadatok törlése" tanács: az a NihonCore helyi haladását is elvinné.
- Teszt: a NihonCore kulcsai és dokumentuma a törlés előtt és után bájtra azonosak.

## 9. A közös fiók törlése kérelemre: kézi folyamat (átmeneti)

E-mailes kérésre, az üzemeltető végzi. **A jogi megfelelőséget, a határidőt és a nyilvántartás tartalmát jogász ellenőrzi.** Kipróbálni csak a tesztprojektben szabad.

🔴 **Ez nem „teljes adattörlés mindkét alkalmazásban", és így nevezni sem szabad** (P-3), sem a felületen, sem a jogi szövegben, sem a válaszlevélben, amíg a NihonCore helyi adatainak eltávolítása nincs megoldva:

| | HanziFlow | NihonCore |
|---|---|---|
| Fiók (közös) | törlődik | törlődik |
| Felhőben tárolt haladás | törlődik | törlődik |
| Az eszközökön tárolt haladás | törlődik, ha a tanuló előtte lefuttatja az adattörlést, és minden eszközén megnyitja az appot | **megmarad**; nincs rá funkció |

A NihonCore helyi adatainak törlése külön feladat (a NihonCore repójában), a HanziFlow törlési funkciójába nem keverjük bele.

1. Azonosítás: a kérés a fiók e-mail-címéről jöjjön, vagy arra küldött levélre válaszoljon. A válasz sorolja fel a fenti táblázatot: mi törlődik, és mi marad az eszközökön; és mondja ki, hogy a törlés végleges.
2. A tanuló előbb a HanziFlowban futtassa le az adattörlést, és nyissa meg az appot a többi eszközén.
3. Konzol → Authentication: a fiók **letiltása**. A már kiadott belépések legfeljebb egy óráig még írhatnak.
4. Legalább egy óra múlva: Firestore → `users/{uid}` törlése a konzolban. A konzol az alatta lévő `apps` dokumentumokat is törli; kódból ez nem így van.
5. Ellenőrzés: a `users/{uid}` és az `apps` alatta üres.
6. Authentication: a fiók végleges törlése, utána értesítés a tanulónak, ismét a megmaradó helyi adatokkal együtt.

## 10. Tesztek

**A. Hamis Firestore, Node** ✅ (`tests/regression/torles.js`). A `tests/lib/cloud.js` több dokumentumos tranzakciót és törlést tud, és minden kérésnél a **valódi szabályfájlt értékeli ki**
(`tests/lib/rules.js` a `tesztkornyezet/firestore.rules` szövegét futtatja, nem egy külön utánzatot; a szabályok táblázata: `tests/lib/rule-table.js`). A kiértékelő a miénk, nem a Google-é: ezért kell az E rész.

| Próba | Elvárás |
|---|---|
| P1–P5 | Egyik sem hozza vissza a törölt haladást, sem az eszközön, sem a felhőben. |
| Két és három eszköz, bármilyen sorrend | Mind ugyanabba a tiszta állapotba ér; a törlés után tanult új haladás megmarad. |
| Törlés egy másik eszköz feltöltése közben (olvasás és írás között is) | A régi adat nem marad a felhőben. |
| Törlés folyamatban lévő szókincsletöltés közben | A letöltött régi szavak nem íródnak be. |
| Két eszköz egyszerre töröl; kétszeri törlés egymás után | A szám egyszer, illetve kétszer nő. |
| Elveszett válasz, elutasított írás, nincs hálózat | Nincs féltörlés; később magától rendeződik, vagy újra kérhető. |
| A jel nem olvasható | Se feltöltés, se törlés. |
| Régi app-változat (`tests/fixtures/sync-regi.js`) törlés előtt, közben, után | Nem éleszti újjá; frissülés után törlődik. |
| Félretett fiók; közös gépen másik ember adata | A saját régi csomag eldobva, a másiké bájtra azonos. |
| Fiók nélküli tanulás, belépés 1. generációjú fiókba | Semmi nem kerül a fiókhoz, akkor sem, ha minden időbélyege a törlés utáni; és nem is tűnik el csendben. A tanuló választ. |
| Elállított óra: a régi adat minden időbélyege a jövőben, a jelé a múltban | Az eredmény ugyanaz: az idő sehol nem dönt. |
| Szabályok: minden művelet, saját és idegen fiókkal, régi és aktuális generációval | A 4. pont táblázata szerint. Jel törlés nélkül, törlés jel nélkül: elutasítva. Tágabb szabály a fájlban: a próba jelzi. |
| Szerveren elveszett jel | Az eszköz visszaírja, a régebbi adat törlődik. |
| Aki soha nem töröl | A felhő tanulói dokumentumai és az eszköz tanulói kulcsai bájtra ugyanazok, mint a törlés előtti szinkronnal (egyszeri összevetés, 2026-12-24); a meglévő szinkrontesztek változatlanul zöldek. |
| Megszakadás a helyi törlés minden egyes lépésénél | A következő indulás befejezi. |
| Régi app nyitva maradt lapon, közös tárolóval: a törlő és a másik eszközön, tároló-eseménnyel és anélkül, laza szabállyal, épp letöltés közben, üresen belépő eszközön, fiók nélkül | Minden régi kulcsba ír, a teljes régi mentést is visszaírja. Az új app egyiket sem látja, nem tölti fel, eltakarítja; a közben szerzett új haladás bájtra ugyanaz marad. |
| Véletlen műveletsorok (törlés, régi app külön eszközön és nyitva maradt lapon, elveszett válasz, egyidejű szinkron) | A végén minden eszközön pontosan az látszik, amit az utolsó törlés után tanult a tanuló. |

**B. Visszaállítási tesztek** ✅ (`torles.js`): minden 7. pontbeli másolat a törlés **előtt** készül, és utána kerül vissza: `backup_v1`; teljes tárolómentés; nyilvántartás nélküli mentés; félretett fiók; a felhő régi dokumentumai jellel és jel
nélkül. Mindegyik után két szinkron, egy új eszköz belépése, és a törölt lépések, szavak, jegyek egyike sem jelenhet meg.

**C. Böngésző** ✅ (`tests/regression/torles-lap.js`): a párbeszédablak és a beírt szó; P6 mindkét lapon; megszakított törlés, majd újraindulás; Vissza gombbal előhozott lap; a kezdőlap új tanulóként indul; a NihonCore kulcsai változatlanok; minden
`hanziflow_` kulcs be van sorolva; mobil és asztali, világos és sötét.

**C2. Régi és új lap egy böngészőben** ✅ (`tests/regression/regi-lap.js`): a `main` valódi kódja (a git-történetből, `tests/lib/old-app.js`) és az új változat egy tárolón. A törlés után a régi lapok saját gombjaikkal leckét, kört és
dolgozatot mentenek; az új változat újraindul és szinkronizál. Régi eredmény se helyben, se a felhőben; más appok adata bájtra azonos. Külön a valódi `sw.js`-sel: a régi lapok újratöltődnek, a mellettük tanuló új lap nem.

**D. Önteszt** ✅ (`tests/self/torles-hibak.js`, `self-browser.js`): 33 szándékosan elrontott változat (kihagyott generációellenőrzés, kihagyott zárolás, lapjelhez nem kötött kulcsnév, elmaradt takarítás, kimaradt kulcs, más adatát is
elvivő törlés…) mellett a megnevezett próbának el kell buknia. A szabályoknál hét elrontott szabályfájl (`tests/data/szabalyok.js`).

**E. Tesztprojekt, kézzel** ⏳ (lépések: `docs/szinkron-proba.md`, 4. pont): a **teljes** szabálykészlet (az éles konzolból kimásolt szabályok és az új blokk együtt), minden sora saját és idegen fiókkal; a jel és a törlések csak együtt mennek át; a régi app elutasított írása; két valódi eszköz, az egyik repülő üzemmódban; telepített appban is; a 9. pont végigjátszva próbafiókkal.

## 11. Bevezetés

1. A terv jóváhagyása. ✅ 2026-12-24
2. Tesztek és a hamis Firestore bővítése, utána a szinkron és a generációk, a helyi törlés és zárolás, végül a felület: külön commitok a munkaágon. ✅ 2026-12-24
3. Tesztprojekt: új szabályok, az E rész és a `docs/szinkron-proba.md` teljes sora.
4. Éles kiadáskor **előbb a szabályok, utána az app**: olvasható törlési jel nélkül az új változat nem szinkronizál (a haladás ilyenkor az eszközön megmarad). Az új szabály a régi appal is működik, amíg valaki nem töröl.

**Ha vissza kell állni a régi változatra:** aki nem törölt, annál semmi nem változik. Aki törölt, annál a régi változat **üresen indul**: a törlés utáni haladását nem látja (az eszközein és a felhőben megmarad), felhőmentése nincs, és
amit a régi változatban tanul, az az új visszatérésekor eltűnik. Ez az ára annak, hogy a régi kód ne írhasson az új adatok közé.

**Miért az első 2.0-s kiadásban:** így csak egyféle régi eszközzel kell számolni. Ha a 2.0 a generációszám nélkül menne ki, később azt is külön kezelni kellene.

## 12. Döntések (user, 2026-12-24: mind jóváhagyva)

| # | Döntés | A user feltétele |
|---|---|---|
| D1 | Az offline eszközön a törlés **után** szerzett haladás is elvész. | A következő szinkronkor a régi generációhoz tartozó **teljes** állapot törlődik, az offline tanulással együtt. |
| D2 | A modulbeállítások és a napi cél is törlődnek. | A téma, a hang és a segédletek kapcsolói megmaradnak. |
| D3 | Megerősítés: beírt `TÖRLÉS` szó, jelszó nélkül. | A végleges következményeknek előtte egyértelműen meg kell jelenniük. |
| D4 | Fiók nélküli, régi haladás nem kerülhet a fiókba. | A bizonyíték a generáció, nem az időbélyeg (P-1). |
| D5 | Benne van az első 2.0-s kiadásban. | |
