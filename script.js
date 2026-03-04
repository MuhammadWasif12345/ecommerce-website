document.addEventListener('DOMContentLoaded', function () {
    // Smooth scroll for navigation links
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        });
    });

    // Background images array
    const bgImages = [
        'assets/BG Images/bg image.jpg',
        'assets/BG Images/bg image 2.jpg',
        'assets/BG Images/bg image 3.jpg',
        'assets/BG Images/bg image 4.jpg',
        'assets/BG Images/bg image 5.jpg',
        'assets/BG Images/bg image 6.jpg'
    ];

    let currentImageIndex = 0;

    // Function to change the background image
    function changeBackground() {
        const heroSection = document.querySelector('.hero');
        heroSection.style.backgroundImage = `url('${bgImages[currentImageIndex]}')`;
        currentImageIndex = (currentImageIndex + 1) % bgImages.length;
    }

    // Change background every 5 seconds
    setInterval(changeBackground, 5000);
});
