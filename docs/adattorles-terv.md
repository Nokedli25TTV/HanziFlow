# „HanziFlow-adataim törlése" — műszaki terv

**Állapot: átnézésre vár. Kód nem készült, az `auth.js`, a `sync.js` és az adatbázis szabályai változatlanok** (user-döntés, 2026-12-24). Megvalósítani csak a terv jóváhagyása után szabad.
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

**Korlát, amelyet a felület is kimond:** az éppen offline eszközről távolról nem lehet törölni. Ott az adat a következő kapcsolódásig megmarad, akkor viszont a törlési jel az erősebb.

## 2. Miért nem elég a dokumentumok törlése

A mostani kóddal, hamis Firestore-ral és böngészőben kipróbálva (2026-12-24, eldobható próbák). Mindegyikből állandó teszt lesz (10. pont).

| # | Próba | Eredmény ma |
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
| `sync_v2`: új, üres nyilvántartás az új generációval | |

- A törlés név szerinti listából dolgozik. `localStorage.clear()` és előtag szerinti tömeges törlés tilos.
- Teszt gyűjti ki a kódból az összes `hanziflow_` kulcsot: amelyik nincs besorolva, azon elbukik. Így új kulcs nem maradhat ki csendben.
- A Service Worker tárában és a Firestore könyvtárában nincs tanulói adat (a Firestore helyi tára nincs bekapcsolva), ott nincs teendő.

## 4. A protokoll: generációszám

**Generáció** = hányszor törölte a tanuló a HanziFlow-adatait. Ma mindenki a 0.-ban van. A törlés eggyel növeli, és soha nem csökken.

```
users/{uid}/apps/hanziflow-torles        { gen: 1, at: <szerveridő> }     a jel; nincs, amíg senki nem törölt
users/{uid}/apps/hanziflow               a 0. generáció adata (a mostani helyek, változatlanul)
users/{uid}/apps/hanziflow-szokincs
users/{uid}/apps/hanziflow-g1            az 1. generáció adata, ugyanazzal a szerkezettel
users/{uid}/apps/hanziflow-szokincs-g1
```

**Miért külön dokumentumnév, és miért nem mező?** A `main`-en élő változat a jelet nem ismeri, és a mezőt megőrizve ír a dokumentumba (P2). Külön névnél a régi app a régi helyre ír, amelyet az új már nem olvas, és
amelyet a szabály is elutasít. Aki soha nem töröl, annál semmi nem változik: marad a két mostani hely és a visszaállás lehetősége.

**Az eszközön** a `sync_v2` kap egy `gen` mezőt: melyik generációhoz tartozik az itteni adat. Ha hiányzik, de az eszköz már szinkronizált (`uid` vagy `sync_updatedAt` van), az 0.

### Minden szinkron ezzel kezdődik

A jel olvasása **ugyanabban a tranzakcióban** van, mint a feltöltés; külön a fő dokumentumnál és külön a szókincsnél is.

| Itteni | Felhő | Teendő |
|---|---|---|
| azonos | azonos | A mostani összefésülés, az adott generáció dokumentumaival. |
| kisebb | nagyobb | **Feltöltés tilos.** Helyi törlés (5. pont), utána az új generáció letöltése. |
| nagyobb | kisebb vagy nincs jel | A szerver elvesztette a jelet (például visszaállított adatbázis). Az eszköz visszaírja a nagyobb számot, és törli a régebbi dokumentumokat. |
| nem kötött (fiók nélküli tanulás) | 0 | Mint ma: a helyi haladás a fiókhoz kerül. |
| nem kötött | 1 vagy több | Csak akkor kerül a fiókhoz, ha **minden időbélyege a törlés utáni**. Különben a tanuló választ: tiszta lappal a fiókban, vagy kilépés, és az adat itt marad, fiók nélkül. |
| bármi | nem olvasható | Se feltöltés, se törlés; hibajelzés, később újra. |

- Törlés és feltöltés versenye: ha a jel az olvasás és az írás között változik, a Firestore a tranzakciót újrakezdi ★, és az már az új számot látja. Ha a feltöltés volt az első, a törlés azt is elviszi.
- A felhőből kapott eredményt helyben csak akkor szabad beírni, ha a fiók **és a generáció** még ugyanaz (a mostani `owned()` bővítése). Enélkül egy folyamatban lévő szókincsletöltés visszaírhatna a törlés után.
- 1. generációtól a felhőbe `before` mentés nem készül: az csak a régi adatformátumról való átállásra szolgál.

### A szerver is ellenőriz

A kliens ellenőrzése az új változatot köti, a szabály a régit is. Tervezet, a tesztprojektben kipróbálandó ★:

```
match /users/{uid}/apps/{app} {
  function own()   { return request.auth != null && request.auth.uid == uid; }
  function jel()   { return /databases/$(database)/documents/users/$(uid)/apps/hanziflow-torles; }
  function gen()   { return exists(jel()) ? get(jel()).data.gen : 0; }
  function veg()   { return gen() == 0 ? '' : '-g' + string(gen()); }
  function adat()  { return app.matches('hanziflow(-szokincs)?(-g[1-9][0-9]*)?'); }
  function jelJo() { return request.resource.data.keys().hasOnly(['gen', 'at']) && request.resource.data.gen is int
                         && request.resource.data.gen >= 1 && request.resource.data.at == request.time; }

  allow read:           if own() && (adat() || app == 'hanziflow-torles');
  allow create, update: if own() && (app == 'hanziflow' + veg() || app == 'hanziflow-szokincs' + veg());
  allow delete:         if own() && adat();                                  // a jelet a tanuló sem törölheti
  allow create:         if own() && app == 'hanziflow-torles' && jelJo();
  allow update:         if own() && app == 'hanziflow-torles' && jelJo() && request.resource.data.gen > resource.data.gen;
}
```

- 🔴 A szabályok összeadódnak ★: ha az éles projektben egy tágabb szabály a `users/{uid}` alatt mindent enged, ez a korlátozás hatástalan. Az éles szabályokat ezért kiadás előtt a konzolban meg kell nézni.
- A `users/{uid}` szabályához (NihonCore) nem nyúlunk.
- Költség: egy szinkron egy olvasással több, írásnál a szabály is olvas egyet ★. Tétlen eszköz ma sem kérdez, ezután sem fog.

## 5. A törlés menete

**Hol:** a fiók menüjében és a Statisztika oldalon, „HanziFlow-adataim törlése". Két lépés: előbb a következmények, utána a `TÖRLÉS` szó beírása. A belépés kódja nem változik, jelszót nem kérünk.

> **Törlöd a HanziFlow-adataidat?** Véglegesen törlődik a tanulási utad, a szókincsed, az ismétléseid, a jegyeid, a statisztikád és a napi célod: erről az eszközről, a felhőből, és a többi eszközödről is, amint
> azok kapcsolódnak. **Megmarad** a fiókod és a NihonCore minden adata. Ez nem vonható vissza.

| Helyzet | Mi történik |
|---|---|
| Belépve, van hálózat | Egy tranzakció: jel olvasása → `gen + 1` → a két dokumentum törlése. Ha sikerült, helyi törlés. |
| Belépve, nincs hálózat | Nem indul el: „Ehhez internetkapcsolat kell." Fél törlés nem lehet. |
| Kilépve, de az eszköz fiókhoz kötött | Belépést kér: különben a felhőbeli példány megmaradna, és visszajönne. |
| Soha nem volt fiókhoz kötve | Csak helyi törlés, hálózat nélkül is. |
| A szinkron vészleállítva (`sync_off`) | Nem indul el, megmondja, miért. |
| A válasz elveszett | „Nem biztos, hogy sikerült." A következő szinkron a jelből eldönti: vagy befejezi a helyi törlést, vagy újra lehet kérni. |
| Közben más eszközön már törölték | A szám nem nő még egyszer (a jel már nagyobb az ittenénél), csak a helyi törlés fut le. |

**A helyi törlés** ugyanaz a kód a kezdeményező és a többi eszközön:

1. A `sync_v2` helyére új, üres nyilvántartás kerül az új `gen` értékkel és egy „törlés folyamatban" jellel. Ez rövidebb a réginél, ezért megtelt tárolónál is elfér.
2. **Zárolás:** ez a lap innentől tanulói kulcsba nem írhat (P6).
3. A 3. pont kulcsai törlődnek, az oldal újratölt.
4. Induláskor, még az `app.js` előtt, a „folyamatban" jel láttán a törlés újra lefut, és csak utána kerül le a jel. Így félbeszakadt törlés (bezárt lap, lemerült telefon) sem hagy maradékot.
5. **A többi nyitott lap** megjegyzi, melyik generációval indult. A tároló változásakor, előtérbe kerüléskor és a Vissza gombbal előhozva is ellenőrzi; ha a szám más, zárol és újratölt.

Utána a kezdőlap a szintválasztóval indul, mint új tanulónál. A másik eszközön egyszer megjelenik: „A HanziFlow-adataidat ekkor törölted: … Ez az eszköz is tiszta lappal indul."

## 6. Régi eszközök

| Eszköz | Mi történik |
|---|---|
| Új változat, a törlés óta offline | A következő szinkronnál törlődik. **Az is elvész, amit a törlés után, még offline tanult rajta:** a régi állapotra épült, és nem választható szét. |
| A `main` mostani változata, nyitva maradt lapon | A régi helyre próbál írni, a szabály elutasítja. Ott hibajelzés látszik, a helyi adat megmarad, amíg az app nem frissül. |
| Ugyanez, frissülés után | Van `sync_updatedAt`, nincs `gen`: 0. generáció, törlődik. A régi változat nem jegyezte fel, melyik fióké az itteni adat: ha közös gépen valaki más tanult utoljára, az ő fel nem töltött eredménye is elveszhet, a felhőmentése nem. |
| Közös gép, más van belépve | A félretett csomagban a `gen` is benne van. Visszalépéskor a jel dönt, **mielőtt** a csomag visszakerülne: a régi csomag eldobva. |
| Soha többé nem kapcsolódó eszköz | Ott az adat megmarad. Ezt a leírásnak és a nyilatkozatnak is ki kell mondania. |

A régi változat csak nyitva maradt lapon él tovább: a `main` és a munkaág Service Workere is előbb a hálózatról tölt, így a következő megnyitás már az új kódot hozza.

## 7. Biztonsági másolatok

| Másolat | Védelem |
|---|---|
| `hanziflow_backup_v1` | A törlés elviszi. Kap `gen` mezőt; a `restoreBackup()` előbb a jelet olvassa, és régebbi generációjú mentést nem állít vissza, hanem töröl. Fiókhoz kötött eszközön hálózat nélkül nem fut. |
| `before` a felhőben | A dokumentummal együtt törlődik. |
| Telefon vagy böngésző visszaállított mentése | A `sync_v2` is visszaáll a régi számmal, így a következő szinkron törli. |
| Kézi másolat a nyilvántartás nélkül (P5) | „Nem kötött" adat, törlés előtti időbélyegekkel: a 4. pont táblázata szerint a fiókhoz nem kerülhet. |
| Az adatbázis időponthoz kötött visszaállítása (PITR, legfeljebb 7 nap; alapból kikapcsolva) vagy mentése | A jel is visszaállhat. Ha van olyan eszköz, amely az új számot ismeri, visszaírja. Erre számítani nem szabad, ezért az üzemeltető dolga: visszaállítás előtt a `hanziflow-torles` dokumentumokat ki kell menteni, és utána visszaírni. |

Üzemeltetői teendő: megnézni a konzolban, hogy az éles adatbázison van-e PITR vagy ütemezett mentés; a nyilatkozatnak ezt az időt is tartalmaznia kell.

## 8. A NihonCore védelme

- A két app **ugyanazon a címen** fut, ezért közös a helyi tároló és a belépés. A törlés után a tanuló belépve marad: kiléptetni nem szabad, mert az a NihonCore-ból is kiléptetné.
- A kód a `users/{uid}` dokumentumot nem olvassa és nem írja.
- A segítségben ne szerepeljen a „webhelyadatok törlése" tanács: az a NihonCore helyi haladását is elvinné.
- Teszt: a NihonCore kulcsai és dokumentuma a törlés előtt és után bájtra azonosak.

## 9. Teljes fióktörlés: kézi folyamat (átmeneti)

E-mailes kérésre, az üzemeltető végzi. **A jogi megfelelőséget, a határidőt és a nyilvántartás tartalmát jogász ellenőrzi.** Kipróbálni csak a tesztprojektben szabad.

1. Azonosítás: a kérés a fiók e-mail-címéről jöjjön, vagy arra küldött levélre válaszoljon. A válasz mondja ki, hogy a kínai **és** a japán haladás is törlődik, és hogy ez végleges.
2. A tanuló előbb a HanziFlowban futtassa le az adattörlést, és nyissa meg az appot a többi eszközén. A NihonCore-nak nincs ilyen funkciója: ott a helyi adat az eszközökön marad.
3. Konzol → Authentication: a fiók **letiltása**. A már kiadott belépések legfeljebb egy óráig még írhatnak.
4. Legalább egy óra múlva: Firestore → `users/{uid}` törlése a konzolban. A konzol az alatta lévő `apps` dokumentumokat is törli; kódból ez nem így van.
5. Ellenőrzés: a `users/{uid}` és az `apps` alatta üres.
6. Authentication: a fiók végleges törlése, utána értesítés a tanulónak.

## 10. Tesztek

**A. Hamis Firestore, Node** (`tests/regression/torles.js`, és a `sync.js` bővítése). A `tests/lib/cloud.js` ma tranzakciónként egy dokumentumot kezel: több dokumentum, törlés és a 4. pont szabályának utánzata kell bele.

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
| Fiók nélküli tanulás, belépés 1. generációjú fiókba | Csak a törlés utáni adat kerül a fiókhoz; a régi sem oda, sem csendben kukába. |
| Szerveren elveszett jel | Az eszköz visszaírja, a régebbi adat törlődik. |
| Aki soha nem töröl | A felhő és az eszköz tartalma bájtra ugyanaz, mint a mostani kóddal; a meglévő szinkrontesztek változatlanul zöldek. |
| Véletlen sorrendű próba | A mostani véletlenes teszt törléssel és visszaállítással bővítve. |

**B. Visszaállítási tesztek:** minden 7. pontbeli másolat a törlés **előtt** készül, és utána kerül vissza: `backup_v1`; teljes tárolómentés; nyilvántartás nélküli mentés; félretett fiók; a felhő régi dokumentumai jellel és jel
nélkül. Mindegyik után két szinkron, egy új eszköz belépése, és a törölt lépések, szavak, jegyek egyike sem jelenhet meg.

**C. Böngésző:** a párbeszédablak és a beírt szó; P6 mindkét lapon; megszakított törlés, majd újraindulás; Vissza gombbal előhozott lap; a kezdőlap új tanulóként indul; a NihonCore kulcsai változatlanok; minden
`hanziflow_` kulcs be van sorolva; mobil és asztali, világos és sötét.

**D. Önteszt:** szándékosan elrontott kód (kihagyott generációellenőrzés, kihagyott zárolás, kimaradt kulcs, `clear()` a lista helyett) mellett a teszteknek el kell bukniuk.

**E. Tesztprojekt, kézzel:** a szabály minden sora saját és idegen fiókkal; a régi app elutasított írása; két valódi eszköz, az egyik repülő üzemmódban; telepített appban is; a 9. pont végigjátszva próbafiókkal.

## 11. Bevezetés

1. A terv jóváhagyása.
2. Tesztek és a hamis Firestore bővítése, utána a szinkron, végül a felület: külön commitok a munkaágon.
3. Tesztprojekt: új szabályok, az E rész és a `docs/szinkron-proba.md` teljes sora.
4. Éles kiadáskor **előbb a szabályok, utána az app**: a jelet a `docs/szinkron-proba.md` szerinti mostani szabály nem engedi olvasni (az éleset csak a konzolban lehet megnézni), és olvasható jel nélkül az új változat nem szinkronizál. Az új szabály a régi appal is működik, amíg valaki nem töröl.

**Ha vissza kell állni a régi változatra:** aki nem törölt, annál semmi nem változik. Aki törölt, annak a haladása az eszközein megmarad, de a felhőmentése szünetel, amíg az új változat vissza nem kerül.

**Miért az első 2.0-s kiadásban:** így csak egyféle régi eszközzel kell számolni. Ha a 2.0 a generációszám nélkül menne ki, később azt is külön kezelni kellene.

## 12. Jóváhagyandó döntések

| # | Kérdés | Javaslat |
|---|---|---|
| D1 | Az offline eszközön a törlés **után** szerzett haladás is elvesszen? | Igen. A régi állapotra épült, megbízhatóan nem választható szét. |
| D2 | A modulbeállítások és a napi cél is törlődjenek? | Igen. A téma, a hang és a segédletek kapcsolói maradjanak. |
| D3 | Megerősítés: beírt `TÖRLÉS` szó, jelszó nélkül? | Igen. Jelszókéréshez a belépés kódját kellene módosítani. |
| D4 | Fiók nélküli, törlés előtti haladás ne kerülhessen a fiókhoz? | Igen. Másképp a kézi másolat nem különböztethető meg tőle. |
| D5 | Az első 2.0-s kiadásban benne legyen? | Igen, a kétgépes próbák előtt elkészülve, hogy azok már ezt is vizsgálják. |
