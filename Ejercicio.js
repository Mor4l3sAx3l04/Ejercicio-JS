const estudiantes = [
    { nombre: "Axel", edad: 18, calificacion: 10, materia:["Calculo Integral", "Programación Web"]},
    { nombre: "Roy", edad: 19, calificacion: 9, materia:["Orientación Juvenil", "Fisica"]},
    { nombre: "Aura", edad: 27, calificacion: 6, materia:["Calculo Diferencial", "Dibujo Técnico"]},
    { nombre: "Vladimir", edad: 37, calificacion: 7, materia:["Calculo Diferencial", "Inglés"] },
    { nombre: "Adrian", edad: 57, calificacion: 2, materia:["ÁLgebra", "Programación Web"] },
    { nombre: "Ledezma", edad: 17, calificacion: 5, materia:["Laboratorio", "Programación Web"] },
    { nombre: "Ricardo", edad: 46, calificacion: 4, materia:["Calculo Integral", "Programación Intermedia"] },
]

const est = estudiantes.map(m=>m.nombre)
console.log(est)

// Los estudiantes Aprobados
const aprobados = estudiantes.filter(a => a.calificacion >= 6 && a.calificacion<= 10)
console.log(aprobados)

//Estudiantes Reprobados
const reprobados = estudiantes.filter(b => b.calificacion <6 && b.calificacion > 0)
console.log(reprobados)

//Estudiantes con calificación Perfecta
const perfeta = estudiantes.filter(c => c.calificacion = 10)
console.log

//Primer estudiante aprobado
const aprobadoperimero = estudiantes.find( j => j.calificacion >= 6 && j.calificacion <= 10)
console.log(aprobadoperimero)

// Estudiantes con la materia en común Calculo Integral
const comun = estudiantes.filter(q => q.materia = "Calculo Integral")
console.log(comun)