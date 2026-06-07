// API Base URL
const API_BASE_URL = 'http://localhost:3000';

// DOM Elements
const addUserForm = document.getElementById('addUserForm');
const editUserForm = document.getElementById('editUserForm');
const userList = document.getElementById('userList');
const refreshBtn = document.getElementById('refreshBtn');
const editModal = document.getElementById('editModal');
const messageContainer = document.getElementById('messageContainer');

// Event Listeners
document.addEventListener('DOMContentLoaded', () => {
    loadUsers();
    setupEventListeners();
});

function setupEventListeners() {
    addUserForm.addEventListener('submit', handleAddUser);
    editUserForm.addEventListener('submit', handleEditUser);
    refreshBtn.addEventListener('click', loadUsers);
    
    // Modal close functionality
    const closeBtn = document.querySelector('.close');
    closeBtn.addEventListener('click', closeEditModal);
    
    // Close modal when clicking outside
    window.addEventListener('click', (event) => {
        if (event.target === editModal) {
            closeEditModal();
        }
    });
}

// Load Users
async function loadUsers() {
    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/user/list`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const users = await response.json();
        displayUsers(users);
        hideLoading();
    } catch (error) {
        console.error('Error loading users:', error);
        showMessage('Error loading users', 'error');
        hideLoading();
    }
}

// Display Users
function displayUsers(users) {
    if (!users || users.length === 0) {
        userList.innerHTML = `
            <div class="empty-state">
                <i class="fas fa-users"></i>
                <h3>No users found</h3>
                <p>Add your first user to get started!</p>
            </div>
        `;
        return;
    }

    userList.innerHTML = users.map(user => `
        <div class="user-item" data-username="${user.username}">
            <div class="user-info">
                <div class="user-details">
                    <h3>${escapeHtml(user.fullname)}</h3>
                    <p><strong>Username:</strong> ${escapeHtml(user.username)}</p>
                    <p><strong>Age:</strong> ${user.age}</p>
                </div>
                <div class="user-actions">
                    <button class="btn btn-success" onclick="editUser('${escapeHtml(user.username)}', '${escapeHtml(user.fullname)}', ${user.age})">
                        <i class="fas fa-edit"></i> Edit
                    </button>
                    <button class="btn btn-danger" onclick="deleteUser('${escapeHtml(user.username)}')">
                        <i class="fas fa-trash"></i> Delete
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Add User
async function handleAddUser(event) {
    event.preventDefault();
    
    const formData = new FormData(addUserForm);
    const userData = {
        fullname: formData.get('fullname'),
        age: parseInt(formData.get('age')),
        username: formData.get('username'),
        password: formData.get('password')
    };

    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/user/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });

        const result = await response.json();
        
        if (response.ok) {
            showMessage(result.msg, 'success');
            addUserForm.reset();
            loadUsers();
        } else {
            showMessage(result.msg, 'error');
        }
        hideLoading();
    } catch (error) {
        console.error('Error adding user:', error);
        showMessage('Error adding user', 'error');
        hideLoading();
    }
}

// Edit User
function editUser(username, fullname, age) {
    document.getElementById('editUsername').value = username;
    document.getElementById('editFullname').value = fullname;
    document.getElementById('editAge').value = age;
    document.getElementById('editPassword').value = '';
    
    editModal.style.display = 'block';
}

// Handle Edit User Submit
async function handleEditUser(event) {
    event.preventDefault();
    
    const formData = new FormData(editUserForm);
    const username = formData.get('editUsername');
    const userData = {
        fullname: formData.get('editFullname'),
        age: parseInt(formData.get('editAge')),
        username: username,
        password: formData.get('editPassword')
    };

    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/user/update/${encodeURIComponent(username)}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });

        const result = await response.json();
        
        if (response.ok) {
            showMessage(result.msg, 'success');
            closeEditModal();
            loadUsers();
        } else {
            showMessage(result.msg, 'error');
        }
        hideLoading();
    } catch (error) {
        console.error('Error updating user:', error);
        showMessage('Error updating user', 'error');
        hideLoading();
    }
}

// Delete User
async function deleteUser(username) {
    if (!confirm(`Are you sure you want to delete user "${username}"?`)) {
        return;
    }

    try {
        showLoading();
        const response = await fetch(`${API_BASE_URL}/user/delete/${encodeURIComponent(username)}`, {
            method: 'DELETE'
        });

        const result = await response.json();
        
        if (response.ok) {
            showMessage(result.msg, 'success');
            loadUsers();
        } else {
            showMessage(result.msg, 'error');
        }
        hideLoading();
    } catch (error) {
        console.error('Error deleting user:', error);
        showMessage('Error deleting user', 'error');
        hideLoading();
    }
}

// Close Edit Modal
function closeEditModal() {
    editModal.style.display = 'none';
    editUserForm.reset();
}

// Show Message
function showMessage(message, type = 'success') {
    const messageElement = document.createElement('div');
    messageElement.className = `message ${type}`;
    messageElement.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    messageContainer.appendChild(messageElement);
    
    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (messageElement.parentNode) {
            messageElement.parentNode.removeChild(messageElement);
        }
    }, 5000);
}

// Loading States
function showLoading() {
    document.body.classList.add('loading');
}

function hideLoading() {
    document.body.classList.remove('loading');
}

// Utility Functions
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Error Handling for Network Issues
window.addEventListener('online', () => {
    showMessage('Connection restored', 'success');
});

window.addEventListener('offline', () => {
    showMessage('No internet connection', 'error');
});

// Form Validation
function validateForm(formData) {
    const errors = [];
    
    if (!formData.get('fullname').trim()) {
        errors.push('Full name is required');
    }
    
    const age = parseInt(formData.get('age'));
    if (isNaN(age) || age < 1 || age > 120) {
        errors.push('Age must be between 1 and 120');
    }
    
    if (!formData.get('username').trim()) {
        errors.push('Username is required');
    }
    
    if (!formData.get('password').trim()) {
        errors.push('Password is required');
    }
    
    return errors;
}

// Enhanced Form Submission with Validation
addUserForm.addEventListener('submit', (event) => {
    const formData = new FormData(addUserForm);
    const errors = validateForm(formData);
    
    if (errors.length > 0) {
        event.preventDefault();
        errors.forEach(error => showMessage(error, 'error'));
        return false;
    }
});

editUserForm.addEventListener('submit', (event) => {
    const formData = new FormData(editUserForm);
    const errors = validateForm(formData);
    
    if (errors.length > 0) {
        event.preventDefault();
        errors.forEach(error => showMessage(error, 'error'));
        return false;
    }
});
