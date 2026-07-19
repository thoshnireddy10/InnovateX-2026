// ========================================
// NAVBAR BACKGROUND CHANGE ON SCROLL
// ========================================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(11,19,43,0.95)";
        header.style.boxShadow = "0 4px 15px rgba(0,0,0,0.3)";

    }

    else {

        header.style.background = "rgba(11,19,43,0.85)";
        header.style.boxShadow = "none";

    }

});


// ========================================
// ACTIVE NAVIGATION LINK
// ========================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar ul li a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


// ========================================
// CONTACT FORM
// ========================================

const form = document.querySelector("form");

form.addEventListener("submit", function(event){

    event.preventDefault();

    const name = form.querySelector("input[type='text']").value.trim();

    const email = form.querySelector("input[type='email']").value.trim();

    const message = form.querySelector("textarea").value.trim();

    if(name === "" || email === "" || message === ""){

        alert("Please fill all the fields.");

        return;

    }

    alert("Registration Successful! Thank you.");

    form.reset();

});


// ========================================
// SCROLL TO TOP BUTTON
// ========================================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "25px";
topBtn.style.right = "25px";
topBtn.style.width = "45px";
topBtn.style.height = "45px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#FF7F50";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "20px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

    if(window.scrollY > 400){

        topBtn.style.display = "block";

    }

    else{

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top:0,

        behavior:"smooth"

    });

});


// ========================================
// HERO IMAGE PARALLAX EFFECT
// ========================================

const heroImage = document.querySelector(".hero-image img");

document.addEventListener("mousemove",(e)=>{

    let x = (window.innerWidth / 2 - e.pageX) / 40;

    let y = (window.innerHeight / 2 - e.pageY) / 40;

    heroImage.style.transform =
    `translate(${x}px,${y}px)`;

});


// ========================================
// TECHNOLOGY CARD HOVER EFFECT
// ========================================

const techCards = document.querySelectorAll(".tech-card");

techCards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform = "translateY(-12px) scale(1.03)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform = "translateY(0px) scale(1)";

    });

});


// ========================================
// COMPETITION CARD EFFECT
// ========================================

const competitionCards = document.querySelectorAll(".competition-card");

competitionCards.forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.background = "rgba(255,255,255,0.15)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.background = "rgba(255,255,255,0.08)";

    });

});


// ========================================
// GALLERY IMAGE ZOOM
// ========================================

const galleryImages = document.querySelectorAll(".gallery-card img");

galleryImages.forEach(image=>{

    image.addEventListener("click",()=>{

        image.classList.toggle("zoom");

    });

});


// ========================================
// SIMPLE WELCOME MESSAGE
// ========================================

window.onload = () =>{

    console.log("Welcome to InnovateX 2026");

};


// ========================================
// CURRENT YEAR IN FOOTER
// ========================================

const year = new Date().getFullYear();

const copyright = document.querySelector(".copyright");

if(copyright){

    copyright.innerHTML = `© ${year} InnovateX. All Rights Reserved.`;

}