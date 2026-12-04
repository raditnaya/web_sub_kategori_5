document.addEventListener('DOMContentLoaded', () => {

  // ==========================================
  // Helper: Toast Notification Controller
  // ==========================================
  function showToast(message) {
    let container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(() => toast.classList.add('show'), 100);

    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => toast.remove(), 400);
    }, 3500);
  }

  // ==========================================
  // 1. Navigation Hamburger Toggle
  // ==========================================
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      navMenu.classList.toggle('active');
    });
  }

  // ==========================================
  // 2. Button Interactive State Changes & Anggota Increment
  // ==========================================
  document.body.addEventListener('click', (e) => {
    // Tombol Kirim Penawaran (projects.html)
    if (e.target && e.target.classList.contains('btn-submit-proposal')) {
      const btn = e.target;
      btn.classList.remove('btn-primary');
      btn.classList.add('btn-submitted');
      btn.textContent = 'Penawaran Terkirim ✓';
      btn.disabled = true;
      showToast('Penawaran Anda berhasil dikirim ke klien!');
    }

    // Tombol Reservasi Event (networking.html)
    if (e.target && e.target.classList.contains('btn-event-reserve')) {
      const btn = e.target;
      btn.classList.remove('btn-primary');
      btn.classList.add('btn-reserved');
      btn.textContent = 'Slot Terreservasi ✓';
      btn.disabled = true;
      showToast('Berhasil mendaftar slot event virtual!');
    }

    // Tombol Join Group + Penambahan Anggota (networking.html)
    if (e.target && e.target.classList.contains('btn-group-join')) {
      const btn = e.target;
      const card = btn.closest('.freelancer-card');
      
      if (card) {
        const memberCountEl = card.querySelector('p[style*="color: var(--emerald-green)"], p[style*="color:var(--emerald-green)"]');
        if (memberCountEl) {
          // Mengambil angka anggota saat ini dan menambahkannya +1
          const match = memberCountEl.textContent.match(/[\d,]+/);
          if (match) {
            let currentCount = parseInt(match[0].replace(/,/g, ''), 10);
            let newCount = (currentCount + 1).toLocaleString('id-ID');
            memberCountEl.textContent = `👥 ${newCount} Anggota`;
          }
        }
      }

      btn.classList.remove('btn-outline');
      btn.classList.add('btn-joined');
      btn.textContent = 'Sudah Bergabung ✓';
      btn.disabled = true;
      showToast('Selamat! Anda telah bergabung ke dalam grup kolaborasi.');
    }

    // Tombol Hubungi Freelancer Redirect (freelancers.html)
    if (e.target && e.target.classList.contains('btn-contact-talent')) {
      const name = e.target.dataset.name || 'Talenta';
      window.location.href = `join-contact.html?contact=${encodeURIComponent(name)}`;
    }
  });

  // Parameter handler jika dikirim dari Kontak Freelancer
  const urlParams = new URLSearchParams(window.location.search);
  const contactTarget = urlParams.get('contact');
  if (contactTarget && document.getElementById('contactForm')) {
    const subjectInput = document.getElementById('form-subject');
    if (subjectInput) {
      subjectInput.value = `Menghubungi Freelancer: ${contactTarget}`;
    }
    showToast(`Mengarahkan pesan untuk ${contactTarget}`);
  }

  // ==========================================
  // 3. Dynamic Registration Form (join-contact.html)
  // ==========================================
  const tabBtns = document.querySelectorAll('.tab-btn');
  const dynamicFormFields = document.getElementById('dynamic-fields');
  const formTitle = document.getElementById('form-title');

  const formTemplates = {
    hire: `
      <div class="form-group">
        <label>Nama Perusahaan / Organisasi</label>
        <input type="text" class="form-control" placeholder="Contoh: PT Tech Inovasi" required>
      </div>
      <div class="form-group">
        <label>Perkiraan Anggaran (Budget)</label>
        <select class="form-control">
          <option>< Rp 5.000.000</option>
          <option>Rp 5.000.000 - Rp 15.000.000</option>
          <option>> Rp 15.000.000</option>
        </select>
      </div>
    `,
    work: `
      <div class="form-group">
        <label>Keahlian Utama (Specialization)</label>
        <input type="text" class="form-control" placeholder="Contoh: UI/UX Design, React, SEO" required>
      </div>
      <div class="form-group">
        <label>Tautan Portofolio (LinkedIn / GitHub / Behance)</label>
        <input type="url" class="form-control" placeholder="https://..." required>
      </div>
    `
  };

  if (tabBtns.length > 0) {
    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        tabBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const role = btn.dataset.role;
        if (formTitle) {
          formTitle.textContent = role === 'hire' ? 'Formulir Pendaftaran Klien/Perekrut' : 'Formulir Pendaftaran Talenta Freelancer';
        }
        if (dynamicFormFields) {
          dynamicFormFields.innerHTML = formTemplates[role];
        }
      });
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      showToast('Pendaftaran & Pesan Anda telah berhasil dikirim!');
      contactForm.reset();
    });
  }

  // ==========================================
  // 4. Real-Time Search & Filter Engine
  // ==========================================
  
  // Real-time Search Freelancer (index.html & freelancers.html)
  const searchInput = document.getElementById('searchInput');
  const freelancerCards = document.querySelectorAll('.freelancer-card');

  if (searchInput && freelancerCards.length > 0) {
    searchInput.addEventListener('input', () => {
      const query = searchInput.value.toLowerCase().trim();
      freelancerCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? 'flex' : 'none';
      });
    });
  }

  // Real-time Search Proyek (projects.html)
  const projectSearchInput = document.getElementById('projectSearchInput');
  const jobCards = document.querySelectorAll('.job-card');

  if (projectSearchInput && jobCards.length > 0) {
    projectSearchInput.addEventListener('input', () => {
      const query = projectSearchInput.value.toLowerCase().trim();
      jobCards.forEach(card => {
        const text = card.textContent.toLowerCase();
        card.style.display = text.includes(query) ? 'flex' : 'none';
      });
    });
  }

  // Real-time Filter Sidebar (freelancers.html)
  const filterCategory = document.getElementById('filterCategory');
  const filterRating = document.getElementById('filterRating');

  function applyFreelancerFilter() {
    if (!freelancerCards.length) return;
    const catVal = filterCategory ? filterCategory.value.toLowerCase() : 'all';
    const ratVal = filterRating ? filterRating.value : 'all';

    freelancerCards.forEach(card => {
      const categoryMatch = (catVal === 'all') || card.dataset.category === catVal;
      const rating = parseFloat(card.dataset.rating || '0');
      
      let ratingMatch = true;
      if (ratVal === '4.5') ratingMatch = rating >= 4.5;
      if (ratVal === '4.8') ratingMatch = rating >= 4.8;

      card.style.display = (categoryMatch && ratingMatch) ? 'flex' : 'none';
    });
  }

  if (filterCategory) filterCategory.addEventListener('change', applyFreelancerFilter);
  if (filterRating) filterRating.addEventListener('change', applyFreelancerFilter);

  // ==========================================
  // 5. FAQ Accordion Toggle
  // ==========================================
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(header => {
    header.addEventListener('click', () => {
      const item = header.parentElement;
      const isActive = item.classList.contains('active');
      
      document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
      
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });

});