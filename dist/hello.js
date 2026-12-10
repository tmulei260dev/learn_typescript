import * as readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';
console.log();
console.log("Hello world!");
function sayHi(person, date) {
    console.log(`Hello ${person}, today is ${date.toDateString()}`);
}
sayHi("Madison", new Date());
console.log();
let age = 26;
let weight = 45.67;
let fullName = "Timothy Mulei Wasike";
let married = false;
let saved = true;
let sum = age + weight;
console.log(`${fullName}, who is ${age} years old, and weighs ${weight} kgs, is saved and not married.`);
if (!married) {
    console.log(`${fullName} is NOT married`);
}
else {
    console.log(`${fullName} is indeed married`);
}
let evens = [2, 4, 6, 8];
console.log(`Even numbers: ${evens} `);
function shoutOUt(someName) {
    console.log(`Hello ${someName}, shout out to you!`);
}
console.log();
let randomPerson = "Olivier White";
shoutOUt(randomPerson);
function squareNumber(numInput) {
    return numInput * numInput;
}
console.log();
let hisGuess = 14.0;
console.log(`You guessed ${hisGuess}, its square is ${squareNumber(hisGuess)}`);
async function retrieveCube(numToCube) {
    let numCubed = numToCube * numToCube * numToCube;
    return numCubed;
}
console.log();
let someNumToCube = 3.0;
console.log(`Input: ${someNumToCube}, its cube: ${retrieveCube(someNumToCube)}`);
console.log();
console.log("Moving on well.");
console.log();
let results = [2, 4, 6, 8];
console.log("Squares:");
results.forEach(function (valueInResults) {
    console.log(`${valueInResults}: ${valueInResults * valueInResults}`);
});
console.log();
let friends = ["Mike", "Randy", "Fabian", "Henry"];
console.log("Friends:");
friends.forEach((nameInFriends) => {
    console.log(`${nameInFriends}: ${nameInFriends.toUpperCase()}`);
});
console.log();
function printCoord(point) {
    return `(${point.x}, ${point.y})`;
}
let pt1 = { x: 3.52, y: 7.86 };
console.log(`They were found at coordinate ${printCoord(pt1)}`);
function printName(clientName) {
    if (clientName.lastName !== undefined) {
        return `Their name is ${clientName.firstName} ${clientName.lastName}`;
    }
    else {
        return `Their name is ${clientName.firstName}`;
    }
}
console.log();
let client1 = { firstName: "Sarah", lastName: "Green" };
let client1Name = printName(client1);
console.log(client1Name);
console.log();
let client2 = { firstName: "Andrew" };
let client2Name = printName(client2);
console.log(client2Name);
function printId(id) {
    console.log(`Your ID is ${id}`);
}
let johnId = "jm004";
let lindaId = 8773;
let goodPerson = true;
console.log();
printId(johnId);
printId(lindaId);
function declareId(id) {
    if (typeof id === "string") {
        console.log(`Your ID in upper case is ${id.toUpperCase()}`);
    }
    else {
        console.log(`Your number ID is ${id}`);
    }
}
console.log();
declareId(johnId);
declareId(lindaId);
let invitedPeople = ["Patrick", "Glen", "Stephen", "Michael", "Henry"];
let invitedList = invitedPeople.join(" and ");
console.log();
console.log(`Invited People: ${invitedPeople}`);
console.log(`Invited list: ${invitedList}`);
console.log();
let everyoneExceptLast = invitedPeople.slice(0, -1);
console.log(`Everyone except last: ${everyoneExceptLast}`);
console.log(everyoneExceptLast);
console.log();
let lastPerson = invitedPeople.at(-1);
if (lastPerson !== undefined) {
    console.log(`Last person: ${lastPerson}`);
}
console.log();
function welcomePeople(invites) {
    if (Array.isArray(invites)) {
        let invites1 = invites.slice(0, -1);
        let invites2 = invites.at(-1);
        console.log(`Welcome ${invites1.join(", ")} and ${invites2} `);
    }
    else {
        console.log(`Welcome, ${invites}`);
    }
}
let myFriend = "Aaron";
welcomePeople(myFriend);
console.log();
welcomePeople(invitedPeople);
console.log();
function printPoint(randomPoint) {
    return `(${randomPoint.x}, ${randomPoint.y})`;
}
let firstPoint = { x: 4.2, y: 7.3 };
console.log(`The point: ${printPoint(firstPoint)}`);
console.log();
function printYourId(personId) {
    return `${personId}`;
}
let steveId = 'stud003';
let ireneId = 7329;
console.log(`Steve's ID: ${steveId}`);
console.log(`Irene's ID: ${ireneId}`);
console.log();
;
function printAdult(someAdult) {
    console.log(`The following are details about ${someAdult.adultName}`);
    console.log(`Weight: ${someAdult.adultWeight} kgs`);
    console.log(`Marital Status: ${someAdult.maritalStatus ? "Married" : "Single"}`);
}
let adult1 = {
    adultName: "Patrick Norman",
    adultWeight: 54.36,
    maritalStatus: false,
};
let adult2 = {
    adultName: "Jacinta Whitefield",
    adultWeight: 51.79,
    maritalStatus: true,
};
printAdult(adult1);
console.log();
printAdult(adult2);
console.log();
;
function printEmployee(someEmployee) {
    printAdult(someEmployee);
    console.log(`Department: ${someEmployee.department}`);
    console.log(`Tribe: ${someEmployee.tribe}`);
}
let employee1 = {
    adultName: "Josh Wafula",
    adultWeight: 63.94,
    maritalStatus: false,
    department: "IT department",
    tribe: "Luhya",
};
let employee2 = {
    adultName: "Gerald Mutua",
    adultWeight: 49.07,
    maritalStatus: false,
    department: "Procurement",
    tribe: "Kamba",
};
printEmployee(employee1);
console.log();
printEmployee(employee2);
console.log();
const a = "tim" + "othy";
console.log(`Name: ${a}`);
console.log();
;
function printRota(staff) {
    console.log(`${staff.staffName} sits at Reception on ${staff.dutyDay}.`);
}
let staff1 = {
    staffName: "Evan Bari",
    dutyDay: "Tuesday",
};
let staff2 = {
    staffName: "Timothy Mulei",
    dutyDay: "Thursday",
};
printRota(staff1);
console.log();
printRota(staff2);
console.log();
function determinePerformance(score) {
    return score >= 80 && score <= 100 ? "excellent" : score >= 60 && score < 80 ? "good" :
        score >= 40 && score < 60 ? "pass" : score >= 0 && score < 40 ? "fail" : "invalid score";
}
let timScore = 178;
let timGrade = determinePerformance(timScore);
console.log(`Tim scored ${timScore}. His grade: ${timGrade}`);
;
let shape1 = {
    shapeName: "cuboid-1",
    length: 6.78,
    width: "short",
    height: true,
};
function configure(someShape) {
    //console.log(`typeof someShape: ${typeof someShape}`);
    if (typeof someShape === "object") {
        console.log(`The following are the configurations of ${someShape.shapeName}:`);
        console.log(`length: ${someShape.length}`);
        console.log(`width: ${someShape.width}`);
        console.log(`height: ${someShape.height}`);
    }
    else if (typeof someShape === "string") {
        console.log(`The shape is Auto-configured.`);
    }
}
let shape2 = "Auto-configured";
console.log();
configure(shape1);
console.log();
configure("Auto-configured");
//console.log(shape2);
console.log();
function determineEligibility(purposeOfVist, ageGroup) {
    if (ageGroup === "Minor") {
        console.log(`Since you are a ${ageGroup}, you're NOT permitted to "${purposeOfVist.toUpperCase()}"`);
    }
    else if (ageGroup === "Adult") {
        console.log(`Welcome, you're allowed to ${purposeOfVist}`);
    }
}
determineEligibility("Walk around in the park", "Minor");
console.log();
determineEligibility("Feed the lions", "Adult");
let ageStatus1 = "Minor";
let ageStatus2 = "Minor";
let ageStatus3 = "Minor";
let ageStatus4 = "Minor";
determineEligibility("Wash the hippos", ageStatus1);
determineEligibility("Scrub the warthogs", ageStatus2);
determineEligibility("Chase after the antelopes", ageStatus3);
//determineEligibility("Touch the fence", ageStatus4 );
console.log();
let model;
function printModel(someModel) {
    if (someModel == null) {
        // do nothing
    }
    else if (someModel !== null) {
        console.log(`The model of the phone is ${someModel}`);
    }
}
function declareModel(someModel) {
    console.log(`The model of the phone is ${someModel}`);
}
let phone1 = "Samsung A07";
let phone2 = "Tecno F1";
printModel(phone1);
console.log();
declareModel(phone2);
console.log();
function padLeft(padding, input) {
    if (typeof padding === "number") {
        return " ".repeat(padding) + input;
    }
    else {
        return padding + input;
    }
}
let padding1 = "#####";
let padding2 = 5;
let padding3 = 8;
let result1 = padLeft(padding1, "Parliamentarian");
let result2 = padLeft(padding2, "Parliamentarian");
let result3 = padLeft(padding3, "Parliamentarian");
console.log(result1);
console.log();
console.log(result2);
console.log();
console.log(result3);
console.log();
function findTruth(somevar) {
    if (typeof somevar === "string") {
        console.log(`Team Name: ${somevar}`);
    }
    else if (somevar && typeof somevar === "object") {
        console.log(`The following are the most popular languages:`);
        for (const s of somevar) {
            console.log(s);
        }
    }
    else if (!somevar) {
        console.log("somevar is null, simple!");
    }
}
let languages = ["English", "Swahili", "German", "French", "Spanish"];
let family = {
    firstBorn: "Patrick",
    secondBorn: "Josh",
    thirdBorn: "Aaron",
    fourthBorn: "Mike",
    lastBorn: "Gerald",
};
let teamName = "endTimeBelievers Group";
let somCountry = null;
console.log(`typeof languages: ${typeof languages}`);
console.log(`typeof family: ${typeof family}`);
console.log(`typeof teamName: ${typeof teamName}`);
console.log();
findTruth(teamName);
console.log();
findTruth(languages);
console.log();
findTruth(somCountry);
console.log();
// continuation, 09-12-2026
function predictIfString(x, y) {
    if (x === y) {
        console.log(`${x.toUpperCase()}`);
    }
    else {
        console.log(`x: ${x}`);
        console.log(`y: ${y}`);
    }
}
let x = "donald trump";
let y = "house";
predictIfString(x, y);
console.log();
function firstElement(arr) {
    return arr[0];
}
let days = ["first", "second", "third", "fourth"];
let houseNumbers = [13, 14, 15, 16, 17];
console.log(`\nfirst element in days array: ${firstElement(days)}`);
console.log(`\nfirst element in houseNumbers array: ${firstElement(houseNumbers)}`);
function greetSomeone(name) {
    console.log(`Hello ${name !== null ? name : ""}`);
}
console.log();
greetSomeone();
console.log();
greetSomeone("Josh");
let favFood = "manna";
let bestNumbers = ["one", "two", "three", "seven", "twelve", "forty", "seventy-two"];
console.log(`\nlength of ${favFood}: ${favFood.length}`);
console.log(`length of "${bestNumbers.join(", ")}": ${bestNumbers.length}`);
function elementLength(x) {
    return x.length;
}
console.log(`\nlength of ${favFood}: ${elementLength(favFood)}`);
console.log(`length of "${bestNumbers.join(", ")}": ${elementLength(bestNumbers)}`);
// generics
function identity(arg) {
    return arg;
}
let arg_1;
arg_1 = identity(37);
console.log(`\nidentity(37): ${arg_1}`);
function identity_2(arg) {
    return arg;
}
console.log(`\nidentity_2("bible"): ${identity_2("bible")}`);
function identity_3(arg) {
    return arg;
}
let plate_1 = {
    shape: "circle",
    color: "brown",
    ageInMonths: 4.23,
    plateIsNew: true,
};
let plate_1_returned = identity_3(plate_1);
console.log(`\nplate_1_returned:`);
console.log(plate_1_returned);
let plate_2 = {
    shape: "oval",
    color: "pink",
    ageInMonths: 7.82,
    plateIsNew: false,
};
let plate_2_returned;
plate_2_returned = identity_3(plate_2);
console.log(`\nplate_2_returned:`);
console.log(plate_2_returned);
function identity_4(parameter) {
    return parameter;
}
let plate_3 = {
    shape: "elliptical",
    color: "light-blue",
    ageInMonths: 2.14,
    plateIsNew: true,
};
let plate_3_returned = identity_4(plate_3);
console.log(`\nplate_3_returned:`);
console.log(plate_3_returned);
function identity_5(parameter) {
    console.log(`Length of supplied variable: ${parameter.length}`);
    return parameter;
}
let plate_5 = [
    {
        shape: "rectangular",
        color: "beige",
        ageInMonths: 3.59,
        plateIsNew: true,
    },
    {
        shape: "circle",
        color: "red",
        ageInMonths: 5.87,
        plateIsNew: false,
    },
    {
        shape: "square",
        color: "purple",
        ageInMonths: 6.32,
        plateIsNew: false,
    },
];
//identity_5(plate_5);
console.log();
let plate_5_returned = identity_5(plate_5);
console.log(`\nplate_5_returned:`);
console.log(plate_5_returned);
let friendsList_1 = [
    { friendName: "Josh", friendAge: 26, friendhobby: "swimming", friendGenuine: true },
    { friendName: "Peter", friendAge: 25, friendhobby: "reading", friendGenuine: true },
    { friendName: "Josh", friendAge: 29, friendhobby: "hiking", friendGenuine: false },
    { friendName: "Paul", friendAge: 27, friendhobby: "riding", friendGenuine: true },
];
function getMember(friendsList, index) {
    return friendsList[index];
}
let friend_1_returned = getMember(friendsList_1, 1);
console.log(`\nFriend returned:`);
console.log(friend_1_returned);
let friendsList_2 = ["Patrick", "Norman", "Aaron", "Jude", "Moses", "Henry"];
let friend_2_returned = getMember(friendsList_2, 2);
console.log(`\nFriend 2 returned:`);
console.log(friend_2_returned);
let friendsList_3 = {
    friendName: "Josh", friendAge: 26, friendhobby: "swimming", friendGenuine: true,
};
let friend_hobby = getMember(friendsList_3, "friendhobby");
console.log(`\nFriend hobby:`);
console.log(friend_hobby);
// read input from user
const rl = readline.createInterface({
    input: stdin,
    output: stdout
});
console.log();
async function getInput() {
    const name = await rl.question("Enter your name: ");
    console.log(`Your name is ${name}.`);
    rl.close();
}
// getInput();
let innerCircle = { friendName: "Isaac", friendAge: 26, friendhobby: "reading the bible", friendGenuine: true, };
console.log(`\nInner circle: ${innerCircle}`);
console.log(`\nInner circle:`);
console.log(innerCircle);
class Point {
    x = 0;
    y = 0;
}
let pt_1 = new Point();
pt_1.x = 3;
pt_1.y = 5;
console.log(`\npt_1: (${pt_1.x}, ${pt_1.y})`);
class GoodGreeter {
    name;
    constructor() {
        this.name = "Josh";
    }
}
class Point_2 {
    x;
    y;
    constructor(x = 0, y = 0) {
        this.x = x;
        this.y = y;
    }
}
class Person {
    firstName;
    sex;
    physicalAddress;
    age;
    constructor(firstNameArg, sexArg, physicalAddressArg, ageArg) {
        this.firstName = firstNameArg;
        this.sex = sexArg;
        this.physicalAddress = physicalAddressArg;
        this.age = ageArg;
    }
    displayDetails() {
        console.log(`Firsts Name: ${this.firstName}`);
        console.log(`Sex: ${this.sex}`);
        console.log(`Physical Address: ${this.physicalAddress}`);
        console.log(`Age: ${this.age}`);
    }
}
class Employee extends Person {
    department;
    salary;
    constructor(firstNameArg, sexArg, physicalAddressArg, ageArg, departmentArg, salaryArg) {
        super(firstNameArg, sexArg, physicalAddressArg, ageArg);
        this.department = departmentArg;
        this.salary = salaryArg;
    }
    newSalary() {
        return (this.salary * 0.4) + this.salary;
    }
    employeeDetails() {
        super.displayDetails();
        console.log(`Department: ${this.department}`);
        console.log(`Salary: ${this.salary}`);
    }
}
let employee_2 = new Employee("Jonathan", "male", "Waithaka Kikuyu Road, Nairobi", 26, "IT Department", 60000);
console.log();
employee_2.employeeDetails();
let employee_2_newSalary = employee_2.newSalary();
console.log(`New salary: ${employee_2_newSalary}`);
class BankAccount {
    accountNumber;
    _balance = 0;
    constructor(accountNumberArg) {
        this.accountNumber = accountNumberArg;
    }
    get balance() {
        return this._balance;
    }
    deposit(amount) {
        this._balance += amount;
    }
    withdraw(amount) {
        this._balance -= amount;
    }
}
let acc_1 = new BankAccount("ac001");
acc_1.deposit(84000);
acc_1.deposit(9000);
console.log();
console.log(`current balance: ${acc_1.balance}`);
acc_1.withdraw(4000);
console.log(`current balance: ${acc_1.balance}`);
console.log();
//# sourceMappingURL=hello.js.map