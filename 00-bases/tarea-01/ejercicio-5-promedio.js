const calificaciones = [8, 9, 7, 10, 6];

function promedio(grades, length) {
    if (length === 1) {
        return grades[0];
    } else { 
        for (let i = 1; i < length; i++ ) {
            suma = grades[0] + grades[1];
            grades.splice(0,2);
            grades.unshift(suma);
        }
        return grades[0]/length;
    }
}
const resultado = promedio(calificaciones, calificaciones.length);
console.log(`Tu promedio es de ${resultado}`);