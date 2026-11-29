// Lista de projetos: lida de data/projects.json
(function () {
  const list = document.getElementById("project-list");
  const buttons = document.querySelectorAll(".filters button");
  let projects = [];

  const el = (tag, attrs = {}, text) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    if (text != null) n.textContent = text;
    return n;
  };

  // "/game-of-life/" => roda aqui no site; "https://..." => hospedado fora
  const isHere = (url) => url && (url.startsWith("/") || url.includes("pierresousa.github.io"));

  function render(filter) {
    list.replaceChildren();
    const shown = projects.filter((p) =>
      filter === "live" ? !!p.app : filter === "code" ? !p.app : true
    );
    if (!shown.length) {
      list.append(el("li", { class: "empty" }, "Nenhum projeto nessa categoria ainda."));
      return;
    }
    for (const p of shown) {
      const li = el("li", { class: "project" });
      li.append(el("span", { class: "year" }, p.year));

      const body = el("div");
      body.append(el("h3", {}, p.name), el("p", {}, p.summary));
      const tags = el("ul", { class: "tags", "aria-label": "Tecnologias" });
      (p.tags || []).forEach((t) => tags.append(el("li", {}, t)));
      body.append(tags);
      li.append(body);

      const links = el("div", { class: "links" });
      if (p.app) {
        links.append(el("a", { class: "open", href: p.app }, "Abrir"));
      }
      if (p.repo) links.append(el("a", { class: "code", href: p.repo }, "Código"));
      if (p.app) links.append(el("span", { class: "where" }, isHere(p.app) ? "Roda aqui no site" : "Hospedado fora"));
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

  fetch("data/projects.json")
    .then((r) => {
      if (!r.ok) throw new Error(r.status);
      return r.json();
    })
    .then((data) => {
      projects = data.sort((a, b) => b.year - a.year);
      render("all");
    })
    .catch(() => {
      list.replaceChildren(el("li", { class: "empty" }, "Não foi possível carregar a lista. Veja os projetos no GitHub."));
    });
})();
