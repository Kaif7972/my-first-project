// Simple micro-interactions and visual enhancements
document.addEventListener('DOMContentLoaded', () => {

    // Add simple mouse movement effect for glass cards
    const cards = document.querySelectorAll('.social-link, .highlight-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Create a subtle glow tracking the mouse
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });

    // Add counter animation for statistics
    const counters = document.querySelectorAll('.counter');
    const speed = 200; // The lower the slower

    const animateCounters = () => {
        counters.forEach(counter => {
            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText.replace(/,/g, ''); // Remove commas if any

                // Lower inc to slow and higher to fast
                const inc = target / speed;

                if (count < target) {
                    counter.innerText = Math.ceil(count + inc).toLocaleString();
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = target.toLocaleString();
                }
            };

            updateCount();
        });
    };

    // Use IntersectionObserver to start animation when numbers are visible
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateCounters();
                observer.disconnect();
            }
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }

    // Create a lightweight particle background effect
    const particlesContainer = document.getElementById('particles-js');
    if (particlesContainer) {
        initParticles(particlesContainer);
    }

    // Daily Shayari Logic
    const shayaris = [
        "Hum toh fanaah ho gaye unki aankhen dekh kar, ghalib... na jaane woh aaina kaise dekhte honge.",
        "Zindagi tasveer bhi hai aur taqdeer bhi, fark toh sirf rangon ka hai. Manchahe rangon se bane toh tasveer, aur anjaane rangon se bane toh taqdeer.",
        "Tujhe yaad karna meri aadat ban gayi hai, tujhse door rehna meri chahat nahi majboori ban gayi hai.",
        "Waqt kehta hai main phir na aaunga, tumko khud rula kar main bhi ro jaunga.",
        "Hazaaron manzilein honge, hazaaron karwaan honge, nigahen humko dhoondengi, na jaane hum kahan honge.",
        "Teri dosti mein khud ko mehfooz maante hain, hum doston mein tumhe sabse azeez maante hain.",
        "Kuch toh baat hai teri fitrat mein, warna tujhe yaad karne ki khata hum baar-baar na karte."
    ];

    const shayariElement = document.getElementById('dailyShayari');
    if (shayariElement) {
        // Use the current day of the year to select a shayari deterministically
        const now = new Date();
        const start = new Date(now.getFullYear(), 0, 0);
        const diff = now - start;
        const oneDay = 1000 * 60 * 60 * 24;
        const dayOfYear = Math.floor(diff / oneDay);

        // Pick one based on day of year, wrapping around the array length
        const todayShayari = shayaris[dayOfYear % shayaris.length];
        shayariElement.innerText = todayShayari;
    }

    // Custom Cursor Logic
    const cursorDot = document.querySelector('[data-cursor-dot]');
    const cursorOutline = document.querySelector('[data-cursor-outline]');

    if (cursorDot && cursorOutline) {
        window.addEventListener('mousemove', function (e) {
            const posX = e.clientX;
            const posY = e.clientY;

            // Dot follows instantly
            cursorDot.style.left = `${posX}px`;
            cursorDot.style.top = `${posY}px`;

            // Outline follows with a delay/animation effect
            cursorOutline.animate({
                left: `${posX}px`,
                top: `${posY}px`
            }, { duration: 500, fill: "forwards" });
        });

        // Add special hover effects for interactive elements
        const iteractives = document.querySelectorAll('a, .glass-card, .designer-badge');
        iteractives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1.5)';
                cursorOutline.style.backgroundColor = 'rgba(255,255,255,0.1)';
            });
            el.addEventListener('mouseleave', () => {
                cursorOutline.style.transform = 'translate(-50%, -50%) scale(1)';
                cursorOutline.style.backgroundColor = 'transparent';
            });
        });
    }
});

function initParticles(container) {
    const particleCount = 20;
    const colors = ['rgba(120, 119, 198, 0.4)', 'rgba(88, 196, 220, 0.3)', 'rgba(255, 255, 255, 0.1)'];

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        const size = Math.random() * 5 + 3;
        const color = colors[Math.floor(Math.random() * colors.length)];

        particle.style.position = 'absolute';
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.background = color;
        particle.style.borderRadius = '50%';
        particle.style.filter = 'blur(2px)';

        // Random starting positions
        const startX = Math.random() * 100;
        const startY = Math.random() * 100;

        particle.style.left = `${startX}%`;
        particle.style.top = `${startY}%`;

        // Random floating animation
        const duration = Math.random() * 25 + 15;
        const delay = Math.random() * 5;

        particle.animate([
            { transform: 'translate(0, 0) scale(1)', opacity: 0.2 },
            { transform: `translate(${(Math.random() - 0.5) * 150}px, ${(Math.random() - 0.5) * 150}px) scale(${Math.random() + 0.5})`, opacity: 0.8 },
            { transform: `translate(${(Math.random() - 0.5) * 200}px, ${(Math.random() - 0.5) * 200}px) scale(1)`, opacity: 0.2 }
        ], {
            duration: duration * 1000,
            iterations: Infinity,
            direction: 'alternate',
            delay: delay * 1000,
            easing: 'ease-in-out'
        });

        container.appendChild(particle);
    }
}
