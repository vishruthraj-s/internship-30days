// JavaScript some() and every()

const marks = [75, 85, 90, 65, 95];

// Check if at least one student scored above 90
const hasTopper = marks.some((mark) => {
    return mark > 90;
});

console.log("Has Topper:", hasTopper);


// Check if all students passed
const allPassed = marks.every((mark) => {
    return mark >= 50;
});

console.log("All Passed:", allPassed);


// Check if at least one student failed
const hasFailed = marks.some((mark) => {
    return mark < 50;
});

console.log("Has Failed:", hasFailed);


// Check if all students scored above 60
const allAbove60 = marks.every((mark) => {
    return mark > 60;
});

console.log("All Above 60:", allAbove60);