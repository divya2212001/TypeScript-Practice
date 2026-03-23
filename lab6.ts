// Template method pattern example in TypeScript

/* Template method pattern is a behavioral design pattern that defines the skeleton of an algorithm in a method, 
 This pattern promotes code reuse and helps to avoid code duplication by providing a common structure for similar 
 algorithms while allowing flexibility in the implementation of specific steps.*/


abstract class paymentTemplate {
    abstract scanQr():void;
    abstract enterAmount():void;
    abstract enterPin():void;
    abstract processPayment():void;
    abstract paymentStatus():void;
    // for sequence of steps we use method makePayment() which will call all the steps in sequence.
    makePayment(){
        this.scanQr();
        this.enterAmount();
        this.enterPin();
        this.processPayment();
        this.paymentStatus();
    }
}

class QRPayment extends paymentTemplate{
    scanQr(): void {
        console.log("Scanning QR code");
    }
    enterAmount(): void {
        console.log("Enter amount");
    }
    enterPin(): void {
        console.log("Enter PIN");
    }
    processPayment(): void {
        console.log("Processing payment");
    }
    paymentStatus(): void {
        console.log("Payment successful!");
    }

}
const qr=new QRPayment();
qr.makePayment();


// Strategy pattern example in TypeScript

/* Strategy pattern is a behavioral design pattern that enables selecting an algorithm's behavior at runtime. 
 It defines a family of algorithms, encapsulates each one, and makes them interchangeable. 
 This pattern allows the algorithm to vary independently from clients that use it.*/
 
interface PaymentStrategy {
    pay(amount: number): void;
}

