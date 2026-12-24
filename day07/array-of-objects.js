const products = [
    { id: 1, name: "Laptop", price: 40000 },
    { id: 2, name: "Mouse", price: 500 },
    { id: 3, name: "Keyboard", price: 1200 },
    { id: 4, name: "Monitor", price: 10000 }
];

console.log("All Products:");

products.forEach(product => {
    console.log(product.name, "-", product.price);
});

const expensiveProducts = products.filter(product => product.price > 5000);

console.log("Expensive Products:", expensiveProducts);

const productNames = products.map(product => product.name);

console.log("Product Names:", productNames);

const selectedProduct = products.find(product => product.id === 2);

console.log("Selected Product:", selectedProduct);