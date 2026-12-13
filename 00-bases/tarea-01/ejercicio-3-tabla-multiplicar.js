const valor = 5;
let i = 0;

do{ 
    const times = valor * i;
    i = i + 1;
    console.log(`${valor} x ${i} = ${times}`);
} while (i < 10);
