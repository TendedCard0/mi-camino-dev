const num = 5;
const resto = num % 1;

if (resto === 0) {
    if (num % 2 === 0) {
        console.log(`El numero ${num} es par`);
    } else {
        console.log(`El numero ${num} es impar`);
    }
} else {
    console.log(`El numero ${num} contiene decimales`);
}
