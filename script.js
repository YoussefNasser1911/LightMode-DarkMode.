const toggle = document.getElementById('toggle');
const body = document.querySelector('body');

toggle.addEventListener('click', function(){
    this.classList.toggle('bi-moon');
    if(this.classList.toggle('bi-brightness-high-fill')){
        body.style.background = 'white';
        body.style.color = 'black';
        body.style.transition = '2s';
    }
    else{
        body.style.background = 'black';
        body.style.color = 'white';
        body.style.transition = '2s';
    }
});


function updateClock() {
    let now = new Date();
    let hours = now.getHours().toString().padStart(2, '0');
    let minutes = now.getMinutes().toString().padStart(2, '0');
    let seconds = now.getSeconds().toString().padStart(2, '0');
    let AmPm = hours >= 12 ? 'PM' : 'AM';

    hours = hours %12;
    hours = hours ? hours:12;


    document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}:${AmPm}`;
}

setInterval(updateClock, 1000);

updateClock();