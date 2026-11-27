import {
  GENERATION_COST,
  STARTING_BALANCE,
  STORAGE_KEYS
} from "./config.js";

import { generateNumber } from "./generator.js";
import { loadTransactions, addTransaction, renderTransactions } from "./wallet.js";
import {
  loadCollection,
  saveCollection,
  renderCollection
} from "./collection.js";

import { initTelegramApp } from "./telegram.js";

initTelegramApp();

const countrySelect = document.querySelector("#country");
const previewNumber = document.querySelector("#previewNumber");
const collectionElement = document.querySelector("#collection");
const itemCount = document.querySelector("#itemCount");
const balanceElement = document.querySelector("#balance");
const transactionsElement = document.querySelector("#transactions");
const generateButton = document.querySelector("#generate");
const sortButton = document.querySelector("#sort");

let items = loadCollection();
let balance = loadBalance();
let transactions = loadTransactions();
let newestFirst = true;

function loadBalance() {
  const saved = Number(localStorage.getItem(STORAGE_KEYS.balance));

  return Number.isSafeInteger(saved) && saved >= 0
    ? saved
    : STARTING_BALANCE;
}

function saveBalance() {
  localStorage.setItem(STORAGE_KEYS.balance, String(balance));
}

function updateBalance() {
  balanceElement.textContent = balance;
  const profileBalance = document.querySelector("#profileBalance");
  if (profileBalance) profileBalance.textContent = balance;
}

function refreshPreview() {
  const previewLabel = document.querySelector("#previewLabel");
  previewLabel.textContent = "MYSTERY DROP";
  previewNumber.textContent = "••• ••• •• ••";
}

function updateCollection() {
  saveCollection(items);
  renderCollection(
    collectionElement,
    itemCount,
    items,
    newestFirst
  );
}

generateButton.addEventListener("click", () => {
  if (generateButton.disabled) return;
  if (balance < GENERATION_COST) {
    alert("Недостаточно игровой валюты для генерации.");
    return;
  }

  generateButton.disabled = true;
  let item;
  try {
    item = generateNumber(countrySelect.value);
  } catch (error) {
    alert("Не удалось создать комбинацию. Попробуй ещё раз.");
    console.error(error);
    generateButton.disabled = false;
    return;
  }

  balance -= GENERATION_COST;
  items.push(item);
  transactions = addTransaction(
    transactions,
    "purchase",
    -GENERATION_COST,
    "Генерация коллекционного номера"
  );

  saveBalance();
  updateBalance();
  updateCollection();
  renderTransactions(transactionsElement, transactions);
  document.querySelector("#previewLabel").textContent = "YOUR DROP";
  previewNumber.textContent = item.formatted;
  generateButton.disabled = false;
});

countrySelect.addEventListener("change", refreshPreview);

sortButton.addEventListener("click", () => {
  newestFirst = !newestFirst;
  sortButton.textContent = newestFirst
    ? "НОВЫЕ ↓"
    : "СТАРЫЕ ↑";

  renderCollection(
    collectionElement,
    itemCount,
    items,
    newestFirst
  );
});

const mainContent = document.querySelector("main");
const screens = {
  market: document.querySelector("#marketScreen"),
  tasks: document.querySelector("#tasksScreen"),
  rating: document.querySelector("#ratingScreen"),
  profile: document.querySelector("#profileScreen")
};
const profileBalance = document.querySelector("#profileBalance");

document.querySelectorAll(".nav-item").forEach(button => {
  button.addEventListener("click", () => {
    const tab = button.dataset.tab;

    document.querySelectorAll(".nav-item").forEach(item => {
      item.classList.toggle("active", item === button);
    });

    mainContent.hidden = tab !== "collection";

    Object.entries(screens).forEach(([name, screen]) => {
      if (screen) screen.hidden = name !== tab;
    });

    if (tab === "profile") {
      profileBalance.textContent = balance;
      renderTransactions(transactionsElement, transactions);
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});

updateBalance();
if (profileBalance) profileBalance.textContent = balance;
updateCollection();
renderTransactions(transactionsElement, transactions);
refreshPreview();
