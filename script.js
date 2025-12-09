// ===========================================
// CONFIGURACIONES INICIALES
// ===========================================
const WHATSAPP_NUMBER = "59177995148"; // REEMPLAZA CON TU NÚMERO REAL
const CAMPAMENTO_NOMBRE = "Kadhos Camp 2026 - Sin Límites";

// ===========================================
// 1. MENÚ HAMBURGUESA (MOBILE)
// ===========================================
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
        menuToggle.innerHTML = nav.classList.contains('active') 
            ? '<i class="fas fa-times"></i>' 
            : '<i class="fas fa-bars"></i>';
    });

    // Cerrar menú al hacer clic en un enlace
    const navLinks = document.querySelectorAll('.nav-list a');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        });
    });
}

// ===========================================
// 2. FAQ ACORDEÓN (PREGUNTAS FRECUENTES)
// ===========================================
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        
        // Cerrar otros FAQ abiertos
        faqQuestions.forEach(otherQuestion => {
            const otherItem = otherQuestion.parentElement;
            if (otherItem !== faqItem && otherItem.classList.contains('active')) {
                otherItem.classList.remove('active');
            }
        });
        
        // Abrir/cerrar el FAQ actual
        faqItem.classList.toggle('active');
    });
});

// ===========================================
// 3. BOTONES DE EQUIPO (WHATSAPP PERSONALIZADO)
// ===========================================
const equipoButtons = document.querySelectorAll('.btn-equipo');

equipoButtons.forEach(button => {
    button.addEventListener('click', () => {
        const equipo = button.getAttribute('data-equipo');
        const mensaje = `¡Hola! Quiero inscribirme en ${CAMPAMENTO_NOMBRE} y me gustaría ser parte del equipo ${equipo}. ¿Podrían darme más información?`;
        const urlWhatsApp = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensaje)}`;
        
        window.open(urlWhatsApp, '_blank');
    });
});

// ===========================================
// 4. ANIMACIONES AL HACER SCROLL
// ===========================================
function checkScrollAnimations() {
    const elementos = document.querySelectorAll('.card, .equipo-card, .actividad-card, .contacto-item');
    
    elementos.forEach(elemento => {
        const elementoTop = elemento.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementoTop < windowHeight * 0.85) {
            elemento.style.opacity = '1';
            elemento.style.transform = 'translateY(0)';
        }
    });
}

// Estilos iniciales para las animaciones
document.addEventListener('DOMContentLoaded', () => {
    const elementosAnimados = document.querySelectorAll('.card, .equipo-card, .actividad-card, .contacto-item');
    
    elementosAnimados.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Primera verificación
    setTimeout(checkScrollAnimations, 100);
});

// ===========================================
// 5. HEADER CON EFECTO AL SCROLL
// ===========================================
let lastScroll = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    // Efecto de sombra al hacer scroll
    if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.15)';
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.98)';
    } else {
        header.style.boxShadow = '0 2px 15px rgba(0, 0, 0, 0.1)';
        header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
    }
    
    // Ocultar/mostrar header al hacer scroll (solo móvil)
    if (window.innerWidth <= 768) {
        const currentScroll = window.scrollY;
        
        if (currentScroll > lastScroll && currentScroll > 100) {
            header.style.transform = 'translateY(-100%)';
        } else {
            header.style.transform = 'translateY(0)';
        }
        lastScroll = currentScroll;
    }
    
    // Verificar animaciones al scroll
    checkScrollAnimations();
});

// ===========================================
// 6. CONTADOR DE INSCRIPCIONES (SIMULADO)
// ===========================================
function actualizarContadorInscripciones() {
    const contadorElement = document.getElementById('contador-inscripciones');
    
    if (contadorElement) {
        // Número aleatorio entre 15 y 45 (simulación)
        const inscripciones = Math.floor(Math.random() * 31) + 15;
        contadorElement.textContent = inscripciones;
    }
}

// Si quieres agregar un contador, agrega este HTML en alguna sección:
// <p><span id="contador-inscripciones">0</span> jóvenes ya se han inscrito</p>

// ===========================================
// 7. BOTÓN FLOTANTE DE WHATSAPP
// ===========================================
function crearBotonFlotanteWhatsApp() {
    // Verificar si ya existe
    if (document.getElementById('whatsapp-flotante')) return;
    
    const botonFlotante = document.createElement('a');
    botonFlotante.id = 'whatsapp-flotante';
    botonFlotante.href = `https://wa.me/${WHATSAPP_NUMBER}?text=¡Hola!%20Quiero%20más%20información%20sobre%20${encodeURIComponent(CAMPAMENTO_NOMBRE)}`;
    botonFlotante.target = '_blank';
    botonFlotante.innerHTML = '<i class="fab fa-whatsapp"></i>';
    botonFlotante.title = 'Escríbenos por WhatsApp';
    
    // Estilos para el botón flotante
    Object.assign(botonFlotante.style, {
        position: 'fixed',
        bottom: '25px',
        right: '25px',
        backgroundColor: '#25D366',
        color: 'white',
        width: '60px',
        height: '60px',
        borderRadius: '50%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: '30px',
        boxShadow: '0 4px 15px rgba(37, 211, 102, 0.4)',
        zIndex: '9999',
        textDecoration: 'none',
        transition: 'all 0.3s ease'
    });
    
    // Efecto hover
    botonFlotante.addEventListener('mouseenter', () => {
        botonFlotante.style.transform = 'scale(1.1)';
        botonFlotante.style.boxShadow = '0 6px 20px rgba(37, 211, 102, 0.6)';
    });
    
    botonFlotante.addEventListener('mouseleave', () => {
        botonFlotante.style.transform = 'scale(1)';
        botonFlotante.style.boxShadow = '0 4px 15px rgba(37, 211, 102, 0.4)';
    });
    
    document.body.appendChild(botonFlotante);
}

// ===========================================
// 8. INICIALIZACIÓN AL CARGAR LA PÁGINA
// ===========================================
document.addEventListener('DOMContentLoaded', () => {
    console.log(`${CAMPAMENTO_NOMBRE} - Página cargada correctamente 🏕️`);
    
    // Actualizar todos los enlaces de WhatsApp con el número real
    actualizarEnlacesWhatsApp();
    
    // Crear botón flotante de WhatsApp
    crearBotonFlotanteWhatsApp();
    
    // Actualizar contador (si existe)
    actualizarContadorInscripciones();
    
    // Verificar animaciones iniciales
    checkScrollAnimations();
    
    // Smooth scroll para enlaces internos
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
});

// ===========================================
// 9. FUNCIÓN PARA ACTUALIZAR ENLACES DE WHATSAPP
// ===========================================
function actualizarEnlacesWhatsApp() {
    const enlacesWhatsApp = document.querySelectorAll('a[href*="wa.me"]');
    
    enlacesWhatsApp.forEach(enlace => {
        const hrefActual = enlace.getAttribute('href');
        const nuevoHref = hrefActual.replace(/wa\.me\/\d+/, `wa.me/${WHATSAPP_NUMBER}`);
        
        if (hrefActual.includes('TU_NUMERO')) {
            enlace.setAttribute('href', nuevoHref);
        }
    });
    
    // Actualizar también enlaces tel:
    const enlacesTelefono = document.querySelectorAll('a[href^="tel:"]');
    enlacesTelefono.forEach(enlace => {
        const hrefActual = enlace.getAttribute('href');
        if (hrefActual.includes('TU_NUMERO')) {
            enlace.setAttribute('href', `tel:+${WHATSAPP_NUMBER}`);
        }
    });
}

// ===========================================
// 10. DETECTAR CLICKS EN BOTONES DE INSCRIPCIÓN
// ===========================================
document.addEventListener('click', (e) => {
    // Detectar clicks en cualquier botón que tenga "inscrib" en su texto/clase
    if (e.target.textContent.toLowerCase().includes('inscrib') || 
        e.target.classList.contains('btn-hero') || 
        e.target.classList.contains('btn-promo')) {
        
        console.log(`Usuario interesado en inscribirse - ${new Date().toLocaleString()}`);
        
        // Aquí podrías agregar Google Analytics o Facebook Pixel
        // Ejemplo: gtag('event', 'click_inscripcion', { ... });
    }
});

// ===========================================
// 11. PREVENIR COMPORTAMIENTOS POR DEFECTO
// ===========================================
document.addEventListener('contextmenu', (e) => {
    if (e.target.tagName === 'IMG') {
        e.preventDefault(); // Prevenir descarga de imágenes con clic derecho
    }
});

// ===========================================
// 12. MEJORAR ACCESIBILIDAD DEL TECLADO
// ===========================================
document.addEventListener('keydown', (e) => {
    // Cerrar menú hamburguesa con ESC
    if (e.key === 'Escape' && nav && nav.classList.contains('active')) {
        nav.classList.remove('active');
        if (menuToggle) {
            menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
        }
    }
    
    // Navegación con teclado en FAQ
    if (e.key === 'Enter' || e.key === ' ') {
        if (e.target.classList.contains('faq-question')) {
            e.preventDefault();
            e.target.click();
        }
    }
});