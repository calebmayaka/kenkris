// Mobile menu, quote-form helpers and form error focus. The site works without this script.
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    }
    toggle.addEventListener("click", function () {
      setOpen(!nav.classList.contains("is-open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setOpen(false);
    });
  }

  // "Get a quote" links on service cards etc. pre-select the service in the form.
  var serviceSelect = document.getElementById("id_service");
  document.addEventListener("click", function (e) {
    var link = e.target.closest("[data-service]");
    if (link && serviceSelect) serviceSelect.value = link.getAttribute("data-service");
  });

  // Hide the phone quick-contact bar while typing, so it never covers the form above the keyboard.
  var fields = "input, textarea, select";
  document.addEventListener("focusin", function (e) {
    if (e.target.matches && e.target.matches(fields)) document.body.classList.add("is-typing");
  });
  document.addEventListener("focusout", function (e) {
    if (e.target.matches && e.target.matches(fields)) document.body.classList.remove("is-typing");
  });

  // After a failed submit the page reloads at the top; bring the form back into view.
  var firstError = document.querySelector(".has-error input, .has-error textarea, .has-error select");
  if (firstError) {
    document.getElementById("quote").scrollIntoView();
    firstError.focus({ preventScroll: true });
  }
})();
