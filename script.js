const GITHUB_USERNAME = "LuisRdgz"; 
const PROJECTS_CONTAINER = document.getElementById('github-projects');

/**
 * 1. CARGA DE PROYECTOS DESDE GITHUB API
 */
async function fetchGitHubProjects() {
    try {
        // Obtenemos los repositorios ordenados por los más recientes
        const response = await fetch(`https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6`);
        
        if (!response.ok) throw new Error('No se pudo conectar con GitHub');
        
        const repos = await response.json();
        
        // Limpiamos el contenedor de "Cargando..."
        PROJECTS_CONTAINER.innerHTML = "";

        repos.forEach(repo => {
            // Filtramos para no mostrar forks (solo proyectos tuyos)
            if (!repo.fork) {
                const projectCard = document.createElement('div');
                projectCard.className = 'project-card reveal'; // Añadimos 'reveal' para la animación
                
                projectCard.innerHTML = `
                    <div class="card-content">
                        <small style="color: var(--accent); font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">
                            ${repo.language || 'Code'}
                        </small>
                        <h3 style="margin: 12px 0; font-size: 1.4rem;">${repo.name}</h3>
                        <p style="color: var(--gray-light); font-size: 0.95rem; margin-bottom: 20px; min-height: 45px;">
                            ${repo.description || "Explora el código fuente de este proyecto en mi repositorio de GitHub."}
                        </p>
                        <div class="card-footer" style="display: flex; justify-content: space-between; align-items: center;">
                            <a href="${repo.html_url}" target="_blank" class="project-link" style="color: #fff; text-decoration: none; font-weight: 600;">
                                Ver repositorio <span style="margin-left: 5px;">→</span>
                            </a>
                            <span style="color: var(--gray-light); font-size: 0.8rem;">⭐ ${repo.stargazers_count}</span>
                        </div>
                    </div>
                `;
                PROJECTS_CONTAINER.appendChild(projectCard);
            }
        });

        // Re-inicializamos el observador para que detecte los nuevos proyectos cargados
        initScrollReveal();

    } catch (error) {
        console.error("Error:", error);
        PROJECTS_CONTAINER.innerHTML = `<p style="color: red;">Error al cargar proyectos. Revisa tu conexión o nombre de usuario.</p>`;
    }
}

/**
 * 2. ANIMACIÓN DE REVELADO (SCROLL REVEAL)
 * Hace que los elementos aparezcan suavemente al hacer scroll
 */
function initScrollReveal() {
    const observerOptions = {
        threshold: 0.15 // Se activa cuando el 15% del elemento es visible
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                // Opcional: dejar de observar una vez que ya se mostró
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Seleccionamos todos los elementos con la clase .reveal
    const elementsToReveal = document.querySelectorAll('.reveal, .project-card, section h2');
    elementsToReveal.forEach(el => {
        el.classList.add('reveal-init'); // Estado inicial (invisible)
        observer.observe(el);
    });
}

/**
 * 3. EFECTO DE NAVBAR AL HACER SCROLL
 * Cambia la opacidad de la barra de navegación al bajar
 */
window.addEventListener('scroll', () => {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.style.borderBottom = "1px solid var(--accent)";
        nav.style.background = "rgba(0, 0, 0, 0.95)";
    } else {
        nav.style.borderBottom = "1px solid var(--border)";
        nav.style.background = "rgba(0, 0, 0, 0.8)";
    }
});

// Ejecutar al cargar el documento
document.addEventListener('DOMContentLoaded', () => {
    fetchGitHubProjects();
});