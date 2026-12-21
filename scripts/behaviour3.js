let introExitButton3 = document.getElementById('introExitButton3');

let introText3 = document.getElementById('introText3');

let introTextIcon3 = document.getElementById('introTextIcon3');


introExitButton3.addEventListener('click', function(){
    introText3.classList.add('unactive');
});


introTextIcon3.addEventListener('click', function(){
    introText3.classList.remove('unactive');
});
