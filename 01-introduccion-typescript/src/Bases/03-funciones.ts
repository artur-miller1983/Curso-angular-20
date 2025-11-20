// Funciones en TypeScript

// Funciones normales
function sumar(a: number, b: number): number {
    return a + b;
}
function restar(a: number, b: number): number {
    return a - b;
}   

function devolverNombre(nombre: string): string {
    return nombre;
}

console.log("La Suma Tradicional es: " + sumar(9, 2));
console.log("La Resta Tradicional es: " + restar(9, 2));
console.log("El Nombre es: " + devolverNombre("Artur Miller"));

console.log("");

// Funciones de estilo flecha
const sumarEstiloFlecha = (a: number, b: number): number =>  a + b; 

const restarEstiloFlecha = (a: number, b: number): number =>{
    return a - b;
} 

const devolverNombreEstiloFlecha = (nombre: string): string => `${nombre}`;

console.log("La Suma Flecha es: " + sumarEstiloFlecha(5, 2));
console.log("La Resta Flecha  es: " + restarEstiloFlecha(6, 2));
console.log("El Nombre Flecha es: " + devolverNombreEstiloFlecha("Artur Miller"));

// Funciones con objetos
interface Personaje{
    nombre: string;
    punto: number;
    nivel: string;
    mostrarPunto: () => void; 
}

const personaje: Personaje = {
    nombre: "Artur",
    punto: 60,  
    nivel: "Maximo",      
    mostrarPunto () {   
          console.log(`Puntos de Vida ${this.nombre}: ${this.punto}`);
       }
};

const curar = (personaje: Personaje, curarX: number): void => {
    personaje.punto += curarX;
}   

curar(personaje, 10); 
curar(personaje, 10); 
curar(personaje, 19); 

console.log(personaje.mostrarPunto());

export{}