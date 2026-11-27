const API_BASE_URL = "";

export async function apiRequest(path, { initData, method = "GET", body } = {}) {
  if (!API_BASE_URL) {
    throw new Error("Не настроен адрес NUMERO API");
  }

  const headers = {};
  if (initData) headers["X-Telegram-Init-Data"] = initData;
  if (body !== undefined) headers["Content-Type"] = "application/json";

  const response = await fetch(`${API_BASE_URL}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body)
  });

  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(data.error || `Ошибка API: ${response.status}`);
  }
  return data;
}

export function normalizeServerItem(item) {
  const countryNames = {
    BY: "Беларусь",
    RU: "Россия",
    UA: "Украина",
    KZ: "Казахстан"
  };

  return {
    id: item.id,
    country: countryNames[item.country_code] || item.country_code,
    formatted: `${item.dialing_code} ${item.number_pattern}`,
    rarity: item.rarity,
    createdAt: item.created_at
  };
}
