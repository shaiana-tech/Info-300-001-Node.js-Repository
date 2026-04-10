const prompt = require('prompt-sync')();
let employees = [];
for (let i = 0; i < 3; i++) {
    let name = prompt("Enter employee name: ");
    let wage = parseFloat(prompt("Enter hourly wage: "));
    let hours = parseFloat(prompt("Enter hours worked: "));
while (wage <= 0) {
    wage = parseFloat(prompt("Invalid. Enter a positive wage: "));
}
while (hours < 0 || hours > 80) {
    hours = parseFloat(prompt("Invalid. Enter hours between 0 and 80: "));
}
let regularHours = Math.min(hours, 40);
let overtimeHours = Math.max(hours - 40, 0);

let regularPay = regularHours * wage;
let overtimePay = overtimeHours * wage * 1.5;

let totalPay = regularPay + overtimePay;
employees.push({
    name,
    hours,
    regularPay,
    overtimePay,
    totalPay
});
}
let highestPaid = employees[0];

for (let emp of employees) {
    if (emp.totalPay > highestPaid.totalPay) {
        highestPaid = emp;
    }
}
console.log("\nPayroll Report:");
console.log("----------------------------");

for (let emp of employees) {
    console.log(`Name: ${emp.name}`);
    console.log(`Hours: ${emp.hours}`);
    console.log(`Regular Pay: $${emp.regularPay.toFixed(2)}`);
    console.log(`Overtime Pay: $${emp.overtimePay.toFixed(2)}`);
    console.log(`Total Pay: $${emp.totalPay.toFixed(2)}`);
    
    if (emp === highestPaid) {
        console.log("** Highest Paid Employee **");
    }

    console.log("----------------------------");
}