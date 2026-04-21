let students=[];

students.push({
    name: "Koushik",
    marks:[80,75,95]
});

students.push({
    name: "Ramya",
    marks:[60,78,92]
});

students.push({
    name: "Jhon",
    marks:[64,82,78]
});

students.push({
    name: "Aish",
    marks:[73,62,97]
});

function avg(marks){
    let total =0;
    for(let i=0; i<marks.length; i++){
        total+= marks[i];
    }
    return total/marks.length;
}

for(let i =0; i<students.length; i++){
    let Avg= avg(students[i].marks);

    console.log("Name:", students[i].name);
    console.log("Marks:", students[i].marks);
    console.log("Average:", Avg);
    console.log("-------");
}