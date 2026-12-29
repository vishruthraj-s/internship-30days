const fs = require("fs/promises");

async function main() {
    const notes = JSON.parse(
        await fs.readFile("notes.json", "utf8")
    );

    notes.push({
        id: Date.now(),
        text: "Learn Node.js"
    });

    await fs.writeFile(
        "notes.json",
        JSON.stringify(notes, null, 2)
    );

    console.log("Updated Notes:");
    console.log(notes);
}

main();