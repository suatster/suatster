(function () {
  var html = document.documentElement;
  var btn = document.getElementById("toggle");
  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  function set(lang) {
    html.className = "lang-" + lang;
    html.lang = lang;
    btn.textContent = lang === "en" ? "Türkçe" : "English";
    try { localStorage.setItem("lang", lang); } catch (e) {}
  }
  set(saved === "tr" ? "tr" : "en");
  btn.addEventListener("click", function () {
    set(html.className.indexOf("lang-en") !== -1 ? "tr" : "en");
  });
})();

(function () {
  var html = document.documentElement;
  var btn = document.getElementById("theme");
  var dark = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
  function current() {
    var t = html.getAttribute("data-mode");
    if (t) return t;
    return dark && dark.matches ? "dark" : "light";
  }
  function label() {
    var isDark = current() === "dark";
    btn.querySelector(".en").textContent = isDark ? "Light" : "Dark";
    btn.querySelector(".tr").textContent = isDark ? "Açık" : "Koyu";
  }
  btn.addEventListener("click", function () {
    var next = current() === "dark" ? "light" : "dark";
    html.setAttribute("data-mode", next);
    try { localStorage.setItem("theme", next); } catch (e) {}
    label();
  });
  label();
})();
