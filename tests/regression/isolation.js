// A tesztek elkülönítése: a teszt-környezet üresen indul, a hálózat le van tiltva, bejelentkezett felhasználó nincs.
module.exports = () => ['első', 'második'].map(n => ({ name: 'elkülönítés:' + n, async run(page, r, t) {
  await t.go('pages/stats.html');
  const s = await page.evaluate(async () => {
    const own = Object.keys(localStorage).filter(k => /sessions|srs|path_v1|profile/.test(k));
    let net = false; try { await fetch('https://example.com/'); net = true; } catch (e) {}
    localStorage.setItem('hanziflow_sessions_v1', '[{"id":"teszt"}]');        // a másik példánynak ezt nem szabad látnia
    let user = null; try { user = HanziFlowAuth.getUser() || HanziFlowAuth.getCachedUser(); } catch (e) {}
    return { own, net, user: !!user };
  });
  r.check('elkülönítés:üres:' + n, !s.own.length, 'korábbi tanulói adat látszik: ' + s.own);
  r.check('elkülönítés:hálózat:' + n, !s.net, 'a hálózat elérhető a tesztből');
  r.check('elkülönítés:belépés:' + n, !s.user, 'bejelentkezett felhasználó van a tesztben');
} }));
