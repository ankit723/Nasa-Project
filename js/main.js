// Main JavaScript file for index.html

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Update navigation
    updateNavigation();
    
    // Initialize NASA API data
    initializeAPIData();
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
});

