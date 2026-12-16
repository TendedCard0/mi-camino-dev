const calificaciones = [8, 9, 7, 10, 6];

function promedio(grades) {
    let suma = 0;
    for (let i = 0; i < grades.length; i++ ) {
        suma = suma + grades[i];
    }
    return suma/grades.length;
}

const resultado = promedio(calificaciones);
if (resultado < 7) {
    console.log(`Tu promedio es de ${resultado} REPROBASTE`);
} else {
    console.log(`Tu promedio es de ${resultado} FELICIDADES`);
}
