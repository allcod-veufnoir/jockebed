(function () {
  "use strict";

  var stage = document.getElementById("sceneStage");
  var scenes = Array.prototype.slice.call(document.querySelectorAll(".scene"));
  var marks = Array.prototype.slice.call(document.querySelectorAll(".progress-mark"));
  var topbar = document.querySelector(".topbar");
  var current = 0;
  var revealing = false;

  function loadContent() {
    if (window.fetch) {
      window.fetch("js/content.json", { cache: "no-store" })
        .then(function (response) {
          if (!response.ok) throw new Error("Chargement du contenu impossible");
          return response.json();
        })
        .then(function (content) {
          window.MAKI_CONTENT = content;
        })
        .catch(function () {
          // Le fichier content.js fournit une base locale hors ligne.
        });
    }
  }

  function setProgress(index) {
    marks.forEach(function (mark, i) {
      mark.classList.toggle("active", i === index);
    });
    topbar.classList.toggle("visible", index > 0);
  }

  function goTo(index) {
    if (index < 0 || index >= scenes.length || index === current) return;
    revealing = false;

    var outgoing = scenes[current];
    outgoing.classList.remove("active");
    outgoing.classList.add("exiting");
    window.setTimeout(function () {
      outgoing.classList.remove("exiting");
    }, 850);
    current = index;
    scenes[current].classList.add("active");
    setProgress(index);
    revealScene(index);
  }

  function revealLines(containerId, lines) {
    var container = document.getElementById(containerId);
    if (!container || container.dataset.loaded) return;
    container.dataset.loaded = "true";
    container.innerHTML = "";
    lines.forEach(function (text) {
      var paragraph = document.createElement("p");
      paragraph.textContent = text;
      container.appendChild(paragraph);
    });
  }

  function revealSequential(container, delay) {
    var items = Array.prototype.slice.call(container.querySelectorAll("p, span"));
    var index = 0;
    window.clearTimeout(container._revealTimer);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      items.forEach(function (item) { item.classList.add("visible"); });
      return;
    }

    function showNext() {
      if (index >= items.length) return;
      items[index].classList.add("visible");
      index += 1;
      container._revealTimer = window.setTimeout(showNext, delay);
    }

    showNext();
  }

  function revealScene(index) {
    var content = window.MAKI_CONTENT;
    var target;

    if (index === 1) {
      revealLines("dossierLines", content.dossier);
      target = document.getElementById("dossierLines");
      revealSequential(target, 240);
    } else if (index === 2) {
      revealLines("frontLines", content.front);
      target = document.getElementById("frontLines");
      revealSequential(target, 240);
    } else if (index === 3) {
      revealLines("beautyLines", content.beauty);
      target = document.getElementById("beautyLines");
      revealSequential(target, 240);
    } else if (index === 4) {
      revealLines("confidentialLines", content.confidential);
      target = document.getElementById("confidentialLines");
      target.querySelectorAll("p").forEach(function (item) {
        item.classList.add("visible");
      });
    } else if (index === 5) {
      revealLines("heartLines", content.heart);
      target = document.getElementById("heartLines");
      revealSequential(target, 240);
    } else if (index === 6) {
      revealLines("finalLines", content.final);
      target = document.getElementById("finalLines");
      revealSequential(target, 220);
    }
  }

  window.MAKI_APP = {
    goTo: goTo,
    revealScene: revealScene,
    getCurrent: function () { return current; }
  };

  loadContent();

  stage.addEventListener("click", function (event) {
    var trigger = event.target.closest("[data-next]");
    if (trigger) goTo(Number(trigger.dataset.next));
  });
})();
