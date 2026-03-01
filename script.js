/**
 * YEOBAEK Fragrance - script.js
 * GSAP & ScrollTrigger Animations
 */

document.addEventListener("DOMContentLoaded", () => {
    // Register GSAP ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // 1. Header Scroll Effect
    const header = document.querySelector('.header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Hero Section Animations
    const tlHero = gsap.timeline();

    // Title Continuous Y-Axis Rotation
    const chars = document.querySelectorAll('.hero-title .char');
    chars.forEach((char, index) => {
        // Set an initial random rotation for organic feel
        gsap.set(char, {
            rotationY: Math.random() * 360,
            opacity: 0
        });

        // Fade in first
        gsap.to(char, {
            opacity: 1,
            duration: 1.5,
            ease: 'power2.out',
            delay: index * 0.1
        });

        // Continuous rotation on Y-axis
        gsap.to(char, {
            rotationY: "+=360", // Rotate additional 360 relative to current
            duration: 8 + Math.random() * 5, // Random speed per letter (8s to 13s)
            repeat: -1, // Infinite loop
            ease: "none" // Linear rotation for continuous feel
        });
    });

    // Subtitle & Scroll Indicator fade-in
    tlHero.fromTo('.hero-subtitle',
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: 'power2.out' },
        "-=0.5"
    );

    tlHero.fromTo('.scroll-indicator',
        { opacity: 0 },
        { opacity: 1, duration: 1, ease: 'power2.out' },
        "-=0.5"
    );

    // 3. Section Fade-in Animations (General)
    const fadeIns = document.querySelectorAll('.gsap-fade-in');
    fadeIns.forEach((el) => {
        gsap.fromTo(el,
            { opacity: 0, y: 15 },
            {
                opacity: 1,
                y: 0,
                duration: 1.5,
                ease: 'power2.out',
                scrollTrigger: {
                    trigger: el,
                    start: "top 85%", // Trigger when top of element hits 85% of viewport
                    toggleActions: "play none none reverse"
                }
            }
        );
    });



    // 5. Parallax Effect for Philosophy Image
    gsap.to('.gsap-parallax', {
        yPercent: 15, // Move down slightly as you scroll down
        ease: 'none',
        scrollTrigger: {
            trigger: '.philosophy',
            start: "top bottom",
            end: "bottom top",
            scrub: true // link animation progress to scroll bar
        }
    });
    // 6. Video Ping-Pong (Boomerang) Loop
    const videos = document.querySelectorAll('video.bottle');
    videos.forEach(vid => {
        let reverseInterval;

        // When the video ends, play it backwards smoothly
        vid.addEventListener('ended', () => {
            clearInterval(reverseInterval); // just in case
            reverseInterval = setInterval(() => {
                if (vid.currentTime <= 0.05) {
                    clearInterval(reverseInterval);
                    vid.play(); // Play forward again
                } else {
                    vid.currentTime -= 0.05; // Step backward
                }
            }, 30); // Approx 30 FPS for reversing
        });

        // Clear interval if somehow the video is played externally
        vid.addEventListener('play', () => {
            clearInterval(reverseInterval);
        });
    });

});
