let time = document.getElementById("time");

let introExitButton = document.querySelector("#introExitButton");
let celesteExitButton = document.querySelector("#celesteExitButton");
let illuminateExitButton = document.querySelector("#illuminateExitButton");
let sumoExitButton = document.querySelector("#sumoExitButton");
let devilsExitButton = document.querySelector("#devilsExitButton");
let revolverExitButton = document.querySelector("#revolverExitButton");
let subratExitButton = document.querySelector("#subratExitButton");
let armTightExitButton = document.querySelector("#armTightExitButton");


let introText = document.getElementById('introText');
let celesteClone = document.getElementById('celesteClone');
let illuminate = document.querySelector('#illuminate');
let superSumo = document.querySelector('#superSumo');
let dealWithTheDevils = document.querySelector('#dealWithTheDevils');
let reverbRevolver = document.querySelector('#reverbRevolver');
let subrat = document.querySelector('#subrat');
let armTight = document.querySelector('#armTight');


let introTextIcon = document.getElementById('introTextIcon');
let celesteCloneIcon = document.getElementById('celesteCloneIcon');
let illuminateIcon = document.querySelector('#illuminateIcon');
let superSumoIcon = document.querySelector('#superSumoIcon');
let dealWithTheDevilsIcon = document.querySelector('#dealWithTheDevilsIcon');
let reverbRevolverIcon = document.querySelector('#reverbRevolverIcon');
let subratIcon = document.querySelector('#subratIcon');
let armTightIcon = document.querySelector('#armTightIcon');



let celesteSrc = "https://itch.io/embed-upload/21694071?color=b86f50";
let illuminateSrc = "https://itch.io/embed-upload/18071174?color=000000";
let sumoSrc = "https://itch.io/embed-upload/17473579?color=BCD6F7";
let devilsSrc = "https://itch.io/embed-upload/18356712?color=000000";
let revolverSrc = "https://itch.io/embed-upload/21694760?color=000000";
let subratSrc = "https://itch.io/embed-upload/20577500?color=333333";
let armTightSrc = "https://itch.io/embed-upload/16508585?color=97eaf7";






function SetTime()
{
    let date = new Date();
    let hours = date.getHours();
    let mins = date.getMinutes();
    let secs = date.getSeconds();

    if(secs < 10)
    {
        secs = "0" + secs;
    }
    if(mins < 10)
    {
        mins = "0" + mins;
    }
    time.textContent = hours + ": " + mins + ": " + secs


}
setInterval(SetTime);


introExitButton.addEventListener('click', function(){
    introText.classList.add('unactive');
});

celesteExitButton.addEventListener('click', function(){
    celesteClone.classList.add('unactive');
    document.celesteClone.querySelector('iframe').src = "";
});
illuminateExitButton.addEventListener('click', function(){
    illuminate.classList.add('unactive');
    illuminate.querySelector('iframe').src = "";
});
sumoExitButton.addEventListener('click', function(){
    superSumo.classList.add('unactive');
    superSumo.querySelector('iframe').src = "";
});
devilsExitButton.addEventListener('click', function(){
    dealWithTheDevils.classList.add('unactive');
    dealWithTheDevils.querySelector('iframe').src = "";
});
revolverExitButton.addEventListener('click', function(){
    reverbRevolver.classList.add('unactive');
    reverbRevolver.querySelector('iframe').src = "";
});
subratExitButton.addEventListener('click', function(){
    subrat.classList.add('unactive');
    subrat.querySelector('iframe').src = "";
});
armTightExitButton.addEventListener('click', function(){
    armTight.classList.add('unactive');
    armTight.querySelector('iframe').src = "";
});



introTextIcon.addEventListener('click', function(){
    introText.classList.remove('unactive');
});
celesteCloneIcon.addEventListener('click', function(){
    celesteClone.classList.remove('unactive');
    celesteClone.querySelector('iframe').src = celesteSrc;
});
illuminateIcon.addEventListener('click', function(){
    illuminate.classList.remove('unactive');
    illuminate.querySelector('iframe').src = illuminateSrc;
});
superSumoIcon.addEventListener('click', function(){
    superSumo.classList.remove('unactive');
    superSumo.querySelector('iframe').src = sumoSrc;
});
dealWithTheDevilsIcon.addEventListener('click', function(){
    dealWithTheDevils.classList.remove('unactive');
    dealWithTheDevils.querySelector('iframe').src = devilsSrc;
});
reverbRevolverIcon.addEventListener('click', function(){
    reverbRevolver.classList.remove('unactive');
    reverbRevolver.querySelector('iframe').src = revolverSrc;
});
subratIcon.addEventListener('click', function(){
    subrat.classList.remove('unactive');
    subrat.querySelector('iframe').src = subratSrc;
});
armTightIcon.addEventListener('click', function(){
    armTight.classList.remove('unactive');
    armTight.querySelector('iframe').src = armTightSrc;
});

