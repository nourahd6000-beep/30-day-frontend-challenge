const heading = document.querySelector("h1");
const list = document.querySelector("ul");
const image = document.querySelector("img");
const button = document.querySelector("button");

heading.textContent = "Hello from JavaScript";
heading.style.color = "teal";

heading.classList.add("highlight");
heading.classList.toggle("highlight");
heading.classList.remove("highlight");

image.src = "images/sunset.jpg";
image.alt = "A beautiful sunset"

const item = document.createElement("li");
item.textContent = "A new list item";
list.append(item);

const moods = [
    {title:"Good Morning", color:"lightskyblue",},
    {title:"Good Afternoon", color:"yellow"},
    {title:"Good Night", color:"navy"},

];

let moodIndex = 0;

function applyMood(){

    heading.textContent = moods[moodIndex].title;
    document.body.style.backgroundColor = moods[moodIndex].color;
}
moodIndex++;

if (moodIndex === moods.length) {
    moodIndex = 0;
}

button.addEventListener("click", () => {
  moodIndex = (moodIndex + 1) % moods.length;
  applyMood();
});

applyMood();
