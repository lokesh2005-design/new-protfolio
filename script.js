// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
            // Close mobile menu if open
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }
});

// Navbar Scroll Effect
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    if (navbar) {
        navbar.style.boxShadow = currentScroll > 100
            ? '0 4px 24px rgba(0, 0, 0, 0.35)'
            : '0 4px 24px rgba(0, 0, 0, 0.25)';
    }
    lastScroll = currentScroll;
});

// Active Navigation Link
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Intersection Observer for Animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation (same fade-up on scroll for skills, experience, projects, achievements, contact)
document.addEventListener('DOMContentLoaded', () => {
    const selectors = [
        '.education-grid .education-card',
        '.skills-grid .skill-category',
        '.experience-grid .experience-card',
        '.projects-grid .project-card',
        '.achievements-grid .achievement-card',
        '.contact-content .contact-form'
    ];
    selectors.forEach(selector => {
        const cards = document.querySelectorAll(selector);
        cards.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(28px)';
            el.style.transition = `opacity 0.9s ease ${index * 0.08}s, transform 0.9s ease ${index * 0.08}s`;
            observer.observe(el);
        });
    });

    // Animate profile picture
    const profilePic = document.getElementById('profilePic');
    if (profilePic) {
        profilePic.style.opacity = '0';
        profilePic.style.transform = 'scale(0.8)';
        profilePic.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
        
        setTimeout(() => {
            profilePic.style.opacity = '1';
            profilePic.style.transform = 'scale(1)';
        }, 300);
    }
});

// Typing Effect for Hero Name (Optional Enhancement)
function typeWriter(element, text, speed = 100) {
    let i = 0;
    element.textContent = '';
    
    function type() {
        if (i < text.length) {
            element.textContent += text.charAt(i);
            i++;
            setTimeout(type, speed);
        }
    }
    
    type();
}

// Add scroll reveal animation with staggered effect
const revealElements = document.querySelectorAll('.section-title, .about-text, .stat-item');

const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                entry.target.classList.add('animated');
            }, index * 100);
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.2
});

revealElements.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
    revealObserver.observe(el);
});

// Add floating animation to project cards on hover
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.animation = 'float 3s ease-in-out infinite';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.animation = 'none';
    });
});

// Add rotation animation to project icons
document.querySelectorAll('.project-icon').forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.transform = 'rotate(360deg) scale(1.1)';
        this.style.transition = 'transform 0.6s ease';
    });
    
    icon.addEventListener('mouseleave', function() {
        this.style.transform = 'rotate(0deg) scale(1)';
    });
});

// Add hover effect to skill tags
document.querySelectorAll('.skill-tag').forEach(tag => {
    tag.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.1)';
    });
    
    tag.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
    });
});

// Add click animation to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.width = ripple.style.height = size + 'px';
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.classList.add('ripple');
        
        this.appendChild(ripple);
        
        setTimeout(() => {
            ripple.remove();
        }, 600);
    });
});

// Add CSS for ripple effect
const style = document.createElement('style');
style.textContent = `
    .btn {
        position: relative;
        overflow: hidden;
    }
    
    .ripple {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.6);
        transform: scale(0);
        animation: ripple-animation 0.6s ease-out;
        pointer-events: none;
    }
    
    @keyframes ripple-animation {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    .nav-link.active {
        color: var(--primary-color);
    }
    
    .nav-link.active::after {
        width: 100%;
    }
`;
document.head.appendChild(style);

// Contact Form Handler
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Create mailto link with pre-filled message
        const subject = encodeURIComponent(`Contact from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        const mailtoLink = `mailto:bhavanalokeshvenkatavinay@gmail.com?subject=${subject}&body=${body}`;
        
        // Open email client
        window.location.href = mailtoLink;
        
        // Optional: Show success message
        const btnSend = document.querySelector('.btn-send');
        const originalText = btnSend.textContent;
        btnSend.textContent = 'Opening Email Client...';
        btnSend.style.opacity = '0.7';
        
        setTimeout(() => {
            btnSend.textContent = originalText;
            btnSend.style.opacity = '1';
        }, 2000);
    });
}

// Console welcome message
console.log('%c👋 Welcome to Lokesh\'s Portfolio!', 'color: #6366f1; font-size: 20px; font-weight: bold;');
console.log('%cBuilt with HTML, CSS, and JavaScript', 'color: #64748b; font-size: 14px;');

// Certificate modal viewer (opens PDFs inside the website)
(function initCertificateViewer() {
    const modal = document.getElementById('certificateModal');
    const imageEl = document.getElementById('certificateImage');
    const titleEl = document.getElementById('certificateModalTitle');
    const metaEl = document.getElementById('certificateModalMeta');
    const subtitleEl = document.getElementById('certificateModalSubtitle');
    const issuerEl = document.getElementById('certificateModalIssuer');
    const descEl = document.getElementById('certificateModalDescription');
    if (!modal || !imageEl) return;

    const openModal = (imgUrl, title = 'Certificate', cardEl = null) => {
        if (!imgUrl) return;
        imageEl.src = imgUrl;
        if (titleEl) titleEl.textContent = title;

        // Default right-side text
        let metaText = 'Verified certificate';
        let issuerText = '';
        let descText = '';

        // Prefer data attributes on the card if provided
        if (cardEl) {
            const dataMeta = cardEl.getAttribute('data-cert-meta') || cardEl.getAttribute('data-cert-date');
            const dataIssuer = cardEl.getAttribute('data-cert-issuer');
            const dataDesc = cardEl.getAttribute('data-cert-description');
            if (dataMeta) metaText = dataMeta;
            if (dataIssuer) issuerText = dataIssuer;
            if (dataDesc) descText = dataDesc;
        } else if (title.includes('Postman')) {
            metaText = 'Verified • Issued 2025';
            issuerText = 'Issued by Postman';
            descText =
                'The Postman API Certificate validates your skills in designing, sending, and testing API requests, ' +
                'working with collections and environments, and collaborating on API workflows using Postman.';
        }

        if (metaEl) metaEl.textContent = metaText;
        if (subtitleEl) subtitleEl.textContent = title;
        if (issuerEl) issuerEl.textContent = issuerText;
        if (descEl) descEl.textContent = descText;

        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    };

    const closeModal = () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        imageEl.src = '';
        document.body.style.overflow = '';
    };

    // Click on any "View Certificate" button
    document.addEventListener('click', (e) => {
        const viewBtn = e.target.closest('.achievement-view');
        if (viewBtn) {
            const card = viewBtn.closest('.achievement-card');
            const imgUrl = card ? card.getAttribute('data-cert-image') : null;
            const title = card?.querySelector('h3')?.textContent?.trim() || 'Certificate';
            openModal(imgUrl, title, card);
            return;
        }

        // Close modal (backdrop or close button)
        if (e.target.closest('[data-close="true"]')) {
            closeModal();
        }
    });

    // ESC closes
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });
})();
