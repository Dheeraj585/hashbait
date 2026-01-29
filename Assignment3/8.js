function sum (num){
    
    while(num > 9){
        let total =0;
        while(num > 0){
            let x = num%10;
            total += x;
            num =Math.floor( num/10);
        }
        num = total;
        
        
    }
    return num; 
}
let number = 456;
console.log(sum(number));