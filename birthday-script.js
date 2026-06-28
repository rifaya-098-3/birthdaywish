/* ==========================================
   LOADER
========================================== */

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");

    if(loader){
        loader.style.display = "none";
    }

});

/* ==========================================
   TYPEWRITER INTRO
========================================== */

const introTitle =
document.getElementById("intro-title");

const introText =
"Before this day ends... there is something I want you to know.";

let introIndex = 0;

function typeWriter(){

    if(!introTitle) return;

    if(introIndex < introText.length){

        introTitle.innerHTML +=
        introText.charAt(introIndex);

        introIndex++;

        setTimeout(typeWriter,60);

    }

}

if(introTitle){

    typeWriter();

}

/* ==========================================
   BEGIN BUTTON SCROLL
========================================== */

const beginBtn =
document.getElementById("beginBtn");

if(beginBtn){

    beginBtn.addEventListener("click", () => {

        const hero =
        document.querySelector(".hero");

        if(hero){

            hero.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

}

/* ==========================================
   STAR GENERATOR
========================================== */

const starsContainer =
document.getElementById("stars-container");

function createStars(){

    if(!starsContainer) return;

    for(let i=0;i<250;i++){

        const star =
        document.createElement("div");

        star.classList.add("star");

        star.style.left =
        Math.random()*100 + "vw";

        star.style.top =
        Math.random()*100 + "vh";

        star.style.animationDelay =
        Math.random()*5 + "s";

        star.style.opacity =
        Math.random();

        const size =
        Math.random()*3 + 1;

        star.style.width =
        size + "px";

        star.style.height =
        size + "px";

        starsContainer.appendChild(star);

    }

}

createStars();

/* ==========================================
   SHOOTING STARS
========================================== */

function createShootingStar(){

    if(!starsContainer) return;

    const star =
    document.createElement("div");

    star.style.position = "absolute";

    star.style.width = "120px";

    star.style.height = "2px";

    star.style.background =
    "linear-gradient(to right,white,transparent)";

    star.style.left =
    Math.random()*100 + "vw";

    star.style.top =
    Math.random()*40 + "vh";

    star.style.transform =
    "rotate(-25deg)";

    star.style.opacity = "1";

    starsContainer.appendChild(star);

    let posX = 0;

    const interval =
    setInterval(()=>{

        posX += 15;

        star.style.transform =
        `translate(${posX}px,${posX}px) rotate(-25deg)`;

        if(posX > 800){

            clearInterval(interval);

            star.remove();

        }

    },20);

}

setInterval(createShootingStar,8000);

/* ==========================================
   FLOATING HEARTS
========================================== */

const heartsContainer =
document.getElementById("hearts-container");

function createHeart(){

    if(!heartsContainer) return;

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "💙";

    heart.style.left =
    Math.random()*100 + "vw";

    heart.style.animationDuration =
    (Math.random()*6 + 5) + "s";

    heart.style.fontSize =
    (Math.random()*20 + 15) + "px";

    heartsContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },10000);

}

setInterval(createHeart,1200);

/* ==========================================
   SCROLL REVEAL
========================================== */

const reveals =
document.querySelectorAll(".reveal");

function revealElements(){

    const trigger =
    window.innerHeight * 0.85;

    reveals.forEach(element=>{

        const top =
        element.getBoundingClientRect().top;

        if(top < trigger){

            element.classList.add("active");

        }

    });

}

window.addEventListener(
"scroll",
revealElements
);

revealElements();

/* ==========================================
   SECRET STAR MESSAGES
========================================== */

const secretStars =
document.querySelectorAll(".secret-star");

const secretMessage =
document.getElementById("secretMessage");

secretStars.forEach(star=>{

    star.addEventListener("click",()=>{

        if(secretMessage){

            secretMessage.innerHTML =
            star.dataset.msg;

            secretMessage.style.opacity = "0";

            setTimeout(()=>{

                secretMessage.style.opacity = "1";

            },100);

        }

    });

});

/* ==========================================
   MEMORY JAR
========================================== */

const memories = [

    " The first day we met.",

    " The first time we talked.",

    " That library moment.",

    " The first time I fed you.",

    " Every fight only made our bond stronger.",

    " Thank you for coming into my life.",

    " Happy Birthday, Paa."

];

const memoryBtn = document.getElementById("memoryBtn");
const memoryOutput = document.getElementById("memoryOutput");

memoryBtn.addEventListener("click", () => {

    const random = Math.floor(Math.random() * memories.length);

    memoryOutput.innerHTML = memories[random];

});

/* ==========================================
   POLAROID HOVER EFFECT
========================================== */

const polaroids =
document.querySelectorAll(".polaroid");

polaroids.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.zIndex = "100";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.zIndex = "1";

    });

});

/* ==========================================
   LETTER FADE EFFECT
========================================== */

const letterCard =
document.querySelector(".letter-card");

if(letterCard){

    letterCard.style.opacity = "0";

    const observer =
    new IntersectionObserver(entries=>{

        entries.forEach(entry=>{

            if(entry.isIntersecting){

                letterCard.style.transition =
                "2s";

                letterCard.style.opacity = "1";

            }

        });

    });

    observer.observe(letterCard);

}

/* ==========================================
   FINAL SURPRISE
========================================== */

const finalBtn =
document.getElementById("finalBtn");

const cinematicEnding =
document.getElementById(
"cinematicEnding"
);

const humsafar =
document.getElementById(
"humsafar"
);

if(finalBtn){

    finalBtn.addEventListener("click",()=>{
            
        createFirework();
        
        cinematicEnding.style.display =
        "flex";

        if(humsafar){

            humsafar.volume = 0.6;

            humsafar.play().catch(()=>{

                console.log(
                "Music requires interaction."
                );

            });

        }

        animateEnding();

    });

}

/* ==========================================
   CINEMATIC TEXT ANIMATION
========================================== */

function animateEnding(){

    const paragraphs =
    document.querySelectorAll(".ending-text p");

    const heading =
    document.querySelector(".ending-text h1");

    paragraphs.forEach(p => {

        p.style.opacity = "0";

    });

    heading.style.opacity = "0";

    let delay = 1000;

    paragraphs.forEach(p => {

        setTimeout(() => {

            p.style.transition = "2s";
            p.style.opacity = "1";

        }, delay);

        delay += 2500;

    });

    setTimeout(() => {

        heading.style.transition = "3s";
        heading.style.opacity = "1";

    }, delay);

}
/* ==========================================
   PARALLAX EFFECT
========================================== */

window.addEventListener("scroll",()=>{

    const scrollY =
    window.scrollY;

    const stars =
    document.getElementById(
    "stars-container"
    );

    if(stars){

        stars.style.transform =
        `translateY(${scrollY*0.2}px)`;

    }

});

/* ==========================================
   SECTION FADE IN
========================================== */

/* ==========================================
   RANDOM TWINKLE BOOST
========================================== */

setInterval(()=>{

    const stars =
    document.querySelectorAll(".star");

    const randomStar =
    stars[
    Math.floor(
    Math.random()*stars.length
    )
    ];

    if(randomStar){

        randomStar.style.boxShadow =
        "0 0 15px white";

        setTimeout(()=>{

            randomStar.style.boxShadow =
            "none";

        },1000);

    }

},1200);

/* ==========================================
   END
========================================== */
const kbSlides =
document.querySelectorAll(".kb-slide");

let kbIndex = 0;

setInterval(()=>{

if(!kbSlides.length) return;

kbSlides[kbIndex].classList.remove("active");

kbIndex++;

if(kbIndex >= kbSlides.length){
kbIndex = 0;
}

kbSlides[kbIndex].classList.add("active");

},7000);
const cursor =
document.querySelector(".cursor");

if(cursor){

document.addEventListener("mousemove",(e)=>{

cursor.style.left = e.clientX + "px";
cursor.style.top = e.clientY + "px";

});

}
/* FIREWORKS */

const fireCanvas = document.getElementById("fireworks");

if(fireCanvas){

const ctx = fireCanvas.getContext("2d");

fireCanvas.width = window.innerWidth;
fireCanvas.height = window.innerHeight;

let particles = [];

function createFirework(){

    const x = Math.random() * fireCanvas.width;
    const y = Math.random() * fireCanvas.height / 2;

    for(let i=0;i<80;i++){

        particles.push({

            x:x,
            y:y,

            dx:(Math.random()-0.5)*8,
            dy:(Math.random()-0.5)*8,

            life:100

        });

    }

}

function animateFireworks(){

    ctx.clearRect(
        0,
        0,
        fireCanvas.width,
        fireCanvas.height
    );

    particles.forEach((p,index)=>{

        p.x += p.dx;
        p.y += p.dy;

        p.life--;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            2,
            0,
            Math.PI*2
        );

        ctx.fillStyle =
        `rgba(96,165,250,${
            p.life/100
        })`;

        ctx.fill();

        if(p.life <= 0){

            particles.splice(index,1);

        }

    });

    requestAnimationFrame(
        animateFireworks
    );

}

animateFireworks();

setInterval(
    createFirework,
    1500
);

}
function checkPassword(){

    const password = document.getElementById("passwordInput").value;

    const correctPassword = "10/09/2025";

    if(password === correctPassword){

        document.getElementById("passwordScreen").style.display = "none";

        document.getElementById("website").style.display = "block";

    }
    else{

        document.getElementById("errorMessage").innerHTML = "Wrong Password!";
    }

}
function goToSection(selector) {

    const section = document.querySelector(selector);

    if (section) {
        section.scrollIntoView({
            behavior: "smooth"
        });
    }

}
const timelineBtn = document.getElementById("timelineBtn");

if (timelineBtn) {

    timelineBtn.addEventListener("click", () => {

        document.querySelector(".reasons").scrollIntoView({
            behavior: "smooth"
        });

    });

}
function scrollToSection(buttonId, sectionSelector) {

    const button = document.getElementById(buttonId);

    if (button) {

        button.addEventListener("click", function () {

            document.querySelector(sectionSelector).scrollIntoView({
                behavior: "smooth"
            });

        });

    }

}

scrollToSection("beginBtn", ".hero");
scrollToSection("heroNextBtn", ".timeline-section");
scrollToSection("timelineBtn", ".reasons");
scrollToSection("reasonsBtn", ".gallery-section");
scrollToSection("galleryBtn", ".secret-section");
scrollToSection("secretBtn", ".memory-jar-section");
scrollToSection("memoryNextBtn", ".letter-section");
scrollToSection("letterBtn", "#final-section");
function scrollToSection(buttonId, sectionSelector) {

    const button = document.getElementById(buttonId);

    if (button) {

        button.addEventListener("click", function () {

            document.querySelector(sectionSelector).scrollIntoView({
                behavior: "smooth"
            });

        });

    }

}

