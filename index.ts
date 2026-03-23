let a: number = 12;
let b: string = "Hello, World";
let c: boolean = true;
let d: number[]=[1,2,3,4,5];
let arr: Array<number>=[1,2]

// object type
let e: any ={name:"Divya",age:19}
const user:{
    name:string,
    age:number
}={
    name:"Divyanjali",
    age:20
}

// type alias
type userDataType={
    name:string,
    age:number,
    isValid?:boolean
}
let divya:userDataType={
    name:"priyanka",
    age:20
}

// union type
type ID=number|string
let userId:ID=1234
userId="abcd"
console.log(userId)

// interface
interface Person{
    name:string,
    age:number,
    getDetails:()=>string
}
let person1:Person={
    name:"Divya",
    age:19,
    getDetails: function():string{
        return `Name is ${this.name} and age is ${this.age}`;
    }
}
console.log(person1.getDetails());

console.log(a);
console.log(b);
console.log(c);
console.log(d);
console.log(user);
console.log(e.name);
console.log(arr[1])
console.log(divya);

type prodDetails={
    id:number,
    name:string,
    price:number
}
let  product1:prodDetails={
    id:101,
    name:"Mac",
    price:2500
}
let product2:prodDetails={
    id:102,
    name:"Windows",
    price:1500
}

type company={
    id:number,
    name:string,
    location:string,
    products:prodDetails[]
}

let company1:company={
    id:1,
    name:"TechCorp",
    location:"Silicon Valley",
    products:[product1,product2]
}

console.log(company1["products"][0]);

interface students{
    name:string,
    id:number,
    score:number
}

let Divya:students={
    name:"Divya",
    id:1,
    score:98
}
let Priyanka:students={
    name:"Priyanka",
    id:2,
    score:95
}

// Scalability
// Maintainability
// Reliability
// Durability

function divide(a:number,b:number):number{
    return a/b;
}
console.log(divide(10,2))
// it is not durable bcz b can be 0
// we can improve durability by adding error handling
function safeDivide(a:number,b:number):number|string{
    if(b===0){
        return "Error: Division by zero is not allowed.";
    }
    return a/b;
}
console.log(safeDivide(10,0))
console.log(safeDivide(10,2))

// class
class car{
    seat:number;
    wheel:number;
    model:string;
    name:string;
    constructor(seat:number,wheel:number,model:string,name:string){
        // this refers to the class object
        this.seat=seat;
        this.wheel=wheel;
        this.model=model;
        this.name=name;
    }
}

let bmw=new car(5,4,"M5","BMW");
console.log(bmw.model);

let audi=new car(5,4,"M3","Audi");
console.log(audi.wheel);




