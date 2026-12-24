const skills = [
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js"
];

console.log("Using forEach:");

skills.forEach((skill, index) => {
    console.log(index + 1, skill);
});

console.log("Using for...of:");

for (const skill of skills) {
    console.log("I am learning " + skill);
}