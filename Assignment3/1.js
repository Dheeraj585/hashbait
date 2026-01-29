const states = [
    "Andhra Pradesh", "Bihar", "Chhattisgarh", "Goa", "Gujarat", 
    "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", 
    "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", 
    "Nagaland", "Odisha", "Punjab", "Rajasthan", "Sikkim", 
    "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal"
];
const vowels = [ "A","E","I","O","U"];
const filtered = states.filter(states =>{
    const first = states.charAt(0).toUpperCase();
    return  !vowels.includes(first);
});
console.log(filtered);