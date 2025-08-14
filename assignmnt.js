// 1. Create variables for your name, age, and whether you're a student
let name = "Maha";
let age = 20;
let isStudent = true;

console.log("Name:", name);
console.log("Age:", age);
console.log("Is Student:", isStudent);

// 2. Make an array of your favorite subjects
let favoriteSubjects = ["Programming", "Math", "Web Development", "Mobile Development"];
console.log("Favorite Subjects:", favoriteSubjects);

// 3. Make an object with your personal details
let personalDetails = {
    name: "Maha",
    age: 20,
    isStudent: true,
    city: "Chowk Azam",
    degree: "BSCS"
};
console.log("Personal Details:", personalDetails);

// 4. Write a function to check if a number is even or odd
function checkEvenOdd(number) {
    if (number % 2 === 0) {
        return `${number} is Even`;
    } else {
        return `${number} is Odd`;
    }
}

console.log(checkEvenOdd(7));
console.log(checkEvenOdd(12));
