const birds = [
  {
    id: "burung-1",
    name: "Kenari",
    status: "Siap Pantau",
    price: "Rp300.000", 
    age: "10 Bulan",
    gender: "Jantan",
    diet: "Biji-bijian kenari + sayur segar",
    note: "Suara rajin, warna cerah",
    image: "images/kenari.jpg",
    width: 736,
    height: 981,
    alt: "Foto burung Kenari koleksi Kicau Mustika",
    description:
      "Kenari warna kuning dan putih bersih, terawat harian dengan pakan biji-bijian serta sayur segar. Cocok untuk klangenan di teras rumah maupun pemula."
  },
  {
    id: "burung-2",
    name: "Lovebird",
    status: "Tersedia",
    price: "Rp200.000",
    age: "8 Bulan",
    gender: "Campur",
    diet: "Milet campur + jagung / kangkung",
    note: "Aktif, bulu rapi & warna tajam",
    image: "images/lovebird.jpg",
    width: 736,
    height: 736,
    alt: "Foto burung Lovebird koleksi Kicau Mustika",
    description:
      "Pilihan Lovebird warna hijau-kuning bermuka oranye maupun kepala gelap yang sehat dan lincah. Sudah terbiasa pakan harian dan cocok dipelihara berpasangan maupun koloni."
  },
  {
    id: "burung-3",
    name: "Sogon (Sogok Ontong)",
    status: "Tersedia",
    price: "Rp50.000", 
    age: "Dewasa",
    gender: "Campur",
    diet: "Nektar / susu cair + kroto segar",
    note: "Ombyokan aktif, lincah",
    image: "images/burung.jpg",
    width: 736,
    height: 978,
    alt: "Foto burung Sogon koleksi Kicau Mustika",
    description:
      "Koleksi burung madu mungil (Sogon) rawatan ombyokan yang sehat dan aktif. Sudah terbiasa pakan nektar/susu cair dan cocok untuk peliharaan harian maupun bahan masteran."
  },
  {
    id: "burung-4",
    name: "Parkit",
    status: "Tersedia",
    price: "Rp75.000", 
    age: "6 Bulan",
    gender: "Campur",
    diet: "Milet campur + sayur segar",
    note: "Warna variatif, cocok koloni",
    image: "images/geng.jpg",
    width: 736,
    height: 981,
    alt: "Foto burung Parkit koleksi Kicau Mustika",
    description:
      "Koleksi Parkit dengan pilihan warna hijau, kuning, biru, abu-abu, dan putih. Mudah dirawat, ramah untuk pemula, dan menarik untuk hiasan di rumah."
  }
];

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const birdGrid = document.getElementById("birdGrid");

  const birdModal = document.getElementById("birdModal");
  const modalClose = document.getElementById("modalClose");
  const modalImage = document.getElementById("modalImage");
  const modalStatus = document.getElementById("modalStatus");
  const modalTitle = document.getElementById("modalTitle");
  const modalPrice = document.getElementById("modalPrice");
  const modalDesc = document.getElementById("modalDesc");
  const modalSpecs = document.getElementById("modalSpecs");
  const modalAskBtn = document.getElementById("modalAskBtn");

  const contactForm = document.getElementById("contactForm");
  const namaInput = document.getElementById("nama");
  const noWaInput = document.getElementById("noWa");
  const pesanInput = document.getElementById("pesan");
  const formSuccess = document.getElementById("formSuccess");
  const formSuccessText = document.getElementById("formSuccessText");
  const resetFormBtn = document.getElementById("resetFormBtn");

  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  let selectedBirdName = "";
  let lastFocused = null;


  birds.forEach((bird) => {
    const card = document.createElement("article");
    card.className = "bird-card";
    card.setAttribute("data-id", bird.id);
    card.innerHTML = `
      <div class="bird-media">
        <img src="${bird.image}" alt="${bird.alt}" width="${bird.width}" height="${bird.height}" loading="lazy">
        <span class="bird-badge">${bird.status}</span>
      </div>
      <div class="bird-info">
        <h3>${bird.name}</h3>
        <p class="bird-meta">${bird.age} &bull; ${bird.gender}</p>
        <div class="bird-bottom">
          <span class="bird-price">${bird.price}</span>
          <button type="button" class="bird-detail-link" data-open="${bird.id}">
            Detail &rarr;
          </button>
        </div>
      </div>
    `;
    birdGrid.appendChild(card);
  });

  function setNavOpen(open) {
    navMenu.classList.toggle("open", open);
    navToggle.setAttribute("aria-expanded", String(open));
    navToggle.setAttribute(
      "aria-label",
      open ? "Tutup menu navigasi" : "Buka menu navigasi"
    );
  }

  navToggle.addEventListener("click", () => {
    const isOpen = navToggle.getAttribute("aria-expanded") === "true";
    setNavOpen(!isOpen);
  });

  navMenu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setNavOpen(false);
  });

  document.addEventListener("click", (event) => {
    if (
      navMenu.classList.contains("open") &&
      !navMenu.contains(event.target) &&
      !navToggle.contains(event.target)
    ) {
      setNavOpen(false);
    }
  });

  function openModal(birdId) {
    const bird = birds.find((item) => item.id === birdId);
    if (!bird) return;

    lastFocused = document.activeElement;
    selectedBirdName = bird.name;

    modalImage.src = bird.image;
    modalImage.alt = bird.alt;
    modalImage.width = bird.width;
    modalImage.height = bird.height;
    modalStatus.textContent = bird.status;
    modalTitle.textContent = bird.name;
    modalPrice.textContent = bird.price;
    modalDesc.textContent = bird.description;

    const specs = [
      ["Umur", bird.age],
      ["Kelamin", bird.gender],
      ["Pakan", bird.diet],
      ["Catatan", bird.note]
    ];

    modalSpecs.innerHTML = specs
      .map(
        ([label, val]) => `
        <div>
          <dt>${label}</dt>
          <dd>${val}</dd>
        </div>`
      )
      .join("");

    birdModal.hidden = false;
    document.body.classList.add("modal-open");
    modalClose.focus();
  }

  function closeModal() {
    if (birdModal.hidden) return;
    birdModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  birdGrid.addEventListener("click", (event) => {
    const card = event.target.closest(".bird-card");
    if (card) {
      openModal(card.dataset.id);
    }
  });

  modalClose.addEventListener("click", closeModal);
  birdModal.addEventListener("click", (event) => {
    if (event.target === birdModal) closeModal();
  });

  modalAskBtn.addEventListener("click", () => {
    closeModal();
    if (selectedBirdName) {
      pesanInput.value = `Halo, saya tertarik dengan ${selectedBirdName}. Boleh minta video bunyi terbaru dan jadwal pantau?`;
      clearError(pesanInput, "errorPesan");
    }
    formSuccess.hidden = true;
    document.getElementById("kontak").scrollIntoView({ behavior: "smooth" });
    setTimeout(() => namaInput.focus({ preventScroll: true }), 400);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
      setNavOpen(false);
    }
  });

  const faqButtons = document.querySelectorAll(".faq-question");
  faqButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const target = document.getElementById(btn.getAttribute("aria-controls"));
      const expanded = btn.getAttribute("aria-expanded") === "true";

      faqButtons.forEach((other) => {
        const panel = document.getElementById(other.getAttribute("aria-controls"));
        other.setAttribute("aria-expanded", "false");
        if (panel) panel.hidden = true;
      });

      btn.setAttribute("aria-expanded", String(!expanded));
      if (target) target.hidden = expanded;
    });
  });

  function setError(input, errId, msg) {
    input.closest(".form-group").classList.add("has-error");
    document.getElementById(errId).textContent = msg;
  }

  function clearError(input, errId) {
    input.closest(".form-group").classList.remove("has-error");
    document.getElementById(errId).textContent = "";
  }

  function validateForm() {
    let ok = true;

    if (namaInput.value.trim().length < 2) {
      setError(namaInput, "errorNama", "Isi nama minimal 2 huruf.");
      ok = false;
    } else {
      clearError(namaInput, "errorNama");
    }

    const rawWa = noWaInput.value.trim();
    const digits = rawWa.replace(/[^0-9]/g, "");
    if (!/^[0-9+\-\s()]+$/.test(rawWa) || digits.length < 10 || digits.length > 15) {
      setError(noWaInput, "errorNoWa", "Masukkan nomor aktif (10–15 angka).");
      ok = false;
    } else {
      clearError(noWaInput, "errorNoWa");
    }

    if (pesanInput.value.trim().length < 8) {
      setError(pesanInput, "errorPesan", "Tulis pesan minimal 8 karakter.");
      ok = false;
    } else {
      clearError(pesanInput, "errorPesan");
    }

    return ok;
  }

  namaInput.addEventListener("input", () => clearError(namaInput, "errorNama"));
  noWaInput.addEventListener("input", () => clearError(noWaInput, "errorNoWa"));
  pesanInput.addEventListener("input", () => clearError(pesanInput, "errorPesan"));

  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formSuccess.hidden = true;

    if (!validateForm()) return;

    formSuccessText.textContent = `Terima kasih, ${namaInput.value.trim()}. Pesan kamu dengan nomor ${noWaInput.value.trim()} sudah diterima secara simulasi di browser.`;
    formSuccess.hidden = false;
  });

  resetFormBtn.addEventListener("click", () => {
    contactForm.reset();
    formSuccess.hidden = true;
    clearError(namaInput, "errorNama");
    clearError(noWaInput, "errorNoWa");
    clearError(pesanInput, "errorPesan");
    namaInput.focus();
  });

  const trackedSections = document.querySelectorAll("main section[id]");
  window.addEventListener(
    "scroll",
    () => {
      let current = "";
      trackedSections.forEach((sec) => {
        if (window.scrollY >= sec.offsetTop - 130) {
          current = sec.id;
        }
      });

      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 20;
      if (nearBottom && trackedSections.length > 0) {
        current = trackedSections[trackedSections.length - 1].id;
      }

      navLinks.forEach((link) => {
        link.classList.toggle(
          "active",
          link.getAttribute("href") === `#${current}`
        );
      });
    },
    { passive: true }
  );
});