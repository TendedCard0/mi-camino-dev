const alumno = {
  nombre: "Fernando",
  carrera: "Tics",
  edad: 20,
  calificaciones: [8, 9, 10, 7, 8, 7],
};

function promedio(grades) {
  let suma = 0;
  for (let i = 0; i < grades.length; i++) {
    suma += grades[i];
  }
  return suma / grades.length;
}

function Schrödinger() {
  const resultado = promedio(alumno.calificaciones);
  if (resultado >= 7) {
    return "Aprobado";
  } else {
    return "Reprobado";
  }
}

function resumen(alumno) {
  return `${alumno.nombre} - promedio: ${promedio(alumno.calificaciones)} - ${Schrödinger()}`;
}

const retorno = resumen(alumno);
console.log(retorno);
