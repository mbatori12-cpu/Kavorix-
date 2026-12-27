(() => {
  "use strict";

  const themes = [
    { id: "forest", name: "Forest", color: "#245b38", photo: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c9/Landscape_of_a_wild_forest.jpg/960px-Landscape_of_a_wild_forest.jpg", author: "SpessiG", license: "CC0 1.0", page: "https://commons.wikimedia.org/wiki/File:Landscape_of_a_wild_forest.jpg", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" } },
    { id: "ocean", name: "Ocean", color: "#176b86", photo: { url: "https://upload.wikimedia.org/wikipedia/commons/5/55/Ocean_Waves.jpg", author: "4clovelly", license: "CC BY-SA 4.0", page: "https://commons.wikimedia.org/wiki/File:Ocean_Waves.jpg", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/" } },
    { id: "midnight", name: "Midnight", color: "#263451" },
    { id: "minimal", name: "Minimal", color: "#6d777e" },
    { id: "sand", name: "Sand", color: "#9b7952" },
    { id: "graphite", name: "Graphite", color: "#4b5962" },
    { id: "alpine", name: "Alpine", color: "#537b8c", photo: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ed/Landscape-mountains-nature-clouds_%2824326664915%29.jpg/1280px-Landscape-mountains-nature-clouds_%2824326664915%29.jpg", author: "www.Pixel.la Free Stock Photos", license: "CC0 1.0", page: "https://commons.wikimedia.org/wiki/File:Landscape-mountains-nature-clouds_(24326664915).jpg", licenseUrl: "https://creativecommons.org/publicdomain/zero/1.0/" } },
    { id: "nordic", name: "Nordic", color: "#627d91" },
    { id: "royal", name: "Royal", color: "#51417c" },
    { id: "burgundy", name: "Burgundy", color: "#713b4b" },
    { id: "copper", name: "Copper", color: "#9a6040" },
    { id: "olive", name: "Olive", color: "#697044" },
    { id: "arctic", name: "Arctic", color: "#5797ad" },
    { id: "emerald", name: "Emerald", color: "#167453" },
    { id: "slate", name: "Slate", color: "#526575" },
    { id: "desert", name: "Desert", color: "#ad8253" },
    { id: "charcoal", name: "Charcoal", color: "#34383c" },
    { id: "lavender", name: "Lavender", color: "#8b78aa" },
    { id: "obsidian", name: "Obsidian", color: "#24272b" },
    { id: "sapphire", name: "Sapphire", color: "#2459a4" }
  ];

  const root = document.documentElement;
  const isSwedish = root.lang === "sv-SE" || window.KavorixLocale?.language === "sv";
  const labels = isSwedish
    ? { themes: "Teman", title: "Välj tema", hint: "Ditt val sparas på den här enheten.", close: "Stäng teman" }
    : { themes: "Themes", title: "Choose your theme", hint: "Your choice is saved on this device.", close: "Close themes" };

  function readSavedTheme() {
    try {
      const value = localStorage.getItem("kavorix-theme");
      return themes.some(theme => theme.id === value) ? value : "forest";
    } catch (error) {
      return "forest";
    }
  }

  let activeTheme = "forest";
  let photoRequest = 0;

  function updatePhotoCredit(theme) {
    const footerBottom = document.querySelector(".footer-bottom");
    if (!footerBottom) return;
    footerBottom.querySelector(".theme-photo-credit")?.remove();
    if (!theme.photo) return;

    const credit = document.createElement("span");
    credit.className = "theme-photo-credit";
    const author = document.createElement("a");
    author.href = theme.photo.page;
    author.target = "_blank";
    author.rel = "noopener noreferrer";
    author.textContent = theme.photo.author;
    const license = document.createElement("a");
    license.href = theme.photo.licenseUrl;
    license.target = "_blank";
    license.rel = "noopener noreferrer";
    license.textContent = theme.photo.license;
    credit.append(document.createTextNode("Photo: "), author, document.createTextNode(" · "), license);
    footerBottom.appendChild(credit);
  }

  function applyTheme(id) {
    const theme = themes.find(item => item.id === id) || themes[0];
    activeTheme = theme.id;
    themes.forEach(item => root.classList.remove("theme-" + item.id));
    root.classList.remove("theme-photo-ready", "theme-photo-fallback");
    root.classList.add("theme-" + theme.id);

    try {
      localStorage.setItem("kavorix-theme", theme.id);
    } catch (error) {
      // Theme still applies for this page view when storage is unavailable.
    }

    document.querySelectorAll(".kavorix-theme-option").forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.theme === theme.id));
    });

    updatePhotoCredit(theme);

    const requestId = ++photoRequest;
    if (theme.photo) {
      const image = new Image();
      image.onload = () => {
        if (requestId === photoRequest && activeTheme === theme.id) {
          root.classList.add("theme-photo-ready");
        }
      };
      image.onerror = () => {
        if (requestId === photoRequest && activeTheme === theme.id) {
          root.classList.add("theme-photo-fallback");
        }
      };
      image.src = theme.photo.url;
    }
  }

  function buildPicker(drawer) {
    if (!drawer || document.getElementById("kavorixThemesLink")) return;

    const launch = document.createElement("button");
    launch.type = "button";
    launch.id = "kavorixThemesLink";
    launch.className = "kavorix-theme-launch";
    launch.textContent = labels.themes;
    launch.setAttribute("aria-haspopup", "dialog");
    drawer.appendChild(launch);

    const modal = document.createElement("div");
    modal.className = "kavorix-theme-modal";
    modal.innerHTML =
      '<section class="kavorix-theme-dialog" role="dialog" aria-modal="true" aria-labelledby="kavorixThemeTitle">' +
        '<div class="kavorix-theme-heading"><h2 id="kavorixThemeTitle"></h2><button type="button" class="kavorix-close" aria-label="' + labels.close + '">×</button></div>' +
        '<p class="kavorix-theme-hint"></p><div class="kavorix-theme-grid"></div>' +
      '</section>';
    document.body.appendChild(modal);
    modal.querySelector("#kavorixThemeTitle").textContent = labels.title;
    modal.querySelector(".kavorix-theme-hint").textContent = labels.hint;

    const grid = modal.querySelector(".kavorix-theme-grid");
    themes.forEach(theme => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "kavorix-theme-option";
      button.dataset.theme = theme.id;
      button.setAttribute("aria-pressed", String(theme.id === activeTheme));

      const swatch = document.createElement("span");
      swatch.className = "kavorix-theme-swatch";
      swatch.style.setProperty("--swatch", theme.color);
      const name = document.createElement("span");
      name.className = "kavorix-theme-name";
      name.textContent = theme.name;
      button.append(swatch, name);
      button.addEventListener("click", () => {
        applyTheme(theme.id);
        closeModal();
      });
      grid.appendChild(button);
    });

    function closeModal() {
      modal.classList.remove("open");
      launch.focus();
    }

    launch.addEventListener("click", () => {
      modal.classList.add("open");
      modal.querySelector(".kavorix-close").focus();
    });
    modal.querySelector(".kavorix-close").addEventListener("click", closeModal);
    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal();
    });
    modal.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeModal();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(modal.querySelectorAll("button:not([disabled])"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }

  function boot() {
    applyTheme(readSavedTheme());
    buildPicker(document.querySelector(".category-drawer-body"));
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();