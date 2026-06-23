/* ==========================================
   ELEMENTOS
========================================== */

const slides = document.querySelectorAll(".slide");
const audio = document.getElementById("bgMusic");
const playButton = document.getElementById("playButton");
const introScreen = document.getElementById("introScreen");
const floatingContainer = document.querySelector(".floating-container");

/* ==========================================
   CARROSSEL
========================================== */

let currentSlide = 0;

function changeSlide() {

    slides[currentSlide].classList.remove("active");

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    slides[currentSlide].classList.add("active");
}

setInterval(changeSlide, 5000);

/* ==========================================
   ÁUDIO
========================================== */

playButton.addEventListener("click", () => {

    audio.play();

    introScreen.style.transition = "1.2s";

    introScreen.style.opacity = "0";

    setTimeout(() => {
        introScreen.style.display = "none";
    }, 1200);

});

/* ==========================================
   CHUVA DE FLORES E CORAÇÕES
========================================== */

const elements = [
    "🫂",
    "💖",
    "💘",
    "🌹",
    "🌺",
    "🌸",
    "🤍"

];

function createFloatingItem() {

    const item = document.createElement("div");

    item.classList.add("floating-item");

    item.innerHTML =
        elements[
        Math.floor(
        Math.random() * elements.length
        )
    ];

    const size =
        Math.random() * 25 + 15;

    item.style.fontSize =
        size + "px";

    item.style.left =
        Math.random() * 100 + "vw";

    item.style.opacity =
        Math.random() * 0.5 + 0.2;

    item.style.animationDuration =
        Math.random() * 10 + 10 + "s";

    floatingContainer.appendChild(item);

    setTimeout(() => {
        item.remove();
    }, 20000);

}

setInterval(createFloatingItem, 350);

/* ==========================================
   FADE-IN AO ROLAR
========================================== */

const sections =
document.querySelectorAll(".fade-section");

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},

{
threshold:0.15
}

);

sections.forEach(section=>{

observer.observe(section);

});

/* ==========================================
   EFEITO EXTRA DE BRILHO
========================================== */

document.addEventListener("mousemove",(e)=>{

const glow =
document.querySelector(".hero-glow");

if(!glow) return;

const x =
(e.clientX /
window.innerWidth) * 50;

const y =
(e.clientY /
window.innerHeight) * 50;

glow.style.transform =
`translate(${x}px, ${y}px)`;

});

/* ==========================================
   INICIA PRIMEIRA FOTO
========================================== */

if(slides.length > 0){

slides[0].classList.add("active");

}

/* ==========================================
   PRÉ-LOAD DAS IMAGENS
========================================== */

slides.forEach(img=>{

const preload =
new Image();

preload.src = img.src;

});