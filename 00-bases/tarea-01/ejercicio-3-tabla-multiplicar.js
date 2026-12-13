const valor = 5;
let i = 0;
let plus = 0;

do { 
    i = i + 1;
    plus = valor * i;
    console.log(`${i} x ${valor} = ${plus}`);
} while(i < 10);
