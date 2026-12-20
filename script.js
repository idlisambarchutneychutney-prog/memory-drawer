const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");
const drawerSound = new Audio("drawer.mp3");
let x = 0;
let y = 0;
let currentlyOpen = null;

document.onkeydown = function (event) {
    if (!event.key.includes("Arrow")) return;
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    x = Math.max(0, Math.min(600, x));
    y = Math.max(0, Math.min(300, y));
    glass.style.left = (x - 10) + "px";
    glass.style.top = (y - 10) + "px";
    stage.className = "stage";
    let foundCandy = null;
    for (const candy of candies) {


        if (
            x === candy.offsetLeft &&
            y === candy.offsetTop
        ) {
            candy.classList.add("big");
            foundCandy = candy;
        } else {
            candy.classList.remove("big");
        }
    }
    if (foundCandy) {

        stage.classList.add("open-" + foundCandy.id);
        if (currentlyOpen !== foundCandy.id) {
            drawerSound.currentTime = 0;
            drawerSound.play().catch(error => {
                console.log("Sound could not play:", error);
            });
        }
        currentlyOpen = foundCandy.id;
    } else {
        currentlyOpen = null;
    }
};