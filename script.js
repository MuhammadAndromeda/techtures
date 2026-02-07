const short = document.getElementById('short');

function bars(){
    short.classList.replace('translate-x-full', 'translate-x-0');
}

function cancel(){
    short.classList.replace('translate-x-0', 'translate-x-full');
}