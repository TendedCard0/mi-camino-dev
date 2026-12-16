const calif = [8, 9, 7, 10, 6];
let res = 0;

for (let i = 1; i < calif.length; i++) {
    function suma(n, i) {
        if (n > 0) {
            return n + calif[i];
        } else {
            return calif[0] + calif[i];
        }
    }
    if (res > 0) {
        res = suma(res,i);
    } else {
        res = res + suma(res,i);
    }
}
const prom = res/calif.length;

console.log(`Su promedio es de ${prom}`);