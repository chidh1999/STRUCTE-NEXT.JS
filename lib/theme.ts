export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "structe-theme";

export function isTheme(value: string | null): value is Theme {
  return value === "light" || value === "dark";
}

/** Inline script — chạy trước paint để tránh flash theme. */
export const themeInitScript = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var s=localStorage.getItem(k);var d=s==="dark"||(!s&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.remove("light","dark");r.classList.add(d?"dark":"light");r.style.colorScheme=d?"dark":"light";}catch(e){}})();`;
