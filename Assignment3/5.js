function correctfn(sentence,wrong,correct){
    let updatedSentence = sentence.replace(wrong,correct);
    return updatedSentence;
}
let orgText = "this is my sentence.";
let newtext = correctfn(orgText, "sentence", "Home");
console.log(newtext);