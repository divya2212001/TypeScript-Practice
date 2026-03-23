// Encapuslation
var __extends = (this && this.__extends) || (function () {
    var extendStatics = function (d, b) {
        extendStatics = Object.setPrototypeOf ||
            ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
            function (d, b) { for (var p in b) if (Object.prototype.hasOwnProperty.call(b, p)) d[p] = b[p]; };
        return extendStatics(d, b);
    };
    return function (d, b) {
        if (typeof b !== "function" && b !== null)
            throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
        extendStatics(d, b);
        function __() { this.constructor = d; }
        d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
    };
})();
var Adhar = /** @class */ (function () {
    function Adhar() {
        this.adharNumber = 10001;
        this.name = "John Doe";
        this.address = "123 Main St";
    }
    Adhar.prototype.getAdharNumber = function () {
        return this.adharNumber;
    };
    Adhar.prototype.setAdharNumber = function (num) {
        this.adharNumber = num;
    };
    return Adhar;
}());
// class car implements Adhar{
//     console.log(this.adharNumber); // Error: Property 'adharNumber' is private and only accessible within class 'Adhar'.
//     console.log(this.name); // Accessible due to public modifier
//     console.log(this.address); // Error: Property 'address' is protected and only accessible within class 'Adhar' and its subclasses.
// }
var Person = /** @class */ (function (_super) {
    __extends(Person, _super);
    function Person() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    Person.prototype.showInfo = function () {
        console.log(this.name); // Accessible due to public modifier
        // console.log(this.adharNumber); // Error: Property 'adharNumber' is private and only accessible within class 'Adhar'.        
        console.log(this.address); // Accessible due to protected modifier
    };
    return Person;
}(Adhar));
var p1 = new Person();
console.log(p1.name); // Accessible
// console.log(p1.adharNumber); // Error: Property 'adharNumber' is private and only accessible within class 'Adhar'.
// console.log(p1.address); // Error: Property 'address' is protected and only accessible within class 'Adhar' and its subclasses.
