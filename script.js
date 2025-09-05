// Welcome to the JavaScript Editor!
// Write your JavaScript code here and see it execute

function greetUser(name) {
  return `Hello, ${name}! Welcome to the JavaScript playground.`;
}

// Example: Working with arrays and objects
const users = [
  { id: 1, name: 'Alice', role: 'developer' },
  { id: 2, name: 'Bob', role: 'designer' },
  { id: 3, name: 'Charlie', role: 'manager' },
  { id: 4, name: 'Mungar', role: 'Director' }
];

// Filter developers
const developers = users.filter(user => user.role === 'developer');
console.log('Developers:', developers);

// Display greeting
const greeting = greetUser('Developer');
console.log(greeting);