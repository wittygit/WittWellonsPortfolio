let time = document.getElementById("time");

let introExitButton = document.querySelector("#introExitButton");
let celesteExitButton = document.querySelector("#celesteExitButton");
let illuminateExitButton = document.querySelector("#illuminateExitButton");
let sumoExitButton = document.querySelector("#sumoExitButton");
let devilsExitButton = document.querySelector("#devilsExitButton");
let revolverExitButton = document.querySelector("#revolverExitButton");
let zoomiesExitButton = document.querySelector("#zoomiesExitButton");
let armTightExitButton = document.querySelector("#armTightExitButton");


let introText = document.getElementById('introText');
let celesteClone = document.getElementById('celesteClone');
let illuminate = document.querySelector('#illuminate');
let superSumo = document.querySelector('#superSumo');
let dealWithTheDevils = document.querySelector('#dealWithTheDevils');
let reverbRevolver = document.querySelector('#reverbRevolver');
let zoomies = document.querySelector('#zoomies');
let armTight = document.querySelector('#armTight');


let introTextIcon = document.getElementById('introTextIcon');
let celesteCloneIcon = document.getElementById('celesteCloneIcon');
let illuminateIcon = document.querySelector('#illuminateIcon');
let superSumoIcon = document.querySelector('#superSumoIcon');
let dealWithTheDevilsIcon = document.querySelector('#dealWithTheDevilsIcon');
let reverbRevolverIcon = document.querySelector('#reverbRevolverIcon');
let zoomiesIcon = document.querySelector('#zoomiesIcon');
let armTightIcon = document.querySelector('#armTightIcon');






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
});
illuminateExitButton.addEventListener('click', function(){
    illuminate.classList.add('unactive');
});
sumoExitButton.addEventListener('click', function(){
    superSumo.classList.add('unactive');
});
devilsExitButton.addEventListener('click', function(){
    dealWithTheDevils.classList.add('unactive');
});
revolverExitButton.addEventListener('click', function(){
    reverbRevolver.classList.add('unactive');
});
zoomiesExitButton.addEventListener('click', function(){
    zoomies.classList.add('unactive');
});
armTightExitButton.addEventListener('click', function(){
    armTight.classList.add('unactive');
});






introTextIcon.addEventListener('click', function(){
    introText.classList.remove('unactive');
});
celesteCloneIcon.addEventListener('click', function(){
    celesteClone.classList.remove('unactive');
    console.log('clicked');
});
illuminateIcon.addEventListener('click', function(){
    illuminate.classList.remove('unactive');
});
superSumoIcon.addEventListener('click', function(){
    superSumo.classList.remove('unactive');
});
dealWithTheDevilsIcon.addEventListener('click', function(){
    dealWithTheDevils.classList.remove('unactive');
});
reverbRevolverIcon.addEventListener('click', function(){
    reverbRevolver.classList.remove('unactive');
});
zoomiesIcon.addEventListener('click', function(){
    zoomies.classList.remove('unactive');
});
armTightIcon.addEventListener('click', function(){
    armTight.classList.remove('unactive');
});

