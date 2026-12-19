(function () {
  var root = document.querySelector(".reel");
  if (!root) return;

  var stage = root.querySelector(".reel-stage");
  var cards = Array.prototype.slice.call(root.querySelectorAll(".reel-card"));
  var count = root.querySelector(".reel-count b");
  var totalLabel = root.querySelector("[data-reel-total]");
  var tabs = Array.prototype.slice.call(root.querySelectorAll(".reel-tab"));
  var filters = Array.prototype.slice.call(root.querySelectorAll(".reel-filter"));
  var index = 0;
  var niche = "all";
  var listMode = false;
  var dragX = 0;
  var startX = 0;
  var startY = 0;
  var dragging = false;
  var moved = false;
  var axis = null;

  function shownCards() {
    return cards.filter(function (card) {
      return niche === "all" || card.getAttribute("data-niche") === niche;
    });
  }

  function wrap(value) {
    var size = shownCards().length || 1;
    return ((value % size) + size) % size;
  }

  function layout() {
    var sample = shownCards()[0] || cards[0];
    var width = (sample && sample.offsetWidth) || 1;
    var desktop = window.innerWidth >= 720;
    var spread = desktop ? 0.58 : 0.62;
    var step = width * spread;
    return {
      step: step,
      desktop: desktop,
      anchor: 0
    };
  }

  function place(i, box, size) {
    var shift = box.step ? -dragX / box.step : 0;
    var raw = i - index - shift;
    raw -= size * Math.round(raw / size);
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
    render();
  }

  function syncFilter() {
    var shown = shownCards();
    cards.forEach(function (card) {
      var on = shown.indexOf(card) !== -1;
      card.classList.toggle("is-filtered-out", !on);
      if (!on) card.setAttribute("aria-hidden", "true");
    });
    return shown;
  }

  function render() {
    var shown = syncFilter();
    var size = shown.length;
    if (totalLabel) totalLabel.textContent = String(size).padStart(2, "0");
    if (!size) {
      if (count) count.textContent = "00";
      return;
    }
    if (index >= size) index = 0;
    if (listMode) return;
    var box = layout();
    shown.forEach(function (card, i) {
      var spot = place(i, box, size);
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
  }

  function setNiche(next) {
    niche = next;
    index = 0;
    dragX = 0;
    filters.forEach(function (button) {
      var on = button.getAttribute("data-niche") === next;
      button.classList.toggle("is-active", on);
      button.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (listMode) clearCarousel();
    render();
  }

  function go(next) {
    index = wrap(next);
    dragX = 0;
    render();
  }

  cards.forEach(function (card) {
    card.addEventListener("click", function (event) {
      if (event.target.closest("a")) return;
      if (moved) {
        event.preventDefault();
        return;
      }
      var next = shownCards().indexOf(card);
      if (!listMode && next !== -1 && next !== index) {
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

  filters.forEach(function (button) {
    button.addEventListener("click", function () {
      setNiche(button.getAttribute("data-niche"));
    });
  });

  window.addEventListener("resize", render);
  render();
})();
