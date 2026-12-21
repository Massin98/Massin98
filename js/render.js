import { portfolioContent } from "../data/content.js";

/**
 * Genera el bloque de imagen o espacio reservado si aún no hay archivo.
 */
function createMediaMarkup(imagen, alt, placeholderLabel, frameClass) {
  if (imagen) {
    return `
      <div class="media-frame ${frameClass}">
        <img src="${imagen}" alt="${alt || ""}" loading="lazy" />
      </div>
    `;
  }

  return `
    <div class="media-frame ${frameClass}">
      <div class="placeholder-box" role="img" aria-label="${placeholderLabel}">
        <span class="placeholder-box__label">Espacio reservado</span>
        <span class="placeholder-box__hint">${placeholderLabel}</span>
      </div>
    </div>
  `;
}

function renderHero(hero) {
  const container = document.getElementById("hero-content");
  if (!container) return;

  container.innerHTML = `
    <div class="hero-text" data-reveal>
      <h1 class="hero-title">${hero.nombre}<br /><span style="color: var(--color-accent); font-style: italic; font-weight: 400;">${hero.tituloPrincipal}</span></h1>
      <p class="hero-subtitle">${hero.subtitulo}</p>
      <div class="hero-pillars">
        <a href="#arte" class="pillar-tag">Arte y expresión</a>
        <a href="#liderazgo" class="pillar-tag">Liderazgo comunitario</a>
        <a href="#marketing" class="pillar-tag">Marketing e IA</a>
      </div>
      <div class="hero-actions">
        <a href="#arte" class="btn btn--primary">Explorar portafolio</a>
        <a href="#contacto" class="btn btn--outline">Contacto</a>
      </div>
    </div>
    <div class="hero-media" data-reveal>
      ${createMediaMarkup(hero.imagen, hero.imagenAlt, hero.imagenPlaceholder, "media-frame--hero")}
    </div>
  `;
}

function renderAbout(about) {
  const container = document.getElementById("about-content");
  if (!container) return;

  const pilaresHTML = about.pilares
    .map(
      (p) => `
      <div class="discipline-item">
        <h3>${p.titulo}</h3>
        <p>${p.descripcion}</p>
      </div>
    `
    )
    .join("");

  const bioHTML = Array.isArray(about.biografia)
    ? about.biografia.map((p) => `<p class="about-bio">${p}</p>`).join("")
    : `<p class="about-bio">${about.biografia}</p>`;

  container.innerHTML = `
    <div class="about-media" data-reveal>
      ${createMediaMarkup(about.imagen, about.imagenAlt, about.imagenPlaceholder, "media-frame--portrait")}
    </div>
    <div class="about-text" data-reveal>
      ${bioHTML}
      <div class="disciplines-list">
        ${pilaresHTML}
      </div>
    </div>
  `;
}

function renderArtGallery(arte) {
  const container = document.getElementById("arte-gallery");
  if (!container) return;

  container.innerHTML = arte.items
    .map(
      (item) => `
      <article class="art-item" data-reveal>
        ${createMediaMarkup(item.imagen, item.titulo, item.imagenPlaceholder, "media-frame--art")}
        <div class="art-item__body">
          <div class="card-meta">
            ${item.categoria ? `<span>${item.categoria}</span>` : ""}
            <span>${item.anio}</span>
          </div>
          <h3 class="card-title">${item.titulo}</h3>
          <p class="card-desc">${item.descripcion}</p>
        </div>
      </article>
    `
    )
    .join("");
}

function createProjectCardHTML(item) {
  return `
    <article class="project-card" data-reveal>
      ${createMediaMarkup(item.imagen, item.titulo, item.imagenPlaceholder, "media-frame--project")}
      <div class="project-card__body">
        <div class="card-meta">
          ${item.categoria ? `<span>${item.categoria}</span>` : ""}
          <span>${item.anio}</span>
        </div>
        <h3 class="card-title">${item.titulo}</h3>
        <p class="card-desc">${item.descripcion}</p>
      </div>
    </article>
  `;
}

function renderProjectsGrid(sectionData, targetId) {
  const container = document.getElementById(targetId);
  if (!container) return;

  container.innerHTML = sectionData.items.map(createProjectCardHTML).join("");
}

function renderLiderazgoMasonry(sectionData, targetId) {
  const container = document.getElementById(targetId);
  if (!container) return;

  const leftIds = new Set(["liderazgo-01", "liderazgo-03"]);
  const leftItems = [];
  const rightItems = [];

  sectionData.items.forEach((item, index) => {
    if (leftIds.has(item.id) || (index >= 5 && index % 2 === 0)) {
      leftItems.push(item);
    } else {
      rightItems.push(item);
    }
  });

  container.innerHTML = `
    <div class="masonry-col">${leftItems.map(createProjectCardHTML).join("")}</div>
    <div class="masonry-col">${rightItems.map(createProjectCardHTML).join("")}</div>
  `;
}

function renderCertifications(formacion) {
  const container = document.getElementById("formacion-list");
  if (!container) return;

  const sortByYearDesc = (a, b) => {
    if (a.anio == null && b.anio == null) return 0;
    if (a.anio == null) return 1;
    if (b.anio == null) return -1;
    return b.anio - a.anio;
  };

  container.className = "cert-groups";
  container.innerHTML = formacion.grupos
    .map((grupo) => {
      const sortedItems = [...grupo.items].sort(sortByYearDesc);
      const cardsHTML = sortedItems
        .map((item) => {
          const metaParts = [item.institucion, item.anio].filter(Boolean).join(" · ");
          const caption = metaParts ? `${item.titulo} — ${metaParts}` : item.titulo;
          return `
            <button
              type="button"
              class="cert-card"
              data-reveal
              data-lightbox-src="${item.imagen}"
              data-lightbox-title="${caption}"
              aria-label="Ampliar ${item.titulo}"
            >
              <div class="cert-card__frame">
                <img src="${item.imagen}" alt="${item.titulo}" loading="lazy" />
              </div>
              <span class="cert-card__title">${item.titulo}</span>
              ${metaParts ? `<span class="cert-card__meta">${metaParts}</span>` : ""}
            </button>
          `;
        })
        .join("");

      return `
        <div class="cert-group" data-reveal>
          <h3 class="cert-group__title">${grupo.titulo}</h3>
          <div class="cert-gallery">${cardsHTML}</div>
        </div>
      `;
    })
    .join("");
}

function renderContactInfo(contacto) {
  const container = document.getElementById("contact-details");
  if (!container) return;

  const redesHTML = contacto.redes
    .map((r) => `<a href="${r.url}" class="nav-link" style="display:inline-block; margin-right: 1rem;">${r.nombre}</a>`)
    .join("");

  container.innerHTML = `
    <div>
      <p class="contact-item__label">Correo electrónico</p>
      <p class="contact-item__value">${contacto.correo}</p>
    </div>
    <div>
      <p class="contact-item__label">Ubicación</p>
      <p class="contact-item__value">${contacto.ubicacion}</p>
    </div>
    <div>
      <p class="contact-item__label">Redes y perfiles</p>
      <div>${redesHTML}</div>
    </div>
  `;
}

export function renderPortfolio() {
  renderHero(portfolioContent.hero);
  renderAbout(portfolioContent.about);
  renderArtGallery(portfolioContent.arte);
  renderLiderazgoMasonry(portfolioContent.liderazgo, "liderazgo-grid");
  renderProjectsGrid(portfolioContent.marketing, "marketing-grid");
  renderCertifications(portfolioContent.formacion);
  renderContactInfo(portfolioContent.contacto);
}
