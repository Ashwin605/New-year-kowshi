document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const loader = document.getElementById('loader');
    const bgMusic = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-toggle');
    const giftBox = document.getElementById('gift-box-trigger');
    const celebrationOverlay = document.getElementById('celebration-overlay');
    const replayBtn = document.getElementById('replay-btn');
    const typewriterText = document.getElementById('typewriter-text');
    
    // 1. Loading Screen
    window.addEventListener('load', () => {
        setTimeout(() => {
            loader.classList.add('hidden');
            // Trigger Hero Animations
            document.querySelectorAll('.hero-content .fade-up').forEach(el => {
                el.classList.add('visible');
            });
        }, 1500);
    });

    // 2. Audio Control
    let isPlaying = false;
    musicBtn.addEventListener('click', () => {
        if (isPlaying) {
            bgMusic.pause();
            musicBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="icon-music"><path d="M9 18V5l12-2v13"></path><circle cx="6" cy="18" r="3"></circle><circle cx="18" cy="16" r="3"></circle></svg>';
            musicBtn.style.background = "rgba(255, 255, 255, 0.1)";
        } else {
            bgMusic.play().catch(e => console.log("Audio autoplay prevented"));
            musicBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="4" width="4" height="16"></rect><rect x="14" y="4" width="4" height="16"></rect></svg>';
            musicBtn.style.background = "rgba(212, 175, 55, 0.4)"; // Gold tint
        }
        isPlaying = !isPlaying;
    });

    // 3. Scroll Animations (Intersection Observer)
    const observerOptions = {
        threshold: 0.2,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // Trigger Typewriter if it's the message section
                if (entry.target.querySelector('#typewriter-text') && !typewriterStarted) {
                    typewriter();
                    typewriterStarted = true;
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.fade-on-scroll, .wish-item').forEach(el => {
        observer.observe(el);
    });

    // 4. Typewriter Effect
    const message = "Another year implies a fresh start, fresh possibilities, and fresh memories waiting to be made. \n\nI'm so lucky to have you in my life, Kowshi. Thank you for being the amazing person you are. \n\nLet's make 2026 the best one yet! 🥂✨";
    let typeIndex = 0;
    let typewriterStarted = false;

    function typewriter() {
        if (typeIndex < message.length) {
            typewriterText.innerHTML += message.charAt(typeIndex);
            typeIndex++;
            setTimeout(typewriter, 50); // Typing speed
        }
    }

    // 5. Memory Card Interaction
    const cards = document.querySelectorAll('.memory-card');
    cards.forEach(card => {
        card.addEventListener('click', () => {
            card.classList.toggle('flipped');
        });
    });

    // 6. Celebration / Fireworks
    giftBox.addEventListener('click', () => {
        giftBox.style.transform = "scale(0.9)";
        setTimeout(() => {
            giftBox.style.transform = "scale(5)";
            giftBox.style.opacity = "0";
            setTimeout(() => {
                celebrationOverlay.classList.add('active');
                startFireworks();
            }, 300);
        }, 200);
    });

    replayBtn.addEventListener('click', () => {
        location.reload();
    });

    // --- Lightweight Fireworks Engine ---
    const canvas = document.getElementById('fireworks-canvas');
    const ctx = canvas.getContext('2d');
    let fwRunning = false;
    let particles = [];

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    function createParticle(x, y, color) {
        const p = {
            x: x,
            y: y,
            color: color,
            velocity: {
                x: (Math.random() - 0.5) * 8,
                y: (Math.random() - 0.5) * 8
            },
            alpha: 1,
            life: Math.random() * 0.6 + 0.4
        };
        return p;
    }

    function startFireworks() {
        if (fwRunning) return;
        fwRunning = true;
        animateFireworks();
        
        // Launch auto fireworks
        setInterval(() => {
            if (!document.hidden) {
                const x = Math.random() * canvas.width;
                const y = Math.random() * canvas.height / 2;
                const colors = ['#ff00cc', '#d4af37', '#00ffff', '#ffdd00', '#ffffff'];
                const color = colors[Math.floor(Math.random() * colors.length)];
                
                for (let i = 0; i < 50; i++) {
                    particles.push(createParticle(x, y, color));
                }
            }
        }, 800);
    }

    function animateFireworks() {
        requestAnimationFrame(animateFireworks);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'; // Trails
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.globalCompositeOperation = 'lighter';

        particles.forEach((p, index) => {
            p.velocity.y += 0.05; // Gravity
            p.x += p.velocity.x;
            p.y += p.velocity.y;
            p.alpha -= 0.01;

            ctx.globalAlpha = p.alpha;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            ctx.fill();

            if (p.alpha <= 0) {
                particles.splice(index, 1);
            }
        });
    }

    // Parallax Effect for Hero
    document.addEventListener('mousemove', (e) => {
        const moveX = (e.clientX - window.innerWidth / 2) * 0.01;
        const moveY = (e.clientY - window.innerHeight / 2) * 0.01;
        
        const heroBg = document.querySelector('.parallax-bg');
        if (heroBg) {
            heroBg.style.transform = `scale(1.1) translate(${moveX}px, ${moveY}px)`;
        }
    });

});
