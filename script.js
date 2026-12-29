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
  const link = (i, cls, inner) => `<a class="${cls}" href="${escapeHtml(i.url)}" target="_blank" rel="noopener noreferrer">${inner}</a>`;
  const repos = resources.filter(i => i.type !== "PRACTICE").map(i => link(i, "repo-row", `<span><strong>${escapeHtml(i.title)}</strong><small>${escapeHtml(i.category || "Resource")}</small></span>`)).join("");
  const games = resources.filter(i => i.type === "PRACTICE").map(i => link(i, "game-tile", `<strong>${escapeHtml(i.title)}</strong><small>${escapeHtml(i.category)}</small>`)).join("");
  grid.innerHTML = `<div class="repo-box"><h3>GitHub repos</h3>${repos}</div><div class="games-box"><h3>Practice &amp; games</h3><div>${games}</div></div>`;
}
renderResources();
