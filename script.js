function calculateResult(){

let tech = 0;
let business = 0;
let creative = 0;

let answers = document.querySelectorAll("input[type=radio]:checked");

answers.forEach((answer) => {
if(answer.value === "tech") tech++;
if(answer.value === "business") business++;
if(answer.value === "creative") creative++;
});

localStorage.setItem("tech", tech);
localStorage.setItem("business", business);
localStorage.setItem("creative", creative);

window.location.href = "result.html";
}