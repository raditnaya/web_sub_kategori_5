# ProNet - Platform Direktori Freelancer & Komunitas Profesional

ProNet adalah platform berbasis web *multipage* murni yang dirancang untuk menghubungkan talenta independen (freelancer) dengan perusahaan atau klien yang membutuhkan keahlian profesional. Platform ini menyediakan direktori freelancer, papan lowongan proyek *open-bidding*, serta ruang *networking* komunitas.

---

## 🛠️ Arsitektur & Teknologi

Proyek ini dibuat menggunakan standar web murni (Vanilla Web) tanpa *framework* atau *library* eksternal untuk memastikan performa tinggi dan kemudahan pemeliharaan:

* **HTML5 Semantik**: Struktur dokumen menggunakan elemen semantik (`<nav>`, `<header>`, `<main>`, `<aside>`, `<section>`, `<footer>`).
* **CSS Murni (Vanilla CSS)**: Penataan tata letak Flexbox, Grid System, dan *Sticky Footer Flex Layout* agar footer tetap di bagian paling bawah layar walaupun konten kosong.
* **JavaScript Murni (Vanilla JS)**: Pengolahan interaktivitas pencarian real-time, pengubahan status tombol, penambahan jumlah anggota grup secara otomatis, serta sistem notifikasi *toast*.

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
│   └── style.css         # Styling global, navbar, layout, sticky footer, & media queries
│
└── js/
    └── main.js           # Script global (hamburger menu, tabs, counter anggota, search & filter)