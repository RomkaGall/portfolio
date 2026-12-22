(function () {
    var emailAddress = "romangalanuk@gmail.com";

    function copyText(value) {
        if (navigator.clipboard && navigator.clipboard.writeText) {
            return navigator.clipboard.writeText(value);
        }
        return new Promise(function (resolve, reject) {
            var area = document.createElement("textarea");
            area.value = value;
            area.setAttribute("readonly", "");
            area.style.position = "fixed";
            area.style.left = "-9999px";
            document.body.appendChild(area);
            area.select();
            try {
                document.execCommand("copy") ? resolve() : reject();
            } catch (error) {
                reject(error);
            }
            document.body.removeChild(area);
        });
    }

    var uk = document.documentElement.lang === "uk";
    var copy = {
        copied: uk ? "Скопійовано" : "Copied",
        sending: uk ? "Надсилаю…" : "Sending…",
        sent: uk ? "Надіслано. Відповім протягом 24 годин." : "Sent. I’ll reply within 24 hours.",
        failed: uk ? "Форма не пішла. Напишіть на " : "The form did not send. Write to ",
        notLive: uk ? "Ще не запущено" : "Not live yet",
        studioSubject: uk ? "Бриф від студії" : "Studio brief",
        storeSubject: uk ? "Запит на розбір магазину" : "Store analysis request",
        openMenu: uk ? "Відкрити меню" : "Open menu",
        closeMenu: uk ? "Закрити меню" : "Close menu"
    };

    document.querySelectorAll(".email-copy").forEach(function (button) {
        button.addEventListener("click", function () {
            copyText(emailAddress).then(function () {
                var original = button.getAttribute("data-label") || button.textContent;
                button.setAttribute("data-label", original);
                button.textContent = copy.copied;
                window.setTimeout(function () {
                    button.textContent = original;
                }, 1600);
            });
        });
    });

    document.querySelectorAll(".contact-form").forEach(function (form) {
        var status = form.querySelector(".form-status");
        var button = form.querySelector('button[type="submit"]');

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            var store = form.store ? form.store.value.trim() : "";
            var email = form.email.value.trim();
            var change = form.change.value.trim();
            var storeOptional = form.hasAttribute("data-optional-store");
            if ((!store && !storeOptional) || !email || !change) {
                form.reportValidity();
                return;
            }
            if (store && !/^https?:\/\//i.test(store)) store = "https://" + store;
            if (!store) store = copy.notLive;

            status.hidden = false;
            status.classList.remove("is-error");
            status.textContent = copy.sending;
            button.disabled = true;

            fetch("https://formspree.io/f/mdezwnko", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify({
                    store: store,
                    email: email,
                    change: change,
                    _replyto: email,
                    _subject: (form.hasAttribute("data-optional-store") ? copy.studioSubject : copy.storeSubject) + (uk ? " (UK)" : " (EN)"),
                    _gotcha: form._gotcha ? form._gotcha.value : ""
                })
            }).then(function (response) {
                return response.json().then(function (data) {
                    return { ok: response.ok, data: data };
                });
            }).then(function (result) {
                var success = result.ok && result.data && result.data.ok !== false && !result.data.error;
                if (!success) {
                    throw new Error("send failed");
                }
                form.reset();
                status.textContent = copy.sent;
            }).catch(function () {
                status.classList.add("is-error");
                status.textContent = copy.failed + emailAddress + ".";
            }).then(function () {
                button.disabled = false;
            });
        });
    });

    var toggle = document.querySelector(".nav-toggle");
    var nav = document.getElementById("site-nav");
    if (toggle && nav) {
        toggle.addEventListener("click", function () {
            var open = nav.classList.toggle("is-open");
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            toggle.setAttribute("aria-label", open ? copy.closeMenu : copy.openMenu);
        });

        nav.addEventListener("click", function (event) {
            if (event.target.closest("a")) {
                nav.classList.remove("is-open");
                toggle.setAttribute("aria-expanded", "false");
                toggle.setAttribute("aria-label", copy.openMenu);
            }
        });
    }

    var workBoard = document.getElementById("work-board");
    var workMore = document.getElementById("work-more");
    if (workBoard && workMore) {
        var workCards = workBoard.querySelectorAll(".case");

        function setCollapsedHeight() {
            if (!workBoard.classList.contains("is-collapsed") || workCards.length < 12) return;
            workBoard.scrollTop = 0;
            var peek = workCards[10].offsetHeight * 0.28;
            workBoard.style.maxHeight = Math.round(workCards[9].offsetTop + workCards[9].offsetHeight + peek) + "px";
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
        ".quote",
        ".faq details",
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
