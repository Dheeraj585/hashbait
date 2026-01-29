let str = "this is My 1st sentence."
const vowels = 'aeiou';
let vCount=0 ;
let cCount=0;
str = str.toLocaleLowerCase()
for(let char of str){
    
    if(char >= 'a' || char <= 'z'){
        if(vowels.includes(char)){
            vCount ++;
        }else{
            cCount++;
        }
    }
}
console.log("vowels = "+ vCount);
console.log("consonants = "+ cCount);