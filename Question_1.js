const students = [
  { id: 1, name: 'Sachin', marks: 85, attendance: 92 },
  { id: 2, name: 'Komal', marks: 38, attendance: 76 },
  { id: 3, name: 'Anmol', marks: 67, attendance: 81 },
  { id: 4, name: 'Simran', marks: 91, attendance: 88 },
  { id: 5, name: 'Raj', marks: 45, attendance: 60 },
  { id: 6, name: 'Neha', marks: 29, attendance: 95 }
];

// Passed Students
const passedStudents = students.filter(student => student.marks >= 40);

// Student Report with Grades
const studentReport = students.map(student => {
  let grade;

  if (student.marks >= 80) {
    grade = 'A';
  } else if (student.marks >= 60) {
    grade = 'B';
  } else if (student.marks >= 40) {
    grade = 'C';
  } else {
    grade = 'F';
  }

  return {
    name: student.name,
    marks: student.marks,
    attendance: student.attendance,
    grade
  };
});

// Average Marks
const averageMarks =
  students.reduce((sum, student) => sum + student.marks, 0) /
  students.length;

// Topper
const topper = students.reduce((top, student) =>
  student.marks > top.marks ? student : top
);

console.log("===== PASSED STUDENTS =====");
passedStudents.forEach(student => {
  console.log(`${student.name} - ${student.marks}`);
});

console.log("\n===== STUDENT REPORT =====");
studentReport.forEach(student => {
  console.log(
    `Name: ${student.name}, Marks: ${student.marks}, Attendance: ${student.attendance}%, Grade: ${student.grade}`
  );
});

console.log(`\nAverage Marks: ${averageMarks.toFixed(2)}`);
console.log(`Topper: ${topper.name} (${topper.marks} Marks)`);