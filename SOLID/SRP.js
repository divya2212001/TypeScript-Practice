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
var scanQr = /** @class */ (function () {
    function scanQr() {
    }
    scanQr.QR_scan = function () {
        console.log("Scanning QR code");
    };
    return scanQr;
}());
var enterAmount = /** @class */ (function () {
    function enterAmount() {
    }
    enterAmount.amount = function () {
        console.log("Enter amount");
    };
    return enterAmount;
}());
var enterPin = /** @class */ (function () {
    function enterPin() {
    }
    enterPin.pin = function () {
        console.log("Enter PIN");
    };
    return enterPin;
}());
var processPayment = /** @class */ (function () {
    function processPayment() {
    }
    processPayment.process = function () {
        console.log("Processing payment");
    };
    return processPayment;
}());
var UPIPay = /** @class */ (function () {
    function UPIPay() {
    }
    UPIPay.prototype.makePayment = function () {
        scanQr.QR_scan();
        enterAmount.amount();
        enterPin.pin();
        processPayment.process();
    };
    return UPIPay;
}());
var upi = new UPIPay();
upi.makePayment();
// above two methods difference 
var Car = /** @class */ (function () {
    function Car() {
    }
    Car.seat = 1;
    return Car;
}());
console.log(Car.seat);
var Car1 = /** @class */ (function () {
    function Car1() {
        this.seat = 1;
    }
    return Car1;
}());
var car1 = new Car1();
console.log(car1.seat);
