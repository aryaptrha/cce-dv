/* ==========================================================================
   CCE REGULATORY PORTAL - JAVASCRIPT LOGIC (MOCKUP SEVEN)
   FEATURES: SMOOTH SCROLL-TO ANIMATION, SCROLLSPY HIGH-LIGHTER,
   BILINGUAL TOGGLE (ID/EN), 8 REG-CARD FIELDS, AUTOMATED CAROUSEL
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {

    // ----------------------------------------------------------------------
    // 1. STATE & LANGUAGE TRANSLATION DICTIONARY
    // ----------------------------------------------------------------------
    let currentLang = 'id'; // Default language: Bahasa Indonesia

    const dictionary = {
        id: {
            brandSubtitle: "Dokumentasi & Sistem Informasi Hukum",
            navHome: "Beranda",
            navDocs: "Dokumen Hukum",
            navInfo: "Informasi Hukum",
            navPuu: "Pembentukan PUU",
            heroBadge: "Portal Resmi Dokumen & Informasi Hukum CCE",
            heroTitle: "Pencarian & Ringkasan Peraturan Sediaan Obat",
            heroSubtitle: "Akses ringkas, transparan, dan terstruktur terhadap seluruh Peraturan, Keputusan, serta Naskah Urgensi di lingkungan CCE Regulatory Affairs.",
            searchPlaceholder: "Ketik kata kunci, nomor peraturan, atau topik (contoh: CPOTB, Eksipien, NAPPZA)...",
            btnSearch: "Cari Dokumen",
            lblAgency: "Instansi / Pemrakarsa",
            lblYear: "Tahun Peraturan",
            lblType: "Jenis Peraturan",
            lblTopic: "Topik / Komoditas",
            optAllAgency: "Semua Instansi",
            optAllYear: "Semua Tahun",
            optAllType: "Semua Jenis",
            optAllTopic: "Semua Komoditas",
            btnReset: "Reset Filter",
            filterHint: "Gunakan kombinasi filter untuk pencarian presisi",
            notificationBadge: "SOROTAN REGULASI TERBARU 2026",
            btnNotification: "Lihat Ringkasan & Naskah Urgensi",
            topicsTitle: "Komoditas & Subjek Peraturan",
            topicsSubtitle: "Pilih kategori untuk memfilter cepat daftar peraturan per subjek pengawasan",
            tabAll: "Semua Peraturan",
            tabPerbpom: "Peraturan CCE",
            tabKepkabpom: "Keputusan Kepala CCE",
            tabUuPp: "UU & PP Terkait",
            showingPrefix: "Menampilkan",
            showingSuffix: "Peraturan",
            btnLoadMore: "Tampilkan Lebih Banyak Peraturan",
            
            // Reg Card Labels
            lblRegNumber: "Nomor Peraturan",
            lblPubYear: "Tahun Terbit",
            lblAuthority: "Instansi Pemrakarsa",
            lblEffectiveDate: "Tanggal Berlaku / Pengundangan",
            lblStatus: "Status Keberlakuan",
            lblSummaryExtract: "Ringkasan & Poin Ekstrak Peraturan",
            lblJdihLink: "Tautan JDIH POM",
            lblPdfDownload: "Dokumen Asli (PDF)",
            viewDetailBtn: "Lihat Detail",

            // Status Texts
            statusApplicable: "Berlaku",
            statusRevoked: "Dicabut",
            statusRevised: "Diubah",

            noResultsTitle: "Dokumen Peraturan Tidak Ditemukan",
            noResultsDesc: "Coba ubah kata kunci pencarian atau atur ulang filter kriteria Anda.",
            modalHeaderTitle: "Detail & Abstrak Dokumen Hukum CCE",
            lblMetaId: "ID Peraturan:",
            lblMetaType: "Jenis Dokumen:",
            lblMetaYear: "Tahun Terbit:",
            lblMetaAgency: "Pemrakarsa / Instansi:",
            lblMetaTopic: "Topik / Komoditas:",
            lblMetaStatus: "Status Keberlakuan:",
            lblMetaPublished: "Tanggal Pengundangan:",
            lblMetaTransition: "Masa Transisi:",
            modalSummaryTitle: "Ringkasan & Poin Ekstrak",
            modalLegalBasisTitle: "Dasar Hukum",
            btnModalDownload: "Unduh Dokumen Lengkap (PDF)",
            btnModalClose: "Tutup",
            footerDesc: "Sistem Informasi dan Dokumentasi Legalitas Regulatori Sediaan Obat & Kesehatan CCE Regulatory Affairs Agency.",
            footerDocsTitle: "Dokumen Hukum",
            footerLinksTitle: "Tautan Terkait",
            toastPdf: "Mengunduh Berkas Asli PDF"
        },
        en: {
            brandSubtitle: "Documentation & Legal Information System",
            navHome: "Home",
            navDocs: "Legal Documents",
            navInfo: "Legal Information",
            navPuu: "Regulations Drafting",
            heroBadge: "Official CCE Legal Information & Documentation Portal",
            heroTitle: "Search & Summary of Drug Regulations",
            heroSubtitle: "Concise, transparent, and structured access to all Regulations, Decrees, and Policy Briefs within CCE Regulatory Affairs.",
            searchPlaceholder: "Type keywords, regulation number, or topic (e.g., GMP, Excipients, Narcotics)...",
            btnSearch: "Search Documents",
            lblAgency: "Issuing Authority",
            lblYear: "Publication Year",
            lblType: "Regulation Type",
            lblTopic: "Topic / Commodity",
            optAllAgency: "All Authorities",
            optAllYear: "All Years",
            optAllType: "All Types",
            optAllTopic: "All Commodities",
            btnReset: "Reset Filters",
            filterHint: "Use combined filters for precise search",
            notificationBadge: "LATEST REGULATION HIGHLIGHT 2026",
            btnNotification: "View Summary & Policy Paper",
            topicsTitle: "Commodities & Regulatory Subjects",
            topicsSubtitle: "Select a category to quickly filter regulations by supervision subject",
            tabAll: "All Regulations",
            tabPerbpom: "CCE Regulations",
            tabKepkabpom: "Head of CCE Decrees",
            tabUuPp: "Related Laws & Acts",
            showingPrefix: "Showing",
            showingSuffix: "Regulations",
            btnLoadMore: "Load More Regulations",

            // Reg Card Labels
            lblRegNumber: "Regulation No.",
            lblPubYear: "Publication Year",
            lblAuthority: "Issuing Authority",
            lblEffectiveDate: "Effective Date",
            lblStatus: "Enforcement Status",
            lblSummaryExtract: "Summary / Extract Points",
            lblJdihLink: "JDIH POM Link",
            lblPdfDownload: "Original PDF",
            viewDetailBtn: "View Details",

            // Status Texts
            statusApplicable: "Applicable",
            statusRevoked: "Revoked",
            statusRevised: "Revised",

            noResultsTitle: "No Regulatory Documents Found",
            noResultsDesc: "Try changing your search keywords or reset your filter criteria.",
            modalHeaderTitle: "CCE Legal Document Detail & Abstract",
            lblMetaId: "Regulation ID:",
            lblMetaType: "Document Type:",
            lblMetaYear: "Publication Year:",
            lblMetaAgency: "Issuing Authority:",
            lblMetaTopic: "Topic / Commodity:",
            lblMetaStatus: "Enforcement Status:",
            lblMetaPublished: "Effective Date:",
            lblMetaTransition: "Transition Period:",
            modalSummaryTitle: "Summary & Extract Points",
            modalLegalBasisTitle: "Legal Basis",
            btnModalDownload: "Download Complete Document (PDF)",
            btnModalClose: "Close",
            footerDesc: "Legal Information and Regulatory Documentation System for Pharmaceutical & Health Products - CCE Agency.",
            footerDocsTitle: "Legal Documents",
            footerLinksTitle: "Related Links",
            toastPdf: "Downloading Original PDF Document"
        }
    };

    // ----------------------------------------------------------------------
    // 2. ENRICHED DATA MODEL: REGULATIONS
    // ----------------------------------------------------------------------
    const regulationsData = [
        {
            id: 1001,
            shortTitle: "Peraturan CCE No. 1 Tahun 2024",
            shortTitleEn: "Regulation No. 1 of 2024",
            fullTitle: "Peraturan CCE Nomor 1 Tahun 2024 tentang Tata Cara Pengawasan Mutu dan Keamanan Sediaan Biologi dan Vaksin",
            fullTitleEn: "CCE Regulation No. 1 of 2024 on Quality and Safety Control Procedures for Biological Products and Vaccines",
            number: "1",
            year: "2024",
            issuingAuthority: "CCE Executive Board",
            issuingAuthorityEn: "CCE Executive Board",
            agencyCode: "CCE Executive",
            effectiveDate: "15 Januari 2024",
            effectiveDateEn: "15 January 2024",
            statusCode: "applicable",
            statusId: "Berlaku",
            statusEn: "Applicable",
            type: "Peraturan CCE",
            typeEn: "CCE Regulation",
            typeCode: "perbpom",
            topic: "Obat",
            topicEn: "Pharmaceuticals",
            originalFileUrl: "https://jdih.pom.go.id/",
            pdfFileName: "Peraturan_CCE_No_1_2024.pdf",
            pdfSize: "2.4 MB",
            summaryPoints: [
                "Menerapkan kewajiban lot release dan sertifikasi pengujian independen untuk seluruh sediaan vaksin dan biologi.",
                "Memperketat rantai dingin (cold chain management) dengan pemantauan suhu berbasis IoT real-time.",
                "Menetapkan tata cara pelaporan efek samping pasca imunisasi (KIPI) terintegrasi ke sistem CCE."
            ],
            summaryPointsEn: [
                "Establishes mandatory lot release and independent testing certification for all vaccine and biological products.",
                "Tightens cold chain management with real-time IoT-based temperature monitoring.",
                "Mandates integrated post-immunization adverse event (AEFI) reporting into the CCE portal."
            ],
            legalBasis: "UU No. 17 Tahun 2023 tentang Kesehatan; Perpres No. 80 Tahun 2017.",
            isNew: false
        },
        {
            id: 1774,
            shortTitle: "Peraturan CCE No. 13 Tahun 2026",
            shortTitleEn: "Regulation No. 13 of 2026",
            fullTitle: "Peraturan CCE Nomor 13 Tahun 2026 tentang Standar Cara Pembuatan yang Baik untuk Eksipien Obat",
            fullTitleEn: "CCE Regulation No. 13 of 2026 concerning Good Manufacturing Practice Standards for Pharmaceutical Excipients",
            number: "13",
            year: "2026",
            issuingAuthority: "CCE Executive Board",
            issuingAuthorityEn: "CCE Executive Board",
            agencyCode: "CCE Executive",
            effectiveDate: "15 Juli 2026",
            effectiveDateEn: "15 July 2026",
            statusCode: "applicable",
            statusId: "Berlaku",
            statusEn: "Applicable",
            type: "Peraturan CCE",
            typeEn: "CCE Regulation",
            typeCode: "perbpom",
            topic: "Obat",
            topicEn: "Pharmaceuticals",
            originalFileUrl: "https://jdih.pom.go.id/",
            pdfFileName: "Peraturan_CCE_No_13_2026.pdf",
            pdfSize: "1.8 MB",
            summaryPoints: [
                "Standardisasi uji kemurnian eksipien farmasi guna mencegah kontaminasi glikol dan pelarut berbahaya.",
                "Kewajiban audit berkala pabrik produsen bahan baku pendukung oleh sistem audit independen CCE.",
                "Masa transisi 12 bulan bagi industri farmasi untuk memenuhi audit kesesuaian eksipien."
            ],
            summaryPointsEn: [
                "Standardization of pharmaceutical excipient purity testing to prevent glycol and hazardous solvent contamination.",
                "Mandatory periodic audits of raw material supplier manufacturing facilities by CCE independent auditors.",
                "12-month transition period for pharmaceutical companies to comply with excipient audit guidelines."
            ],
            legalBasis: "UU No. 17 Tahun 2023 tentang Kesehatan.",
            isNew: true
        },
        {
            id: 1773,
            shortTitle: "Peraturan CCE No. 12 Tahun 2026",
            shortTitleEn: "Regulation No. 12 of 2026",
            fullTitle: "Peraturan CCE Nomor 12 Tahun 2026 tentang Penarikan dan Pemusnahan Obat Sub-Standar",
            fullTitleEn: "CCE Regulation No. 12 of 2026 on Recall and Destruction of Substandard Drugs",
            number: "12",
            year: "2026",
            issuingAuthority: "CCE Executive Board",
            issuingAuthorityEn: "CCE Executive Board",
            agencyCode: "CCE Executive",
            effectiveDate: "10 Juni 2026",
            effectiveDateEn: "10 June 2026",
            statusCode: "revised",
            statusId: "Diubah",
            statusEn: "Revised",
            type: "Peraturan CCE",
            typeEn: "CCE Regulation",
            typeCode: "perbpom",
            topic: "Obat",
            topicEn: "Pharmaceuticals",
            originalFileUrl: "https://jdih.pom.go.id/",
            pdfFileName: "Peraturan_CCE_No_12_2026.pdf",
            pdfSize: "2.1 MB",
            summaryPoints: [
                "Mengubah ketentuan kriteria penarikan obat kelas 1, 2, dan 3 sesuai panduan kecemaran risko terbaru.",
                "Batas waktu eksekusi penarikan obat kelas 1 dipercepat menjadi maksimal 1x24 jam.",
                "Pemusnahan wajib disaksikan oleh petugas pengawas CCE dan dibuatkan berita acara digital."
            ],
            summaryPointsEn: [
                "Revises Class 1, 2, and 3 drug recall criteria based on updated contamination risk guidelines.",
                "Accelerates Class 1 recall execution timeframe to a maximum of 24 hours.",
                "Mandates mandatory witness by CCE inspectors for drug destruction with digital verification logs."
            ],
            legalBasis: "Permenkes No. 14 Tahun 2021; UU No. 17 Tahun 2023.",
            isNew: true
        },
        {
            id: 1770,
            shortTitle: "Keputusan Kepala CCE No. 290 Tahun 2026",
            shortTitleEn: "Head of CCE Decree No. 290 of 2026",
            fullTitle: "Keputusan Kepala CCE Nomor 290 Tahun 2026 tentang Petunjuk Teknis Audit Internal Sistem Pengawasan",
            fullTitleEn: "Head of CCE Decree No. 290 of 2026 on Technical Guidelines for Internal Audit of Supervisory Systems",
            number: "290",
            year: "2026",
            issuingAuthority: "Kepala CCE",
            issuingAuthorityEn: "Head of CCE Agency",
            agencyCode: "Kepala CCE",
            effectiveDate: "02 Mei 2026",
            effectiveDateEn: "02 May 2026",
            statusCode: "applicable",
            statusId: "Berlaku",
            statusEn: "Applicable",
            type: "Keputusan Kepala CCE",
            typeEn: "Head of CCE Decree",
            typeCode: "kepkabpom",
            topic: "Manajemen",
            topicEn: "Management",
            originalFileUrl: "https://jdih.pom.go.id/",
            pdfFileName: "SK_Kepala_CCE_No_290_2026.pdf",
            pdfSize: "1.1 MB",
            summaryPoints: [
                "Panduan operasional baku bagi tim auditor mutu internal di unit kerja pusat dan balai daerah CCE.",
                "Penerapan matriks indikator kinerja utama (KPI) berbasis ISO 9001:2015 dan ISO 17025.",
                "Evaluasi independen triwulanan terhadap efektivitas waktu pelayanan perizinan registrasi."
            ],
            summaryPointsEn: [
                "Standard operating guidelines for internal quality audit teams at CCE central and regional offices.",
                "Implementation of Key Performance Indicator (KPI) matrix based on ISO 9001:2015 and ISO 17025.",
                "Quarterly independent review of licensing service processing timelines."
            ],
            legalBasis: "Per-CCE No. 21 Tahun 2020.",
            isNew: false
        },
        {
            id: 1018,
            shortTitle: "Peraturan CCE No. 18 Tahun 2023",
            shortTitleEn: "Regulation No. 18 of 2023",
            fullTitle: "Peraturan CCE Nomor 18 Tahun 2023 tentang Registrasi Obat Tradisional dan Herbal Impor",
            fullTitleEn: "CCE Regulation No. 18 of 2023 on Registration of Imported Herbal & Traditional Medicines",
            number: "18",
            year: "2023",
            issuingAuthority: "CCE Executive Board",
            issuingAuthorityEn: "CCE Executive Board",
            agencyCode: "CCE Executive",
            effectiveDate: "12 Nopember 2023",
            effectiveDateEn: "12 November 2023",
            statusCode: "revoked",
            statusId: "Dicabut",
            statusEn: "Revoked",
            type: "Peraturan CCE",
            typeEn: "CCE Regulation",
            typeCode: "perbpom",
            topic: "Obat Tradisional",
            topicEn: "Herbal Medicines",
            originalFileUrl: "https://jdih.pom.go.id/",
            pdfFileName: "Peraturan_CCE_No_18_2023.pdf",
            pdfSize: "1.5 MB",
            summaryPoints: [
                "STATUS: DIBATALKAN / DICABUT dan digantikan oleh Peraturan CCE No. 25 Tahun 2025.",
                "Dahulu mengatur verifikasi sertifikat Good Manufacturing Practice (GMP) pabrik luar negeri.",
                "Pencabutan dilakukan untuk penyelarasan dengan skema harmonisasi ASEAN TMHS."
            ],
            summaryPointsEn: [
                "STATUS: REVOKED / CANCELLED and superseded by CCE Regulation No. 25 of 2025.",
                "Previously governed verification of overseas manufacturer GMP certificates.",
                "Revocation executed to harmonize with ASEAN TMHS regulatory frameworks."
            ],
            legalBasis: "Dicabut oleh Per-CCE No. 25/2025.",
            isNew: false
        },
        {
            id: 1762,
            shortTitle: "Peraturan CCE No. 11 Tahun 2026",
            shortTitleEn: "Regulation No. 11 of 2026",
            fullTitle: "Peraturan CCE Nomor 11 Tahun 2026 tentang Kemasan Pangan dan Batas Migrasi Zat",
            fullTitleEn: "CCE Regulation No. 11 of 2026 on Food Packaging and Substance Migration Limits",
            number: "11",
            year: "2026",
            issuingAuthority: "CCE Executive Board",
            issuingAuthorityEn: "CCE Executive Board",
            agencyCode: "CCE Executive",
            effectiveDate: "18 Januari 2026",
            effectiveDateEn: "18 January 2026",
            statusCode: "revised",
            statusId: "Diubah",
            statusEn: "Revised",
            type: "Peraturan CCE",
            typeEn: "CCE Regulation",
            typeCode: "perbpom",
            topic: "Pangan Olahan",
            topicEn: "Processed Foods",
            originalFileUrl: "https://jdih.pom.go.id/",
            pdfFileName: "Peraturan_CCE_No_11_2026.pdf",
            pdfSize: "1.9 MB",
            summaryPoints: [
                "Mengubah batas toleransi migrasi senyawa plastik BPA dan Phthalate pada kemasan pangan primer.",
                "Kewajiban pencantuman label peringatan khusus untuk wadah pangan berbahan polikarbonat.",
                "Pengujian laboratorium terakreditasi wajib dilampirkan saat pendaftaran izin edar pangan."
            ],
            summaryPointsEn: [
                "Revises migration tolerance limits for BPA and Phthalate plastic compounds in primary food packaging.",
                "Mandates specific warning labels on polycarbonate food containers.",
                "Accredited lab test reports must be submitted during food registration applications."
            ],
            legalBasis: "PP No. 86 Tahun 2019 tentang Keamanan Pangan.",
            isNew: false
        },
        {
            id: 1303,
            shortTitle: "Peraturan CCE No. 24 Tahun 2021",
            shortTitleEn: "Regulation No. 24 of 2021",
            fullTitle: "Peraturan CCE Nomor 24 Tahun 2021 tentang Pengawasan Pengelolaan NAPPZA dan Prekursor",
            fullTitleEn: "CCE Regulation No. 24 of 2021 on Supervision of Narcotics, Psychotropics, and Precursors",
            number: "24",
            year: "2021",
            issuingAuthority: "CCE Executive Board",
            issuingAuthorityEn: "CCE Executive Board",
            agencyCode: "CCE Executive",
            effectiveDate: "10 Nopember 2021",
            effectiveDateEn: "10 November 2021",
            statusCode: "applicable",
            statusId: "Berlaku",
            statusEn: "Applicable",
            type: "Peraturan CCE",
            typeEn: "CCE Regulation",
            typeCode: "perbpom",
            topic: "NAPPZA",
            topicEn: "Controlled Drugs",
            originalFileUrl: "https://jdih.pom.go.id/",
            pdfFileName: "Peraturan_CCE_No_24_2021.pdf",
            pdfSize: "2.8 MB",
            summaryPoints: [
                "Sistem pelaporan rekonsiliasi stok NAPPZA elektronik secara berkala bulanan bagi Apotek & RS.",
                "Prosedur pemusnahan sediaan narkotika kadaluwarsa dengan sistem berita acara bersaksi.",
                "Pengawasan ketat alur distribusi prekursor farmasi dari importir hingga industri pengguna."
            ],
            summaryPointsEn: [
                "Electronic monthly NAPPZA inventory reconciliation reporting for Pharmacies & Hospitals.",
                "Standard operating procedures for witnessed disposal of expired narcotic substances.",
                "Strict tracking of pharmaceutical precursor distribution from importers to end-user manufacturers."
            ],
            legalBasis: "UU No. 35 Tahun 2009 tentang Narkotika.",
            isNew: false
        }
    ];

    // State
    let currentFilter = {
        keyword: '',
        agency: 'all',
        year: 'all',
        type: 'all',
        topic: 'all',
        tab: 'all'
    };

    // DOM Elements
    const langToggleBtn = document.getElementById('langToggleBtn');
    const langLabelId = document.getElementById('langLabelId');
    const langLabelEn = document.getElementById('langLabelEn');

    const searchInput = document.getElementById('searchInput');
    const filterAgency = document.getElementById('filterAgency');
    const filterYear = document.getElementById('filterYear');
    const filterType = document.getElementById('filterType');
    const filterTopic = document.getElementById('filterTopic');
    const btnSearch = document.getElementById('btnSearch');
    const btnResetFilter = document.getElementById('btnResetFilter');
    const regulationsListContainer = document.getElementById('regulationsListContainer');
    const resultsCountEl = document.getElementById('resultsCount');
    const tabButtons = document.querySelectorAll('.tab-btn');
    const topicCards = document.querySelectorAll('.topic-card');

    const cceNavToggle = document.getElementById('cceNavToggle');
    const cceNavMenu = document.getElementById('cceNavMenu');

    const modalBackdrop = document.getElementById('cceModalBackdrop');
    const modalCloseBtn = document.getElementById('modalCloseBtn');
    const modalCloseFooterBtn = document.getElementById('modalCloseFooterBtn');

    // ----------------------------------------------------------------------
    // 3. SMOOTH SCROLL-TO ANIMATION & SCROLLSPY
    // ----------------------------------------------------------------------
    const navLinks = document.querySelectorAll('.cce-nav-link, a[href^="#"]');

    navLinks.forEach(link => {
        link.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId && targetId.startsWith('#') && targetId.length > 1) {
                const targetElem = document.querySelector(targetId);
                if (targetElem) {
                    e.preventDefault();
                    
                    const headerHeight = document.querySelector('.cce-navbar')?.offsetHeight || 70;
                    const elementPosition = targetElem.getBoundingClientRect().top + window.pageYOffset;
                    const offsetPosition = elementPosition - headerHeight;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });

                    // Close mobile menu drawer if open
                    if (cceNavMenu) cceNavMenu.classList.remove('active');
                }
            }
        });
    });

    // ScrollSpy active link highlighter
    window.addEventListener('scroll', function () {
        const headerHeight = document.querySelector('.cce-navbar')?.offsetHeight || 70;
        const scrollPosition = window.scrollY + headerHeight + 50;

        const sections = [
            document.getElementById('cceHeroSection'),
            document.getElementById('regulationsSection'),
            document.getElementById('topicsSection')
        ];

        sections.forEach(section => {
            if (!section) return;

            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                document.querySelectorAll('.cce-nav-link').forEach(nav => {
                    if (nav.getAttribute('href') === '#' + sectionId) {
                        nav.classList.add('active');
                    } else if (nav.getAttribute('href') !== '#' && nav.getAttribute('href') !== '#cceHeroSection') {
                        nav.classList.remove('active');
                    }
                });
            }
        });
    });

    // ----------------------------------------------------------------------
    // 4. BILINGUAL LANGUAGE SWITCHING LOGIC
    // ----------------------------------------------------------------------
    function setLanguage(lang) {
        currentLang = lang;

        if (lang === 'id') {
            langLabelId.classList.add('active');
            langLabelEn.classList.remove('active');
        } else {
            langLabelEn.classList.add('active');
            langLabelId.classList.remove('active');
        }

        const dict = dictionary[lang];

        // Translate Static Header & Hero Elements
        document.getElementById('txtBrandSubtitle').textContent = dict.brandSubtitle;
        document.getElementById('navHome').textContent = dict.navHome;
        document.getElementById('navDocs').textContent = dict.navDocs;
        document.getElementById('navInfo').textContent = dict.navInfo;
        document.getElementById('navPuu').textContent = dict.navPuu;

        document.getElementById('txtHeroBadge').textContent = dict.heroBadge;
        document.getElementById('txtHeroTitle').textContent = dict.heroTitle;
        document.getElementById('txtHeroSubtitle').textContent = dict.heroSubtitle;
        searchInput.placeholder = dict.searchPlaceholder;
        document.getElementById('btnSearchText').textContent = dict.btnSearch;

        document.getElementById('lblAgency').textContent = dict.lblAgency;
        document.getElementById('lblYear').textContent = dict.lblYear;
        document.getElementById('lblType').textContent = dict.lblType;
        document.getElementById('lblTopic').textContent = dict.lblTopic;

        document.getElementById('optAgencyAll').textContent = dict.optAllAgency;
        document.getElementById('optYearAll').textContent = dict.optAllYear;
        document.getElementById('optTypeAll').textContent = dict.optAllType;
        document.getElementById('optTopicAll').textContent = dict.optAllTopic;

        document.getElementById('btnResetText').textContent = dict.btnReset;
        document.getElementById('txtFilterHint').textContent = dict.filterHint;

        document.getElementById('txtNotificationBadge').innerHTML = `<i class="bi bi-bell-fill"></i> ${dict.notificationBadge}`;
        document.getElementById('btnNotificationText').textContent = dict.btnNotification;

        document.getElementById('txtSectionTopicsTitle').textContent = dict.topicsTitle;
        document.getElementById('txtSectionTopicsSubtitle').textContent = dict.topicsSubtitle;

        document.getElementById('tabAll').textContent = dict.tabAll;
        document.getElementById('tabPerbpom').textContent = dict.tabPerbpom;
        document.getElementById('tabKepkabpom').textContent = dict.tabKepkabpom;
        document.getElementById('tabUuPp').textContent = dict.tabUuPp;

        document.getElementById('txtShowingPrefix').textContent = dict.showingPrefix;
        document.getElementById('txtShowingSuffix').textContent = dict.showingSuffix;
        document.getElementById('btnLoadMoreText').textContent = dict.btnLoadMore;

        // Modal static labels
        document.getElementById('txtModalHeaderTitle').innerHTML = `<i class="bi bi-file-earmark-richtext-fill" style="color: var(--cce-gold);"></i> ${dict.modalHeaderTitle}`;
        document.getElementById('lblMetaId').textContent = dict.lblMetaId;
        document.getElementById('lblMetaType').textContent = dict.lblMetaType;
        document.getElementById('lblMetaYear').textContent = dict.lblMetaYear;
        document.getElementById('lblMetaAgency').textContent = dict.lblMetaAgency;
        document.getElementById('lblMetaTopic').textContent = dict.lblMetaTopic;
        document.getElementById('lblMetaStatus').textContent = dict.lblMetaStatus;
        document.getElementById('lblMetaPublished').innerHTML = `<i class="bi bi-calendar-check-fill" style="color: var(--cce-blue);"></i> ${dict.lblMetaPublished}`;
        document.getElementById('lblMetaTransition').innerHTML = `<i class="bi bi-hourglass-split" style="color: var(--cce-gold);"></i> ${dict.lblMetaTransition}`;
        document.getElementById('txtModalSummaryTitle').innerHTML = `<i class="bi bi-list-stars"></i> ${dict.modalSummaryTitle}`;
        document.getElementById('txtModalLegalBasisTitle').innerHTML = `<i class="bi bi-journal-bookmark"></i> ${dict.modalLegalBasisTitle}`;
        document.getElementById('btnModalDownloadText').textContent = dict.btnModalDownload;
        modalCloseFooterBtn.textContent = dict.btnModalClose;

        // Footer static labels
        document.getElementById('txtFooterDesc').textContent = dict.footerDesc;
        document.getElementById('txtFooterDocsTitle').textContent = dict.footerDocsTitle;
        document.getElementById('txtFooterLinksTitle').textContent = dict.footerLinksTitle;

        // Re-render Regulations Cards
        renderRegulations();
    }

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', function () {
            const nextLang = currentLang === 'id' ? 'en' : 'id';
            setLanguage(nextLang);
            showToast(nextLang === 'en' ? 'Switched to English interface' : 'Mengubah ke Bahasa Indonesia');
        });
    }

    // ----------------------------------------------------------------------
    // 5. RENDER REG-CARDS WITH ALL 8 SPECIFIED FIELDS
    // ----------------------------------------------------------------------
    function renderRegulations() {
        const dict = dictionary[currentLang];

        const filtered = regulationsData.filter(item => {
            const searchKeyword = currentFilter.keyword.toLowerCase();
            const matchKeyword = searchKeyword === '' ||
                item.shortTitle.toLowerCase().includes(searchKeyword) ||
                (item.shortTitleEn && item.shortTitleEn.toLowerCase().includes(searchKeyword)) ||
                item.fullTitle.toLowerCase().includes(searchKeyword) ||
                item.number.includes(searchKeyword) ||
                item.year.includes(searchKeyword);

            const matchAgency = currentFilter.agency === 'all' || item.agencyCode === currentFilter.agency;
            const matchYear = currentFilter.year === 'all' || item.year === currentFilter.year;
            const matchType = currentFilter.type === 'all' || item.typeCode === currentFilter.type;
            const matchTopic = currentFilter.topic === 'all' || item.topic.toLowerCase() === currentFilter.topic.toLowerCase();

            let matchTab = true;
            if (currentFilter.tab === 'perbpom') matchTab = item.typeCode === 'perbpom';
            else if (currentFilter.tab === 'kepkabpom') matchTab = item.typeCode === 'kepkabpom';
            else if (currentFilter.tab === 'uu_pp') matchTab = (item.typeCode === 'uu' || item.typeCode === 'pp');

            return matchKeyword && matchAgency && matchYear && matchType && matchTopic && matchTab;
        });

        if (resultsCountEl) {
            resultsCountEl.textContent = filtered.length;
        }

        regulationsListContainer.innerHTML = '';

        if (filtered.length === 0) {
            regulationsListContainer.innerHTML = `
                <div style="text-align: center; padding: 3rem 1rem; color: var(--cce-text-muted);">
                    <i class="bi bi-search" style="font-size: 2.5rem; color: var(--cce-border); display: block; margin-bottom: 0.5rem;"></i>
                    <h4 style="font-size: 1.1rem; font-weight: 700;">${dict.noResultsTitle}</h4>
                    <p style="font-size: 0.88rem; margin-top: 0.25rem;">${dict.noResultsDesc}</p>
                </div>
            `;
            return;
        }

        filtered.forEach(reg => {
            const card = document.createElement('article');
            card.className = 'reg-card';

            const shortTitle = currentLang === 'en' ? reg.shortTitleEn : reg.shortTitle;
            const fullTitle = currentLang === 'en' ? reg.fullTitleEn : reg.fullTitle;
            const issuingAuth = currentLang === 'en' ? reg.issuingAuthorityEn : reg.issuingAuthority;
            const effDate = currentLang === 'en' ? reg.effectiveDateEn : reg.effectiveDate;
            
            // Status styling
            let statusText = currentLang === 'en' ? reg.statusEn : reg.statusId;
            let statusClass = 'status-applicable';
            let statusIcon = 'bi-check-circle-fill';

            if (reg.statusCode === 'revoked') {
                statusClass = 'status-revoked';
                statusIcon = 'bi-x-circle-fill';
            } else if (reg.statusCode === 'revised') {
                statusClass = 'status-revised';
                statusIcon = 'bi-pencil-square';
            }

            // Summary points (List format)
            const pointsList = currentLang === 'en' ? reg.summaryPointsEn : reg.summaryPoints;
            const pointsHtml = pointsList.map(pt => `<li><i class="bi bi-dot"></i> ${pt}</li>`).join('');

            card.innerHTML = `
                <!-- 1. TITLE & STATUS BADGE -->
                <div class="reg-card-top">
                    <div class="reg-title-box">
                        <div class="reg-short-badge">${shortTitle}</div>
                        <h3 class="reg-card-title" data-id="${reg.id}">${fullTitle}</h3>
                    </div>
                    <span class="status-badge ${statusClass}">
                        <i class="bi ${statusIcon}"></i> ${statusText}
                    </span>
                </div>

                <!-- 2. META DATA GRID (Number, Year, Issuing Authority, Effective Date) -->
                <div class="reg-meta-grid">
                    <div class="meta-item">
                        <span class="meta-label">${dict.lblRegNumber}:</span>
                        <span class="meta-value">No. ${reg.number}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">${dict.lblPubYear}:</span>
                        <span class="meta-value">${reg.year}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">${dict.lblAuthority}:</span>
                        <span class="meta-value">${issuingAuth}</span>
                    </div>
                    <div class="meta-item">
                        <span class="meta-label">${dict.lblEffectiveDate}:</span>
                        <span class="meta-value highlight-date"><i class="bi bi-calendar-check-fill"></i> ${effDate}</span>
                    </div>
                </div>

                <!-- 3. SUMMARY / EXTRACT (BULLET POINT LIST) -->
                <div class="reg-summary-section">
                    <div class="summary-label"><i class="bi bi-list-stars"></i> ${dict.lblSummaryExtract}:</div>
                    <ul class="summary-points-list">
                        ${pointsHtml}
                    </ul>
                </div>

                <!-- 4. ORIGINAL FILE (PDF / JDIH LINK) & ACTION BUTTON -->
                <div class="reg-card-footer">
                    <div class="original-file-links">
                        <a href="${reg.originalFileUrl}" target="_blank" rel="noopener" class="btn-file-link btn-jdih-link" title="Buka tautan di portal resmi JDIH POM">
                            <i class="bi bi-box-arrow-up-right"></i> ${dict.lblJdihLink}
                        </a>
                        <button type="button" class="btn-file-link btn-pdf-download" onclick="showToast('${dict.toastPdf}: ${reg.pdfFileName}')">
                            <i class="bi bi-file-earmark-pdf-fill"></i> ${dict.lblPdfDownload} (${reg.pdfSize})
                        </button>
                    </div>

                    <button type="button" class="btn-reg-action btn-reg-outline btn-detail" data-id="${reg.id}">
                        <i class="bi bi-eye"></i> ${dict.viewDetailBtn}
                    </button>
                </div>
            `;

            regulationsListContainer.appendChild(card);
        });

        // Event listener for opening detail modal
        document.querySelectorAll('.reg-card-title, .btn-detail').forEach(elem => {
            elem.addEventListener('click', function () {
                const regId = parseInt(this.getAttribute('data-id'));
                openRegulationModal(regId);
            });
        });
    }

    // ----------------------------------------------------------------------
    // 6. SEARCH & FILTER HANDLERS
    // ----------------------------------------------------------------------
    function triggerFilter() {
        currentFilter.keyword = searchInput.value.trim();
        currentFilter.agency = filterAgency.value;
        currentFilter.year = filterYear.value;
        currentFilter.type = filterType.value;
        currentFilter.topic = filterTopic.value;
        renderRegulations();
    }

    if (btnSearch) btnSearch.addEventListener('click', triggerFilter);

    if (searchInput) {
        searchInput.addEventListener('keyup', function (e) {
            if (e.key === 'Enter') triggerFilter();
        });
    }

    [filterAgency, filterYear, filterType, filterTopic].forEach(select => {
        if (select) select.addEventListener('change', triggerFilter);
    });

    if (btnResetFilter) {
        btnResetFilter.addEventListener('click', function () {
            searchInput.value = '';
            filterAgency.value = 'all';
            filterYear.value = 'all';
            filterType.value = 'all';
            filterTopic.value = 'all';

            currentFilter = { keyword: '', agency: 'all', year: 'all', type: 'all', topic: 'all', tab: 'all' };

            tabButtons.forEach(btn => btn.classList.remove('active'));
            if (tabButtons[0]) tabButtons[0].classList.add('active');

            topicCards.forEach(card => card.classList.remove('active'));
            if (topicCards[0]) topicCards[0].classList.add('active');

            renderRegulations();
            showToast(currentLang === 'en' ? 'Filters reset' : 'Filter berhasil direset');
        });
    }

    tabButtons.forEach(btn => {
        btn.addEventListener('click', function () {
            tabButtons.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentFilter.tab = this.getAttribute('data-tab');
            renderRegulations();
        });
    });

    topicCards.forEach(card => {
        card.addEventListener('click', function () {
            topicCards.forEach(c => c.classList.remove('active'));
            this.classList.add('active');
            const topic = this.getAttribute('data-topic');
            currentFilter.topic = topic;
            if (filterTopic) filterTopic.value = topic;
            renderRegulations();
        });
    });

    // ----------------------------------------------------------------------
    // 7. MODAL DETAIL POPUP VIEWER
    // ----------------------------------------------------------------------
    window.openRegulationModal = function (id) {
        const reg = regulationsData.find(r => r.id === id);
        if (!reg) return;

        const fullTitle = currentLang === 'en' ? reg.fullTitleEn : reg.fullTitle;
        const issuingAuth = currentLang === 'en' ? reg.issuingAuthorityEn : reg.issuingAuthority;
        const typeName = currentLang === 'en' ? reg.typeEn : reg.type;
        const topicName = currentLang === 'en' ? reg.topicEn : reg.topic;
        const statusName = currentLang === 'en' ? reg.statusEn : reg.statusId;
        const effDate = currentLang === 'en' ? reg.effectiveDateEn : reg.effectiveDate;
        const pointsList = currentLang === 'en' ? reg.summaryPointsEn : reg.summaryPoints;

        document.getElementById('modalRegTitle').textContent = fullTitle;
        document.getElementById('modalMetaId').textContent = '#' + reg.id;
        document.getElementById('modalMetaType').textContent = typeName;
        document.getElementById('modalMetaYear').textContent = reg.year;
        document.getElementById('modalMetaAgency').textContent = issuingAuth;
        document.getElementById('modalMetaTopic').textContent = topicName;
        document.getElementById('modalMetaStatus').textContent = statusName;
        document.getElementById('modalMetaPublished').textContent = effDate;
        document.getElementById('modalMetaTransition').textContent = "12 " + (currentLang === 'en' ? "Months" : "Bulan");

        const summaryHtml = `<ul style="margin: 0; padding-left: 1.25rem; display: flex; flex-direction: column; gap: 0.35rem;">` +
            pointsList.map(pt => `<li>${pt}</li>`).join('') +
            `</ul>`;

        document.getElementById('modalSummary').innerHTML = summaryHtml;
        document.getElementById('modalLegalBasis').textContent = reg.legalBasis;

        modalBackdrop.classList.add('active');
        document.body.style.overflow = 'hidden';
    };

    window.openHighlightModal = function () {
        openRegulationModal(1774);
    };

    function closeModal() {
        modalBackdrop.classList.remove('active');
        document.body.style.overflow = 'auto';
    }

    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalCloseFooterBtn) modalCloseFooterBtn.addEventListener('click', closeModal);

    if (modalBackdrop) {
        modalBackdrop.addEventListener('click', function (e) {
            if (e.target === modalBackdrop) closeModal();
        });
    }

    // ----------------------------------------------------------------------
    // 8. MOBILE DRAWER TOGGLE
    // ----------------------------------------------------------------------
    if (cceNavToggle && cceNavMenu) {
        cceNavToggle.addEventListener('click', function () {
            cceNavMenu.classList.toggle('active');
        });

        document.addEventListener('click', function (e) {
            if (!cceNavToggle.contains(e.target) && !cceNavMenu.contains(e.target)) {
                cceNavMenu.classList.remove('active');
            }
        });
    }

    // ----------------------------------------------------------------------
    // 9. TOAST NOTIFICATIONS
    // ----------------------------------------------------------------------
    window.showToast = function (msg) {
        if (typeof Swal !== 'undefined') {
            const Toast = Swal.mixin({
                toast: true,
                position: 'bottom-end',
                showConfirmButton: false,
                timer: 2500,
                timerProgressBar: true
            });
            Toast.fire({
                icon: 'info',
                title: msg
            });
        } else {
            console.log("CCE LOG:", msg);
        }
    };

    // ----------------------------------------------------------------------
    // 10. AUTOMATED JUMBOTRON CAROUSEL SLIDESHOW
    // ----------------------------------------------------------------------
    let currentSlideIdx = 0;
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.carousel-indicators .dot');
    let carouselTimer = null;

    function showSlide(index) {
        if (!slides || slides.length === 0) return;

        if (index >= slides.length) currentSlideIdx = 0;
        else if (index < 0) currentSlideIdx = slides.length - 1;
        else currentSlideIdx = index;

        slides.forEach((slide, idx) => {
            if (idx === currentSlideIdx) {
                slide.classList.add('active');
            } else {
                slide.classList.remove('active');
            }
        });

        dots.forEach((dot, idx) => {
            if (idx === currentSlideIdx) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    window.setCarouselSlide = function(index) {
        showSlide(index);
        resetCarouselTimer();
    };

    window.moveCarouselSlide = function(step) {
        showSlide(currentSlideIdx + step);
        resetCarouselTimer();
    };

    function startCarouselTimer() {
        if (slides && slides.length > 1) {
            carouselTimer = setInterval(() => {
                showSlide(currentSlideIdx + 1);
            }, 4500); // 4.5 seconds auto transition
        }
    }

    function resetCarouselTimer() {
        if (carouselTimer) clearInterval(carouselTimer);
        startCarouselTimer();
    }

    startCarouselTimer();

    // Initialize Default Language
    setLanguage('id');
});
