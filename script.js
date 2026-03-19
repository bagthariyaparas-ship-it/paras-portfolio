// Typing effect for the Hero section
const roles = [
    "Data Analysis",
    "Advanced Excel",
    "MIS Reporting",
    "Graphic Design",
    "Video Editing",
    "AI Automation"
];

let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100;

function typeEffect() {
    const roleElement = document.getElementById("role");
    if (!roleElement) return;

    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
        roleElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 40; 
    } else {
        roleElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 100; 
    }

    if (!isDeleting && charIndex === currentRole.length) {
        isDeleting = true;
        typeSpeed = 1500; 
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 500; 
    }

    setTimeout(typeEffect, typeSpeed);
}

// Scroll Intersection Observer for Animations
function setupScrollAnimations() {
    const animatedElements = document.querySelectorAll(
        '.about-content, .timeline-item, .edu-card, .contact-card'
    );
    
    animatedElements.forEach(el => {
        el.classList.add('fade-in');
    });

    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Count up animation for stats
                if (entry.target.classList.contains('about-content')) {
                    const counters = document.querySelectorAll('.counter');
                    counters.forEach(counter => {
                        const target = +counter.getAttribute('data-target');
                        const speed = 200; // lower is slower
                        const updateCount = () => {
                            const count = +counter.innerText;
                            const inc = target / speed;
                            if (count < target) {
                                counter.innerText = Math.ceil(count + inc);
                                setTimeout(updateCount, 20);
                            } else {
                                counter.innerText = target + "+";
                            }
                        };
                        updateCount();
                    });
                }
            }
        });
    }, {
        threshold: 0.1, 
        rootMargin: "0px 0px -50px 0px" 
    });

    animatedElements.forEach(el => observer.observe(el));
}

// Navbar scroll effect
function setupNavbar() {
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(3, 5, 10, 0.8)';
            navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.8)';
            navbar.style.padding = '1rem 5%';
        } else {
            navbar.style.background = 'rgba(3, 5, 10, 0.4)';
            navbar.style.boxShadow = 'none';
            navbar.style.padding = '1.2rem 5%';
        }
    });
}

// Data Matrix Background Animation (Unique Number/Formula Floating Effect)
function setupDataCanvas() {
    const canvas = document.getElementById('data-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    const chars = ['0', '1', '∑', '∫', 'μ', 'σ', '=', 'VLOOKUP()', 'INDEX()', '%', '$', '< >'];
    const particlesArray = [];
    const numberOfParticles = Math.min(width / 15, 80); // Responsive amount

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 12 + 8; // Random font size
            this.speedY = Math.random() * 0.5 + 0.1; // Float upwards 
            this.char = chars[Math.floor(Math.random() * chars.length)];
            this.opacity = Math.random() * 0.4 + 0.1;

            // Give a slight horizontal drift
            this.speedX = Math.random() * 0.2 - 0.1;
        }
        update() {
            this.y -= this.speedY; // Move up
            this.x += this.speedX;
            if (this.y < -50) {
                this.y = height + 50;
                this.x = Math.random() * width;
                this.char = chars[Math.floor(Math.random() * chars.length)];
            }
        }
        draw() {
            ctx.fillStyle = `rgba(0, 240, 255, ${this.opacity})`;
            ctx.font = `${this.size}px 'Space Mono', monospace`;
            ctx.fillText(this.char, this.x, this.y);
        }
    }

    for (let i = 0; i < numberOfParticles; i++) {
        particlesArray.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);
        for (let i = 0; i < particlesArray.length; i++) {
            particlesArray[i].update();
            particlesArray[i].draw();
        }
        requestAnimationFrame(animate);
    }
    animate();
}

// User Image Upload Handler
function setupImagePlaceholder() {
    const userPhoto = document.getElementById('user-photo');
    // We add a click listener so the user can be prompted on how to replace it
    userPhoto.addEventListener('click', () => {
        alert("To replace this photo with your own, save your image in the project folder and replace the 'src' attribute in index.html, or provide an image link here!");
    });
}

// Initialization
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(typeEffect, 1200);
    setupScrollAnimations();
    setupNavbar();
    setupDataCanvas();
    setupImagePlaceholder();
});
