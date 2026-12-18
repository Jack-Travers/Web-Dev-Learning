function average(...numbers) {
    const total = numbers.reduce((total, number) => {
        return total + number;
    }, 0);
    return total / numbers.length;
}

// In the reduce, total is the accumulator which starts at 0 and then stores the result returned by the previous iteration
// Number is the current element in the array
// Its essentially the same as using a for loop

const { id, ...details } = basket[0];

function getProductName(id) {
    const product = basket.find((product) => product.id === id);
    return product?.name ?? "Product Not Found";
}
