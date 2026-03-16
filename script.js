// ============ INICIALIZAR AOS (Animaciones) ============
AOS.init({
    duration: 1200,
    once: true,
    offset: 100,
    easing: 'ease-in-out-quad'
});

// ============ PRELOADER ============
window.addEventListener('load', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.style.display = 'none';
    }, 2000);
});

// ============ MODO OSCURO ============
const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

// Cargar tema guardado
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') {
    body.classList.add('dark-mode');
    themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
}

themeToggle.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    if (body.classList.contains('dark-mode')) {
        localStorage.setItem('theme', 'dark');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    } else {
        localStorage.setItem('theme', 'light');
        themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
    }
});

// ============ BACK TO TOP ============
const backToTopBtn = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
        backToTopBtn.classList.add('show');
    } else {
        backToTopBtn.classList.remove('show');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// ============ MODAL DE PROYECTOS ============
const projectModal = document.getElementById('projectModal');
const closeBtn = document.querySelector('.close');
const modalBody = document.getElementById('modal-body');

// Datos de proyectos detallados
const projectsData = {
    crm: {
        title: 'Mini CRM de clientes',
        description: 'Sistema Web completo para registrar, editar y eliminar clientes. Ideal para negocios pequeños que necesitan organizar su cartera de clientes de forma profesional.',
        features: [
            'Registro de clientes con validación',
            'Edición de información en tiempo real',
            'Eliminación segura de registros',
            'Búsqueda y filtrado avanzado',
            'Base de datos SQL Server'
        ],
        technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'SQL Server'],
        link: '#'
    },
    landing: {
        title: 'Landing Page Moderna',
        description: 'Página web moderna con secciones de servicios, contactos y testimonios. Diseñada para convertir visitantes en clientes potenciales.',
        features: [
            'Diseño responsivo y atractivo',
            'Sección de servicios interactiva',
            'Formulario de contacto funcional',
            'Testimonios de clientes',
            'Optimizada para SEO'
        ],
        technologies: ['HTML', 'CSS', 'JavaScript'],
        link: '#'
    },
    agenda: {
        title: 'Agenda de Citas',
        description: 'Aplicación web para agendar citas con validación de horarios disponibles y CRUD básico. Perfecta para negocios de servicios.',
        features: [
            'Calendario interactivo',
            'Validación de horarios',
            'CRUD completo de citas',
            'Notificaciones de recordatorio',
            'Base de datos MySQL'
        ],
        technologies: ['HTML', 'CSS', 'JavaScript', 'Node.js', 'MySQL'],
        link: '#'
    },
    dashboard: {
        title: 'Dashboard de Productividad',
        description: 'Tablero interactivo para crear tareas, marcar progreso y visualizar estadísticas en tiempo real. Ideal para gestión de proyectos.',
        features: [
            'Crear y editar tareas',
            'Marcar tareas completadas',
            'Gráficos de estadísticas',
            'Sistema de prioridades',
            'Almacenamiento local'
        ],
        technologies: ['HTML', 'CSS', 'JavaScript'],
        link: '#'
    }
};

// Abrir modal
document.querySelectorAll('.btn-modal').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const projectId = e.target.dataset.project;
        const project = projectsData[projectId];
        
        if (project) {
            modalBody.innerHTML = `
                <h3>${project.title}</h3>
                <p><strong>Descripción:</strong> ${project.description}</p>
                
                <h4 style="margin-top: 20px; color: #0a6cf1;">Características:</h4>
                <ul style="margin-left: 20px; margin-bottom: 15px;">
                    ${project.features.map(f => `<li>${f}</li>`).join('')}
                </ul>
                
                <h4 style="color: #0a6cf1;">Tecnologías:</h4>
                <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-bottom: 20px;">
                    ${project.technologies.map(t => `<span style="background: linear-gradient(135deg, rgba(10, 108, 241, 0.15), rgba(0, 201, 183, 0.1)); color: #0a6cf1; padding: 8px 14px; border-radius: 20px; font-size: 0.9rem; border: 1px solid rgba(10, 108, 241, 0.2); font-weight: 600;">${t}</span>`).join('')}
                </div>
            `;
            projectModal.style.display = 'block';
            document.body.style.overflow = 'hidden';
        }
    });
});

// Cerrar modal
closeBtn.addEventListener('click', () => {
    projectModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
    if (e.target === projectModal) {
        projectModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// Cerrar modal con tecla ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && projectModal.style.display === 'block') {
        projectModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

// ============ FILTRO DE PROYECTOS ============
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        // Remover clase active de todos los botones
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        
        // Agregar clase active al botón clickeado
        e.target.classList.add('active');
        
        // Obtener categoría
        const filter = e.target.dataset.filter;
        
        // Filtrar tarjetas con animación
        document.querySelectorAll('.card').forEach(card => {
            if (filter === 'all' || card.dataset.category === filter) {
                card.style.opacity = '0';
                card.classList.remove('hidden');
                setTimeout(() => {
                    card.style.transition = 'opacity 0.4s ease';
                    card.style.opacity = '1';
                }, 10);
            } else {
                card.style.opacity = '1';
                setTimeout(() => {
                    card.style.transition = 'opacity 0.4s ease';
                    card.style.opacity = '0';
                    setTimeout(() => {
                        card.classList.add('hidden');
                    }, 400);
                }, 10);
            }
        });
    });
});

// ============ NAVEGACIÓN SUAVE ============
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href !== '#' && document.querySelector(href)) {
            e.preventDefault();
            const target = document.querySelector(href);
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ============ EFECTO PARALLAX ============
window.addEventListener('scroll', () => {
    const hero = document.querySelector('.hero');
    const scrollPosition = window.scrollY;
    
    if (hero) {
        hero.style.backgroundPosition = `0 ${scrollPosition * 0.5}px`;
    }
});

// ============ ANIMACIÓN AL ESCRIBIR (Opcional) ============
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(start);
        }
    }, 16);
};

// ============ RESPONSIVE NAVBAR ============
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        navMenu.style.display = navMenu.style.display === 'flex' ? 'none' : 'flex';
    });
    
    // Cerrar menú al hacer click en un link
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            navMenu.style.display = 'none';
        });
    });
}

// ============ EFECTO DE SCROLL EN NAVBAR ============
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(10, 108, 241, 0.15)';
    } else {
        navbar.style.boxShadow = '0 4px 30px rgba(10, 108, 241, 0.1)';
    }
});

console.log('✅ Portafolio cargado exitosamente');
