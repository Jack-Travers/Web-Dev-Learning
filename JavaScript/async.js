const getProducts = () => {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve([
                { id: 1, name: "Keyboard", price: 20.99, quantity: 4 },
                { id: 2, name: "Mouse", price: 15.99, quantity: 6 },
                { id: 3, name: "Monitor", price: 120.99, quantity: 4 },
            ]);
        }, 2000);
    });
};

async function main() {
    console.log("Fetching products...");
    console.log(await getProducts());
}

main();
