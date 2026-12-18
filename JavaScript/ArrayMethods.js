const basket = [
    { id: 1, name: "Keyboard", price: 20.99, quantity: 4 },
    { id: 2, name: "Mouse", price: 15.99, quantity: 6 },
    { id: 3, name: "Monitor", price: 120.99, quantity: 4 },
];

const productNames = basket.map((product) => product.name); // "product" can be anything, its essentially a for loop using product as current item, appending product.name to productNames array

const expensiveProducts = basket.filter((product) => product.quantity > 4);

const product = basket.find((product) => product.id === 3);

const totalQuantity = basket.reduce((total, product) => {
    return total + product.quantity;
}, 0);

const subtotals = basket.map((product) => {
    return {
        name: product.name,
        subtotal: product.price * product.quantity,
    };
});

const MonetaryValue = basket.reduce((total, product) => {
    return total + product.price * product.quantity;
}, 0);

const productNameAndDiscount = basket.map((product) => ({
    name: product.name,
    discountedPrice: product.price * 0.9,
}));
