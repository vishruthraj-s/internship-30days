const marks = [45, 80, 65, 90, 35, 75];

// Check whether 90 exists
console.log("Has 90:", marks.includes(90));

// Find the first mark above 70
const firstHighMark = marks.find(mark => mark > 70);
console.log("First high mark:", firstHighMark);

// Add 5 bonus marks to everyone
const bonusMarks = marks.map(mark => mark + 5);
console.log("Bonus Marks:", bonusMarks);

// Find students who scored 70 or above
const passedStudents = marks.filter(mark => mark >= 70);
console.log("Passed Marks:", passedStudents);