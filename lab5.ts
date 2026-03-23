// adapter

class OldPrinter{
    static printDocument(){
       console.log("Old Printer");
    }
}
class printAdapter{
    old:OldPrinter;  //object reference of old printer
    constructor(){
        this.old=new OldPrinter();
    } 
    printAdapter(){
        OldPrinter.printDocument(); // calling the method of old printer
    }
}
class NewPrinter{
    // old:OldPrinter;  //object reference of old printer
    // constructor(){
    //     this.old=new OldPrinter();
    // } 
    // we dont want this because static method can be called without creating object of the class. 
    // so we can directly call the static method of old printer without creating object of old printer.
    print(){
        console.log("New Printer");
        OldPrinter.printDocument(); // calling the method of old printer
    }
}

const m1=new NewPrinter();
m1.print()










