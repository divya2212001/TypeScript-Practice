class Database{
    private static database:Database;
    private constructor(){}

    static getInstance():Database{
        if (Database.database===undefined || !Database.database){
            Database.database=new Database();
        }
        return Database.database;
    }

    read():void{
        console.log("Reading data from database");
    }

    write():void{
        console.log("Writing data to database");
    }

}
// const c1=new database();
// c1.read();
// c1.write();

// if constructor is private then we cannot create object of that class outside the class. 
// So we cannot access the methods of that class. Hence we cannot read or write data from database.




// let c1=new Car();
// console.log(c1.seat); // Error: Property 'seat' is static and only accessible through the class 'Car'.
// console.log(Car.seat); // Accessing static property without creating object of class Car

// console.log(Car.seat===Car.seat) // true because static properties are shared among all instances of the class.

// 1.private constructor is used to restrict the instantiation of a class and to create a singleton class.
// 2.object reference (private,static) is used to access the members of the class without creating an object of the class.
// 3. get method  is used to access the private members of the class and set method is used to modify the private members of the class.
// 4. add checklisst for singleton class:
    // 1. private constructor
    // 2. static method to get the instance of the class
    // 3. static variable to hold the instance of the class
    // 4. check if the instance is already created or not before creating a new instance.
// 5. create and return object of the class in the static method.


class whatsapp{
    send(msg:string){
        console.log("Whatsapp: ",msg)
    }
}
class slack{
    send(msg:string){
        console.log("Slack: ",msg)
    }
}
class Factory{
    static createObject(type:string){
        if(type==="whatsapp"){
            const w=new whatsapp();
            return w
        }
        if(type==="slack"){
            const s=new slack();
            return s
        }
    }
}

class NotoficationService{
    sendNotification(msg:string,type:string){
        const obj=Factory.createObject(type);
        

    }
}

