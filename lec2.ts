
class Calculator{
    sum(a:number,b:number):number;
    sum(a:number,b:number,c:number):number;
    sum(a:string,b:string):string;
    sum(a:number|string, b:number|string, c?: number){
        if (typeof(a) === 'number' && typeof(b) === 'number') {
            if (typeof(c) === 'number') {
                return a + b + c;
            }
            return a + b;
        }
        return String(a)+String(b);
    }
}

