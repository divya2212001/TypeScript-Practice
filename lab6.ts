abstract class paymentTemplate {
    abstract scanQr():void;
    abstract enterAmount():void;
    abstract enterPin():void;
    abstract processPayment():void;
    abstract paymentStatus():void;
    makePayment(){
        this.scanQr();
        this.enterAmount();
        this.enterPin();
        this.processPayment();
        this.paymentStatus();
    }
}