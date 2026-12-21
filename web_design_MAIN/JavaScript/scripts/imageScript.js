let wittImg = document.getElementById("witt");
let wittWidth = wittImg.width;
let wittHeight = wittImg.height;

let randX = Math.random() * window.innerWidth;
let randY = Math.random() * window.innerHeight;

if (randX > window.innerWidth - wittWidth)
{
    randX = window.innerWidth - wittWidth;
}
if (randY > window.innerHeight - wittHeight)
{
    randY = window.innerHeight - wittHeight;
}

wittImg.style.left = randX + "px";
wittImg.style.top = randY + "px";