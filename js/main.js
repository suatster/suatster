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
