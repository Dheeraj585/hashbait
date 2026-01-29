const students = [
    { 
        name: "student1", 
        scores: [44, 56, 87, 97, 37] 
    },
    { 
        name: "student2", 
        scores: [44, 56, 87, 97, 37] 
    },
    { 
        name: "student3", 
        scores: [44, 56, 87, 97, 37] 
    }
];


const output = students.map(item => {
    let sum = 0;
    
    
    for (let score of item.scores) {
        sum += score;
    }
    
    let avg = sum / item.scores.length;

    return {
        name: item.name,
        average: Math.floor(avg)
    };
});

console.log(output);