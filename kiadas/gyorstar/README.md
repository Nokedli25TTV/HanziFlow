# A gyorstár próbája valódi GitHub Pagesen (L-14)

**Állapot: a készlet kész, a valódi próba még NEM futott.** Eddig minden gyorstár-tesztünk utánzás volt. A zöld eredményük ezt a próbát nem helyettesíti.

A próba egy külön, eldobható tesztrepóban fut. A HanziFlow repójához, a `main`-hez, az élő oldalhoz és a Firebase-hez egyik lépés sem nyúl.

## Mit dönt el

A kiadás és egy esetleges visszaállítás perceiben a böngésző gyorstára és a GitHub Pages régi és új fájlt keverhet. A próba ugyanazt a váltást játssza végig valódi kiszolgálóval: a `main` mostani változata →
a kiadási ág (fa `e9421e47`) → vissza a régire, új verziószámmal. Közben három látogató nyitogatja az oldalakat: visszatérő (Service Workerrel), gyorstáras (anélkül) és új.

| Hiba | Csak mérjük |
|---|---|
| kevert változat elindul | hányszor és mikor jelenik meg a „Töltsd újra az oldalt" lap |
| egy oldal elszáll | melyik fájl mikor váltott a kiszolgálón, és visszaesett-e a régire |
| mentett haladás tűnik el | mit ír a `Cache-Control` fejléc |
| 15 perc türelmi idő után sem a várt változat jön | |
| a váltás elmarad, vagy a gyorstár egyszer sem adott fájlt (a mérés semmitmondó) | |

## Miért kell külön védelem a tesztoldalra

A fiók minden projektoldala egy webcímen osztozik (`nokedli25ttv.github.io`), ezért **közös a tárolójuk is**. Ha valaki a saját böngészőjében nyitná meg a tesztoldalt, az app a valódi HanziFlow-haladását látná és
írná, a Service Worker pedig az élő app offline tárát törölné. Ezért:

- **Emberzár:** minden oldal legelső scriptje csak a mérő böngészőjét engedi tovább. Bárki más egy rövid szöveget lát, és semmi nem fut le.
- **Firebase nélkül:** a másolatban használhatatlan beállítás áll. A készítő megáll, ha az éles projekt azonosítója bárhol megmaradna. A mérő böngészője a tesztoldalon kívül más címet nem ér el, és ezt induláskor ellenőrzi.
- A mérő az élő oldal címén nem indul el.

Az app többi fájlja betűre a valódi. Az emberzár az oldalakat módosítja, a `js`, a `css` és az `sw.js` fájlokat nem (kivétel az `auth.js` fenti beállítása).

## Lépések

Az 1. és a 3. lépést a repó gazdája végzi, a többit az ügynök is elvégezheti, külön engedéllyel.

1. **Új, üres, nyilvános repó:** `hanziflow-gyorstar-proba`. Nyilvánosnak kell lennie, mert ingyenes fiókkal csak az ilyenhez jár GitHub Pages. Csak olyan fájl kerül bele, amely most is nyilvános.
2. Készítés és az első állapot feltöltése:

   ```
   node kiadas/gyorstar/keszit.js ../gyorstar-proba
   cd ../gyorstar-proba
   git remote add origin https://github.com/<fiók>/hanziflow-gyorstar-proba.git
   git push origin regi:main
   ```
3. **A tesztrepóban** (nem a HanziFlow-ban!): Settings → Pages → Deploy from a branch → `main`, `/ (root)`. Az élő oldal is így települ, ezért a próba is ezt használja. Pár perc múlva az oldal válaszol.
4. A mérés indítása: `git push origin meres`. A tesztrepó Actions lapján látszik a napló.
5. Amikor a napló azt írja, hogy `JÖHET A VÁLTÁS: uj`: `git push origin uj:main`.
6. Amikor azt írja, hogy `JÖHET A VÁLTÁS: vissza`: `git push origin vissza:main`.
7. Az eredmény a futás összefoglalójában és a `gyorstar-meres` mellékletben áll. Piros futás = hiba, az okával együtt.
8. Utána a tesztrepó törölhető.

A három `main` nevű feltöltés a **tesztrepó** ágára megy. Force push egyik lépésben sem kell: a három állapot egymásra épülő commit. A mérés a két türelmi idő miatt legalább 40 perc.

## Amit ez sem mér

- Csak Chromium, egyetlen hálózati helyről. Safari, Firefox és valódi telefon nincs benne.
- Belépés és szinkron nem fut; ezek próbája a külön Firebase-projekt (`tesztkornyezet/README.md`).
- Az oldalakat megnyitja, de nem tanul végig kört. Ezt a kiadási ág `atmenet.js` próbája végzi, utánzott gyorstárral.

## A készlet saját próbája

`node kiadas/gyorstar/proba.js` (kb. 1 perc, hálózat nélkül): az emberzár mindkét változat minden oldalán, és tíz eset a mérőre. A rendes váltást elfogadja, a kilenc szándékosan elrontottat
jelzi. A GitHub Pagest itt utánozzuk, ezért ez a valódi próbát nem váltja ki.
