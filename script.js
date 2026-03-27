// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Form submission (placeholder)
document.querySelector('form').addEventListener('submit', function(e) {
    e.preventDefault();
    alert('Thank you for your message! We will get back to you soon.');
});

// Tracking form
document.getElementById('tracking-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const trackingNumber = this.querySelector('input').value;
    // Mock tracking logic
    document.getElementById('tracking-result').style.display = 'block';
    // For demo, random location
    const locations = ['Warehouse A, New York', 'In Transit to Chicago', 'Delivered to Customer', 'Port of Los Angeles', 'Air Freight Hub, Atlanta'];
    const randomLocation = locations[Math.floor(Math.random() * locations.length)];
    document.getElementById('location').textContent = randomLocation;
});