var a = 12;
var b = "Hello, World";
var c = true;
var d = [1, 2, 3, 4, 5];
var arr = [1, 2];
// object type
var e = { name: "Divya", age: 19 };
var user = {
    name: "Divyanjali",
    age: 20
};
var divya = {
    name: "priyanka",
    age: 20
};
var userId = 1234;
userId = "abcd";
console.log(userId);
var person1 = {
    name: "Divya",
    age: 19,
    getDetails: function () {
        return "Name is ".concat(this.name, " and age is ").concat(this.age);
    }
};
console.log(person1.getDetails());
console.log(a);
console.log(b);
console.log(c);
console.log(d);
console.log(user);
console.log(e.name);
console.log(arr[1]);
console.log(divya);
var product1 = {
    id: 101,
    name: "Mac",
    price: 2500
};
var product2 = {
    id: 102,
    name: "Windows",
    price: 1500
};
var company1 = {
    id: 1,
    name: "TechCorp",
    location: "Silicon Valley",
    products: [product1, product2]
};
console.log(company1["products"][0]);
var Divya = {
    name: "Divya",
    id: 1,
    score: 98
};
var Priyanka = {
    name: "Priyanka",
    id: 2,
    score: 95
};
// Scalability
// Maintainability
// Reliability
// Durability
function divide(a, b) {
    return a / b;
}
console.log(divide(10, 2));
// it is not durable bcz b can be 0
// we can improve durability by adding error handling
function safeDivide(a, b) {
    if (b === 0) {
        return "Error: Division by zero is not allowed.";
    }
    return a / b;
}
console.log(safeDivide(10, 0));
console.log(safeDivide(10, 2));
// class
var car = /** @class */ (function () {
    function car(seat, wheel, model, name) {
        // this refers to the class object
        this.seat = seat;
        this.wheel = wheel;
        this.model = model;
        this.name = name;
    }
    return car;
}());
var bmw = new car(5, 4, "M5", "BMW");
console.log(bmw.model);
var audi = new car(5, 4, "M3", "Audi");
console.log(audi.wheel);
