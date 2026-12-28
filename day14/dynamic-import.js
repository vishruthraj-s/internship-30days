// Dynamic Import

console.log("Application Started");

async function loadGreeting() {

    // Load module dynamically
    const greetingModule = await import("./modules/greeting.js");

    // Use imported functions
    console.log(greetingModule.greet("Vishruth"));

    console.log(greetingModule.goodbye("Vishruth"));
}

loadGreeting();

console.log("Loading module...");