class Car1{
    model: string;
    color: string;
    wheels: number;
    seat: number;
    constructor(model: string, color: string, wheels: number, seat: number){
        this.model=model;
        this.color=color;
        this.wheels=wheels;
        this.seat=seat;
    }
}


// interface-not a class but a blueprint/template of a class - contract
// in method we dont write the body
interface carIF{
    model: string;
    color: string;
    wheels: number;
    seat: number;
    start(): void;
    stop(): void;
}
class Car implements carIF{
    model: string;
    color: string;
    wheels: number;
    seat: number;
    constructor(model: string, color: string, wheels: number, seat: number){
        this.model=model;
        this.color=color;
        this.wheels=wheels;
        this.seat=seat;
    }
    start(): void{
        console.log(`${this.model} started`);
    }
    stop(): void{
        console.log(`${this.model} stopped`);
    }
}


// abstraction - hiding the implementation details and showing only functionality to the user
// we achieve abstraction using abstract class and interface
abstract class CarAbs{
    model: string;
    color: string
    wheels: number;
    seat: number
    constructor(model: string, color: string, wheels: number, seat: number){   
        this.model=model;
        this.color=color;
        this.wheels=wheels;
        this.seat=seat;
     }
    abstract start():void;
    stop():void{
        console.log(`${this.model} stopped`);
    };
}
// when body not there we use abstract class

// inheritance - when a class derives from another class
class A {
    x:number=10;
}
class B extends A{}
class C extends B{}
class D extends C{}
const d=new D()
console.log(d.x);


class Animal{
    age:number;
    breed:string;
    constructor(age:number,breed:string){
        this.age=age;
        this.breed=breed
    }
    walk():void{
        console.log("Walking..")
    }
    eat():void{
        console.log("Eating...")
    }
}

class Dog extends Animal{
    name:string;
    constructor(name:string,age:number,breed:string){
        super(age,breed);
        this.name=name;
    }
}
let tommy=new Dog("Tommy",3,"German Shepherd");

interface Connectable {
    connect():void;
    disconnect():void;
}

abstract class SmartDevice {
    id:string;
    constructor(id:string){
        this.id=id
    };
    info():void{
        console.log(this.id)
    };
    abstract performAction(): void

  
}

