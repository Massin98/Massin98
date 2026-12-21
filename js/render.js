import { portfolioContent } from "../data/content.js?v=2026.12.21";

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
    .map((item) => {
      const caption = `${item.titulo} — ${item.categoria} · ${item.anio}`;
      const mediaHTML = item.imagen
        ? `<button type="button" class="art-item__trigger" data-lightbox-src="${item.imagen}" data-lightbox-title="${caption}" aria-label="Ampliar ${item.titulo}">
            ${createMediaMarkup(item.imagen, item.titulo, item.imagenPlaceholder, "media-frame--art")}
          </button>`
        : createMediaMarkup(item.imagen, item.titulo, item.imagenPlaceholder, "media-frame--art");

      return `
      <article class="art-item" data-reveal>
        ${mediaHTML}
        <div class="art-item__body">
          <div class="card-meta">
            ${item.categoria ? `<span>${item.categoria}</span>` : ""}
            <span>${item.anio}</span>
          </div>
          <h3 class="card-title">${item.titulo}</h3>
          ${item.descripcion ? `<p class="card-desc">${item.descripcion}</p>` : ""}
        </div>
      </article>
    `;
    })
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

  if (!sectionData.items || sectionData.items.length === 0) {
    container.innerHTML = "";
    container.style.display = "none";
    return;
  }

  container.style.display = "";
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

  container.innerHTML = `
    <p class="contact-intro">${contacto.intro}</p>
    <div>
      <p class="contact-item__label">Correo electrónico</p>
      <div class="contact-email-row">
        <a href="${contacto.correoUrl}" target="_blank" rel="noopener noreferrer" class="contact-link">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="2" y="4" width="20" height="16" rx="2" />
            <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
          </svg>
          <span>${contacto.correo}</span>
        </a>
        <button
          type="button"
          class="copy-btn"
          data-copy-email="${contacto.correo}"
          aria-label="Copiar dirección de correo electrónico"
          title="Copiar correo"
        >
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
            <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
          </svg>
        </button>
        <span class="copy-feedback" aria-live="polite"></span>
      </div>
    </div>
    <div>
      <p class="contact-item__label">Teléfono y WhatsApp</p>
      <a href="${contacto.telefonoHref}" class="contact-link">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
        </svg>
        <span>${contacto.telefono}</span>
      </a>
    </div>
    <div>
      <p class="contact-item__label">LinkedIn</p>
      <a href="${contacto.linkedin.url}" target="_blank" rel="noopener noreferrer" class="contact-link">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
          <rect x="2" y="9" width="4" height="12" />
          <circle cx="4" cy="4" r="2" />
        </svg>
        <span>${contacto.linkedin.nombre}</span>
      </a>
    </div>
    <div class="contact-actions">
      <a href="${contacto.whatsappUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--primary btn--whatsapp">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
        <span>Contactar por WhatsApp</span>
      </a>
    </div>
  `;
}

function renderMarketingPracticas(practicas) {
  const container = document.getElementById("marketing-practicas");
  if (!container || !practicas) return;

  const renderCard = (item) => {
    const caption = `${item.titulo} · ${item.anio}`;
    return `
      <article class="practica-card" data-reveal>
        <button
          type="button"
          class="art-item__trigger"
          data-lightbox-src="${item.imagen}"
          data-lightbox-title="${caption}"
          aria-label="Ampliar ${item.titulo}"
        >
          ${createMediaMarkup(item.imagen, item.titulo, "", "media-frame--art")}
        </button>
        <div class="practica-card__body">
          <h4 class="practica-card__title">${item.titulo}</h4>
          <span class="practica-card__year">${item.anio}</span>
        </div>
      </article>
    `;
  };

  container.innerHTML = `
    <div class="practicas-header" data-reveal>
      <h3 class="practicas-title">${practicas.titulo}</h3>
      <p class="practicas-intro">${practicas.intro}</p>
    </div>
    <div class="practicas-grid">
      <div class="practicas-row practicas-row--two">
        ${practicas.fila1.map(renderCard).join("")}
      </div>
      <div class="practicas-row practicas-row--three">
        ${practicas.fila2.map(renderCard).join("")}
      </div>
    </div>
  `;
}

export function renderPortfolio() {
  renderHero(portfolioContent.hero);
  renderAbout(portfolioContent.about);
  renderArtGallery(portfolioContent.arte);
  renderLiderazgoMasonry(portfolioContent.liderazgo, "liderazgo-grid");
  renderProjectsGrid(portfolioContent.marketing, "marketing-grid");
  renderMarketingPracticas(portfolioContent.marketing.practicas);
  renderCertifications(portfolioContent.formacion);
  renderContactInfo(portfolioContent.contacto);
}
