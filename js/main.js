// main.js — comportamento comum a todas as páginas
document.addEventListener("DOMContentLoaded", function () {
  // Menu mobile
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });
  }

  // Scanner interativo (elemento de assinatura da página inicial)
  var markers = document.querySelectorAll(".marker");
  var caption = document.getElementById("scanner-caption");
  if (markers.length && caption) {
    var defaultText = caption.getAttribute("data-default") || caption.innerHTML;

    markers.forEach(function (marker) {
      function activate() {
        markers.forEach(function (m) { m.classList.remove("active"); });
        marker.classList.add("active");
        var label = marker.getAttribute("data-label") || "";
        var desc = marker.getAttribute("data-desc") || "";
        caption.innerHTML = "<b>" + label + ".</b> " + desc;
      }
      marker.addEventListener("mouseenter", activate);
      marker.addEventListener("focus", activate);
      marker.addEventListener("click", activate);
    });

    var frame = document.querySelector(".scanner-frame");
    if (frame) {
      frame.addEventListener("mouseleave", function () {
        markers.forEach(function (m) { m.classList.remove("active"); });
        caption.innerHTML = defaultText;
      });
    }
  }
});
