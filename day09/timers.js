console.log("Program Started");

// setTimeout
setTimeout(() => {
    console.log("Message after 3 seconds");
}, 3000);

// setInterval
let count = 0;

const interval = setInterval(() => {
    count++;

    console.log("Counter:", count);

    if (count === 5) {
        clearInterval(interval);
        console.log("Counter stopped!");
    }
}, 1000);

console.log("Program Running...");