const studentName = "Vishruth";
const department = "CSE";
const marks = 95;
const college = "Panimalar Engineering College";

console.log(`
===== STUDENT REPORT =====

Name: ${studentName}
Department: ${department}
College: ${college}
Marks: ${marks}

Result: ${marks >= 50 ? "PASS" : "FAIL"}
==========================
`);

console.log(`Next Semester Marks Target: ${marks + 5}`);