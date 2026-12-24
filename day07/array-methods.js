let subjects = ["HTML", "CSS", "JavaScript"];

console.log("Original:", subjects);

subjects.push("React");
console.log("After push:", subjects);

subjects.pop();
console.log("After pop:", subjects);

subjects.unshift("Programming");
console.log("After unshift:", subjects);

subjects.shift();
console.log("After shift:", subjects);

console.log("Final Array:", subjects);