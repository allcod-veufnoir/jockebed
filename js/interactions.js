(function () {
  "use strict";

  function createLoveAtmosphere() {
    var container = document.getElementById("loveAtmosphere");
    if (!container) return;
    var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    var count = window.matchMedia("(max-width: 600px)").matches ? 11 : 18;
    for (var i = 0; i < count; i += 1) {
      var item = document.createElement("span");
      item.className = "floating-heart";
      item.style.setProperty("--size", (15 + (i % 4) * 6) + "px");
      item.style.left = (4 + ((i * 29) % 92)) + "%";
      item.style.setProperty("--depth", (-40 + (i % 4) * 25) + "px");
      item.style.setProperty("--duration", (15 + (i % 5) * 2) + "s");
      item.style.setProperty("--delay", (-i * 1.8) + "s");
      item.style.setProperty("--opacity", (.18 + (i % 4) * .07).toString());
      var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 100 90");
      svg.setAttribute("aria-hidden", "true");
      var path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M50 86 12 49C-10 26 7 3 28 5c11 1 18 8 22 17C56 13 64 6 75 5c21-2 38 21 13 45Z");
      path.setAttribute("fill", "currentColor");
      path.setAttribute("stroke", "rgba(255,225,232,.62)");
      path.setAttribute("stroke-width", "2");
      svg.appendChild(path);
      item.appendChild(svg);
      container.appendChild(item);
    }
  }

  createLoveAtmosphere();

  var openButton = document.getElementById("openButton");
  if (openButton) {
    openButton.addEventListener("click", function () {
      window.MAKI_APP.goTo(1);
    });
    openButton.addEventListener("keydown", function (event) {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        window.MAKI_APP.goTo(1);
      }
    });
  }

  var intro = document.querySelector(".scene-intro");

  var soundToggle = document.getElementById("soundToggle");
  var audioContext = null;

  function playSoftTone() {
    if (!audioContext) {
      var AudioCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtor) return;
      audioContext = new AudioCtor();
    }
    var now = audioContext.currentTime;
    var oscillator = audioContext.createOscillator();
    var gain = audioContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(110, now);
    oscillator.frequency.exponentialRampToValueAtTime(82, now + .8);
    gain.gain.setValueAtTime(.0001, now);
    gain.gain.exponentialRampToValueAtTime(.035, now + .08);
    gain.gain.exponentialRampToValueAtTime(.0001, now + .9);
    oscillator.connect(gain);
    gain.connect(audioContext.destination);
    oscillator.start(now);
    oscillator.stop(now + .95);
  }

  soundToggle.addEventListener("click", function () {
    var enabled = soundToggle.getAttribute("aria-pressed") !== "true";
    soundToggle.setAttribute("aria-pressed", String(enabled));
    soundToggle.setAttribute("aria-label", enabled ? "Desactiver le son" : "Activer le son");
    if (enabled) playSoftTone();
  });

  document.addEventListener("keydown", function (event) {
    var current = window.MAKI_APP.getCurrent();
    if (event.key === "ArrowRight" && current < 6) window.MAKI_APP.goTo(current + 1);
    if (event.key === "ArrowLeft" && current > 0) window.MAKI_APP.goTo(current - 1);
  });

})();
