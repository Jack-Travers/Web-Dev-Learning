const basket = [
    { id: 1, name: "Keyboard", price: 20.99, quantity: 4 },
    { id: 2, name: "Mouse", price: 15.99, quantity: 6 },
    { id: 3, name: "Monitor", price: 120.99, quantity: 4 },
];

function basketTotal(basket) {
    let total = 0;
    for (const product of basket) {
        total += product.price * product.quantity;
    }
    return total;
}

console.log(`Basket Total: ${basketTotal(basket).toFixed(2)}`);
