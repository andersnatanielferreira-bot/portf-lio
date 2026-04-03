// Navbar Scroll Effect
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    // Change icon between bars and times
    const icon = hamburger.querySelector('i');
    if (navLinks.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu when clicking a link
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const icon = hamburger.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Typewriter Effect
const textArray = ["Editor", "Webdesigner", "Editor de Vídeo", "Criador de Experiências Frontend"];
const typingDelay = 100;
const erasingDelay = 60;
const newTextDelay = 2000;
let textArrayIndex = 0;
let charIndex = 0;

const typedTextSpan = document.querySelector(".typed-text");
const cursorSpan = document.querySelector(".cursor");

function type() {
    if (charIndex < textArray[textArrayIndex].length) {
        if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent += textArray[textArrayIndex].charAt(charIndex);
        charIndex++;
        setTimeout(type, typingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        setTimeout(erase, newTextDelay);
    }
}

function erase() {
    if (charIndex > 0) {
        if(!cursorSpan.classList.contains("typing")) cursorSpan.classList.add("typing");
        typedTextSpan.textContent = textArray[textArrayIndex].substring(0, charIndex - 1);
        charIndex--;
        setTimeout(erase, erasingDelay);
    } else {
        cursorSpan.classList.remove("typing");
        textArrayIndex++;
        if (textArrayIndex >= textArray.length) textArrayIndex = 0;
        setTimeout(type, typingDelay + 1100);
    }
}

document.addEventListener("DOMContentLoaded", function() {
    if(textArray.length) setTimeout(type, newTextDelay + 250);
});

// Scroll Reveal Animations
const reveals = document.querySelectorAll("section");

// Add reveal class to all sections except home
reveals.forEach(sec => {
    if(sec.id !== 'home') sec.classList.add('reveal');
});

function reveal() {
    var windowHeight = window.innerHeight;
    var elementVisible = 150;

    reveals.forEach(sec => {
        if(sec.id === 'home') return;
        var elementTop = sec.getBoundingClientRect().top;
        if (elementTop < windowHeight - elementVisible) {
            sec.classList.add("active");
        }
    });
}

window.addEventListener("scroll", reveal);
reveal(); // Trigger once on load

// WhatsApp Form Submission
const waForm = document.getElementById('whatsapp-form');
if (waForm) {
    waForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('wa-name').value;
        const email = document.getElementById('wa-email').value;
        const phone = document.getElementById('wa-phone').value;
        const message = document.getElementById('wa-message').value;
        
        // Número de WhatsApp (Exemplo: 244 para Angola + Seu Número)
        // VOCÊ DEVE MUDAR ESTE NÚMERO ABAIXO PARA O SEU!
        const myWhatsAppNumber = "244946415906"; 
        
        const textToSend = `Olá Anderson! Vim pelo seu Portfólio. %0A%0A*Nome:* ${name}%0A*E-mail:* ${email}%0A*Telefone:* ${phone}%0A*Mensagem:* ${message}`;
        
        const waLink = `https://wa.me/${myWhatsAppNumber}?text=${textToSend}`;
        window.open(waLink, '_blank');
    });
}

// Efeito 3D Interativo na Arte
const artWrapper = document.querySelector('.interactive-art');
if(artWrapper) {
    artWrapper.style.transition = 'transform 0.1s ease-out';
    
    artWrapper.parentElement.addEventListener('mousemove', (e) => {
        const { left, top, width, height } = artWrapper.parentElement.getBoundingClientRect();
        const x = (e.clientX - left) / width;
        const y = (e.clientY - top) / height;
        
        const tiltX = (y - 0.5) * -40;
        const tiltY = (x - 0.5) * 40;
        
        artWrapper.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale3d(1.1, 1.1, 1.1)`;
    });

    artWrapper.parentElement.addEventListener('mouseleave', () => {
        artWrapper.style.transform = `rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
    });
}
