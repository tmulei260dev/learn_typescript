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
    else
        (typeof padding === "string");
    {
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
console.log(`typeof teamName: ${typeof languages}`);
console.log(`typeof teamName: ${typeof family}`);
console.log(`typeof teamName: ${typeof teamName}`);
console.log();
findTruth(teamName);
console.log();
findTruth(languages);
console.log();
findTruth(somCountry);
console.log();
console.log();
export {};
//# sourceMappingURL=hello.js.map