const resources = Array.isArray(window.DEVOPS_RESOURCES) ? window.DEVOPS_RESOURCES : [];
const grid = document.querySelector("#resource-grid");
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
}
function resourceCard(item) {
  const type = item.type || "GITHUB REPO";
  const icon = item.type === "PRACTICE" ? "▶" : "⌘";
  const action = item.action || "Open on GitHub";
  return `<a class="resource-card" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer"><div class="card-top"><span class="card-icon">${icon}</span><span class="card-category">${type} · ${escapeHtml(item.category || "Resource")}</span><span class="card-arrow" aria-hidden="true">↗</span></div><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.description)}</p><span class="card-visit">${action} <span aria-hidden="true">↗</span></span></a>`;
}
function renderResources() {
  const order = ["Projects", "Roadmap", "Practice & Games", "Guides & Collections"];
  grid.innerHTML = order.map(section => {
    const items = resources.filter(item => (item.section || "Guides & Collections") === section);
    return items.length ? `<section class="resource-group"><div class="resource-group-heading"><h3>${escapeHtml(section)}</h3><span>${String(items.length).padStart(2, "0")}</span></div><div class="resource-group-grid">${items.map(resourceCard).join("")}</div></section>` : "";
  }).join("");
}
renderResources();
