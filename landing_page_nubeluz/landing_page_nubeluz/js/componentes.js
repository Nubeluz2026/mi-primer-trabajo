function crearMenu(lista) {
    let html = "";

    for (let i = 0; i < lista.length; i++) {
        html += `<a href="${lista[i].enlace}">${lista[i].texto}</a>`;
    }

    return `<nav>${html}</nav>`;
}

function crearHeader(datos, listaMenu) {
    return `
        <div class="header">
            <div class="header-contenido">
                <div class="header-texto">
                    <h1>${datos.titulo}</h1>
                    <p>${datos.subtitulo}</p>
                    ${crearMenu(listaMenu)}
                </div>
                <div class="header-imagen">
                    <img src="${datos.imagenHero}" alt="Ilustración de confección">
                </div>
            </div>
        </div>
    `;
}

function crearEmpresa(datos) {
    return `
        <h2 class="titulo-seccion">Empresa</h2>
        <div class="empresa-contenedor">
            <img class="logo-empresa" src="${datos.logo}" alt="Logo Nubeluz">
            <div class="texto-empresa">
                <h3>${datos.nombre} - Moldes de Confección</h3>
                <p>${datos.descripcion}</p>
            </div>
        </div>
    `;
}

function crearTarjetas(titulo, lista) {
    let html = `<h2 class="titulo-seccion">${titulo}</h2>`;
    html += `<div class="grid-tarjetas">`;

    for (let i = 0; i < lista.length; i++) {
        html += `
            <article class="tarjeta">
                <h3>${lista[i].titulo}</h3>
                <p>${lista[i].descripcion}</p>
            </article>
        `;
    }

    html += `</div>`;
    return html;
}

function crearProductos(lista) {
    let html = `<h2 class="titulo-seccion">Moldes y productos</h2>`;
    html += `<div class="lista-productos">`;

    for (let i = 0; i < lista.length; i++) {
        html += `<div class="producto">${lista[i]}</div>`;
    }

    html += `</div>`;
    return html;
}

function crearGestion(lista) {
    let html = `<h2 class="titulo-seccion">Gestión de información</h2>`;
    html += `<div class="gestion">`;

    for (let i = 0; i < lista.length; i++) {
        html += `<div>${lista[i]}</div>`;
    }

    html += `</div>`;
    return html;
}

function crearContacto(datos) {
    return `
        <h2 class="titulo-seccion">Contacto</h2>
        <div class="contacto">
            <div><strong>Correo</strong>${datos.correo}</div>
            <div><strong>Teléfono</strong>${datos.telefono}</div>
            <div><strong>Ubicación</strong>${datos.ubicacion}</div>
        </div>
    `;
}

function crearFooter() {
    return `<p>Nubeluz - Landing Page dinámica con HTML, CSS y JavaScript</p>`;
}
