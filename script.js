// Theme Management
class ThemeManager {
    constructor() {
        this.themeToggle = document.getElementById('theme-toggle');
        this.currentTheme = localStorage.getItem('theme') || 'light';
        this.init();
    }

    init() {
        this.applyTheme(this.currentTheme);
        this.themeToggle.addEventListener('click', () => this.toggleTheme());
        this.updateToggleIcon();
    }

    toggleTheme() {
        this.currentTheme = this.currentTheme === 'light' ? 'dark' : 'light';
        this.applyTheme(this.currentTheme);
        this.updateToggleIcon();
        localStorage.setItem('theme', this.currentTheme);
    }

    applyTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);
    }

    updateToggleIcon() {
        const icon = this.themeToggle.querySelector('i');
        icon.className = this.currentTheme === 'light' ? 'fas fa-moon' : 'fas fa-sun';
    }
}

// Contact Form Handler
class ContactForm {
    constructor() {
        this.form = document.getElementById('contactForm');
        this.submitBtn = this.form.querySelector('.btn-submit');
        this.originalBtnText = this.submitBtn.textContent;
        this.init();
    }

    init() {
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }

    async handleSubmit(e) {
        e.preventDefault();
        
        const formData = new FormData(this.form);
        const data = {
            name: formData.get('name'),
            email: formData.get('email'),
            subject: formData.get('subject'),
            message: formData.get('message')
        };

        // Validate form
        if (!this.validateForm(data)) {
            return;
        }

        this.setLoading(true);

        try {
            // Since this is a static site, we'll create a mailto link
            const subject = encodeURIComponent(`Contacto desde web: ${data.subject}`);
            const body = encodeURIComponent(
                `Nombre: ${data.name}\n` +
                `Email: ${data.email}\n\n` +
                `Mensaje:\n${data.message}`
            );
            
            const mailtoLink = `mailto:frodriguez.sys@gmail.com?subject=${subject}&body=${body}`;
            
            // Open email client
            window.location.href = mailtoLink;
            
            // Show success message
            this.showMessage('¡Mensaje preparado! Se abrirá tu cliente de correo.', 'success');
            this.form.reset();
            
        } catch (error) {
            this.showMessage('Error al procesar el mensaje. Por favor, intenta nuevamente.', 'error');
        } finally {
            this.setLoading(false);
        }
    }

    validateForm(data) {
        const { name, email, subject, message } = data;
        
        if (!name.trim()) {
            this.showMessage('Por favor, ingresa tu nombre.', 'error');
            return false;
        }
        
        if (!this.isValidEmail(email)) {
            this.showMessage('Por favor, ingresa un email válido.', 'error');
            return false;
        }
        
        if (!subject.trim()) {
            this.showMessage('Por favor, ingresa un asunto.', 'error');
            return false;
        }
        
        if (!message.trim()) {
            this.showMessage('Por favor, ingresa un mensaje.', 'error');
            return false;
        }
        
        return true;
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    setLoading(loading) {
        if (loading) {
            this.submitBtn.textContent = 'Enviando...';
            this.submitBtn.disabled = true;
        } else {
            this.submitBtn.textContent = this.originalBtnText;
            this.submitBtn.disabled = false;
        }
    }

    showMessage(message, type) {
        // Remove existing messages
        const existingMessages = document.querySelectorAll('.form-message');
        existingMessages.forEach(msg => msg.remove());

        // Create new message
        const messageElement = document.createElement('div');
        messageElement.className = `form-message ${type}`;
        messageElement.textContent = message;
        messageElement.style.cssText = `
            padding: 12px 16px;
            margin: 15px 0;
            border-radius: 8px;
            font-weight: 500;
            background: ${type === 'success' ? '#d4edda' : '#f8d7da'};
            color: ${type === 'success' ? '#155724' : '#721c24'};
            border: 1px solid ${type === 'success' ? '#c3e6cb' : '#f5c6cb'};
            animation: slideIn 0.3s ease-out;
        `;

        this.form.insertBefore(messageElement, this.submitBtn);

        // Auto-remove message after 5 seconds
        setTimeout(() => {
            messageElement.remove();
        }, 5000);
    }
}

// Smooth Scrolling for Navigation
class SmoothScroll {
    constructor() {
        this.init();
    }

    init() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// Animation Observer
class AnimationObserver {
    constructor() {
        this.observer = new IntersectionObserver(
            (entries) => this.handleIntersection(entries),
            { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
        );
        this.init();
    }

    init() {
        const animatedElements = document.querySelectorAll('.section, .timeline-item, .skill-category');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            el.style.transition = 'opacity 0.6s ease-out, transform 0.6s ease-out';
            this.observer.observe(el);
        });
    }

    handleIntersection(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                this.observer.unobserve(entry.target);
            }
        });
    }
}

// Typing Effect for Name
class TypingEffect {
    constructor(element, text, speed = 100) {
        this.element = element;
        this.text = text;
        this.speed = speed;
        this.currentIndex = 0;
        this.init();
    }

    init() {
        this.element.textContent = '';
        this.type();
    }

    type() {
        if (this.currentIndex < this.text.length) {
            this.element.textContent += this.text.charAt(this.currentIndex);
            this.currentIndex++;
            setTimeout(() => this.type(), this.speed);
        }
    }
}

// Skill Progress Animation
class SkillAnimation {
    constructor() {
        this.init();
    }

    init() {
        const skillTags = document.querySelectorAll('.skill-tag');
        skillTags.forEach((tag, index) => {
            tag.style.animationDelay = `${index * 0.1}s`;
            tag.style.animation = 'slideInUp 0.6s ease-out forwards';
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize core functionality
    new ThemeManager();
    new ContactForm();
    new SmoothScroll();
    
    // Initialize animations with a slight delay
    setTimeout(() => {
        new AnimationObserver();
        new SkillAnimation();
    }, 100);

    // Add typing effect to name if desired (optional)
    // const nameElement = document.querySelector('.name');
    // if (nameElement) {
    //     const originalText = nameElement.textContent;
    //     new TypingEffect(nameElement, originalText, 150);
    // }
});

// Add CSS animations that weren't in the CSS file
const additionalStyles = document.createElement('style');
additionalStyles.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translateX(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(0);
        }
    }

    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(20px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }

    .form-message {
        animation: slideIn 0.3s ease-out;
    }
`;
document.head.appendChild(additionalStyles);

// Performance optimization
window.addEventListener('load', () => {
    // Preload important images or resources if any
    console.log('El negocio es dinámico. Yo también!🚀');
});

// Handle contact links
document.addEventListener('DOMContentLoaded', () => {
    // Make phone number clickable
    const phoneElements = document.querySelectorAll('.contact-item span');
    phoneElements.forEach(element => {
        if (element.textContent.includes('11 3799-7854')) {
            element.innerHTML = '<a href="tel:+541137997854">+54 11 3799-7854</a>';
            element.querySelector('a').style.cssText = 'color: inherit; text-decoration: none;';
        }
    });
});

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        // Close any modal or reset focus
        document.activeElement.blur();
    }
});

// Add print functionality
const addPrintStyles = () => {
    const printButton = document.createElement('button');
    printButton.innerHTML = '<i class="fas fa-print"></i>';
    printButton.className = 'print-btn';
    printButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--bg-accent);
        color: var(--text-primary);
        border: none;
        border-radius: 50%;
        width: 50px;
        height: 50px;
        font-size: 18px;
        cursor: pointer;
        box-shadow: var(--shadow);
        transition: all 0.3s ease;
        z-index: 1000;
    `;
    
    printButton.addEventListener('click', () => window.print());
    printButton.addEventListener('mouseenter', () => {
        printButton.style.transform = 'translateY(-2px)';
        printButton.style.boxShadow = 'var(--shadow-hover)';
    });
    printButton.addEventListener('mouseleave', () => {
        printButton.style.transform = 'translateY(0)';
        printButton.style.boxShadow = 'var(--shadow)';
    });
    
    document.body.appendChild(printButton);
};

// Add print button after page loads
window.addEventListener('load', addPrintStyles);