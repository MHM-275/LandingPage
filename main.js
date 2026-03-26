console.log("1")
console.log("Hello, World")

// Variables are defined by keyword "var"
// console.log(age)

// or
var salary;

salary = 30000;

console.log(salary)

// const is used to keep value unchangable

const height = 6;

console.log(height)

const nam = 'Ahmad';
const age = 30;
console.log(nam)

console.log(typeof nam)

const intro = (`My name is ${nam} and I am ${age} years old.`)

console.log(intro)

let x = 'apple,banana,orange,mango,melon';
console.log(x.split(','))

//Arrays

const fruits = ['apple','banana','mango','melon' ];
console.log(fruits[2])

fruits.push('guava','leeche')
console.log(fruits)

fruits.unshift('strwaberries')
console.log(fruits)

// We can verify an array by is Array() func

// Objects in JS

const person = {
  firstName: 'John',
  lastName: 'Doe',
  age: 30,
  hobbies: ['music', 'movies', 'sports'],
  address: {
    street: '50 Main St',
    city: 'Boston',
    state: 'MA'
  }
};

console.log(person.hobbies[1])  // Printed Movies in the Console
// Print City named Boston
console.log(person.address.city)  // Printed Movies in the Console

// 
const todos= [
{
id: 1,
text: 'Take out trash',
isCompleted: true
},
{
id: 2,
text: 'Meeting with boss' ,
isCompleted: true
},
{
id: 3,
text: 'Dentist appt',
isCompleted: false
}
]

console.log(todos)


// For Loop

for (let i = 0 ; i < 10 ; i++ ) {
    console.log(todos[i])
}

// For of looo
for (let todo of todos) {
    console.log(todo.isCompleted);
}

// While Loop
let g = 1;
while (g < 10) {
    console.log(g)
    g++;
}

// Operators 

const xx = 4;
if (xx === 10) {
console.log('x is 10');
} 
else if (xx > 10) {
 console.log('x is greater than 10');
 }
else {
console.log('x is less than 10');
}

// || : Represent OR operator , if one is true than result is true
// && : Represnt AND opearator , if any false result false

// ternary operator 
const f = 3
const col = f < 4 ? true : false
console.log(col)


const colour = 'red';

switch(colour) {
  case 'red':
    console.log('color is red');
    break;

  case 'blue':
    console.log('color is blue');
    break;

  default:
    console.log('color is NOT red or blue');
    break;
}