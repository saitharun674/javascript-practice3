// TASK 1 - EMPLOYEE ELIGIBILITY

let name = prompt("Enter employee name:");
let age = Number(prompt("Enter age:"));
let experience = Number(prompt("Enter experience in years:"));
let salary = Number(prompt("Enter salary:"));
 
if (age >= 21 && experience >= 1 && salary >= 20000) {
    console.log("Employee is eligible");
} else {
    if (age < 21) {
        console.log("Employee is not eligible: Age must be 21 or above");
    }
 
    if (experience < 1) {
        console.log("Employee is not eligible: Experience must be at least 1 year");
    }
 
    if (salary < 20000) {
        console.log("Employee is not eligible: Salary must be ₹20,000 or above");
    }
}
 


// TASK 2 - ATM WITHDRAWAL


let balance = 10000;
 
let amount = Number(prompt("Enter withdrawal amount:"));
 
if (amount > 0 && amount <= balance && amount % 100 === 0) {
    balance = balance - amount;
 
    console.log("Withdrawal successful");
    console.log("Remaining balance: ₹" + balance);
} else {
    if (amount <= 0) {
        console.log("Invalid amount: Amount must be greater than 0");
    } else if (amount > balance) {
        console.log("Insufficient balance");
    } else if (amount % 100 !== 0) {
        console.log("Invalid amount: Withdrawal amount must be a multiple of 100");
    }
}


// TASK 3 - LOGIN SYSTEM WITH 3 ATTEMPTS
 
let correctUsername = "tharun";
let correctPassword = "934787";
 
let attempts = 0;
let loginSuccessful = false;
 
while (attempts < 3) {
    let username = prompt("Enter username:");
    let password = prompt("Enter password:");
 
    attempts++;
 
    if (username === correctUsername && password === correctPassword) {
        console.log("Login successful");
        loginSuccessful = true;
        break;
    } else {
        console.log("Wrong username or password");
    }
}
 
if (loginSuccessful === false) {
    console.log("Account locked");
}



// TASK 4 - STUDENT GRADE SYSTEM


let math = Number(prompt("Enter Math marks:"));
let english = Number(prompt("Enter English marks:"));
let science = Number(prompt("Enter Science marks:"));
let social = Number(prompt("Enter Social marks:"));
let computer = Number(prompt("Enter Computer marks:"));
 
let total = math + english + science + social + computer;
let average = total / 5;
let grade;
 
if (average >= 90) {
    grade = "A";
} else if (average >= 80) {
    grade = "B";
} else if (average >= 70) {
    grade = "C";
} else if (average >= 60) {
    grade = "D";
} else {
    grade = "F";
}
 
console.log("Total = " + total);
console.log("Average = " + average);
console.log("Grade = " + grade);


// TASK 5 - NUMBER PATTERN 



// FOR LOOP


 
for (let i = 1; i <= 5; i++) {
    console.log(i);
}
 


// WHILE LOOP



 
let i = 5;
 
while (i >= 1) {
    console.log(i);
    i --;
}




// DO ... WHILE LOOP



let i1 = 1;
 
do {
    console.log(i1);
    i1++;
} while (i1 <= 5);




// TASK 6 - SHOPPING CART


let products = ["Laptop", "Mouse", "Keyboard", "Monitor"];
 
let prices = [50000, 1000, 2000, 15000];
 
let total1 = 0;
 
for (let i = 0; i < products.length; i++) {
    console.log(products[i] + " - ₹" + prices[i]);
 
    total1 = total1 + prices[i];
}
 
console.log("Total1 = ₹" + total1);




// TASK 7 - EMPLOYEE OBJECT

let employee = {
    name: "Arun",
    empId: "STK-101",
    role: "Software Engineer",
    salary: 45000
};
 
// Using for...in


for (let key in employee) {
    console.log(key + " : " + employee[key]);
}
 
// Function to calculate bonus


function calculateBonus() {
    if (employee.salary >= 40000) {
        return 5000;
    } else {
        return 3000;
    }
}
 
let bonus = calculateBonus();
 
console.log("Bonus = ₹" + bonus);




// TASK 8 - BANK ACCOUNT FUNCTIONS



 
function deposit(balance, amount) {
    balance = balance + amount;
 
    console.log("Deposited: ₹" + amount);
 
    return balance;
}
 
function withdraw(balance, amount) {
    if (amount <= balance) {
        balance = balance - amount;
 
        console.log("Withdrawn: ₹" + amount);
    } else {
        console.log("Insufficient balance");
    }
 
    return balance;
}
 
function checkBalance(balance) {
    console.log("Current Balance: ₹" + balance);
 
    return balance;
}
 
 
// Starting balance


let balance1 = 10000;
 
// Deposit ₹5000


balance1 = deposit(balance1, 5000);
 
// Withdraw ₹2000


balance1 = withdraw(balance1, 2000);
 
// Check balance


checkBalance(balance1);





// TASK 9 - CALLBACK CALCULATOR




function add(a, b) {
    return a + b;
}
 
function sub(a, b) {
    return a - b;
}
 
function mul(a, b) {
    return a * b;
}
 
function div(a, b) {
    return a / b;
}
 
function calculate(callback, a, b) {
    return callback(a, b);
}
 
console.log(calculate(add, 20, 10));
console.log(calculate(sub, 20, 10));
console.log(calculate(mul, 20, 10));
console.log(calculate(div, 20, 10));
 
 
 
 
 

