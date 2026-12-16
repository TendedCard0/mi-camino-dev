const alumno = {
    nombre: "Fernando",
    carrera: "Tics",
    edad: 20,
    calificaciones: [8, 9, 10, 7, 8, 7]
};

console.log(`Hola ${alumno.nombre}, eres estudiante de la carrera de ${alumno.carrera}`);

alumno.semestre = 9;
alumno.edad = 22;

console.log(`Tienes ${alumno.edad} años y vas en ${alumno.semestre}º semestre`);
