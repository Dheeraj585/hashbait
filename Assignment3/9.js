const para = "this is my    paragraph";
const words = para.trim().split(/\s+/);

if(para.trim().length == 0){
    console.log("0");
}
console.log(words.length);