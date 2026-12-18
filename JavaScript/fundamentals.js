let productName = "Keyboard";
let price = 21.99;
let quantity = 5;

const calculateTotal = (price, quantity) => {
    return price * quantity;
};

console.log(`You purchases ${productName}'s for ${calculateTotal(price, quantity).toFixed(2)}`);
