(function () {
  const data = window.REPOSITORY_DATA || {};
  const root = document.documentElement;
  const page = document.body.dataset.page;
  const format = new Intl.NumberFormat("es-ES");

  function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
  }

  function unique(values) {
    return [...new Set(values)].filter(Boolean).sort((a, b) => a.localeCompare(b, "es"));
  }

  function initNavigation() {
    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.dataset.nav === page) link.classList.add("is-active");
    });

    const button = document.querySelector(".menu-button");
    const nav = document.querySelector("#mainNav");
    if (!button || !nav) return;

    button.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      button.setAttribute("aria-expanded", String(isOpen));
    });
  }

  function updateMotion() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    root.style.setProperty("--scroll-progress", `${(progress * 100).toFixed(2)}%`);
  }

  function initPointerMotion() {
    window.addEventListener("pointermove", (event) => {
      const x = event.clientX - window.innerWidth / 2;
      const y = event.clientY - window.innerHeight / 2;
      const safeX = clamp(x, -440, 440);
      const safeY = clamp(y, -320, 320);
      root.style.setProperty("--mouse-bg-x", `${(50 + safeX / window.innerWidth * 10).toFixed(2)}%`);
      root.style.setProperty("--mouse-bg-y", `${(20 + safeY / window.innerHeight * 8).toFixed(2)}%`);
      root.style.setProperty("--mouse-rot-x", `${(-safeY * 0.012).toFixed(3)}deg`);
      root.style.setProperty("--mouse-rot-y", `${(safeX * 0.012).toFixed(3)}deg`);
    }, { passive: true });
  }

  function initReveal() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("is-visible");
      });
    }, { threshold: 0.14 });

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
  }

  function setStats() {
    if (!data.summary) return;
    const map = {
      files: data.summary.totalFiles,
      excel: data.summary.excel,
      figures: data.summary.png,
      mat: data.summary.mat
    };
    Object.entries(map).forEach(([key, value]) => {
      const element = document.querySelector(`[data-stat='${key}']`);
      if (element) element.textContent = format.format(value);
    });
  }

  function renderGallery() {
    const gallery = document.querySelector("#gallery");
    if (!gallery || !data.gallery) return;

    gallery.innerHTML = data.gallery.map((item) => `
      <figure class="gallery-item">
        <img src="${item.image}" alt="${item.title}">
        <figcaption><strong>${item.title}</strong>${item.caption}</figcaption>
      </figure>
    `).join("");
  }

  function renderBlocks() {
    if (!data.blocks) return;
    const blockList = document.querySelector("#blockList");
    const treeGrid = document.querySelector("#treeGrid");
    const max = Math.max(...data.blocks.map((block) => block.count));

    if (blockList) {
      blockList.innerHTML = data.blocks.map((block) => `
        <div class="block-pill">
          <span>${block.name}</span>
          <strong>${format.format(block.count)}</strong>
        </div>
      `).join("");
    }

    if (treeGrid) {
      treeGrid.innerHTML = data.blocks.map((block) => `
        <article class="tree-card">
          <strong>${block.name}</strong>
          <span>${block.description || "Bloque de archivos del repositorio."}</span>
          <meter min="0" max="${max}" value="${block.count}"></meter>
          <p class="route">${format.format(block.count)} archivos</p>
        </article>
      `).join("");
    }
  }

  function initCatalog() {
    const cards = document.querySelector("#cards");
    const tableBody = document.querySelector("#tableBody");
    const searchInput = document.querySelector("#searchInput");
    const fuelFilter = document.querySelector("#fuelFilter");
    const modeFilter = document.querySelector("#modeFilter");
    const blockFilter = document.querySelector("#blockFilter");
    const visibleCount = document.querySelector("#visibleCount");
    const fuelCount = document.querySelector("#fuelCount");
    const modeCount = document.querySelector("#modeCount");

    if (!cards || !tableBody || !data.datasets) return;

    function fillSelect(select, values) {
      if (!select) return;
      values.forEach((value) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        select.append(option);
      });
    }

    function matchesFilters(item) {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      const text = [item.name, item.fuel, item.mode, item.block, item.files, item.description, item.route].join(" ").toLowerCase();
      const fuelOk = !fuelFilter || fuelFilter.value === "all" || item.fuel === fuelFilter.value;
      const modeOk = !modeFilter || modeFilter.value === "all" || item.mode === modeFilter.value;
      const blockOk = !blockFilter || blockFilter.value === "all" || item.block === blockFilter.value;
      return fuelOk && modeOk && blockOk && (!query || text.includes(query));
    }

    function renderCatalog() {
      const visible = data.datasets.filter(matchesFilters);

      if (visibleCount) visibleCount.textContent = visible.length;
      if (fuelCount) fuelCount.textContent = unique(visible.map((item) => item.fuel)).length;
      if (modeCount) modeCount.textContent = unique(visible.map((item) => item.mode)).length;

      cards.innerHTML = visible.map((item) => `
        <article class="data-card" data-fuel="${item.fuel}">
          <div class="card-top">
            <h3>${item.name}</h3>
            <span class="tag">${item.mode}</span>
          </div>
          <p>${item.description}</p>
          <div class="tag-row">
            <span class="tag">${item.fuel}</span>
            <span class="tag">${item.block}</span>
          </div>
          <div class="route">${item.route}<br>${item.files}</div>
        </article>
      `).join("");

      tableBody.innerHTML = visible.map((item) => `
        <tr>
          <td>${item.name}</td>
          <td>${item.fuel}</td>
          <td>${item.mode}</td>
          <td>${item.block}</td>
          <td>${item.files}</td>
          <td class="route">${item.route}</td>
        </tr>
      `).join("");

      if (!visible.length) {
        cards.innerHTML = '<article class="data-card"><h3>Sin resultados</h3><p>Ajusta los filtros o cambia la busqueda.</p></article>';
        tableBody.innerHTML = '<tr><td colspan="6">No hay elementos para los filtros actuales.</td></tr>';
      }
    }

    fillSelect(fuelFilter, unique(data.datasets.map((item) => item.fuel)));
    fillSelect(modeFilter, unique(data.datasets.map((item) => item.mode)));
    fillSelect(blockFilter, unique(data.datasets.map((item) => item.block)));

    [searchInput, fuelFilter, modeFilter, blockFilter].filter(Boolean).forEach((control) => {
      control.addEventListener("input", renderCatalog);
      control.addEventListener("change", renderCatalog);
    });

    renderCatalog();
  }

  function initAccessForm() {
    const form = document.querySelector("#accessForm");
    const note = document.querySelector("#formNote");
    if (!form) return;

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const formData = new FormData(form);
      const name = formData.get("name");
      const email = formData.get("email");
      const organization = formData.get("organization") || "No indicada";
      const reason = formData.get("reason");
      const message = formData.get("message");

      const subject = "Solicitud de acceso al repositorio completo de ensayos YD22";
      const body = [
        "Hola Pablo,",
        "",
        "Solicito que se me comparta el repositorio completo de ensayos, resultados y archivos asociados al TFG YD22.",
        "",
        `Nombre: ${name}`,
        `Correo electronico: ${email}`,
        `Institucion/empresa: ${organization}`,
        `Motivo de la solicitud: ${reason}`,
        "",
        "Mensaje:",
        message,
        "",
        "Gracias."
      ].join("\n");

      const mailto = `mailto:pablo.hernandez10@alu.uclm.es?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.location.href = mailto;
      if (note) note.textContent = "Se ha preparado el correo en tu aplicacion de email.";
    });
  }

  initNavigation();
  setStats();
  renderGallery();
  renderBlocks();
  initCatalog();
  initAccessForm();
  initReveal();
  initPointerMotion();
  updateMotion();
  window.addEventListener("scroll", updateMotion, { passive: true });
  window.addEventListener("resize", updateMotion);
})();
