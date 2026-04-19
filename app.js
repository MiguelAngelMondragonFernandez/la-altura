document.addEventListener('DOMContentLoaded', () => {
    // Inyectar Favicon
    const favicon = document.createElement('link');
    favicon.rel = 'icon';
    favicon.href = 'imgs/favicon.png';
    favicon.type = 'image/png';
    document.head.appendChild(favicon);

    // Inyectar Navbar
    const nav = document.getElementById('navbar');
    if (nav) {
        nav.innerHTML = `
            <div class="navbar-bg">
                <div class="contenedor navbar">
                    <a href="index.html" class="nav-link">Inicio</a>
                    <a href="nosotros.html" class="nav-link">Nosotros</a>
                    <a href="menu.html" class="nav-link">Menú</a>
                    <a href="juegos.html" class="nav-link">Juegos</a>
                    <a href="eventos.html" class="nav-link">Eventos</a>
                    <a href="promociones.html" class="nav-link">Promociones</a>
                    <a href="galeria.html" class="nav-link">Galería</a>
                    <a href="domicilio.html" class="nav-link">A Domicilio</a>
                    <a href="ubicacion.html" class="nav-link">Ubicación</a>
                    <a href="contacto.html" class="nav-link">Contacto</a>
                </div>
            </div>`;
    }

    // Inyectar Footer
    const footer = document.getElementById('footer');
    if (footer) {
        footer.innerHTML = `
            <footer class="footer">
                <div class="contenedor">
                    <p>República de Costa Rica 9, Centro, Xochitepec, Mor.</p>
                    <p>© 2026 La Altura Grill & Bar - Todos los derechos reservados</p>
                </div>
            </footer>`;
    }

    // --- Lógica de Carrusel General ---
    const initSliders = () => {
        const containers = document.querySelectorAll('.slider-container');
        
        containers.forEach(container => {
            const nextBtn = container.querySelector('.next');
            const prevBtn = container.querySelector('.prev');
            const items = container.querySelectorAll('.slider-img, .cover-item');
            const coverflow = container.querySelector('.coverflow-carousel');
            
            if (items.length === 0) return;

            let currentIndex = Array.from(items).findIndex(item => item.classList.contains('active'));
            if (currentIndex === -1) currentIndex = 0;

            const updateSlider = (newIndex) => {
                // Quitar clase activa del actual
                items[currentIndex].classList.remove('active');
                
                // Calcular nuevo índice circular
                currentIndex = (newIndex + items.length) % items.length;
                
                // Añadir clase activa al nuevo
                const activeItem = items[currentIndex];
                activeItem.classList.add('active');

                // Si es un carrusel tipo coverflow, calcular el desplazamiento para centrar
                if (coverflow) {
                    const containerWidth = container.offsetWidth;
                    const itemWidth = activeItem.offsetWidth;
                    const itemOffsetLeft = activeItem.offsetLeft;
                    
                    // Cálculo para centrar: Centro del contenedor - (inicio del item + mitad del item)
                    const translateX = (containerWidth / 2) - (itemOffsetLeft + itemWidth / 2);
                    coverflow.style.transform = `translateX(${translateX}px)`;
                }
            };

            // Inicializar posición si es coverflow
            if (coverflow) {
                // Pequeño delay para asegurar que el DOM y estilos estén aplicados
                setTimeout(() => updateSlider(currentIndex), 100);
            }

            if (nextBtn) {
                nextBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    updateSlider(currentIndex + 1);
                });
            }
            if (prevBtn) {
                prevBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    updateSlider(currentIndex - 1);
                });
            }
        });
    };

    initSliders();
});
