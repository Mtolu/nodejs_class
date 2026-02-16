// Primitive Types
// String
let name = "John Doe"; //Textual data (enclosed in quotes or backticks)
// Number
let age = 30; // Numeric data (integers and floatinb-point numbers)
// Boolean
let isStudent = false; // true or false values
// Undefined 
let address; // Variable declared but not assigned a value
// Null
let phoneNumber = null; // Represents the intentional absence of any object value (You are telling JS that this thing is empty)
// BigInt
let bigNumber = 9007199254741991n; // For integers large than 2^53 - 1(For very large numbers beyond the normal Number limit)
//Symbol
let uniqueId = Symbol("id"); // Used to create unique  identifiers for object properties

// Non Primitive Type
// Array
let Scores = [32, 2,4,5, "this is astring", true, null]; // ordered collection of values (can hold mutiple data types)
// Object
let person = {
    firstName: "James",
    lastName: "Smith",
    age: 30,
    isEmployed: true,
    hobbies: ["reading", "traveling", "swimming"]
}
let myName = 65.4; //58; //true; // "Olumide Elijah";
let result = typeof myName;
console.log(result);