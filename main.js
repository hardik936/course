import './style.css'
import * as bootstrap from 'bootstrap'
import 'bootstrap-icons/font/bootstrap-icons.css'

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Reveal Animation Setup ---
    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');

                // Trigger Count Up if it's the stats section
                if (entry.target.id === "about") {
                    startCountUp();
                }

                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.reveal');
    revealElements.forEach((el, index) => {
        if (el.classList.contains('benefit-card') || el.classList.contains('timeline-item')) {
            el.style.transitionDelay = `${(index % 3) * 0.1}s`;
        }
        observer.observe(el);
    });

    // --- 2. Floating Countdown Bar ---
    setTimeout(() => {
        const countdownBar = document.getElementById('countdown-bar');
        if (countdownBar) countdownBar.classList.add('visible');
    }, 2000);

    startCountdown();

    // --- 3. Count Up Animation Logic ---
    function startCountUp() {
        // Select all text-teal h3s in the about section
        const stats = document.querySelectorAll('#about .text-teal');

        stats.forEach(stat => {
            const originalText = stat.innerText; // "12+" or "50k+"
            const numericValue = parseInt(originalText.replace(/\D/g, '')); // Extract 12 or 50
            if (isNaN(numericValue)) return;

            let startTimestamp = null;
            const duration = 2000; // 2 seconds

            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);

                // Easing function (easeOutExpo)
                const easedProgress = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);

                const currentVal = Math.floor(easedProgress * numericValue);

                // Reconstruct text (e.g. 50 + "k+")
                if (originalText.includes('k')) {
                    stat.innerText = currentVal + 'k+';
                } else {
                    stat.innerText = currentVal + '+';
                }

                if (progress < 1) {
                    window.requestAnimationFrame(step);
                } else {
                    stat.innerText = originalText; // Ensure exact final value
                }
            };
            window.requestAnimationFrame(step);
        });
    }

    // --- 4. Form Submission Logic (PHP Backend + Demo Fallback) ---
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const btn = form.querySelector('button[type="submit"]');
            const originalText = btn.innerText;
            btn.innerText = "Registering...";
            btn.disabled = true;

            const formData = {
                name: form.querySelector('input[type="text"]').value,
                email: form.querySelector('input[type="email"]').value,
                phone: form.querySelector('input[type="tel"]').value
            };

            if (!formData.name || !formData.email || !formData.phone) {
                alert("Please fill in all fields.");
                btn.innerText = originalText;
                btn.disabled = false;
                return;
            }

            try {
                // Attempt to connect to PHP backend
                const response = await fetch('./api/register.php', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(formData)
                });

                if (response.ok) {
                    const result = await response.json();
                    if (result.success) {
                        alert("🎉 Connected to DB: " + result.message);
                        form.reset();
                    } else {
                        alert("⚠️ DB Error: " + result.message);
                    }
                } else {
                    throw new Error("API not found");
                }

            } catch (error) {
                // FALLBACK FOR DEMO (If no XAMPP running)
                console.warn('Backend connection failed, running in Demo Mode.', error);

                // Simulate network delay
                await new Promise(r => setTimeout(r, 1000));

                alert("✅ DEMO MODE: Registration Simulated!\n\n(Since the PHP backend is not detected, we simulated a success response so you can test the UI flow.)");
                form.reset();
            } finally {
                btn.innerText = originalText;
                btn.disabled = false;
            }
        });
    });
});

function startCountdown() {
    // Set deadline to always be 2 days from now
    let duration = 2 * 24 * 60 * 60 + 14 * 60 * 60 + 30 * 60; // 2d 14h 30m in seconds

    const elDays = document.getElementById('days');
    const elHours = document.getElementById('hours');
    const elMinutes = document.getElementById('minutes');

    if (!elDays || !elHours || !elMinutes) return;

    setInterval(() => {
        duration--;
        if (duration < 0) duration = 300000; // Reset loop

        const d = Math.floor(duration / (24 * 3600));
        const h = Math.floor((duration % (24 * 3600)) / 3600);
        const m = Math.floor((duration % 3600) / 60);

        elDays.innerText = String(d).padStart(2, '0');
        elHours.innerText = String(h).padStart(2, '0');
        elMinutes.innerText = String(m).padStart(2, '0');
    }, 1000);
}
