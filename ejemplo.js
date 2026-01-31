let lenguaje = "JavaScrip"

let company = {
    name: 'Pepe',
    slogan:'Tratar de conquistar el mundo',
    founed:'2025'
}

console.log(lenguaje)

console.log(company)

console.log(Number.isInteger(5))

console.log(Number.isInteger(4,2))

console.log(Number.isFinite(5))

console.log(isNaN("Holi"))

let valor = parseInt("1f23h23j42hj34h") 

if (Number.isNaN(valor)){
    console.log("El valor no es un número")
}else {
    console.log("El valor:" , valor, "es un número")
}

const txt1 = "Hola a todos"
const txt2 = new String("Hola,a,todos,x2")

console.log(txt1.length)
console.log(txt2.length)

console.log(txt1.split(","))
console.log(txt2.split(""))

var frutas = ["Manzana", "Pera"]

console.log(frutas.pop())
console.log(frutas.push("Mango", "Platano"))
console.log(frutas)
console.log(frutas.reverse())

let numeros = [5, 12, 6, 10]

let mayores=numeros.filter(num=>num>=10)

console.log(mayores)

let personas = [
    {
        nombre:"Ana",
        edad:"20"
    },
    {
        nombre:"Luis",
        edad:"24"
    },
    {
        nombre :"Marta",
        edad:"15"
    }
]

let mayedad = personas.filter(p => p.edad >= 18)
console.log(mayedad)

let palabras = ["Sol", "Luz", "Estrella"]
let existe = palabras.some(p => p.length > 5)
let hay = palabras.every(e => e.length > 5)
console.log(existe)
console.log(hay)

