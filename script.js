function changeHero() {
const colors = [
    "linear-gradient(to right, #00bcd4, #2196f4)",
    "linear-gradient(to right, #ff5722, #ff9800)",
    "linear-gradient(to right, #4caf50, #8bc34a)"
]

let index = 0;

setInterval(() =>{
    document.getElementById("hero").style.background = colors[index];
    index = (index + 1) % colors.length;
}, 3000);
}
changeHero();