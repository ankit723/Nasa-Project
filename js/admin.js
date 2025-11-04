// Admin Dashboard JavaScript

// Load users into the table
function loadUsers() {
    const users = getUsers();
    const tableBody = document.getElementById('users-table-body');
    
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    if (users.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #ccc;">No users found</td></tr>';
        return;
    }
    
    users.forEach(user => {
        const row = document.createElement('tr');
        const registrationDate = new Date(user.registrationDate).toLocaleDateString();
        
        row.innerHTML = `
            <td>${user.id}</td>
            <td>${user.name}</td>
            <td>${user.email}</td>
            <td>${registrationDate}</td>
            <td>
                ${user.isAdmin ? '<span style="color: #667eea;">Admin</span>' : '<button class="delete-btn" onclick="deleteUser(\'${user.email}\')">Delete</button>'}
            </td>
        `;
        
        tableBody.appendChild(row);
    });
    
    updateStatistics();
}

// Delete user
function deleteUser(email) {
    if (!confirm(`Are you sure you want to delete user ${email}?`)) {
        return;
    }
    
    const users = getUsers();
    const filteredUsers = users.filter(u => u.email !== email);
    
    // Prevent deleting admin user
    const userToDelete = users.find(u => u.email === email);
    if (userToDelete && userToDelete.isAdmin) {
        alert('Cannot delete admin user');
        return;
    }
    
    saveUsers(filteredUsers);
    loadUsers();
    
    // If deleted user is current user, logout
    if (localStorage.getItem('currentUser') === email) {
        logout();
    }
}

// Add new user
function addUser(name, email, password) {
    const users = getUsers();
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        return false;
    }
    
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        password: password,
        isAdmin: false,
        registrationDate: new Date().toISOString()
    };
    
    users.push(newUser);
    saveUsers(users);
    return true;
}

// Refresh users
function refreshUsers() {
    loadUsers();
}

// Export users to CSV
function exportUsers() {
    const users = getUsers();
    
    if (users.length === 0) {
        alert('No users to export');
        return;
    }
    
    // Create CSV content
    let csv = 'ID,Name,Email,Registration Date,Is Admin\n';
    users.forEach(user => {
        csv += `${user.id},"${user.name}","${user.email}",${user.registrationDate},${user.isAdmin ? 'Yes' : 'No'}\n`;
    });
    
    // Create download link
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'nasa_users_' + new Date().toISOString().split('T')[0] + '.csv';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
}

// Update statistics
function updateStatistics() {
    const users = getUsers();
    const totalUsers = users.length;
    const activeSessions = isLoggedIn() ? 1 : 0;
    
    // Calculate database size (approximate)
    const dbSize = new Blob([localStorage.getItem('users') || '']).size;
    const dbSizeKB = (dbSize / 1024).toFixed(2);
    
    const totalUsersEl = document.getElementById('total-users');
    const activeSessionsEl = document.getElementById('active-sessions');
    const dbSizeEl = document.getElementById('db-size');
    
    if (totalUsersEl) totalUsersEl.textContent = totalUsers;
    if (activeSessionsEl) activeSessionsEl.textContent = activeSessions;
    if (dbSizeEl) dbSizeEl.textContent = dbSizeKB + ' KB';
}

// Handle add user form submission
document.addEventListener('DOMContentLoaded', function() {
    const addUserForm = document.getElementById('add-user-form');
    
    if (addUserForm) {
        addUserForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const name = document.getElementById('admin-name').value;
            const email = document.getElementById('admin-email').value;
            const password = document.getElementById('admin-password').value;
            
            const errorMsg = document.getElementById('admin-error-message');
            const successMsg = document.getElementById('admin-success-message');
            
            errorMsg.textContent = '';
            successMsg.textContent = '';
            
            if (addUser(name, email, password)) {
                successMsg.textContent = 'User added successfully!';
                addUserForm.reset();
                loadUsers();
            } else {
                errorMsg.textContent = 'Email already exists';
            }
        });
    }
});

