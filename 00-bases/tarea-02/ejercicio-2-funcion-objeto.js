const alumno = {
  nombre: "Fernando",
  carrera: "Tics",
  edad: 20,
  calificaciones: [5, 6, 5],
};

function promedio(grades) {
  let suma = 0;
  for (let i = 0; i < grades.length; i++) {
    suma += grades[i];
  }
  return suma / grades.length;
}

function veredicto(resultado) {
  if (resultado >= 7) {
    return "Aprobado";
  } else {
    return "Reprobado";
  }
}

function resumen(alumno) {
  const prom = promedio(alumno.calificaciones).toFixed(2);
  return `${alumno.nombre} (${alumno.carrera}) - promedio: ${prom} - ${veredicto(prom)}`;
}

const retorno = resumen(alumno);
console.log(retorno);
