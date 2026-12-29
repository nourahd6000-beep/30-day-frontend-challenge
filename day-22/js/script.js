const hobbies = ["reading", "cooking", "crafts", "games", "relaxing"];
console.log("Hobbies:", hobbies);
console.log("First item:", hobbies[0]);
console.log("Number of items:", hobbies.length);

hobbies.push("eating");
console.log("Added item:", hobbies);

hobbies.pop("eating");
console.log("Removed last item:", hobbies)

for(let i = 1; i <= 10; i++){
    console.log(i);
}

const table=2;
for(let i = 1; i <= 12; i++){
    console.log(`${table} x ${i} = ${table * i}`);
}

for (const hobby of hobbies){
    console.log("I enjoy " + hobby)
}

let countdown = 5;
while (countdown > 0){
    console.log(countdown);
    countdown--;
}
console.log("GO!");

const numbers = [2,4,6,8,10];
let total = 0;
for (let i = 0; i < numbers.length; i++){
    total += numbers[i];
}
console.log("The total is", + total);