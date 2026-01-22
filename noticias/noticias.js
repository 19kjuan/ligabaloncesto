// Base de datos de noticias
const noticias = [
    {
        id: 'feliz-dia-internacional-del-entrenador-de-baloncesto',
        titulo: '¡Feliz día internacional del entrenador de baloncesto!',
        fecha: '2021-04-22',
        fechaFormateada: 'Jue, 22/04/2021 - 11:40',
        imagen: 'https://via.placeholder.com/400x300?text=Entrenador+Baloncesto',
        resumen: '"Un entrenador no solo enseña, cultiva las mentes, el intelecto y buenos modales. Un entrenador es todo un arquitecto."',
        contenido: `
            <p>"Un entrenador no solo enseña, cultiva las mentes, el intelecto y buenos modales. Un entrenador es todo un arquitecto."</p>
            <p>En este día queremos felicitar a todos los entrenadores de baloncesto de nuestro departamento que cada día realizan esa bella labor de enseñar este hermoso deporte, gracias a ustedes por el gran aporte que realizan cada día al baloncesto Antioqueño.</p>
        `,
        etiquetas: ['Entrenador', 'Feliz', 'Día', 'Internacional', 'Baloncesto']
    },
    {
        id: 'copa-nacional-sub-14-lab',
        titulo: 'Copa Nacional SUB 14 LAB',
        fecha: '2021-02-18',
        fechaFormateada: 'Jue, 18/02/2021 - 11:42',
        imagen: 'https://via.placeholder.com/400x300?text=Copa+Nacional+SUB14',
        resumen: 'Con base en los procesos de reactivación del deporte que se vienen dando en Antioquia. Presentamos esta Copa Nacional SUB14.',
        contenido: `
            <p>Con base en los procesos de reactivación del deporte que se vienen dando en Antioquia. Presentamos esta Copa Nacional SUB14.</p>
            <p>Evento que tendrá como sede el Coliseo Mayor Ivan Bedout en la ciudad de Medellín, el cual será tipo burbuja con la presencia de 10 equipos Antioqueños y 8 equipos nacionales en ambas ramas</p>
            <p>El torneo es de tipo invitacional.</p>
        `,
        etiquetas: ['Torneo', 'Nacional', 'Sub 14', 'Baloncesto', 'Masculino', 'Femenino']
    },
    {
        id: 'seremos-sede',
        titulo: '¡Seremos sede!',
        fecha: '2021-02-15',
        fechaFormateada: 'Lun, 15/02/2021 - 10:00',
        imagen: 'https://via.placeholder.com/400x300?text=LSBF',
        resumen: 'Medellín se alista para ser sede del segmento "B" de la liga Sudamericana de clubes femenina que se realizara desde el 11 de marzo al 3 de abril, la cual tendrá la participación de 12 equipos.',
        contenido: `
            <p>Medellín se alista para ser sede del segmento "B" de la liga Sudamericana de clubes femenina que se realizara desde el 11 de marzo al 3 de abril, la cual tendrá la participación de 12 equipos.</p>
        `,
        etiquetas: ['Liga Sudamericana', 'Sede', 'Femenino']
    },
    {
        id: 'regresamos-recargados-de-mucho-baloncesto',
        titulo: 'Regresamos recargados de mucho baloncesto.',
        fecha: '2021-01-10',
        fechaFormateada: 'Dom, 10/01/2021 - 09:00',
        imagen: '',
        resumen: 'Regresamos el 2021 recargados de mucho baloncesto por eso reactivamos nuestra escuela de baloncesto los días martes jueves y sábados en el coliseo mayor Ivan De Bedout.',
        contenido: `
            <p>Regresamos el 2021 recargados de mucho baloncesto por eso reactivamos nuestra escuela de baloncesto los días martes jueves y sábados en el coliseo mayor Ivan De Bedout.</p>
            <p>Algunas imágenes de lo que ha sido nuestro inicio de clases con todos los protocolos de bioseguridad</p>
        `,
        etiquetas: ['EBA', 'Escuela', 'Reactivación']
    },
    {
        id: 'i-festival-3x3-en-las-categorias-u14-y-u15-en-ambas-ramas',
        titulo: 'I FESTIVAL 3X3 en las categorías U14 y U15 en AMBAS RAMAS',
        fecha: '2020-01-25',
        fechaFormateada: 'Sáb, 25/01/2020 - 14:00',
        imagen: 'https://via.placeholder.com/400x300?text=FESTIVAL+3X3',
        resumen: 'Para iniciar el año I FESTIVAL 3X3',
        contenido: `
            <p>Para iniciar el año I FESTIVAL 3X3</p>
            <p><strong>Categorías:</strong> U14 y U15 en AMBAS RAMAS</p>
            <p><strong>Fecha:</strong> Sábado 8 de febrero de 2020</p>
            <p><strong>Costo:</strong> $120.000 por equipo</p>
            <p><strong>Lugar:</strong> Coliseo de Baloncesto Ivan de Bedout</p>
            <p>Inscripciones hasta el jueves 5 de febrero de 2020</p>
        `,
        etiquetas: ['Festival', '3X3', 'U14', 'U15']
    },
    {
        id: 'i-festival-mini-y-premini-2020',
        titulo: 'I FESTIVAL MINI Y PREMINI 2020',
        fecha: '2020-01-20',
        fechaFormateada: 'Lun, 20/01/2020 - 10:00',
        imagen: 'https://via.placeholder.com/400x300?text=FESTIVAL+MINI',
        resumen: 'I FESTIVAL MINI Y PREMINI 2020',
        contenido: `
            <p>I FESTIVAL MINI Y PREMINI 2020</p>
            <p><strong>PREMINI:</strong> 8, 9 Y 10 AÑOS (2010, 2011 Y 2012)</p>
            <p><strong>MINI:</strong> 11 Y 12 AÑOS (2008 Y 2009)</p>
            <p><strong>Fecha:</strong> Sábado 22 de febrero de 2020</p>
            <p><strong>Costo:</strong> $105.000 por equipo</p>
            <p><strong>Lugar:</strong> Coliseo de Baloncesto Ivan de Bedout</p>
        `,
        etiquetas: ['Festival', 'Mini', 'Premini', '2020']
    },
    {
        id: 'pacto-de-buena-voluntad-unidos-con-indeportes-antioquia',
        titulo: 'PACTO DE BUENA VOLUNTAD, UNIDOS CON INDEPORTES ANTIOQUIA',
        fecha: '2020-02-05',
        fechaFormateada: 'Mié, 05/02/2020 - 15:00',
        imagen: 'https://via.placeholder.com/400x300?text=INDEPORTES',
        resumen: 'El pasado 30 de enero de 2020 se realizo la Asamblea de INDEPORTES, Antioquia en la cual se invito a las Ligas a formar parte de un PACTO DE BUENA VOLUNTAD.',
        contenido: `
            <p>El pasado 30 de enero de 2020 se realizo la Asamblea de INDEPORTES, Antioquia en la cual se invito a las Ligas a formar parte de un PACTO DE BUENA VOLUNTAD.</p>
        `,
        etiquetas: ['INDEPORTES', 'Pacto', 'Antioquia']
    },
    {
        id: 'convocatoria-abierta-para-la-seleccion-antioquia-u19-masc',
        titulo: 'Convocatoria abierta para la Selección Antioquia U19 MASC',
        fecha: '2020-01-15',
        fechaFormateada: 'Mié, 15/01/2020 - 12:00',
        imagen: 'https://via.placeholder.com/400x300?text=Seleccion+U19',
        resumen: 'Convocatoria abierta para la Selección Antioquia U19 MASCULINO',
        contenido: `
            <p>Se encuentra abierta la convocatoria para la Selección Antioquia U19 MASCULINO. Todos los interesados pueden participar en el proceso de selección.</p>
        `,
        etiquetas: ['Convocatoria', 'Selección', 'U19', 'Masculino']
    },
    {
        id: 'convocatoria-abierta-para-la-seleccion-antioquia-u17-masc',
        titulo: 'Convocatoria abierta para la Selección Antioquia U17 MASC',
        fecha: '2020-01-15',
        fechaFormateada: 'Mié, 15/01/2020 - 12:00',
        imagen: 'https://via.placeholder.com/400x300?text=Seleccion+U17',
        resumen: 'Convocatoria abierta para la Selección Antioquia U17 MASCULINO',
        contenido: `
            <p>Se encuentra abierta la convocatoria para la Selección Antioquia U17 MASCULINO. Todos los interesados pueden participar en el proceso de selección.</p>
        `,
        etiquetas: ['Convocatoria', 'Selección', 'U17', 'Masculino']
    },
    {
        id: 'convocatoria-abierta-para-la-seleccion-antioquia-u15-masc',
        titulo: 'Convocatoria abierta para la Selección Antioquia U15 MASC',
        fecha: '2020-01-15',
        fechaFormateada: 'Mié, 15/01/2020 - 12:00',
        imagen: 'https://via.placeholder.com/400x300?text=Seleccion+U15',
        resumen: 'Convocatoria abierta para la Selección Antioquia U15 MASCULINO',
        contenido: `
            <p>Se encuentra abierta la convocatoria para la Selección Antioquia U15 MASCULINO. Todos los interesados pueden participar en el proceso de selección.</p>
        `,
        etiquetas: ['Convocatoria', 'Selección', 'U15', 'Masculino']
    },
    {
        id: 'convocatoria-abierta-para-la-seleccion-antioquia-mayores-femn',
        titulo: 'Convocatoria abierta para la Selección Antioquia MAYORES FEMN',
        fecha: '2020-01-15',
        fechaFormateada: 'Mié, 15/01/2020 - 12:00',
        imagen: 'https://via.placeholder.com/400x300?text=Seleccion+Mayores',
        resumen: 'Convocatoria abierta para la Selección Antioquia MAYORES FEMENINO',
        contenido: `
            <p>Se encuentra abierta la convocatoria para la Selección Antioquia MAYORES FEMENINO. Todas las interesadas pueden participar en el proceso de selección.</p>
        `,
        etiquetas: ['Convocatoria', 'Selección', 'Mayores', 'Femenino']
    },
    {
        id: 'convocatoria-abierta-para-la-seleccion-antioquia-u14-femn',
        titulo: 'Convocatoria abierta para la Selección Antioquia U14 FEMN',
        fecha: '2020-01-15',
        fechaFormateada: 'Mié, 15/01/2020 - 12:00',
        imagen: 'https://via.placeholder.com/400x300?text=Seleccion+U14',
        resumen: 'Convocatoria abierta para la Selección Antioquia U14 FEMENINO',
        contenido: `
            <p>Se encuentra abierta la convocatoria para la Selección Antioquia U14 FEMENINO. Todas las interesadas pueden participar en el proceso de selección.</p>
        `,
        etiquetas: ['Convocatoria', 'Selección', 'U14', 'Femenino']
    }
];

// Configuración de paginación
const itemsPerPage = 12;
let currentPage = 1;

// Función para obtener parámetros de la URL
function getURLParams() {
    const params = new URLSearchParams(window.location.search);
    return {
        page: parseInt(params.get('page')) || 1
    };
}

// Función para renderizar noticias
function renderNews(newsArray, page = 1) {
    const newsGrid = document.getElementById('newsGrid');
    if (!newsGrid) return;

    const startIndex = (page - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const newsToShow = newsArray.slice(startIndex, endIndex);

    newsGrid.innerHTML = '';

    if (newsToShow.length === 0) {
        newsGrid.innerHTML = '<p class="no-results">No se encontraron noticias.</p>';
        return;
    }

    newsToShow.forEach(noticia => {
        const newsCard = document.createElement('article');
        newsCard.className = 'news-card';
        
        const imageHTML = noticia.imagen 
            ? `<a href="${noticia.id}.html"><img src="${noticia.imagen}" alt="${noticia.titulo}" loading="lazy"></a>`
            : '';
        
        newsCard.innerHTML = `
            ${imageHTML}
            <div class="news-card-content">
                <h2 class="news-card-title">
                    <a href="${noticia.id}.html">${noticia.titulo}</a>
                </h2>
                <p class="news-card-date">${noticia.fechaFormateada}</p>
                <p class="news-card-summary">${noticia.resumen}</p>
                <a href="${noticia.id}.html" class="news-card-link">Leer más →</a>
            </div>
        `;
        
        newsGrid.appendChild(newsCard);
    });
}

// Función para renderizar paginación
function renderPagination(totalItems, currentPage) {
    const pagination = document.getElementById('pagination');
    if (!pagination) return;

    const totalPages = Math.ceil(totalItems / itemsPerPage);
    
    if (totalPages <= 1) {
        pagination.innerHTML = '';
        return;
    }

    let paginationHTML = '<ul class="pagination-list">';

    // Botón anterior
    if (currentPage > 1) {
        paginationHTML += `<li class="pagination-item">
            <a href="?page=${currentPage - 1}" class="pagination-link">‹ Anterior</a>
        </li>`;
    }

    // Números de página
    for (let i = 1; i <= totalPages; i++) {
        if (i === 1 || i === totalPages || (i >= currentPage - 2 && i <= currentPage + 2)) {
            paginationHTML += `<li class="pagination-item">
                <a href="?page=${i}" class="pagination-link ${i === currentPage ? 'active' : ''}">${i}</a>
            </li>`;
        } else if (i === currentPage - 3 || i === currentPage + 3) {
            paginationHTML += `<li class="pagination-item"><span class="pagination-ellipsis">...</span></li>`;
        }
    }

    // Botón siguiente
    if (currentPage < totalPages) {
        paginationHTML += `<li class="pagination-item">
            <a href="?page=${currentPage + 1}" class="pagination-link">Siguiente ›</a>
        </li>`;
    }

    paginationHTML += '</ul>';
    pagination.innerHTML = paginationHTML;
}

// Función para inicializar
function init() {
    const params = getURLParams();
    currentPage = params.page;

    // Ordenar noticias por fecha (más recientes primero)
    const sortedNews = [...noticias].sort((a, b) => new Date(b.fecha) - new Date(a.fecha));

    renderNews(sortedNews, currentPage);
    renderPagination(sortedNews.length, currentPage);
}

// Inicializar cuando el DOM esté listo
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Exportar para uso en otras páginas
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { noticias };
}
