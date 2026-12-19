(function () {
    "use strict";

    var header = document.getElementById("site-header");
    var nav = document.getElementById("site-nav");
    var toggle = document.querySelector(".nav-toggle");
    var backTop = document.getElementById("back-top");
    var progress = document.getElementById("scroll-progress");
    var filterBtns = document.querySelectorAll(".filter-btn");
    var workItems = document.querySelectorAll(".work-item");
    var workBlocks = document.querySelectorAll(".work-block");
    var navLinks = document.querySelectorAll(".site-nav a");
    var root = document.documentElement;
    var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (!root.classList.contains("intro-done")) {
        root.classList.add("intro-play");
        try {
            sessionStorage.setItem("roman-intro", "1");
        } catch (error) {}
    }

    function onScroll() {
        var y = window.scrollY || window.pageYOffset;
        var max = document.documentElement.scrollHeight - window.innerHeight;

        if (header) {
            header.classList.toggle("is-scrolled", y > 40);
        }

        if (backTop) {
            backTop.classList.toggle("is-visible", y > 400);
        }

        if (progress) {
            var ratio = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0;
            progress.style.transform = "scaleX(" + ratio + ")";
        }
    }

    function closeNav() {
        if (!nav || !toggle) return;
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        document.body.style.overflow = "";
        document.body.classList.remove("nav-open");
    }

    function openNav() {
        if (!nav || !toggle) return;
        nav.classList.add("is-open");
        toggle.setAttribute("aria-expanded", "true");
        toggle.setAttribute("aria-label", "Close menu");
        document.body.style.overflow = "hidden";
        document.body.classList.add("nav-open");
    }

    if (toggle && nav) {
        toggle.addEventListener("click", function () {
            if (nav.classList.contains("is-open")) {
                closeNav();
            } else {
                openNav();
            }
        });
    }

    navLinks.forEach(function (link) {
        link.addEventListener("click", closeNav);
    });

    function syncWorkBlocks() {
        workBlocks.forEach(function (block) {
            var visible = block.querySelector(".work-item:not(.is-hidden)");
            block.classList.toggle("is-empty", !visible);
        });
    }

    filterBtns.forEach(function (btn) {
        btn.addEventListener("click", function () {
            var filter = btn.getAttribute("data-filter");

            filterBtns.forEach(function (item) {
                item.classList.remove("is-active");
            });
            btn.classList.add("is-active");

            workItems.forEach(function (item) {
                var cats = (item.getAttribute("data-category") || "").split(/\s+/);
                var show = filter === "*" || cats.indexOf(filter) !== -1;
                item.classList.toggle("is-hidden", !show);
            });

            syncWorkBlocks();
        });
    });

    if ("IntersectionObserver" in window) {
        var revealObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-inview");
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
        );

        document.querySelectorAll(".reveal").forEach(function (el) {
            revealObserver.observe(el);
        });
    } else {
        document.querySelectorAll(".reveal").forEach(function (el) {
            el.classList.add("is-inview");
        });
    }

    function formatCount(value, format) {
        if (format === "comma") {
            return value.toLocaleString("en-US");
        }
        return String(value);
    }

    function runCount(el) {
        var target = Number(el.getAttribute("data-count"));
        var format = el.getAttribute("data-format");
        var finalText = formatCount(target, format);

        if (reduceMotion || !target) {
            el.textContent = finalText;
            return;
        }

        var start = null;
        var duration = 1400;

        function frame(now) {
            if (start === null) start = now;
            var progressRatio = Math.min(1, (now - start) / duration);
            var eased = 1 - Math.pow(1 - progressRatio, 3);
            el.textContent = formatCount(Math.round(target * eased), format);
            if (progressRatio < 1) {
                window.requestAnimationFrame(frame);
            } else {
                el.textContent = finalText;
            }
        }

        el.textContent = formatCount(0, format);
        window.requestAnimationFrame(frame);
    }

    var counters = document.querySelectorAll("[data-count]");
    if (counters.length && "IntersectionObserver" in window && !reduceMotion) {
        var countObserver = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (!entry.isIntersecting) return;
                    runCount(entry.target);
                    countObserver.unobserve(entry.target);
                });
            },
            { threshold: 0.4 }
        );
        counters.forEach(function (el) {
            countObserver.observe(el);
        });
    }

    var hero = document.querySelector(".hero");
    var spot = document.getElementById("hero-spot");

    if (hero && finePointer && !reduceMotion) {
        hero.addEventListener("pointermove", function (event) {
            var rect = hero.getBoundingClientRect();
            if (spot) {
                spot.style.left = (event.clientX - rect.left) + "px";
                spot.style.top = (event.clientY - rect.top) + "px";
            }
        });

        document.querySelectorAll(".btn").forEach(function (btn) {
            btn.addEventListener("pointermove", function (event) {
                var rect = btn.getBoundingClientRect();
                var x = (event.clientX - (rect.left + rect.width / 2)) * 0.25;
                var y = (event.clientY - (rect.top + rect.height / 2)) * 0.35;
                btn.style.transform = "translate(" + x.toFixed(1) + "px, " + y.toFixed(1) + "px)";
            });
            btn.addEventListener("pointerleave", function () {
                btn.style.transform = "";
            });
        });
    }

    var dialog = document.getElementById("case-dialog");
    var caseKicker = document.getElementById("case-kicker");
    var caseTitle = document.getElementById("case-title");
    var caseMeta = document.getElementById("case-meta");
    var caseMetrics = document.getElementById("case-metrics");
    var casePoints = document.getElementById("case-points");
    var caseLink = document.getElementById("case-link");
    var casePage = document.getElementById("case-page");

    var cases = {
        evamats: {
            kicker: "Custom theme · configurator · search",
            title: "Evamats",
            meta: "Poland · EVA car mats",
            points: [
                "The buyer picks car model, mat type, color, and edging, and sees the result before adding to cart.",
                "No app could handle the option logic, so the configurator lives in the theme.",
                "The same configurator runs on Carvion across six EU markets."
            ],
            href: "https://evamats.pl/",
            page: "/work/evamats/"
        },
        carvion: {
            kicker: "Custom theme · configurator · search",
            title: "Carvion Auto",
            meta: "EU · EVA car mats",
            points: [
                "New theme from a Figma design, with the configurator and search by car model.",
                "One store on Shopify Markets, a domain per country: .de, .cz, .it, .es, .fr, .lv."
            ],
            href: "https://carvionauto.cz/",
            page: "/work/carvion-auto/"
        },
        vector: {
            kicker: "From scratch · SEO",
            title: "Vector Ebike",
            meta: "Germany · e-bikes",
            metrics: [
                { value: "50 → 1,050", label: "clicks / month" },
                { value: "1,000 → 35,000", label: "impressions / month" }
            ],
            points: [
                "Built the store from scratch and set the structure.",
                "JSON-LD, and a meta title and description on every product.",
                "E-bike articles I drafted. The client checked the facts.",
                "Google Search Console, Nov 2025 → Oct 2026."
            ],
            href: "https://vectorebike.com/",
            page: "/work/vector-ebike/"
        },
        udc: {
            kicker: "From scratch · fitment search · B2B",
            title: "UDC Parts",
            meta: "USA · garden and small-engine parts",
            points: [
                "Store from scratch, with search by part brand and model.",
                "SEO tasks from the client's specialist: JSON-LD, redirects, and meta templates.",
                "The font was slowing LCP, so I removed unused Cyrillic: 120 KB → 35 KB. Below-the-fold images are lazy-loaded; the hero loads immediately.",
                "Homepage CSS and JS are one bundle, product CSS and JS another, and a shared file loads on both.",
                "Moved B2B from the BSS app to Shopify B2B."
            ],
            href: "https://udcparts.com/",
            page: "/work/udc-parts/"
        },
        alia: {
            kicker: "Migration · customizer · apps",
            title: "Alia Lingerie",
            meta: "Poland · lingerie",
            points: [
                "WooCommerce to Shopify on a free theme. Moved orders, customers, and products.",
                "Product customizer built from scratch.",
                "A small app updates prices in bulk, in one click.",
                "A Telegram bot tracks new orders and callback requests, and changes internal order statuses."
            ],
            href: "https://alialingerie.pl/",
            page: "/work/alia-lingerie/"
        },
        clixo: {
            kicker: "From scratch · Figma · team",
            title: "Clixo",
            meta: "USA · magnetic play system",
            points: [
                "Store from scratch from a Figma design.",
                "Worked with the project manager, the designer, and a second developer."
            ],
            href: "https://clixo.com/",
            page: "/work/clixo/"
        },
        gloves: {
            kicker: "Redesign · Figma · subscriptions",
            title: "Gloves in a Bottle",
            meta: "United States · shielding lotion",
            points: [
                "Redesign of the live store from a Figma design.",
                "Subscriptions through an app."
            ],
            href: "https://www.glovesinabottle.com/",
            page: "/work/gloves-in-a-bottle/"
        },
        lila: {
            kicker: "Free theme · custom design · subscriptions",
            title: "The Lila Code",
            meta: "USA · artist's site",
            points: [
                "An artist's site on a free theme.",
                "Design from the client's references, plus subscriptions."
            ],
            href: "https://thelilacode.com/",
            page: "/work/the-lila-code/"
        }
    };

    function fillCase(data) {
        caseKicker.textContent = data.kicker;
        caseTitle.textContent = data.title;
        caseMeta.textContent = data.meta;
        caseLink.href = data.href;
        casePage.hidden = !data.page;
        if (data.page) casePage.href = data.page;

        caseMetrics.replaceChildren();
        if (data.metrics && data.metrics.length) {
            data.metrics.forEach(function (metric) {
                var item = document.createElement("p");
                var value = document.createElement("b");
                var label = document.createElement("span");
                value.textContent = metric.value;
                label.textContent = metric.label;
                item.append(value, label);
                caseMetrics.appendChild(item);
            });
            caseMetrics.hidden = false;
        } else {
            caseMetrics.hidden = true;
        }

        casePoints.replaceChildren();
        data.points.forEach(function (point) {
            var item = document.createElement("li");
            item.textContent = point;
            casePoints.appendChild(item);
        });
    }

    function openCase(id) {
        var data = cases[id];
        if (!data || !dialog) return;
        fillCase(data);
        if (!dialog.open) {
            dialog.showModal();
        }
        document.body.classList.add("case-open");
    }

    window.openCase = openCase;

    document.querySelectorAll("[data-case]").forEach(function (btn) {
        if (btn.classList.contains("reel-card")) return;
        btn.addEventListener("click", function () {
            openCase(btn.getAttribute("data-case"));
        });
    });

    if (dialog) {
        dialog.addEventListener("click", function (event) {
            if (event.target === dialog) {
                dialog.close();
            }
        });

        dialog.querySelectorAll("[data-case-close]").forEach(function (btn) {
            btn.addEventListener("click", function () {
                dialog.close();
            });
        });

        dialog.addEventListener("close", function () {
            document.body.classList.remove("case-open");
        });
    }

    var mobileDock = document.getElementById("mobile-dock");
    var heroCta = document.querySelector(".hero .btn-primary");

    if (mobileDock && heroCta && "IntersectionObserver" in window) {
        var stickyObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                mobileDock.classList.toggle("is-away", entry.isIntersecting);
            });
        });
        stickyObserver.observe(heroCta);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
})();
