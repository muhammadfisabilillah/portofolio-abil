// =====================
// BILINGUAL (EN / ID)
// =====================
const I18N = {
  en: {
    "nav.projects": "Projects",
    "nav.awards": "Awards",
    "nav.inProgress": "In Progress",
    "nav.publications": "Publications",
    "nav.experience": "Experience",
    "nav.gallery": "Gallery",
    "nav.skills": "Skills",
    "nav.certificates": "Certificates",
    "nav.contact": "Contact",
    "theme.aria": "Toggle dark/light mode",
    "top.aria": "Back to top",
    "lightbox.page": "Page ",
    "hero.tag": "Portfolio — Muhammad Fisabilillah",
    "hero.title": "Information Systems Student |<br><span>AI &amp; Full-Stack Developer</span>",
    "hero.desc": "Information Systems student at Telkom University Surabaya building AI-powered applications and full-stack web products. Currently enrolled in the GCI World 2026 course by Matsuo Laboratory (Python, statistics, machine learning).",
    "hero.experienceBtn": "See My Experience",
    "hero.cvBtn": "Download CV",
    "hero.portfolioBtn": "Portfolio",
    "hero.alt1": "Hero Image 1",
    "hero.alt2": "Hero Image 2",
    "hero.alt3": "Hero Image 3",
    "about.label": "About Me",
    "about.subtitle": "Information Systems Student — AI & Full-Stack Developer",
    "about.p1": "I'm an Information Systems student at Telkom University Surabaya focused on AI and Full-Stack Development. I build real, useful applications — from public information systems to e-commerce and AI agents for fraud detection.",
    "about.p2": "Outside of code, I'm active in campus organizations, social activities, and business administration journal writing. I believe technology is most valuable when it solves real problems in society.",
    "about.stat1": "MSME partners educated",
    "about.stat2": "work experiences",
    "about.stat3": "certificates & awards",
    "about.stat4": "GPA",
    "projects.more": "Show More Projects (+{count}) ↓",
    "projects.less": "Show Less ↑",
    "proj.visual.desc": "A modern, responsive photography/visual portfolio website showcasing creative work with smooth animations and optimized image galleries. Built with Next.js and deployed on Vercel.",
    "proj.sigap.desc": "A Progressive Web App (PWA) for public complaint reporting in Surabaya. Features real-time status tracking, community upvoting for priority escalation, GPS-based location detection, interactive maps (Leaflet), and role-based access for citizens, admins, and district officers. Built by a 5-person team using Scrum.",
    "proj.duafarm.title": "DUA FARM — E-Commerce & Automated Bookkeeping Web App",
    "proj.duafarm.desc": "An integrated e-commerce platform for an SME with a dynamic WhatsApp checkout and real-time automated bookkeeping via the Google Sheets API.",
    "proj.scam.desc": "An AI-powered scam triage agent built for the “Remote Control AI” hackathon. Paste a suspicious message and it redacts PII, extracts risk indicators, scores deterministically, investigates linked URLs with a headless browser (Playwright), and generates evidence-backed explanations via Groq — all with human-in-the-loop control. Includes local investigation history and copy-ready report drafts.",
    "proj.budaya.desc": "A civic-tech web platform that preserves and promotes Indonesian culture. Built as part of the Code for Change initiative, it presents cultural content in a modern, accessible interface designed for community participation.",
    "proj.inov.desc": "Dashboard command center prototype for monitoring the SIER industrial area, built for Surabaya Innovathon 2026 (SIER-09, Team Duta Telkom, Telkom University Surabaya) — <strong>1st Place, Industrial Problems Category</strong>. Integrates GIS maps (assets, utilities, CCTV, road status, alternative routes), simulated YOLO CCTV detection for flooding, accidents, congestion, and fire, Dijkstra-based routing diversion, and a role-based incident workflow — verified by operators, assigned to a PIC, handled with photo evidence, and approved by the Command Center — with automated reporting.",
    "proj.kb.desc": "Official website for KB 'Aisyiyah 2 Dau (early-childhood school under Pimpinan Cabang 'Aisyiyah Dau, Malang), built on Laravel with a config-driven Extensible CMS. Every text, image, and collection — gallery, articles, staff — is editable from <code>/admin</code> without touching layout code.",
    "proj.loom.desc": "A local context graph that connects code, notes, and agent memories so an AI coding agent retrieves context that actually matters. It ingests the repository, design notes, and past session memories into one embedded graph and answers “given this file or symbol, what context should the agent see next?” — using multi-hop Cypher traversals and vector search over a portable single-file Relate store. Ships with a FastAPI + React web UI and an MCP server exposing <code>context</code>, <code>remember</code>, and <code>search</code> tools. Currently in further development.",
    "links.github": "View on GitHub <span class=\"link-arrow\">→</span>",
    "awards.label": "Awards — Competition Wins",
    "award.badge": "1st Place · 2026",
    "award.meta": "SIER-09 · Industrial Problems Category · Team Duta Telkom, Telkom University Surabaya",
    "award.desc": "1st Place (Industrial Problems Category) won with <strong>InovBoyo — DASHCAM SIER Command Center</strong>, a dashboard command center prototype for monitoring the SIER industrial area. It integrates GIS maps (assets, utilities, CCTV, road status, alternative routes), simulated YOLO CCTV detection for flooding, accidents, congestion, and fire, Dijkstra-based routing diversion, and a role-based incident workflow with automated reporting.",
    "award.seeProject": "See the project <span class=\"link-arrow\">→</span>",
    "award.alt1": "1st Place Surabaya Innovathon 2026 — Team Duta Telkom in front of the Telkom University Surabaya sign",
    "award.alt2": "1st Place Surabaya Innovathon 2026 — Team Duta Telkom at BRIDA Surabaya",
    "award.alt3": "1st Place Surabaya Innovathon 2026 — Team Duta Telkom at BRIDA Surabaya holding the certificate",
    "award.prev": "Previous photo",
    "award.next": "Next photo",
    "award.dot1": "Photo 1 of 3",
    "award.dot2": "Photo 2 of 3",
    "award.dot3": "Photo 3 of 3",
    "pub.title": "Analysis of the Financing Eligibility Assessment Business Process Using the Business Process Improvement (BPI) Method",
    "pub.meta": "Jurnal Administrasi Bisnis, Vol. 15, No. 2, September 2026, pp. 157-171",
    "pub.desc": "First-author study modeling the As-Is process with BPMN 2.0 and redesigning it using Business Process Improvement (BPI) at PT Amartha Mikro Fintek.",
    "pub.read": "Read article <span class=\"pub-arrow\">→</span>",
    "period.aug26Present": "Aug 2026 – Present",
    "period.may25Jan26": "May 2025 – Jan 2026",
    "period.sep25Present": "Sep 2025 – Present",
    "period.octDec25": "Oct 2025 – Dec 2025",
    "period.mayDec25": "May 2025 – Dec 2025",
    "exp.label": "Work Experience",
    "exp.ta.role": "Teaching Assistant — Web Application Development Lab",
    "exp.ta.b1": "Lead weekly lab sessions on JavaScript and PHP/MySQL for undergraduate Information Systems students",
    "exp.ta.b2": "Prepare lab modules, grade assignments, and give code feedback",
    "exp.fyp.role": "Human Capital Intern",
    "exp.fyp.b1": "Supported recruitment including CV screening and candidate interviews",
    "exp.fyp.b2": "Monitored team performance and prepared internal evaluations",
    "exp.rw.b1": "Built relationships with 50+ property vendors and clients",
    "exp.rw.b2": "Managed property marketing via social media and internal listings",
    "exp.am.role": "Financial Literacy Volunteer",
    "exp.am.b1": "Delivered financial literacy education to 400+ MSME partners",
    "exp.am.b2": "Off-Campus Internship Award (Top 10 Best Intern), Telkom University Surabaya",
    "exp.valoz.role": "Founder & Brand Manager",
    "exp.valoz.b1": "Developed brand identity and digital communication strategy",
    "exp.valoz.b2": "Created and managed social media content to grow engagement",
    "exp.blitz.role": "Telemarketing Intern (WFH)",
    "exp.blitz.b1": "Conducted outbound telemarketing across multiple campaigns",
    "exp.blitz.b2": "Managed lead follow-up and basic sales performance reporting",
    "exp.hmsi.role": "Public Relations",
    "exp.hmsi.b1": "Managed internal & external communication for HMSI activities",
    "exp.hmsi.b2": "Handled social media content and event publications",
    "edu.label": "Education",
    "edu.degree": "Bachelor's Degree — Information Systems",
    "edu.gci": "GCI World 2026 — Matsuo Laboratory (currently enrolled)",
    "edu.gpa": "GPA 3.70 / 4.00 · 2024 – Present",
    "edu.note": "Developed academic projects in Artificial Intelligence, Data Mining, System Analysis, and Dashboard Development. Award Internship by Amartha Mikro Fintek for outstanding contribution during the Amartha Microfinance internship. Developed AI-powered applications, including a Retrieval-Augmented Generation (RAG) chatbot for academic services. Participated in LUMINA Coder Competition, Telkom University Surabaya (2024).",
    "gallery.enlarge": "Click to enlarge",
    "gallery.prev": "Previous photo",
    "gallery.next": "Next photo",
    "skills.languages": "Languages",
    "skills.ds": "Data Science & ML",
    "skills.statistics": "Statistics",
    "skills.classification": "Classification",
    "skills.modelEval": "Model Evaluation",
    "skills.clustering": "Clustering",
    "skills.predictive": "Predictive Analytics",
    "skills.decisionTree": "Decision Tree",
    "skills.ai": "AI & LLM Applications",
    "skills.cloud": "Cloud & Tools",
    "skills.fundamentals": "Fundamentals",
    "skills.dataStructures": "Data Structures",
    "skills.algorithms": "Algorithms",
    "skills.soft": "Soft Skills",
    "skills.problemSolving": "Problem Solving",
    "skills.communication": "Communication",
    "skills.teamwork": "Teamwork",
    "skills.leadership": "Leadership",
    "skills.publicSpeaking": "Public Speaking",
    "cert.hki": "Copyright HKI — Complete Guidebook for Using the Sekolah Alam 'Aisyiyah Dau Company Profile Website (No. 001681967) · 2 pages",
    "cert.title1": "[Certificate title 1]",
    "cert.title2": "[Certificate title 2]",
    "cert.title3": "[Certificate title 3]",
    "cert.title4": "[Certificate title 4]",
    "cert.title5": "[Certificate title 5]",
    "cert.title6": "[Certificate title 6]",
    "cert.lumina": "Certificate Lumina Coder",
    "cert.sap": "SAP HR Certificate",
    "hki.label": "HKI — Intellectual Property",
    "hki.title": "Certificate of Recordation — Ministry of Law of the Republic of Indonesia",
    "hki.meta": "Copyright · Type: Module · Record No. 001681967",
    "hki.fieldTitle": "<strong>Work Title:</strong> Buku Panduan Lengkap Penggunaan Website Company Profile Sekolah Alam 'Aisyiyah Dau",
    "hki.fieldCreator": "<strong>Creators:</strong> Fandisya Rahman, Adzanil Rachmadhi Putra, et al. (including Muhammad Fisabilillah)",
    "hki.fieldHolder": "<strong>Copyright Holder:</strong> Universitas Telkom",
    "hki.note": "Application No. EC002026258667 · Announced December 4, 2026 in the City of Surabaya · 50-year protection. <a href=\"images/certificates/HCNA0212261788_ki_file_cert.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">View certificate (PDF) →</a>",
    "contact.desc": "Let's connect — whether it's for collaboration, internship, or just a chat about tech & business.",
    "footer": "© 2026 Muhammad Fisabilillah · Surabaya, East Java"
  },
  id: {
    "nav.projects": "Proyek",
    "nav.awards": "Penghargaan",
    "nav.inProgress": "Dalam Proses",
    "nav.publications": "Publikasi",
    "nav.experience": "Pengalaman",
    "nav.gallery": "Galeri",
    "nav.skills": "Keahlian",
    "nav.certificates": "Sertifikat",
    "nav.contact": "Kontak",
    "theme.aria": "Ganti mode gelap/terang",
    "top.aria": "Kembali ke atas",
    "lightbox.page": "Halaman ",
    "hero.tag": "Portofolio — Muhammad Fisabilillah",
    "hero.title": "Mahasiswa Sistem Informasi |<br><span>AI &amp; Pengembang Full-Stack</span>",
    "hero.desc": "Mahasiswa Sistem Informasi di Telkom University Surabaya yang membangun aplikasi berbasis AI dan produk web full-stack. Saat ini mengikuti kursus GCI World 2026 dari Matsuo Laboratory (Python, statistika, machine learning).",
    "hero.experienceBtn": "Lihat Pengalaman Saya",
    "hero.cvBtn": "Unduh CV",
    "hero.portfolioBtn": "Portofolio",
    "hero.alt1": "Foto Hero 1",
    "hero.alt2": "Foto Hero 2",
    "hero.alt3": "Foto Hero 3",
    "about.label": "Tentang Saya",
    "about.subtitle": "Mahasiswa Sistem Informasi — AI & Pengembang Full-Stack",
    "about.p1": "Saya mahasiswa Sistem Informasi di Telkom University Surabaya dengan fokus pada AI dan Pengembangan Full-Stack. Saya membangun aplikasi nyata yang bermanfaat — dari sistem informasi publik hingga e-commerce dan AI agent untuk deteksi penipuan.",
    "about.p2": "Di luar coding, saya aktif di organisasi kampus, kegiatan sosial, dan penulisan jurnal administrasi bisnis. Saya percaya teknologi paling berharga ketika menyelesaikan masalah nyata di masyarakat.",
    "about.stat1": "mitra UMKM yang diedukasi",
    "about.stat2": "pengalaman kerja",
    "about.stat3": "sertifikat & penghargaan",
    "about.stat4": "IPK",
    "projects.more": "Tampilkan {count} Proyek Lainnya ↓",
    "projects.less": "Tampilkan Lebih Sedikit ↑",
    "proj.visual.desc": "Website portofolio fotografi/visual yang modern dan responsif untuk menampilkan karya kreatif dengan animasi halus dan galeri gambar yang teroptimasi. Dibangun dengan Next.js dan di-deploy di Vercel.",
    "proj.sigap.desc": "Progressive Web App (PWA) untuk pelaporan aduan publik di Surabaya. Fiturnya meliputi pelacakan status real-time, upvoting komunitas untuk eskalasi prioritas, deteksi lokasi berbasis GPS, peta interaktif (Leaflet), dan akses berbasis peran untuk warga, admin, dan petugas kecamatan. Dibangun oleh tim 5 orang menggunakan Scrum.",
    "proj.duafarm.title": "DUA FARM — Aplikasi Web E-Commerce & Pembukuan Otomatis",
    "proj.duafarm.desc": "Platform e-commerce terintegrasi untuk UMKM dengan checkout WhatsApp dinamis dan pembukuan otomatis real-time melalui Google Sheets API.",
    "proj.scam.desc": "Agen triase penipuan berbasis AI yang dibangun untuk hackathon “Remote Control AI”. Tempel pesan mencurigakan dan agen ini akan menyensor data pribadi, mengekstrak indikator risiko, memberi skor secara deterministik, menyelidiki URL terkait dengan headless browser (Playwright), dan menghasilkan penjelasan berbasis bukti melalui Groq — semuanya dengan kendali human-in-the-loop. Termasuk riwayat investigasi lokal dan draf laporan siap salin.",
    "proj.budaya.desc": "Platform web civic-tech yang melestarikan dan mempromosikan budaya Indonesia. Dibangun sebagai bagian dari inisiatif Code for Change, platform ini menyajikan konten budaya dalam antarmuka modern dan aksesibel yang dirancang untuk partisipasi komunitas.",
    "proj.inov.desc": "Prototipe dashboard command center untuk memantau kawasan industri SIER, dibangun untuk Surabaya Innovathon 2026 (SIER-09, Team Duta Telkom, Telkom University Surabaya) — <strong>Juara 1, Kategori Permasalahan Industri</strong>. Mengintegrasikan peta GIS (aset, utilitas, CCTV, status jalan, rute alternatif), deteksi CCTV YOLO tersimulasi untuk banjir, kecelakaan, kemacetan, dan kebakaran, pengalihan rute berbasis Dijkstra, serta alur insiden berbasis peran — diverifikasi operator, ditugaskan ke PIC, ditangani dengan bukti foto, dan disetujui Command Center — dengan pelaporan otomatis.",
    "proj.kb.desc": "Website resmi KB 'Aisyiyah 2 Dau (sekolah anak usia dini di bawah Pimpinan Cabang 'Aisyiyah Dau, Malang), dibangun dengan Laravel dan Extensible CMS berbasis konfigurasi. Setiap teks, gambar, dan koleksi — galeri, artikel, staf — dapat diedit dari <code>/admin</code> tanpa menyentuh kode layout.",
    "proj.loom.desc": "Local context graph yang menghubungkan kode, catatan, dan memori agen agar coding agent AI mendapatkan konteks yang benar-benar relevan. Ia meng-ingest repositori, catatan desain, dan memori sesi sebelumnya ke dalam satu embedded graph dan menjawab “diberikan file atau simbol ini, konteks apa yang sebaiknya dilihat agen berikutnya?” — menggunakan traversal Cypher multi-hop dan pencarian vektor di atas Relate store single-file yang portabel. Dilengkapi web UI FastAPI + React dan MCP server yang mengekspos tool <code>context</code>, <code>remember</code>, dan <code>search</code>. Saat ini masih dalam pengembangan lebih lanjut.",
    "links.github": "Lihat di GitHub <span class=\"link-arrow\">→</span>",
    "awards.label": "Penghargaan — Kemenangan Lomba",
    "award.badge": "Juara 1 · 2026",
    "award.meta": "SIER-09 · Kategori Permasalahan Industri · Team Duta Telkom, Telkom University Surabaya",
    "award.desc": "Juara 1 (Kategori Permasalahan Industri) diraih dengan <strong>InovBoyo — DASHCAM SIER Command Center</strong>, prototipe dashboard command center untuk memantau kawasan industri SIER. Ia mengintegrasikan peta GIS (aset, utilitas, CCTV, status jalan, rute alternatif), deteksi CCTV YOLO tersimulasi untuk banjir, kecelakaan, kemacetan, dan kebakaran, pengalihan rute berbasis Dijkstra, serta alur insiden berbasis peran dengan pelaporan otomatis.",
    "award.seeProject": "Lihat proyeknya <span class=\"link-arrow\">→</span>",
    "award.alt1": "Juara 1 Surabaya Innovathon 2026 — Team Duta Telkom di depan papan Telkom University Surabaya",
    "award.alt2": "Juara 1 Surabaya Innovathon 2026 — Team Duta Telkom di BRIDA Surabaya",
    "award.alt3": "Juara 1 Surabaya Innovathon 2026 — Team Duta Telkom di BRIDA Surabaya memegang sertifikat",
    "award.prev": "Foto sebelumnya",
    "award.next": "Foto berikutnya",
    "award.dot1": "Foto 1 dari 3",
    "award.dot2": "Foto 2 dari 3",
    "award.dot3": "Foto 3 dari 3",
    "pub.title": "Analisis Proses Bisnis Penilaian Kelayakan Pembiayaan Menggunakan Metode Business Process Improvement (BPI)",
    "pub.meta": "Jurnal Administrasi Bisnis, Vol. 15, No. 2, September 2026, hlm. 157-171",
    "pub.desc": "Studi penulis pertama yang memodelkan proses As-Is dengan BPMN 2.0 dan merancangnya ulang menggunakan Business Process Improvement (BPI) di PT Amartha Mikro Fintek.",
    "pub.read": "Baca artikel <span class=\"pub-arrow\">→</span>",
    "period.aug26Present": "Agu 2026 – Sekarang",
    "period.may25Jan26": "Mei 2025 – Jan 2026",
    "period.sep25Present": "Sep 2025 – Sekarang",
    "period.octDec25": "Okt 2025 – Des 2025",
    "period.mayDec25": "Mei 2025 – Des 2025",
    "exp.label": "Pengalaman Kerja",
    "exp.ta.role": "Asisten Praktikum — Lab Pengembangan Aplikasi Web",
    "exp.ta.b1": "Memimpin sesi lab mingguan JavaScript dan PHP/MySQL untuk mahasiswa Sistem Informasi jenjang sarjana",
    "exp.ta.b2": "Menyiapkan modul lab, menilai tugas, dan memberikan feedback kode",
    "exp.fyp.role": "Magang Human Capital",
    "exp.fyp.b1": "Mendukung rekrutmen termasuk penyaringan CV dan wawancara kandidat",
    "exp.fyp.b2": "Memantau kinerja tim dan menyusun evaluasi internal",
    "exp.rw.b1": "Membangun relasi dengan 50+ vendor dan klien properti",
    "exp.rw.b2": "Mengelola pemasaran properti melalui media sosial dan listing internal",
    "exp.am.role": "Relawan Literasi Keuangan",
    "exp.am.b1": "Menyampaikan edukasi literasi keuangan kepada 400+ mitra UMKM",
    "exp.am.b2": "Off-Campus Internship Award (Top 10 Best Intern), Telkom University Surabaya",
    "exp.valoz.role": "Pendiri & Brand Manager",
    "exp.valoz.b1": "Mengembangkan identitas merek dan strategi komunikasi digital",
    "exp.valoz.b2": "Membuat dan mengelola konten media sosial untuk meningkatkan engagement",
    "exp.blitz.role": "Magang Telemarketing (WFH)",
    "exp.blitz.b1": "Melakukan telemarketing keluar (outbound) di berbagai kampanye",
    "exp.blitz.b2": "Mengelola tindak lanjut lead dan pelaporan dasar kinerja penjualan",
    "exp.hmsi.role": "Hubungan Masyarakat",
    "exp.hmsi.b1": "Mengelola komunikasi internal & eksternal untuk kegiatan HMSI",
    "exp.hmsi.b2": "Menangani konten media sosial dan publikasi acara",
    "edu.label": "Pendidikan",
    "edu.degree": "Sarjana — Sistem Informasi",
    "edu.gci": "GCI World 2026 — Matsuo Laboratory (sedang ditempuh)",
    "edu.gpa": "IPK 3.70 / 4.00 · 2024 – Sekarang",
    "edu.note": "Mengembangkan proyek akademik di Artificial Intelligence, Data Mining, System Analysis, dan Dashboard Development. Mendapatkan Award Internship dari Amartha Mikro Fintek atas kontribusi luar biasa selama magang di Amartha Microfinance. Mengembangkan aplikasi berbasis AI, termasuk chatbot Retrieval-Augmented Generation (RAG) untuk layanan akademik. Berpartisipasi dalam LUMINA Coder Competition, Telkom University Surabaya (2024).",
    "gallery.enlarge": "Klik untuk memperbesar",
    "gallery.prev": "Foto sebelumnya",
    "gallery.next": "Foto berikutnya",
    "skills.languages": "Bahasa Pemrograman",
    "skills.ds": "Sains Data & ML",
    "skills.statistics": "Statistik",
    "skills.classification": "Klasifikasi",
    "skills.modelEval": "Evaluasi Model",
    "skills.clustering": "Pengelompokan",
    "skills.predictive": "Analitik Prediktif",
    "skills.decisionTree": "Pohon Keputusan",
    "skills.ai": "Aplikasi AI & LLM",
    "skills.cloud": "Cloud & Peralatan",
    "skills.fundamentals": "Dasar-Dasar",
    "skills.dataStructures": "Struktur Data",
    "skills.algorithms": "Algoritma",
    "skills.soft": "Soft Skills",
    "skills.problemSolving": "Pemecahan Masalah",
    "skills.communication": "Komunikasi",
    "skills.teamwork": "Kerja Tim",
    "skills.leadership": "Kepemimpinan",
    "skills.publicSpeaking": "Berbicara di Depan Umum",
    "cert.hki": "HKI Hak Cipta — Buku Panduan Lengkap Penggunaan Website Company Profile Sekolah Alam 'Aisyiyah Dau (No. 001681967) · 2 halaman",
    "cert.title1": "[Judul sertifikat 1]",
    "cert.title2": "[Judul sertifikat 2]",
    "cert.title3": "[Judul sertifikat 3]",
    "cert.title4": "[Judul sertifikat 4]",
    "cert.title5": "[Judul sertifikat 5]",
    "cert.title6": "[Judul sertifikat 6]",
    "cert.lumina": "Sertifikat Lumina Coder",
    "cert.sap": "Sertifikat SAP HR",
    "hki.label": "HKI — Kekayaan Intelektual",
    "hki.title": "Surat Pencatatan Ciptaan — Kementerian Hukum RI",
    "hki.meta": "Hak Cipta · Jenis: Modul · No. Pencatatan 001681967",
    "hki.fieldTitle": "<strong>Judul Ciptaan:</strong> Buku Panduan Lengkap Penggunaan Website Company Profile Sekolah Alam 'Aisyiyah Dau",
    "hki.fieldCreator": "<strong>Pencipta:</strong> Fandisya Rahman, Adzanil Rachmadhi Putra, dkk (termasuk Muhammad Fisabilillah)",
    "hki.fieldHolder": "<strong>Pemegang Hak Cipta:</strong> Universitas Telkom",
    "hki.note": "No. Permohonan EC002026258667 · Diumumkan 4 Desember 2026 di Kota Surabaya · Perlindungan 50 tahun. <a href=\"images/certificates/HCNA0212261788_ki_file_cert.pdf\" target=\"_blank\" rel=\"noopener noreferrer\">Lihat sertifikat (PDF) →</a>",
    "contact.desc": "Mari terhubung — baik untuk kolaborasi, magang, atau sekadar ngobrol tentang teknologi & bisnis.",
    "footer": "© 2026 Muhammad Fisabilillah · Surabaya, Jawa Timur"
  }
};

let currentLang = 'en';

function t(key, vars) {
  let value = (I18N[currentLang] && I18N[currentLang][key]) || I18N.en[key] || key;
  if (vars) {
    Object.keys(vars).forEach(function (name) {
      value = value.split('{' + name + '}').join(String(vars[name]));
    });
  }
  return value;
}

function applyLanguage(lang) {
  currentLang = lang === 'id' ? 'id' : 'en';
  document.documentElement.lang = currentLang;
  try { localStorage.setItem('lang', currentLang); } catch (e) { /* private mode */ }

  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.textContent = currentLang.toUpperCase();
    langToggle.setAttribute('aria-pressed', String(currentLang === 'id'));
  }

  document.querySelectorAll('[data-i18n]').forEach(function (el) {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-attr]').forEach(function (el) {
    el.dataset.i18nAttr.split(';').forEach(function (pair) {
      const sep = pair.indexOf(':');
      if (sep > 0) el.setAttribute(pair.slice(0, sep), t(pair.slice(sep + 1)));
    });
  });

  // Gallery captions live in per-slide datasets; refresh them + thumb labels.
  const gallerySlides = document.querySelectorAll('.gallery-slide');
  gallerySlides.forEach(function (slide) {
    const caption = slide.dataset[currentLang === 'id' ? 'captionId' : 'captionEn'];
    if (caption) {
      slide.dataset.caption = caption;
      slide.alt = caption;
    }
  });
  document.querySelectorAll('[data-gallery-thumb]').forEach(function (thumb, i) {
    const slide = gallerySlides[i];
    if (slide) {
      thumb.setAttribute('aria-label',
        (currentLang === 'id' ? 'Foto ' : 'Photo ') + (i + 1) + ': ' + (slide.dataset.caption || ''));
    }
  });

  document.dispatchEvent(new CustomEvent('languagechange', { detail: { lang: currentLang } }));
}

(function initLanguage() {
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* ignore */ }
  const initial = (saved === 'id' || saved === 'en')
    ? saved
    : ((navigator.language || '').toLowerCase().startsWith('id') ? 'id' : 'en');
  applyLanguage(initial);

  const langToggle = document.getElementById('lang-toggle');
  if (langToggle) {
    langToggle.addEventListener('click', function () {
      applyLanguage(currentLang === 'en' ? 'id' : 'en');
    });
  }
})();

// =====================
// LIGHTBOX
// =====================
function openLightbox(src, pages) {
  const content = document.getElementById('lightbox-content');
  const list = pages && pages.length ? pages : [src];
  content.innerHTML = '';
  list.forEach(function (pageSrc, i) {
    const img = document.createElement('img');
    img.src = pageSrc;
    img.alt = list.length > 1 ? t('lightbox.page') + (i + 1) : '';
    content.appendChild(img);
  });
  content.classList.toggle('multi', list.length > 1);
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
  content.scrollTop = 0;
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

// Close lightbox when clicking outside image
document.getElementById('lightbox').addEventListener('click', function (e) {
  if (e.target === this) closeLightbox();
});

// Close lightbox with Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLightbox();
});

// =====================
// MORE PROJECTS TOGGLE
// =====================
// Cards are hidden by JS on load (progressive enhancement: without JS
// every project stays visible). Change this number to show more/fewer.
const PROJECTS_INITIALLY_VISIBLE = 4;

const moreProjectsBtn = document.getElementById('more-projects-btn');
const projectCards = Array.from(document.querySelectorAll('#projects .project-card'));
const extraProjectCards = projectCards.slice(PROJECTS_INITIALLY_VISIBLE);

if (moreProjectsBtn && extraProjectCards.length > 0) {
  const setExpanded = (expanded) => {
    extraProjectCards.forEach(card => {
      card.classList.toggle('hidden', !expanded);
      if (expanded) {
        card.removeAttribute('aria-hidden');
      } else {
        card.setAttribute('aria-hidden', 'true');
      }
    });
    moreProjectsBtn.setAttribute('aria-expanded', String(expanded));
    moreProjectsBtn.textContent = expanded
      ? t('projects.less')
      : t('projects.more', { count: extraProjectCards.length });
  };

  document.addEventListener('languagechange', function () {
    setExpanded(moreProjectsBtn.getAttribute('aria-expanded') === 'true');
  });

  setExpanded(false);
  moreProjectsBtn.addEventListener('click', function () {
    setExpanded(moreProjectsBtn.getAttribute('aria-expanded') !== 'true');
  });
} else if (moreProjectsBtn) {
  moreProjectsBtn.style.display = 'none';
}

// =====================
// SMOOTH SCROLL (fallback for older browsers)
// =====================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// =====================
// ACTIVE NAV HIGHLIGHT
// =====================
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav ul a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 100) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.style.color = '';
    if (link.getAttribute('href') === '#' + current) {
      link.style.color = '#111';
      link.style.fontWeight = '600';
    } else {
      link.style.fontWeight = '400';
    }
  });
});

// =====================
// THEME TOGGLE (DARK MODE)
// =====================
const themeToggle = document.getElementById('theme-toggle');
const setThemeIcon = () => {
  themeToggle.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
};

const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const savedTheme = localStorage.getItem('theme');

if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
  document.body.classList.add('dark');
}
setThemeIcon();

themeToggle.addEventListener('click', () => {
  document.body.classList.toggle('dark');
  localStorage.setItem('theme', document.body.classList.contains('dark') ? 'dark' : 'light');
  setThemeIcon();
});

// =====================
// BACK TO TOP
// =====================
const backToTop = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 300);
});
backToTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// =====================
// REVEAL ON SCROLL
// =====================
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('active');
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// =====================
// AWARD SLIDESHOW
// =====================
document.querySelectorAll('[data-award-slideshow]').forEach(function (show) {
  const slides = Array.from(show.querySelectorAll('.award-slide'));
  const dots = Array.from(show.querySelectorAll('[data-award-dot]'));
  const prevBtn = show.querySelector('[data-award-prev]');
  const nextBtn = show.querySelector('[data-award-next]');
  if (slides.length < 2) return;

  let current = 0;
  let timer = null;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle('is-active', i === current);
      slide.setAttribute('aria-hidden', String(i !== current));
    });
    dots.forEach(function (dot, i) {
      dot.classList.toggle('is-active', i === current);
      if (i === current) {
        dot.setAttribute('aria-current', 'true');
      } else {
        dot.removeAttribute('aria-current');
      }
    });
  }

  function startAuto() {
    if (reduceMotion || timer) return;
    timer = setInterval(function () {
      if (!document.hidden) goTo(current + 1);
    }, 4000);
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function manualGoTo(index) {
    goTo(index);
    stopAuto();
    startAuto();
  }

  if (prevBtn) prevBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    manualGoTo(current - 1);
  });
  if (nextBtn) nextBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    manualGoTo(current + 1);
  });
  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function (e) {
      e.stopPropagation();
      manualGoTo(i);
    });
  });

  show.addEventListener('mouseenter', stopAuto);
  show.addEventListener('mouseleave', startAuto);
  show.addEventListener('focusin', stopAuto);
  show.addEventListener('focusout', startAuto);

  goTo(0);
  startAuto();
});

// =====================
// GALLERY SLIDESHOW
// =====================
document.querySelectorAll('[data-gallery-slideshow]').forEach(function (show) {
  const slides = Array.from(show.querySelectorAll('.gallery-slide'));
  const thumbs = Array.from(show.querySelectorAll('[data-gallery-thumb]'));
  const prevBtn = show.querySelector('[data-gallery-prev]');
  const nextBtn = show.querySelector('[data-gallery-next]');
  const stage = show.querySelector('[data-gallery-stage]');
  const captionEl = show.querySelector('[data-gallery-caption]');
  const counterEl = show.querySelector('[data-gallery-counter]');
  if (slides.length < 2) return;

  let current = 0;
  let timer = null;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function goTo(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach(function (slide, i) {
      slide.classList.toggle('is-active', i === current);
      slide.setAttribute('aria-hidden', String(i !== current));
    });
    thumbs.forEach(function (thumb, i) {
      thumb.classList.toggle('is-active', i === current);
      if (i === current) {
        thumb.setAttribute('aria-current', 'true');
        // Keep the active thumbnail visible by scrolling only the thumb row,
        // never the page itself.
        const row = show.querySelector('.gallery-thumbs');
        if (row && typeof row.scrollTo === 'function') {
          const rowRect = row.getBoundingClientRect();
          const thumbRect = thumb.getBoundingClientRect();
          const delta = (thumbRect.left - rowRect.left) - (rowRect.width - thumbRect.width) / 2;
          row.scrollTo({ left: row.scrollLeft + delta, behavior: 'smooth' });
        }
      } else {
        thumb.removeAttribute('aria-current');
      }
    });
    if (captionEl) captionEl.textContent = slides[current].dataset.caption || '';
    if (counterEl) counterEl.textContent = (current + 1) + ' / ' + slides.length;
  }

  function startAuto() {
    if (reduceMotion || timer) return;
    timer = setInterval(function () {
      if (!document.hidden) goTo(current + 1);
    }, 5000);
  }

  function stopAuto() {
    if (timer) {
      clearInterval(timer);
      timer = null;
    }
  }

  function manualGoTo(index) {
    goTo(index);
    stopAuto();
    startAuto();
  }

  if (prevBtn) prevBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    manualGoTo(current - 1);
  });
  if (nextBtn) nextBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    manualGoTo(current + 1);
  });
  thumbs.forEach(function (thumb, i) {
    thumb.addEventListener('click', function () { manualGoTo(i); });
  });
  if (stage) stage.addEventListener('click', function () {
    openLightbox(slides[current].getAttribute('src'));
  });

  show.addEventListener('mouseenter', stopAuto);
  show.addEventListener('mouseleave', startAuto);
  show.addEventListener('focusin', stopAuto);
  show.addEventListener('focusout', startAuto);
  document.addEventListener('languagechange', function () { goTo(current); });

  goTo(0);
  startAuto();
});