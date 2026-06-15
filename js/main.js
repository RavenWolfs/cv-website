/* ===== i18n dictionary (ID = default, EN = translation) ===== */
const I18N = {
  id: {
    nav_about: "Tentang",
    nav_skills: "Keahlian",
    nav_certs: "Sertifikat",
    nav_projects: "Projek",
    nav_contact: "Kontak",
    hero_eyebrow: "Portofolio",
    hero_role: "Mahasiswa Sistem Informasi · Universitas Gunadarma",
    hero_cta_contact: "Hubungi Saya",
    hero_scroll: "Gulir",
    about_title: "Tentang Saya",
    about_lead: "Halo! Saya M. Imaduddin Al Farobi.",
    about_p1: "Saya seorang mahasiswa Sistem Informasi tingkat 3 di Universitas Gunadarma. Saya antusias dalam pengembangan web, basis data, dan analisis data — serta senang mengubah ide menjadi solusi nyata.",
    about_fact_edu_k: "Pendidikan",
    about_fact_edu_v: "S1 Sistem Informasi, Universitas Gunadarma",
    about_fact_focus_k: "Fokus",
    about_fact_focus_v: "Web Development · Data · Problem Solving",
    about_fact_loc_k: "Lokasi",
    about_fact_loc_v: "Jakarta, Indonesia",
    skills_title: "Kelebihan & Kemampuan",
    skills_strengths: "Kelebihan",
    skills_abilities: "Kemampuan",
    strength_discipline: "Disiplin",
    strength_communicative: "Komunikatif",
    strength_problem: "Problem Solving",
    strength_creative: "Kreatif",
    strength_flexible: "Fleksibel",
    strength_responsible: "Tanggung Jawab Tinggi",
    certs_title: "Sertifikat",
    cert1_title: "Dasar Bahasa Pemrograman JavaScript",
    cert1_desc: "JavaScript Programming Language Fundamental — sertifikat pelatihan.",
    cert2_title: "Workshop AI-Powered Learning 1",
    cert2_desc: "Creative Problem Solving dengan Generative AI: Solusi Cerdas untuk Tugas dan Proyek Kuliah.",
    projects_title: "Tentang Projek Saya",
    project1_type: "Website Coffee Shop · Tim",
    project1_desc: "Saya dan tim membangun sebuah website untuk coffee shop di daerah Jakarta. Website ini dibuat dengan HTML, CSS, dan Java, serta terhubung ke basis data SQL untuk menangani bagian pemesanan.",
    contact_title: "Kontak Saya",
    contact_lead: "Tertarik bekerja sama atau sekadar menyapa? Mari terhubung.",
    contact_phone: "Telepon",
    contact_linkedin: "Tambahkan URL LinkedIn Anda",
    footer_made: "Dibuat dengan HTML, CSS & JavaScript",
  },
  en: {
    nav_about: "About",
    nav_skills: "Skills",
    nav_certs: "Certificates",
    nav_projects: "Projects",
    nav_contact: "Contact",
    hero_eyebrow: "Portfolio",
    hero_role: "Information Systems Student · Gunadarma University",
    hero_cta_contact: "Get in Touch",
    hero_scroll: "Scroll",
    about_title: "About Me",
    about_lead: "Hi! I'm M. Imaduddin Al Farobi.",
    about_p1: "I'm a third-year Information Systems student at Gunadarma University. I'm passionate about web development, databases, and data analysis — and I love turning ideas into real solutions.",
    about_fact_edu_k: "Education",
    about_fact_edu_v: "BSc Information Systems, Gunadarma University",
    about_fact_focus_k: "Focus",
    about_fact_focus_v: "Web Development · Data · Problem Solving",
    about_fact_loc_k: "Location",
    about_fact_loc_v: "Jakarta, Indonesia",
    skills_title: "Strengths & Skills",
    skills_strengths: "Strengths",
    skills_abilities: "Skills",
    strength_discipline: "Disciplined",
    strength_communicative: "Communicative",
    strength_problem: "Problem Solving",
    strength_creative: "Creative",
    strength_flexible: "Flexible",
    strength_responsible: "Highly Responsible",
    certs_title: "Certificates",
    cert1_title: "JavaScript Programming Fundamentals",
    cert1_desc: "JavaScript Programming Language Fundamental — training certificate.",
    cert2_title: "AI-Powered Learning Workshop 1",
    cert2_desc: "Creative Problem Solving with Generative AI: Smart Solutions for Coursework and Projects.",
    projects_title: "About My Project",
    project1_type: "Coffee Shop Website · Team",
    project1_desc: "My team and I built a website for a coffee shop in the Jakarta area. It was made with HTML, CSS, and Java, and connected to a SQL database to handle the ordering system.",
    contact_title: "Contact Me",
    contact_lead: "Interested in working together or just want to say hi? Let's connect.",
    contact_phone: "Phone",
    contact_linkedin: "Add your LinkedIn URL",
    footer_made: "Built with HTML, CSS & JavaScript",
  },
};

/* ===== Language toggle ===== */
function applyLang(lang) {
  const dict = I18N[lang] || I18N.id;
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key] != null) el.textContent = dict[key];
  });
  document.querySelectorAll(".lang-toggle__opt").forEach((opt) => {
    opt.classList.toggle("is-active", opt.dataset.lang === lang);
  });
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

const savedLang = (() => { try { return localStorage.getItem("lang"); } catch (e) { return null; } })();
applyLang(savedLang === "en" ? "en" : "id");

document.getElementById("langToggle").addEventListener("click", () => {
  const next = document.documentElement.lang === "id" ? "en" : "id";
  applyLang(next);
});

/* ===== Mobile menu ===== */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  menuToggle.classList.toggle("is-open", open);
  menuToggle.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    navLinks.classList.remove("is-open");
    menuToggle.classList.remove("is-open");
    menuToggle.setAttribute("aria-expanded", "false");
  })
);

/* ===== Navbar shadow on scroll ===== */
const nav = document.getElementById("nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 24);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ===== Scroll reveal + skill bars ===== */
document.querySelectorAll(".section, .hero__inner, .bar").forEach((el) => {
  if (!el.classList.contains("bar")) el.classList.add("reveal");
});
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal, .bar").forEach((el) => io.observe(el));

/* ===== Active nav link on scroll ===== */
const sections = [...document.querySelectorAll("main section[id]")];
const linkMap = new Map(
  [...document.querySelectorAll('.nav__links a')].map((a) => [a.getAttribute("href").slice(1), a])
);
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        linkMap.forEach((a) => a.classList.remove("is-active"));
        const active = linkMap.get(entry.target.id);
        if (active) active.classList.add("is-active");
      }
    });
  },
  { rootMargin: "-45% 0px -50% 0px" }
);
sections.forEach((s) => spy.observe(s));

/* ===== Footer year ===== */
document.getElementById("year").textContent = new Date().getFullYear();
