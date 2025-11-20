
/*
    ===== Código de TypeScript =====
*/
interface SuperHero{
    name:string;
    age:number;
    address:Address;
    showAddress: () => string;    
}

interface Address{
    street:string;
    country:string;
    city:string; 
};

const superHeroe: SuperHero = {
    name: 'Superman',
    age: 43,
    address: {
        street: 'El Congolo',
        country: 'Colombia',
        city: 'Medellin'
    },
    showAddress() {
        return `${this.name} es de ${this.address.city} ${this.address.country}`;
    }
}

const address = superHeroe.showAddress();
console.log( address );


export {};