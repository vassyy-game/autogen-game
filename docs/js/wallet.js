import { STORAGE_KEYS } from "./config.js";

export function loadTransactions() {
  try {
    const data = JSON.parse(
      localStorage.getItem(STORAGE_KEYS.transactions) || "[]"
    );

    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function addTransaction(transactions, type, amount, description) {
  const transaction = {
    id: crypto.randomUUID(),
    type,
    amount,
    description,
    createdAt: new Date().toISOString()
  };

  transactions.unshift(transaction);

  if (transactions.length > 200) {
    transactions.length = 200;
  }

  localStorage.setItem(
    STORAGE_KEYS.transactions,
    JSON.stringify(transactions)
  );

  return transactions;
}

export function renderTransactions(container, transactions) {
  if (!container) return;

  if (transactions.length === 0) {
    container.innerHTML = '<p class="empty-state">Операций пока нет</p>';
    return;
  }

  container.replaceChildren();

  for (const transaction of transactions) {
    const row = document.createElement("div");
    row.className = "transaction-row";

    const details = document.createElement("div");
    const description = document.createElement("div");
    const date = document.createElement("small");
    const amount = document.createElement("strong");

    description.textContent = transaction.description;
    date.textContent = new Date(transaction.createdAt).toLocaleString("ru-RU");
    amount.textContent = `${transaction.amount > 0 ? "+" : ""}${transaction.amount} NUMO`;
    amount.className = transaction.amount > 0 ? "income" : "expense";

    details.append(description, date);
    row.append(details, amount);
    container.append(row);
  }
}
