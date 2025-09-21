// ----------------------
// Smooth scrolling for nav links
// ----------------------
document.querySelectorAll('header nav a').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');

        if(href.startsWith('#')) {
            // same-page anchor scroll
            e.preventDefault();
            const target = document.getElementById(href.substring(1));
            if(target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        }
        // else normal navigation happens automatically
    });
});

// ----------------------
// First Page: Fade-in and floating effect for main center
// ----------------------
window.addEventListener('load', () => {
    const mainCenter = document.querySelector('.main-center');
    if(mainCenter) {
        mainCenter.style.opacity = 0;
        mainCenter.style.transition = 'opacity 2s ease-in-out';
        setTimeout(() => mainCenter.style.opacity = 1, 100);

        // Floating effect
        let offset = 0;
        let direction = 1;
        setInterval(() => {
            offset += direction * 0.3;
            if(offset > 10 || offset < -10) direction *= -1;
            mainCenter.style.transform = `translate(-50%, calc(-50% + ${offset}px))`;
        }, 50);
    }
});

// ----------------------
// Second Page: Personal Info fade-in animation
// ----------------------
window.addEventListener('load', () => {
    const photo = document.querySelector('.personal-photo img');
    const details = document.querySelector('.personal-details');

    if(photo && details) {
        photo.style.opacity = 0;
        photo.style.transform = 'translateX(-50px)';
        details.style.opacity = 0;
        details.style.transform = 'translateX(50px)';

        setTimeout(() => {
            photo.style.transition = 'all 1s ease-out';
            details.style.transition = 'all 1s ease-out';
            photo.style.opacity = 1;
            photo.style.transform = 'translateX(0)';
            details.style.opacity = 1;
            details.style.transform = 'translateX(0)';
        }, 100);
    }
});

// ----------------------
// Generic scroll reveal for sections with class 'reveal'
// ----------------------
function revealOnScroll() {
    const sections = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;

    sections.forEach((section, index) => {
        const top = section.getBoundingClientRect().top;
        if(top < windowHeight - 100 && !section.classList.contains('revealed')) {
            section.classList.add('revealed');
            section.style.opacity = 0;
            section.style.transform = 'translateY(50px)';
            setTimeout(() => {
                section.style.transition = 'all 0.8s ease-out';
                section.style.opacity = 1;
                section.style.transform = 'translateY(0)';
            }, index * 150); // stagger effect
        }
        if(window.innerWidth < 768) {
            // reduce floating effect offset for small screens
            offset = 0;
            direction = 0;
        }
        
    });
}
window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// ----------------------
// Education Page: Timeline cards reveal
// ----------------------
function revealEducationCards() {
    const cards = document.querySelectorAll('.timeline-card'); // use timeline-card consistently
    const windowHeight = window.innerHeight;

    cards.forEach((card, index) => {
        const cardTop = card.getBoundingClientRect().top;
        if(cardTop < windowHeight - 100 && !card.classList.contains('revealed')) {
            card.classList.add('revealed');
            card.style.opacity = 0;
            card.style.transform = 'translateY(50px)';
            setTimeout(() => {
                card.style.transition = 'all 0.6s ease-out';
                card.style.opacity = 1;
                card.style.transform = 'translateY(0)';
            }, index * 150);
        }
        if(window.innerWidth < 768) {
            // reduce floating effect offset for small screens
            offset = 0;
            direction = 0;
        }
        
    });
}
window.addEventListener('scroll', revealEducationCards);
window.addEventListener('load', revealEducationCards);

// Scroll reveal for any section with class 'reveal' (used in activity cards too)
function revealOnScroll() {
    const elements = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;

    elements.forEach((el, index) => {
        const top = el.getBoundingClientRect().top;
        if(top < windowHeight - 100 && !el.classList.contains('revealed')) {
            el.classList.add('revealed');
            el.style.opacity = 0;
            el.style.transform = 'translateY(50px)';
            setTimeout(() => {
                el.style.transition = 'all 0.8s ease-out';
                el.style.opacity = 1;
                el.style.transform = 'translateY(0)';
            }, index * 150);
        }
        if(window.innerWidth < 768) {
            // reduce floating effect offset for small screens
            offset = 0;
            direction = 0;
        }
        
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Scroll reveal for any element with class 'reveal' (works for blogs too)
function revealOnScroll() {
    const elements = document.querySelectorAll('.reveal');
    const windowHeight = window.innerHeight;

    elements.forEach((el, index) => {
        const top = el.getBoundingClientRect().top;
        if(top < windowHeight - 100 && !el.classList.contains('revealed')) {
            el.classList.add('revealed');
            el.style.opacity = 0;
            el.style.transform = 'translateY(50px)';
            setTimeout(() => {
                el.style.transition = 'all 0.8s ease-out';
                el.style.opacity = 1;
                el.style.transform = 'translateY(0)';
            }, index * 150);
        }
        if(window.innerWidth < 768) {
            // reduce floating effect offset for small screens
            offset = 0;
            direction = 0;
        }        
    });
}

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);
