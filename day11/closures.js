// JavaScript Closures

function createCounter() {
    let count = 0;

    return function () {
        count++;

        console.log("Counter:", count);
    };
}

// Create counters

const counter1 = createCounter();

counter1();
counter1();
counter1();

// Create another independent counter

const counter2 = createCounter();

counter2();
counter2();