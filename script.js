// Typing Animation

const roles = [
  "Student",
  "Beginner Developer",
  "AI tools Prompt engineer",
  "Tally Prime Expert"
];

let roleIndex = 0;
let charIndex = 0;

const typingElement = document.querySelector(".typing");

function typeEffect() {

  if(charIndex < roles[roleIndex].length){

    typingElement.textContent += roles[roleIndex].charAt(charIndex);

    charIndex++;

    setTimeout(typeEffect, 100);

  } else {

    setTimeout(eraseEffect, 1500);

  }

}

function eraseEffect(){

  if(charIndex > 0){

    typingElement.textContent =
      roles[roleIndex].substring(0, charIndex - 1);

    charIndex--;

    setTimeout(eraseEffect, 50);

  } else {

    roleIndex++;

    if(roleIndex >= roles.length){
      roleIndex = 0;
    }

    setTimeout(typeEffect, 500);

  }

}

typeEffect();


// Dark Mode Toggle

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

  document.body.classList.toggle("light-mode");

});


// Back To Top Button

const topBtn = document.getElementById("topBtn");

topBtn.addEventListener("click", () => {

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

});


// Contact Form

const form = document.querySelector(".contact-form");

form.addEventListener("submit", (e) => {

  e.preventDefault();

  alert("Message Sent Successfully!");

  form.reset();

});