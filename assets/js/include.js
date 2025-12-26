async function includePartials() {
  const nodes = document.querySelectorAll("[data-include]");
  for (const el of nodes) {
    const file = el.getAttribute("data-include");
    if (!file) continue;
    try {
      const res = await fetch(file, { cache: "no-cache" });
      if (!res.ok) throw new Error(`Failed to load ${file}: ${res.status}`);
      el.innerHTML = await res.text();
    } catch (e) {
      console.error(e);
      el.innerHTML = "";
    }
  }
}

window.addEventListener("DOMContentLoaded", includePartials);
