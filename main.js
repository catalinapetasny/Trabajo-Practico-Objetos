console.log("Ejercicio 1");
console.log("----------------------------------------");

let productos = [
    { nombre: "Balsamo de labios Nivea Cherry Shine", precio: 7500 },
    { nombre: "Protector solar Nive Efecto Brillo", precio: 24500 },
    { nombre: "Coca cola botella 500ml", precio: 1000 },
    { nombre: "Mentos", precio: 500 }
];
console.log("Productos con un precio mayor a 1000:");
for (let i = 0; i < productos.length; i++) {
    if (productos[i].precio > 1000) {
        console.log(productos[i].nombre + " -  $" + productos[i].precio);
    }
}

console.log("----------------------------------------");
console.log("Ejercicio 2");
console.log("----------------------------------------");

let alumnos = [
    { nombre: "Bruno Godoy", nota: 9 },
    { nombre: "Catalina Petasny", nota: 9 },
    { nombre: "Victoria Gerling", nota: 10 },
    { nombre: "Milagros Soto", nota: 6 },
    { nombre: "Isabel laRosa", nota: 4 }
];

console.log("La cantidad de aprobados son: ");

for (let i = 0; i < alumnos.length; i++) {
    if (alumnos[i].nota > 7) {
        console.log(alumnos[i].nombre + " - " + alumnos[i].nota + " - Aprobado/a");
    }
}

console.log("----------------------------------------");
console.log("Ejercicio 3");
console.log("----------------------------------------");

/*
    Crear un arreglo vacío. Solicitar 3 nombres por prompt (simulado en código) y guardar
    cada uno como un objeto {nombre: x}. Luego mostrar todos.
*/

let nombres = [];

let nombre1 = "Cata"
let nombre2 = "Bruno"
let nombre3 = "Benja"

nombres.push(nombre1);
nombres.push(nombre2);
nombres.push(nombre3);

console.log(nombres);

console.log("----------------------------------------");
console.log("Ejercicio 4");
console.log("----------------------------------------");

/*
    Dado un arreglo de usuarios, pedir un nombre (simulado) y verificar si existe. Mostrar
    un mensaje adecuado.
*/

let usuarios = [
    { usuario: "cataapetasnyy" },
    { usuario: "bruno_godoy" },
    { usuario: "benja_pavon07" },
]

console.log("----------------------------------------");
console.log("Ejercicio 5");
console.log("----------------------------------------");

/*
    Dado un arreglo de objetos que representan ventas del día (producto y monto),
    recorrerlas y calcular el total vendido.
*/

let ventas = [
    { producto: "Gomitas osito", monto: 600 },
    { producto: "Bocaditos Franuí", monto: 8400 },
    { producto: "Coca cola 500ml", monto: 1600 },
    { producto: "Turrón con maní", monto: 500 },
    { producto: "Jugo Pepito Manzana", monto: 500 }
]
