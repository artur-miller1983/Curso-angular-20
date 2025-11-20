
// Desestructuración de objetos en TypeScript
interface Product{
    id:number
    name:string;
    price:number;
    detail:{
        description:string;
        category:string;
        zona:string;
    };
}

const producto :Product = {
    id:1,
    name:"Chocolate negro",
    price:3800,
    detail:{
        description:"Chocolate amargo 70% cacao",
        category:"Alimentos",
        zona:"Importado"
    },
};

const {name, detail} = producto;
const {description, category} = detail;

console.log(name);
console.log(description, category);

// Desestructuración de arreglos en TypeScript
const dbz:string[] = ['Goku', 'Vegeta', 'Trunks', 'Piccolo'];  
const [ , vegeta , ,] = dbz;

console.log(vegeta);

const [ , , , piccolo] = dbz;
console.log(piccolo);


const arregloProductos:Product[] = [
    {
        id:1,
        name:"bebida energizante",
        price:1500,
        detail:{
            description:"Bebida energizante",
            category:"Bebidas",
            zona:"Nacional"
        },
    },  
    {
        id:2,   
        name:"Cereal integral",
        price:2500,
        detail:{
            description:"Cereal alto en fibra",
            category:"Alimentos",
            zona:"Nacional"
        },
    }
];

const [ , producto2 ] = arregloProductos;
const { name: nombreProducto2, detail: detalleProducto2 } = producto2;
const { description: descripcionProducto2 } = detalleProducto2;

console.log(nombreProducto2);
console.log(descripcionProducto2);  


export {}; // Evitar conflictos de nombres en el scope global