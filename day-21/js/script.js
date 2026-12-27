// arithmetic operators and shortcuts
let count = 10;
count += 2;  // 12
count ++ ;   // 13
console.log("count", count);
console.log("count - 2", count - 2);
console.log("count + 2", count + 2);
console.log("count * 2", count * 2);
console.log("count / 2", count / 2);
console.log("count % 2", count % 2);

// comparison operators
console.log("count > 2", count > 2);
console.log("count < 2", count < 2);
console.log("count <= 2", count <= 2);
console.log("count >= 2", count >= 2);
console.log("strictEquality", "13" === 13);
console.log("structEquality", "13" === "13");
console.log("strictNequality", "13" !== 13);

// voting checker
const age = Number(prompt("Enter your age"));

if (age >= 18){
    console.log("You can vote.")
} else{
    console.log("You can not vote.")
}

// grade program
const score = Number(prompt("Enter your score"));

if (score >= 70){
    console.log("Grade A");
}
else if (score >= 60){
    console.log("Grade B")
}
else if (score >= 50){
    console.log("Grade C")
}
else if (score >= 40){
    console.log("Grade D")
}
else {
    console.log("Grade F")
}

// logical operators

const username = String(prompt("Enter your username"));
const password = Number(prompt("Input password"));

if (username === "Amarya" && password === 0o05){
    console.log("Valid access")
}
else {
    console.log("Invalid access")
}

const day = "Sunday"
const isWeekend = day === "Saturday" || day === "Sunday";
console.log(isWeekend);

