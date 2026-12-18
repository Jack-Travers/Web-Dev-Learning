const basket = [
    { id: 1, name: "Keyboard", price: 20.99, quantity: 4 },
    { id: 2, name: "Mouse", price: 15.99, quantity: 6 },
    { id: 3, name: "Monitor", price: 120.99, quantity: 4 },
];

const { name, price, quantity } = basket[0];

const newBasket = [...basket, { id: 4, name: "Headphones", price: 49.99, quantity: 2 }];

const updatedProduct = {
    ...basket[0],
    quantity: 10,
};

const newBasketTwo = basket.map((product) => ({ ...product, quantity: product.quantity + 1 }));

console.log(newBasketTwo);
