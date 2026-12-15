// Practice creating, throwing, and catching a custom error.
class InvalidUserIdError extends Error {
    constructor(id) {
        super(`Expected an integer from 1 to 10. Received: ${id}`);
        this.name = "InvalidUserIdError";
    }
}

function getUserUrl(id) {
    if (!Number.isInteger(id) || id < 1 || id > 10) {
        throw new InvalidUserIdError(id);
    }

    return `https://jsonplaceholder.typicode.com/users/${id}`;
}

// Try adding 1, 10, and 2.5. Predict which ones will throw.
for (const id of [3, 0, 11, 5]) {
    try {
        console.log(getUserUrl(id));
    } catch (error) {
        // Handle invalid IDs and let unexpected errors surface.
        if (!(error instanceof InvalidUserIdError)) {
            throw error;
        }

        console.log(error.name, error.message);
    }
}
