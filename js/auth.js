// Authentication System using localStorage

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('currentUser') !== null;
}

// Check if current user is admin
function isAdmin() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) return false;
    
    const users = getUsers();
    const user = users.find(u => u.email === currentUser);
    return user && user.isAdmin === true;
}

// Get all users from localStorage
function getUsers() {
    const users = localStorage.getItem('users');
    return users ? JSON.parse(users) : [];
}

// Save users to localStorage
function saveUsers(users) {
    localStorage.setItem('users', JSON.stringify(users));
}

// Initialize admin user if it doesn't exist
function initializeAdmin() {
    const users = getUsers();
    
    // Check if admin user exists
    const adminExists = users.find(u => u.isAdmin === true);
    
    if (!adminExists) {
        const adminUser = {
            id: 'admin_' + Date.now(),
            name: 'Admin User',
            email: 'admin@nasa.gov',
            password: 'admin123',
            isAdmin: true,
            registrationDate: new Date().toISOString()
        };
        users.push(adminUser);
        saveUsers(users);
        console.log('Admin user created: admin@nasa.gov / admin123');
    }
}

// Sign up function
function signup(name, email, password) {
    const users = getUsers();
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        return false;
    }
    
    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        password: password, // In production, this should be hashed
        isAdmin: false,
        registrationDate: new Date().toISOString()
    };
    
    users.push(newUser);
    saveUsers(users);
    
    return true;
}

// Login function
function login(email, password) {
    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        localStorage.setItem('currentUser', user.email);
        localStorage.setItem('userName', user.name);
        return true;
    }
    
    return false;
}

// Logout function
function logout() {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userName');
    window.location.href = 'index.html';
}

// Update navigation based on login status
function updateNavigation() {
    const authLink = document.getElementById('auth-link');
    const adminLink = document.getElementById('admin-link');
    const logoutLink = document.getElementById('logout-link');
    
    if (isLoggedIn()) {
        if (authLink) authLink.style.display = 'none';
        if (logoutLink) logoutLink.style.display = 'block';
        if (isAdmin() && adminLink) adminLink.style.display = 'block';
    } else {
        if (authLink) authLink.style.display = 'block';
        if (logoutLink) logoutLink.style.display = 'none';
        if (adminLink) adminLink.style.display = 'none';
    }
}

// Initialize on page load
if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', function() {
        updateNavigation();
    });
}

