window.addEventListener("load", () => {
    document.getElementById("loader").style.display = "none";
});

const typingText = document.querySelector(".typing-text");

const words = [
    "Next Gen AI Experience",
    "Futuristic SaaS Platform",
    "Neural Intelligence System",
    "Cinematic AI Dashboard"
];

let wordIndex = 0;
let charIndex = 0;

function typeEffect() {

    if (charIndex < words[wordIndex].length) {

        typingText.textContent += words[wordIndex].charAt(charIndex);

        charIndex++;

        setTimeout(typeEffect, 80);

    } else {

        setTimeout(eraseEffect, 1500);
    }
}

function eraseEffect() {

    if (charIndex > 0) {

        typingText.textContent = words[wordIndex].substring(0, charIndex - 1);

        charIndex--;

        setTimeout(eraseEffect, 40);

    } else {

        wordIndex = (wordIndex + 1) % words.length;

        setTimeout(typeEffect, 400);
    }
}

document.addEventListener("DOMContentLoaded", () => {

    if(words.length){
        setTimeout(typeEffect,500);
    }

});

const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {

    const updateCounter = () => {

        const target = +counter.getAttribute("data-target");
        const count = +counter.innerText;

        const increment = target / 100;

        if(count < target){

            counter.innerText = Math.ceil(count + increment);

            setTimeout(updateCounter,30);

        }else{
            counter.innerText = target;
        }

    }

    updateCounter();

});

document.querySelectorAll(".faq-question").forEach(button => {

    button.addEventListener("click", () => {

        const faqItem = button.parentElement;

        faqItem.classList.toggle("active");

    });

});

document.querySelector(".menu-toggle").addEventListener("click", () => {

    document.querySelector(".nav-links").classList.toggle("show");

});