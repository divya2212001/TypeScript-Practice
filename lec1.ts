class Vehicle{
    seatingCapacity:number;
    constructor(seatingCapacity:number){
        this.seatingCapacity=seatingCapacity
    }
    accelerate(){
        console.log("running....")
    }
}

class Toyoto extends Vehicle{
    sunroof:boolean;
    constructor(sunroof:boolean,capacity:number){
        super(capacity)
        this.sunroof=sunroof
    }
}
class Nano extends Vehicle{};
const car1=new Toyoto(true,4)
console.log(car1)
car1.accelerate