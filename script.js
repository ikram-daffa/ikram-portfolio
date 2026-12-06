/* ==========================================================================
   IKRAM DAFFA — PORTFOLIO & PAGE TRANSITION ENGINE (script.js)
   ========================================================================== */

const I18N = {
  id: {
    nav_home: "Beranda",
    nav_about: "Tentang Saya",
    nav_skill: "Keahlian",
    nav_project: "Proyek",
    nav_edu: "Pendidikan",
    nav_cv: "CV",
    nav_contact: "Kontak",

    badge_status: "Full-Stack Web Developer & UI/UX Builder",
    hero_eyebrow: "PORTOFOLIO RESMI · IKRAM DAFFA",
    hero_title_1: "Membangun",
    hero_title_hi: "aplikasi web modern",
    hero_title_2: "dengan arsitektur tangguh dan antarmuka presisi.",
    hero_desc: "Saya Ikram Daffa, pengembang web Full-Stack yang berfokus menciptakan produk digital berkinerja tinggi menggunakan React, Next.js, TypeScript, Node.js, dan Laravel — mulai dari sistem pembayaran QRIS & PPOB hingga dashboard analitik real-time.",
    btn_projects: "Jelajahi Proyek →",
    btn_github: "Profil GitHub ↗",
    btn_contact: "Hubungi Saya",

    stat_1: "Aplikasi Produksi (Vercel)",
    stat_2: "Teknologi Full-Stack",
    stat_3_val: "Aktif",
    stat_3: "Repositori GitHub",

    sec_work_tag: "KARYA UNGGULAN",
    sec_work_title: "Aplikasi Web Produksi di Ekosistem Cloud",
    sec_work_all: "Lihat Seluruh Proyek (05) →",

    p_drapay_title: "DraPay — Platform PPOB, Top-Up Gim & Pembayaran Digital",
    p_drapay_desc: "Platform layanan transaksi digital, pengisian pulsa, voucher gim, dan pembayaran tagihan terintegrasi berbasis Next.js serta Prisma ORM.",
    p_kebab_title: "KEBAB SIMPANG — Pemesanan Kuliner Online, QRIS & Dashboard Admin",
    p_kebab_desc: "Aplikasi pemesanan kuliner multi-halaman (12 halaman) dengan keranjang persisten, pembayaran QRIS kode unik 3 digit, pelacakan pesanan real-time, dan panel Admin KPI.",
    p_luck_title: "LuckVault — Platform Mini-Games Interaktif, QRIS & E-Wallet",
    p_luck_desc: "Aplikasi web interaktif terintegrasi dengan sistem pengisian saldo QRIS otomatis, penukaran voucher pulsa dan dompet digital, serta pencatatan mutasi saldo.",
    p_weld_title: "WELDPRO — Company Profile & Portofolio Bengkel Las Profesional",
    p_weld_desc: "Situs web profil perusahaan dan katalog fabrikasi besi modern dengan galeri dokumentasi proyek dinamis serta navigasi layanan yang intuitif.",
    p_toko_title: "Aplikasi Toko Kelontong — Sistem Manajemen Produk & Inventaris",
    p_toko_desc: "Aplikasi pengelolaan katalog produk, pengelompokan kategori, dan pencatatan stok ritel yang dibangun dengan Laravel 12 serta Bootstrap 5.",

    btn_live: "Buka Live Vercel ↗",
    btn_repo: "Kode Sumber GitHub ↗",

    about_tag: "PROFIL PENGEMBANG",
    about_title: "Tentang Ikram Daffa",
    about_lead: "Full-Stack Web Developer yang mengutamakan kualitas kode, kecepatan aplikasi, dan ketepatan desain antarmuka pengguna.",

    skill_tag: "ARSENAL TEKNOLOGI",
    skill_title: "Spesialisasi Teknis & Perangkat Pengembangan",
    skill_lead: "Rangkaian bahasa pemrograman, kerangka kerja modern, basis data, dan infrastruktur cloud yang saya gunakan dalam pengembangan perangkat lunak.",

    proj_tag: "ARSIP REPOSITORI & PRODUKSI",
    proj_title: "Portofolio Aplikasi GitHub & Vercel",
    proj_lead: "Setiap proyek di bawah ini telah dirilis secara penuh dan dapat diakses langsung melalui tautan produksi Vercel maupun repositori GitHub.",

    edu_tag: "LATAR BELAKANG AKADEMIK",
    edu_title: "Riwayat Pendidikan Formal",
    edu_lead: "Rekam jejak pendidikan formal dari jenjang sekolah dasar hingga pendalaman bidang Rekayasa Perangkat Lunak.",

    cv_tag: "DOKUMEN RESMI",
    cv_title: "Curriculum Vitae",
    cv_lead: "Tinjau ringkasan profil dan rekam jejak teknis saya secara langsung atau unduh dokumen resmi dalam format PDF.",

    contact_tag: "INFORMASI KONTAK",
    contact_title: "Saluran Komunikasi Resmi",
    contact_lead: "Silakan hubungi saya melalui formulir pesan cepat atau tautan resmi di bawah ini untuk diskusi seputar pengembangan perangkat lunak."
  },
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_skill: "Skills",
    nav_project: "Projects",
    nav_edu: "Education",
    nav_cv: "CV",
    nav_contact: "Contact",

    badge_status: "Full-Stack Web Developer & UI/UX Builder",
    hero_eyebrow: "OFFICIAL PORTFOLIO · IKRAM DAFFA",
    hero_title_1: "Engineering",
    hero_title_hi: "modern web apps",
    hero_title_2: "with solid architecture and refined interfaces.",
    hero_desc: "I am Ikram Daffa, a Full-Stack Web Developer focused on building high-performance digital products with React, Next.js, TypeScript, Node.js, and Laravel — spanning QRIS & PPOB payment platforms to real-time analytics dashboards.",
    btn_projects: "Explore Projects →",
    btn_github: "GitHub Profile ↗",
    btn_contact: "Contact Me",

    stat_1: "Live Apps on Vercel",
    stat_2: "Full-Stack Technologies",
    stat_3_val: "Active",
    stat_3: "GitHub Repositories",

    sec_work_tag: "FEATURED BUILDS",
    sec_work_title: "Production Web Applications in the Cloud",
    sec_work_all: "View All Projects (05) →",

    p_drapay_title: "DraPay — Integrated PPOB, Game Top-Up & Digital Payment Platform",
    p_drapay_desc: "Integrated digital transaction, mobile credit, game voucher, and billing platform engineered with Next.js and Prisma ORM.",
    p_kebab_title: "KEBAB SIMPANG — Online Culinary Ordering, QRIS & Real-Time Admin",
    p_kebab_desc: "12-page culinary ordering platform featuring persistent cart state, 3-digit unique QRIS checkout, live order tracking, and an Admin KPI dashboard.",
    p_luck_title: "LuckVault — Interactive Mini-Games, QRIS Top-Up & E-Wallet Platform",
    p_luck_desc: "Interactive web application featuring automated QRIS balance top-ups, mobile voucher & e-wallet redemptions, and transaction history management.",
    p_weld_title: "WELDPRO — Welding & Metal Fabrication Company Profile",
    p_weld_desc: "Modern industrial company profile and metal fabrication catalog with dynamic project galleries and streamlined service navigation.",
    p_toko_title: "Toko Kelontong App — Retail Product & Inventory Management",
    p_toko_desc: "Structured product catalog, category organization, and retail stock management system built with Laravel 12 and Bootstrap 5.",

    btn_live: "Live Demo on Vercel ↗",
    btn_repo: "GitHub Source Code ↗",

    about_tag: "DEVELOPER PROFILE",
    about_title: "About Ikram Daffa",
    about_lead: "Full-Stack Web Developer dedicated to clean code architecture, fast execution, and precise user interface craftsmanship.",

    skill_tag: "TECH ARSENAL",
    skill_title: "Technical Specializations & Development Stack",
    skill_lead: "Core programming languages, modern frameworks, database engines, and cloud infrastructure powering my software builds.",

    proj_tag: "PRODUCTION ARCHIVE",
    proj_title: "GitHub Repositories & Live Vercel Apps",
    proj_lead: "Every project listed below is deployed in production and directly accessible via Vercel and GitHub.",

    edu_tag: "ACADEMIC BACKGROUND",
    edu_title: "Formal Education History",
    edu_lead: "My academic progression from primary school through specialized training in Software Engineering.",

    cv_tag: "OFFICIAL DOCUMENT",
    cv_title: "Curriculum Vitae",
    cv_lead: "Review my structured technical summary directly on this page or download the official document in PDF format.",

    contact_tag: "CONTACT DETAILS",
    contact_title: "Official Communication Channels",
    contact_lead: "Reach out via the direct message form or verified channels below regarding software engineering inquiries."
  }
};

const PAGE_LABELS = {
  "index.html": "BERANDA",
  "about.html": "TENTANG SAYA",
  "skill.html": "KEAHLIAN",
  "project.html": "PROYEK",
  "education.html": "PENDIDIKAN",
  "cv.html": "CURRICULUM VITAE",
  "contact.html": "KONTAK"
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
      showToast(next === "dark" ? "Mode Gelap Diaktifkan" : "Mode Terang Diaktifkan");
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
      showToast(next === "id" ? "Bahasa Indonesia Aktif" : "English Language Active");
    });
  }

  // 3. Smooth Page Transition Curtain & Link Interceptor
  initPageTransitions();

  // 4. Staggered Scroll Reveal Animation
  initScrollReveal();

  // 5. Live Bogor WIB Clock
  function updateClock() {
    const el = document.getElementById("bogorClock");
    if (!el) return;
    try {
      const str = new Intl.DateTimeFormat("en-GB", {
        timeZone: "Asia/Jakarta",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false
      }).format(new Date());
      el.textContent = `Bogor · ${str} WIB`;
    } catch (_) {
      el.textContent = "Bogor · WIB";
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 6. Copy Buttons
  document.querySelectorAll("[data-copy]").forEach(btn => {
    btn.addEventListener("click", async () => {
      const text = btn.getAttribute("data-copy");
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Disalin ke papan klip: ${text}`);
      } catch (_) {
        showToast(text);
      }
    });
  });

  // 7. Project Filter Buttons
  const filterBtns = document.querySelectorAll("[data-filter]");
  if (filterBtns.length) {
    filterBtns.forEach(btn => {
      btn.addEventListener("click", () => {
        const group = btn.getAttribute("data-filter");
        filterBtns.forEach(b => b.classList.remove("active-filter"));
        btn.classList.add("active-filter");
        document.querySelectorAll("[data-cat]").forEach(card => {
          const cat = card.getAttribute("data-cat") || "";
          card.style.display = (group === "all" || cat.includes(group)) ? "" : "none";
        });
      });
    });
  }

  // 8. Formal Contact Form Dispatch
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", e => {
      e.preventDefault();
      const name = (document.getElementById("senderName")?.value || "").trim();
      const email = (document.getElementById("senderEmail")?.value || "").trim();
      const msg = (document.getElementById("senderMsg")?.value || "").trim();
      const waText = `Selamat pagi/siang/sore Ikram Daffa, saya *${name}* (${email}).%0A%0A${encodeURIComponent(msg)}`;
      window.open(`https://wa.me/6285183125418?text=${waText}`, "_blank", "noopener");
      showToast("Membuka WhatsApp...");
    });

    document.getElementById("sendMailBtn")?.addEventListener("click", () => {
      const name = (document.getElementById("senderName")?.value || "Pengirim").trim();
      const email = (document.getElementById("senderEmail")?.value || "").trim();
      const msg = (document.getElementById("senderMsg")?.value || "").trim();
      const subject = encodeURIComponent(`Pesan melalui Portofolio Web — ${name}`);
      const body = encodeURIComponent(`Yth. Ikram Daffa,\n\nNama / Instansi: ${name}\nEmail: ${email}\n\nPesan:\n${msg}`);
      window.location.href = `mailto:eldafdra@gmail.com?subject=${subject}&body=${body}`;
    });
  }
})();

function initPageTransitions() {
  const bar = document.createElement("div");
  bar.className = "page-transition-bar";
  document.body.appendChild(bar);

  const curtain = document.createElement("div");
  curtain.className = "page-curtain";
  curtain.innerHTML = `
    <div class="page-curtain__pill">
      <span class="page-curtain__dot"></span>
      <span id="curtainLabel">MEMUAT HALAMAN...</span>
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
    const labelEl = document.getElementById("curtainLabel");
    const destName = PAGE_LABELS[href.toLowerCase()] || "HALAMAN";
    if (labelEl) {
      const isEn = document.documentElement.getAttribute("lang") === "en";
      labelEl.textContent = isEn ? `OPENING · ${href.replace(".html", "").toUpperCase()}` : `MEMBUKA · ${destName}`;
    }

    bar.classList.add("active");
    document.body.classList.add("is-leaving");
    curtain.classList.add("entering");

    setTimeout(() => {
      window.location.href = href;
    }, 250);
  });
}

function initScrollReveal() {
  const items = document.querySelectorAll(".tactile-frame, .tactile-card");
  items.forEach((el, idx) => {
    el.classList.add("reveal-up");
    el.style.transitionDelay = `${Math.min(idx * 55, 220)}ms`;
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });
    items.forEach(el => observer.observe(el));
  } else {
    items.forEach(el => el.classList.add("visible"));
  }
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
  const dict = I18N[lang] || I18N.id;
  document.documentElement.setAttribute("lang", lang);
  localStorage.setItem("ikram_formal_lang", lang);

  const langBtn = document.getElementById("langToggle");
  if (langBtn) langBtn.textContent = lang.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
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
