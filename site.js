(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".site-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();

// Amazon buttons: links come from js/store-links.js (one place to update).
(function () {
  var s = window.CC_STORE || {};
  document.querySelectorAll(".store-link").forEach(function (a) {
    var key = a.getAttribute("data-store");
    var url = s[key] || s.series;
    if (!url) return;
    a.href = url;
    a.textContent = s.preorder && s.preorder[key] ? "Pre-order on Amazon" : "Get the books on Amazon";
    a.classList.add("live");
  });
})();
