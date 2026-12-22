export type Theme = "light" | "dark";

export const THEME_STORAGE_KEY = "ithing-theme";

/** Runs in <head> before first paint, so a saved dark theme never flashes light. */
export const themeInitScript = `try{if(localStorage.getItem("${THEME_STORAGE_KEY}")==="dark")document.documentElement.classList.add("dark")}catch(e){}`;
