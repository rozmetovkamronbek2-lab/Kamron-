document.addEventListener('DOMContentLoaded', () => {
    // 1. Typing Effect Animation
    const typingText = document.querySelector('.typing-text');
    const words = ['Frontend Dasturchi', 'Web Developer', 'Kreativ Yaratuvchi'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 150;

    function type() {
        if (!typingText) return;
        
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = 50; // Tezroq o'chirish
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 150; // Yozish tezligi
        }

        if (!isDeleting && charIndex === currentWord.length) {
            isDeleting = true;
            typingDelay = 1500; // So'z tugagach kutish
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typingDelay = 500; // Keyingi so'zni boshlashdan oldin kutish
        }

        setTimeout(type, typingDelay);
    }
    
    // Start typing effect
    setTimeout(type, 1000);

    // 2. Scroll Animation with Intersection Observer
    const animatedElements = document.querySelectorAll('.animate-up');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('appear');
                // Optimizatsiya: bir marta ko'ringandan so'ng kuzatishni to'xtatish
                // observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    animatedElements.forEach(el => {
        observer.observe(el);
    });

    // 3. Navbar Scroll Effect & Active Link Highlight
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-links a');

    window.addEventListener('scroll', () => {
        // Navbar background on scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.add('scrolled');
            // navbar.classList.remove('scrolled'); // Har doim shaffof bo'lmasligi uchun pastda to'g'rilaymiz
            if(window.scrollY <= 10) navbar.classList.remove('scrolled');
        }

        // Active link based on scroll position
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // 4. Mobile Menu Toggle
    const menuBtn = document.getElementById('menu-btn');
    const navLinksContainer = document.querySelector('.nav-links');

    if (menuBtn) {
        menuBtn.addEventListener('click', () => {
            navLinksContainer.classList.toggle('active');
            
            // Simple logic to show/hide menu on mobile
            if (navLinksContainer.classList.contains('active')) {
                navLinksContainer.style.display = 'flex';
                navLinksContainer.style.flexDirection = 'column';
                navLinksContainer.style.position = 'absolute';
                navLinksContainer.style.top = '100%';
                navLinksContainer.style.left = '0';
                navLinksContainer.style.width = '100%';
                navLinksContainer.style.background = 'rgba(15, 23, 42, 0.95)';
                navLinksContainer.style.padding = '2rem 0';
                navLinksContainer.style.backdropFilter = 'blur(10px)';
                navLinksContainer.style.borderBottom = '1px solid var(--glass-border)';
            } else {
                navLinksContainer.style.display = 'none';
            }
        });
    }

    // Reset mobile menu styles on window resize
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            navLinksContainer.style.display = 'flex';
            navLinksContainer.style.flexDirection = 'row';
            navLinksContainer.style.position = 'static';
            navLinksContainer.style.background = 'transparent';
            navLinksContainer.style.padding = '0';
            navLinksContainer.style.borderBottom = 'none';
            navLinksContainer.classList.remove('active');
        } else {
            if (!navLinksContainer.classList.contains('active')) {
                navLinksContainer.style.display = 'none';
            }
        }
    });
    
    // Close mobile menu when clicking a link
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) {
                navLinksContainer.classList.remove('active');
                navLinksContainer.style.display = 'none';
            }
        });
    });
});
