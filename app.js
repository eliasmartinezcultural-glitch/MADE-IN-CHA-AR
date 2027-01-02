(() => {
  "use strict";

  const DATA = window.MADE_IN_CHANAR || {};
  const TERRITORY = "San Patricio del Chañar";
  const $ = (selector, root = document) => root.querySelector(selector);
  const artistGrid = $("#artistGrid");
  const noticeGrid = $("#noticeGrid");
  const artistSearch = $("#artistSearch");
  const dialog = $("#detailDialog");
  let activeDiscipline = "all";
  let activeNotice = "all";

  const text = value => String(value ?? "");
  const safe = value => text(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  }[char]));
  const normalize = value => text(value).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("es-AR").trim();
  const validUrl = value => {
    try {
      const url = new URL(value);
      return ["https:", "http:"].includes(url.protocol) ? url.href : "";
    } catch { return ""; }
  };
  const externalLink = (url, label) => {
    const href = validUrl(url);
    return href ? `<a href="${safe(href)}" target="_blank" rel="noopener noreferrer">${safe(label)} ↗</a>` : "";
  };
  const empty = (title, message, symbol = "✳") =>
    `<div class="empty-state"><div class="empty-symbol">${symbol}</div><h3>${safe(title)}</h3><p>${safe(message)}</p></div>`;
  const initials = name => text(name || "CH").trim().split(/\s+/).slice(0,2).map(word => word[0] || "").join("").toUpperCase();
  const publishedArtists = () => (Array.isArray(DATA.artists) ? DATA.artists : []).filter(item =>
    item && item.status === "published" && item.name && item.category
  );
  const publishedNotices = () => (Array.isArray(DATA.notices) ? DATA.notices : []).filter(item =>
    item && item.status === "published" && item.title && item.territory === TERRITORY
  );

  function renderArtists() {
    const countByCategory = Object.fromEntries((DATA.disciplines || []).map(d => [d.id, publishedArtists().filter(p => p.category === d.id).length]));
    $("#disciplineGrid").querySelectorAll("[data-filter]").forEach(tile => {
      const count = countByCategory[tile.dataset.filter] || 0;
      const small = tile.querySelector("small");
      if (small) small.textContent = count ? `${count} ${count === 1 ? "perfil documentado" : "perfiles documentados"}` : "Espacio para sumar proyectos";
    });
    const query = normalize(artistSearch.value);
    const list = publishedArtists().filter(person => {
      const searchText = normalize([
        person.name, person.discipline, person.short, person.description,
        ...(Array.isArray(person.tags) ? person.tags : [])
      ].join(" "));
      return (activeDiscipline === "all" || person.category === activeDiscipline) && searchText.includes(query);
    });

    $("#artistCount").textContent = list.length
      ? `${list.length} ${list.length === 1 ? "perfil publicado" : "perfiles publicados"}`
      : "Directorio cultural en construcción";

    artistGrid.innerHTML = list.length ? list.map(person => `
      <button class="artist-card" type="button" data-artist="${safe(person.id)}" aria-label="Ver perfil de ${safe(person.name)}">
        <div class="artist-visual">${validUrl(person.image) ? `<img src="${safe(validUrl(person.image))}" alt="" loading="lazy" decoding="async">` : `<span>${safe(initials(person.name))}</span>`}</div>
        <div class="artist-info"><span class="card-kicker">${safe(person.discipline || "Exponente cultural")}</span><span class="card-arrow" aria-hidden="true">↗</span><h3>${safe(person.name)}</h3><p>${safe(person.short || person.description || "Exponente cultural de San Patricio del Chañar.")}</p></div>
      </button>`).join("")
      : empty("La escena se está preparando", "Estamos reuniendo y revisando las primeras presentaciones de artistas y grupos de San Patricio del Chañar. Muy pronto vas a encontrar nuevas voces y proyectos acá.");

    artistGrid.querySelectorAll("[data-artist]").forEach(card =>
      card.addEventListener("click", () => showArtist(card.dataset.artist))
    );
  }

  function youtubeEmbed(url) {
    const href = validUrl(url);
    if (!href) return "";
    try {
      const parsed = new URL(href);
      let id = "";
      if (parsed.hostname === "youtu.be") id = parsed.pathname.slice(1);
      if (["youtube.com","www.youtube.com","m.youtube.com"].includes(parsed.hostname)) {
        id = parsed.searchParams.get("v") || (parsed.pathname.startsWith("/embed/") ? parsed.pathname.split("/")[2] : "");
      }
      if (!/^[a-zA-Z0-9_-]{11}$/.test(id)) return "";
      return "https://www.youtube-nocookie.com/embed/" + id;
    } catch { return ""; }
  }

  function renderGallery(person) {
    const gallery = Array.isArray(person.gallery) ? person.gallery : [];
    const works = Array.isArray(person.works) ? person.works : [];
    const media = [
      ...gallery.filter(item => item && validUrl(item.image)).map(item => ({ image:item.image, title:item.title || "", caption:item.caption || "" })),
      ...works.filter(item => item && validUrl(item.image)).map(item => ({ image:item.image, title:item.title || "", caption:item.description || "" }))
    ];
    if (!media.length) return "";
    return `<section class="profile-section profile-gallery-section">
      <div class="profile-section-heading"><span>02 / OBRA Y REGISTRO VISUAL</span><h3>Una mirada a su trabajo.</h3></div>
      <div class="profile-gallery">${media.map(item => `<figure><img src="${safe(validUrl(item.image))}" alt="${safe(item.title || "Registro visual")}" loading="lazy" decoding="async">${item.title || item.caption ? `<figcaption>${item.title ? `<strong>${safe(item.title)}</strong>` : ""}${item.caption ? `<span>${safe(item.caption)}</span>` : ""}</figcaption>` : ""}</figure>`).join("")}</div>
    </section>`;
  }

  function showArtist(id) {
    const person = publishedArtists().find(item => item.id === id);
    if (!person) return;
    const image = validUrl(person.image);
    const video = youtubeEmbed(person.video || person.featuredVideo);
    const videoLink = externalLink(person.video || person.featuredVideo, "Abrir video en su plataforma");
    const contact = externalLink(person.contact, "Contacto");
    const source = externalLink(person.source, "Ver referencia documental");
    const socials = Array.isArray(person.socials) ? person.socials.filter(item => item && validUrl(item.url)) : [];
    const works = Array.isArray(person.works) ? person.works.filter(item => item && (item.title || item.description || item.link)) : [];
    const paragraphs = text(person.description || person.short).split(/\n{2,}/).map(part => part.trim()).filter(Boolean);
    const isArchive = (person.tags || []).some(tag => normalize(tag).includes("archivo"));
    const hero = image
      ? `<div class="profile-cover has-image"><img src="${safe(image)}" alt="Imagen de ${safe(person.name)}" decoding="async"><div class="profile-cover-shade"></div><div class="profile-cover-copy"><span>${safe(person.discipline || "EXPRESIÓN CULTURAL")}</span><h2 id="dialogTitle">${safe(person.name)}</h2><p>${safe(person.short || "")}</p></div></div>`
      : `<div class="profile-cover profile-cover-art"><div class="profile-orbit"></div><span class="profile-cover-index">MADE IN CHÁÑAR · PERFIL CULTURAL</span><div class="profile-cover-copy"><span>${safe(person.discipline || "EXPRESIÓN CULTURAL")}</span><h2 id="dialogTitle">${safe(person.name)}</h2><p>${safe(person.short || "")}</p></div></div>`;
    const worksBlock = works.length ? `<section class="profile-section"><div class="profile-section-heading"><span>03 / PRODUCCIONES</span><h3>Obras y proyectos.</h3></div><div class="profile-works">${works.map(work => `<article><span class="work-mark">✳</span><div><h4>${safe(work.title || "Proyecto")}</h4>${work.description ? `<p>${safe(work.description)}</p>` : ""}${externalLink(work.link,"Conocer más")}</div></article>`).join("")}</div></section>` : "";
    const videoBlock = video ? `<section class="profile-section"><div class="profile-section-heading"><span>04 / EN MOVIMIENTO</span><h3>Escuchá, mirá, descubrí.</h3></div><div class="profile-video"><iframe src="${safe(video)}" title="Video de ${safe(person.name)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>${videoLink ? `<div class="profile-video-link">${videoLink}</div>` : ""}</section>` : "";
    const socialBlock = socials.length ? `<section class="profile-section"><div class="profile-section-heading"><span>05 / ENLACES</span><h3>Seguí su trabajo.</h3></div><div class="profile-socials">${socials.map(item => externalLink(item.url,item.label || item.platform || "Visitar enlace")).join("")}</div></section>` : "";
    $("#dialogContent").innerHTML = `
      <article class="profile-detail">
        ${hero}
        <div class="profile-detail-inner">
          <div class="profile-meta-line"><span>${isArchive ? "REGISTRO DE ARCHIVO" : "EXPONENTE CULTURAL"}</span><span>SAN PATRICIO DEL CHAÑAR · NEUQUÉN</span></div>
          <section class="profile-section profile-story"><div class="profile-section-heading"><span>01 / PRESENTACIÓN</span><h3>Una historia que merece ser contada.</h3></div><div class="profile-prose">${paragraphs.map(paragraph => `<p>${safe(paragraph)}</p>`).join("")}</div></section>
          ${renderGallery(person)}
          ${worksBlock}
          ${videoBlock}
          ${socialBlock}
          <footer class="profile-footer"><div><span>MADE IN CHÁÑAR</span><p>Una vidriera para reconocer, compartir y acercar la cultura de nuestra localidad.</p></div><div class="profile-footer-links">${contact}${source}</div></footer>
        </div>
      </article>`;
    if (!dialog.open) dialog.showModal();
    dialog.scrollTop = 0;
  }

  function formatDate(item) {
    if (item.dateLabel) return item.dateLabel;
    if (!item.date) return "NOVEDAD CULTURAL";
    const date = new Date(`${item.date}T12:00:00`);
    if (Number.isNaN(date.getTime())) return "NOVEDAD CULTURAL";
    return new Intl.DateTimeFormat("es-AR", { day:"2-digit", month:"short", year:"numeric" }).format(date).toUpperCase();
  }

  function renderNotices() {
    const today = new Date();
    today.setHours(0,0,0,0);
    const list = publishedNotices().filter(item => {
      const expiry = item.expiresAt ? new Date(`${item.expiresAt}T23:59:59`) : null;
      const notExpired = !expiry || (!Number.isNaN(expiry.getTime()) && expiry >= today);
      return notExpired && (activeNotice === "all" || item.kind === activeNotice);
    }).sort((a,b) => {
      const dateA = a.date || "9999-12-31";
      const dateB = b.date || "9999-12-31";
      return dateA.localeCompare(dateB);
    });

    noticeGrid.innerHTML = list.length ? list.map(item => `
      <article class="notice-card">
        <span class="card-kicker">${safe(item.label || item.kind || "Cultura local")}</span>
        <h3>${safe(item.title)}</h3>
        <p>${safe(item.description || "")}</p>
        <div class="notice-meta">${safe(formatDate(item))}${item.venue ? " · " + safe(item.venue) : ""}</div>
        ${validUrl(item.link) ? `<a class="notice-open" href="${safe(validUrl(item.link))}" target="_blank" rel="noopener noreferrer">Más información ↗</a>` : ""}
      </article>`).join("")
      : empty("El pizarrón está esperando novedades", "Acá aparecerán eventos, talleres, muestras, lanzamientos y convocatorias culturales de San Patricio del Chañar.", "✳");
  }

  function setActiveButtons(container, selector, activeButton) {
    container.querySelectorAll(selector).forEach(button => {
      const active = button === activeButton;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  $("#disciplineGrid").addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeDiscipline = button.dataset.filter;
    $("#disciplineGrid").querySelectorAll("[data-filter]").forEach(tile => { const active = tile === button; tile.classList.toggle("selected", active); tile.setAttribute("aria-pressed", String(active)); });
    $("#showAllArtists").classList.remove("active");
    renderArtists();
    $("#escena").scrollIntoView({behavior:"smooth",block:"start"});
  });

  artistSearch.addEventListener("input", renderArtists);
  $("#showAllArtists").addEventListener("click", () => { activeDiscipline = "all"; $("#disciplineGrid").querySelectorAll("[data-filter]").forEach(tile => { tile.classList.remove("selected"); tile.setAttribute("aria-pressed","false"); }); $("#showAllArtists").classList.add("active"); renderArtists(); });

  // La portada actual no incluye pestañas de agenda. El listener debe ser opcional:
  // una sección secundaria ausente nunca puede detener el resto de la aplicación.
  const noticeTabs = $(".notice-tabs");
  if (noticeTabs) {
    noticeTabs.addEventListener("click", event => {
      const button = event.target.closest("[data-kind]");
      if (!button) return;
      activeNotice = button.dataset.kind;
      setActiveButtons(noticeTabs, "[data-kind]", button);
      renderNotices();
    });
  }

  $("#dialogClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });

  const nav = $("#mainNav");
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

  $("#year").textContent = new Date().getFullYear();
  renderArtists();
  renderNotices();
})();