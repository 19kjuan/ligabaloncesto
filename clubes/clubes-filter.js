// Datos de todos los clubes
const allClubs = [
    { name: "CLUB JMR", city: "Medellín", slug: "club-jmr", logo: "" },
    { name: "CLUB DEPORTIVO CDCASPORT", city: "Medellín", slug: "club-deportivo-cdcasport", logo: "" },
    { name: "CLUB DEPORTIVO LOS ANGELES MOLINO VIEJO", city: "Medellín", slug: "club-deportivo-los-angeles-molino-viejo", logo: "" },
    { name: "CLUB DE BALONCESTO ANORI SIGLO XXI", city: "Anori", slug: "club-de-baloncesto-anori-siglo-xxi", logo: "" },
    { name: "CLUB DEPORTIVO LICEO SALAZAR Y HERRERA", city: "Medellín", slug: "club-deportivo-liceo-salazar-y-herrera", logo: "" },
    { name: "CLUB KANGUROS DE BALONCESTO DE LA CEJA", city: "La Ceja", slug: "club-kanguros-de-baloncesto-de-la-ceja", logo: "" },
    { name: "CLUB DEPORTIVO DRAGONES DE BELLO", city: "Bello", slug: "club-deportivo-dragones-de-bello", logo: "" },
    { name: "CLUB DEPORTIVO UNIVERSIDAD DE SAN BUENAVENTURA", city: "Medellín", slug: "club-deportivo-universidad-de-san-buenaventura", logo: "" },
    { name: "CLUB DEPORTIVO MARYMOUNT", city: "Medellín", slug: "club-deportivo-marymount", logo: "https://lanba.co/sites/default/files/styles/sl_mini_logo/public/59.png?itok=FRrvphNN" },
    { name: "JUNTA DE ACCION COMUNAL DEL BARRIO EL PARAISO (LOS PIONEROS)", city: "Bello", slug: "junta-de-accion-comunal-del-barrio-el-paraiso-los-pioneros", logo: "" },
    { name: "CLUB DEPORTIVO INSTITUCION EDUCATIVA INEM JOSE FELIX DE RESTREPO", city: "Medellín", slug: "club-deportivo-institucion-educativa-inem-jose-felix-de-restrepo", logo: "" },
    { name: "CLUB DEPORTIVO DE BALONCESTO HORIZONTES", city: "Rionegro", slug: "club-deportivo-de-baloncesto-horizontes", logo: "" },
    { name: "CLUB DEPORTIVO ARRIEROS DE ANTIOQUIA", city: "Medellín", slug: "club-deportivo-arrieros-de-antioquia", logo: "" },
    { name: "CLUB DEPORTIVO SALESIANO EL SUFRAGIO", city: "Medellín", slug: "club-deportivo-salesiano-el-sufragio", logo: "" },
    { name: "CLUB DEPORTIVO INSTITUCION EDUCATIVA LOLA GONZALEZ", city: "Medellín", slug: "club-deportivo-institucion-educativa-lola-gonzalez", logo: "" },
    { name: "JCM BANACLUB", city: "Apartado", slug: "jcm-banaclub", logo: "" },
    { name: "CLUB DEPORTIVO UNIVERSIDAD COOPERATIVA DE COL", city: "Medellín", slug: "club-deportivo-universidad-cooperativa-de-col", logo: "" },
    { name: "TITANES CARMEN DE VIBORAL", city: "Carmen de Viboral", slug: "titanes-carmen-de-viboral", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO SAN IGNACIO DE LOYOLA", city: "Medellín", slug: "club-deportivo-colegio-san-ignacio-de-loyola", logo: "https://lanba.co/sites/default/files/styles/sl_mini_logo/public/50.png?itok=ze5Y9cWR" },
    { name: "CLUB DEPORTIVO POLITECNICO JAIME ISAZA CADAVID", city: "Medellín", slug: "club-deportivo-politecnico-jaime-isaza-cadavid", logo: "https://lanba.co/sites/default/files/styles/sl_mini_logo/public/42.png?itok=Q9aY4lRr" },
    { name: "CLUB DEPORTIVO UNIVERSIDAD DE ANTIOQUIA", city: "Medellín", slug: "club-deportivo-universidad-de-antioquia", logo: "https://lanba.co/sites/default/files/styles/sl_mini_logo/public/827px-Escudo-UdeA.svg_.png?itok=xG8oX4aB" },
    { name: "CLUB DEPORTIVO UNIVERSIDAD EAFIT", city: "Medellín", slug: "club-deportivo-universidad-eafit", logo: "https://lanba.co/sites/default/files/styles/sl_mini_logo/public/EAFIT.png?itok=A9x5dhKT" },
    { name: "CLUB DEPORTIVO INSTITUCION EDUCATIVA SANTA TERESITA", city: "Medellín", slug: "club-deportivo-institucion-educativa-santa-teresita", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO LA SALLE", city: "Medellín", slug: "club-deportivo-colegio-la-salle", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO SAN JOSE", city: "Medellín", slug: "club-deportivo-colegio-san-jose", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO DE LA UPB", city: "Medellín", slug: "club-deportivo-colegio-de-la-upb", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO GIMNASIO LOS PORTALES", city: "Medellín", slug: "club-deportivo-colegio-gimnasio-los-portales", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO COLOMBO BRITANICO", city: "Medellín", slug: "club-deportivo-colegio-colombo-britanico", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO CALASANZ", city: "Medellín", slug: "club-deportivo-colegio-calasanz", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO SANTA CATALINA", city: "Medellín", slug: "club-deportivo-colegio-santa-catalina", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO SANTA TERESA", city: "Medellín", slug: "club-deportivo-colegio-santa-teresa", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO SANTO DOMINGO", city: "Medellín", slug: "club-deportivo-colegio-santo-domingo", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO EL ROSARIO", city: "Medellín", slug: "club-deportivo-colegio-el-rosario", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO SANTA MARIA", city: "Medellín", slug: "club-deportivo-colegio-santa-maria", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO SANTA INES", city: "Medellín", slug: "club-deportivo-colegio-santa-ines", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO SANTA LUISA", city: "Medellín", slug: "club-deportivo-colegio-santa-luisa", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO SANTA ELENA", city: "Medellín", slug: "club-deportivo-colegio-santa-elena", logo: "" },
    { name: "CLUB DEPORTIVO COLEGIO SANTA ROSA", city: "Medellín", slug: "club-deportivo-colegio-santa-rosa", logo: "" },
];

// Estado del filtro
let currentFilter = {
    name: "",
    city: "All",
    itemsPerPage: 18,
    currentPage: 1
};

// Función para filtrar clubes
function filterClubs() {
    let filtered = allClubs.filter(club => {
        const matchesName = !currentFilter.name || 
            club.name.toLowerCase().includes(currentFilter.name.toLowerCase());
        const matchesCity = currentFilter.city === "All" || 
            club.city === currentFilter.city;
        return matchesName && matchesCity;
    });

    return filtered;
}

// Función para renderizar clubes
function renderClubs(clubs, page = 1) {
    const clubsList = document.getElementById('clubs-list');
    const noResults = document.getElementById('no-results');
    
    if (clubs.length === 0) {
        clubsList.innerHTML = '';
        noResults.style.display = 'block';
        return;
    }

    noResults.style.display = 'none';

    // Calcular paginación
    const itemsPerPage = currentFilter.itemsPerPage === 'all' ? clubs.length : parseInt(currentFilter.itemsPerPage);
    const totalPages = Math.ceil(clubs.length / itemsPerPage);
    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedClubs = clubs.slice(startIndex, endIndex);

    // Renderizar clubes
    clubsList.innerHTML = paginatedClubs.map(club => `
        <div class="club-card">
            <a href="/clubes/${club.slug}" class="club-card-link">
                ${club.logo ? `<img src="${club.logo}" alt="${club.name}" class="club-card-logo" onerror="this.style.display='none'">` : '<div class="club-card-logo-placeholder"></div>'}
                <div class="club-card-info">
                    <h3 class="club-card-name">${club.name}</h3>
                    <p class="club-card-city">${club.city}</p>
                </div>
            </a>
        </div>
    `).join('');

    // Renderizar paginación
    renderPagination(totalPages, page);
}

// Función para renderizar paginación
function renderPagination(totalPages, currentPage) {
    const pagination = document.getElementById('pagination');
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }

    let paginationHTML = '<ul class="pagination-list">';
    
    // Botón Primera página
    if (currentPage > 1) {
        paginationHTML += `
            <li class="pagination-item">
                <a href="#" class="pagination-link" data-page="1" aria-label="Primera página">« Primero</a>
            </li>
        `;
    }

    // Botón Anterior
    if (currentPage > 1) {
        paginationHTML += `
            <li class="pagination-item">
                <a href="#" class="pagination-link" data-page="${currentPage - 1}" aria-label="Página anterior">‹ Anterior</a>
            </li>
        `;
    }

    // Números de página
    const maxVisible = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisible / 2));
    let endPage = Math.min(totalPages, startPage + maxVisible - 1);

    if (endPage - startPage < maxVisible - 1) {
        startPage = Math.max(1, endPage - maxVisible + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
        const isActive = i === currentPage;
        paginationHTML += `
            <li class="pagination-item">
                <a href="#" class="pagination-link ${isActive ? 'active' : ''}" 
                   data-page="${i}" 
                   aria-label="Página ${i}" 
                   ${isActive ? 'aria-current="page"' : ''}>
                    ${i}
                </a>
            </li>
        `;
    }

    // Botón Siguiente
    if (currentPage < totalPages) {
        paginationHTML += `
            <li class="pagination-item">
                <a href="#" class="pagination-link" data-page="${currentPage + 1}" aria-label="Página siguiente">Siguiente ›</a>
            </li>
        `;
    }

    // Botón Última página
    if (currentPage < totalPages) {
        paginationHTML += `
            <li class="pagination-item">
                <a href="#" class="pagination-link" data-page="${totalPages}" aria-label="Última página">Último »</a>
            </li>
        `;
    }

    paginationHTML += '</ul>';
    pagination.innerHTML = paginationHTML;

    // Agregar event listeners a los enlaces de paginación
    pagination.querySelectorAll('.pagination-link').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = parseInt(link.dataset.page);
            currentFilter.currentPage = page;
            applyFilters();
        });
    });
}

// Función para aplicar filtros
function applyFilters() {
    const filteredClubs = filterClubs();
    renderClubs(filteredClubs, currentFilter.currentPage);
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    const filterForm = document.getElementById('clubs-filter-form');
    const nameInput = document.getElementById('club-name');
    const citySelect = document.getElementById('club-city');
    const itemsPerPageSelect = document.getElementById('items-per-page');

    // Cargar filtros de la URL si existen
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get('name')) {
        currentFilter.name = urlParams.get('name');
        nameInput.value = currentFilter.name;
    }
    if (urlParams.get('ciudad')) {
        currentFilter.city = urlParams.get('ciudad');
        citySelect.value = currentFilter.city;
    }
    if (urlParams.get('items_per_page')) {
        currentFilter.itemsPerPage = urlParams.get('items_per_page');
        itemsPerPageSelect.value = currentFilter.itemsPerPage;
    }
    if (urlParams.get('page')) {
        currentFilter.currentPage = parseInt(urlParams.get('page')) || 1;
    }

    // Event listener para el formulario
    filterForm.addEventListener('submit', (e) => {
        e.preventDefault();
        currentFilter.name = nameInput.value.trim();
        currentFilter.city = citySelect.value;
        currentFilter.itemsPerPage = itemsPerPageSelect.value;
        currentFilter.currentPage = 1; // Resetear a la primera página
        
        // Actualizar URL sin recargar la página
        const params = new URLSearchParams();
        if (currentFilter.name) params.set('name', currentFilter.name);
        if (currentFilter.city !== 'All') params.set('ciudad', currentFilter.city);
        if (currentFilter.itemsPerPage !== '18') params.set('items_per_page', currentFilter.itemsPerPage);
        if (currentFilter.currentPage > 1) params.set('page', currentFilter.currentPage);
        
        window.history.pushState({}, '', `${window.location.pathname}?${params.toString()}`);
        
        applyFilters();
    });

    // Búsqueda en tiempo real mientras se escribe
    let searchTimeout;
    nameInput.addEventListener('input', () => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            currentFilter.name = nameInput.value.trim();
            currentFilter.currentPage = 1;
            applyFilters();
        }, 300);
    });

    // Cambio de ciudad
    citySelect.addEventListener('change', () => {
        currentFilter.city = citySelect.value;
        currentFilter.currentPage = 1;
        applyFilters();
    });

    // Cambio de items por página
    itemsPerPageSelect.addEventListener('change', () => {
        currentFilter.itemsPerPage = itemsPerPageSelect.value;
        currentFilter.currentPage = 1;
        applyFilters();
    });

    // Renderizar inicialmente
    applyFilters();
});
