import * as readline from 'node:readline/promises';
import { stdin, stdout } from 'node:process';


console.log();

console.log("Hello world!");

function sayHi(person: string, date: Date): void
{
    console.log(`Hello ${person}, today is ${date.toDateString()}`);
}

sayHi("Madison", new Date()); 

console.log();

let age: number = 26;
let weight: number = 45.67;
let fullName: string = "Timothy Mulei Wasike";
let married: boolean = false;
let saved: boolean = true;

let sum: number = age + weight;
console.log(`${fullName}, who is ${age} years old, and weighs ${weight} kgs, is saved and not married.`);

if(!married)
{
    console.log(`${fullName} is NOT married` );
}
else 
{
    console.log(`${fullName} is indeed married` );
}

let evens: number[] = [2, 4, 6, 8];

console.log(`Even numbers: ${evens} `);

function shoutOUt(someName: string): void
{
    console.log( `Hello ${someName}, shout out to you!` );
}

console.log();
let randomPerson: string = "Olivier White";
shoutOUt(randomPerson);

function squareNumber(numInput: number): number 
{
    return numInput * numInput;
}
console.log();

let hisGuess: number = 14.0;
console.log(`You guessed ${hisGuess}, its square is ${squareNumber(hisGuess)}`);

async function retrieveCube(numToCube: number): Promise<number>
{
    let numCubed: number = numToCube * numToCube * numToCube;
    return numCubed;
}
console.log();

let someNumToCube: number = 3.0;

console.log(`Input: ${someNumToCube}, its cube: ${retrieveCube(someNumToCube)}`);

console.log();
console.log("Moving on well.");
console.log();

let results: number[] = [2, 4, 6, 8];
console.log("Squares:");

results.forEach( function(valueInResults: number)
{
    console.log(`${valueInResults}: ${valueInResults * valueInResults}`);
} );

console.log();
let friends: string[] = [ "Mike", "Randy", "Fabian", "Henry" ];

console.log("Friends:");
friends.forEach( (nameInFriends: string) => {
    console.log(`${nameInFriends}: ${nameInFriends.toUpperCase()}`);
} );
console.log();

function printCoord(point: {x: number, y: number}): string
{
    return `(${point.x}, ${point.y})`;
}

let pt1: {x: number, y: number} = {x: 3.52, y: 7.86};
console.log(`They were found at coordinate ${printCoord(pt1)}`);

function printName(clientName: {firstName: string, lastName?: string} ): string
{
    if( clientName.lastName !== undefined )
    {
        return `Their name is ${clientName.firstName} ${clientName.lastName}`;
    }
    else 
    {
        return `Their name is ${clientName.firstName}`;
    }

    
}
console.log();

let client1: {firstName: string, lastName: string} = {firstName: "Sarah", lastName: "Green"};
let client1Name: string = printName(client1);
console.log(client1Name);
console.log();

let client2: {firstName: string} = {firstName: "Andrew"};
let client2Name: string = printName(client2);
console.log(client2Name);

function printId( id: string | number )
{
    console.log(`Your ID is ${id}`);
}

let johnId: string = "jm004";
let lindaId: number = 8773;
let goodPerson: boolean = true;

console.log();
printId(johnId);
printId(lindaId);

function declareId( id: string | number )
{
    if(typeof id === "string")
    {
        console.log(`Your ID in upper case is ${id.toUpperCase()}`);
    }
    else 
    {
        console.log(`Your number ID is ${id}`);
    }
}

console.log();
declareId(johnId);
declareId(lindaId);

let invitedPeople: string[] = ["Patrick", "Glen", "Stephen", "Michael", "Henry"];
let invitedList: string = invitedPeople.join(" and ");
console.log();
console.log(`Invited People: ${invitedPeople}`);
console.log(`Invited list: ${invitedList}`);

console.log();
let everyoneExceptLast: string[] = invitedPeople.slice(0, -1);
console.log(`Everyone except last: ${everyoneExceptLast}`);
console.log(everyoneExceptLast);
console.log();

let lastPerson: string | undefined = invitedPeople.at(-1);

if(lastPerson !== undefined)
{
    console.log(`Last person: ${lastPerson}`);
}
console.log();

function welcomePeople(invites: string[] | string)
{
    if( Array.isArray(invites) )
    {
        let invites1: string[] = invites.slice(0, -1);
        let invites2: string | undefined = invites.at(-1);
        console.log(`Welcome ${invites1.join(", ")} and ${invites2} `);
    }
    else 
    {
        console.log(`Welcome, ${invites}`);
    }
}

let myFriend = "Aaron";
welcomePeople(myFriend);
console.log();
welcomePeople(invitedPeople);
console.log();

type somePoint = {
    x: number;
    y: number;
};

function printPoint(randomPoint: somePoint): string
{
    return `(${randomPoint.x}, ${randomPoint.y})`;
}

let firstPoint: somePoint = {x: 4.2, y: 7.3};

console.log(`The point: ${printPoint(firstPoint)}`);
console.log();

type idType = string | number;

function printYourId(personId: idType)
{
    return `${personId}`;
}

let steveId: idType = 'stud003';
let ireneId: idType = 7329;

console.log(`Steve's ID: ${steveId}`);
console.log(`Irene's ID: ${ireneId}`);
console.log();

interface Adult {
    adultName: string;
    adultWeight: number;
    maritalStatus: boolean;
};

function printAdult(someAdult: Adult): void
{
    console.log(`The following are details about ${someAdult.adultName}`);
    console.log(`Weight: ${someAdult.adultWeight} kgs`);
    console.log(`Marital Status: ${someAdult.maritalStatus ? "Married" : "Single" }`);
}

let adult1: Adult = {
    adultName: "Patrick Norman",
    adultWeight: 54.36,
    maritalStatus: false,
};

let adult2: Adult = {
    adultName: "Jacinta Whitefield",
    adultWeight: 51.79,
    maritalStatus: true,
};

printAdult(adult1);
console.log();
printAdult(adult2)
console.log();

interface EmployeeDetails extends Adult {
    department: string;
    tribe: string;
};

function printEmployee(someEmployee: EmployeeDetails): void 
{
    printAdult(someEmployee);
    console.log(`Department: ${someEmployee.department}`);
    console.log(`Tribe: ${someEmployee.tribe}`);
}

let employee1: EmployeeDetails = {
    adultName: "Josh Wafula",
    adultWeight: 63.94,
    maritalStatus: false,
    department: "IT department",
    tribe: "Luhya",
}

let employee2: EmployeeDetails = {
    adultName: "Gerald Mutua",
    adultWeight: 49.07,
    maritalStatus: false,
    department: "Procurement",
    tribe: "Kamba",
}

printEmployee(employee1);
console.log();
printEmployee(employee2);
console.log();


const a = "tim" + "othy" as any as string;

console.log(`Name: ${a}`);

console.log();

interface Rota {
    staffName: string;
    dutyDay: "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday";
};

function printRota(staff: Rota)
{
    console.log(`${staff.staffName} sits at Reception on ${staff.dutyDay}.`);
}

let staff1: Rota = {
    staffName: "Evan Bari",
    dutyDay: "Tuesday",
};

let staff2: Rota = {
    staffName: "Timothy Mulei",
    dutyDay: "Thursday",
};

printRota(staff1);
console.log();
printRota(staff2);
console.log();

function determinePerformance(score: number): "pass" | "fail" | "good" | "excellent" | "invalid score"
{
    return score >= 80 && score <= 100 ? "excellent" : score >= 60 && score < 80 ? "good" : 
    score >= 40 && score < 60 ? "pass" : score >= 0 && score < 40 ? "fail" : "invalid score";
}

let timScore: number = 178;
let timGrade: string = determinePerformance(timScore);
console.log(`Tim scored ${timScore}. His grade: ${timGrade}`);

interface Shape {
    shapeName: string;
    length: number;
    width: string;
    height: boolean;
};

let shape1: Shape = {
    shapeName: "cuboid-1",
    length: 6.78,
    width: "short",
    height: true,
};



function configure(someShape: Shape | "Auto-configured")
{
    //console.log(`typeof someShape: ${typeof someShape}`);

    if( typeof someShape === "object" )
    {
        console.log(`The following are the configurations of ${someShape.shapeName}:`);
        console.log(`length: ${someShape.length}`);
        console.log(`width: ${someShape.width}`);
        console.log(`height: ${someShape.height}`);
    }
    else if ( typeof someShape === "string" )
    {
        console.log(`The shape is Auto-configured.`);
    }
}

let shape2: "Auto-configured" = "Auto-configured";

console.log();
configure(shape1);
console.log();
configure("Auto-configured");
//console.log(shape2);
console.log();

function determineEligibility(purposeOfVist: string, ageGroup: "Minor" | "Adult")
{
    if(ageGroup === "Minor")
    {
        console.log(`Since you are a ${ageGroup}, you're NOT permitted to "${purposeOfVist.toUpperCase()}"`);
    }
    else if ( ageGroup === "Adult" )
    {
        console.log(`Welcome, you're allowed to ${purposeOfVist}`);
    }
}

determineEligibility("Walk around in the park", "Minor" );
console.log();
determineEligibility("Feed the lions", "Adult" );
let ageStatus1: string = "Minor";
let ageStatus2: "Minor" | "Adult" = "Minor";
let ageStatus3: "Minor" = "Minor";
let ageStatus4: string = "Minor" as const;
determineEligibility("Wash the hippos", ageStatus1 as "Adult" );

determineEligibility("Scrub the warthogs", ageStatus2 );
determineEligibility("Chase after the antelopes", ageStatus3 );
//determineEligibility("Touch the fence", ageStatus4 );
console.log();

let model: string; 

function printModel(someModel: string | null )
{
    if(someModel == null)
    {
        // do nothing
    }
    else if(someModel !== null)
    {
        console.log(`The model of the phone is ${someModel}`);
    }
}

function declareModel(someModel: string | null )
{
    console.log(`The model of the phone is ${someModel}`);
}

let phone1: string = "Samsung A07";
let phone2: string = "Tecno F1";

printModel(phone1);
console.log();
declareModel(phone2);
console.log();


function padLeft(padding: string | number, input: string): string 
{
    if (typeof padding === "number")
    {
        return " ".repeat(padding) + input;
    }
    else
    {
        return padding + input;
    }
}

let padding1: string = "#####";
let padding2: number = 5;
let padding3 = 8;
let result1: string = padLeft(padding1, "Parliamentarian");
let result2: string = padLeft(padding2, "Parliamentarian");
let result3: string = padLeft(padding3, "Parliamentarian");
console.log(result1);
console.log();
console.log(result2);
console.log();
console.log(result3);
console.log();

interface Family {
    firstBorn: string;
    secondBorn: string;
    thirdBorn: string;
    fourthBorn: string;
    lastBorn: string;
}

function findTruth( somevar: string | string[] | null )
{
    if(typeof somevar === "string")
    {
        console.log(`Team Name: ${somevar}`);
    }  
    else if(somevar && typeof somevar === "object")
    {
        console.log(`The following are the most popular languages:`);
        for (const s of somevar)
        {
            console.log(s);
        }
    }
    else if(!somevar)
    {
        console.log("somevar is null, simple!");
    }

}

let languages: string[] = ["English", "Swahili", "German", "French", "Spanish"];

let family: Family = {
    firstBorn: "Patrick",
    secondBorn: "Josh",
    thirdBorn: "Aaron",
    fourthBorn: "Mike",
    lastBorn: "Gerald",
}

let teamName: string = "endTimeBelievers Group";

let somCountry: null = null;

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

function predictIfString(x: string | number, y: string | boolean)
{
    if ( x === y ) 
    {
        console.log(`${x.toUpperCase()}`);
    }
    else 
    {
        console.log(`x: ${x}`);
        console.log(`y: ${y}`);
    }
}

let x: string = "donald trump";
let y: string = "house";

predictIfString(x, y);

console.log();

function firstElement<Type>(arr: Type[]): Type | undefined
{
    return arr[0];
}

let days: string[] = ["first", "second", "third", "fourth"];
let houseNumbers: number[] = [13, 14, 15, 16, 17];

console.log(`\nfirst element in days array: ${firstElement(days)}`);
console.log(`\nfirst element in houseNumbers array: ${firstElement(houseNumbers)}`);

function greetSomeone(name?: string)
{
    console.log(`Hello ${name !== null ? name : ""}`);
}

console.log();
greetSomeone();
console.log();
greetSomeone("Josh");

let favFood: string = "manna";
let bestNumbers: string[] = ["one", "two", "three", "seven", "twelve", "forty", "seventy-two"];
console.log(`\nlength of ${favFood}: ${favFood.length}`);
console.log(`length of "${bestNumbers.join(", ")}": ${bestNumbers.length}`);

function elementLength(s: string) : number;
function elementLength(arr: any[]) : number;
function elementLength(x: any) 
{
    return x.length;
}

console.log(`\nlength of ${favFood}: ${elementLength(favFood)}`);
console.log(`length of "${bestNumbers.join(", ")}": ${elementLength(bestNumbers)}`);

// generics

function identity(arg: number) : number 
{
    return arg;
}

let arg_1: number;
arg_1 = identity(37);
console.log(`\nidentity(37): ${arg_1}`);

function identity_2(arg: any) : any 
{
    return arg;
}

console.log(`\nidentity_2("bible"): ${identity_2("bible")}`);

function identity_3<Type>(arg: Type) : Type 
{
    return arg;
}

interface Plate
{
    shape: string;
    color: string;
    ageInMonths: number;
    plateIsNew: boolean;
}

let plate_1: Plate = {
    shape: "circle",
    color: "brown",
    ageInMonths: 4.23,
    plateIsNew: true,
}

let plate_1_returned: Plate = identity_3<Plate>(plate_1);

console.log(`\nplate_1_returned:`);
console.log(plate_1_returned);

let plate_2: Plate = {
    shape: "oval",
    color: "pink",
    ageInMonths: 7.82,
    plateIsNew: false,
}

let plate_2_returned: Plate;

plate_2_returned = identity_3(plate_2);
console.log(`\nplate_2_returned:`);
console.log(plate_2_returned);


function identity_4<VariableKind>(parameter: VariableKind) : VariableKind 
{
    return parameter;
}

let plate_3: Plate = {
    shape: "elliptical",
    color: "light-blue",
    ageInMonths: 2.14,
    plateIsNew: true,
}

let plate_3_returned = identity_4(plate_3);
console.log(`\nplate_3_returned:`);
console.log(plate_3_returned);

function identity_5<VariableKind>(parameter: VariableKind[]) : VariableKind[] 
{
    console.log(`Length of supplied variable: ${parameter.length}`);
    return parameter;
}

let plate_5: Plate[] = [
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
]


//identity_5(plate_5);
console.log();
let plate_5_returned = identity_5(plate_5);
console.log(`\nplate_5_returned:`);
console.log(plate_5_returned);

interface FriendsType {
    friendName: string;
    friendAge: number;
    friendhobby: string;
    friendGenuine: boolean;
}

let friendsList_1: FriendsType[] = [
    {friendName: "Josh", friendAge: 26, friendhobby: "swimming", friendGenuine: true},
    {friendName: "Peter", friendAge: 25, friendhobby: "reading", friendGenuine: true},
    {friendName: "Josh", friendAge: 29, friendhobby: "hiking", friendGenuine: false},
    {friendName: "Paul", friendAge: 27, friendhobby: "riding", friendGenuine: true},
];

function getMember<FriendsType, Position extends keyof FriendsType>(friendsList: FriendsType, index: Position )
{
    return friendsList[index];
}

let friend_1_returned: FriendsType | undefined = getMember(friendsList_1, 1);

console.log(`\nFriend returned:`);
console.log(friend_1_returned);

let friendsList_2: string[] =  ["Patrick", "Norman", "Aaron", "Jude", "Moses", "Henry"];

let friend_2_returned: string | undefined = getMember(friendsList_2, 2);
console.log(`\nFriend 2 returned:`);
console.log(friend_2_returned);

let friendsList_3: FriendsType = {
    friendName: "Josh", friendAge: 26, friendhobby: "swimming", friendGenuine: true,
};

let friend_hobby: string | undefined = getMember(friendsList_3, "friendhobby");
console.log(`\nFriend hobby:`);
console.log(friend_hobby);

// read input from user
const rl = readline.createInterface({
    input: stdin,
    output: stdout
});

console.log();

async function getInput(): Promise<void>
{
    const name: string = await rl.question("Enter your name: ");

    console.log(`Your name is ${name}.`);

    rl.close();
}

// getInput();

let innerCircle: typeof friendsList_3 = { friendName: "Isaac", friendAge: 26, friendhobby: "reading the bible", friendGenuine: true, };

console.log(`\nInner circle: ${innerCircle}`);
console.log(`\nInner circle:`);
console.log(innerCircle);


class Point
{
    x: number = 0; 
    y: number = 0;
}

let pt_1 = new Point();
pt_1.x = 3;
pt_1.y = 5;

console.log(`\npt_1: (${pt_1.x}, ${pt_1.y})`);

class GoodGreeter
{
    name: string;

    constructor()
    {
        this.name = "Josh";
    }
}

class Point_2 
{
    x: number;
    y: number;

    constructor(x = 0, y = 0)
    {
        this.x = x;
        this.y = y;
    }
}

class Person
{
    firstName: string;
    sex: string;
    physicalAddress: string;
    age: number;

    constructor(firstNameArg: string, sexArg: string, physicalAddressArg: string, ageArg: number)
    {
        this.firstName = firstNameArg;
        this.sex = sexArg;
        this.physicalAddress = physicalAddressArg;
        this.age = ageArg;
    }

    displayDetails(): void
    {
        console.log(`Firsts Name: ${this.firstName}`);
        console.log(`Sex: ${this.sex}`);
        console.log(`Physical Address: ${this.physicalAddress}`);
        console.log(`Age: ${this.age}`);
    }
}

class Employee extends Person 
{
    department: string;
    salary: number;

    constructor(firstNameArg: string, sexArg: string, physicalAddressArg: string, ageArg: number, departmentArg: string, salaryArg: number)
    {
        super(firstNameArg, sexArg, physicalAddressArg, ageArg);
        this.department = departmentArg;
        this.salary = salaryArg;
    }

    newSalary(): number 
    {
        return (this.salary * 0.4) + this.salary;
    }

    employeeDetails(): void 
    {
        super.displayDetails();
        console.log(`Department: ${this.department}`);
        console.log(`Salary: ${this.salary}`);
    }


}

let employee_2 = new Employee("Jonathan", "male", "Waithaka Kikuyu Road, Nairobi", 26, "IT Department", 60000);

console.log();
employee_2.employeeDetails();
let employee_2_newSalary: number = employee_2.newSalary();
console.log(`New salary: ${employee_2_newSalary}`);


class BankAccount 
{
    accountNumber: string;
    _balance: number = 0;

    constructor(accountNumberArg: string)
    {
        this.accountNumber = accountNumberArg;
    }

    get balance(): number
    {
        return this._balance;
    }

    deposit(amount: number)
    {
        this._balance += amount;
    }

    withdraw(amount: number)
    {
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


