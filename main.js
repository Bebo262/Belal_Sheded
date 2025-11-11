/**
 * Portfolio App - Main JavaScript
 * Handles theme toggle, project loading, filtering, modals, form validation, and scroll effects
 */

// ============================================
// Theme Management
// ============================================

/**
 * Initialize theme from localStorage or system preference
 */
function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme) {
        document.documentElement.setAttribute('data-theme', savedTheme);
    } else if (systemPrefersDark) {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('theme', 'dark');
    } else {
        document.documentElement.setAttribute('data-theme', 'light');
        localStorage.setItem('theme', 'light');
    }
    
    updateThemeIcon();
}

/**
 * Toggle between light and dark themes
 */
function toggleTheme() {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    
    document.documentElement.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon();
}

/**
 * Update theme toggle icon based on current theme
 */
function updateThemeIcon() {
    const theme = document.documentElement.getAttribute('data-theme');
    const icons = document.querySelectorAll('.theme-icon');
    
    icons.forEach(icon => {
        if (theme === 'dark') {
            // Show moon icon for dark theme (switch to light)
            icon.innerHTML = `
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
            `;
        } else {
            // Show sun icon for light theme (switch to dark)
            icon.innerHTML = `
                <circle cx="12" cy="12" r="5"></circle>
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"></path>
            `;
        }
    });
}

// ============================================
// Navbar Scroll Effect
// ============================================

/**
 * Handle navbar background on scroll
 */
function handleNavbarScroll() {
    const navbar = document.getElementById('mainNavbar');
    if (!navbar) return;
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============================================
// Scrollspy for Active Nav Links
// ============================================

/**
 * Initialize scrollspy for navigation links
 */
function initScrollspy() {
    const navLinks = document.querySelectorAll('.nav-link[href^="#"]');
    const sections = document.querySelectorAll('section[id]');
    
    function updateActiveLink() {
        let current = '';
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink(); // Initial call
}

// ============================================
// Reveal Animation on Scroll
// ============================================

/**
 * Initialize intersection observer for reveal animations
 */
function initRevealAnimations() {
    const revealElements = document.querySelectorAll('.reveal');
    
    if (!('IntersectionObserver' in window)) {
        // Fallback for browsers without IntersectionObserver
        revealElements.forEach(el => el.classList.add('revealed'));
        return;
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    revealElements.forEach(el => observer.observe(el));
}

// ============================================
// Projects Management
// ============================================

let allProjects = [];

/**
 * Fetch projects from JSON file
 */
async function loadProjects() {
    try {
        const response = await fetch('projects.json');
        if (!response.ok) throw new Error('Failed to load projects');
        allProjects = await response.json();
        renderProjects();
    } catch (error) {
        console.error('Error loading projects:', error);
        showToast('Error loading projects. Please refresh the page.', 'error');
    }
}

/**
 * Render projects to the grid
 */
function renderProjects() {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    
    if (allProjects.length === 0) {
        grid.innerHTML = `
            <div class="col-12 text-center py-5">
                <p class="text-muted">No projects available.</p>
            </div>
        `;
        return;
    }
    
    grid.innerHTML = allProjects.map((project, index) => {
        // Helper function to encode image paths (now all images are in root)
        const encodeImagePath = (path) => {
            // Since all images are now in root, just encode the filename
            return encodeURIComponent(path);
        };
        
        // Check if this is Cairo Code with multiple images for carousel
        const hasCarousel = project.images && project.images.length > 1;
        const carouselId = `carousel-${index}`;
        
        let imageContent = '';
        if (hasCarousel) {
            // Create Bootstrap carousel for Cairo Code
            const carouselItems = project.images.map((img, imgIndex) => {
                const encodedImg = encodeImagePath(img);
                const isActive = imgIndex === 0 ? 'active' : '';
                return `
                    <div class="carousel-item ${isActive}">
                        <img src="${encodedImg}" class="d-block w-100" alt="${escapeHtml(project.title)} - Image ${imgIndex + 1}" loading="lazy" style="height: 320px; object-fit: cover;">
                    </div>
                `;
            }).join('');
            
            imageContent = `
                <div id="${carouselId}" class="carousel slide" data-bs-ride="carousel">
                    <div class="carousel-inner">
                        ${carouselItems}
                    </div>
                    <button class="carousel-control-prev" type="button" data-bs-target="#${carouselId}" data-bs-slide="prev">
                        <span class="carousel-control-prev-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Previous</span>
                    </button>
                    <button class="carousel-control-next" type="button" data-bs-target="#${carouselId}" data-bs-slide="next">
                        <span class="carousel-control-next-icon" aria-hidden="true"></span>
                        <span class="visually-hidden">Next</span>
                    </button>
                    <div class="carousel-indicators">
                        ${project.images.map((img, imgIndex) => {
                            const isActive = imgIndex === 0 ? 'active' : '';
                            return `<button type="button" data-bs-target="#${carouselId}" data-bs-slide-to="${imgIndex}" class="${isActive}" aria-current="${isActive ? 'true' : 'false'}" aria-label="Slide ${imgIndex + 1}"></button>`;
                        }).join('')}
                    </div>
                </div>
            `;
        } else {
            // Single image for other projects
            const encodedPath = encodeImagePath(project.image);
            imageContent = `
                <picture>
                    <img src="${encodedPath}" alt="${escapeHtml(project.title)}" loading="lazy" width="1200" height="675" class="img-fluid rounded shadow" style="height: 320px; object-fit: cover; width: 100%;" onerror="console.error('Failed to load image:', '${encodedPath}'); this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'1200\' height=\'675\'%3E%3Crect fill=\'%23ddd\' width=\'1200\' height=\'675\'/%3E%3Ctext fill=\'%23999\' font-family=\'sans-serif\' font-size=\'24\' dy=\'10.5\' font-weight=\'bold\' x=\'50%25\' y=\'50%25\' text-anchor=\'middle\'%3E${encodeURIComponent(project.title)}%3C/text%3E%3C/svg%3E'">
                </picture>
            `;
        }
        
        return `
        <div class="col-md-6 col-lg-4">
            <div class="card card-hover project-card h-100 reveal">
                ${imageContent}
                <div class="card-body">
                    <h5 class="card-title">${escapeHtml(project.title)}</h5>
                    <p class="card-text">${escapeHtml(project.summary)}</p>
                    <div class="project-stack">
                        ${project.stack.map(tech => `<span class="badge">${escapeHtml(tech)}</span>`).join('')}
                    </div>
                    <div class="mt-4">
                        <a href="${project.link}" class="btn btn-primary" target="_blank" rel="noopener noreferrer" style="font-size: 1rem; padding: 0.875rem 2rem;">View Live</a>
                    </div>
                </div>
            </div>
        </div>
    `;
    }).join('');
    
    // Re-initialize reveal animations for new elements
    setTimeout(() => {
        const newReveals = grid.querySelectorAll('.reveal');
        newReveals.forEach((el, index) => {
            setTimeout(() => {
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            entry.target.classList.add('revealed');
                            observer.unobserve(entry.target);
                        }
                    });
                }, { threshold: 0.1 });
                observer.observe(el);
            }, index * 50);
        });
    }, 100);
}


/**
 * Open project details modal
 */
function openProjectModal(projectTitle) {
    const project = allProjects.find(p => p.title === projectTitle);
    if (!project) return;
    
    const modal = new bootstrap.Modal(document.getElementById('projectModal'));
    const modalLabel = document.getElementById('projectModalLabel');
    const modalBody = document.getElementById('projectModalBody');
    const modalLink = document.getElementById('projectModalLink');
    
    modalLabel.textContent = project.title;
    modalLink.href = project.link;
    
    modalBody.innerHTML = `
        <div class="mb-3">
            <img src="${project.image}" alt="${project.title}" class="img-fluid rounded mb-3" loading="lazy" onerror="this.src='data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'800\' height=\'400\'%3E%3Crect fill=\'%23ddd\' width=\'800\' height=\'400\'/%3E%3Ctext fill=\'%23999\' font-family=\'sans-serif\' font-size=\'24\' dy=\'10.5\' font-weight=\'bold\' x=\'50%25\' y=\'50%25\' text-anchor=\'middle\'%3E${encodeURIComponent(project.title)}%3C/text%3E%3C/svg%3E'">
        </div>
        <p class="lead">${escapeHtml(project.summary)}</p>
        <div class="mb-3">
            <strong>Role:</strong> ${escapeHtml(project.role)}
        </div>
        <div class="mb-3">
            <strong>Stack:</strong>
            <div class="mt-2">
                ${project.stack.map(tech => `<span class="badge bg-primary me-1">${escapeHtml(tech)}</span>`).join('')}
            </div>
        </div>
        <div>
            <strong>Highlights:</strong>
            <ul class="mt-2">
                ${project.highlights.map(highlight => `<li>${escapeHtml(highlight)}</li>`).join('')}
            </ul>
        </div>
    `;
    
    modal.show();
}

// Make openProjectModal available globally
window.openProjectModal = openProjectModal;

/**
 * Escape HTML to prevent XSS
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// ============================================
// Contact Form
// ============================================

/**
 * Initialize contact form validation and submission
 */
function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;
    
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        if (!form.checkValidity()) {
            e.stopPropagation();
            form.classList.add('was-validated');
            return;
        }
        
        const submitButton = form.querySelector('button[type="submit"]');
        const originalButtonText = submitButton.innerHTML;
        
        // Disable button and show loading state
        submitButton.disabled = true;
        submitButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';
        
        const name = document.getElementById('contactName').value;
        const email = document.getElementById('contactEmail').value;
        const message = document.getElementById('contactMessage').value;
        
        try {
            // Check if EmailJS is available
            if (typeof emailjs === 'undefined') {
                throw new Error('EmailJS is not loaded. Please refresh the page and try again.');
            }
            
            // Send email using EmailJS
            const templateParams = {
                from_name: name,
                from_email: email,
                message: message,
                reply_to: email, // Reply-to address
                subject: `Portfolio Contact: ${name}`
            };
            
            const response = await emailjs.send(
                'service_slt29ym',  // Your EmailJS Service ID
                'template_h3wzwvr', // Your EmailJS Template ID
                templateParams,     // Template parameters
                '2XEwcLB8xAe4ZB6zK' // Your Public Key
            );
            
            // Success
            showToast('Message sent successfully! I\'ll get back to you soon.', 'success');
            form.reset();
            form.classList.remove('was-validated');
            
        } catch (error) {
            console.error('EmailJS Error Details:', error);
            let errorMessage = 'Failed to send message. ';
            
            // Provide more specific error messages
            if (error.text) {
                errorMessage += error.text;
            } else if (error.message) {
                errorMessage += error.message;
            } else {
                errorMessage += 'Please try again or contact me directly at belal.sheded111@gmail.com';
            }
            
            showToast(errorMessage, 'error');
        } finally {
            // Re-enable button
            submitButton.disabled = false;
            submitButton.innerHTML = originalButtonText;
        }
    });
    
    // Real-time validation
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('input', () => {
            if (input.checkValidity()) {
                input.classList.remove('is-invalid');
                input.classList.add('is-valid');
            } else {
                input.classList.remove('is-valid');
                input.classList.add('is-invalid');
            }
        });
    });
}

// ============================================
// Toast Notifications
// ============================================

/**
 * Show toast notification
 */
function showToast(message, type = 'info') {
    const toastElement = document.getElementById('toastNotification');
    const toastBody = document.getElementById('toastBody');
    
    if (!toastElement || !toastBody) return;
    
    toastBody.textContent = message;
    
    // Set toast type styling
    const toast = new bootstrap.Toast(toastElement, {
        autohide: true,
        delay: 3000
    });
    
    toast.show();
}

// ============================================
// Copyright Year
// ============================================

/**
 * Update copyright year
 */
function updateCopyrightYear() {
    const yearElement = document.getElementById('copyrightYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

// ============================================
// Smooth Scroll for Anchor Links
// ============================================

/**
 * Initialize smooth scroll for anchor links
 */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href === '#' || href === '#!') return;
            
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                const offsetTop = target.offsetTop - 80;
                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ============================================
// Initialize Everything
// ============================================

/**
 * Initialize all features when DOM is ready
 */
function init() {
    // Theme
    initTheme();
    document.querySelectorAll('.theme-toggle').forEach(btn => {
        btn.addEventListener('click', toggleTheme);
    });
    
    // Navbar
    handleNavbarScroll();
    initScrollspy();
    
    // Animations
    initRevealAnimations();
    
    // Projects
    loadProjects();
    
    // Contact form
    initContactForm();
    
    // Copyright year
    updateCopyrightYear();
    
    // Smooth scroll
    initSmoothScroll();
}

// Run initialization when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

