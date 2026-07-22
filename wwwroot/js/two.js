/**
 * Corporate Enterprise Workspace JavaScript
 * Style Guide Compliant - Darya-Varia Inspired Platform
 */

document.addEventListener('DOMContentLoaded', () => {

    // --------------------------------------------------
    // 1. Mobile Navigation Drawer
    // --------------------------------------------------
    const mobileToggle = document.getElementById('dvMobileToggle');
    const mobileDrawer = document.getElementById('dvMobileDrawer');
    const drawerBackdrop = document.getElementById('dvDrawerBackdrop');
    const drawerClose = document.getElementById('dvDrawerClose');

    function openMobileDrawer() {
        if (mobileDrawer) {
            mobileDrawer.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }

    function closeMobileDrawer() {
        if (mobileDrawer) {
            mobileDrawer.classList.remove('active');
            document.body.style.overflow = '';
        }
    }

    if (mobileToggle) mobileToggle.addEventListener('click', openMobileDrawer);
    if (drawerBackdrop) drawerBackdrop.addEventListener('click', closeMobileDrawer);
    if (drawerClose) drawerClose.addEventListener('click', closeMobileDrawer);

    // Close drawer when a nav link is clicked
    document.querySelectorAll('.dv-mobile-drawer .dv-nav-link').forEach(link => {
        link.addEventListener('click', closeMobileDrawer);
    });

    // --------------------------------------------------
    // 2. Dummy Push Notification Engine
    // --------------------------------------------------
    const notifyContainer = document.getElementById('dvNotifyContainer');

    /**
     * Show a corporate push notification toast
     * @param {string} title - Notification title
     * @param {string} message - Notification text
     * @param {string} type - 'info' | 'success' | 'warning' | 'danger'
     * @param {string} time - Time string
     */
    function showPushNotification(title, message, type = 'info', time = 'Just now') {
        if (!notifyContainer) return;

        const iconMap = {
            'info': 'bi-info-circle',
            'success': 'bi-check-circle',
            'warning': 'bi-exclamation-triangle',
            'danger': 'bi-x-circle'
        };

        const iconClass = iconMap[type] || 'bi-bell';

        const toast = document.createElement('div');
        toast.className = `dv-toast ${type}`;
        toast.setAttribute('role', 'alert');

        toast.innerHTML = `
            <i class="bi ${iconClass} dv-toast-icon"></i>
            <div class="dv-toast-content">
                <span class="dv-toast-title">${title}</span>
                <span class="dv-toast-message">${message}</span>
                <span class="dv-toast-time">${time}</span>
            </div>
            <button class="dv-toast-close" aria-label="Close notification">
                <i class="bi bi-x"></i>
            </button>
        `;

        // Close button event
        const closeBtn = toast.querySelector('.dv-toast-close');
        closeBtn.addEventListener('click', () => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            setTimeout(() => toast.remove(), 250);
        });

        notifyContainer.appendChild(toast);

        // Auto remove after 5 seconds
        setTimeout(() => {
            if (toast.parentNode) {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(10px)';
                setTimeout(() => toast.remove(), 250);
            }
        }, 5500);
    }

    // Interactive button triggers for push notifications
    document.querySelectorAll('[data-push-toast]').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const title = btn.getAttribute('data-toast-title') || 'Enterprise Action';
            const message = btn.getAttribute('data-toast-msg') || 'Establishing secure connection to system...';
            const type = btn.getAttribute('data-toast-type') || 'info';

            showPushNotification(title, message, type);
        });
    });

    // Initial Push Notifications on Page Load (Demonstration)
    setTimeout(() => {
        showPushNotification(
            'SSO Session Active',
            'Signed in as arya@cce.local (PT Darya-Varia Laboratoria Tbk)',
            'success',
            '1 min ago'
        );
    }, 800);

    setTimeout(() => {
        showPushNotification(
            'System Maintenance Notice',
            'FiMO Financial portal update scheduled for Sunday 02:00 WIB',
            'warning',
            'Just now'
        );
    }, 2400);

});
