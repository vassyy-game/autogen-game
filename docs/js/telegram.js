const telegram = window.Telegram?.WebApp ?? null;

export function initTelegramApp() {
  if (!telegram) {
    return {
      available: false,
      initData: "",
      user: null
    };
  }

  telegram.ready();
  telegram.expand();

  return {
    available: true,
    initData: telegram.initData || "",
    user: telegram.initDataUnsafe?.user ?? null
  };
}

export function getTelegramInitData() {
  return telegram?.initData || "";
}
