// Admin Panel JavaScript

// Check if user is logged in
function checkAuth() {
    const isLoggedIn = localStorage.getItem('portfolio_admin_logged_in');
    if (!isLoggedIn && window.location.pathname.includes('admin.html')) {
        window.location.href = 'login.html';
    }
}

// Login function
function login() {
    const password = document.getElementById('admin-password').value;
    // Simple password check - in production, use proper authentication
    if (password === 'admin123') {
        localStorage.setItem('portfolio_admin_logged_in', 'true');
        window.location.href = 'admin.html';
    } else {
        alert('Invalid password');
    }
}

// Logout function
function logout() {
    localStorage.removeItem('portfolio_admin_logged_in');
    window.location.href = 'index.html';
}

// Tab switching
function showTab(tabName) {
    // Hide all tabs
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));

    // Remove active class from all buttons
    const buttons = document.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.remove('active'));

    // Show selected tab
    document.getElementById(tabName + '-tab').classList.add('active');
    event.target.classList.add('active');
}

// Load data from localStorage
function loadData() {
    // Load personal info
    const personalData = JSON.parse(localStorage.getItem('portfolio_personal') || '{}');
    document.getElementById('name').value = personalData.name || 'Your Name';
    document.getElementById('title').value = personalData.title || 'Web Developer';
    document.getElementById('hero-text').value = personalData.heroText || "I'm a passionate developer creating amazing web experiences.";

    // Load about info
    const aboutData = JSON.parse(localStorage.getItem('portfolio_about') || '{}');
    document.getElementById('about-description').value = aboutData.description || 'Hello! I\'m a web developer...';
    document.getElementById('skills').value = aboutData.skills || 'HTML5, CSS3, JavaScript, React, Node.js';

    // Load contact info
    const contactData = JSON.parse(localStorage.getItem('portfolio_contact') || '{}');
    document.getElementById('email').value = contactData.email || 'your.email@example.com';
    document.getElementById('phone').value = contactData.phone || '+1 (555) 123-4567';
    document.getElementById('location').value = contactData.location || 'Your City, Country';

    // Load projects
    loadProjects();
}

// Save personal info
document.getElementById('personal-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const data = {
        name: document.getElementById('name').value,
        title: document.getElementById('title').value,
        heroText: document.getElementById('hero-text').value
    };
    localStorage.setItem('portfolio_personal', JSON.stringify(data));
    alert('Personal info saved!');
});

// Save about info
document.getElementById('about-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const data = {
        description: document.getElementById('about-description').value,
        skills: document.getElementById('skills').value
    };
    localStorage.setItem('portfolio_about', JSON.stringify(data));
    alert('About info saved!');
});

// Save contact info
document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const data = {
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        location: document.getElementById('location').value
    };
    localStorage.setItem('portfolio_contact', JSON.stringify(data));
    alert('Contact info saved!');
});

// Projects management
function loadProjects() {
    const projects = JSON.parse(localStorage.getItem('portfolio_projects') || '[]');
    const projectsList = document.getElementById('projects-list');
    projectsList.innerHTML = '';

    projects.forEach((project, index) => {
        const projectItem = document.createElement('div');
        projectItem.className = 'project-item';
        projectItem.innerHTML = `
            <h4>${project.name}</h4>
            <div class="project-actions">
                <button onclick="editProject(${index})" class="btn btn-small btn-secondary">Edit</button>
                <button onclick="deleteProject(${index})" class="btn btn-small" style="background: #e74c3c; color: white;">Delete</button>
            </div>
        `;
        projectsList.appendChild(projectItem);
    });
}

function addNewProject() {
    document.getElementById('project-id').value = '';
    document.getElementById('project-name').value = '';
    document.getElementById('project-description').value = '';
    document.getElementById('project-tech').value = '';
    document.getElementById('project-features').value = '';
    document.getElementById('modal-title').textContent = 'Add New Project';
    document.getElementById('project-modal').style.display = 'block';
}

function editProject(index) {
    const projects = JSON.parse(localStorage.getItem('portfolio_projects') || '[]');
    const project = projects[index];

    document.getElementById('project-id').value = index;
    document.getElementById('project-name').value = project.name;
    document.getElementById('project-description').value = project.description;
    document.getElementById('project-tech').value = project.tech;
    document.getElementById('project-features').value = project.features;
    document.getElementById('modal-title').textContent = 'Edit Project';
    document.getElementById('project-modal').style.display = 'block';
}

function deleteProject(index) {
    if (confirm('Are you sure you want to delete this project?')) {
        const projects = JSON.parse(localStorage.getItem('portfolio_projects') || '[]');
        projects.splice(index, 1);
        localStorage.setItem('portfolio_projects', JSON.stringify(projects));
        loadProjects();
    }
}

function closeModal() {
    document.getElementById('project-modal').style.display = 'none';
}

// Save project
document.getElementById('project-form').addEventListener('submit', function(e) {
    e.preventDefault();

    const projectId = document.getElementById('project-id').value;
    const projectData = {
        name: document.getElementById('project-name').value,
        description: document.getElementById('project-description').value,
        tech: document.getElementById('project-tech').value,
        features: document.getElementById('project-features').value
    };

    const projects = JSON.parse(localStorage.getItem('portfolio_projects') || '[]');

    if (projectId === '') {
        // Add new project
        projects.push(projectData);
    } else {
        // Update existing project
        projects[parseInt(projectId)] = projectData;
    }

    localStorage.setItem('portfolio_projects', JSON.stringify(projects));
    loadProjects();
    closeModal();
});

// Load messages for admin
function loadMessages() {
    const messages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
    const messagesContainer = document.getElementById('messages-container');

    if (messages.length === 0) {
        messagesContainer.innerHTML = '<p>No messages yet.</p>';
        return;
    }

    messagesContainer.innerHTML = '';

    messages.forEach((message, index) => {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message-item ${message.read ? 'read' : 'unread'}`;
        messageDiv.innerHTML = `
            <div class="message-header">
                <h4>From: ${message.name} (${message.email})</h4>
                <span class="message-date">${new Date(message.date).toLocaleString()}</span>
                ${message.replied ? '<span class="replied-badge">Replied</span>' : ''}
            </div>
            <div class="message-content">
                <p>${message.message}</p>
                ${message.reply ? `<div class="message-reply"><strong>Your reply:</strong><br>${message.reply.content}</div>` : ''}
            </div>
            <div class="message-actions">
                <button onclick="replyToMessage(${index})" class="btn btn-small btn-primary">Reply</button>
                <button onclick="markAsRead(${index})" class="btn btn-small ${message.read ? 'btn-secondary' : 'btn-primary'}">
                    ${message.read ? 'Mark as Unread' : 'Mark as Read'}
                </button>
                <button onclick="deleteMessage(${index})" class="btn btn-small" style="background: #e74c3c; color: white;">Delete</button>
            </div>
        `;
        messagesContainer.appendChild(messageDiv);
    });
}

// Mark message as read/unread
function markAsRead(index) {
    const messages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
    messages[index].read = !messages[index].read;
    localStorage.setItem('portfolio_messages', JSON.stringify(messages));
    loadMessages();
}

// Reply to message
function replyToMessage(index) {
    const messages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
    const message = messages[index];

    document.getElementById('reply-message-index').value = index;
    document.getElementById('reply-subject').value = `Re: Your message`;
    document.getElementById('original-message').innerHTML = `
        <div class="original-message-display">
            <h4>Original Message</h4>
            <p><strong>From:</strong> ${message.name} (${message.email})</p>
            <p><strong>Date:</strong> ${new Date(message.date).toLocaleString()}</p>
            <p><strong>Message:</strong></p>
            <div class="original-message-content">${message.message}</div>
        </div>
    `;

    document.getElementById('reply-modal').style.display = 'block';
}

// Close reply modal
function closeReplyModal() {
    document.getElementById('reply-modal').style.display = 'none';
    document.getElementById('reply-form').reset();
}

// Handle reply form submission
document.addEventListener('DOMContentLoaded', function() {
    const replyForm = document.getElementById('reply-form');
    if (replyForm) {
        replyForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const index = document.getElementById('reply-message-index').value;
            const subject = document.getElementById('reply-subject').value;
            const content = document.getElementById('reply-content').value;

            const messages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
            messages[index].reply = {
                subject: subject,
                content: content,
                date: new Date().toISOString()
            };
            messages[index].replied = true;

            localStorage.setItem('portfolio_messages', JSON.stringify(messages));

            closeReplyModal();
            loadMessages();

            alert('Reply saved! The user can now see your reply on the messages page.');
        });
    }
});

// Delete message
function deleteMessage(index) {
    if (confirm('Are you sure you want to delete this message?')) {
        const messages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
        messages.splice(index, 1);
        localStorage.setItem('portfolio_messages', JSON.stringify(messages));
        loadMessages();
    }
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
    checkAuth();
    if (window.location.pathname.includes('admin.html')) {
        loadData();
        loadMessages();
    }
    if (window.location.pathname.includes('login.html')) {
        // Check if already logged in
        const isLoggedIn = localStorage.getItem('portfolio_admin_logged_in');
        if (isLoggedIn) {
            window.location.href = 'admin.html';
        }
    }
});