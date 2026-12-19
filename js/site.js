(function () {
    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (toggle && nav) {
        toggle.addEventListener("click", function () {
            var open = nav.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        });

        nav.addEventListener("click", function (event) {
            if (event.target.closest("a")) {
                nav.classList.remove("is-open");
                toggle.setAttribute("aria-expanded", "false");
                toggle.setAttribute("aria-label", "Open menu");
            }
        });
    }

    var workBoard = document.getElementById("work-board");
    var workMore = document.getElementById("work-more");
    if (workBoard && workMore) {
        var workCards = workBoard.querySelectorAll(".case");

        function setCollapsedHeight() {
            if (!workBoard.classList.contains("is-collapsed") || workCards.length < 12) return;
            var boardTop = workBoard.getBoundingClientRect().top;
            var tenthBottom = workCards[9].getBoundingClientRect().bottom;
            var peek = workCards[10].getBoundingClientRect().height * 0.28;
            workBoard.style.maxHeight = Math.round(tenthBottom - boardTop + peek) + "px";
            workMore.parentElement.style.height = Math.max(88, Math.round(peek)) + "px";
        }

        function expandWork() {
            workBoard.classList.remove("is-collapsed");
            workBoard.style.maxHeight = "";
            workMore.setAttribute("aria-expanded", "true");
            workCards.forEach(function (card, index) {
                if (index < 10) return;
                card.removeAttribute("aria-hidden");
                card.classList.add("is-in");
                card.querySelectorAll("a").forEach(function (link) {
                    link.removeAttribute("tabindex");
                });
            });
        }

        workCards.forEach(function (card, index) {
            if (index < 10) return;
            card.setAttribute("aria-hidden", "true");
            card.querySelectorAll("a").forEach(function (link) {
                link.setAttribute("tabindex", "-1");
            });
        });

        workMore.addEventListener("click", expandWork);
        setCollapsedHeight();
        window.addEventListener("resize", setCollapsedHeight);
        window.addEventListener("load", setCollapsedHeight);
        workBoard.querySelectorAll("img").forEach(function (img) {
            if (!img.complete) img.addEventListener("load", setCollapsedHeight);
        });
    }

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    document.documentElement.classList.add("motion");

    var revealSelector = [
        ".section h2",
        ".problem li",
        ".proof",
        ".case",
        ".steps li",
        ".studio-band",
        ".close",
        ".cta-box",
        ".doc h1",
        ".prose section",
        ".metric"
    ].join(",");

    var items = document.querySelectorAll(revealSelector);
    items.forEach(function (el, index) {
        el.classList.add("reveal");
        el.style.setProperty("--delay", (index % 4) * 0.07 + "s");
    });

    if ("IntersectionObserver" in window) {
        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                entry.target.classList.add("is-in");
                if (entry.target.classList.contains("metric")) {
                    animateMetric(entry.target.querySelector("b"));
                }
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });

        items.forEach(function (el) {
            observer.observe(el);
        });
    } else {
        items.forEach(function (el) {
            el.classList.add("is-in");
        });
    }

    requestAnimationFrame(function () {
        document.documentElement.classList.add("is-ready");
        var frame = document.querySelector(".portrait-frame");
        if (!frame) return;
        window.setTimeout(function () {
            frame.classList.add("is-float");
        }, 1200);
    });

    function parseCount(value) {
        var cleaned = value.replace(/[^\d.]/g, "");
        if (!cleaned) return null;
        return {
            number: Number(cleaned),
            decimals: cleaned.indexOf(".") >= 0 ? cleaned.split(".")[1].length : 0,
            prefix: value.trim().charAt(0) === "$" ? "$" : "",
            suffix: /[^\d.,\s→–-]+$/.test(value.trim()) ? value.trim().replace(/^[\d.,\s$]+/, "") : ""
        };
    }

    function formatCount(value, sample) {
        var rounded = sample.decimals ? value.toFixed(sample.decimals) : Math.round(value).toString();
        var withCommas = rounded.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
        return sample.prefix + withCommas + sample.suffix;
    }

    function animateMetric(node) {
        if (!node || node.dataset.counted) return;
        var original = node.textContent.trim();
        var parts = original.split("→");
        if (parts.length !== 2) return;

        if (/[–-]/.test(parts[1])) return;

        var from = parseCount(parts[0]);
        var to = parseCount(parts[1]);
        if (!from || !to) return;

        node.dataset.counted = "true";
        var start = performance.now();
        var duration = 1100;

        function tick(now) {
            var t = Math.min(1, (now - start) / duration);
            var eased = 1 - Math.pow(1 - t, 3);
            var right = to.number * eased;
            node.textContent = formatCount(from.number, from) + " → " + formatCount(right, to);
            if (t < 1) {
                requestAnimationFrame(tick);
            } else {
                node.textContent = original;
            }
        }

        node.textContent = formatCount(from.number, from) + " → " + formatCount(0, to);
        requestAnimationFrame(tick);
    }
})();
