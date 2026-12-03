document.addEventListener("DOMContentLoaded", () => {
  // 1. Navigation Hamburger Toggle
  const hamburger = document.querySelector(".hamburger");
  const navMenu = document.querySelector(".nav-menu");

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", () => {
      navMenu.classList.toggle("active");
    });
  }

  // 2. Tab Pilihan Peran (Join Page)
  const tabBtns = document.querySelectorAll(".tab-btn");
  const formRoleInput = document.getElementById("selected-role");

  if (tabBtns.length > 0) {
    tabBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        tabBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        if (formRoleInput) {
          formRoleInput.value = btn.dataset.role;
        }
      });
    });
  }

  // 3. FAQ Accordion Toggle
  const accordionHeaders = document.querySelectorAll(".accordion-header");

  accordionHeaders.forEach((header) => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const isActive = item.classList.contains("active");

      document.querySelectorAll(".accordion-item").forEach((i) => i.classList.remove("active"));

      if (!isActive) {
        item.classList.add("active");
      }
    });
  });

  // 4. Form Validation Sederhana
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Terima kasih! Pesan Anda telah berhasil terkirim. Tim ProNet akan segera menghubungi Anda.");
      contactForm.reset();
    });
  }
});
