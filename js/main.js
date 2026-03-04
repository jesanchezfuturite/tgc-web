// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
    
    // Navbar scroll effect
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Dynamic Text Rotation using rough Typed.js implementation or Vanilla interval
    const dynamicTextElement = document.getElementById('dynamic-text');
    if (dynamicTextElement) {
        const words = ["Let's Gou.", "Gou beyond.", "Atrévete a perderte."];
        let wordIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 150;
        let pouseTime = 2000;

        function typeEffect() {
            const currentWord = words[wordIndex];
            
            if (isDeleting) {
                // Remove char
                dynamicTextElement.innerText = currentWord.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50; // faster when deleting
            } else {
                // Add char
                dynamicTextElement.innerText = currentWord.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 150;
            }

            // Word is complete
            if (!isDeleting && charIndex === currentWord.length) {
                isDeleting = true;
                typingSpeed = pouseTime; // wait before deleting
            } 
            // Word is fully deleted
            else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                wordIndex = (wordIndex + 1) % words.length;
                typingSpeed = 500; // wait before typing new word
            }

            setTimeout(typeEffect, typingSpeed);
        }

        // Start effect
        setTimeout(typeEffect, 1000);
    }
});
