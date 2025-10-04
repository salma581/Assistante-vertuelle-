// Animation au scroll
const elements = document.querySelectorAll('.skill-card, .portfolio-item');

window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight * 0.8;
  
  elements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if(boxTop < triggerBottom){
      el.classList.add('fade-in');
    }
  });
});

// Effet texte qui écrit tout seul
const heroText = document.querySelector(".hero h1");
const text = heroText.innerText;
heroText.innerText = "";
let i = 0;

function typeWriter() {
  if (i < text.length) {
    heroText.innerHTML += text.charAt(i);
    i++;
    setTimeout(typeWriter, 120);
  }
}
window.onload = typeWriter;

// Animation des barres de compétences
const skills = document.querySelectorAll('.skill-fill');

function animateSkills() {
  skills.forEach(skill => {
    const level = skill.dataset.level;
    skill.style.width = level + '%';
  });
}

// Déclenchement au scroll pour que l'effet apparaisse quand visible
function isElementInViewport(el) {
  const rect = el.getBoundingClientRect();
  return rect.top <= window.innerHeight * 0.85;
}

window.addEventListener('scroll', () => {
  skills.forEach(skill => {
    if (isElementInViewport(skill) && skill.style.width === "0px") {
      animateSkills();
    }
  });
});

// Animation immédiate si déjà visible
window.addEventListener('load', animateSkills);
// Animation des cartes tarifs au scroll
const pricingCards = document.querySelectorAll('.pricing-card[data-animate]');

function animatePricingCards() {
  pricingCards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.85) {
      card.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', animatePricingCards);
window.addEventListener('load', animatePricingCards);
// Animation des cartes de contact au scroll
const contactCards = document.querySelectorAll('.contact-card[data-animate]');

function animateContactCards() {
  contactCards.forEach(card => {
    const rect = card.getBoundingClientRect();
    if (rect.top <= window.innerHeight * 0.85) {
      card.classList.add('visible');
    }
  });
}

window.addEventListener('scroll', animateContactCards);
window.addEventListener('load', animateContactCards);
