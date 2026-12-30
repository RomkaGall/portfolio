(function () {
    var emailAddress = "romangalanuk@gmail.com";
    var pageLang = (document.documentElement.lang || "en").toLowerCase();
    var lang = pageLang === "uk" || pageLang === "de" ? pageLang : "en";

    function track(name, params) {
        if (typeof window.gtag !== "function") return;
        window.gtag("event", name, params || {});
    }

    var copyByLang = {
        "en": {
            "sending": "Sending…",
            "sent": "Sent. I’ll reply within 24 hours.",
            "failed": "The form did not send. Write to ",
            "notLive": "Not live yet",
            "studioSubject": "Studio brief",
            "storeSubject": "Store review request",
            "subjectTag": " (EN)",
            "zoomImage": "Enlarge screenshot",
            "workMenuAll": "All work",
            "openMenu": "Open menu",
            "closeMenu": "Close menu"
        },
        "uk": {
            "sending": "Надсилаю…",
            "sent": "Надіслано. Відповім протягом 24 годин.",
            "failed": "Форма не надіслалась. Напишіть на ",
            "notLive": "Ще не запущено",
            "studioSubject": "Бриф від студії",
            "storeSubject": "Запит на розбір магазину",
            "subjectTag": " (UK)",
            "zoomImage": "Збільшити знімок",
            "workMenuAll": "Усі роботи",
            "openMenu": "Відкрити меню",
            "closeMenu": "Закрити меню"
        },
        "de": {
            "sending": "Sende…",
            "sent": "Gesendet. Ich antworte innerhalb von 24 Stunden.",
            "failed": "Das Formular wurde nicht gesendet. Schreiben Sie an ",
            "notLive": "Noch nicht live",
            "studioSubject": "Studio-Briefing",
            "storeSubject": "Anfrage zum Shop-Check",
            "subjectTag": " (DE)",
            "zoomImage": "Screenshot vergrößern",
            "workMenuAll": "Alle Arbeiten",
            "openMenu": "Menü öffnen",
            "closeMenu": "Menü schließen"
        }
    };
    var copy = copyByLang[lang];

    document.addEventListener("click", function (event) {
        var mailto = event.target.closest('a[href^="mailto:"]');
        if (mailto) {
            track("contact_intent", { method: "mailto", lang: lang });
            return;
        }

        var langLink = event.target.closest(".lang-switch a");
        if (langLink) {
            var to = (langLink.getAttribute("hreflang") || langLink.lang || "").toLowerCase();
            if (to === "en" || to === "uk" || to === "de") {
                try {
                    localStorage.setItem("rg_locale", to);
                } catch (error) {}
                track("lang_switch", { to: to, lang: lang });
            }
            return;
        }

        var caseLink = event.target.closest(".case a");
        if (caseLink) {
            var path = caseLink.pathname || "";
            var match = path.match(/\/work\/([^/]+)/);
            if (match) {
                track("case_open", { case_slug: match[1], lang: lang });
            }
            return;
        }

        var cta = event.target.closest(".nav-cta, .dock .btn, a.btn[href='#contact'], a.btn[href$='/#contact']");
        if (cta) {
            var ctaId = "cta";
            if (cta.classList.contains("nav-cta")) ctaId = "nav";
            else if (cta.closest(".dock")) ctaId = "dock";
            else if (cta.closest(".hero")) ctaId = "hero";
            else ctaId = "btn_contact";
            track("cta_click", { cta_id: ctaId, lang: lang });
        }
    });

    var attributionKeys = [
        "current_page_url",
        "landing_page_url",
        "landing_referrer_host",
        "utm_source",
        "utm_medium",
        "utm_campaign"
    ];

    function clipText(value, max) {
        var text = String(value == null ? "" : value).trim();
        if (!text) return "";
        return text.length > max ? text.slice(0, max) : text;
    }

    function currentPageUrl() {
        return location.origin + location.pathname;
    }

    function referrerHost() {
        if (!document.referrer) return "";
        try {
            return new URL(document.referrer).hostname.toLowerCase();
        } catch (error) {
            return "";
        }
    }

    function isInternalReferrer() {
        var host = referrerHost();
        return !!host && host === location.hostname.toLowerCase();
    }

    function cleanUtm(value) {
        var text = clipText(value, 100);
        if (!text) return "";
        if (!/^[A-Za-z0-9][A-Za-z0-9._~%+\- ]{0,99}$/.test(text)) return "";
        return text;
    }

    function readUtm(params, key) {
        if (!params.has(key)) return "";
        return cleanUtm(params.get(key));
    }

    function collectAttribution() {
        var fields = {
            current_page_url: currentPageUrl(),
            landing_page_url: "",
            landing_referrer_host: "",
            utm_source: "",
            utm_medium: "",
            utm_campaign: ""
        };
        if (lang !== "en") return fields;
        if (isInternalReferrer()) return fields;

        fields.landing_page_url = fields.current_page_url;
        fields.landing_referrer_host = clipText(referrerHost(), 253) || "direct";
        try {
            var params = new URLSearchParams(location.search);
            fields.utm_source = readUtm(params, "utm_source");
            fields.utm_medium = readUtm(params, "utm_medium");
            fields.utm_campaign = readUtm(params, "utm_campaign");
        } catch (error) {}
        return fields;
    }

    function ensureAttributionFields(form) {
        if (lang !== "en") return;
        attributionKeys.forEach(function (name) {
            if (form.querySelector('[name="' + name + '"]')) return;
            var input = document.createElement("input");
            input.type = "hidden";
            input.name = name;
            form.appendChild(input);
        });
    }

    function applyAttribution(form) {
        var fields = collectAttribution();
        if (lang !== "en") return fields;
        ensureAttributionFields(form);
        attributionKeys.forEach(function (name) {
            var input = form.querySelector('[name="' + name + '"]');
            if (input) input.value = fields[name] || "";
        });
        return fields;
    }

    function formName(form) {
        if (form.hasAttribute("data-optional-store")) return "studio";
        var path = stripLocale(location.pathname || "/");
        if (path === "/" || path === "") return "home";
        return "store";
    }

    function formLocation() {
        var path = stripLocale(location.pathname || "/");
        if (path === "/" || path === "") return "homepage";
        if (path === "/services/" || path === "/services") return "services";
        if (path.indexOf("/services/") === 0) return "service";
        if (path === "/studios/" || path === "/studios") return "studios";
        if (path === "/work/" || path === "/work") return "work";
        if (path.indexOf("/work/") === 0) return "case_study";
        if (path === "/notes/" || path === "/notes") return "notes";
        if (path.indexOf("/notes/") === 0) return "note";
        if (path === "/about/" || path === "/about") return "about";
        return "other";
    }

    document.querySelectorAll(".contact-form").forEach(function (form) {
        var status = form.querySelector(".form-status");
        var button = form.querySelector('button[type="submit"]');
        var inFlight = false;
        ensureAttributionFields(form);

        form.addEventListener("submit", function (event) {
            event.preventDefault();
            if (inFlight) return;
            var store = form.store ? form.store.value.trim() : "";
            var email = form.email.value.trim();
            var change = form.change.value.trim();
            var storeOptional = form.hasAttribute("data-optional-store");
            if ((!store && !storeOptional) || !email || !change) {
                form.reportValidity();
                return;
            }
            if (store && !/^https?:\/\//i.test(store) && /^(?:www\.)?[\w.-]+\.[a-z]{2,}(?:[/:?#].*)?$/i.test(store)) store = "https://" + store;
            if (!store) store = copy.notLive;

            var payload = {
                store: store,
                email: email,
                change: change,
                _replyto: email,
                _subject: (storeOptional ? copy.studioSubject : copy.storeSubject) + copy.subjectTag,
                _gotcha: form._gotcha ? form._gotcha.value : ""
            };
            if (lang === "en") {
                var attribution = applyAttribution(form);
                payload.current_page_url = attribution.current_page_url;
                attributionKeys.forEach(function (name) {
                    if (name === "current_page_url") return;
                    if (attribution[name]) payload[name] = attribution[name];
                });
            }

            status.hidden = false;
            status.classList.remove("is-error");
            status.textContent = copy.sending;
            button.disabled = true;
            inFlight = true;
            var leadTracked = false;

            fetch("https://formspree.io/f/mdezwnko", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Accept: "application/json"
                },
                body: JSON.stringify(payload)
            }).then(function (response) {
                return response.json().then(function (data) {
                    return { ok: response.ok, data: data };
                }).catch(function () {
                    return { ok: false, data: null };
                });
            }).then(function (result) {
                var success = result.ok && result.data && result.data.ok !== false && !result.data.error;
                if (!success) {
                    throw new Error("send failed");
                }
                if (!leadTracked) {
                    leadTracked = true;
                    track("generate_lead", {
                        form_type: storeOptional ? "studio" : "store",
                        form_name: formName(form),
                        form_location: formLocation(),
                        lang: lang
                    });
                }
                form.reset();
                status.textContent = copy.sent;
            }).catch(function () {
                status.classList.add("is-error");
                status.textContent = copy.failed + emailAddress + ".";
            }).then(function () {
                inFlight = false;
                button.disabled = false;
            });
        });
    });

    var workMenuCopy = {
        "en": [
            {
                "slug": "evamats",
                "name": "Evamats",
                "text": "Buyers find the car, configure the mat, and see it before the cart.",
                "image": "/images/stores/evamats.webp",
                "alt": "Evamats Shopify storefront homepage"
            },
            {
                "slug": "vector-ebike",
                "name": "Vector Ebike",
                "text": "Store moved to Shopify, catalog structured, search growth.",
                "image": "/images/stores/vector.webp",
                "alt": "Vector Ebike Shopify storefront homepage"
            },
            {
                "slug": "udc-parts",
                "name": "UDC Parts",
                "text": "Complete store from Figma. Buyers find a part by brand and model.",
                "image": "/images/stores/udc.webp",
                "alt": "UDC Parts Shopify storefront homepage"
            },
            {
                "slug": "carvion-auto",
                "name": "Carvion Auto",
                "text": "New storefront, configurator, and six EU markets.",
                "image": "/images/stores/carvion.webp",
                "alt": "Carvion Auto Shopify storefront homepage"
            }
        ],
        "uk": [
            {
                "slug": "evamats",
                "name": "Evamats",
                "text": "Покупець знаходить авто, збирає килимок і бачить його до кошика.",
                "image": "/images/stores/evamats.webp",
                "alt": "Головна вітрини Evamats на Shopify"
            },
            {
                "slug": "vector-ebike",
                "name": "Vector Ebike",
                "text": "Магазин переїхав на Shopify, каталог зібрано, пошук виріс.",
                "image": "/images/stores/vector.webp",
                "alt": "Головна вітрини Vector Ebike на Shopify"
            },
            {
                "slug": "udc-parts",
                "name": "UDC Parts",
                "text": "Повний магазин з Figma. Покупець знаходить деталь за брендом і моделлю.",
                "image": "/images/stores/udc.webp",
                "alt": "Головна вітрини UDC Parts на Shopify"
            },
            {
                "slug": "carvion-auto",
                "name": "Carvion Auto",
                "text": "Нова вітрина, конфігуратор і шість ринків ЄС.",
                "image": "/images/stores/carvion.webp",
                "alt": "Головна вітрини Carvion Auto на Shopify"
            }
        ],
        "de": [
            {
                "slug": "evamats",
                "name": "Evamats",
                "text": "Käufer finden das Auto, konfigurieren die Matte und sehen sie vor dem Warenkorb.",
                "image": "/images/stores/evamats.webp",
                "alt": "Evamats Shopify-Storefront-Startseite"
            },
            {
                "slug": "vector-ebike",
                "name": "Vector Ebike",
                "text": "Shop auf Shopify umgezogen, Katalog strukturiert, Suche gewachsen.",
                "image": "/images/stores/vector.webp",
                "alt": "Vector Ebike Shopify-Storefront-Startseite"
            },
            {
                "slug": "udc-parts",
                "name": "UDC Parts",
                "text": "Kompletter Shop aus Figma. Käufer finden ein Teil nach Marke und Modell.",
                "image": "/images/stores/udc.webp",
                "alt": "UDC Parts Shopify-Storefront-Startseite"
            },
            {
                "slug": "carvion-auto",
                "name": "Carvion Auto",
                "text": "Neue Storefront, Konfigurator und sechs EU-Märkte.",
                "image": "/images/stores/carvion.webp",
                "alt": "Carvion Auto Shopify-Storefront-Startseite"
            }
        ]
    };

    (function initWorkMenu() {
        var workLink = document.querySelector('.site-nav > ul > li > a[href$="/work/"]');
        if (!workLink) return;
        var item = workLink.parentElement;
        var prefix = lang === "en" ? "" : "/" + lang;
        var menu = document.createElement("div");
        menu.className = "work-menu";
        menu.id = "work-menu";
        workMenuCopy[lang].forEach(function (card) {
            var link = document.createElement("a");
            link.href = prefix + "/work/" + card.slug + "/";
            var imageBase = card.image.replace(/\.webp$/, "");
            link.innerHTML = '<picture><source type="image/avif" srcset="' + imageBase + '-480.avif"><source type="image/webp" srcset="' + imageBase + '-480.webp"><img src="' + imageBase + '-480.webp" width="480" height="300" alt="" loading="lazy" decoding="async"></picture><strong></strong><span></span>';
            link.querySelector("strong").textContent = card.name;
            link.querySelector("span").textContent = card.text;
            link.setAttribute("aria-label", card.name + ". " + card.text);
            menu.appendChild(link);
        });
        var allLink = document.createElement("a");
        allLink.className = "work-menu-all";
        allLink.href = prefix + "/work/";
        allLink.textContent = copy.workMenuAll;
        menu.appendChild(allLink);
        item.classList.add("nav-work");
        item.appendChild(menu);
        workLink.setAttribute("aria-haspopup", "true");
        workLink.setAttribute("aria-controls", "work-menu");
        workLink.setAttribute("aria-expanded", "false");

        var closeTimer = 0;
        function setOpen(open) {
            item.classList.toggle("is-open", open);
            workLink.setAttribute("aria-expanded", open ? "true" : "false");
        }
        function openMenu() {
            window.clearTimeout(closeTimer);
            setOpen(true);
        }
        function closeMenuSoon() {
            window.clearTimeout(closeTimer);
            closeTimer = window.setTimeout(function () {
                if (!item.matches(":hover") && !item.contains(document.activeElement)) setOpen(false);
            }, 140);
        }
        item.addEventListener("mouseenter", openMenu);
        item.addEventListener("mouseleave", closeMenuSoon);
        item.addEventListener("focusin", openMenu);
        item.addEventListener("focusout", closeMenuSoon);
        item.addEventListener("keydown", function (event) {
            if (event.key === "Escape") {
                setOpen(false);
                workLink.focus();
            }
        });
    })();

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
            track("show_more_work", { lang: lang });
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

    var sectionNodes = document.querySelectorAll("main .section[id]");
    if (sectionNodes.length && "IntersectionObserver" in window) {
        var seenKey = "ga_sections_" + location.pathname;
        var seen = {};
        try {
            seen = JSON.parse(sessionStorage.getItem(seenKey) || "{}") || {};
        } catch (error) {
            seen = {};
        }

        var sectionObserver = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (!entry.isIntersecting) return;
                var sectionId = entry.target.id;
                if (!sectionId || seen[sectionId]) return;
                seen[sectionId] = 1;
                try {
                    sessionStorage.setItem(seenKey, JSON.stringify(seen));
                } catch (error) {}
                track("section_view", { section_id: sectionId, lang: lang });
                sectionObserver.unobserve(entry.target);
            });
        }, { threshold: 0.35, rootMargin: "0px 0px -10% 0px" });

        sectionNodes.forEach(function (section) {
            if (seen[section.id]) return;
            sectionObserver.observe(section);
        });
    }

    function saveLocale(choice) {
        try {
            localStorage.setItem("rg_locale", choice);
        } catch (error) {}
    }

    function readLocale() {
        try {
            return localStorage.getItem("rg_locale") || "";
        } catch (error) {
            return "";
        }
    }

    function stripLocale(path) {
        if (path === "/uk" || path === "/uk/" || path === "/de" || path === "/de/") return "/";
        if (path.indexOf("/uk/") === 0 || path.indexOf("/de/") === 0) return path.slice(3);
        return path;
    }

    function localePath(target) {
        var path = stripLocale(location.pathname || "/");
        var suffix = location.search + location.hash;
        if (target === "en") return path + suffix;
        if (path === "/404.html") return "/" + target + "/404.html" + suffix;
        if (path === "/") return "/" + target + "/" + suffix;
        return "/" + target + path + suffix;
    }

    function isBot() {
        return /bot|crawl|spider|slurp|bingpreview|facebookexternalhit/i.test(navigator.userAgent || "");
    }

    function preferredLocale() {
        var host = location.hostname;
        if (host === "localhost" || host === "127.0.0.1") {
            var forced = new URLSearchParams(location.search).get("hl");
            if (forced) {
                if (/^(uk|ru)(-|$)/i.test(forced)) return "uk";
                if (/^de(-|$)/i.test(forced)) return "de";
                return "en";
            }
        }
        var primary = String((navigator.languages && navigator.languages[0]) || navigator.language || navigator.userLanguage || "").toLowerCase();
        if (primary === "uk" || primary.indexOf("uk-") === 0 || primary === "ru" || primary.indexOf("ru-") === 0) {
            return "uk";
        }
        if (primary === "de" || primary.indexOf("de-") === 0) {
            return "de";
        }
        return "en";
    }

    function localeOfferCopy(from, to) {
        var texts = {
            en: {
                uk: { title: "Open the Ukrainian version?", go: "Switch to Ukrainian", stay: "Stay in English" },
                de: { title: "Open the German version?", go: "Switch to German", stay: "Stay in English" }
            },
            uk: {
                en: { title: "Відкрити англійську версію?", go: "Перейти англійською", stay: "Залишитись українською" },
                de: { title: "Відкрити німецьку версію?", go: "Перейти німецькою", stay: "Залишитись українською" }
            },
            de: {
                en: { title: "Englische Version öffnen?", go: "Auf Englisch wechseln", stay: "Auf Deutsch bleiben" },
                uk: { title: "Ukrainische Version öffnen?", go: "Auf Ukrainisch wechseln", stay: "Auf Deutsch bleiben" }
            }
        };
        return texts[from][to];
    }

    function showLocaleOffer(target) {
        if (document.querySelector(".locale-offer")) return;

        var labels = localeOfferCopy(lang, target);
        var offer = document.createElement("div");
        offer.className = "locale-offer";
        offer.innerHTML =
            '<div class="locale-offer-backdrop" data-locale-stay></div>' +
            '<div class="locale-offer-card" role="dialog" aria-modal="true" aria-labelledby="locale-offer-title">' +
            "<h2 id=\"locale-offer-title\">" + labels.title + "</h2>" +
            '<div class="locale-offer-actions">' +
            '<a class="btn" href="' + localePath(target) + '" data-locale-go="' + target + '">' + labels.go + "</a>" +
            '<button class="btn btn-ghost" type="button" data-locale-stay>' + labels.stay + "</button>" +
            "</div></div>";

        document.body.appendChild(offer);
        document.documentElement.classList.add("locale-offer-open");
        track("locale_offer_show", { to: target, lang: lang });

        var primary = offer.querySelector("[data-locale-go]");
        if (primary) primary.focus();

        function stay() {
            saveLocale(lang);
            track("locale_offer_stay", { lang: lang });
            offer.remove();
            document.documentElement.classList.remove("locale-offer-open");
        }

        offer.addEventListener("click", function (event) {
            var go = event.target.closest("[data-locale-go]");
            if (go) {
                saveLocale(go.getAttribute("data-locale-go"));
                track("locale_offer_go", { to: go.getAttribute("data-locale-go"), lang: lang });
                return;
            }
            if (event.target.closest("[data-locale-stay]")) stay();
        });

        document.addEventListener("keydown", function onKey(event) {
            if (event.key !== "Escape" || !document.querySelector(".locale-offer")) return;
            document.removeEventListener("keydown", onKey);
            stay();
        });
    }

    function offerLocaleRedirect() {
        if (isBot()) return;

        var saved = readLocale();
        if (saved === "en" || saved === "uk" || saved === "de") {
            if (saved !== lang) showLocaleOffer(saved);
            return;
        }

        var wanted = preferredLocale();
        if (wanted !== lang) showLocaleOffer(wanted);
    }

    offerLocaleRedirect();
    initCaseMedia();

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) return;

    document.documentElement.classList.add("motion");

    var revealSelector = [
        ".section h2",
        ".problem li",
        ".proof",
        ".case",
        ".steps li",
        ".together li",
        ".review-band",
        ".review-points li",
        ".studio-band",
        ".quote",
        ".faq details",
        ".close",
        ".cta-box",
        ".doc h1",
        ".prose section",
        ".metric",
        ".stat-row li"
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
                if (entry.target.classList.contains("stat-row") || entry.target.closest(".stat-row")) {
                    animateCount(entry.target.querySelector("b[data-count]"));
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

    function animateCount(node) {
        if (!node || node.dataset.counted) return;
        var original = node.textContent.trim();
        var parts = parseCount(original);
        if (!parts) return;

        node.dataset.counted = "true";
        var start = performance.now();
        var duration = 1100;

        function tick(now) {
            var t = Math.min(1, (now - start) / duration);
            var eased = 1 - Math.pow(1 - t, 3);
            node.textContent = formatCount(parts.number * eased, parts);
            if (t < 1) requestAnimationFrame(tick);
            else node.textContent = original;
        }

        node.textContent = formatCount(0, parts);
        requestAnimationFrame(tick);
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

    function loadStylesheet(href) {
        return new Promise(function (resolve, reject) {
            var link = document.createElement("link");
            link.rel = "stylesheet";
            link.href = href;
            link.onload = resolve;
            link.onerror = reject;
            document.head.appendChild(link);
        });
    }

    function loadScript(src) {
        return new Promise(function (resolve, reject) {
            var script = document.createElement("script");
            script.src = src;
            script.onload = resolve;
            script.onerror = reject;
            document.body.appendChild(script);
        });
    }

    function splitCaseSections(prose) {
        prose.querySelectorAll("section").forEach(function (section) {
            if (section.classList.contains("cta-box") || section.classList.contains("has-media")) return;

            var mediaNodes = [];
            Array.prototype.forEach.call(section.children, function (child) {
                if (child.matches("figure.figure, .shot-slider")) mediaNodes.push(child);
            });
            if (!mediaNodes.length) return;

            var copy = document.createElement("div");
            var media = document.createElement("div");
            copy.className = "case-copy";
            media.className = "case-media";

            Array.prototype.slice.call(section.childNodes).forEach(function (node) {
                if (node.nodeType === 1 && (node.matches("figure.figure") || node.matches(".shot-slider"))) {
                    media.appendChild(node);
                } else {
                    copy.appendChild(node);
                }
            });

            section.appendChild(copy);
            section.appendChild(media);
            section.classList.add("has-media");
        });
    }

    function prepareSlider(slider) {
        var stage = slider.querySelector(".shot-slider-stage");
        if (!stage || slider.classList.contains("swiper")) return;

        slider.classList.add("swiper", "case-swiper");
        stage.classList.add("swiper-wrapper");
        stage.querySelectorAll(".shot-slide").forEach(function (slide) {
            slide.classList.add("swiper-slide");
            slide.hidden = false;
            slide.classList.remove("is-active");
        });
    }

    function initSwipers(prose) {
        if (typeof window.Swiper !== "function") return;

        prose.querySelectorAll("[data-slider]").forEach(function (slider) {
            var prev = slider.querySelector(".shot-slider-prev");
            var next = slider.querySelector(".shot-slider-next");
            var status = slider.querySelector(".shot-slider-status");
            var slides = slider.querySelectorAll(".shot-slide");
            if (!slides.length || !prev || !next || !status) return;

            var swiper = new window.Swiper(slider, {
                slidesPerView: 1,
                spaceBetween: 0,
                rewind: true,
                keyboard: {
                    enabled: true,
                    onlyInViewport: true
                },
                navigation: {
                    prevEl: prev,
                    nextEl: next
                },
                on: {
                    slideChange: function () {
                        status.textContent = this.activeIndex + 1 + " / " + slides.length;
                    }
                }
            });

            slider.classList.add("is-ready");
            status.textContent = swiper.activeIndex + 1 + " / " + slides.length;
        });
    }

    function prepareZoom(img) {
        if (!img || img.closest("a.case-zoom")) return;

        var figure = img.closest("figure");
        var caption = figure ? figure.querySelector("figcaption") : null;
        var link = document.createElement("a");
        link.className = "case-zoom glightbox";
        link.href = img.getAttribute("src");
        link.setAttribute("data-gallery", "case");
        link.setAttribute("aria-label", copy.zoomImage);
        if (caption && caption.textContent.trim()) {
            link.setAttribute("data-description", caption.textContent.trim());
        } else if (img.alt) {
            link.setAttribute("data-description", img.alt);
        }

        img.parentNode.insertBefore(link, img);
        link.appendChild(img);
    }

    function initCaseMedia() {
        var prose = document.querySelector(".doc .prose");
        if (!prose) return;
        if (!prose.querySelector(".figure, .shot-slide, [data-slider]")) return;

        var isNoteArticle = /\/notes\/.+/.test(location.pathname);
        if (!isNoteArticle) {
            document.body.classList.add("case-media-page");
            splitCaseSections(prose);
            prose.querySelectorAll("[data-slider]").forEach(prepareSlider);
        }

        var jobs = [
            loadStylesheet("/css/vendor/glightbox.min.css?v=site3"),
            loadScript("/js/vendor/glightbox.min.js?v=site3")
        ];
        if (prose.querySelector("[data-slider]")) {
            jobs.push(loadStylesheet("/css/vendor/swiper-bundle.min.css?v=site3"));
            jobs.push(loadScript("/js/vendor/swiper-bundle.min.js?v=site3"));
        }

        Promise.all(jobs).then(function () {
            initSwipers(prose);
            prose.querySelectorAll(".figure img, .shot-slide img").forEach(prepareZoom);
            if (typeof window.GLightbox === "function") {
                window.GLightbox({
                    selector: ".glightbox",
                    touchNavigation: true,
                    loop: true,
                    zoomable: true,
                    openEffect: "fade",
                    closeEffect: "fade"
                });
            }
        }).catch(function () {});
    }

    var checklistKey = "rg_checklist:" + location.pathname;
    var checklistBoxes = document.querySelectorAll(".checklist input[type='checkbox']");
    if (checklistBoxes.length) {
        var saved = {};
        try {
            saved = JSON.parse(localStorage.getItem(checklistKey) || "{}") || {};
        } catch (error) {
            saved = {};
        }
        checklistBoxes.forEach(function (box) {
            if (box.name && saved[box.name]) box.checked = true;
            box.addEventListener("change", function () {
                var next = {};
                checklistBoxes.forEach(function (item) {
                    if (item.name) next[item.name] = item.checked;
                });
                try {
                    localStorage.setItem(checklistKey, JSON.stringify(next));
                } catch (error) {}
            });
        });
    }

    document.addEventListener("click", function (event) {
        var printButton = event.target.closest("[data-print-checklist]");
        if (!printButton) return;
        window.print();
    });
})();
