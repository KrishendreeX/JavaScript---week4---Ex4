// TODO: Create a function that validates user input
const validateUserInput = (input) => {
    if (typeof input !== "string") {
        throw new TypeError("Input must be a string");
    }
    
    return true; 
};

console.log(validateUserInput("Hello World")); 

try {
    validateUserInput(42); 
} catch (error) {
    console.log(`Caught Expected Error: ${error.message}`);
}

// TODO: Create a function that demonstrates multiple error types
const demonstrateError = () => {
    
    try {
        console.log(nonExistingVariable); 
    } catch (error) {
        console.log("Caught a ReferenceError:", error.message);
    }
};

demonstrateError();


// TODO: Create a collection of helper functions for string manipulation
const helperfunction = {
    capitalise: (str) => {
        if (typeof str !== "string") {
            throw new TypeError("Input must be a string");
        }
        return str.charAt(0).toUpperCase() + str.slice(1);
    },
    reverseString: (str) => {
        if (typeof str !== "string") {
            throw new TypeError("Input must be a string");
        }
        return str.split("").reverse().join("");
    } 
}; 

console.log("--- Success Tests ---");
console.log(helperfunction.capitalise("hello"));      // Output: "Hello"
console.log(helperfunction.reverseString("coding"));  // Output: "gnidoc"
console.log("\n");

console.log("--- Error Tests ---");
try {
    helperfunction.capitalise(12345); 
} catch (error) {
    console.log(`Caught Expected Error: ${error.message}`);
}

// TODO: Create helper functions for array operations
const arrayHelperfunction = { 
    sum: (arr) => {

        if (!Array.isArray(arr)) {
            throw new TypeError("Input must be an array");
        }
        return arr.reduce((acc, val) => acc + val, 0);
    },

    average: (arr) => {
        if (!Array.isArray(arr)) {
            throw new TypeError("Input must be an array");
        }
        if (arr.length === 0) return 0; 
        
        return arr.reduce((acc, val) => acc + val, 0) / arr.length;
    } 
};

console.log("--- Success Tests ---");
console.log(arrayHelperfunction.sum([1, 2, 3, 4]));       // Output: 10
console.log(arrayHelperfunction.average([10, 20, 30]));   // Output: 20
console.log("\n");

console.log("--- Error Test ---");
try {
    arrayHelperfunction.sum("not an array"); 
} catch (error) {
    console.log(`Caught Expected Error: ${error.message}`);
}
