// Challenge 1: Personal Information
// Create variables to store your personal information and display them in a formatted string.

const fullName = "Godstime Sunday";
let age = 20;
const favoriteProgrammingLanguage = "JavaScript";
let isStudent = true;
let currentYear = new Date().getFullYear();

const introduction = `Hi, my name is ${fullName}. I am ${age} years old.
  My favorite programming language is ${favoriteProgrammingLanguage}.
  Student status: ${isStudent}.
  Current year: ${currentYear}.`;

console.log(introduction);
