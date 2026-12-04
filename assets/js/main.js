// Toho SC : menu mobile, onglets des tenues, formulaires de démonstration
document.addEventListener("DOMContentLoaded", function () {
  var burger = document.querySelector(".burger");
  var nav = document.querySelector(".nav");
  if (burger && nav) {
    burger.addEventListener("click", function () {
      var ouvert = nav.classList.toggle("ouvert");
      burger.setAttribute("aria-expanded", ouvert ? "true" : "false");
    });
  }

  document.querySelectorAll(".onglets").forEach(function (groupe) {
    var boutons = groupe.querySelectorAll("button");
    boutons.forEach(function (b) {
      b.addEventListener("click", function () {
        boutons.forEach(function (x) {
          x.setAttribute("aria-selected", "false");
          var p = document.getElementById(x.getAttribute("aria-controls"));
          if (p) p.hidden = true;
        });
        b.setAttribute("aria-selected", "true");
        var cible = document.getElementById(b.getAttribute("aria-controls"));
        if (cible) cible.hidden = false;
      });
    });
  });

  // Les formulaires ne sont pas encore reliés à une adresse d'envoi.
  document.querySelectorAll("form[data-demo]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var m = f.querySelector(".message-form");
      if (m) m.classList.add("visible");
    });
  });
});
