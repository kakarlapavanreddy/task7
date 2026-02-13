alert();

// JavaScript Practice Tasks

// SECTION 1 – Date Object Tasks

// TASK 1 – Custom Digital Clock
// Create a live digital clock using:
// - new Date()
// - getHours()
// - getMinutes()
// - getSeconds()
// - setInterval()
// Format:
// Current Time: 14 : 05 : 09
// (Add leading zero if value < 10)

function digitalClock() {
  let now = new Date();

  let h = now.getHours();
  let m = now.getMinutes();
  let s = now.getSeconds();

  h = h < 10 ? "0" + h : h;
  m = m < 10 ? "0" + m : m;
  s = s < 10 ? "0" + s : s;

  console.log(`Current Time: ${h} : ${m} : ${s}`);
}

setInterval(digitalClock, 1000);

// TASK 2 – Find Current Day Name
// Use getDay()
// Array:
// ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
// Print:
// Today is Friday

let days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

let today = new Date();
let dayName = days[today.getDay()];

console.log(`Today is ${dayName}`);

// TASK 3 – Age Calculator (Basic)
// let birthYear = 2003
// Use getFullYear()
// Print:
// Your age is 23

let birthYear = 2003;

let currentYear = new Date().getFullYear();
let age = currentYear - birthYear;

console.log(`Your age is ${age}`);

// TASK 4 – Create Specific Date
// Create:
// 15 August 2020
// 10:30:45 AM
// Using:
// - new Date()
// - setFullYear()
// - setMonth()
// - setDate()
// - setHours()
// - setMinutes()
// - setSeconds()
// Print using:
// toLocaleString()

let customDate = new Date();

customDate.setFullYear(2020);
customDate.setMonth(7); // August (0-based)
customDate.setDate(15);
customDate.setHours(10);
customDate.setMinutes(30);
customDate.setSeconds(45);

console.log(customDate.toLocaleString());

// SECTION 2 – setTimeout & setInterval

// TASK 5 – Delayed Message
// Use setTimeout()
// After 3 seconds print:
// Welcome Pavan ■

setTimeout(() => {
  console.log("Welcome Pavan ■");
}, 3000);

// TASK 6 – Stop Interval After 5 Seconds
// Output:
// 1
// 2
// 3
// 4
// 5
// Stopped
// Use:
// - setInterval()
// - clearInterval()

let count = 1;

let intervalId = setInterval(() => {
  console.log(count);

  if (count === 5) {
    clearInterval(intervalId);
    console.log("Stopped");
  }

  count++;
}, 1000);

// SECTION 3 – Promise Practice

// TASK 7 – Simple Promise
// If number > 10 → resolve("Valid number")
// Else → reject("Invalid number")
// Handle using:
// .then()
// .catch()
// .finally()

let number = 15;

let checkNumber = new Promise((resolve, reject) => {
  if (number > 10) {
    resolve("Valid number");
  } else {
    reject("Invalid number");
  }
});

checkNumber
  .then((res) => console.log(res))
  .catch((err) => console.log(err))
  .finally(() => console.log("Promise completed"));

// SECTION 4 – Fetch API Task

// TASK 8 – Fetch Product Prices
// API:
// https://fakestoreapi.com/products
// Print only:
// Product: <title>
// Price: <price>
// -----------------

fetch("https://fakestoreapi.com/products")
  .then((res) => res.json())
  .then((data) => {
    data.forEach((product) => {
      console.log(`Product: ${product.title}`);
      console.log(`Price: ${product.price}`);
      console.log("-----------------");
    });
  });

// SECTION 5 – Execution Order Task
// function one(){
//  console.log("one");
// }
// function two(){
//  console.log("two");
// }
// function three(){
//  console.log("three");
// }
// one()
// setTimeout(two,0)
// three()
// Predict Output and Explain Why

function one() {
  console.log("one");
}

function two() {
  console.log("two");
}

function three() {
  console.log("three");
}

one();
setTimeout(two, 0);
three();
