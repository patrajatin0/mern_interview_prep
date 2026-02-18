// Create an array of 5 numbers and find the length of the array.

const naturalNumber = [1, 2, 3, 4, 5]
let length = naturalNumber.length
console.log(length);

// Access the first and last element of a given array.
let firstNumber = naturalNumber.at(0)
let lastNumber = naturalNumber[naturalNumber.length - 1]
console.log(firstNumber);
console.log(lastNumber);

// Add a new element at the end of an array.

let addElementEnd = naturalNumber.push(6)
console.log(addElementEnd);
// Remove the last element from an array.
let removeElementEnd = naturalNumber.pop()
console.log(removeElementEnd);
// Add a new element at the beginning of an array.
let addElementStart = naturalNumber.unshift("banana")
console.log(addElementStart);
console.log(naturalNumber);
// Remove the first element from an array.
let removeElementFirst = naturalNumber.shift()
console.log(removeElementFirst);
console.log(naturalNumber);
// Find the index of a specific element in an array.
let indexElement = naturalNumber.indexOf(3)
console.log(indexElement);
// Check if a certain value exists in an array.
let existsValue = naturalNumber.includes(7)
console.log(existsValue);

if (naturalNumber.includes(8) === false) {
    console.log("Number is not exits");

} else {
    console.log("Number is exits");

}

// Combine two arrays into one array.
const frutes = ["banana", "Apple", "Orange"]
const vegitable = ["CurlyFolwer", "Cabage", "Lady Finger"]

const greens = frutes.concat(vegitable)
console.log(greens);

// Make a copy of an array without modifying the original.
const copyGreens = greens.slice()
console.log(copyGreens);
copyGreens.push('pomogranets')
console.log(copyGreens);
console.log(greens);

// Reverse the order of elements in an array.
const reversOrder = greens.reverse()
console.log(reversOrder);

// Sort an array of numbers in ascending order.

const countNumbers = [2, 6, 4, 8, 3, 9, 1, 23, 45, 13, 18]
countNumbers.sort()
console.log(countNumbers);
countNumbers.sort((a, b) => b - a)
console.log(countNumbers);

// Sort an array of strings in alphabetical order.
const alphabets = ["cartoon", "affecting", "google", "zumbies", "six"]
alphabets.sort()
console.log(alphabets);


// Remove elements from a specific index using a method.

const familyList = ["Jatin", "Mokshit", "Varshini", "Biswanath", "Jashmin", "Kishore", "Kamal", "Tulashi", "Somanath", "runi"]

const removefamiles = familyList.slice(1, 4)

console.log(removefamiles);

// Extract a portion of an array without modifying the original.

const bagList = ["hp", "skybag", "aristocraft", "americanturist", "pumma", "nike"]

const extractList = bagList.slice(2, 5)
console.log(extractList);
console.log(bagList);

// Convert an array into a string with commas.

const colthes = ["trouser", "zens", "t-shirt", "shirt"]
const convertStrings = colthes.join("-")
console.log(convertStrings);

// Convert a string into an array of words.
let words = "my name is jatin"
let createWord = words.split(" ")
console.log(createWord);
// Create a new array where each number is doubled from the original.

const numbersCount = [1, 2, 3, 4, 5, 6, 7, 8, 9]
const doubleNumbers = numbersCount.map((num) => (num * 2))
console.log(doubleNumbers);

// Filter out numbers greater than 10 from an array.

const originalNumber = [1, 2, 34, 56, 2, 4, , 6, 76, 8, 9, 10, 12, 0]
const filterNumber = originalNumber.filter((num) => (num >= 10))
console.log(filterNumber);
// Find the sum of all numbers in an array.
const addAll = originalNumber.reduce((accumulater, currentValue) => (accumulater + currentValue))
console.log(addAll);


























