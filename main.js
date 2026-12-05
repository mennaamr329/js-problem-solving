// 1-Personalized Greeting

var name;
var age;
var name = prompt("What is your name?");
var age = prompt("What is your age?");
var bithDate = 2026 - age;
console.log(`Hello ${name}! You are ${age} years old and you were born around  ${bithDate}`);




// 2-Currency Converter

var USD = 47.22;
var EUR = 54.35;
var GBP = 61.95;
var amountEGP = Number(prompt("Enter the currency"));
var amountUSD = amountEGP / USD;
var amountEUR = amountEGP / EUR;
var amountGBP = amountEGP / GBP;
console.log(`${amountEGP} EGP = $${amountUSD.toFixed(2)} USD, €${amountEUR.toFixed(2)} EUR, £${amountGBP.toFixed(2)} GBP`);




// 3-Even or Odd Checker

var number;
var number = prompt("Even or Odd: ");
if (number % 2 == 0) {
    console.log(number + " is an even number");

}
else {
    console.log(number + " is an odd number");
}




// 4-Time of Day Greeting

function greetingHour() {
    var hour;
    var hour = Number(prompt("What is the hour "));
    if (hour == 0 || hour <= 11) {
        console.log(" Good morning!");

    }
    else if (hour == 12 || hour <= 17) {
        console.log("Good afternoon!");

    }
    else if (hour == 18 || hour <= 23) {
        console.log(" Good evening!");
    }
    else {
        console.log("invalid number");

    }


}
console.log(greetingHour());




// 5-Average Score Calculator

function averageCheck() {
    var score1 = Number(prompt("Enter the first subject:"));
    var score2 = Number(prompt("Enter the second subject:"));
    var score3 = Number(prompt("Enter the third subject:"));
    var average = (score1 + score2 + score3) / 3;
    var status;

    if (average >= 50) {
        status = "Pass";

    }
    else {
        status = "Fail";

    }
    return { average: average.toFixed(2), status: status };

}
var result = averageCheck();
console.log(`Average: ${result.average}, Status: ${result.status} `);



// 6-Simple Calculator

var number1 = Number(prompt("Enter the first number:"));
var number2 = Number(prompt("Enter the second number:"));
var operator = prompt("Enter an operator:");
function calculator() {
    var result;

    if (operator == '+') {
        result = number1 + number2;
    }
    else if (operator == '-') {
        result = number1 - number2;
    }
    else if (operator == '*') {
        result = number1 * number2;
    }
    else {
        result = number1 / number2;
    }
    return result;
}

result = calculator();
console.log(`${number1} ${operator} ${number2} = ${result}`);




// 7-Multiplication Table

var num = Number(prompt("Enter a number:"));
function multiplicationTable() {
    for (var i = 1; i <= 10; i++) {
        console.log(`${num} x ${i} = ${num * i} \n`);
    }
}
multiplicationTable();



// 8-Even Numbers Printer

for (var i = 2; i <= 10; i += 2) {
    console.log(`${i}`);
}



// 9-Factorial Calculator

var n = Number(prompt("Enter a number:"));
function factorial(n) {
    var result = 1;
    for (var i = 1; i <= n; i++) {
        result *= i;
    }
    return result;
}
console.log(factorial(5));



// 10-Smallest Integer Finder
var n = 1
while (n * n <= 50) {
    n++;
}
console.log(n);



// 11-Value Swapper

var num1 = Number(prompt("Enter the first number:"));
var num2 = Number(prompt("Enter the second number:"));
var z = num1;
num1 = num2;
num2 = z;
console.log(`After Swapping: num1=${num1}, num2=${num2} `);



// 12-Movie Access Checker

var age = Number(prompt("Enter your age:"));
var hasTicket = prompt("Do you have ticket?") === 'yes';


if (age >= 18 || hasTicket) {
    console.log(`Access granted: true`);
}

else {
    console.log(`Access granted: false`);
}



// 13-Largest Number Finder

var a = Number(prompt("Enter the first number:"));
var b = Number(prompt("Enter the second number:"));
var c = Number(prompt("Enter the Third number:"));
function largestNumber() {
    if (a >= b && a >= c) {
        console.log(`Largest number is: ${a} `);
    }
    else if (b >= a && b >= c) {
        console.log(`Largest number is: ${b} `);
    }
    else {
        console.log(`Largest number is: ${c} `);
    }
}
largestNumber();

// 14-Salary Calculator
var hours = Number(prompt("Enter hours worked:"));
var rate = Number(prompt("Enter hourly rate:"));
var regular, overtime, total;
if (hours <= 40) {
    regular = hours * rate;
    overtime = 0;
}
else {
    regular = 40 * rate;
    overtime = (hours - 40) * rate * 1.5;
}
total = regular + overtime;
console.log(`Regular: $${regular}, Overtime: $${overtime}, Total: $${total}`);

// 15-BMI Calculator

var weight = Number(prompt("Enter weight:"));
var height = Number(prompt("Enter height:"));
function bmiCalculator(weight, height) {
    var bmi = weight / (height * height);
    var status;
    if (bmi < 18.5) {
        status = "Underweight";
    }
    else if (bmi >= 18.5 && bmi <= 24.9) {
        status = "Normalweight";
    }
    else if (bmi >= 25 && bmi <= 29.9) {
        status = "Overweight";
    }
    else {
        status = "Obese";
    }
    return { bmi: bmi.toFixed(2), status: status };
}
var result = bmiCalculator(weight, height);
console.log(`BMI: ${result.bmi}- ${result.status}`);

// 16-Shopping Cart Total

var amount = Number(prompt("Enter an amount:"));
var subtotal, tax, discount, final;
tax = amount * 0.10;
if (amount > 100) {
    discount = amount * 0.05;
}
else {
    discount = 0;
}
final = amount + tax - discount;
console.log(`Subtotal: $${amount}, Tax: $${tax}, Discount: $${discount}, Final: $${final}`);

// 17-ATM Simulator

var currentBalance = Number(prompt("Enter the current balance:"));
var operation = Number(prompt("Enter operation 1: Balance , 2: Withdraw ,3: Deposit"));

switch (operation) {
    case 1:
        console.log(`Your balance is: $${currentBalance}`);
        break;
    case 2:
        var amountBank = Number(prompt("Enter the amount:"));
        if (amountBank > currentBalance) {
            console.log("Insufficient balance");
            break;
        }
        var newBalance = currentBalance - amountBank;
        console.log(`Withdrew $${amountBank}. New balance: $${newBalance}`);
        break;
    case 3:
        var amountBank = Number(prompt("Enter the amount:"));
        var newBalance = currentBalance + amountBank;
        console.log(`Deposited $${amountBank}. New balance: $${newBalance}`);
        break;
    default:
        console.log("Invalid operation");
}
// 18-FizzBuzz
function fizzBuzz() {
    

    for (var i = 1; i <= 100; i++) {
       if (i % 5 === 0 && i % 3 === 0) { 
             console.log("FizzBuzz "); 
        }
         else if (i % 3 === 0) {  
              console.log("Fizz ");
        }
        else if (i % 5 === 0) {
           console.log("Buzz ");
        }
        else {
             console.log(`${i} `);

        }  
    }
}
console.log(fizzBuzz());


// 19-Star Pattern Printer

var n = Number(prompt("Enter the row of triangle:"))
function triangle() {
    for (var r = 1; r <= n; r++) {
        var line = "\n";
        for (var c = 1; c <= r; c++) {
            line += "*";

        }
        console.log(line)
    }
}
triangle();

// 20-Sum of Digits
var num= Number( prompt("Enter a number:"));
var sum=0;

for(var temp=num;temp>0;temp=parseInt(temp/10)){
    sum+=temp%10;
}
console.log(`Sum of digits= ${sum}`);
