const valor = 5;
let i = 1;

do{ 
    i = i + 1;
    const times = valor * i; 
    console.log(`${valor} x ${i} = ${times}`);
} while (i < 10);
