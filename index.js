
let username = "Erick";
let goal = ` 
- be good at sales.
- be a full stack developer.`;
let button = document.querySelector("#showGoalsBtn");
let output = document.querySelector("#goalsOutput");

function introduceMyself() {
    console.log("My name is", username)
    console.log("My goal is", goal)
    console.log("I'm currently working toward my goal")
}

button.addEventListener("click", function() {
    output.textContent = goal;
});