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
var paymentTemplate = /** @class */ (function () {
    function paymentTemplate() {
    }
    paymentTemplate.prototype.makePayment = function () {
        this.scanQr();
        this.enterAmount();
        this.enterPin();
        this.processPayment();
        this.paymentStatus();
    };
    return paymentTemplate;
}());
var QRPayment = /** @class */ (function (_super) {
    __extends(QRPayment, _super);
    function QRPayment() {
        return _super !== null && _super.apply(this, arguments) || this;
    }
    QRPayment.prototype.scanQr = function () {
        console.log("Scanning QR code");
    };
    QRPayment.prototype.enterAmount = function () {
        console.log("Enter amount");
    };
    QRPayment.prototype.enterPin = function () {
        console.log("Enter PIN");
    };
    QRPayment.prototype.processPayment = function () {
        console.log("Processing payment");
    };
    QRPayment.prototype.paymentStatus = function () {
        console.log("Payment successful!");
    };
    return QRPayment;
}(paymentTemplate));
var qr = new QRPayment();
qr.makePayment();
