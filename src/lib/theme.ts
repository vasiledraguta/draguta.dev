type Theme = "light" | "dark";

const STORAGE_KEY = "theme";

const isTheme = (value: unknown): value is Theme =>
  value === "light" || value === "dark";

function load(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return isTheme(value) ? value : null;
  } catch {
    return null;
  }
}

function save(theme: Theme | null) {
  try {
    if (theme) localStorage.setItem(STORAGE_KEY, theme);
    else localStorage.removeItem(STORAGE_KEY);
  } catch {
    return;
  }
}

let chosen: Theme | null = null;

const systemQuery = () => window.matchMedia("(prefers-color-scheme: dark)");

const system = (): Theme => (systemQuery().matches ? "dark" : "light");

const current = (): Theme => chosen ?? system();

function apply(root: HTMLElement = document.documentElement) {
  if (chosen) root.dataset.theme = chosen;
  else delete root.dataset.theme;
}

function withoutTransitions(change: () => void) {
  const style = document.createElement("style");
  style.textContent =
    "*,*::before,*::after{transition:none!important;animation:none!important}";
  document.head.appendChild(style);

  change();

  window.getComputedStyle(document.body).getPropertyValue("color");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => style.remove());
  });
}

function label() {
  const next = current() === "dark" ? "light" : "dark";
  for (const button of document.querySelectorAll("[data-theme-toggle]")) {
    button.setAttribute("aria-label", `Switch to ${next} theme`);
  }
}

export function initTheme() {
  if (document.documentElement.dataset.themeReady !== undefined) return;
  document.documentElement.dataset.themeReady = "";

  chosen = load();
  apply();

  document.addEventListener("click", (e) => {
    const target = e.target as Element | null;
    if (!target?.closest("[data-theme-toggle]")) return;

    const next = current() === "dark" ? "light" : "dark";
    chosen = next === system() ? null : next;
    save(chosen);
    withoutTransitions(() => {
      apply();
      label();
    });
  });

  document.addEventListener("astro:before-swap", (e) => {
    apply(e.newDocument.documentElement);
    e.newDocument.documentElement.dataset.themeReady = "";
  });

  document.addEventListener("astro:page-load", label);
  systemQuery().addEventListener("change", () => withoutTransitions(label));

  label();
}
