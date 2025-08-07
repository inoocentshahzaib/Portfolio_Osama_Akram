// Console log to confirm JavaScript is working
console.log('🚀 Osama Akram Portfolio - JavaScript loaded successfully!');
console.log('📧 Contact: omikhan181@gmail.com');
console.log('📱 Phone: +971545415581');
console.log('📍 Location: Dubai, UAE');

// DOM Elements
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section');

// Mobile Navigation Toggle
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    console.log('📱 Mobile menu toggled');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        console.log('🔗 Navigation link clicked:', link.textContent);
    });
});

// Smooth scrolling for navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            targetSection.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            console.log('🎯 Scrolled to section:', targetId);
        }
    });
});

// Header background change on scroll
window.addEventListener('scroll', () => {
    const header = document.querySelector('.header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(18, 18, 18, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 230, 118, 0.1)';
    } else {
        header.style.background = 'rgba(18, 18, 18, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Intersection Observer for scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            console.log('✨ Section animated:', entry.target.id);
        }
    });
}, observerOptions);

// Observe all sections for animation
sections.forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(50px)';
    section.style.transition = 'all 0.6s ease';
    observer.observe(section);
});

// Typing effect for hero title
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.innerHTML = '';
    
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Initialize typing effect when page loads
window.addEventListener('load', () => {
    const heroTitle = document.querySelector('.hero-title');
    if (heroTitle) {
        const originalText = heroTitle.textContent;
        typeWriter(heroTitle, originalText, 150);
        console.log('⌨️ Typing effect initialized');
    }
});

// Skill items hover effect
const skillItems = document.querySelectorAll('.skill-item');
skillItems.forEach(item => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'scale(1.05) translateY(-2px)';
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'scale(1) translateY(0)';
    });
});

// Timeline items animation
const timelineItems = document.querySelectorAll('.timeline-item');
timelineItems.forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-5px) scale(1.02)';
        console.log('📅 Timeline item hovered:', index + 1);
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0) scale(1)';
    });
});

// Education items animation
const educationItems = document.querySelectorAll('.education-item');
educationItems.forEach((item, index) => {
    item.addEventListener('mouseenter', () => {
        item.style.transform = 'translateY(-5px) rotate(1deg)';
        console.log('🎓 Education item hovered:', index + 1);
    });
    
    item.addEventListener('mouseleave', () => {
        item.style.transform = 'translateY(0) rotate(0deg)';
    });
});

// Contact items click tracking
const contactItems = document.querySelectorAll('.contact-item');
contactItems.forEach(item => {
    item.addEventListener('click', () => {
        const contactType = item.querySelector('h3').textContent;
        console.log('📞 Contact item clicked:', contactType);
    });
});

// Button click tracking
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('click', () => {
        console.log('🔘 Button clicked:', button.textContent);
        
        // Track CV downloads specifically
        if (button.href && button.href.includes('C.V.pdf')) {
            console.log('📄 CV download initiated');
        }
    });
});

// Scroll progress indicator
window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset;
    const docHeight = document.body.offsetHeight - window.innerHeight;
    const scrollPercent = (scrollTop / docHeight) * 100;
    
    // Create progress bar if it doesn't exist
    let progressBar = document.querySelector('.scroll-progress');
    if (!progressBar) {
        progressBar = document.createElement('div');
        progressBar.className = 'scroll-progress';
        progressBar.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 0%;
            height: 3px;
            background: linear-gradient(45deg, #00e676, #00bfa5);
            z-index: 1001;
            transition: width 0.3s ease;
        `;
        document.body.appendChild(progressBar);
    }
    
    progressBar.style.width = scrollPercent + '%';
});

// Page load completion
window.addEventListener('load', () => {
    console.log('✅ Portfolio website fully loaded!');
    console.log('🎨 Theme: Modern Dark with Green Accents');
    console.log('📱 Responsive Design: Enabled');
    console.log('✨ Animations: Active');
    
    // Add a subtle entrance animation
    document.body.style.opacity = '0';
    document.body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(() => {
        document.body.style.opacity = '1';
    }, 100);
});

// Keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close mobile menu if open
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
        console.log('⌨️ Mobile menu closed with Escape key');
    }
});

// Performance monitoring
window.addEventListener('load', () => {
    const loadTime = performance.now();
    console.log(`⚡ Page load time: ${loadTime.toFixed(2)}ms`);
});

// Error handling
window.addEventListener('error', (e) => {
    console.error('❌ Error detected:', e.error);
});

// Console styling for better visibility
console.log('%c🎯 Osama Akram Portfolio', 'color: #00e676; font-size: 20px; font-weight: bold;');
console.log('%c📧 omikhan181@gmail.com | 📱 +971545415581', 'color: #00bfa5; font-size: 14px;');
console.log('%c📍 Dubai, UAE', 'color: #b0b0b0; font-size: 12px;'); 