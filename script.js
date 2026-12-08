/* ==========================================================================
   IKRAM DAFFA — FULL BILINGUAL (ID / EN) & INTERACTION ENGINE (script.js)
   100% translation coverage: text, HTML inline emphasis, placeholders,
   tooltips, document <title>, modals, toasts, and page transition labels.
   ========================================================================== */

document.documentElement.classList.add("js-motion");

const I18N = {
  id: {
    /* Page Document Titles */
    page_title_index: "Ikram Daffa — Pengembang Web Full-Stack",
    page_title_about: "Tentang Saya — Ikram Daffa",
    page_title_skill: "Keahlian Teknis — Ikram Daffa",
    page_title_project: "Portofolio Proyek — Ikram Daffa",
    page_title_edu: "Riwayat Pendidikan — Ikram Daffa",
    page_title_cv: "Curriculum Vitae — Ikram Daffa Samudra Ghani",
    page_title_contact: "Kontak — Ikram Daffa",

    /* Shared Navbar & Controls */
    brand_role: "Pengembang Web Full-Stack",
    nav_home: "Beranda",
    nav_about: "Tentang Saya",
    nav_skill: "Keahlian",
    nav_project: "Proyek",
    nav_edu: "Pendidikan",
    nav_cv: "CV",
    nav_contact: "Kontak",
    tip_lang: "Ubah bahasa ke Inggris (EN)",
    tip_theme: "Ubah tema terang atau gelap",
    sr_menu: "Buka menu navigasi",
    btn_close: "Tutup",
    btn_open: "Buka",
    btn_copy: "Salin",
    loc_bogor_id: "Bogor, Indonesia",
    loc_bogor_jb: "Bogor, Jawa Barat",
    clock_label_local: "Waktu Lokal Bogor",
    footer_copy: "© 2026 Ikram Daffa — Pengembang Web Full-Stack",

    /* Home (index.html) */
    badge_status: "Pengembang Web Full-Stack",
    hero_headline: "Membangun aplikasi web modern dengan arsitektur tangguh dan antarmuka presisi.",
    hero_desc: "Saya Ikram Daffa, pengembang web Full-Stack yang berfokus menciptakan produk digital berkinerja tinggi menggunakan React, Next.js, TypeScript, Node.js, dan Laravel, mulai dari platform pembayaran QRIS & PPOB hingga dashboard analitik real-time.",
    btn_projects: "Jelajahi Proyek",
    btn_github: "Profil GitHub",
    btn_contact: "Hubungi Saya",

    sec_work_title: "Aplikasi Web Produksi di Ekosistem Cloud",
    sec_work_sub: "Tangkapan layar asli dari aplikasi yang telah dirilis penuh di Vercel beserta repositori kode sumbernya di GitHub.",
    sec_work_all: "Lihat Seluruh Proyek (5)",

    /* Projects (index.html & project.html) */
    proj_title: "Portofolio Aplikasi GitHub & Vercel",
    proj_lead: "Seluruh aplikasi di bawah ini berjalan aktif di lingkungan produksi Vercel dan terhubung langsung dengan repositori kode sumber di GitHub.",
    proj_all_github: "Semua Repositori GitHub",
    proj_filter_all: "Seluruh Proyek (5)",
    proj_filter_pay: "Platform Pembayaran, QRIS & PPOB (3)",
    proj_filter_web: "Profil Perusahaan & Sistem Inventaris (2)",
    badge_live: "Aktif",
    btn_live: "Buka Aplikasi Live",
    btn_repo: "Kode Sumber",
    btn_zoom: "Pratinjau Penuh",
    modal_default_title: "Pratinjau Aplikasi",
    tag_company_profile: "Profil Perusahaan",
    tag_responsive: "Desain Responsif",
    tag_inventory_crud: "CRUD Inventaris",
    tag_dynamic_qris: "QRIS Dinamis",

    p_drapay_title: "DraPay: Platform PPOB, Top-Up Gim & Pembayaran Digital",
    p_drapay_desc: "Platform layanan transaksi digital, pengisian pulsa, paket data, token PLN, dan voucher gim otomatis 24 jam berbasis Next.js serta Prisma ORM dengan pembayaran QRIS.",
    p_kebab_title: "KEBAB SIMPANG: Pemesanan Kuliner Online, QRIS & Dashboard Admin",
    p_kebab_desc: "Aplikasi pemesanan kuliner multi-halaman (12 halaman) dengan keranjang persisten, pembayaran QRIS Dinamis kode unik, pelacakan pesanan real-time, serta panel Admin KPI.",
    p_luck_title: "LuckVault: Platform Interaktif, Top-Up QRIS & Dompet Digital",
    p_luck_desc: "Aplikasi web interaktif terintegrasi dengan sinkronisasi akun lintas perangkat, pengisian saldo QRIS otomatis, penukaran voucher pulsa, dan pencatatan transaksi.",
    p_weld_title: "WELDPRO: Profil Perusahaan & Portofolio Bengkel Las Profesional",
    p_weld_desc: "Situs web profil perusahaan dan katalog fabrikasi konstruksi metal modern dengan galeri proyek dinamis serta alur konsultasi layanan yang responsif.",
    p_toko_title: "Aplikasi Toko Kelontong: Sistem Manajemen Produk & Inventaris",
    p_toko_desc: "Sistem pengelolaan katalog produk, autentikasi pengelola toko, dan pencatatan stok ritel terstruktur yang dibangun menggunakan Laravel 12 serta Bootstrap 5.",

    /* About (about.html) */
    about_title: "Tentang Ikram Daffa",
    about_lead: "Pengembang web Full-Stack yang mengutamakan kualitas arsitektur kode, kecepatan eksekusi aplikasi, dan ketepatan desain antarmuka pengguna.",
    about_card_bar: "Identitas Pengembang",
    about_lbl_name: "Nama",
    about_lbl_spec: "Spesialisasi",
    about_val_spec: "Pengembangan Web Full-Stack & UI/UX",
    about_lbl_email: "Alamat Email",
    about_h2: "Arsitektur Web Modern & Produk Siap Produksi",
    about_p1: "Saya berfokus merancang dan membangun aplikasi web yang memadukan desain antarmuka yang bersih dengan sistem backend yang andal. Pengalaman pengembangan saya mencakup pembuatan platform transaksi digital PPOB, sistem pemesanan multi-halaman berintegrasi QRIS otomatis, hingga dashboard analitik real-time.",
    about_p2_html: "Setiap proyek dibangun menggunakan standar ekosistem modern seperti <strong>React, Next.js, TypeScript, Node.js/Express, dan Laravel</strong>, didukung manajemen basis data relasional (PostgreSQL, Prisma, MySQL) serta deployment serverless di <strong>Vercel</strong>.",
    about_acc_bar_l: "Bidang Fokus & Pendekatan Teknis",
    about_acc_bar_r: "Arsitektur Sistem",
    about_acc_1_q: "Pengembangan Aplikasi Full-Stack & Cloud",
    about_acc_1_a_html: "Merancang arsitektur aplikasi ujung-ke-ujung dengan <strong>Next.js, React, Node.js/Express, serta Laravel</strong> yang terhubung pada basis data PostgreSQL (Neon), Prisma ORM, MySQL, dan Upstash Redis.",
    about_acc_2_q: "Integrasi QRIS, PPOB & Dashboard Operasional",
    about_acc_2_a: "Mengimplementasikan alur pembayaran QRIS dengan verifikasi nominal unik, pelacakan status transaksi multi-tahap, pengelolaan dompet digital, serta ekspor laporan penjualan terstruktur.",
    about_acc_3_q: "Dokumentasi Repositori & Akses Produksi",
    about_acc_3_a: "Seluruh proyek utama terdokumentasi di GitHub dan telah di-deploy ke lingkungan produksi Vercel sehingga dapat diuji kapan saja.",
    about_btn_live_proj: "Lihat Proyek Live",
    about_btn_open_gh: "Buka GitHub",

    /* Skills (skill.html) */
    skill_title: "Spesialisasi Teknis & Perangkat Pengembangan",
    skill_lead: "Bahasa pemrograman, kerangka kerja modern, basis data relasional, serta infrastruktur cloud yang menopang setiap aplikasi produksi saya.",
    skill_tab_1: "Frontend & Antarmuka Modern",
    skill_tab_2: "Backend, ORM & Basis Data",
    skill_tab_3: "Cloud, Pembayaran & Ekosistem Kerja",

    sk_fe_1_tag: "Framework Utama",
    sk_fe_1_desc: "Pembangunan aplikasi web full-stack modern dengan App Router, komponen sisi server dan klien, serta optimasi performa produksi.",
    sk_fe_2_tag: "Bahasa Utama",
    sk_fe_2_desc: "Penulisan kode yang aman terhadap tipe data (type-safe), pengelolaan state aplikasi kompleks, serta interaksi antarmuka dinamis.",
    sk_fe_3_tag: "Styling & UI/UX",
    sk_fe_3_desc: "Perancangan antarmuka responsif, sistem tema adaptif terang/gelap, serta pembuatan prototipe tata letak presisi.",
    sk_fe_4_tag: "Fondasi Web",
    sk_fe_4_desc: "Struktur dokumen web semantik, transisi antarmuka yang halus, serta perakitan bundel frontend berkecepatan tinggi.",

    sk_be_1_tag: "Runtime & API",
    sk_be_1_desc: "Pembuatan REST API berkinerja tinggi, pemrosesan pesanan multi-tahap, autentikasi sesi, serta pengelolaan ekspor data laporan.",
    sk_be_2_tag: "Framework PHP",
    sk_be_2_desc: "Pengembangan aplikasi manajemen inventaris dan katalog produk berarsitektur MVC yang rapi dan terstruktur.",
    sk_be_3_tag: "Basis Data & ORM",
    sk_be_3_desc: "Pemodelan skema relasional, migrasi basis data terkelola dengan Prisma ORM, serta penyimpanan hybrid dengan SQLite & Upstash Redis.",

    sk_cl_1_tag: "Cloud & Hosting",
    sk_cl_1_desc: "Otomatisasi rilis aplikasi produksi dari repositori GitHub ke jaringan edge dan serverless Vercel secara berkesinambungan.",
    sk_cl_2_title: "Integrasi QRIS, PPOB & E-Wallet",
    sk_cl_2_tag: "Transaksi Digital",
    sk_cl_2_desc: "Perancangan sistem verifikasi pembayaran kode unik 3 digit, alur top-up gim/pulsa, serta pencatatan mutasi saldo pengguna.",
    sk_cl_3_tag: "Manajemen Kode",
    sk_cl_3_desc: "Pengelolaan versi kode sumber yang terstruktur, dokumentasi teknis repositori, serta proses debugging sistematis.",

    /* Education (education.html) */
    edu_title: "Riwayat Pendidikan Formal",
    edu_lead: "Perjalanan akademik dari jenjang pendidikan dasar hingga pendalaman bidang Rekayasa Perangkat Lunak.",
    edu_panel_title: "Fokus Studi & Kurikulum Keahlian",
    edu_lbl_school: "Institusi Aktif",
    edu_lbl_program: "Bidang Keahlian",
    edu_val_program: "Rekayasa Perangkat Lunak (RPL)",
    edu_lbl_location: "Lokasi",
    edu_focus_h3: "Bidang Pendalaman Teknis",
    edu_f1_title: "Rekayasa Aplikasi Web Full-Stack",
    edu_f1_desc: "Pengembangan aplikasi web modern sisi klien dan server menggunakan React, Next.js, Node.js, serta Laravel.",
    edu_f2_title: "Arsitektur Basis Data Relasional",
    edu_f2_desc: "Pemodelan skema data, relasi tabel, kueri SQL, serta integrasi ORM dengan PostgreSQL, MySQL, dan Prisma.",
    edu_f3_title: "Algoritma, API & Manajemen Kode",
    edu_f3_desc: "Pemrograman terstruktur, integrasi pembayaran digital QRIS, pengelolaan versi Git, dan rilis cloud di Vercel.",
    edu_btn_projects: "Lihat Implementasi Proyek",
    edu_btn_cv: "Buka Curriculum Vitae",
    edu_1_year: "2025 — Sekarang",
    edu_1_badge: "Pendidikan Aktif",
    edu_1_major: "Kompetensi Keahlian: Rekayasa Perangkat Lunak (RPL) — Bogor",
    edu_1_desc: "Mendalami rekayasa aplikasi web full-stack, arsitektur basis data relasional, algoritma pemrograman terstruktur, serta desain antarmuka pengguna modern.",
    edu_2_desc: "Menempuh pendidikan menengah pertama dalam lingkungan pendidikan terpadu yang menekankan pembentukan karakter, kedisiplinan, serta etika akademik.",
    edu_3_desc: "Mengembangkan kemandirian belajar, kemampuan adaptasi, manajemen waktu yang teratur, serta tanggung jawab dalam kegiatan akademik dan kepesantrenan.",
    edu_4_desc: "Menyelesaikan pendidikan dasar dengan pembiasaan kedisiplinan, ketekunan belajar, serta penguatan dasar akademik.",

    /* CV Page (cv.html — Formal Monochrome Sheet + PDF) */
    cv_title: "Curriculum Vitae",
    cv_lead: "Tinjau dokumen Curriculum Vitae formal di bawah ini atau unduh berkas cetak A4 resmi dalam format PDF.",
    cv_btn_dl: "Unduh CV (PDF)",
    cv_btn_open: "Buka PDF Penuh",
    cv_tab_digital: "Lembar CV Formal",
    cv_tab_pdf: "Pratinjau Dokumen PDF (A4)",
    cv_pdf_bar_r: "Dokumen Cetak A4 (1 Halaman)",

    cv_doc_role: "Full-Stack Web Developer",
    cv_doc_portfolio_lbl: "Portofolio:",
    cv_sec_summary: "Ringkasan Profesional",
    cv_doc_summary: "Pengembang aplikasi web Full-Stack yang berfokus pada perancangan perangkat lunak modern, terstruktur, dan siap produksi menggunakan ekosistem React, Next.js, TypeScript, Node.js, serta Laravel. Berpengalaman membangun sistem transaksi digital terintegrasi pembayaran QRIS dan PPOB, perancangan basis data relasional (PostgreSQL, Prisma ORM, MySQL), dashboard operasional real-time, serta manajemen rilis aplikasi berbasis cloud di Vercel.",
    cv_sec_skills: "Keahlian Teknis",
    cv_sk_1_html: "<strong>Frontend &amp; Antarmuka:</strong> React 19, Next.js 15, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap 5, Vite, Figma",
    cv_sk_2_html: "<strong>Backend &amp; Basis Data:</strong> Node.js, Express 5, Laravel 12, PHP, Prisma ORM, PostgreSQL (Neon), MySQL, SQLite, Upstash Redis",
    cv_sk_3_html: "<strong>Cloud &amp; Integrasi Sistem:</strong> Vercel Serverless, Integrasi QRIS &amp; PPOB, Google OAuth, REST API, Git, GitHub, Visual Studio Code",
    cv_sk_4_html: "<strong>Kompetensi &amp; Bahasa:</strong> Analisis Sistem, Problem Solving, Debugging Terstruktur, Koordinasi Tim; Bahasa Indonesia (Utama), Inggris (Teknis)",
    cv_sec_projects: "Pengalaman Proyek & Pengembangan Sistem",
    cv_p1_b1: "Mengembangkan aplikasi transaksi produk digital otomatis 24 jam untuk layanan pulsa, paket data, token PLN, e-wallet, dan voucher gim.",
    cv_p1_b2: "Mengintegrasikan metode pembayaran QRIS, pengelolaan katalog produk berbasis Prisma ORM, serta fitur pelacakan status pesanan pelanggan.",
    cv_p2_b1: "Membangun platform pemesanan multi-halaman (12 halaman) dengan keranjang belanja persisten dan verifikasi pembayaran QRIS kode unik 3 digit.",
    cv_p2_b2: "Merancang pelacakan status pesanan 4 tahap secara real-time serta halaman Admin KPI lengkap dengan fitur ekspor laporan penjualan CSV.",
    cv_p3_b1: "Merancang sistem autentikasi pengguna menggunakan Google OAuth disertai sinkronisasi data akun dan mutasi saldo lintas perangkat.",
    cv_p3_b2: "Mengimplementasikan alur pengisian saldo otomatis berbasis QRIS serta sistem penukaran voucher pulsa dan dompet digital.",
    cv_p4_b1: "Merancang antarmuka profil perusahaan konstruksi metal yang responsif di berbagai perangkat, dilengkapi galeri proyek dan alur konsultasi layanan.",
    cv_p5_b1: "Membangun aplikasi pengelolaan data produk, autentikasi pengelola toko, serta pencatatan stok inventaris ritel berarsitektur MVC Laravel 12.",
    cv_sec_edu: "Pendidikan",
    cv_edu_smk_yr: "2025 – Sekarang",
    cv_edu_smk_sub: "Kompetensi Keahlian: Rekayasa Perangkat Lunak (RPL)",

    /* Contact (contact.html) */
    contact_title: "Saluran Komunikasi Resmi",
    contact_lead: "Silakan hubungi saya melalui formulir pesan cepat atau tautan akun resmi di bawah ini untuk diskusi mengenai pengembangan perangkat lunak.",
    contact_box_h2: "Kontak & Profil Resmi",
    contact_box_p: "Salin alamat kontak dengan satu klik atau kunjungi akun resmi saya melalui saluran berikut:",
    contact_lbl_email: "Email Resmi",
    contact_lbl_phone: "Telepon / WhatsApp",
    contact_form_bar: "Formulir Pengiriman Pesan",
    contact_lbl_sender: "Nama Lengkap / Instansi",
    contact_ph_sender: "Contoh: Budi Santoso / PT Teknologi",
    contact_lbl_sender_mail: "Alamat Email",
    contact_ph_sender_mail: "nama@perusahaan.com",
    contact_lbl_msg: "Isi Pesan",
    contact_ph_msg: "Tuliskan pesan atau pertanyaan Anda di sini...",
    contact_btn_wa: "Kirim Pesan via WhatsApp",
    contact_btn_mail: "Kirim melalui Email"
  },

  en: {
    /* Page Document Titles */
    page_title_index: "Ikram Daffa — Full-Stack Web Developer",
    page_title_about: "About — Ikram Daffa",
    page_title_skill: "Technical Skills — Ikram Daffa",
    page_title_project: "Project Portfolio — Ikram Daffa",
    page_title_edu: "Education — Ikram Daffa",
    page_title_cv: "Curriculum Vitae — Ikram Daffa Samudra Ghani",
    page_title_contact: "Contact — Ikram Daffa",

    /* Shared Navbar & Controls */
    brand_role: "Full-Stack Web Developer",
    nav_home: "Home",
    nav_about: "About",
    nav_skill: "Skills",
    nav_project: "Projects",
    nav_edu: "Education",
    nav_cv: "CV",
    nav_contact: "Contact",
    tip_lang: "Switch language to Indonesian (ID)",
    tip_theme: "Toggle light or dark theme",
    sr_menu: "Open navigation menu",
    btn_close: "Close",
    btn_open: "Open",
    btn_copy: "Copy",
    loc_bogor_id: "Bogor, Indonesia",
    loc_bogor_jb: "Bogor, West Java",
    clock_label_local: "Bogor Local Time",
    footer_copy: "© 2026 Ikram Daffa — Full-Stack Web Developer",

    /* Home (index.html) */
    badge_status: "Full-Stack Web Developer",
    hero_headline: "Engineering modern web applications with solid architecture and refined interfaces.",
    hero_desc: "I am Ikram Daffa, a Full-Stack Web Developer building high-performance digital products with React, Next.js, TypeScript, Node.js, and Laravel, spanning automated QRIS & PPOB payment platforms to real-time analytics dashboards.",
    btn_projects: "Explore Projects",
    btn_github: "GitHub Profile",
    btn_contact: "Contact Me",

    sec_work_title: "Production Web Applications in the Cloud",
    sec_work_sub: "Live production captures of applications deployed on Vercel alongside their open-source repositories on GitHub.",
    sec_work_all: "View All Projects (5)",

    /* Projects (index.html & project.html) */
    proj_title: "GitHub Repositories & Live Vercel Apps",
    proj_lead: "Every application below is actively running in production on Vercel and linked directly to its source code repository on GitHub.",
    proj_all_github: "All GitHub Repositories",
    proj_filter_all: "All Projects (5)",
    proj_filter_pay: "Payment, QRIS & PPOB Platforms (3)",
    proj_filter_web: "Company Profile & Inventory Systems (2)",
    badge_live: "Live",
    btn_live: "Open Live App",
    btn_repo: "Source Code",
    btn_zoom: "Full Preview",
    modal_default_title: "Application Preview",
    tag_company_profile: "Company Profile",
    tag_responsive: "Responsive Design",
    tag_inventory_crud: "Inventory CRUD",
    tag_dynamic_qris: "Dynamic QRIS",

    p_drapay_title: "DraPay: PPOB, Game Top-Up & Digital Payment Platform",
    p_drapay_desc: "24/7 automated digital transaction platform for mobile credit, data plans, electricity tokens, and game vouchers built with Next.js, Prisma ORM, and QRIS.",
    p_kebab_title: "KEBAB SIMPANG: Online Culinary Ordering, QRIS & Admin Dashboard",
    p_kebab_desc: "12-page culinary ordering platform featuring persistent cart state, dynamic QRIS checkout, real-time order status tracking, and an Admin KPI dashboard.",
    p_luck_title: "LuckVault: Interactive Web Platform, QRIS Top-Up & Digital Wallet",
    p_luck_desc: "Interactive web application featuring cross-device account synchronization, automated QRIS balance top-ups, mobile voucher redemptions, and ledger tracking.",
    p_weld_title: "WELDPRO: Welding & Metal Fabrication Company Profile",
    p_weld_desc: "Modern industrial company profile and metal fabrication showcase with dynamic project galleries and responsive client consultation flows.",
    p_toko_title: "Toko Kelontong App: Retail Product & Inventory Management",
    p_toko_desc: "Structured product catalog, store administrator authentication, and retail stock management system built with Laravel 12 and Bootstrap 5.",

    /* About (about.html) */
    about_title: "About Ikram Daffa",
    about_lead: "Full-Stack Web Developer dedicated to clean code architecture, fast application execution, and precise user interface craftsmanship.",
    about_card_bar: "Developer Identity",
    about_lbl_name: "Name",
    about_lbl_spec: "Specialization",
    about_val_spec: "Full-Stack Web Development & UI/UX",
    about_lbl_email: "Email Address",
    about_h2: "Modern Web Architecture & Production-Ready Software",
    about_p1: "I focus on designing and building web applications that pair clean, intuitive interfaces with dependable backend systems. My engineering work spans digital PPOB transaction platforms, multi-page ordering systems with automated QRIS checkout, and real-time operational analytics dashboards.",
    about_p2_html: "Every project is built on modern ecosystem standards including <strong>React, Next.js, TypeScript, Node.js/Express, and Laravel</strong>, backed by relational database management (PostgreSQL, Prisma, MySQL) and serverless deployments on <strong>Vercel</strong>.",
    about_acc_bar_l: "Core Focus & Technical Approach",
    about_acc_bar_r: "System Architecture",
    about_acc_1_q: "Full-Stack Application & Cloud Engineering",
    about_acc_1_a_html: "Architecting end-to-end web applications with <strong>Next.js, React, Node.js/Express, and Laravel</strong> connected to PostgreSQL (Neon), Prisma ORM, MySQL, and Upstash Redis.",
    about_acc_2_q: "QRIS, PPOB & Operational Dashboard Integration",
    about_acc_2_a: "Implementing dynamic QRIS payment verification with unique amount codes, multi-stage order tracking, digital wallet ledgers, and structured sales report exports.",
    about_acc_3_q: "Repository Documentation & Production Access",
    about_acc_3_a: "All major projects are documented on GitHub and deployed to production on Vercel for immediate live inspection.",
    about_btn_live_proj: "View Live Projects",
    about_btn_open_gh: "Open GitHub",

    /* Skills (skill.html) */
    skill_title: "Technical Specializations & Development Stack",
    skill_lead: "Core programming languages, modern web frameworks, relational database engines, and cloud infrastructure powering every production build.",
    skill_tab_1: "Frontend & Modern Interfaces",
    skill_tab_2: "Backend, ORM & Databases",
    skill_tab_3: "Cloud, Payments & Developer Workflow",

    sk_fe_1_tag: "Core Framework",
    sk_fe_1_desc: "Building full-stack web applications with the Next.js App Router, server and client components, and production performance optimization.",
    sk_fe_2_tag: "Core Languages",
    sk_fe_2_desc: "Writing type-safe application logic, managing complex client state, and delivering responsive interactive user experiences.",
    sk_fe_3_tag: "Styling & UI/UX",
    sk_fe_3_desc: "Crafting responsive layouts, adaptive light and dark theme systems, and high-precision interface prototypes.",
    sk_fe_4_tag: "Web Foundations",
    sk_fe_4_desc: "Semantic HTML5 document architecture, smooth CSS interface transitions, and fast frontend bundling.",

    sk_be_1_tag: "Runtime & API",
    sk_be_1_desc: "Engineering fast REST APIs, multi-stage order processing workflows, session authentication, and automated report generation.",
    sk_be_2_tag: "PHP Framework",
    sk_be_2_desc: "Developing structured MVC product catalog and retail inventory management applications with Laravel 12.",
    sk_be_3_tag: "Databases & ORM",
    sk_be_3_desc: "Relational schema modeling, managed database migrations with Prisma ORM, and hybrid data persistence using SQLite and Upstash Redis.",

    sk_cl_1_tag: "Cloud & Hosting",
    sk_cl_1_desc: "Continuous production deployment pipelines from GitHub repositories to Vercel's global edge and serverless runtime.",
    sk_cl_2_title: "QRIS, PPOB & E-Wallet Integration",
    sk_cl_2_tag: "Digital Payments",
    sk_cl_2_desc: "Designing 3-digit unique QRIS payment verification flows, automated game and mobile credit top-ups, and user balance ledgers.",
    sk_cl_3_tag: "Version Control",
    sk_cl_3_desc: "Structured Git version control, technical repository documentation, and systematic browser and server debugging.",

    /* Education (education.html) */
    edu_title: "Formal Education History",
    edu_lead: "Academic progression from primary school through specialized vocational training in Software Engineering.",
    edu_panel_title: "Academic Focus & Core Curriculum",
    edu_lbl_school: "Current Institution",
    edu_lbl_program: "Specialization",
    edu_val_program: "Software Engineering",
    edu_lbl_location: "Location",
    edu_focus_h3: "Core Technical Subjects",
    edu_f1_title: "Full-Stack Web Application Engineering",
    edu_f1_desc: "Client and server web application development using React, Next.js, Node.js, and Laravel.",
    edu_f2_title: "Relational Database Architecture",
    edu_f2_desc: "Data schema modeling, relational tables, SQL queries, and ORM integration with PostgreSQL, MySQL, and Prisma.",
    edu_f3_title: "Algorithms, REST APIs & Version Control",
    edu_f3_desc: "Structured programming, automated QRIS payment integration, Git version control, and cloud deployments on Vercel.",
    edu_btn_projects: "View Project Implementations",
    edu_btn_cv: "Open Curriculum Vitae",
    edu_1_year: "2025 — Present",
    edu_1_badge: "Current",
    edu_1_major: "Major: Software Engineering — Bogor",
    edu_1_desc: "Studying full-stack web application engineering, relational database architecture, structured programming algorithms, and modern user interface design.",
    edu_2_desc: "Completed junior secondary education in an integrated academic environment emphasizing discipline, character development, and academic ethics.",
    edu_3_desc: "Developed independent learning habits, adaptability, structured time management, and personal responsibility in an academic boarding environment.",
    edu_4_desc: "Completed primary education building strong foundational literacy, numeracy, discipline, and study habits.",

    /* CV Page (cv.html — Formal Monochrome Sheet + PDF) */
    cv_title: "Curriculum Vitae",
    cv_lead: "Review the formal Curriculum Vitae below or download the print-ready A4 document in PDF format.",
    cv_btn_dl: "Download CV (PDF)",
    cv_btn_open: "Open Full PDF",
    cv_tab_digital: "Formal Digital CV",
    cv_tab_pdf: "PDF Document Preview (A4)",
    cv_pdf_bar_r: "Print-Ready A4 Document (1 Page)",

    cv_doc_role: "Full-Stack Web Developer",
    cv_doc_portfolio_lbl: "Portfolio:",
    cv_sec_summary: "Professional Summary",
    cv_doc_summary: "Full-Stack Web Developer focused on architecting modern, structured, and production-ready web software using React, Next.js, TypeScript, Node.js, and Laravel. Experienced in building digital transaction platforms integrated with QRIS and PPOB payment flows, relational database schemas (PostgreSQL, Prisma ORM, MySQL), real-time operational dashboards, and cloud deployments on Vercel.",
    cv_sec_skills: "Technical Skills",
    cv_sk_1_html: "<strong>Frontend &amp; Interfaces:</strong> React 19, Next.js 15, TypeScript, JavaScript (ES6+), HTML5, CSS3, Tailwind CSS, Bootstrap 5, Vite, Figma",
    cv_sk_2_html: "<strong>Backend &amp; Databases:</strong> Node.js, Express 5, Laravel 12, PHP, Prisma ORM, PostgreSQL (Neon), MySQL, SQLite, Upstash Redis",
    cv_sk_3_html: "<strong>Cloud &amp; System Integration:</strong> Vercel Serverless, QRIS &amp; PPOB Payment Flows, Google OAuth, REST APIs, Git, GitHub, Visual Studio Code",
    cv_sk_4_html: "<strong>Core Competencies &amp; Languages:</strong> System Analysis, Problem Solving, Structured Debugging, Team Coordination; Indonesian (Native), English (Technical)",
    cv_sec_projects: "Project & System Development Experience",
    cv_p1_b1: "Engineered a 24/7 automated digital product platform covering mobile credit, data packages, utility tokens, e-wallets, and game vouchers.",
    cv_p1_b2: "Integrated QRIS payment checkout, Prisma ORM product catalog management, and real-time customer order status tracking.",
    cv_p2_b1: "Built a 12-page online culinary ordering platform featuring persistent shopping cart state and 3-digit unique QRIS payment verification.",
    cv_p2_b2: "Designed 4-stage real-time order progress tracking and an Admin KPI dashboard complete with CSV sales report exports.",
    cv_p3_b1: "Architected Google OAuth user authentication paired with cross-device account balance and transaction history synchronization.",
    cv_p3_b2: "Implemented automated QRIS balance top-up workflows alongside mobile credit voucher and digital wallet redemptions.",
    cv_p4_b1: "Designed a responsive industrial metal fabrication company profile featuring dynamic project galleries and streamlined client inquiry flows.",
    cv_p5_b1: "Built a retail product management, store authentication, and stock tracking system structured on Laravel 12 MVC and Bootstrap 5.",
    cv_sec_edu: "Education",
    cv_edu_smk_yr: "2025 – Present",
    cv_edu_smk_sub: "Major: Software Engineering",

    /* Contact (contact.html) */
    contact_title: "Official Communication Channels",
    contact_lead: "Reach out via the direct message form or verified accounts below regarding software engineering inquiries.",
    contact_box_h2: "Official Contact & Profiles",
    contact_box_p: "Copy contact details in one click or visit my verified accounts through the channels below:",
    contact_lbl_email: "Official Email",
    contact_lbl_phone: "Phone / WhatsApp",
    contact_form_bar: "Direct Message Form",
    contact_lbl_sender: "Full Name / Organization",
    contact_ph_sender: "Example: Alex Morgan / Acme Tech",
    contact_lbl_sender_mail: "Email Address",
    contact_ph_sender_mail: "name@company.com",
    contact_lbl_msg: "Message",
    contact_ph_msg: "Write your message or inquiry here...",
    contact_btn_wa: "Send via WhatsApp",
    contact_btn_mail: "Send via Email"
  }
};

const PAGE_LABELS = {
  id: {
    "index.html": "Beranda",
    "about.html": "Tentang Saya",
    "skill.html": "Keahlian",
    "project.html": "Proyek",
    "education.html": "Pendidikan",
    "cv.html": "Curriculum Vitae",
    "contact.html": "Kontak"
  },
  en: {
    "index.html": "Home",
    "about.html": "About",
    "skill.html": "Skills",
    "project.html": "Projects",
    "education.html": "Education",
    "cv.html": "Curriculum Vitae",
    "contact.html": "Contact"
  }
};

(function initPortfolio() {
  // 1. Theme Persistence
  const savedTheme = localStorage.getItem("ikram_formal_theme") || "light";
  const themeSwitch = document.getElementById("themeSwitch");
  applyTheme(savedTheme);

  if (themeSwitch) {
    themeSwitch.checked = savedTheme === "dark";
    themeSwitch.addEventListener("change", () => {
      const next = themeSwitch.checked ? "dark" : "light";
      applyTheme(next);
      const isEn = (document.documentElement.getAttribute("lang") || "id") === "en";
      showToast(
        next === "dark"
          ? (isEn ? "Dark mode enabled" : "Mode gelap diaktifkan")
          : (isEn ? "Light mode enabled" : "Mode terang diaktifkan")
      );
    });
  }

  // 2. Language Persistence
  const savedLang = localStorage.getItem("ikram_formal_lang") || "id";
  applyLanguage(savedLang);

  const langBtn = document.getElementById("langToggle");
  if (langBtn) {
    langBtn.addEventListener("click", () => {
      const cur = document.documentElement.getAttribute("lang") || "id";
      const next = cur === "id" ? "en" : "id";
      applyLanguage(next);
      updateClock();
      showToast(next === "id" ? "Bahasa Indonesia aktif" : "English language active");
    });
  }

  // 3. Uiverse Cursor-Tracking Spotlight on Cards
  document.querySelectorAll(".spotlight-card").forEach(card => {
    card.addEventListener("pointermove", e => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
      card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
  });

  // 4. Interactive Project Screenshot Lightbox
  initScreenshotPreviewModal();

  // 5. Smooth Page Transition Curtain
  initPageTransitions();

  // 6. Live Bogor Timepiece (Tabular-nums, multi-placement across all 7 pages)
  function updateClock() {
    const isEn = (document.documentElement.getAttribute("lang") || "id") === "en";
    const tzLabel = isEn ? "UTC+7" : "WIB";
    let fullTime = `--:--:-- ${tzLabel}`;
    let shortTime = `--:-- ${tzLabel}`;

    try {
      const now = new Date();
      const hms = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(now);
      const hm = hms.slice(0, 5);
      fullTime = `${hms} ${tzLabel}`;
      shortTime = `${hm} ${tzLabel}`;
    } catch (_) {
      fullTime = tzLabel;
      shortTime = tzLabel;
    }

    document.querySelectorAll("[data-clock]").forEach(el => {
      const fmt = el.getAttribute("data-clock");
      if (fmt === "short-city") {
        el.textContent = `Bogor, ${shortTime}`;
      } else if (fmt === "city-full") {
        el.textContent = `Bogor, ${fullTime}`;
      } else {
        el.textContent = fullTime;
      }
    });
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 7. Copy Buttons
  document.querySelectorAll("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      const isEn = (document.documentElement.getAttribute("lang") || "id") === "en";
      try {
        await navigator.clipboard.writeText(text);
        showToast(isEn ? `Copied to clipboard: ${text}` : `Disalin ke papan klip: ${text}`);
      } catch (_) {
        showToast(text);
      }
    });
  });

  // 8. Project Filter Buttons (with smooth panel settle)
  const filterBtns = document.querySelectorAll("[data-filter]");
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const group = btn.getAttribute("data-filter");
        filterBtns.forEach(b => b.classList.remove("active-filter"));
        btn.classList.add("active-filter");
        let idx = 0;
        document.querySelectorAll("[data-cat]").forEach(card => {
          const cat = card.getAttribute("data-cat") || "";
          const show = group === "all" || cat.includes(group);
          card.style.display = show ? "" : "none";
          if (show) {
            card.classList.remove("panel-animate-in");
            void card.offsetWidth;
            card.style.animationDelay = `${Math.min(idx * 45, 180)}ms`;
            card.classList.add("panel-animate-in");
            idx++;
          }
        });
      });
    });
  }

  // 8b. Smooth Tab Panel Transitions & Staggered Scroll Reveal
  document.querySelectorAll("[role='tab'][data-tabs-target]").forEach(tab => {
    tab.addEventListener("click", () => {
      const targetSel = tab.getAttribute("data-tabs-target");
      if (!targetSel) return;
      const panel = document.querySelector(targetSel);
      if (panel) {
        panel.classList.remove("panel-animate-in");
        void panel.offsetWidth;
        panel.classList.add("panel-animate-in");
      }
    });
  });

  initFluidScrollReveal();

  // 9. Contact Form Dispatch (Localized ID / EN)
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();
      const isEn = (document.documentElement.getAttribute("lang") || "id") === "en";
      const name = (document.getElementById("senderName")?.value || "").trim();
      const email = (document.getElementById("senderEmail")?.value || "").trim();
      const msg = (document.getElementById("senderMsg")?.value || "").trim();
      const waText = isEn
        ? `Hello Ikram Daffa, my name is *${name}* (${email}).%0A%0A${encodeURIComponent(msg)}`
        : `Selamat pagi/siang/sore Ikram Daffa, saya *${name}* (${email}).%0A%0A${encodeURIComponent(msg)}`;
      window.open(`https://wa.me/6285183125418?text=${waText}`, "_blank", "noopener");
      showToast(isEn ? "Opening WhatsApp..." : "Membuka WhatsApp...");
    });

    document.getElementById("sendMailBtn")?.addEventListener("click", () => {
      const isEn = (document.documentElement.getAttribute("lang") || "id") === "en";
      const name = (document.getElementById("senderName")?.value || (isEn ? "Sender" : "Pengirim")).trim();
      const email = (document.getElementById("senderEmail")?.value || "").trim();
      const msg = (document.getElementById("senderMsg")?.value || "").trim();
      const subject = encodeURIComponent(
        isEn ? `Portfolio Inquiry — ${name}` : `Pesan melalui Portofolio Web — ${name}`
      );
      const body = encodeURIComponent(
        isEn
          ? `Dear Ikram Daffa,\n\nName / Organization: ${name}\nEmail: ${email}\n\nMessage:\n${msg}`
          : `Yth. Ikram Daffa,\n\nNama / Instansi: ${name}\nEmail: ${email}\n\nPesan:\n${msg}`
      );
      window.location.href = `mailto:eldafdra@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();

function initScreenshotPreviewModal() {
  const modal = document.getElementById("preview-modal");
  if (!modal) return;

  const imgEl = document.getElementById("previewModalImg");
  const titleEl = document.getElementById("previewModalTitle");
  const liveEl = document.getElementById("previewModalLive");
  const repoEl = document.getElementById("previewModalRepo");

  document.querySelectorAll("[data-preview-src]").forEach(trigger => {
    trigger.addEventListener("click", () => {
      const isEn = (document.documentElement.getAttribute("lang") || "id") === "en";
      const src = trigger.getAttribute("data-preview-src");
      const titleKey = trigger.getAttribute("data-preview-key");
      const dict = I18N[isEn ? "en" : "id"];
      const title = (titleKey && dict[titleKey]) || trigger.getAttribute("data-preview-title") || dict.modal_default_title;
      const live = trigger.getAttribute("data-preview-live") || "#";
      const repo = trigger.getAttribute("data-preview-repo") || "#";

      if (imgEl && src) {
        imgEl.src = src;
        imgEl.alt = title;
      }
      if (titleEl) titleEl.textContent = title;
      if (liveEl) liveEl.href = live;
      if (repoEl) repoEl.href = repo;
    });
  });
}

function initPageTransitions() {
  const bar = document.createElement("div");
  bar.className = "page-transition-bar";
  document.body.appendChild(bar);

  const curtain = document.createElement("div");
  curtain.className = "page-curtain";
  curtain.innerHTML = `
    <div class="page-curtain__pill">
      <span class="page-curtain__dot"></span>
      <span id="curtainLabel">Memuat halaman...</span>
    </div>
  `;
  document.body.appendChild(curtain);

  window.addEventListener("pageshow", () => {
    document.body.classList.remove("is-leaving");
    curtain.classList.remove("entering");
    bar.classList.remove("active");
  });

  document.addEventListener("click", e => {
    const link = e.target.closest("a[href]");
    if (!link) return;

    const href = link.getAttribute("href");
    if (!href) return;

    if (
      link.hasAttribute("download") ||
      link.getAttribute("target") === "_blank" ||
      e.metaKey || e.ctrlKey || e.shiftKey || e.altKey ||
      href.startsWith("#") ||
      href.startsWith("http") ||
      href.startsWith("mailto:") ||
      href.startsWith("tel:") ||
      !href.endsWith(".html")
    ) {
      return;
    }

    const currentFile = (location.pathname.split("/").pop() || "index.html").toLowerCase();
    if (href.toLowerCase() === currentFile) return;

    e.preventDefault();
    const lang = document.documentElement.getAttribute("lang") === "en" ? "en" : "id";
    const labelMap = PAGE_LABELS[lang];
    const destName = labelMap[href.toLowerCase()] || (lang === "en" ? "Page" : "Halaman");
    const labelEl = document.getElementById("curtainLabel");
    if (labelEl) {
      labelEl.textContent = lang === "en" ? `Opening ${destName}...` : `Membuka ${destName}...`;
    }

    bar.classList.add("active");
    document.body.classList.add("is-leaving");
    curtain.classList.add("entering");

    setTimeout(() => {
      window.location.href = href;
    }, 220);
  });
}

function applyTheme(mode) {
  if (mode === "dark") {
    document.documentElement.classList.add("dark");
  } else {
    document.documentElement.classList.remove("dark");
  }
  localStorage.setItem("ikram_formal_theme", mode);
}

function applyLanguage(lang) {
  const code = lang === "en" ? "en" : "id";
  const dict = I18N[code];
  document.documentElement.setAttribute("lang", code);
  localStorage.setItem("ikram_formal_lang", code);

  // Show active language code on button
  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.textContent = code.toUpperCase();

  // Page <title>
  const pageTitleKey = document.body?.getAttribute("data-page-title");
  if (pageTitleKey && dict[pageTitleKey]) {
    document.title = dict[pageTitleKey];
  }

  // Plain text elements
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] !== undefined) el.textContent = dict[key];
  });

  // Rich HTML elements (controlled internal strings only)
  document.querySelectorAll("[data-i18n-html]").forEach(el => {
    const key = el.getAttribute("data-i18n-html");
    if (dict[key] !== undefined) el.innerHTML = dict[key];
  });

  // Input & textarea placeholders
  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.getAttribute("data-i18n-placeholder");
    if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
  });

  // Tooltips / title attributes
  document.querySelectorAll("[data-i18n-title]").forEach(el => {
    const key = el.getAttribute("data-i18n-title");
    if (dict[key] !== undefined) el.setAttribute("title", dict[key]);
  });

  // Aria-labels
  document.querySelectorAll("[data-i18n-aria]").forEach(el => {
    const key = el.getAttribute("data-i18n-aria");
    if (dict[key] !== undefined) el.setAttribute("aria-label", dict[key]);
  });

  // Localized formal CV PDF file (cv.pdf for ID, cv-en.pdf for EN)
  const pdfFile = code === "en" ? "cv-en.pdf" : "cv.pdf";
  document.querySelectorAll("a[data-cv-pdf]").forEach(a => a.setAttribute("href", pdfFile));
  document.querySelectorAll("iframe[data-cv-pdf]").forEach(f => {
    if (f.getAttribute("src") !== pdfFile) f.setAttribute("src", pdfFile);
  });
  const pdfNameEl = document.getElementById("cvPdfFilename");
  if (pdfNameEl) pdfNameEl.textContent = pdfFile;
}

function initFluidScrollReveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const targets = document.querySelectorAll(".tactile-frame, .tactile-card");
  let staggerIndex = 0;
  targets.forEach(el => {
    if (el.closest("#preview-modal") || el.closest(".hidden")) return;
    el.style.setProperty("--stagger", `${Math.min(staggerIndex * 45, 225)}ms`);
    el.classList.add("stagger-in");
    staggerIndex++;
  });
}

function showToast(msg) {
  let el = document.getElementById("sysToast");
  if (!el) {
    el = document.createElement("div");
    el.id = "sysToast";
    el.className = "sys-toast";
    document.body.appendChild(el);
  }
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2300);
}
