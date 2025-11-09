// Messages page JavaScript

// Load user messages
function loadUserMessages() {
    const allMessages = JSON.parse(localStorage.getItem('portfolio_messages') || '[]');
    const userEmail = localStorage.getItem('user_email');

    if (!userEmail) {
        showNoMessages();
        return;
    }

    // Filter messages by user's email
    const userMessages = allMessages.filter(msg => msg.email === userEmail);

    if (userMessages.length === 0) {
        showNoMessages();
        return;
    }

    const messagesContainer = document.getElementById('user-messages-container');
    messagesContainer.innerHTML = '';

    // Sort by date (newest first)
    userMessages.sort((a, b) => new Date(b.date) - new Date(a.date));

    userMessages.forEach(message => {
        const messageCard = document.createElement('div');
        messageCard.className = `user-message-card ${message.replied ? 'replied' : ''}`;

        const statusText = message.replied ? 'Replied' : (message.read ? 'Read by Admin' : 'Sent');
        const statusClass = message.replied ? 'replied' : (message.read ? 'read' : 'pending');

        let replyHtml = '';
        if (message.reply) {
            replyHtml = `
                <div class="reply-message">
                    <div class="message-header">
                        <h4>Reply from Portfolio Owner</h4>
                        <span class="message-date">${new Date(message.reply.date).toLocaleString()}</span>
                    </div>
                    <div class="message-content">
                        <strong>Subject:</strong> ${message.reply.subject}<br><br>
                        ${message.reply.content}
                    </div>
                </div>
            `;
        }

        messageCard.innerHTML = `
            <div class="message-thread">
                <div class="original-message">
                    <div class="message-header">
                        <h4>Your Message</h4>
                        <div>
                            <span class="status-badge ${statusClass}">${statusText}</span>
                            <span class="message-date">${new Date(message.date).toLocaleString()}</span>
                        </div>
                    </div>
                    <div class="message-content">
                        ${message.message}
                    </div>
                </div>
                ${replyHtml}
            </div>
        `;

        messagesContainer.appendChild(messageCard);
    });

    document.getElementById('no-messages').style.display = 'none';
}

function showNoMessages() {
    document.getElementById('user-messages-container').innerHTML = '';
    document.getElementById('no-messages').style.display = 'block';
}

// Set user email when sending message
document.addEventListener('DOMContentLoaded', function() {
    // This would normally be set when user logs in, but for demo we'll set it when they send a message
    const messageForm = document.getElementById('message-form');
    if (messageForm) {
        // This is on the main page, so we need to modify the existing form handler
        const originalHandler = messageForm.onsubmit;
        messageForm.onsubmit = function(e) {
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
        };
    }

    // Load messages if on messages page
    if (window.location.pathname.includes('messages.html')) {
        loadUserMessages();
    }
});