const invocationForm = document.getElementById('invocation-form');
const scareBox = document.getElementById('scare-box');
const scareText = document.getElementById('scare-text');
const screamAudio = document.getElementById('scream-audio');

invocationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    scareText.textContent = "Pacto sellado... Revisa debajo de tu cama esta noche.";

    if (screamAudio) {
        screamAudio.currentTime = 0;
        screamAudio.play().catch(err => console.log("Audio autobloqueado por el navegador:", err));
    }

    document.body.style.filter = "invert(100%) hue-rotate(180deg) blur(2px)";
    setTimeout(() => {
        document.body.style.filter = "none";
        scareBox.classList.remove('hidden');
        invocationForm.reset();
        setTimeout(() => {
            scareBox.classList.add('hidden');
        }, 5000);
    }, 150);
});

// -- Coverflow 3D Logic --
const items = document.querySelectorAll('.coverflow-item');
const prevBtn = document.getElementById('coverPrev');
const nextBtn = document.getElementById('coverNext');
const dotsContainer = document.querySelector('.coverflow-dots');
let currentIndex = 0;

// Inicializar Dots para los 8 elementos
items.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('dot-indicator');
    if (i === 0) dot.classList.add('active');
    dot.addEventListener('click', () => gotoSlide(i));
    dotsContainer.appendChild(dot);
});
const dots = document.querySelectorAll('.dot-indicator');

function updateCoverflow() {
    items.forEach((item, index) => {
        // Reset classes
        item.classList.remove('active', 'prev', 'next');

        // Hide overlays when not active
        const overlay = item.querySelector('.coverflow-overlay');
        if (overlay) {
            overlay.classList.add('hidden');
        }

        if (index === currentIndex) {
            item.classList.add('active');
        } else if (index === currentIndex - 1 || (currentIndex === 0 && index === items.length - 1)) {
            item.classList.add('prev');
        } else if (index === currentIndex + 1 || (currentIndex === items.length - 1 && index === 0)) {
            item.classList.add('next');
        }
    });

    // Update dots
    dots.forEach(d => d.classList.remove('active'));
    dots[currentIndex].classList.add('active');
}

function gotoSlide(index) {
    currentIndex = index;
    updateCoverflow();
}

prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex > 0) ? currentIndex - 1 : items.length - 1;
    updateCoverflow();
});

nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex < items.length - 1) ? currentIndex + 1 : 0;
    updateCoverflow();
});

// Lightbox Logic
const lightbox = document.getElementById('image-lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxCaption = document.getElementById('lightboxCaption');
const lightboxClose = document.getElementById('lightboxClose');

function openLightbox(src, title) {
    lightboxImg.src = src;
    lightboxCaption.textContent = title;
    lightbox.classList.remove('hidden');
}

if (lightboxClose) {
    lightboxClose.addEventListener('click', () => {
        lightbox.classList.add('hidden');
    });
}

if (lightbox) {
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            lightbox.classList.add('hidden');
        }
    });
}

// Toggle details via click
window.toggleDetails = function (element) {
    // Solo abre lightbox si está en el centro
    if (element.classList.contains('active')) {
        const img = element.querySelector('img');
        const title = element.querySelector('h3') ? element.querySelector('h3').textContent : "Imagen";
        openLightbox(img.src, title);
    } else {
        // Si clickea uno lateral, navegar hacia allí
        if (element.classList.contains('next')) {
            nextBtn.click();
        } else if (element.classList.contains('prev')) {
            prevBtn.click();
        }
    }
};

// -- Copy to Clipboard (Email) --
const emailLink = document.getElementById('copy-email');
const emailTooltip = document.getElementById('tooltip-email');

if (emailLink) {
    emailLink.addEventListener('click', (e) => {
        e.preventDefault();
        const emailText = "saritaxiomara18@gmail.com";
        navigator.clipboard.writeText(emailText).then(() => {
            emailTooltip.classList.add('show');
            setTimeout(() => {
                emailTooltip.classList.remove('show');
            }, 2000);
        });
    });
}

// Start Coverflow
updateCoverflow();
