let introExitButton2 = document.getElementById('introExitButton2');
let youtubeExitButton = document.querySelector('#youtubeExitButton');

let introText2 = document.getElementById('introText2');
let youtube = document.querySelector('#youtube');

let introTextIcon2 = document.getElementById('introTextIcon2');
let youtubeIcon = document.querySelector('#youtubeIcon');


introExitButton2.addEventListener('click', function(){
    introText2.classList.add('unactive');
});

youtubeExitButton.addEventListener('click', function(){
    youtube.classList.add('unactive');
});



introTextIcon2.addEventListener('click', function(){
    introText2.classList.remove('unactive');
});
youtubeIcon.addEventListener('click', function(){
    youtube.classList.remove('unactive');
});