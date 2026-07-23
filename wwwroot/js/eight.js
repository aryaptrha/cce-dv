/* ==========================================================================
   HRA GATEWAY PORTAL - JAVASCRIPT LOGIC (MOCKUP EIGHT)
   STRICT RULES: NO EMOJIS IN ANY TEXT OR MESSAGES
   FEATURES: TRANSPARENT NAVBAR AT TOP, SOLID WHITE ON SCROLL & SMOOTH SCROLL-TO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
    // Navbar Header Element
    const hraHeader = document.querySelector('.hra-header');

    // Modal Elements
    const modalBackdrop = document.getElementById('grModalBackdrop');
    const btnCloseModal = document.getElementById('btnCloseModal');
    const btnCancelModal = document.getElementById('btnCancelModal');
    const bookingForm = document.getElementById('bookingForm');

    // Mobile Navigation Toggle Elements
    const hraNavToggle = document.getElementById('hraNavToggle');
    const hraNavMenu = document.getElementById('hraNavMenu');

    // ----------------------------------------------------------------------
    // 0. NAVBAR DYNAMIC SCROLL (TRANSPARENT AT TOP -> SOLID ON SCROLL)
    // ----------------------------------------------------------------------
    if (hraHeader) {
        function updateHeaderOnScroll() {
            if (window.scrollY > 20) {
                hraHeader.classList.add('scrolled');
            } else {
                hraHeader.classList.remove('scrolled');
            }
        }
        window.addEventListener('scroll', updateHeaderOnScroll, { passive: true });
        updateHeaderOnScroll(); // Initial check on page load
    }

    // ----------------------------------------------------------------------
    // 1. SMOOTH SCROLL-TO ANIMATION FOR NAVBAR LINKS & BUTTONS
    // ----------------------------------------------------------------------
    const scrollTriggerLinks = document.querySelectorAll('.hra-nav-link, a[href^="#"]');
    scrollTriggerLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#') && targetId.length > 1) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();

                    // Calculate offset position to clear sticky header
                    const headerHeight = hraHeader ? hraHeader.offsetHeight : 70;
                    const elementPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                    const offsetPosition = elementPosition - headerHeight + 5;

                    // Smooth Scroll
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });

                    // Update active class on navbar links
                    document.querySelectorAll('.hra-nav-link').forEach(nav => nav.classList.remove('active'));
                    if (this.classList.contains('hra-nav-link')) {
                        this.classList.add('active');
                    }

                    // Close mobile navigation drawer if open
                    if (hraNavMenu && hraNavMenu.classList.contains('active')) {
                        hraNavMenu.classList.remove('active');
                    }
                }
            }
        });
    });

    // Update active navbar link based on scroll position (ScrollSpy)
    const sections = document.querySelectorAll('section[id], main [id]');
    function highlightActiveNavLinkOnScroll() {
        const scrollPosition = window.pageYOffset + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop - 80;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.hra-nav-link').forEach(navLink => {
                    navLink.classList.remove('active');
                    if (navLink.getAttribute('href') === '#' + sectionId) {
                        navLink.classList.add('active');
                    }
                });
            }
        });
    }
    window.addEventListener('scroll', highlightActiveNavLinkOnScroll, { passive: true });

    // ----------------------------------------------------------------------
    // 2. MOBILE NAVIGATION DRAWER TOGGLE
    // ----------------------------------------------------------------------
    if (hraNavToggle && hraNavMenu) {
        hraNavToggle.addEventListener('click', function () {
            hraNavMenu.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', function (e) {
            if (!hraNavToggle.contains(e.target) && !hraNavMenu.contains(e.target)) {
                hraNavMenu.classList.remove('active');
            }
        });
    }

    // ----------------------------------------------------------------------
    // 3. APPLICATION LAUNCHER LOGIC
    // ----------------------------------------------------------------------
    window.launchHraApp = function (appName, appUrl) {
        if (typeof Swal !== 'undefined') {
            Swal.fire({
                title: 'Menghubungkan ke ' + appName,
                text: 'Mengarahkan Anda ke Portal Single Sign-On (SSO) Aplikasi ' + appName + '...',
                icon: 'info',
                showCancelButton: true,
                confirmButtonColor: '#1d4ed8',
                confirmButtonText: 'Lanjutkan ke ' + appName,
                cancelButtonText: 'Batal'
            }).then((result) => {
                if (result.isConfirmed) {
                    showHraToast('Membuka aplikasi ' + appName + '...');
                }
            });
        } else {
            alert('Menghubungkan ke portal ' + appName + '...');
        }
    };

    // ----------------------------------------------------------------------
    // 4. GREEN ROOM & DESK KONSULTASI MODAL LOGIC
    // ----------------------------------------------------------------------
    window.openBookingModal = function (serviceType) {
        const titleEl = document.getElementById('modalServiceTitle');
        if (titleEl) {
            titleEl.textContent = 'Pendaftaran ' + serviceType;
        }
        if (modalBackdrop) {
            modalBackdrop.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    };

    function closeModal() {
        if (modalBackdrop) {
            modalBackdrop.classList.remove('active');
            document.body.style.overflow = 'auto';
        }
    }

    if (btnCloseModal) btnCloseModal.addEventListener('click', closeModal);
    if (btnCancelModal) btnCancelModal.addEventListener('click', closeModal);

    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', function (e) {
            if (e.target === modalBackdrop) closeModal();
        });
    }

    if (bookingForm) {
        bookingForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const companyName = document.getElementById('inputCompany').value;
            const applicantName = document.getElementById('inputName').value;

            closeModal();

            if (typeof Swal !== 'undefined') {
                Swal.fire({
                    title: 'Pendaftaran Berhasil',
                    text: 'Permohonan jadwal konsultasi atas nama ' + applicantName + ' (' + companyName + ') telah diterima. Nomor Tiket Antrean & tautan video konferensi telah dikirim ke email Anda.',
                    icon: 'success',
                    confirmButtonColor: '#1d4ed8'
                });
            } else {
                alert('Pendaftaran berhasil! Nomor tiket antrean telah dikirim ke email.');
            }

            bookingForm.reset();
        });
    }

    // ----------------------------------------------------------------------
    // 5. TOAST NOTIFICATIONS (NO EMOJIS)
    // ----------------------------------------------------------------------
    window.showHraToast = function (message) {
        if (typeof Swal !== 'undefined') {
            const Toast = Swal.mixin({
                toast: true,
                position: 'bottom-end',
                showConfirmButton: false,
                timer: 3000,
                timerProgressBar: true
            });
            Toast.fire({
                icon: 'info',
                title: message
            });
        } else {
            console.log("HRA GATEWAY LOG:", message);
        }
    };
});
