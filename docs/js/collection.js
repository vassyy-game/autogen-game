import { RARITY_NAMES } from "./config.js";

export function loadCollection() {
  try {
    const data = JSON.parse(
      localStorage.getItem("numero.collection.v1") || "[]"
    );
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function saveCollection(items) {
  localStorage.setItem(
    "numero.collection.v1",
    JSON.stringify(items)
  );
}

export function renderCollection(container, countElement, items, newestFirst) {
  countElement.textContent = items.length;

  if (items.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <div class="empty-icon">N°</div>
        <span class="eyebrow">NO ITEMS DETECTED</span>
        <h3>Твоя коллекция начинается здесь.</h3>
        <p>Создай первый дроп. Возможно, именно он станет редким экземпляром.</p>
      </div>`;
    return;
  }

  const sorted = [...items].sort((a, b) =>
    newestFirst
      ? Number(b.createdAt || 0) - Number(a.createdAt || 0)
      : Number(a.createdAt || 0) - Number(b.createdAt || 0)
  );

  container.innerHTML = sorted.map((item, index) => {
    const rarity = String(item.rarity || "common").toLowerCase();
    const rarityName = RARITY_NAMES[rarity] || "ОБЫЧНЫЙ";
    const date = item.createdAt
      ? new Date(item.createdAt).toLocaleDateString("ru-RU")
      : "Дата не указана";
    const price = item.value ?? item.price ?? item.sellPrice;
    const hasPrice = price !== undefined && price !== null && price !== "";

    return `
      <article class="item-card rarity-card-${escapeClass(rarity)}">
        <div class="item-card-top">
          <span class="item-serial">DROP / ${String(index + 1).padStart(3, "0")}</span>
          <span class="item-status-dot"></span>
        </div>
        <div class="item-card-art">
          <span class="item-art-mark">N°</span>
          <div class="item-number">${escapeHtml(item.formatted || "••• ••• •• ••")}</div>
          <div class="item-card-region">${escapeHtml(item.country || "NUMERO")} · COLLECTIBLE</div>
        </div>
        <div class="item-card-bottom">
          <div>
            <span class="item-card-caption">RARITY CLASS</span>
            <span class="rarity ${escapeClass(rarity)}">${escapeHtml(rarityName)}</span>
          </div>
          <div class="item-card-date">
            <span class="item-card-caption">ACQUIRED</span>
            <span>${escapeHtml(date)}</span>
          </div>
        </div>
        ${hasPrice ? `<div class="item-card-value"><span>ESTIMATED VALUE</span><b>${escapeHtml(String(price))} NUMO</b></div>` : ""}
      </article>`;
  }).join("");
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[char]);
}

function escapeClass(value) {
  return String(value).replace(/[^a-z0-9_-]/gi, "");
}
