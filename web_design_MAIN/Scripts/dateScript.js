let date = new Date().getDay();
let text = "Hi, I am Witt Wellons, a sophmore in the NYU Game Center, and welcome to my Web Design class website!! Today is {Error}, so I am probably cramming my web design, animation, or Competition Reality Games Homework! :)";
let svgCircleColor = ""

let body = document.body;
let h1 = document.querySelector("h1");
let p = document.querySelector("p");
let themeToggle = document.querySelector(".theme-toggle");

if(date == 0)
{
    text = "Hi, I am Witt Wellons, a sophmore in the NYU Game Center, and welcome to my Web Design class website!! Today is Sunday, so I am probably cramming my web design, animation, or Competition Reality Games Homework! :)"
}

else if(date == 1)
{
    text = "Hi, I am Witt Wellons, a sophmore in the NYU Game Center, and welcome to my Web Design class website!! Today is Monday, so I have Web Design, Competition Reality Games, and Animation classes! :)"
}

else if(date == 2)
{
    text = "Hi, I am Witt Wellons, a sophmore in the NYU Game Center, and welcome to my Web Design class website!! Today is Tuesday, so I have the day off! :)"
}

else if(date == 3)
{
    text = "Hi, I am Witt Wellons, a sophmore in the NYU Game Center, and welcome to my Web Design class website!! Today is Wednesday, so I have Animation and Web Design classes! :)"
}

else if(date == 4)
{
    text = "Hi, I am Witt Wellons, a sophmore in the NYU Game Center, and welcome to my Web Design class website!! Today is Thursday, so I have the day off again! :)"
}

else if(date == 5)
{
    text = "Hi, I am Witt Wellons, a sophmore in the NYU Game Center, and welcome to my Web Design class website!! Today is Friday, so I have Audio for Games Class! :)"
}

else if(date == 6)
{
    text = "Hi, I am Witt Wellons, a sophmore in the NYU Game Center, and welcome to my Web Design class website!! Today is Saturday, so I am sleeping!! :)"
}

if(date == 1 || date == 3)
{
    svgCircleColor = "#0a4b88"
}
else
{
    svgCircleColor = "#76b5eb"
}

document.getElementById("dateText").innerHTML = text;
document.getElementById("svgCircle").setAttribute("fill", svgCircleColor);

function toggleTheme() {
    body.classList.toggle("dark");
    h1.classList.toggle("dark");
    p.classList.toggle("dark");
}

themeToggle.addEventListener("click", toggleTheme);



