# ProNet - Platform Direktori Freelancer & Komunitas Profesional

ProNet adalah platform berbasis web _multipage_ yang dirancang untuk menghubungkan talenta independen (freelancer) dengan perusahaan atau klien yang membutuhkan keahlian profesional. Platform ini menyediakan direktori freelancer, papan lowongan proyek _open-bidding_, serta ruang _networking_ komunitas.

---

## 🛠️ Arsitektur & Teknologi

Proyek ini dibuat menggunakan standar web murni (Vanilla Web) tanpa _framework_ atau _library_ eksternal untuk memastikan performa tinggi dan kemudahan pemeliharaan:

- **HTML5 Semantik**: Struktur dokumen bersih menggunakan elemen semantik (`<nav>`, `<header>`, `<main>`, `<aside>`, `<section>`, `<footer>`).
- **CSS Murni (Vanilla CSS)**: Penataan tata letak menggunakan CSS Flexbox dan Grid System yang responsif.
- **JavaScript Murni (Vanilla JS)**: Pengolahan interaktivitas navigasi, tab pendaftaran, dan akordeon FAQ secara modular.

---

## 📁 Struktur Berkas Proyek

```text
pronet-platform/
│
├── index.html            # Landing page utama & statistik platform
├── freelancers.html      # Direktori pencarian talenta & filter
├── projects.html         # Papan proyek & lowongan kerja
├── networking.html       # Jadwal event virtual & grup komunitas
├── join-contact.html     # Form registrasi peran & FAQ
│
├── css/
│   └── style.css         # Styling global, navbar, layout, & media queries
│
└── js/
    └── main.js           # Script global (hamburger menu, tabs, accordion, form)
```
