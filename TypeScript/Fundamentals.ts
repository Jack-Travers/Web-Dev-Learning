function calculateTotal(price: number, quantity: number): number {
    return price * quantity;
}

function greetUser(name: string): string {
    return `Hello, ${name}`;
}

function isAdult(age: number): boolean {
    return age >= 18;
}

console.log(calculateTotal(10, 10));

console.log(greetUser("Jack"));

console.log(isAdult(19));
