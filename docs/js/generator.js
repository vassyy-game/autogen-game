import { COUNTRIES } from "./config.js";

function randomDigits(length) {
  return Array.from(
    { length },
    () => Math.floor(Math.random() * 10)
  ).join("");
}

export function assessRarity(digits) {
  if (/(\d)\1{4,}/.test(digits)) return "legendary";

  if (
    /(\d)\1{3,}/.test(digits) ||
    /0123|1234|2345|3456|4567|5678|6789|9876|8765|7654|6543|5432|4321|3210/.test(digits)
  ) return "epic";

  if (
    /(\d)\1{2,}/.test(digits) ||
    /(\d)(\d)\2\1/.test(digits) ||
    /012|123|234|345|456|567|678|789|987|876|765|654|543|432|321|210/.test(digits)
  ) return "rare";

  if (/(\d)\1/.test(digits)) return "uncommon";

  return "common";
}

export function generateNumber(countryCode) {
  const country = COUNTRIES[countryCode];

  if (!country) {
    throw new Error("Неизвестная страна");
  }

  const prefix = country.prefixes[
    Math.floor(Math.random() * country.prefixes.length)
  ];

  const tail = randomDigits(7);
  const digits = prefix + tail;

  let formatted;

  if (countryCode === "BY") {
    formatted = `${country.code} ${prefix} ${tail.slice(0, 2)}-${tail.slice(2, 4)}-${tail.slice(4)}`;
  } else if (countryCode === "UA") {
    formatted = `${country.code} ${prefix} ${tail.slice(0, 3)}-${tail.slice(3, 5)}-${tail.slice(5)}`;
  } else {
    formatted = `${country.code} ${prefix} ${tail.slice(0, 3)}-${tail.slice(3, 5)}-${tail.slice(5)}`;
  }

  return {
    id: crypto.randomUUID(),
    country: countryCode,
    formatted,
    rarity: assessRarity(digits),
    createdAt: Date.now()
  };
}
