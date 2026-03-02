let students = [
    { id: 1, name: "Nguyen Văn A", score: 8.5, gender: "Nam" },
    { id: 2, name: "Trân Thi B", score: 4.2, gender: "Nữ" },
    { id: 3, name: "Lê Văn C", score: 9.0, gender: "Nam" },
    { id: 4, name: "Phạm Thị D", score: 5.5, gender: "Nữ" },
    { id: 5, name: "Hoang Văn E", score: 3.8, gender: "Nam" }
];

function filterAndSortFemaleStudents(list) {
    let femaleStudents = [];
    for (let i = 0; i < list.length; i++) {
        if (list[i].gender === "Nữ") {
            femaleStudents.push(list[i]);
        }
    }

    for (let i = 0; i < femaleStudents.length - 1; i++) {
        for (let j = i + 1; j < femaleStudents.length; j++) {
            if (femaleStudents[i].score < femaleStudents[j].score) {
                let temp = femaleStudents[i];
                femaleStudents[i] = femaleStudents[j];
                femaleStudents[j] = temp;
            }
        }
    }
    return femaleStudents;
}

function getPassedStudentNames(list) {
    let passedNames = [];
    for (let i = 0; i < list.length; i++) {
        if (list[i].score >= 5.0) {
            passedNames.push(list[i].name);
        }
    }
    return passedNames;
}

function averageMaleScore(list) {
    let totalScore = 0;
    let count = 0;
    for (let i = 0; i < list.length; i++) {
        if (list[i].gender === "Nam") {
            totalScore += list[i].score;
            count++;
        }
    }
    if (count === 0) return 0;
    return totalScore / count;
}

console.log(filterAndSortFemaleStudents(students));
console.log(getPassedStudentNames(students));
console.log(averageMaleScore(students));