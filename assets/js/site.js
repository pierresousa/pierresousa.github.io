// Lista de projetos (lida de /data/projects.json) e seletor de idioma
(function () {
  const lang = document.documentElement.lang.startsWith("en") ? "en" : "pt";

  const T = {
    pt: {
      here: "Roda aqui no site",
      away: "Hospedado fora",
      open: "Abrir",
      code: "Código",
      tech: "Tecnologias",
      none: "Nenhum projeto nessa categoria ainda.",
      fail: "Não foi possível carregar a lista. Veja os projetos no GitHub.",
    },
    en: {
      here: "Runs on this site",
      away: "Hosted elsewhere",
      open: "Open",
      code: "Code",
      tech: "Technologies",
      none: "No projects in this category yet.",
      fail: "Couldn't load the list. See the projects on GitHub.",
    },
  }[lang];

  // Guarda a escolha de idioma para a próxima visita
  document.querySelectorAll("[data-lang]").forEach((a) =>
    a.addEventListener("click", () => {
      try { localStorage.setItem("lang", a.dataset.lang); } catch (e) {}
    })
  );
  try { if (!localStorage.getItem("lang")) localStorage.setItem("lang", lang); } catch (e) {}

  const list = document.getElementById("project-list");
  if (!list) return;
  const buttons = document.querySelectorAll(".filters button");
  let projects = [];

  const el = (tag, attrs = {}, text) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (text != null) n.textContent = text;
    return n;
  };
  const pick = (p, key) => (lang === "en" && p[key + "_en"]) || p[key];

  // "/game-of-life/" => roda aqui no site; "https://..." => hospedado fora
  const isHere = (url) => url && (url.startsWith("/") || url.includes("pierresousa.github.io"));

  function render(filter) {
    list.replaceChildren();
    const shown = projects.filter((p) =>
      filter === "live" ? !!p.app : filter === "code" ? !p.app : true
    );
    if (!shown.length) {
      list.append(el("li", { class: "empty" }, T.none));
      return;
    }
    for (const p of shown) {
      const li = el("li", { class: "project" });
      li.append(el("span", { class: "year" }, p.year));

      const body = el("div");
      body.append(el("h3", {}, pick(p, "name")), el("p", {}, pick(p, "summary")));
      const tags = el("ul", { class: "tags", "aria-label": T.tech });
      (pick(p, "tags") || []).forEach((t) => tags.append(el("li", {}, t)));
      body.append(tags);
      li.append(body);

      const links = el("div", { class: "links" });
      if (p.app) {
        const href = isHere(p.app) && lang === "en" ? p.app + (p.app.includes("?") ? "&" : "?") + "lang=en" : p.app;
        links.append(el("a", { class: "open", href }, T.open));
      }
      if (p.repo) links.append(el("a", { class: "code", href: p.repo }, T.code));
      if (p.app) links.append(el("span", { class: "where" }, isHere(p.app) ? T.here : T.away));
      li.append(links);

      list.append(li);
    }
  }

  buttons.forEach((b) =>
    b.addEventListener("click", () => {
      buttons.forEach((x) => x.setAttribute("aria-pressed", x === b ? "true" : "false"));
      render(b.dataset.filter);
    })
  );

  fetch("/data/projects.json")
    .then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then((data) => {
      projects = data.sort((a, b) => b.year - a.year);
      render("all");
    })
    .catch(() => {
      list.replaceChildren(el("li", { class: "empty" }, T.fail));
    });
})();
