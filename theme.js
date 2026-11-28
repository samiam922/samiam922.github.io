(() => {
  const root = document.documentElement;
  const preference = window.matchMedia("(prefers-color-scheme: dark)");
  const storageKey = "samuel-wong-theme";
  let selectedTheme = null;

  try {
    const savedTheme = window.localStorage.getItem(storageKey);
    if (savedTheme === "light" || savedTheme === "dark") selectedTheme = savedTheme;
  } catch {
    // The system preference still works when storage is unavailable.
  }

  function applyTheme() {
    const theme = selectedTheme ?? (preference.matches ? "dark" : "light");
    root.dataset.theme = theme;
    return theme;
  }

  // Set the initial theme before the stylesheet loads.
  applyTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme-toggle");
    if (!button) return;

    function update() {
      const dark = applyTheme() === "dark";
      button.setAttribute("aria-pressed", String(dark));
      button.title = dark ? "Switch to light mode" : "Switch to dark mode";
    }

    button.addEventListener("click", () => {
      selectedTheme = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(storageKey, selectedTheme);
      } catch {
        // Apply the selection for this page when storage is unavailable.
      }
      update();
    });

    preference.addEventListener("change", update);
    update();
    button.hidden = false;
  }, { once: true });
})();
