import { type Product, taxCalculation } from './06-funcion-desestructuracion';


const shoppingCart: Product[] = [
    {
        description: 'Aragon',
        price: 120
    },
    {
        description: 'RedBlack',
        price: 320
    }
];

const tax = 0.15;
const [total, taxTotal] = taxCalculation({
    tax: tax,
    products: shoppingCart
})

console.log('Total '+ total);
console.log('Tax '+ taxTotal);
