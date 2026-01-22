/**
 * PROYECTO: Regalo de 2 Meses
 * Estructura modular para añadir funciones fácilmente
 */

// 1. Función principal que inicia todo al cargar la página
const initLoveProject = () => {
    console.log("¡Proyecto de amor cargado con éxito! ❤️");
    
    // Iniciamos las funciones
    initCarouselControl();
    // Aquí puedes llamar futuras funciones, ej: initCounter();
};

/**
 * 2. Control del Carrusel Infinito
 * Aunque la animación es por CSS, esta función ayuda a manejar 
 * la interacción en dispositivos táctiles de forma más fluida.
 */
const initCarouselControl = () => {
    const carousel = document.getElementById('carousel-novios');
    
    if (!carousel) {
        console.warn("No se encontró el carrusel. Revisa el ID en el HTML.");
        return;
    }

    // Pausar animación al tocar en móviles (opcional, ya que el CSS :hover suele funcionar)
    carousel.addEventListener('touchstart', () => {
        carousel.style.animationPlayState = 'paused';
    }, { passive: true });

    carousel.addEventListener('touchend', () => {
        carousel.style.animationPlayState = 'running';
    }, { passive: true });
};

/**
 * 3. Ejemplo de cómo añadirías una función extra en el futuro:
 * (Solo la definís aquí y la llamás dentro de initLoveProject)
 */
const initLoveCounter = () => {
    // Lógica para contar los días que llevan juntos...
};


// EJECUCIÓN: Espera a que el HTML esté listo para disparar el JS
document.addEventListener('DOMContentLoaded', initLoveProject);
const audio = document.getElementById('musicaFondo');
const btnMusica = document.getElementById('btn-musica');
const iconMusica = document.getElementById('icon-musica');
const textMusica = btnMusica.querySelector('span span:last-child');

btnMusica.addEventListener('click', () => {
    if (audio.paused) {
        audio.play();
        iconMusica.textContent = '⏸'; // Icono de pausa
        textMusica.textContent = 'Pausar';
    } else {
        audio.pause();
        iconMusica.textContent = '▶'; // Icono de play
        textMusica.textContent = 'Reproducir';
    }
});

// Opcional: Iniciar al primer scroll
window.addEventListener('scroll', () => {
    if (audio.paused) {
        audio.play().then(() => {
            iconMusica.textContent = '⏸';
            textMusica.textContent = 'Pausar';
        }).catch(() => {});
    }
}, { once: true });