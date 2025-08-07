// Function to calculate average marks
function calculateAverage(marks) {
    let total = 0;
    for (let mark of marks) {
        total += mark;
    }
    return total / marks.length;
}
// Function to assign grade based on average
function assignGrade(average) {
    if (average >= 90) {
        return "A";
    } else if (average >= 80) {
        return "B";
    } else if (average >= 70) {
        return "C";
    } else if (average >= 60) {
        return "D";
    } else {
        return "F";
    }
}
// Function to print student result
function printStudentResult(student) {
    const average = calculateAverage(student.marks);
    const grade = assignGrade(average);
    console.log(`Name: ${student.name}`);
    console.log(`Average Marks: ${average.toFixed(2)}`);
    console.log(`Grade: ${grade}`);
}
// Sample students
const students = [{
        name: "Mujeeb",
        marks: [85, 90, 78, 92, 88]
    },
    {
        name: "Nithin",
        marks: [65, 70, 60, 58, 72]
    },
    {
        name: "Likith",
        marks: [95, 98, 94, 92, 90]
    }
];
// Loop through each student and print their result
for (let student of students) {
    console.log("------------------------");
    printStudentResult(student);
}