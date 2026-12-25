// A tesztek hálózat nélkül futnak, ezért a készülék saját betűje látszik, és az gépenként más széles: ami az egyik gépen kifér, a másikon kilóghat.
// Ez a betűközt annyira nyújtja meg, hogy a félkövér szöveg mindenhol ugyanolyan széles legyen, mint a legszélesebb szokásos tartalék betű (DejaVu Sans);
// ahol eleve az látszik, ott alig változtat. Vissza: a nyújtást megszüntető függvény.
const TARGET = 0.62, SAMPLE = 'Áttekintés Modulok Elemzés Előzmények Leckekérdés Csütörtök';      // átlagos betűszélesség em-ben
module.exports = async page => {
  const em = await page.evaluate(([target, text]) => {
    const c = document.createElement('canvas').getContext('2d');
    c.font = '600 100px ' + getComputedStyle(document.body).fontFamily;
    return Math.max(0, target - c.measureText(text).width / 100 / text.length);
  }, [TARGET, SAMPLE]);
  const style = await page.addStyleTag({ content: `* { letter-spacing: ${em.toFixed(4)}em !important; }` });
  return () => style.evaluate(n => n.remove());
};
