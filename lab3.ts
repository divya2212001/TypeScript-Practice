// Encapuslation

class Adhar{
    private adharNumber: number=10001;
    public name:string="John Doe";
    protected address:string="123 Main St";
    getAdharNumber():number{
        return this.adharNumber;
    }
    setAdharNumber(num:number):void{
        this.adharNumber=num;
    }
}

// class car implements Adhar{
//     console.log(this.adharNumber); // Error: Property 'adharNumber' is private and only accessible within class 'Adhar'.
//     console.log(this.name); // Accessible due to public modifier
//     console.log(this.address); // Error: Property 'address' is protected and only accessible within class 'Adhar' and its subclasses.
// }


class Person extends Adhar{
    showInfo():void{
        console.log(this.name); // Accessible due to public modifier
        // console.log(this.adharNumber); // Error: Property 'adharNumber' is private and only accessible within class 'Adhar'.        
        console.log(this.address); // Accessible due to protected modifier
    }
}
let p1=new Person();
console.log(p1.name); // Accessible
// console.log(p1.adharNumber); // Error: Property 'adharNumber' is private and only accessible within class 'Adhar'.
// console.log(p1.address); // Error: Property 'address' is protected and only accessible within class 'Adhar' and its subclasses.

