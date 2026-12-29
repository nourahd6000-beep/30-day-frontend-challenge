// Greeting function
function greet(name="friend"){
    console.log(`Hello, ${name}!`);
}

greet("Noora");
greet("Rani");
greet("Amal");

function add(a,b){
    return a + b;
}

const sum = add(5,5);
console.log("Sum:", sum);

function calculateDiscount(price, percent){
   return price - (price * percent)/100;
}
console.log("Discount price:", calculateDiscount(50,20));

function isAdult(age){
    return age >= 18;
}
const userAge = 20;
if (isAdult(userAge)){
    console.log("Access granted.");
} else{
    console.log("Access denied")
}

const addArrow = (a,b) => a+b;
console.log("Arrow sum:", addArrow(5,5));

function greetDefault(name = "friend"){
    return `Hello, ${name}!`;
}
console.log(greetDefault());
console.log(greetDefault("Nora"));

function scopeDemo() {
  const secret = "I like food.";
  console.log( secret);
}
scopeDemo();


