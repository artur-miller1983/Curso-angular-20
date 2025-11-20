interface Persona {
    name: string;
    age: number;
    isActive: boolean;
    city: string;
}

const persona : Persona = {
    name: "Artur Miller",
    age: 42,
    isActive: true,
    city:"New York" // Error: Object literal may only specify known properties, and 'city' does not exist in type 'Persona'.
};


console.log(persona)

export{}