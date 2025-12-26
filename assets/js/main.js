(function () {
  const path = (window.location.pathname.split("/").pop() || "index.html").toLowerCase();
  document.querySelectorAll('header a[href]').forEach(a => {
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (!href || href.startsWith("http")) return;
    if (href === path) {
      a.classList.add("text-primary");
      a.classList.remove("text-gray-700");
    }
  });
})();
