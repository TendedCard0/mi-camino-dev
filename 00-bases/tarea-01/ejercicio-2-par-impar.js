const num = 5;
const res = num % 1

if (res === 0 ){
    if (num % 2 === 0) {
        console.log(`El numero ${num} es par`);
    } else {
        console.log(`El numero ${num} es impar`);
    }
} else {
    console.log('El numero contiene decimales');
}
