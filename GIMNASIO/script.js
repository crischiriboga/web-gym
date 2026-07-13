// Funcionalidad para el menú de navegación en dispositivos móviles
const navSlide = () => {
    const burger = document.querySelector('.burger');
    const nav = document.querySelector('.nav-links');

    burger.addEventListener('click', () => {
        // Alternar el menú
        nav.classList.toggle('nav-active');

        // Animación del ícono de hamburguesa
        burger.classList.toggle('toggle');
    });
};

// Activar desplazamiento suave (Smooth Scroll)
const smoothScroll = () => {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            // Cerrar menú móvil al hacer clic en un enlace
            const nav = document.querySelector('.nav-links');
            if(nav.classList.contains('nav-active')){
                nav.classList.remove('nav-active');
            }

            // Desplazamiento hacia la sección
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
};

// Iniciar las funciones cuando el DOM esté cargado
document.addEventListener('DOMContentLoaded', () => {
    navSlide();
    smoothScroll();
});