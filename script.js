// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// NAVBAR SCROLL HIGHLIGHT
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });

    // Navbar background on scroll
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(15, 15, 35, 0.98)';
    } else {
        navbar.style.background = 'rgba(15, 15, 35, 0.95)';
    }
});

// Skills animation on scroll
const observerOptions = {
    threshold: 0.5,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const skillProgress = entry.target.querySelector('.skill-progress');
            const width = skillProgress.getAttribute('data-width');
            skillProgress.style.width = width + '%';
        }
    });
}, observerOptions);

document.querySelectorAll('.skill-item').forEach(skill => {
    observer.observe(skill);
});

// Theme toggle
const themeToggle = document.querySelector('.theme-toggle');
const body = document.body;
let isDark = true;

themeToggle.addEventListener('click', () => {
    isDark = !isDark;
    body.classList.toggle('light');
    
    const icon = themeToggle.querySelector('i');
    if (isDark) {
        icon.className = 'fas fa-moon';
    } else {
        icon.className = 'fas fa-sun';
    }
});

// Set initial theme based on preference
if (localStorage.getItem('theme') === 'light') {
    body.classList.add('light');
    isDark = false;
    themeToggle.querySelector('i').className = 'fas fa-sun';
}

localStorage.setItem('theme', isDark ? 'dark' : 'light');
