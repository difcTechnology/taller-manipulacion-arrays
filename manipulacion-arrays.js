//Ejercicio 1: Calculadora de Propinas

function calcularPropinas(total, porcentaje){
    return total+total*(porcentaje/100);
}

console.log(calcularPropinas(80000,15));

//Ejercicio 2: Validar Contraseña

function validarContrasena(contrasena){
    let valida = false;

    if (contrasena.length >= 8 && /[A-Z]/.test(contrasena) && /[0-9]/.test(contrasena)) {
        valida = true;
    }

    return valida;
}

console.log(validarContrasena('abCdef1'));

//Ejercicio 3: Buscar Producto en Inventario

const inventario = [
{ nombre: "Camisa", precio: 20 },
{ nombre: "Zapatos", precio: 50 }
];


function buscarProducto(nombre, inventario){
    let productoEncontrado = null;
    for (let producto of inventario){
        if(nombre.toLowerCase() === producto.nombre.toLowerCase()){
            productoEncontrado = producto;
        }
    }
    return productoEncontrado;
}

console.log(buscarProducto('cepillo',inventario));

//Ejercicio 4: Calcular Promedio de Notas

const prompt = require('prompt-sync')();

let notas = [];

let cantidadNotas = parseInt(prompt('Ingrese la cantidad de notas : '));

for(let i=1 ; i <= cantidadNotas; i++){
    notas.push(parseFloat(prompt(`Ingrese la nota ${i} : `)));
}

console.log(notas);
console.log(notas.length);

function calcularPromedio(notas){
    let suma = 0;

    for (let nota of notas){
        suma += nota;    
    }

    return (suma/notas.length).toFixed(2);
}

console.log(calcularPromedio(notas));

//Ejercicio 5: Filtrar Usuarios por Edad

let usuarios = [
    {
        nombre : 'Ana',
        edad : 25
    },
        {
        nombre : 'Luis',
        edad : 36
    },
        {
        nombre : 'Andres',
        edad : 37
    },
];

let edadMinima = parseInt(prompt('Ingrese la edad minima : '));

function filtrarUsuarios(usuarios, edadMinima){
    let usuariosEdadMinima = [];

    for(usuario of usuarios){
        if(usuario.edad >= edadMinima){
            usuariosEdadMinima.push(usuario);
        }
    }

    return usuariosEdadMinima;
}

console.log(filtrarUsuarios(usuarios,edadMinima));

//Ejercicio 6: Contador de Palabras

function contadorPalabras(texto){
    return texto.split(" ").length;
}

console.log(contadorPalabras('Anita lava la tina jejeje'));

//Ejercicio 7: Simulador de Cajero Automático


function retirarDinero(saldo, monto){
    if(monto > saldo){
        console.log('Fondos insuficientes');
    }else{
        console.log(`Nuevo saldo ${saldo-monto}`)
    }
}

let saldo = parseFloat(prompt('Ingrese saldo : '));

let monto = parseFloat(prompt('Ingrese monto : '));

retirarDinero(saldo, monto);

//Ejercicio 8: Cambio de Moneda

let montoEnPesosColombianos = parseFloat(prompt('Ingrese monto : '));

let moneda = prompt('Seleccione la moneda : (USD o EUR)');

function convertirMoneda(monto, monedaDestino){
    if(monedaDestino === 'USD'){
        console.log(`En USD ${monto/3646.58}`);
    }else if(monedaDestino === 'EUR'){
        console.log(`En EUR ${monto/4238.10}`);
    }else{
        console.log('Moneda no disponible');
    }
}

convertirMoneda(montoEnPesosColombianos,moneda);