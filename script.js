// Theme Toggle
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

const moonPath = '<path stroke-linecap="round" stroke-linejoin="round" d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"/>';
const sunPath = '<circle cx="12" cy="12" r="5"/><path stroke-linecap="round" stroke-linejoin="round" d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>';

themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    themeIcon.innerHTML = document.body.classList.contains('light-mode') ? sunPath : moonPath;
});

// Scroll Progress
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
    const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (window.scrollY / windowHeight) * 100;
    scrollProgress.style.width = scrolled + '%';
});

// Navigation Active State
const navItems = document.querySelectorAll('.nav-item[data-section]');
const sections = document.querySelectorAll('section[id]');

window.addEventListener('scroll', () => {
    let current = 'hero';

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 100;
        if (window.scrollY >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    // Handle hero section
    if (window.scrollY < 200) current = 'hero';

    navItems.forEach(item => {
        item.classList.remove('active');
        if (item.dataset.section === current ||
            (current === 'hero' && item.dataset.section === 'hero') ||
            (current === 'top' && item.dataset.section === 'hero')) {
            item.classList.add('active');
        }
    });
});

// Modal Functions
function openModal(modalId) {
    document.getElementById(modalId).style.display = 'block';
    document.body.style.overflow = 'hidden';
}

function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
    document.body.style.overflow = 'auto';
}

// Close modal on outside click
window.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        e.target.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Close modal with ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal').forEach(modal => {
            modal.style.display = 'none';
        });
        document.body.style.overflow = 'auto';
    }
});

// Back to Top Button
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Scroll Fade In Animation
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target); // Only animate once
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in-section').forEach(section => {
    observer.observe(section);
});

// Set current year in footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// Download CV with loading state
const downloadCVBtn = document.getElementById('downloadCV');
if (downloadCVBtn) {
    downloadCVBtn.addEventListener('click', function(e) {
        const downloadIcon = this.querySelector('.download-icon');
        const loadingSpinner = this.querySelector('.loading-spinner');
        const btnText = this.querySelector('.btn-text');

        // Show loading state
        this.classList.add('loading');
        downloadIcon.style.display = 'none';
        loadingSpinner.style.display = 'block';
        btnText.textContent = 'downloading()...';

        // Reset after 2 seconds (simulating download)
        setTimeout(() => {
            this.classList.remove('loading');
            downloadIcon.style.display = 'block';
            loadingSpinner.style.display = 'none';
            btnText.textContent = 'download_cv()';
        }, 2000);
    });
}

// Live local time (Overview section)
const localTimeEl = document.getElementById('localTime');
if (localTimeEl) {
    const updateLocalTime = () => {
        localTimeEl.textContent = new Date().toLocaleTimeString('en-GB', {
            timeZone: 'Asia/Taipei',
            hour12: false
        });
    };
    updateLocalTime();
    setInterval(updateLocalTime, 1000);
}
