// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Load data from localStorage and update page content
function loadPortfolioData() {
    // Load personal info
    const personalData = JSON.parse(localStorage.getItem('portfolio_personal') || '{}');
    if (personalData.name) {
        document.querySelector('.logo').textContent = personalData.name;
        document.querySelector('#hero h2').textContent = `Welcome to ${personalData.name}'s Portfolio`;
    }
    if (personalData.heroText) {
        document.querySelector('#hero p').textContent = personalData.heroText;
    }

    // Load about info
    const aboutData = JSON.parse(localStorage.getItem('portfolio_about') || '{}');
    if (aboutData.description) {
        document.querySelector('#about p').textContent = aboutData.description;
    }
    if (aboutData.skills) {
        const skillsContainer = document.querySelector('.skills');
        skillsContainer.innerHTML = '';
        aboutData.skills.split(',').forEach(skill => {
            const skillTag = document.createElement('span');
            skillTag.className = 'skill-tag';
            skillTag.textContent = skill.trim();
            skillsContainer.appendChild(skillTag);
        });
    }

    // Load contact info
    const contactData = JSON.parse(localStorage.getItem('portfolio_contact') || '{}');
    if (contactData.email) {
        document.getElementById('contact-email').textContent = contactData.email;
    }
    if (contactData.phone) {
        document.getElementById('contact-phone').textContent = contactData.phone;
    }
    if (contactData.location) {
        document.getElementById('contact-location').textContent = contactData.location;
    }

    // Load projects for homepage
    loadProjectsForHomepage();
}

// Load projects for homepage
function loadProjectsForHomepage() {
    const projects = JSON.parse(localStorage.getItem('portfolio_projects') || '[]');
    const projectGrid = document.querySelector('.project-grid');

    if (projects.length > 0 && projectGrid) {
        projectGrid.innerHTML = '';

        projects.slice(0, 3).forEach((project, index) => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            projectCard.innerHTML = `
                <div class="project-image">
                    <img src="project${index + 1}.jpg" alt="${project.name}" onerror="this.src='data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%22300%22 height=%22200%22 viewBox=%220 0 300 200%22><rect width=%22300%22 height=%22200%22 fill=%22%23f0f0f0%22/><text x=%22150%22 y=%22100%22 text-anchor=%22middle%22 dy=%22.3em%22 fill=%22%23999%22>${project.name}</text></svg>'">
                </div>
                <h3>${project.name}</h3>
                <p>${project.description.substring(0, 100)}${project.description.length > 100 ? '...' : ''}</p>
                <a href="projects.html#project${index}" class="btn btn-secondary">View Details</a>
            `;
            projectGrid.appendChild(projectCard);
        });
    }
}

// Handle message form submission
document.addEventListener('DOMContentLoaded', function() {
    const messageForm = document.getElementById('message-form');
    if (messageForm) {
        messageForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const name = document.getElementById('visitor-name').value;
            const email = document.getElementById('visitor-email').value;
            const message = document.getElementById('visitor-message').value;

            // Save user email for message tracking
            localStorage.setItem('user_email', email);

            // Save message to localStorage for admin to see
            const messages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
            messages.push({
                name: name,
                email: email,
                message: message,
                date: new Date().toISOString(),
                read: false
            });
            localStorage.setItem('portfolio_messages', JSON.stringify(messages));

            // Clear form
            messageForm.reset();

            // Show success message with link to messages
            const successMessage = document.createElement('div');
            successMessage.innerHTML = `
                <div style="background: #d4edda; color: #155724; padding: 15px; border-radius: 5px; margin-top: 20px; text-align: center;">
                    Thank you for your message! You can check for replies at <a href="messages.html" style="color: #155724; text-decoration: underline;">My Messages</a>
                </div>
            `;
            messageForm.appendChild(successMessage);

            setTimeout(() => {
                successMessage.remove();
            }, 5000);
        });
    }
});

// Redirect to admin function
function redirectToAdmin() {
    const isLoggedIn = localStorage.getItem('portfolio_admin_logged_in');
    if (isLoggedIn) {
        window.location.href = 'admin.html';
    } else {
        window.location.href = 'login.html';
    }
}

// Initialize data loading
document.addEventListener('DOMContentLoaded', loadPortfolioData);

// Add some animation on scroll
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

// Observe sections for animation
document.querySelectorAll('section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(20px)';
    section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
});

// Mobile menu toggle (if needed in the future)
function toggleMenu() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}