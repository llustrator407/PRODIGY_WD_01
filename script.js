document.addEventListener('DOMContentLoaded', () => {
    document.body.classList.remove('fade-in-start');
    
    const contactForm = document.getElementById('contact-form');
    const statusMessage = document.getElementById('form-status-message');

    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault();

            const submitButton = contactForm.querySelector('button[type="submit"]');
            const originalButtonText = submitButton.innerHTML;
            submitButton.innerHTML = 'Sending...';
            submitButton.disabled = true;

            setTimeout(() => {
                contactForm.reset();

                statusMessage.classList.remove('is-hidden');
                
                submitButton.innerHTML = originalButtonText;
                submitButton.disabled = false;

                setTimeout(() => {
                    statusMessage.classList.add('is-hidden');
                }, 5000);

            }, 1500);
        });
    }
});


const nav = document.getElementById('main-nav');
const hamburgerBtn = document.getElementById('hamburger-btn');
const mobileMenu = document.getElementById('mobile-menu');

function toggleMobileMenu() {
    hamburgerBtn.classList.toggle('active');
    mobileMenu.classList.toggle('active');
}

hamburgerBtn.addEventListener('click', toggleMobileMenu);

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        nav.classList.add('bg-[--nav-scrolled-bg-color]', 'py-3', 'shadow-xl');
        nav.classList.remove('bg-[--nav-bg-color]', 'py-4', 'shadow-lg');
        
    } else {
        nav.classList.remove('bg-[--nav-scrolled-bg-color]', 'py-3', 'shadow-xl');
        nav.classList.add('bg-[--nav-bg-color]', 'py-4', 'shadow-lg');
    }
});
