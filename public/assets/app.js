const state = { collection: "all", items: [], collections: [] };

async function init() {
  const res = await fetch("./data/references.json", { cache: "no-store" });
  const data = await res.json();
  state.collections = data.collections || [];
  state.items = data.references || [];
  renderFilters();
  renderCards();
}

function renderFilters() {
  const el = document.getElementById("filters");
  if (!el) return;
  const buttons = [{ id: "all", title: "الكل" }, ...state.collections];
  el.innerHTML = buttons.map(b =>
    `<button class="btn ${state.collection === b.id ? "active" : ""}" data-id="${b.id}">${b.title}</button>`
  ).join("");
  el.querySelectorAll("button").forEach(btn => {
    btn.onclick = () => {
      state.collection = btn.dataset.id;
      renderFilters();
      renderCards();
    };
  });
}

function renderCards() {
  const grid = document.getElementById("grid");
  if (!grid) return;
  const list = state.collection === "all"
    ? state.items
    : state.items.filter(x => x.collection === state.collection);

  grid.innerHTML = list.map(item => `
    <article class="card">
      ${item.badge ? `<span class="badge">${item.badge}</span>` : ""}
      <h3>${item.title}</h3>
      <div class="meta">${item.type || ""} · ${item.format || ""}</div>
      ${item.note ? `<p>${item.note}</p>` : ""}
      ${item.url ? `<a class="link" href="${item.url}" target="_blank" rel="noopener">فتح المرجع</a>` : ""}
    </article>
  `).join("");
}

init().catch(() => {
  const grid = document.getElementById("grid");
  if (grid) grid.innerHTML = "<p>تعذر تحميل المراجع حالياً.</p>";
});
