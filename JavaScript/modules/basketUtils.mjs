export const calculateTotal = (basket) => {
    return basket.reduce((accumalator, product) => {
        return accumalator + product.price * product.quantity;
    }, 0);
};

export const getProduct = (basket, id) => {
    const product = basket.find((product) => product.id === id);
    return product?.name ?? "Product not found";
};

export const getProductNames = (basket) => {
    const productNames = basket.map((product) => product.name);
    return productNames;
};
