(() => {
  "use strict";
  const data = window.MADE_IN_CHANAR || { artists: [], notices: [] };
  const $ = (selector, root = document) => root.querySelector(selector);
  const artistGrid = $("#artistGrid");
  const noticeGrid = $("#noticeGrid");
  const artistSearch = $("#artistSearch");
  const dialog = $("#detailDialog");
  let activeDiscipline = "all";
  let activeNotice = "all";

  const safe = value => String(value ?? "").replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  const empty = (title, message, symbol = "✳") => `<div class="empty-state"><div class="empty-symbol">${symbol}</div><h3>${safe(title)}</h3><p>${safe(message)}</p></div>`;
  const initials = name => String(name || "CH").trim().split(/\s+/).slice(0,2).map(word => word[0] || "").join("").toUpperCase();

  function renderArtists() {
    const query = artistSearch.value.trim().toLocaleLowerCase("es-AR");
    const list = (data.artists || []).filter(person => {
      const text = [person.name, person.discipline, person.description, ...(person.tags || [])].join(" ").toLocaleLowerCase("es-AR");
      return (activeDiscipline === "all" || person.category === activeDiscipline) && text.includes(query) && person.status === "published";
    });
    $("#artistCount").textContent = list.length ? `${list.length} perfiles publicados` : "Directorio cultural en construcción";
    artistGrid.innerHTML = list.length ? list.map((person, index) => `
      <article class="artist-card" tabindex="0" role="button" data-artist="${safe(person.id)}" aria-label="Ver perfil de ${safe(person.name)}">
        <div class="artist-visual">${person.image ? `<img src="${safe(person.image)}" alt="" loading="lazy">` : `<span>${safe(initials(person.name))}</span>`}</div>
        <div class="artist-info"><span class="card-kicker">${safe(person.discipline || "Exponente cultural")}</span><span class="card-arrow">↗</span><h3>${safe(person.name)}</h3><p>${safe(person.short || person.description || "Perfil cultural de San Patricio del Chañar.")}</p></div>
      </article>`).join("") : empty("La escena se está preparando", "Estamos reuniendo y revisando las primeras presentaciones de artistas y grupos de San Patricio del Chañar. Muy pronto vas a encontrar nuevas voces y proyectos acá.");
    artistGrid.querySelectorAll("[data-artist]").forEach(card => {
      const open = () => showArtist(card.dataset.artist);
      card.addEventListener("click", open);
      card.addEventListener("keydown", event => { if (event.key === "Enter" || event.key === " ") { event.preventDefault(); open(); } });
    });
  }

  function showArtist(id) {
    const person = (data.artists || []).find(item => item.id === id && item.status === "published");
    if (!person) return;
    $("#dialogContent").innerHTML = `<div class="dialog-body"><span class="card-kicker">${safe(person.discipline || "Exponente cultural")}</span><h2 id="dialogTitle">${safe(person.name)}</h2><p>${safe(person.description || "")}</p>${person.video ? `<p><a href="${safe(person.video)}" target="_blank" rel="noopener">Ver material audiovisual ↗</a></p>` : ""}${person.contact ? `<p><a href="${safe(person.contact)}" target="_blank" rel="noopener">Contacto / redes ↗</a></p>` : ""}</div>`;
    dialog.showModal();
  }

  function renderNotices() {
    const now = new Date();
    const list = (data.notices || []).filter(item => {
      const text = [item.title, item.description, item.kind, item.category].join(" ").toLocaleLowerCase("es-AR");
      const inTerritory = item.territory === "San Patricio del Chañar";
      const valid = item.status === "published" && inTerritory && (!item.expiresAt || new Date(item.expiresAt) >= now);
      return valid && (activeNotice === "all" || item.kind === activeNotice);
    }).sort((a,b) => (a.date || "9999").localeCompare(b.date || "9999"));
    noticeGrid.innerHTML = list.length ? list.map(item => `
      <article class="notice-card"><span class="card-kicker">${safe(item.label || item.kind || "Cultura local")}</span><h3>${safe(item.title)}</h3><p>${safe(item.description || "")}</p><div class="notice-meta">${safe(item.dateLabel || "NOVEDAD CULTURAL")}${item.venue ? " · " + safe(item.venue) : ""}</div></article>`).join("") : empty("El pizarrón está esperando novedades", "Acá aparecerán eventos, talleres, muestras, lanzamientos y convocatorias culturales de San Patricio del Chañar.", "✳");
  }

  $("#artistFilters").addEventListener("click", event => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    activeDiscipline = button.dataset.filter;
    $("#artistFilters").querySelectorAll("button").forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderArtists();
  });
  artistSearch.addEventListener("input", renderArtists);
  $(".notice-tabs").addEventListener("click", event => {
    const button = event.target.closest("[data-kind]");
    if (!button) return;
    activeNotice = button.dataset.kind;
    $(".notice-tabs").querySelectorAll("button").forEach(item => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    renderNotices();
  });
  $("#dialogClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });
  const menuToggle = $("#menuToggle");
  const nav = $("#mainNav");
  menuToggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Cerrar navegación" : "Abrir navegación");
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open"); menuToggle.setAttribute("aria-expanded", "false");
  }));
  $("#year").textContent = new Date().getFullYear();
  renderArtists();
  renderNotices();
})();