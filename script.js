const words = [
    "Computer Science Student",
    "Python Developer",
    "AI Enthusiast",
    "Cyber Security Learner",
    "Problem Solver"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typing = document.getElementById("typing");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typing.textContent = currentWord.substring(0, charIndex);
        charIndex++;

        if (charIndex > currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typing.textContent = currentWord.substring(0, charIndex);
        charIndex--;

        if (charIndex < 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 40 : 90);

}

typeEffect();
const glow=document.getElementById("cursor-glow");

document.addEventListener("mousemove",(e)=>{

glow.style.left=e.clientX+"px";

glow.style.top=e.clientY+"px";

});
/*=========================
COUNTER
=========================*/

const counters=document.querySelectorAll(".counter");

counters.forEach(counter=>{

const updateCounter=()=>{

const target=+counter.getAttribute("data-target");

const count=+counter.innerText;

const increment=target/60;

if(count<target){

counter.innerText=Math.ceil(count+increment);

setTimeout(updateCounter,25);

}

else{

counter.innerText=target+"+";

}

};

updateCounter();

});
const hidden=document.querySelectorAll("section");

const observer=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

});

hidden.forEach(el=>{

el.classList.add("hidden");

observer.observe(el);

});
const sections=document.querySelectorAll("section");
const navLinks=document.querySelectorAll(".nav-links a");

window.addEventListener("scroll",()=>{

let current="";

sections.forEach(section=>{

const sectionTop=section.offsetTop-150;

if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});

navLinks.forEach(link=>{

link.classList.remove("active");

if(link.getAttribute("href")==="#"+current){

link.classList.add("active");

}

});

});
/*=========================
THEME
=========================*/

const themeIcon=document.getElementById("themeIcon");

themeIcon.onclick=()=>{

document.body.classList.toggle("light");

if(document.body.classList.contains("light")){

themeIcon.className="fas fa-sun";

}else{

themeIcon.className="fas fa-moon";

}

};
/*=========================
MENU
=========================*/

const menu=document.querySelector(".menu-btn");

const nav=document.querySelector(".nav-links");

menu.onclick=()=>{

nav.classList.toggle("show");

};
/*=========================
PRELOADER
=========================*/

window.onload=()=>{

document.getElementById("loader").style.display="none";

};
