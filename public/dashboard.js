document.addEventListener('DOMContentLoaded', async () => {
    const token = localStorage.getItem('token');

    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    try {
        const response = await fetch('/api/dashboard', {
            headers: { 'Authorization': `Bearer ${token}` }
        });

        if (response.ok) {
            const data = await response.json();
            document.getElementById('email').textContent = data.user.email;
            document.getElementById('username').textContent = data.user.username;
            document.getElementById('memberSince').textContent = new Date(data.user.createdAt).toLocaleDateString();
            const badge = document.querySelector('.username-text');
            if (badge) badge.textContent = `${data.user.username}`;
        }
        else {

            window.location.href = 'login.html';
        }
    } catch (error) {
        console.error('Error:', error);
        window.location.href = 'login.html';
    }
});

document.getElementById('logoutBtn').addEventListener('click', () => {
    window.location.href = 'index.html';
});

