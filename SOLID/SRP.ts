// SOLID Principles in TypeScript

/* SOLID is an acronym that stands for five design principles that help developers create maintainable, flexible, and scalable software. These principles are:

1. Single Responsibility Principle (SRP): 
A class should have only one reason to change, meaning it should have only one responsibility or job.

2. Open/Closed Principle (OCP): 
Software entities (classes, modules, functions, etc.) should be open for extension but closed for modification. 
This means that you should be able to add new functionality without changing existing code.

3. Liskov Substitution Principle (LSP): 
Objects of a superclass should be replaceable with objects of a subclass without affecting the correctness of the program. 
In other words, subclasses should be able to stand in for their parent classes without causing errors.

4. Interface Segregation Principle (ISP): 
Clients should not be forced to depend on interfaces they do not use. 
This means that it's better to have many specific interfaces rather than a single general-purpose interface.

5. Dependency Inversion Principle (DIP): 
High-level modules should not depend on low-level modules. Both should depend on abstractions. 
Additionally, abstractions should not depend on details. Details should depend on abstractions. 
This principle promotes the use of interfaces or abstract classes to decouple high-level and low-level components.

By following these principles, developers can create software that is easier to maintain, extend, and test, ultimately leading to better software design and architecture.*/

// method by object composition

// class scanQr{
//     QR_scan(){
//         console.log("Scanning QR code");
//     }
// }

// class enterAmount{
//     amount(){
//         console.log("Enter amount");
//     }
// }

// class enterPin{
//     pin(){
//         console.log("Enter PIN");
//     }
// }

// class processPayment{
//     process(){
//         console.log("Processing payment");
//     }
// }

// class UPIPay{
//     scan: scanQr;
//     amount: enterAmount;
//     pin: enterPin;
//     process: processPayment;

//     constructor(){
//         this.scan=new scanQr();
//         this.amount=new enterAmount();
//         this.pin=new enterPin();
//         this.process=new processPayment();
//     }

//     makePayment(){
//         this.scan.QR_scan();
//         this.amount.amount();
//         this.pin.pin();
//         this.process.process();
//     }
// }

// const upi=new UPIPay();
// upi.makePayment();

// method by static functions

class scanQr{
    static QR_scan(){
        console.log("Scanning QR code");
    }
}

class enterAmount{
    static amount(){
        console.log("Enter amount");
    }
}

class enterPin{
    static pin(){
        console.log("Enter PIN");
    }
}

class processPayment{
    static process(){
        console.log("Processing payment");
    }
}

class UPIPay{
    

    makePayment(){
        scanQr.QR_scan();
        enterAmount.amount();
        enterPin.pin();
        processPayment.process();
    }
}

const upi=new UPIPay();
upi.makePayment();


// above two methods difference 

class Car{
    static seat:number=1
}
console.log(Car.seat);

class Car1{
    seat:number=1
}
const car1=new Car1();
console.log(car1.seat);