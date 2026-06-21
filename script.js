const heroBtn = document.getElementById('heroBtn');
const heroHeading = document.querySelector('.hero-content h1');
const heroSubheading = document.querySelector('.hero-content h3');

heroBtn.addEventListener('click', () => {
    // 1. Remove classes if they somehow exist, to allow a clean reset
    heroHeading.classList.remove('fade-in');
    heroSubheading.classList.remove('fade-in');
    
    // Force a browser reflow to reset the animation state
    void heroHeading.offsetWidth; 
    void heroSubheading.offsetWidth;

    // 2. Update the personalized text
    heroHeading.textContent = "Happy Father's Day, DADDY!";
    heroSubheading.textContent = "Thank you for everything you do. Enjoy your special day! I love you so much, you're the best and I am forever grateful for you and for everything you do.";
    
    // 3. Apply the animation classes
    heroHeading.classList.add('fade-in');
    heroSubheading.classList.add('fade-in');

    // 4. Fade out and remove the button smoothly instead of a harsh instant hide
    heroBtn.style.transition = 'opacity 0.3s ease';
    heroBtn.style.opacity = '0';
    setTimeout(() => {
        heroBtn.style.display = 'none';
    }, 300);
});