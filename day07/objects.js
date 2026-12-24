const laptop = {
    brand: "Lenovo",
    processor: "Intel i5",
    ram: "8GB",
    storage: "512GB SSD"
};

console.log("Laptop Details:", laptop);

console.log("Brand:", laptop.brand);
console.log("Processor:", laptop["processor"]);

laptop.ram = "16GB";

laptop.price = 40000;

console.log("Updated Laptop:", laptop);

delete laptop.storage;

console.log("Final Laptop:", laptop);