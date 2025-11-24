
export interface Product {
    description:string;
    price:number;
}

const phone : Product = {
    description:'Samsung',
    price:250
}

const table: Product = {
    description:'AirPad',
    price: 350
}


interface TaxCalcualtionOptions {
    tax:number;
    products: Product[]
}


export function taxCalculation(options: TaxCalcualtionOptions): [number, number]  {
    
    const { tax, products } = options;

    let total = 0;

    products.forEach( ({price}) => {
        total += price;
    });

    return[ total, total * tax ];
}

const shoppingCart: Product[] = [phone, table]
const tax =0.15;

const [total, taxTotal] = taxCalculation({
    tax: tax,
    products: shoppingCart
});


console.log('Total ' + total);
console.log('Tax ' + taxTotal);

