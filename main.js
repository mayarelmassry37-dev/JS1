/*
//Q1.1
let age = 20;
console.log("I am " + age + " years old");
//OR
console.log(`I am ${age} years old`);

//Q1.2
let price = "100";
let result = +price + 20;
console.log(result);

//Q1.3
let firstName = "Ayman",lastName = "Said";
console.log(firstName + " " + lastName);

//Q1.4
let isStudent = true;
console.log(typeof isStudent);

//Q1.5
let radius = 7;
let area = 3.14 * radius * radius;
console.log("Area: " + area);


//Q2.1
let x = 15,y = 4;
console.log(x % y);

//Q2.2
let n = 5;
let square = n * n;
console.log("Square: " + square);

//Q2.3
let length = 10,width = 5;
let perimeter = (length + width) * 2;
console.log("rectangle’s perimeter:" + perimeter);

//Q2.4
let min = 120;
let hour = min / 60;
console.log("Hours: " + hour);

//Q2.5
let a = 5,
b = 10;
[a, b] = [b, a];
console.log("a:" + a + ", b:" + b);


//Q3.1
let x = 10,y = 5;
if (x > y) {
  console.log(true);
} else {
  console.log(false);
}

//Q3.2
let num1 = 20,num2 = "20";
console.log(num1 == num2);
console.log(num1 === num2);

//Q3.3
let temperature = 30;
if (temperature >= 20 && temperature <= 40) {
  console.log(true);
} else {
  console.log(false);
}

//Q3.4
let year = 2024;
if (year % 4 === 0) {
  console.log(true);
} else {
  console.log(false);
}

//Q3.5
let n = -5;
if (n > 0) {
  console.log("positive");
} else if (n < 0) {
  console.log("negative");
} else {
  console.log("Zero");
}


//Q4.1
let age = 15;
if (age >= 18) {
  console.log("You can vote");
} else {
  console.log("Too young");
}

//Q4.2
let marks = 85;
if (marks >= 90) {
  console.log("A");
} else if (marks <= 89 && marks >= 80) {
  console.log("B");
} else if (marks <= 79 && marks >= 70) {
  console.log("C");
} else {
  console.log("F");
}

//Q4.3
let day = 3;
switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  case 4:
    console.log("Thursday");
    break;
  case 5:
    console.log("Friday");
    break;
  case 6:
    console.log("Saturday");
    break;
  case 7:
    console.log("Sunday");
    break;
  default:
    console.log("Invalid");
}

//Q4.4
let n = 9;
if (n % 2 === 0) {
  console.log("even");
} else {
  console.log("odd");
}

//Q4.5
let language = "JS";
if (language === "JS") {
  console.log("JavaScript");
} else {
  console.log("Unknown");
}


//bouns
for (let num = 1; num <= 50; num++) {
  if (num % 3 === 0 && num % 5 === 0) {
    console.log("FizzBuzz");
  } else if (num % 5 === 0) {
    console.log("Buzz");
  } else if (num % 3 === 0) {
    console.log("Fizz");
  } else {
    console.log(num);
  }
}

*/
