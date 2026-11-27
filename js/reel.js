(function () {
  var root = document.querySelector(".reel");
  if (!root) return;

  var stage = root.querySelector(".reel-stage");
  var cards = Array.prototype.slice.call(root.querySelectorAll(".reel-card"));
  var count = root.querySelector(".reel-count b");
  var totalLabel = root.querySelector("[data-reel-total]");
  var total = cards.length;
  var tabs = Array.prototype.slice.call(root.querySelectorAll(".reel-tab"));
  var index = 0;
  var listMode = false;
  var dragX = 0;
  var startX = 0;
  var startY = 0;
  var dragging = false;
  var moved = false;
  var axis = null;

  function wrap(value) {
    return (value + total) % total;
  }

  function layout() {
    var width = (cards[0] && cards[0].offsetWidth) || 1;
    var desktop = window.innerWidth >= 720;
    var spread = desktop ? 0.58 : 0.62;
    var step = width * spread;
    return {
      step: step,
      desktop: desktop,
      anchor: 0
    };
  }

  function place(i, box) {
    var shift = box.step ? -dragX / box.step : 0;
    var raw = i - index - shift;
    raw -= total * Math.round(raw / total);
    return { d: raw, x: raw * box.step + box.anchor };
  }

  function clearCarousel() {
    cards.forEach(function (card) {
      card.style.transform = "";
      card.style.opacity = "";
      card.style.zIndex = "";
      card.style.pointerEvents = "";
      card.classList.remove("is-active", "is-side");
      card.removeAttribute("aria-hidden");
    });
  }

  function setView(view) {
    listMode = view === "list";
    root.classList.toggle("is-list", listMode);
    root.setAttribute("aria-roledescription", listMode ? "list" : "carousel");
    if (stage) {
      stage.setAttribute("aria-labelledby", listMode ? "reel-tab-list" : "reel-tab-slider");
    }
    tabs.forEach(function (tab) {
      var on = tab.getAttribute("data-view") === view;
      tab.classList.toggle("is-active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
      tab.tabIndex = on ? 0 : -1;
    });
    if (listMode) clearCarousel();
    else render();
  }

  function render() {
    if (listMode) return;
    var box = layout();
    cards.forEach(function (card, i) {
      var spot = place(i, box);
      var dist = Math.abs(spot.d);
      var scale = Math.max(0.84, 1 - Math.min(dist, 2) * 0.08);
      var minX = box.desktop ? -2.45 * box.step : -1.35 * box.step;
      var maxX = box.desktop ? 2.45 * box.step : 1.35 * box.step;
      var hidden = spot.x < minX || spot.x > maxX;

      card.style.transform = "translateX(" + spot.x + "px) scale(" + scale + ")";
      card.style.opacity = hidden ? "0" : "1";
      card.style.zIndex = String(20 - Math.round(dist));
      card.style.pointerEvents = hidden ? "none" : "auto";
      card.classList.toggle("is-active", dist < 0.5);
      card.classList.toggle("is-side", dist >= 0.5 && !hidden);
      card.setAttribute("aria-hidden", hidden ? "true" : "false");
    });

    if (count) {
      var focus = wrap(index + Math.round(box.step ? -dragX / box.step : 0));
      count.textContent = String(focus + 1).padStart(2, "0");
    }
    if (totalLabel) {
      totalLabel.textContent = String(total).padStart(2, "0");
    }
  }

  function go(next) {
    index = wrap(next);
    dragX = 0;
    render();
  }

  cards.forEach(function (card) {
    card.addEventListener("click", function (event) {
      if (moved) {
        event.preventDefault();
        return;
      }
      var next = Number(card.dataset.index);
      if (!listMode && next !== index) {
        event.preventDefault();
        go(next);
        return;
      }
      if (moved) {
        event.preventDefault();
        return;
      }
      var caseId = card.getAttribute("data-case");
      if (caseId && window.openCase) {
        event.preventDefault();
        window.openCase(caseId);
        return;
      }
      var href = card.getAttribute("data-href");
      if (href) {
        window.open(href, "_blank", "noopener");
      }
    });
  });

  root.querySelectorAll(".reel-arrow").forEach(function (button) {
    button.addEventListener("click", function () {
      go(index + Number(button.dataset.dir));
    });
  });

  stage.addEventListener("dragstart", function (event) {
    event.preventDefault();
  });

  stage.addEventListener("pointerdown", function (event) {
    if (listMode) return;
    if (event.button !== undefined && event.button !== 0) return;
    dragging = true;
    moved = false;
    axis = null;
    dragX = 0;
    startX = event.clientX;
    startY = event.clientY;
  });

  stage.addEventListener("pointermove", function (event) {
    if (!dragging) return;
    var dx = event.clientX - startX;
    var dy = event.clientY - startY;
    if (!axis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      axis = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (axis === "y") {
        dragging = false;
        return;
      }
      stage.setPointerCapture(event.pointerId);
      root.classList.add("is-dragging");
    }
    if (axis !== "x") return;
    dragX = dx;
    if (Math.abs(dragX) > 6) moved = true;
    render();
  });

  function endDrag() {
    if (!dragging) return;
    var step = layout().step || 1;
    var steps = Math.round(-dragX / step);
    dragging = false;
    root.classList.remove("is-dragging");
    if (steps !== 0) go(index + steps);
    else {
      dragX = 0;
      render();
    }
    window.setTimeout(function () {
      moved = false;
    }, 0);
  }

  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  document.addEventListener("keydown", function (event) {
    if (event.target.closest("input, textarea")) return;
    if (listMode) return;
    if (event.key === "ArrowRight") go(index + 1);
    if (event.key === "ArrowLeft") go(index - 1);
  });

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      setView(tab.getAttribute("data-view"));
    });
  });

  window.addEventListener("resize", render);
  render();
})();
