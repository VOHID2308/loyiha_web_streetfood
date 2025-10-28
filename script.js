// Shared JavaScript for all pages
document.addEventListener('DOMContentLoaded', () => {
    // Initialize animations or other shared functionality
    console.log('Spicy Bites loaded - get ready for flavor!');
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // Order buttons animation
    document.querySelectorAll('button').forEach(button => {
        button.addEventListener('mouseenter', () => {
            button.classList.add('hover-pulse');
        });
        button.addEventListener('mouseleave', () => {
            button.classList.remove('hover-pulse');
        });
    });
});