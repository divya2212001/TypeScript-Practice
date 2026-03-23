interface Animal {
    name: string;
    breed: string;
    age: number;
}

class Dog1 implements Animal {
    name: string;
    breed: string;
    age: number;
    x:string;

    constructor(name: string, breed: string, age: number,x:string) {
        this.name = name;
        this.breed = breed;
        this.age = age;
        this.x=x;
    }
}

class Cat1 implements Animal {
    name: string;
    breed: string;
    age: number;

    constructor(name: string, breed: string, age: number) {
        this.name = name;
        this.breed = breed;
        this.age = age;
    }
}


class A1{
    greet():void{
        console.log("Hello")
    }
}
class B1 extends A1{}
const b=new B1();
b.greet();

//  method overriding-run time polymorphism
class Animal{
    speak():void{
        console.log("Animal speaks")
    }
}

class Dog extends Animal{
    speak():void{
        console.log("Dog barks")
    }
}
let dog1=new Dog();
console.log(dog1.speak());

// method signature overloading - compile time polymorphism
class Calculator{
    sum(a:number,b:number):number;
    sum(a:number,b:number,c:number):number;
    sum(a:string,b:string):string;
    sum(a:number|string, b:number|string, c?: number){
        if (typeof(a) === 'number' && typeof(b) === 'number') {
            if (typeof(c) === 'number') {
                return a + b + c;
            }
            return a + b;
        }
        return String(a)+String(b);
    }
}

let calc=new Calculator();
console.log(calc.sum(2,3));
console.log(calc.sum(2,3,4));
console.log(calc.sum("Hello ","World"));

// abstract class - a class which cannot be instantiated and can have abstract methods
abstract class Vehicle{
    model:string;
    constructor(model:string){
        this.model=model
    };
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

// polymorphism - ability to take multiple forms
// compile time polymorphism - method signature overloading
// run time polymorphism - method overriding

class X {
  x = 10;
}
class Y extends X {
  y = 20;
}

let a: X = new Y();



