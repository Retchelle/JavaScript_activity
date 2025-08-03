// Starter data
const students = [
  { name: "Anna", grade: 92 },
  { name: "Ben", grade: 78 },
  { name: "Clara", grade: 88 },
  { name: "David", grade: 84 },
  { name: "Ella" } // no grade, should use default
];

// Start coding here...

// Function using destructuring and default parameter
function displayStudent({ name, grade = 0 }) {
  return `${name} (${grade})`;
}

// 1. Original names
const originalNames = students.map(s => s.name).join(" ");
const originalNamesElement = document.getElementById("originalNames");
originalNamesElement.textContent = originalNames;
originalNamesElement.style.color = "blue";
originalNamesElement.style.fontSize = "1.5rem";

// 2. Uppercase names
const upperNames = students.map(s => s.name.toUpperCase()).join(" ");
const upperNamesElement = document.getElementById("upperNames");
upperNamesElement.textContent = upperNames;
upperNamesElement.style.color = "green";
upperNamesElement.style.fontSize = "1.5rem";

// 3. Filter students with grade ≥ 85
const topStudents = students.filter(({ grade = 0 }) => grade >= 85);
const topNames = topStudents.map(s => s.name).join(" ");
const highGradesElement = document.getElementById("highGrades");
highGradesElement.textContent = topNames;
highGradesElement.style.color = "purple";
highGradesElement.style.fontSize = "1.5rem";

// 4. Average grade calculation
const total = students.reduce((sum, { grade = 0 }) => sum + grade, 0);
const avg = (total / students.length).toFixed(2);
const averageGradeElement = document.getElementById("averageGrade");
averageGradeElement.textContent = avg;
averageGradeElement.style.color = "red";
averageGradeElement.style.fontSize = "1.5rem";
