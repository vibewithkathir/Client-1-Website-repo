// ===================================
// Loading Screen Animation with Video
// ===================================
const loadingScreen = document.getElementById('loading-screen');
const loadingVideo = document.getElementById('loading-video');

function initLoadingScreen() {
    // Video event handling
    if (loadingVideo) {
        // Fallback: If video fails to load, continue with black background
        loadingVideo.addEventListener('error', () => {
            console.warn('Loading video failed to load. Using fallback black background.');
        });

        // Pause video when it ends to save resources
        loadingVideo.addEventListener('ended', () => {
            loadingVideo.pause();
        });
    }

    // Timeline:
    // 0-90ms: Black background fade-in (handled by CSS animation)
    // 90-2310ms: Video plays (2.22 seconds = 2220ms)
    // 2310-2400ms: Black background fade-out (90ms)
    // 2400ms: Loading screen removed

    // Stage 1: Fade-out starts at 2310ms
    setTimeout(() => {
        loadingScreen.classList.add('fade-out');
        document.body.classList.remove('loading');
    }, 2310);

    // Stage 2: Remove loading screen from DOM at 2400ms
    setTimeout(() => {
        if (loadingScreen) {
            loadingScreen.style.display = 'none';
            // Pause and reset video to save resources
            if (loadingVideo) {
                loadingVideo.pause();
                loadingVideo.currentTime = 0;
            }
        }
    }, 2400);
}

// Initialize loading screen on page load
if (loadingScreen) {
    initLoadingScreen();
}

// ===================================
// Navbar scroll effect
// ===================================
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scroll for navigation links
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

// Mobile menu toggle
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const navMenu = document.getElementById('navMenu');

if (mobileMenuToggle) {
    let scrollPosition = 0;

    mobileMenuToggle.addEventListener('click', () => {
        const isMenuOpen = navMenu.classList.contains('active');

        if (!isMenuOpen) {
            // Opening the menu
            // Capture current scroll position
            scrollPosition = window.scrollY;

            navMenu.classList.add('active');
            mobileMenuToggle.classList.add('active');

            // Lock body position
            document.body.style.position = 'fixed';
            document.body.style.top = `-${scrollPosition}px`;
            document.body.style.width = '100%';
            document.body.classList.add('no-scroll');
        } else {
            // Closing the menu
            navMenu.classList.remove('active');
            mobileMenuToggle.classList.remove('active');
            document.body.classList.remove('no-scroll');

            // Restore body position
            document.body.style.position = '';
            document.body.style.top = '';
            document.body.style.width = '';

            // Restore scroll position
            window.scrollTo(0, scrollPosition);
        }
    });

    // Close menu when clicking a link (nav links or logo)
    document.querySelectorAll('.nav-link, .logo-text').forEach(link => {
        link.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active')) {
                // Prevent the default generic scroll listener from failing
                e.preventDefault();
                e.stopPropagation();

                // 1. Close the menu and unlock the body first
                navMenu.classList.remove('active');
                mobileMenuToggle.classList.remove('active');
                document.body.classList.remove('no-scroll');

                // Restore body position
                document.body.style.position = '';
                document.body.style.top = '';
                document.body.style.width = '';

                // 2. Wait a tiny bit for the menu to close and body to unlock
                setTimeout(() => {
                    const targetId = link.getAttribute('href');
                    const target = document.querySelector(targetId);
                    if (target) {
                        target.scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                }, 50); // 50ms delay is usually enough
            }
        });
    });
}

// Contact form handling
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm) {
    contactForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // Get form data
        const formData = new FormData(contactForm);
        const data = Object.fromEntries(formData);

        // Get the submit button to change its state
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.textContent;

        // Set loading state
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending...';
        formMessage.textContent = '';

        try {
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            });

            if (response.ok) {
                // Show success message
                formMessage.textContent = 'Thank you for your enquiry! We will contact you soon.';
                formMessage.style.color = '#1E5AAC'; // Ao blue
                formMessage.style.marginTop = '1rem';
                formMessage.style.textAlign = 'center';

                // Reset form
                contactForm.reset();
            } else {
                // Handle potential errors from Formspree
                const errorData = await response.json();
                if (Object.hasOwn(errorData, 'errors')) {
                    const errorMessages = errorData.errors.map(error => error.message).join(", ");
                    throw new Error(errorMessages);
                } else {
                    throw new Error('Oops! There was a problem submitting your form');
                }
            }
        } catch (error) {
            // Show error message
            formMessage.textContent = error.message || 'Oops! Something went wrong. Please try again.';
            formMessage.style.color = '#ef4444'; // Red color
            formMessage.style.marginTop = '1rem';
            // Clear message after 5 seconds
            setTimeout(() => {
                formMessage.textContent = '';
            }, 5000);
        }
    });
}

// Fade-in animation on scroll
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('fade-in');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe all sections
document.querySelectorAll('section').forEach(section => {
    observer.observe(section);
});

// GSAP Scroll-Triggered Text Reveal Animation
// Register ScrollTrigger plugin
if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
    gsap.registerPlugin(ScrollTrigger);

    // Apply to all elements with js-fill class
    const fillElements = document.querySelectorAll('.js-fill > span');

    fillElements.forEach(target => {
        if (target && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            gsap.to(target, {
                backgroundPosition: '0% 0',  // Move gradient from right (100%) to left (0%)
                ease: 'none',
                scrollTrigger: {
                    trigger: target.closest('.js-fill'),
                    start: 'top 75%',        // Start when element enters viewport
                    end: 'top 40%',          // Complete quickly for full text visibility
                    scrub: 0.5,              // Smooth scrolling effect
                }
            });
        }
    });
}

// Bento Grid Scroll Animations
const bentoObserverOptions = {
    threshold: 0.2,
    rootMargin: '0px 0px -100px 0px'
};

const bentoObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('aos-animate');
            bentoObserver.unobserve(entry.target);
        }
    });
}, bentoObserverOptions);

// Observe all Bento cards
document.querySelectorAll('[data-aos]').forEach(card => {
    bentoObserver.observe(card);
});

/* ===================================
   Modal Logic
   =================================== */
document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('programModal');
    const modalTitle = document.getElementById('modalTitle');
    const modalBody = document.getElementById('modalBody');
    const closeModalBtn = document.querySelector('.close-modal');
    const closeModalTrigger = document.querySelector('.close-modal-trigger');
    const openModalBtns = document.querySelectorAll('.open-modal-btn');

    const programDetails = {
        foundation: {
            title: 'Foundation Program (Beginners)',
            content: `
                <p>Our Foundation Program is the perfect starting point for children and beginners. We focus on building a strong base in Shito-Ryu Karate through fun and structured classes.</p>
                <ul>
                    <li><strong>Age Group:</strong> 5-10 years</li>
                    <li><strong>Focus:</strong> Basic stances, punches, kicks, and blocks.</li>
                    <li><strong>Benefits:</strong> Improves coordination, balance, and concentration.</li>
                    <li><strong>Schedule:</strong> Mon, Wed, Fri - 5:00 PM to 6:00 PM</li>
                </ul>
                <p>Students will learn the dojo etiquette and the importance of respect and discipline while making new friends.</p>
            `
        },
        development: {
            title: 'Development Program (Intermediate)',
            content: `
                <p>Designed for students who have mastered the basics, this program introduces more complex techniques and combinations.</p>
                <ul>
                    <li><strong>Level:</strong> Yellow to Green Belts</li>
                    <li><strong>Focus:</strong> Advanced Kata, introduction to Kumite (sparring), and self-defense drills.</li>
                    <li><strong>Benefits:</strong> Enhances physical fitness, agility, and mental resilience.</li>
                    <li><strong>Schedule:</strong> Tue, Thu, Sat - 6:00 PM to 7:30 PM</li>
                </ul>
                <p>We emphasize the application of techniques and start preparing students for local competitions and grading tests.</p>
            `
        },
        mastery: {
            title: 'Mastery Program (Advanced)',
            content: `
                <p>Our elite program for dedicated martial artists aiming for Black Belt excellence and competitive success.</p>
                <ul>
                    <li><strong>Level:</strong> Brown and Black Belts</li>
                    <li><strong>Focus:</strong> Advanced Shito-Ryu forms, competitive sparring strategies, and weapons training (Kobudo).</li>
                    <li><strong>Benefits:</strong> Leadership skills, peak physical conditioning, and mastery of martial arts philosophy.</li>
                    <li><strong>Schedule:</strong> Mon to Sat - 7:30 PM to 9:00 PM</li>
                </ul>
                <p>Students in this program are expected to mentor juniors and demonstrate the highest standards of character and skill.</p>
            `
        }
    };

    function openModal(programKey) {
        const data = programDetails[programKey];
        if (data && modal) {
            modalTitle.textContent = data.title;
            modalBody.innerHTML = data.content;
            modal.style.display = 'flex';
            // Trigger reflow
            void modal.offsetWidth;
            modal.classList.add('show');
            document.body.style.overflow = 'hidden'; // Prevent background scrolling
        }
    }

    function closeModal() {
        if (modal) {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.style.display = 'none';
                document.body.style.overflow = '';
            }, 300);
        }
    }

    if (openModalBtns) {
        openModalBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault(); // Prevent default button behavior
                const programKey = btn.getAttribute('data-program');
                openModal(programKey);
            });
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', closeModal);
    }

    if (closeModalTrigger) {
        closeModalTrigger.addEventListener('click', closeModal);
    }

    window.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    // Expose functions to global scope for inline handlers
    window.closeModal = closeModal;
    window.openModal = openModal;
    window.openCertificateModal = openCertificateModal;

    /* ===================================
       Certificates Logic
       =================================== */
    const certificatesData = {
        '2025-2026': ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
        '2026-2027': ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
    };

    function openCertificateModal(year) {
        if (!modal) return;

        const months = certificatesData[year];
        if (!months) return;

        modalTitle.textContent = `Certificates: ${year}`;

        // Build the month selection UI
        let htmlContent = `<div class="certificate-months-grid">`;
        months.forEach(month => {
            htmlContent += `<button class="btn btn-outline month-btn" onclick="showCertificates('${year}', '${month}')">${month}</button>`;
        });
        htmlContent += `</div><div id="certificate-display-area" class="certificate-display-area"></div>`;

        modalBody.innerHTML = htmlContent;
        modal.style.display = 'flex';
        void modal.offsetWidth;
        modal.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    window.showCertificates = function (year, month) {
        const displayArea = document.getElementById('certificate-display-area');
        if (!displayArea) return;

        // Placeholder for uploaded certificates
        // In a real app, this would fetch images from a server/folder
        displayArea.innerHTML = `
            <h3 class="text-center" style="margin: 2rem 0 1rem; color: var(--color-accent);">${month} ${year}</h3>
            <div class="certificates-gallery">
                <div class="certificate-placeholder">
                    <span>Certificate 1</span>
                </div>
                <div class="certificate-placeholder">
                    <span>Certificate 2</span>
                </div>
                <div class="certificate-placeholder">
                    <span>Certificate 3</span>
                </div>
            </div>
            <p class="text-center" style="margin-top: 1rem; font-size: 0.9rem; color: var(--color-text-muted);">
                (Certificates uploaded by the team will appear here)
            </p>
        `;
    };
});
