document.addEventListener('DOMContentLoaded', () => {
    // 1. Navbar Scroll Effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Responsive Mobile Navigation Menu
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            navMenu.classList.toggle('open');
            const icon = hamburger.querySelector('i');
            if (navMenu.classList.contains('open')) {
                icon.classList.remove('fa-bars-staggered');
                icon.classList.add('fa-xmark');
            } else {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars-staggered');
            }
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('open');
            const icon = hamburger.querySelector('i');
            if (icon) {
                icon.classList.remove('fa-xmark');
                icon.classList.add('fa-bars-staggered');
            }
        });
    });

    // 3. Highlight Active Link on Scroll
    const sections = document.querySelectorAll('section');
    window.addEventListener('scroll', () => {
        let currentSection = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= (sectionTop - 180)) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    });

    // 4. Stats Counter Animation (IntersectionObserver)
    const metrics = document.querySelectorAll('.metric-num');
    
    const startCounters = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const targetVal = parseInt(target.getAttribute('data-val'), 10);
                let count = 0;
                const increment = Math.ceil(targetVal / 30);
                
                const updateCount = () => {
                    count += increment;
                    if (count < targetVal) {
                        target.innerText = count + (targetVal === 50 ? '+' : 'M+');
                        setTimeout(updateCount, 40);
                    } else {
                        target.innerText = targetVal + (targetVal === 50 ? '+' : 'M+');
                    }
                };
                
                updateCount();
                observer.unobserve(target);
            }
        });
    };

    const counterObserver = new IntersectionObserver(startCounters, {
        threshold: 0.5
    });

    metrics.forEach(metric => counterObserver.observe(metric));

    // 5. Contact Form Submission & WhatsApp Direct Routing
    const contactForm = document.getElementById('agency-form');
    const toast = document.getElementById('form-toast');

    if (contactForm && toast) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value;
            const phone = document.getElementById('phone').value;
            const serviceSelect = document.getElementById('service-select');
            const serviceKey = serviceSelect.value;
            const serviceName = serviceSelect.options[serviceSelect.selectedIndex].text;
            const message = document.getElementById('message').value;

            // Route to specific founder WhatsApp depending on the chosen service
            // Malik Farhan handles Web Suite and General Audits
            // Gohar Iqbal handles TikTok Marketing
            let recipientNumber = '923148735017'; // Malik Farhan (Default)
            
            if (serviceKey === 'tiktok-marketing' || (serviceName.toLowerCase().includes('tiktok') || serviceName.toLowerCase().includes('marketing'))) {
                recipientNumber = '923166375396'; // Gohar Iqbal
            }

            // Display Visual Toast Feedback
            toast.classList.remove('hidden');

            // Construct Whatsapp Pre-filled Text
            const textContent = `Aoa Alif Ecom Digital!\n\nName: ${name}\nPhone: ${phone}\nSelected Service: ${serviceName}\nBrand Info: ${message}`;
            const encodedText = encodeURIComponent(textContent);
            const waLink = `https://wa.me/${recipientNumber}?text=${encodedText}`;

            // Redirect to Whatsapp after short display timeout
            setTimeout(() => {
                window.open(waLink, '_blank');
                toast.classList.add('hidden');
                contactForm.reset();
            }, 1500);
        });
    }
});
