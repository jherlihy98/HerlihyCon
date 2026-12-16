// Project gallery lightbox
const dlg = document.getElementById('lightbox');
const img = dlg.querySelector('img');
const caption = dlg.querySelector('.lb-caption');
let photos = [], title = '', i = 0;

function show(n) {
    i = (n + photos.length) % photos.length;
    img.src = photos[i];
    img.alt = `${title}, photo ${i + 1} of ${photos.length}`;
    caption.textContent = `${title} (${i + 1} of ${photos.length})`;
    dlg.classList.toggle('single', photos.length < 2);
}

document.querySelectorAll('.project').forEach((card) => {
    const list = card.dataset.images.split('|');
    const name = card.querySelector('.project-title').textContent;
    card.querySelector('img').alt = name;
    if (list.length > 1) {
        card.insertAdjacentHTML('beforeend', `<span class="badge">${list.length} photos</span>`);
    }
    card.addEventListener('click', () => {
        photos = list; title = name;
        show(0);
        dlg.showModal();
    });
});

dlg.querySelector('.prev').addEventListener('click', () => show(i - 1));
dlg.querySelector('.next').addEventListener('click', () => show(i + 1));
dlg.querySelector('.lb-close').addEventListener('click', () => dlg.close());
dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener('keydown', (e) => {
    if (photos.length < 2) return;
    if (e.key === 'ArrowLeft') show(i - 1);
    if (e.key === 'ArrowRight') show(i + 1);
});

// Swipe on phones
let startX = 0;
dlg.addEventListener('touchstart', (e) => { startX = e.touches[0].clientX; }, { passive: true });
dlg.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (photos.length > 1 && Math.abs(dx) > 50) show(dx < 0 ? i + 1 : i - 1);
});

// Contact form
const form = document.getElementById('contact-form');
const status = document.getElementById('form-status');
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button');
    btn.disabled = true;
    status.textContent = 'Sending...';
    try {
        const res = await fetch(form.action, {
            method: 'POST',
            body: new FormData(form),
            headers: { Accept: 'application/json' }
        });
        if (!res.ok) throw new Error(res.status);
        form.reset();
        status.textContent = 'Message sent. We will be in touch soon.';
    } catch {
        status.textContent = 'Message not sent. Please try again in a moment.';
    }
    btn.disabled = false;
});

// Mobile menu
const menuBtn = document.querySelector('.menu-btn');
const siteNav = document.getElementById('site-nav');
function setMenu(open) {
    menuBtn.setAttribute('aria-expanded', String(open));
    siteNav.classList.toggle('open', open);
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
siteNav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
