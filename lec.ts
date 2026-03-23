class Car{
    Model: string;
    Color: string;
    wheels: number ;
    seat: number;
    constructor(Model: string, Color: string, wheels: number, seat: number){
        this.Model=Model;
        this.Color=Color;
        this.wheels=wheels;
        this.seat=seat
    }

}

// below is the object creation or instantiation of class
let myCar = new Car("BMW","Black",4,5);
console.log(myCar);

// in js we have two engines one is heap and other is stack
// stack is used to store primitive data types like number,string,boolean
// heap is used to store non-primitive data types like objects,array,function

// class does not occupy memory space until and unless we create an object of that class
// it stored as a function in heap memory

// in stack memory is allocated in LIFO(Last In First Out) manner
// in heap memory is allocated in random manner



class Rectangle {
  constructor(public width = 10, public height = 5) {}
}

const r = new Rectangle(20);
console.log(r.width, r.height);



