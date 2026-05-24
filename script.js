const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const delay = parseInt(el.dataset.delay) || 0;

            setTimeout(() => {
                el.classList.add('visible');
                const bar = el.querySelector('.skill-bar');
                if (bar) {
                    setTimeout(() => {
                        bar.classList.add('fill');
                    }, 150);
                }
            }, delay);

            observer.unobserve(el);
        }
    });
}, { threshold: 0.12 });

document.querySelectorAll('.info-card, .skill-card, .goal-card').forEach((el, i) => {
    el.dataset.delay = i * 90;
    observer.observe(el);
});

const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a, .nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(s => {
        if (window.scrollY >= s.offsetTop - 140) {
            current = s.id;
        }
    });

    navLinks.forEach(a => {
        const active = a.getAttribute('href') === '#' + current;
        a.style.color = active ? 'var(--accent)' : '';
        if (a.classList.contains('nav-link')) {
            a.style.background = active ? 'var(--glow)' : '';
            a.style.borderColor = active ? 'var(--border)' : 'transparent';
        }
    });
});

document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});