/* ==========================================================================
   IKRAM DAFFA SAMUDRA GHANI — FORMAL PORTFOLIO & PAGE TRANSITION ENGINE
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

    badge_status: "Full-Stack Web Developer · Terbuka untuk Kolaborasi Proyek",
    hero_eyebrow: "PORTOFOLIO PENGEMBANG WEB FULL-STACK",
    hero_title_1: "Merancang & membangun",
    hero_title_hi: "aplikasi web modern",
    hero_title_2: "yang cepat, terstruktur, dan siap produksi.",
    hero_desc: "Saya Ikram Daffa Samudra Ghani, pengembang web yang berfokus pada pembangunan aplikasi web modern menggunakan ekosistem React, Next.js, TypeScript, Node.js, dan Laravel, lengkap dengan integrasi pembayaran digital QRIS, PPOB, serta basis data terdistribusi di Vercel.",
    btn_projects: "Eksplorasi Proyek →",
    btn_github: "Profil GitHub ↗",
    btn_contact: "Hubungi Saya",

    stat_1: "Aplikasi Produksi (Vercel)",
    stat_2: "Teknologi Full-Stack",
    stat_3_val: "Aktif",
    stat_3: "Repositori GitHub",

    sec_work_tag: "PROYEK UNGGULAN GITHUB & VERCEL",
    sec_work_title: "Aplikasi Web yang Telah Dideploy ke Produksi",
    sec_work_all: "Lihat Seluruh Proyek (05) →",

    p_drapay_title: "DraPay — Platform PPOB, Top-Up Gim & Pembayaran Digital",
    p_drapay_desc: "Platform transaksi produk digital, pengisian pulsa, voucher gim, dan pembayaran tagihan terintegrasi yang dibangun menggunakan arsitektur Next.js serta Prisma ORM.",
    p_kebab_title: "KEBAB SIMPANG — Pemesanan Kuliner Online, QRIS & Dashboard Admin",
    p_kebab_desc: "Aplikasi pemesanan kuliner multi-halaman (12 halaman) dengan keranjang belanja persisten, pembayaran QRIS kode unik 3 digit, pelacakan pesanan real-time 4 tahap, serta panel Admin KPI & ekspor laporan CSV.",
    p_luck_title: "LuckVault — Platform Mini-Games Interaktif, QRIS & E-Wallet",
    p_luck_desc: "Platform aplikasi web interaktif yang dilengkapi fitur pengisian saldo menggunakan QRIS, penukaran voucher pulsa dan dompet digital, serta manajemen riwayat transaksi pengguna.",
    p_weld_title: "WELDPRO — Company Profile & Katalog Portofolio Bengkel Las",
    p_weld_desc: "Situs web profil perusahaan dan katalog layanan fabrikasi besi profesional dengan tata letak responsif, galeri dokumentasi proyek dinamis, serta integrasi konsultasi pelanggan.",
    p_toko_title: "Aplikasi Toko Kelontong — Sistem Pengelolaan Produk & Inventaris",
    p_toko_desc: "Sistem manajemen data produk, kategori barang, dan pemantauan stok ritel yang dikembangkan menggunakan kerangka kerja Laravel 12 dan Bootstrap 5.",

    btn_live: "Buka Live Vercel ↗",
    btn_repo: "Kode Sumber GitHub ↗",

    about_tag: "PROFIL PENGEMBANG",
    about_title: "Tentang Ikram Daffa Samudra Ghani",
    about_lead: "Pengembang web Full-Stack dan siswa Rekayasa Perangkat Lunak (RPL) di SMK Bina Mandiri Multimedia, Bogor, yang berfokus pada pengembangan aplikasi web siap produksi.",

    skill_tag: "ARSENAL TEKNOLOGI",
    skill_title: "Keahlian Pemrograman & Arsitektur Sistem",
    skill_lead: "Pilih kategori di bawah ini untuk meninjau teknologi Frontend, Backend & Basis Data, serta perangkat Cloud & Deployment yang saya gunakan.",

    proj_tag: "REPOSITORI & DEPLOYMENT",
    proj_title: "Daftar Proyek GitHub & Aplikasi Live Vercel",
    proj_lead: "Seluruh proyek di bawah ini terhubung langsung dengan repositori kode sumber di GitHub (@ikram-daffa) serta tautan demonstrasi langsung di Vercel.",

    edu_tag: "LATAR BELAKANG AKADEMIK",
    edu_title: "Riwayat Pendidikan Formal",
    edu_lead: "Perjalanan pendidikan formal dari tingkat dasar hingga pendalaman kompetensi Rekayasa Perangkat Lunak di Sekolah Menengah Kejuruan.",

    cv_tag: "DOKUMEN KUALIFIKASI",
    cv_title: "Curriculum Vitae Resmi",
    cv_lead: "Tinjau ringkasan kualifikasi profesional atau unduh berkas Curriculum Vitae resmi dalam format PDF.",

    contact_tag: "SALURAN KOMUNIKASI",
    contact_title: "Hubungi Saya",
    contact_lead: "Silakan kirimkan pesan untuk diskusi proyek pengembangan aplikasi web, kerja sama teknis, atau informasi lebih lanjut melalui saluran resmi di bawah ini."
  },
  en: {
    nav_home: "Home",
    nav_about: "About",
    nav_skill: "Skills",
    nav_project: "Projects",
    nav_edu: "Education",
    nav_cv: "CV",
    nav_contact: "Contact",

    badge_status: "Full-Stack Web Developer · Open for Project Collaboration",
    hero_eyebrow: "FULL-STACK WEB DEVELOPER PORTFOLIO",
    hero_title_1: "Designing & shipping",
    hero_title_hi: "modern web apps",
    hero_title_2: "that are fast, scalable, and production-ready.",
    hero_desc: "I am Ikram Daffa Samudra Ghani, a Full-Stack Web Developer focused on building production web applications with React, Next.js, TypeScript, Node.js, and Laravel — specializing in QRIS payment flows, PPOB platforms, and cloud deployments on Vercel.",
    btn_projects: "Explore Projects →",
    btn_github: "GitHub Profile ↗",
    btn_contact: "Contact Me",

    stat_1: "Live Apps on Vercel",
    stat_2: "Full-Stack Technologies",
    stat_3_val: "Active",
    stat_3: "GitHub Repositories",

    sec_work_tag: "FEATURED GITHUB & VERCEL BUILDS",
    sec_work_title: "Production Web Applications",
    sec_work_all: "View All Projects (05) →",

    p_drapay_title: "DraPay — Integrated PPOB, Game Top-Up & Digital Payment Platform",
    p_drapay_desc: "Integrated digital payment, game top-up, mobile credit, and billing platform engineered with Next.js and Prisma ORM.",
    p_kebab_title: "KEBAB SIMPANG — Online Culinary Ordering, QRIS & Real-Time Admin",
    p_kebab_desc: "12-page culinary ordering platform featuring persistent cart state, 3-digit unique QRIS checkout, 4-stage live order tracking, and an Admin KPI dashboard with CSV reporting.",
    p_luck_title: "LuckVault — Interactive Mini-Games, QRIS Top-Up & E-Wallet Platform",
    p_luck_desc: "Interactive web platform integrating automated QRIS balance top-ups, mobile voucher & e-wallet redemptions, and real-time ledger tracking.",
    p_weld_title: "WELDPRO — Welding & Metal Fabrication Company Profile",
    p_weld_desc: "Professional industrial company profile and fabrication portfolio featuring dynamic project galleries, responsive layout, and direct client inquiry channels.",
    p_toko_title: "Toko Kelontong App — Retail Product & Inventory Management",
    p_toko_desc: "Structured product data, category, and retail inventory management application built with Laravel 12 and Bootstrap 5.",

    btn_live: "Live Demo on Vercel ↗",
    btn_repo: "GitHub Source Code ↗",

    about_tag: "DEVELOPER PROFILE",
    about_title: "About Ikram Daffa Samudra Ghani",
    about_lead: "Full-Stack Web Developer and Software Engineering student at SMK Bina Mandiri Multimedia, Bogor, focused on building reliable, production-grade web applications.",

    skill_tag: "TECH ARSENAL",
    skill_title: "Programming Skills & System Architecture",
    skill_lead: "Select a category below to inspect the Frontend, Backend & Database, and Cloud Deployment tools I build with.",

    proj_tag: "REPOSITORIES & DEPLOYMENTS",
    proj_title: "GitHub Projects & Live Vercel Applications",
    proj_lead: "Every project listed below links directly to its source repository on GitHub (@ikram-daffa) and its live production deployment on Vercel.",

    edu_tag: "ACADEMIC BACKGROUND",
    edu_title: "Formal Education History",
    edu_lead: "My formal educational progression from primary education to Software Engineering at vocational high school.",

    cv_tag: "QUALIFICATION DOCUMENT",
    cv_title: "Official Curriculum Vitae",
    cv_lead: "Review my structured qualification summary or download the official Curriculum Vitae in PDF format.",

    contact_tag: "COMMUNICATION CHANNELS",
    contact_title: "Get in Touch",
    contact_lead: "Reach out regarding web application development, technical collaboration, or general inquiries through the official channels below."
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

  // 8. Formal Contact Form Dispatch (Zero PKL mentions)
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
      const name = (document.getElementById("senderName")?.value || "Kolega").trim();
      const email = (document.getElementById("senderEmail")?.value || "").trim();
      const msg = (document.getElementById("senderMsg")?.value || "").trim();
      const subject = encodeURIComponent(`Diskusi Proyek / Kolaborasi — ${name}`);
      const body = encodeURIComponent(`Yth. Ikram Daffa Samudra Ghani,\n\nNama / Instansi: ${name}\nEmail: ${email}\n\nPesan:\n${msg}`);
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

  // Reset state cleanly if restored from bfcache (Back/Forward button)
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

    // Ignore external links, downloads, anchors, mailto, tel, or modified clicks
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

    // Ignore clicking link to the exact same current page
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
