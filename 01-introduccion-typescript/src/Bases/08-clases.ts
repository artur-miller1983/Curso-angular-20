
export class Person {

    public name: string;
    public address: string;

    constructor(name: string, addres: string) {
        this.name = name;
        this.address = addres;
    }
}

export class Hero extends Person {

    public realName: string;
    public realAddres: string;
    public age: number;

    constructor(realName: string, realAddres: string, age: number) {
        super(realName, 'Camilo');
        this.realName = realName;
        this.realAddres = realAddres;
        this.age = age;
    }
}

const heroe = new Hero('Batman', 'Ciudad Gotica', 58);

console.log(heroe);
