window.addEventListener('load',()=>{

  const loader = document.getElementById('loader')

  setTimeout(()=>{

    loader.style.opacity = '0'

    setTimeout(()=>{
      loader.style.display = 'none'
    },1000)

  },2500)

})

// MUSIC

const music =
document.getElementById('bgMusic')

const playBtn =
document.getElementById('playBtn')

const pauseBtn =
document.getElementById('pauseBtn')

const vinyl =
document.querySelector('.vinyl')

/* PLAY */

playBtn.addEventListener('click',()=>{

  music.play()

  vinyl.style.animationPlayState =
  'running'

})

/* PAUSE */

pauseBtn.addEventListener('click',()=>{

  music.pause()

  vinyl.style.animationPlayState =
  'paused'

})

// COUNTDOWN

const birthday = new Date('April 4, 2027 00:00:00').getTime()

setInterval(()=>{

  const now = new Date().getTime()

  const distance = birthday - now

  const days = Math.floor(distance / (1000 * 60 * 60 * 24))

  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))

  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))

  const seconds = Math.floor((distance % (1000 * 60)) / 1000)

  document.getElementById('days').innerHTML = days
  document.getElementById('hours').innerHTML = hours
  document.getElementById('minutes').innerHTML = minutes
  document.getElementById('seconds').innerHTML = seconds

},1000)

/* efek sparkle random */

const card = document.querySelector(".letter-card");

setInterval(() => {

  const sparkle = document.createElement("span");

  sparkle.classList.add("sparkle");

  sparkle.style.position = "absolute";
  sparkle.style.width = "8px";
  sparkle.style.height = "8px";
  sparkle.style.borderRadius = "50%";
  sparkle.style.background = "white";
  sparkle.style.boxShadow = "0 0 15px white";

  sparkle.style.top = Math.random() * 100 + "%";
  sparkle.style.left = Math.random() * 100 + "%";

  sparkle.style.opacity = "1";
  sparkle.style.pointerEvents = "none";

  sparkle.style.animation = "sparkleAnim 1.5s linear forwards";

  card.appendChild(sparkle);

  setTimeout(() => {
    sparkle.remove();
  }, 1500);

}, 300);

/* tambah keyframes via js */
const style = document.createElement("style");

style.innerHTML = `
@keyframes sparkleAnim{
  0%{
    transform:scale(0);
    opacity:1;
  }

  50%{
    transform:scale(1.5);
    opacity:1;
  }

  100%{
    transform:scale(0);
    opacity:0;
  }
}
`;

document.head.appendChild(style);
