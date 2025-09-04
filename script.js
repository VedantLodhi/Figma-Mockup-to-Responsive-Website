document.addEventListener('DOMContentLoaded', function() {
    // 1. VIDEO SECTION - Play/Pause functionality
    const video = document.getElementById('heroVideo');
    const playButton = document.getElementById('playButton');
    const playIcon = playButton.querySelector('.play-icon');
    
    if (video && playButton) {
        playButton.style.display = 'flex';
        
        // Play/Pause on video click
        video.addEventListener('click', toggleVideo);
        playButton.addEventListener('click', toggleVideo);
        
        function toggleVideo() {
            if (video.paused) {
                video.play();
                playButton.style.display = 'none';
            } else {
                video.pause();
                playButton.style.display = 'flex';
            }
        }
        
        // Update play button when video ends
        video.addEventListener('ended', function() {
            playButton.style.display = 'flex';
            playIcon.textContent = '▶';
        });
        
        // Update play button when video is paused
        video.addEventListener('pause', function() {
            playButton.style.display = 'flex';
            playIcon.textContent = '▶';
        });
        
        // Hide play button when video is playing
        video.addEventListener('play', function() {
            playButton.style.display = 'none';
        });
    }

    // Slider functionality
    const dots = document.querySelectorAll('.dot');
    const testimonialText = document.getElementById('testimonialText');
    const authorName = document.getElementById('authorName');
    const authorRole = document.getElementById('authorRole');
    const authorImage = document.getElementById('authorImage');

    const testimonials = [
        {
            text: "Most calendars are designed for teams. Slate is designed for freelancers who want a simple way to plan their schedule.",
            name: "John Doe",
            role: "Designer", 
            image: "assests/google.png"
        },
        {
            text: "Figma Land has transformed how we approach design. The collaboration features are incredible and the interface is intuitive.",
            name: "Sarah Johnson",
            role: "Product Manager" ,
            image: "assests/avatar.png"

        },
        {
            text: "As a freelancer, I needed a tool that was both powerful and simple. Figma Land delivers exactly what I was looking for.",
            name: "Mike Chen", 
            role: "Freelance Designer" , 
            image: "assests/avatar.png"
        }
    ];

    let currentTestimonial = 0;
    let autoSlideInterval;

    function updateTestimonial(index) {
        const testimonial = testimonials[index];
        testimonialText.textContent = testimonial.text;
        authorName.textContent = testimonial.name;
        authorRole.textContent = testimonial.role;
        authorImage.textContent = testimonial.image;
       
        dots.forEach((dot, i) => {
            if (i === index) {
                dot.classList.add('active');
                dot.style.background = 'white';
                dot.style.border = '2px solid #3B82F6';
            } else {
                dot.classList.remove('active');
                dot.style.background = '#3B82F6';
                dot.style.border = 'none';
            }
        });
    }

    // Dot click functionality
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentTestimonial = index;
            updateTestimonial(currentTestimonial);
            resetAutoSlide();
        });
    });

    // Auto slide every 5 seconds
    function startAutoSlide() {
        autoSlideInterval = setInterval(() => {
            currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            updateTestimonial(currentTestimonial);
        }, 5000);
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        startAutoSlide();
    }

    startAutoSlide();
 
    const contactForm = document.getElementById('contactForm');
    const modal = document.getElementById('successModal');
    const closeButton = document.querySelector('.close-button');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            
            const name = this.querySelector('input[type="text"]').value.trim();
            const email = this.querySelector('input[type="email"]').value.trim();
            const message = this.querySelector('textarea').value.trim();

            if (!name || !email || !message) {
                alert('Please fill in all fields.');
                return;
            }

            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Please enter a valid email address.');
                return;
            }

            showModal();
            
            this.reset();
        });
    }

    // Modal functionality
    function showModal() {
        modal.style.display = 'block';
        document.body.classList.add('modal-open');
    }

    function hideModal() {
        modal.style.display = 'none';
        document.body.classList.remove('modal-open');
    }

    if (closeButton) {
        closeButton.addEventListener('click', hideModal);
    }

    // Close modal on outside click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            hideModal();
        }
    });

    // Close modal on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            hideModal();
        }
    });


    const navLinks = document.querySelectorAll('.nav-list a, .footer-column a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const targetId = href.substring(1);
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });


    const header = document.querySelector('.header');
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.style.background = 'rgba(30, 41, 59, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#1E293B';
            header.style.backdropFilter = 'none';
        }
    });


    const ctaButtons = document.querySelectorAll('.cta-button, .order-button, .send-button, .subscribe-button');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function(e) {
        
            const ripple = document.createElement('span');
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            ripple.classList.add('ripple');
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });


    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.feature-card, .pricing-card, .contact-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    const partnerLogos = document.querySelectorAll('.partner-logo');
    partnerLogos.forEach(logo => {
        logo.addEventListener('mouseenter', function() {
            this.style.transform = 'scale(1.1)';
        });
        
        logo.addEventListener('mouseleave', function() {
            this.style.transform = 'scale(1)';
        });
    });

  
    const newsletterForm = document.querySelector('.newsletter-form');
    if (newsletterForm) {
        const subscribeBtn = newsletterForm.querySelector('.subscribe-button');
        const emailInput = newsletterForm.querySelector('.email-input');

        subscribeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            
            const email = emailInput.value.trim();
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && emailRegex.test(email)) {
                const originalText = this.textContent;
                this.textContent = 'Subscribing...';
                this.disabled = true;

                setTimeout(() => {
                    alert('Thank you for subscribing to our newsletter!');
                    emailInput.value = '';
                    this.textContent = originalText;
                    this.disabled = false;
                }, 2000);
            } else {
                alert('Please enter a valid email address.');
            }
        });
    }


    const mobileMenuToggle = document.createElement('button');
    mobileMenuToggle.className = 'mobile-menu-toggle';
    mobileMenuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
    
    const nav = document.querySelector('.nav');
    if (nav) {
        nav.parentNode.insertBefore(mobileMenuToggle, nav);

        function checkMobile() {
            if (window.innerWidth <= 768) {
                mobileMenuToggle.style.display = 'flex';
                nav.style.display = 'none';
                nav.style.position = 'absolute';
                nav.style.top = '100%';
                nav.style.left = '0';
                nav.style.right = '0';
                nav.style.background = 'rgba(30, 41, 59, 0.98)';
                nav.style.backdropFilter = 'blur(20px)';
                nav.style.padding = '20px';
                nav.style.borderTop = '1px solid rgba(255, 255, 255, 0.1)';
                nav.style.flexDirection = 'column';
                nav.style.gap = '20px';
            } else {
                mobileMenuToggle.style.display = 'none';
                nav.style.display = 'flex';
                nav.style.position = 'static';
                nav.style.background = 'none';
                nav.style.backdropFilter = 'none';
                nav.style.padding = '0';
                nav.style.borderTop = 'none';
                nav.style.flexDirection = 'row';
                nav.style.gap = '40px';
            }
        }

        window.addEventListener('resize', checkMobile);
        checkMobile();

        mobileMenuToggle.addEventListener('click', function() {
            const isVisible = nav.style.display === 'flex';
            nav.style.display = isVisible ? 'none' : 'flex';
            
            // Animate the toggle icon
            if (isVisible) {
                mobileMenuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
            } else {
                mobileMenuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>';
            }
        });

        // Close mobile menu when clicking on a link
        const navLinks = nav.querySelectorAll('a');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth <= 768) {
                    nav.style.display = 'none';
                    mobileMenuToggle.innerHTML = '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>';
                }
            });
        });
    }


    const style = document.createElement('style');
    style.textContent = `
        .ripple {
            position: absolute;
            border-radius: 50%;
            background: rgba(255, 255, 255, 0.3);
            transform: scale(0);
            animation: ripple-animation 0.6s linear;
            pointer-events: none;
        }
        
        @keyframes ripple-animation {
            to {
                transform: scale(4);
                opacity: 0;
            }
        }
        
        .cta-button, .order-button, .send-button, .subscribe-button {
            position: relative;
            overflow: hidden;
        }
    `;
    document.head.appendChild(style);
    
  
    if (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1' || window.location.protocol === 'file:') {
        
        const script = document.createElement('script');
        script.src = 'inspect-tool.js';
        document.head.appendChild(script);
    }
});
