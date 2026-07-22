/* =====================================================================
   Mockup Six — Corporate landing interactions
   ===================================================================== */
document.addEventListener("DOMContentLoaded", function () {

    // -----------------------------------------------------------------
    // Themed SweetAlert2 modal (app card clicks)
    // -----------------------------------------------------------------
    function openAppModal(appName) {
        Swal.fire({
            title: appName,
            html: `<div style="text-align:left">
                     <div style="color:#656e8f;margin-bottom:16px;line-height:1.55;font-size:0.95rem">
                       You are about to open <strong>${appName}</strong>.
                       This is a preview — connect this action to your routing to launch the real workspace.
                     </div>
                     <div style="display:flex;gap:8px;flex-wrap:wrap">
                       <span style="font-size:.75rem;font-weight:500;padding:4px 12px;border-radius:999px;background:#eef1f8;color:#454d6e;border:1px solid rgba(15,23,60,.06)">Internal</span>
                       <span style="font-size:.75rem;font-weight:500;padding:4px 12px;border-radius:999px;background:#eef1f8;color:#454d6e;border:1px solid rgba(15,23,60,.06)">SSO</span>
                       <span style="font-size:.75rem;font-weight:500;padding:4px 12px;border-radius:999px;background:#eef1f8;color:#454d6e;border:1px solid rgba(15,23,60,.06)">v2026.1</span>
                     </div>
                   </div>`,
            showCancelButton: true,
            confirmButtonText: "Open workspace",
            cancelButtonText: "Not now",
            buttonsStyling: false,
            customClass: {
                popup: "cp-modal",
                title: "cp-modal-title",
                actions: "swal2-actions",
                confirm: "cp-swal-confirm",
                cancel: "cp-swal-cancel"
            }
        }).then((res) => {
            if (res.isConfirmed) {
                pushNotify({ icon: "success", title: `${appName} — opening…`, text: "The workspace is launching in this tab." });
            }
        });
    }

    // -----------------------------------------------------------------
    // Stacked in-page notifications
    // -----------------------------------------------------------------
    const notifyRoot = document.getElementById("cpNotify");

    const ICONS = {
        info: "bi-info-circle-fill",
        success: "bi-check-circle-fill",
        warning: "bi-exclamation-triangle-fill",
        error: "bi-x-circle-fill"
    };

    function fmtTime(d) {
        return d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    }

    const MAX_TEXT = 70;
    function formatText(str) {
        if (!str) return "";
        const t = str.trim();
        return t.length > MAX_TEXT ? t.substring(0, MAX_TEXT).trim() + "…" : t;
    }

    function pushNotify({ icon = "info", title = "", text = "", time = new Date() }) {
        if (!notifyRoot) return;
        const formatted = formatText(text);
        const item = document.createElement("div");
        item.className = `cp-notify__item cp-notify__item--${icon}`;
        item.setAttribute("role", "status");
        item.innerHTML = `
            <span class="cp-notify__icon"><i class="bi ${ICONS[icon] || ICONS.info}"></i></span>
            <div class="cp-notify__body">
                <p class="cp-notify__title">${title}</p>
                ${formatted ? `<p class="cp-notify__text" title="${text.replace(/"/g, '&quot;')}">${formatted}</p>` : ""}
            </div>
            <span class="cp-notify__time">${fmtTime(time)}</span>
            <button class="cp-notify__close" aria-label="Dismiss"><i class="bi bi-x"></i></button>
        `;

        notifyRoot.appendChild(item);
        requestAnimationFrame(() => item.classList.add("is-in"));

        const autoClose = setTimeout(() => {
            item.classList.remove("is-in");
            setTimeout(() => item.remove(), 400);
        }, 5000);

        const closeBtn = item.querySelector(".cp-notify__close");
        if (closeBtn) {
            closeBtn.addEventListener("click", () => {
                clearTimeout(autoClose);
                item.classList.remove("is-in");
                setTimeout(() => item.remove(), 400);
            });
        }
        return item;
    }

    // Seed a small welcome stack
    const isMobile = window.innerWidth <= 768;
    const seed = [
        { icon: "success", title: "All systems operational", text: "Every application is online and responsive." },
        { icon: "info", title: "Welcome back", text: "Your workspace is up to date." }
    ].slice(0, isMobile ? 1 : 2);
    seed.forEach((n, i) => setTimeout(() => pushNotify(n), 140 * i));

    // -----------------------------------------------------------------
    // Mobile drawer
    // -----------------------------------------------------------------
    const navToggle = document.getElementById("cpNavToggle");
    const drawer = document.getElementById("cpDrawer");
    const backdrop = document.getElementById("cpDrawerBackdrop");

    function toggleDrawer(open) {
        if (!drawer || !navToggle) return;
        const isOpen = open !== undefined ? open : !drawer.classList.contains("is-open");
        drawer.classList.toggle("is-open", isOpen);
        drawer.setAttribute("aria-hidden", !isOpen);
        navToggle.setAttribute("aria-expanded", isOpen);
        document.body.style.overflow = isOpen ? "hidden" : "";
    }

    if (navToggle) navToggle.addEventListener("click", (e) => { e.stopPropagation(); toggleDrawer(); });
    if (backdrop) backdrop.addEventListener("click", () => toggleDrawer(false));
    document.querySelectorAll(".cp-drawer__links a, .cp-drawer__actions button").forEach(el =>
        el.addEventListener("click", () => toggleDrawer(false)));
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && drawer && drawer.classList.contains("is-open")) toggleDrawer(false);
    });

    // -----------------------------------------------------------------
    // App card clicks + subtle tilt
    // -----------------------------------------------------------------
    document.querySelectorAll(".cp-card").forEach(card => {
        card.addEventListener("click", (e) => {
            e.preventDefault();
            openAppModal(card.getAttribute("data-app") || "Application");
        });
        card.addEventListener("pointermove", (e) => {
            if (e.pointerType === "touch") return;
            const r = card.getBoundingClientRect();
            const x = (e.clientX - r.left) / r.width - 0.5;
            const y = (e.clientY - r.top) / r.height - 0.5;
            card.style.transform = `translateY(-6px) rotateX(${(-y * 3).toFixed(2)}deg) rotateY(${(x * 3).toFixed(2)}deg)`;
        });
        card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });

    // -----------------------------------------------------------------
    // Generic [data-toast] triggers
    // -----------------------------------------------------------------
    document.querySelectorAll("[data-toast]").forEach(el => {
        el.addEventListener("click", (e) => {
            e.preventDefault();
            pushNotify({ icon: "info", title: el.getAttribute("data-toast") });
        });
    });

    // -----------------------------------------------------------------
    // Reveal on scroll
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

    document.querySelectorAll(".cp-card").forEach(el => io.observe(el));

    // -----------------------------------------------------------------
    // Condense navbar on scroll
    // -----------------------------------------------------------------
    const navInner = document.querySelector(".cp-nav__inner");
    if (navInner) {
        const onScroll = () => {
            if (window.scrollY > 12) {
                navInner.style.boxShadow = "0 12px 30px -18px rgba(15,23,60,.25)";
                navInner.style.background = "rgba(255,255,255,.9)";
            } else {
                navInner.style.boxShadow = "";
                navInner.style.background = "";
            }
        };
        window.addEventListener("scroll", onScroll, { passive: true });
    }

});
