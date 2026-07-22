/* =====================================================================
   Landing page interactions
   ===================================================================== */
document.addEventListener("DOMContentLoaded", function () {

    // -----------------------------------------------------------------
    // Themed SweetAlert2 modal (used for app card clicks only)
    // -----------------------------------------------------------------
    function openAppModal(appName) {
        Swal.fire({
            title: appName,
            html: `<div style="text-align:left">
                     <div style="color:#6b7391;margin-bottom:16px;line-height:1.55;font-size:0.95rem">
                       You’re about to open <strong>${appName}</strong>.
                       This is a preview — hook this action up to your routing to launch the real workspace.
                     </div>
                     <div style="display:flex;gap:8px;flex-wrap:wrap">
                       <span style="font-size:.75rem;font-weight:500;padding:4px 12px;border-radius:999px;background:#eef0f6;color:#4a5170;border:1px solid rgba(20,24,60,.06)">Internal</span>
                       <span style="font-size:.75rem;font-weight:500;padding:4px 12px;border-radius:999px;background:#eef0f6;color:#4a5170;border:1px solid rgba(20,24,60,.06)">SSO</span>
                       <span style="font-size:.75rem;font-weight:500;padding:4px 12px;border-radius:999px;background:#eef0f6;color:#4a5170;border:1px solid rgba(20,24,60,.06)">v2026.1</span>
                     </div>
                   </div>`,
            showCancelButton: true,
            confirmButtonText: "Open workspace",
            cancelButtonText: "Not now",
            buttonsStyling: false,
            customClass: {
                popup: "lp-modal",
                title: "lp-modal-title",
                actions: "swal2-actions",
                confirm: "lp-swal-confirm",
                cancel: "lp-swal-cancel"
            }
        }).then((res) => {
            if (res.isConfirmed) {
                pushNotify({ icon: "success", title: `${appName} — opening…`, text: "The workspace is launching in this tab." });
            }
        });
    }

    // -----------------------------------------------------------------
    // Stacked in-page notifications
    // All items are rendered at once into #lpNotify — no sequential toasts.
    // -----------------------------------------------------------------
    const notifyRoot = document.getElementById("lpNotify");

    const ICONS = {
        info: "bi-info-circle-fill",
        success: "bi-check-circle-fill",
        warning: "bi-exclamation-triangle-fill",
        question: "bi-question-circle-fill",
        error: "bi-x-circle-fill"
    };

    function fmtTime(d) {
        return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }

    const MAX_NOTIFY_TEXT_LENGTH = 70; // Enforce maximum character length for notification text

    function formatNotifyText(str) {
        if (!str) return "";
        const trimmed = str.trim();
        return trimmed.length > MAX_NOTIFY_TEXT_LENGTH
            ? trimmed.substring(0, MAX_NOTIFY_TEXT_LENGTH).trim() + "…"
            : trimmed;
    }

    function pushNotify({ icon = "info", title = "", text = "", time = new Date() }) {
        if (!notifyRoot) return;

        const formattedText = formatNotifyText(text);
        const item = document.createElement("div");
        item.className = `lp-notify__item lp-notify__item--${icon}`;
        item.setAttribute("role", "status");
        item.innerHTML = `
            <span class="lp-notify__icon"><i class="bi ${ICONS[icon] || ICONS.info}"></i></span>
            <div class="lp-notify__body">
                <p class="lp-notify__title">${title}</p>
                ${formattedText ? `<p class="lp-notify__text" title="${text.replace(/"/g, '&quot;')}">${formattedText}</p>` : ""}
            </div>
            <span class="lp-notify__time">${fmtTime(time)}</span>
            <button class="lp-notify__close" aria-label="Dismiss">
                <i class="bi bi-x"></i>
            </button>
        `;

        notifyRoot.appendChild(item);
        // trigger entrance transition on next frame
        requestAnimationFrame(() => item.classList.add("is-in"));

        // auto-dismiss after 5 seconds
        const autoClose = setTimeout(() => {
            item.classList.remove("is-in");
            setTimeout(() => item.remove(), 400);
        }, 5000);

        const closeBtn = item.querySelector(".lp-notify__close");
        if (closeBtn) {
            closeBtn.addEventListener("click", () => {
                clearTimeout(autoClose);
                item.classList.remove("is-in");
                setTimeout(() => item.remove(), 400);
            });
        }

        return item;
    }

    // Seed the initial stack — all appear together (with a subtle stagger
    // in *entry animation* only). On mobile screens (<= 768px), seed 2 toasts to avoid crowding.
    const isMobileViewport = window.innerWidth <= 768;
    const initialNotifications = [
        { icon: "info", title: "Welcome back", text: "Your workspace is up to date." },
        { icon: "info", title: "Lorem Ipsum", text: "Lorem ipsum dolor sit amet, aliquip sunt reprehenderit laborum. Sed qui est adipiscing eiusmod fugiat laboris dolore ut duis exercitation in laborum. Deserunt do elit ullamco labore quis dolor ad duis veniam proident. Elit aute nostrud est voluptate proident esse quis eu eu commodo adipiscing consectetur.." },
        { icon: "success", title: "Payroll v3 is live", text: "Try the redesigned dashboard." },
        { icon: "warning", title: "ERP maintenance", text: "Saturday · 09:00 – 11:00 WIB." },
        { icon: "question", title: "Finish your profile", text: "Takes about 2 minutes." }
    ].slice(0, isMobileViewport ? 2 : 4);

    // Render them all now; the tiny stagger is purely visual polish.
    initialNotifications.forEach((n, idx) => {
        setTimeout(() => pushNotify(n), 120 * idx);
    });

    // -----------------------------------------------------------------
    // Mobile Navigation Drawer Toggle
    // -----------------------------------------------------------------
    const navToggle = document.getElementById("lpNavToggle");
    const mobileDrawer = document.getElementById("lpMobileDrawer");
    const drawerBackdrop = document.getElementById("lpDrawerBackdrop");

    function toggleMobileDrawer(open) {
        if (!mobileDrawer || !navToggle) return;
        const isOpen = open !== undefined ? open : !mobileDrawer.classList.contains("is-open");
        mobileDrawer.classList.toggle("is-open", isOpen);
        mobileDrawer.setAttribute("aria-hidden", !isOpen);
        navToggle.setAttribute("aria-expanded", isOpen);
        document.body.style.overflow = isOpen ? "hidden" : "";
    }

    if (navToggle) {
        navToggle.addEventListener("click", function (e) {
            e.stopPropagation();
            toggleMobileDrawer();
        });
    }

    if (drawerBackdrop) {
        drawerBackdrop.addEventListener("click", function () {
            toggleMobileDrawer(false);
        });
    }

    // Close drawer when clicking any link or action button inside drawer
    document.querySelectorAll(".lp-mobile-nav-links a, .lp-mobile-nav-actions button").forEach(link => {
        link.addEventListener("click", function () {
            toggleMobileDrawer(false);
        });
    });

    // Close on Escape key press
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && mobileDrawer && mobileDrawer.classList.contains("is-open")) {
            toggleMobileDrawer(false);
        }
    });

    // -----------------------------------------------------------------
    // Application card interactions
    // -----------------------------------------------------------------
    document.querySelectorAll(".app-card").forEach(card => {
        card.addEventListener("click", (e) => {
            e.preventDefault();
            const name = card.getAttribute("data-app") || "Application";
            openAppModal(name);
        });

        // Subtle magnetic tilt on pointer move (mouse only, disabled for touch gestures)
        card.addEventListener("pointermove", (e) => {
            if (e.pointerType === "touch") return;
            const rect = card.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            card.style.transform = `translateY(-6px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3).toFixed(2)}deg)`;
        });
        card.addEventListener("pointerleave", () => {
            card.style.transform = "";
        });
    });

    // -----------------------------------------------------------------
    // News card & Jumbotron interactions — push notification with title & 100-char truncated description
    // -----------------------------------------------------------------
    function openNewsNotification(container) {
        const titleEl = container.querySelector(".jumbo__title, .news-card__title");
        const ledeEl = container.querySelector(".jumbo__lede, .news-card__meta, p");

        const title = titleEl ? titleEl.innerText.trim() : "Featured News";
        const rawDesc = ledeEl ? ledeEl.innerText.trim() : "A single workspace for the five systems that power the company — designed to feel calm, coherent, and fast.";

        // Truncate description to first 100 characters max
        const description = rawDesc.length > 100 ? rawDesc.substring(0, 100) + "…" : rawDesc;

        pushNotify({
            icon: "info",
            title: title,
            text: description
        });
    }

    const jumboArticle = document.querySelector(".jumbo");
    if (jumboArticle) {
        jumboArticle.addEventListener("click", function (e) {
            e.preventDefault();
            openNewsNotification(jumboArticle);
        });
    }

    document.querySelectorAll(".news-card").forEach(card => {
        const trigger = (e) => {
            if (e) e.preventDefault();
            openNewsNotification(card);
        };
        card.addEventListener("click", trigger);
        card.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") { e.preventDefault(); trigger(e); }
        });
    });

    // -----------------------------------------------------------------
    // Generic [data-toast] triggers (nav buttons, excluding news/jumbo)
    // -----------------------------------------------------------------
    document.querySelectorAll("[data-toast]").forEach(el => {
        if (el.classList.contains("news-card") || el.classList.contains("jumbo") || el.closest(".jumbo")) return;
        el.addEventListener("click", (e) => {
            e.preventDefault();
            pushNotify({ icon: "info", title: el.getAttribute("data-toast") });
        });
    });

    // -----------------------------------------------------------------
    // Reveal-on-scroll — adds `.is-in` when element enters viewport
    // -----------------------------------------------------------------
    const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const siblings = Array.from(el.parentElement?.children || []);
                const i = siblings.indexOf(el);
                el.style.transitionDelay = `${Math.min(i, 5) * 70}ms`;
                el.classList.add("is-in");
                io.unobserve(el);
            }
        });
    }, { threshold: 0.15, rootMargin: "0px 0px -40px 0px" });

    document.querySelectorAll(".app-card, .news-card, .hero-featured, .hero-stat")
        .forEach(el => io.observe(el));

    // -----------------------------------------------------------------
    // Navbar — condense on scroll
    // -----------------------------------------------------------------
    const navInner = document.querySelector(".lp-nav-inner");
    if (navInner) {
        const onScroll = () => {
            if (window.scrollY > 12) {
                navInner.style.boxShadow = "0 12px 30px -18px rgba(20,24,60,.25)";
                navInner.style.background = "rgba(255,255,255,.88)";
            } else {
                navInner.style.boxShadow = "";
                navInner.style.background = "";
            }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
    }

});
