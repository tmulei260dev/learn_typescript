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

interface Employee extends Adult {
    department: string;
    tribe: string;
};

function printEmployee(someEmployee: Employee): void 
{
    printAdult(someEmployee);
    console.log(`Department: ${someEmployee.department}`);
    console.log(`Tribe: ${someEmployee.tribe}`);
}

let employee1: Employee = {
    adultName: "Josh Wafula",
    adultWeight: 63.94,
    maritalStatus: false,
    department: "IT department",
    tribe: "Luhya",
}

let employee2: Employee = {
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
    if(typeof padding === "number")
    {
        return " ".repeat(padding) + input;
    }
    else(typeof padding === "string")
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


