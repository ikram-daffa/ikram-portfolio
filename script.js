/* ==========================================================================
   IKRAM DAFFA — PORTFOLIO INTERACTION & LOCALIZATION ENGINE (script.js)
   ========================================================================== */

document.documentElement.classList.add("js-motion");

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
    hero_title_1: "Membangun",
    hero_title_hi: "aplikasi web modern",
    hero_title_2: "dengan arsitektur tangguh dan antarmuka presisi.",
    hero_desc: "Saya Ikram Daffa, pengembang web Full-Stack yang berfokus menciptakan produk digital berkinerja tinggi menggunakan React, Next.js, TypeScript, Node.js, dan Laravel, mulai dari platform pembayaran QRIS & PPOB hingga dashboard analitik real-time.",
    btn_projects: "Jelajahi Proyek",
    btn_github: "Profil GitHub",
    btn_contact: "Hubungi Saya",

    sec_work_title: "Aplikasi Web Produksi di Ekosistem Cloud",
    sec_work_sub: "Tangkapan layar asli dari aplikasi yang telah dirilis penuh di Vercel beserta repositori kode sumbernya di GitHub.",
    sec_work_all: "Lihat Seluruh Proyek (5)",

    p_drapay_title: "DraPay: Platform PPOB, Top-Up Gim & Pembayaran Digital",
    p_drapay_desc: "Platform layanan transaksi digital, pengisian pulsa, paket data, token PLN, dan voucher gim otomatis 24 jam berbasis Next.js serta Prisma ORM dengan pembayaran QRIS.",
    p_kebab_title: "KEBAB SIMPANG: Pemesanan Kuliner Online, QRIS & Dashboard Admin",
    p_kebab_desc: "Aplikasi pemesanan kuliner multi-halaman (12 halaman) dengan keranjang persisten, pembayaran QRIS Dinamis kode unik, pelacakan pesanan real-time, serta panel Admin KPI.",
    p_luck_title: "LuckVault: Platform Interaktif, Top-Up QRIS & Dompet Digital",
    p_luck_desc: "Aplikasi web interaktif terintegrasi dengan sinkronisasi akun lintas perangkat, pengisian saldo QRIS otomatis, penukaran voucher pulsa, dan pencatatan transaksi.",
    p_weld_title: "WELDPRO: Company Profile & Portofolio Bengkel Las Profesional",
    p_weld_desc: "Situs web profil perusahaan dan katalog fabrikasi konstruksi metal modern dengan galeri proyek dinamis serta alur konsultasi layanan yang responsif.",
    p_toko_title: "Aplikasi Toko Kelontong: Sistem Manajemen Produk & Inventaris",
    p_toko_desc: "Sistem pengelolaan katalog produk, autentikasi pengelola toko, dan pencatatan stok ritel terstruktur yang dibangun menggunakan Laravel 12 serta Bootstrap 5.",

    btn_live: "Buka Aplikasi Live",
    btn_repo: "Kode Sumber",
    btn_zoom: "Pratinjau Penuh",

    about_title: "Tentang Ikram Daffa",
    about_lead: "Full-Stack Web Developer yang mengutamakan kualitas arsitektur kode, kecepatan eksekusi aplikasi, dan ketepatan desain antarmuka pengguna.",

    skill_title: "Spesialisasi Teknis & Perangkat Pengembangan",
    skill_lead: "Bahasa pemrograman, kerangka kerja modern, basis data relasional, serta infrastruktur cloud yang menopang setiap aplikasi produksi saya.",

    proj_title: "Portofolio Aplikasi GitHub & Vercel",
    proj_lead: "Seluruh aplikasi di bawah ini berjalan aktif di lingkungan produksi Vercel dan terhubung langsung dengan repositori kode sumber di GitHub.",

    edu_title: "Riwayat Pendidikan Formal",
    edu_lead: "Perjalanan akademik dari jenjang pendidikan dasar hingga pendalaman bidang Rekayasa Perangkat Lunak.",

    cv_title: "Curriculum Vitae",
    cv_lead: "Tinjau ringkasan profil dan rekam jejak teknis saya secara langsung atau unduh dokumen resmi dalam format PDF.",

    contact_title: "Saluran Komunikasi Resmi",
    contact_lead: "Silakan hubungi saya melalui formulir pesan cepat atau tautan akun resmi di bawah ini untuk diskusi mengenai pengembangan perangkat lunak."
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
    hero_title_1: "Engineering",
    hero_title_hi: "modern web apps",
    hero_title_2: "with solid architecture and refined interfaces.",
    hero_desc: "I am Ikram Daffa, a Full-Stack Web Developer building high-performance digital products with React, Next.js, TypeScript, Node.js, and Laravel — spanning automated QRIS & PPOB payment platforms to real-time analytics dashboards.",
    btn_projects: "Explore Projects",
    btn_github: "GitHub Profile",
    btn_contact: "Contact Me",

    sec_work_title: "Production Web Applications in the Cloud",
    sec_work_sub: "Live production captures of applications deployed on Vercel alongside their open-source repositories on GitHub.",
    sec_work_all: "View All Projects (5)",

    p_drapay_title: "DraPay — Integrated PPOB, Game Top-Up & Digital Payment Platform",
    p_drapay_desc: "24/7 automated digital transaction platform for mobile credit, data plans, utility tokens, and game vouchers built with Next.js, Prisma ORM, and QRIS.",
    p_kebab_title: "KEBAB SIMPANG — Online Culinary Ordering, QRIS & Real-Time Admin",
    p_kebab_desc: "12-page culinary ordering platform featuring persistent cart state, dynamic QRIS checkout, real-time order status tracking, and an Admin KPI dashboard.",
    p_luck_title: "LuckVault — Interactive Web Platform, QRIS Top-Up & Digital Wallet",
    p_luck_desc: "Interactive web application featuring cross-device account synchronization, automated QRIS balance top-ups, mobile voucher redemptions, and ledger tracking.",
    p_weld_title: "WELDPRO — Welding & Metal Fabrication Company Profile",
    p_weld_desc: "Modern industrial company profile and metal fabrication showcase with dynamic project galleries and streamlined client inquiry flows.",
    p_toko_title: "Toko Kelontong App — Retail Product & Inventory Management",
    p_toko_desc: "Structured product catalog, store admin authentication, and retail stock management system built with Laravel 12 and Bootstrap 5.",

    btn_live: "Open Live App",
    btn_repo: "Source Code",
    btn_zoom: "Full Preview",

    about_title: "About Ikram Daffa",
    about_lead: "Full-Stack Web Developer dedicated to clean code architecture, fast execution, and precise user interface craftsmanship.",

    skill_title: "Technical Specializations & Development Stack",
    skill_lead: "Core programming languages, modern web frameworks, relational database engines, and cloud infrastructure powering my builds.",

    proj_title: "GitHub Repositories & Live Vercel Apps",
    proj_lead: "Every application below is actively running in production on Vercel and linked directly to its GitHub repository.",

    edu_title: "Formal Education History",
    edu_lead: "My academic progression from primary school through specialized training in Software Engineering.",

    cv_title: "Curriculum Vitae",
    cv_lead: "Review my structured technical summary directly on this page or download the official document in PDF format.",

    contact_title: "Official Communication Channels",
    contact_lead: "Reach out via the direct message form or verified accounts below regarding software engineering inquiries."
  }
};

const PAGE_LABELS = {
  "index.html": "Beranda",
  "about.html": "Tentang Saya",
  "skill.html": "Keahlian",
  "project.html": "Proyek",
  "education.html": "Pendidikan",
  "cv.html": "Curriculum Vitae",
  "contact.html": "Kontak"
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
      showToast(next === "dark" ? "Mode gelap diaktifkan" : "Mode terang diaktifkan");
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

  // 4. Interactive Project Screenshot Lightbox (Dynamic Modal Content)
  initScreenshotPreviewModal();

  // 5. Smooth Page Transition Curtain
  initPageTransitions();

  // 6. Live Bogor WIB Clock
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
      el.textContent = `Bogor, ${str} WIB`;
    } catch (_) {
      el.textContent = "Bogor, WIB";
    }
  }
  updateClock();
  setInterval(updateClock, 1000);

  // 7. Copy Buttons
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

  // 8. Project Filter Buttons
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

  // 9. Contact Form Dispatch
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

function initScreenshotPreviewModal() {
  const modal = document.getElementById("preview-modal");
  if (!modal) return;

  const imgEl = document.getElementById("previewModalImg");
  const titleEl = document.getElementById("previewModalTitle");
  const liveEl = document.getElementById("previewModalLive");
  const repoEl = document.getElementById("previewModalRepo");

  document.querySelectorAll("[data-preview-src]").forEach(trigger => {
    trigger.addEventListener("click", () => {
      const src = trigger.getAttribute("data-preview-src");
      const title = trigger.getAttribute("data-preview-title") || "Pratinjau Aplikasi";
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
    const labelEl = document.getElementById("curtainLabel");
    const destName = PAGE_LABELS[href.toLowerCase()] || "Halaman";
    if (labelEl) {
      const isEn = document.documentElement.getAttribute("lang") === "en";
      labelEl.textContent = isEn ? `Opening ${href.replace(".html", "")}...` : `Membuka ${destName}...`;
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
