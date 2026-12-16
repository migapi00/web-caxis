// Inicializar iconos Lucide
lucide.createIcons();

// Año dinámico en footer
document.getElementById('current-year').textContent = new Date().getFullYear();

// Menú móvil
const mobileBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

mobileBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
});

// Lógica del Comparador Antes / Después (Sliders interactivos)
document.querySelectorAll('[data-slider]').forEach(slider => {
    const afterDiv = slider.querySelector('.ba-after');
    const afterImg = afterDiv.querySelector('img');
    const handle = slider.querySelector('.ba-handle');
    let isDragging = false;

    const syncImageWidth = () => {
        afterImg.style.width = `${slider.getBoundingClientRect().width}px`;
    };
    syncImageWidth();
    window.addEventListener('resize', syncImageWidth);

    const updatePosition = (clientX) => {
        const rect = slider.getBoundingClientRect();
        let pos = ((clientX - rect.left) / rect.width) * 100;
        pos = Math.max(0, Math.min(100, pos));
        afterDiv.style.width = `${pos}%`;
        handle.style.left = `${pos}%`;
    };

    slider.addEventListener('pointerdown', (e) => {
        isDragging = true;
        slider.setPointerCapture(e.pointerId);
        updatePosition(e.clientX);
    });

    slider.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        updatePosition(e.clientX);
    });

    slider.addEventListener('pointerup', (e) => {
        isDragging = false;
        slider.releasePointerCapture(e.pointerId);
    });
});

// Simulación envío formulario
const contactForm = document.getElementById('contact-form');
const formSuccess = document.getElementById('form-success');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    formSuccess.classList.remove('hidden');
    contactForm.reset();
    setTimeout(() => {
        formSuccess.classList.add('hidden');
    }, 6000);
});

// Control Modales Legales
function openModal(id) {
    document.getElementById(id).classList.remove('hidden');
}

function closeModals() {
    document.querySelectorAll('[id^="modal-"]').forEach(m => m.classList.add('hidden'));
}

window.addEventListener('click', (e) => {
    if (e.target.id && e.target.id.startsWith('modal-')) {
        closeModals();
    }
});
