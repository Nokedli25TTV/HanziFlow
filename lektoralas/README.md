# Nyelvi lektorálás

Nyomtatható anyag a külső lektornak, és a talált hibák visszakövethető nyilvántartása. Az app semmit nem tölt be innen.

| Fájl | Mire való |
|---|---|
| `keszit.js` | a leckékből elkészíti az A4-es PDF-et és a hivatkozási táblát; a HSK 6 leckefájlját (`js/data/course-hsk6.js`) csak olvassa |
| `hsk6-09-20-hivatkozasok.csv` | minden hivatkozás (pl. `L106-N3-P1`) → mező és sor az akkori `course.js`-ben (a leckék azóta szintenként külön fájlban állnak; a mezőnevek ugyanazok). **Benne van a válaszkulcs, ezért a lektornak ne add oda** |
| `hibajegyzek.csv` | az észrevételek és a döntések |

A PDF nincs a repóban, bármikor újra előállítható (Node, `pdftotext`, valamint a `tests/README.md` szerinti Playwright kell hozzá):

```bash
cd lektoralas && npm install && cd ..
node lektoralas/keszit.js            # HSK 6, 9–20. lecke (l99–l110)
node lektoralas/keszit.js 91 98      # más leckék: első és utolsó sorszám
```

A PDF minden lapján ott a leckefájl commitja. A hivatkozás sorszámokból áll, ezért mindig ahhoz a változathoz tartozik:
lektorálás közben a leckékbe ne kerüljön új elem a meglévők közé.

## A folyamat

🔴 **A lektor javításai nem kerülnek be automatikusan a tananyagba** (user-döntés, 2026-12-22).

1. A lektor kitölti a PDF-et: először az I. részt önállóan, csak utána nézi meg a II. részben a válaszkulcsot.
2. Minden észrevétel bekerül a `hibajegyzek.csv`-be: hivatkozás, eredeti szöveg, javasolt javítás, **indoklás**. A döntés `nyitott`.
3. A user dönt: `jóváhagyva`, `elutasítva` vagy `egyeztetni`, röviden megindokolva.
4. Csak a `jóváhagyva` sorok javíthatók a leckék fájljában (`js/data/course-hsk1…6.js`); a javító commit azonosítója bekerül az utolsó oszlopba.
5. Javítás után: `node tests/run.js --lessons=…`, a végén egyszer a teljes futás. A `quiz` tömb sorrendje nem változhat.

„Lektorálva" csak az a lecke, amelyet a lektor ténylegesen átnézett. A lektor nevét és hátterét a PDF első lapja rögzíti.
