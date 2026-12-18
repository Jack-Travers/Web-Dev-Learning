async function getUsers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    if (!response.ok) {
        throw new Error(`HTTP error: ${response.status}`);
    }
    return response.json();
}

async function main() {
    try {
        const fetchResponse = await getUsers();
        const simpleData = fetchResponse.map((user) => ({
            name: user.name,
            email: user.email,
        }));
        console.log(simpleData);
    } catch (error) {
        console.log(error.message);
    }
}

main();
