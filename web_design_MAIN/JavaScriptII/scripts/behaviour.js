let images = document.querySelector("#images");
let imageToggle = document.querySelector("#toggle-images");
let themeToggle = document.querySelector("#theme-icon");
let singleImage = document.querySelector("#single-image");

let menu = document.querySelector(".menu");
let hamburger = document.querySelector(".hamburger");

let body = document.querySelector("body");
let h1 = document.querySelector("#header-link");
let imagesOn = true;


/* I changed the texted in the toggle images as well as a css value!! 
I also did the hamburger menu which changes css elements by toggling the active class!*/

function toggleHamburger()
{
    hamburger.classList.toggle('active')
    menu.classList.toggle('active');
}

function toggleImages()
{
    if(imagesOn == true)
    {
        images.style.opacity = 0;
        imageToggle.textContent = "Toggle Home Page Images On";
        imagesOn = false;
    }
    else{
        images.style.opacity = 100;
        imageToggle.textContent = "Toggle Home Page Images Off";
        imagesOn = true;
    }

}

function toggleTheme()
{
    body.classList.toggle('dark');
    h1.classList.toggle('dark');
    menu.classList.toggle('dark');
}

hamburger.addEventListener('click', toggleHamburger);

imageToggle.addEventListener('click', toggleImages);

themeToggle.addEventListener('click', toggleTheme);




