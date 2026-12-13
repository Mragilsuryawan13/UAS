// 1. Implementasi Object & Array of Objects untuk Data Produk + Multi-Gambar per Varian
const produkList = [
  {
    id: 1,
    nama: "Roti Sobek Lembut",
    kategori: "roti",
    harga: 25000,
    gambar: "img/roti-sobek.jpg",
    varian: ["Cokelat", "Keju", "Cokelat Keju"],
    galeriVarian: {
      "Cokelat": "img/roti-sobek-cokelat.jpg",
      "Keju": "img/roti-sobek-keju.jpg",
      "Cokelat Keju": "img/roti-sobek.jpg"
    }
  },
  {
    id: 2,
    nama: "Croissant Butter",
    kategori: "pastry",
    harga: 18000,
    gambar: "img/croissant.jpg",
    varian: ["Original", "Almond", "Matcha"],
    galeriVarian: {
      "Original": "img/croissant.jpg",
      "Almond": "img/croissant-almond.jpg",
      "Matcha": "img/croissant-matcha.jpg"
    }
  },
  {
    id: 3,
    nama: "Kue Tart Ulang Tahun",
    kategori: "kue",
    harga: 150000,
    gambar: "img/kue-tart.jpg",
    varian: ["Black Forest", "Red Velvet", "Tiramisu"],
    galeriVarian: {
      "Black Forest": "img/kue-tart.jpg",
      "Red Velvet": "img/kue-tart-redvelvet.jpg",
      "Tiramisu": "img/kue-tart-tiramisu.jpg"
    }
  },
  {
    id: 4,
    nama: "Roti Tawar Gandum",
    kategori: "roti",
    harga: 22000,
    gambar: "img/roti-gandum.jpg",
    varian: ["Original", "Gandum Utuh"],
    galeriVarian: {
      "Original": "img/roti-gandum.jpg",
      "Gandum Utuh": "img/roti-gandum-utuh.jpg"
    }
  },
  {
    id: 5,
    nama: "Danish Pastry Buah",
    kategori: "pastry",
    harga: 20000,
    gambar: "img/danish-pastry.jpg",
    varian: ["Stroberi", "Blueberry", "Peach"],
    galeriVarian: {
      "Stroberi": "img/danish-pastry.jpg",
      "Blueberry": "img/danish-blueberry.jpg",
      "Peach": "img/danish-peach.jpg"
    }
  },
  {
    id: 6,
    nama: "Bolu Gulung Premium",
    kategori: "kue",
    harga: 65000,
    gambar: "img/bolu-gulung.jpg",
    varian: ["Keju", "Moka", "Pandan"],
    galeriVarian: {
      "Keju": "img/bolu-gulung.jpg",
      "Moka": "img/bolu-gulung-moka.jpg",
      "Pandan": "img/bolu-gulung-pandan.jpg"
    }
  },
  {
    id: 7,
    nama: "Pain au Chocolat",
    kategori: "pastry",
    harga: 22000,
    gambar: "img/pain-au-chocolat.jpg",
    varian: ["Dark Chocolate", "Milk Chocolate", "Double Choco"],
    galeriVarian: {
      "Dark Chocolate": "img/pain-au-chocolat.jpg",
      "Milk Chocolate": "img/pain-milk-choco.jpg",
      "Double Choco": "img/pain-double-choco.jpg"
    }
  },
  {
    id: 8,
    nama: "Cinnamon Roll Glazed",
    kategori: "pastry",
    harga: 24000,
    gambar: "img/cinnamon-roll.jpg",
    varian: ["Original Glaze", "Cream Cheese", "Caramel Pecan"],
    galeriVarian: {
      "Original Glaze": "img/cinnamon-roll.jpg",
      "Cream Cheese": "img/cinnamon-cream-cheese.jpg",
      "Caramel Pecan": "img/cinnamon-caramel-pecan.jpg"
    }
  }
];

function getGambarVarian(produk, namaVarian) {
  if (produk.galeriVarian && produk.galeriVarian[namaVarian]) {
    return produk.galeriVarian[namaVarian];
  }
  return produk.gambar;
}

function handleImgFallback(imgEl, fallbackSrc) {
  if (imgEl.dataset.fallbackApplied === "1") return;
  imgEl.dataset.fallbackApplied = "1";
  imgEl.src = fallbackSrc;
}

// Mengambil data keranjang, catatan & riwayat pesanan dari LocalStorage
const RIWAYAT_KEY = "riwayatPesananLAroma";
const CATATAN_KEY = "catatanPesananLAroma";
const MAX_CATATAN_CHARS = 180;
const BIAYA_ANTAR_PESANAN = 12000;

let keranjang = JSON.parse(localStorage.getItem("keranjangRoti")) || [];
let riwayatPesanan = JSON.parse(localStorage.getItem(RIWAYAT_KEY)) || [];
let catatanPesanan = localStorage.getItem(CATATAN_KEY) || "";
let kategoriAktif = "semua";
let kataKunciPencarian = "";

// Format angka ke Rupiah
function formatRupiah(angka) {
  return "Rp " + Number(angka || 0).toLocaleString("id-ID");
}

function escapeHtml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

// 0. Pengaturan Light Mode & Dark Mode (DOM, EventListener & LocalStorage)
const THEME_KEY = "themeLAromaBakery";

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-mode", isDark);

  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
  }
}

function initTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(savedTheme);

  const toggleBtn = document.getElementById("theme-toggle");
  if (toggleBtn) {
    toggleBtn.addEventListener("click", function() {
      toggleBtn.classList.remove("clicked-pop");
      void toggleBtn.offsetWidth;
      toggleBtn.classList.add("clicked-pop");

      const nextTheme = document.body.classList.contains("dark-mode") ? "light" : "dark";
      localStorage.setItem(THEME_KEY, nextTheme);
      applyTheme(nextTheme);
    });
  }
}

// 0b. Pengaturan Catatan / Request Pelanggan + Penghitung Karakter + LocalStorage
function syncNoteCounter() {
  const countEl = document.getElementById("note-char-count");
  if (!countEl) return;
  const panjang = (catatanPesanan || "").length;
  countEl.textContent = `${panjang}/${MAX_CATATAN_CHARS}`;
}

function initCustomerNote() {
  const noteInput = document.getElementById("customer-note");
  if (!noteInput) return;

  if (catatanPesanan.length > MAX_CATATAN_CHARS) {
    catatanPesanan = catatanPesanan.slice(0, MAX_CATATAN_CHARS);
    localStorage.setItem(CATATAN_KEY, catatanPesanan);
  }

  noteInput.value = catatanPesanan;
  syncNoteCounter();

  noteInput.addEventListener("input", function() {
    let val = noteInput.value;
    if (val.length > MAX_CATATAN_CHARS) {
      val = val.slice(0, MAX_CATATAN_CHARS);
      noteInput.value = val;
    }
    catatanPesanan = val;
    localStorage.setItem(CATATAN_KEY, catatanPesanan);
    syncNoteCounter();
  });
}

function triggerCartBadgeBump() {
  const countEl = document.getElementById("cart-count");
  if (!countEl) return;
  countEl.classList.remove("badge-bump");
  void countEl.offsetWidth;
  countEl.classList.add("badge-bump");
}

function triggerButtonAddedFeedback(btn) {
  if (!btn) return;
  const originalText = btn.dataset.originalText || btn.textContent.trim();
  btn.dataset.originalText = originalText;

  if (btn._timer) clearTimeout(btn._timer);

  btn.classList.remove("clicked-pop");
  void btn.offsetWidth;
  btn.classList.add("clicked-pop");

  btn.textContent = "✓ Ditambahkan";
  btn.style.filter = "brightness(1.12)";

  btn._timer = setTimeout(() => {
    btn.textContent = originalText;
    btn.style.filter = "";
  }, 900);
}

function triggerTotalBoxPulse() {
  const totalBox = document.querySelector(".total-box");
  if (!totalBox) return;
  totalBox.classList.remove("updated-pulse");
  void totalBox.offsetWidth;
  totalBox.classList.add("updated-pulse");
}

// Update jumlah item di navbar & jumlah total katalog jika ada
function updateCartCount(animate = false) {
  const countEl = document.getElementById("cart-count");
  if (countEl) {
    let totalItem = 0;
    keranjang.forEach(item => {
      totalItem += item.jumlah;
    });
    countEl.textContent = totalItem;
    if (animate) {
      triggerCartBadgeBump();
    }
  }

  const allCountEl = document.getElementById("all-count");
  if (allCountEl) {
    allCountEl.textContent = produkList.length;
  }
}

// 2. Render Katalog Produk (Multi-Gambar Varian + Filter Kategori + Pencarian + Animasi)
function renderKatalog(filterKategori = kategoriAktif, keyword = kataKunciPencarian) {
  const katalogContainer = document.getElementById("katalog-list");
  if (!katalogContainer) return;

  kategoriAktif = filterKategori;
  kataKunciPencarian = keyword;

  const query = (keyword || "").trim().toLowerCase();
  katalogContainer.innerHTML = "";
  let idx = 0;

  produkList.forEach(produk => {
    const cocokKategori = filterKategori === "semua" || produk.kategori === filterKategori;
    const cocokNama =
      !query ||
      produk.nama.toLowerCase().includes(query) ||
      produk.kategori.toLowerCase().includes(query) ||
      produk.varian.some(v => v.toLowerCase().includes(query));

    if (cocokKategori && cocokNama) {
      const varianDefault = produk.varian[0];
      const gambarDefault = getGambarVarian(produk, varianDefault);

      let varianOptions = "";
      let thumbsHtml = "";

      produk.varian.forEach((v, vIdx) => {
        const imgVarian = getGambarVarian(produk, v);
        varianOptions += `<option value="${v}">${v}</option>`;
        thumbsHtml += `
          <button
            type="button"
            class="thumb-btn ${vIdx === 0 ? "active" : ""}"
            data-id="${produk.id}"
            data-varian="${v}"
            data-img="${imgVarian}"
            title="Lihat varian ${v}"
          >
            <img src="${imgVarian}" alt="${produk.nama} - ${v}" onerror="handleImgFallback(this, '${produk.gambar}')">
            <span>${v}</span>
          </button>
        `;
      });

      const card = document.createElement("article");
      card.className = "card";
      card.style.animationDelay = `${idx * 0.055}s`;
      idx++;
      card.innerHTML = `
        <div>
          <div class="card-gallery-wrap">
            <div class="card-img-wrap">
              <img
                id="main-img-${produk.id}"
                src="${gambarDefault}"
                alt="${produk.nama} - ${varianDefault}"
                class="card-img"
                onerror="handleImgFallback(this, '${produk.gambar}')"
              >
              <span class="kategori-pill">${produk.kategori}</span>
              <span class="variant-badge-overlay" id="variant-label-${produk.id}">${varianDefault}</span>
            </div>
            <div class="card-thumbs" style="grid-template-columns: repeat(${produk.varian.length}, 1fr);">
              ${thumbsHtml}
            </div>
          </div>
          <h3>${produk.nama}</h3>
          <p class="harga">${formatRupiah(produk.harga)}</p>
          <div class="card-controls-grid">
            <div>
              <label for="varian-${produk.id}">Varian:</label>
              <select id="varian-${produk.id}" class="varian-select" data-id="${produk.id}">
                ${varianOptions}
              </select>
            </div>
            <div>
              <label for="jumlah-${produk.id}">Jumlah:</label>
              <input type="number" id="jumlah-${produk.id}" value="1" min="1" max="50">
            </div>
          </div>
        </div>
        <button type="button" class="btn btn-tambah" data-id="${produk.id}">+ Tambah ke Pesanan</button>
      `;
      katalogContainer.appendChild(card);
    }
  });

  if (idx === 0) {
    katalogContainer.innerHTML = `
      <div class="empty-search-state">
        <h3>Produk tidak ditemukan</h3>
        <p>Tidak ada roti atau kue yang cocok dengan pencarian "<strong>${escapeHtml(keyword)}</strong>".</p>
      </div>
    `;
  }
}

function gantiTampilanVarianProduk(idProduk, namaVarian) {
  const produk = produkList.find(p => p.id === idProduk);
  if (!produk) return;

  const mainImg = document.getElementById(`main-img-${idProduk}`);
  const badgeLabel = document.getElementById(`variant-label-${idProduk}`);
  const selectEl = document.getElementById(`varian-${idProduk}`);
  const targetSrc = getGambarVarian(produk, namaVarian);

  if (selectEl && selectEl.value !== namaVarian) {
    selectEl.value = namaVarian;
  }
  if (badgeLabel) {
    badgeLabel.textContent = namaVarian;
  }

  if (mainImg) {
    mainImg.classList.add("img-switching");
    setTimeout(() => {
      mainImg.dataset.fallbackApplied = "0";
      mainImg.src = targetSrc;
      mainImg.alt = `${produk.nama} - ${namaVarian}`;
      mainImg.classList.remove("img-switching");
    }, 110);
  }

  const card = mainImg ? mainImg.closest(".card") : null;
  if (card) {
    card.querySelectorAll(".thumb-btn").forEach(btn => {
      btn.classList.toggle("active", btn.getAttribute("data-varian") === namaVarian);
    });
  }
}

function masukkanItemKeKeranjang(itemBaru) {
  const indexAda = keranjang.findIndex(
    item => item.id === itemBaru.id && item.varian === itemBaru.varian
  );
  if (indexAda !== -1) {
    keranjang[indexAda].jumlah += itemBaru.jumlah;
  } else {
    keranjang.push({
      id: itemBaru.id,
      nama: itemBaru.nama,
      varian: itemBaru.varian,
      harga: itemBaru.harga,
      jumlah: itemBaru.jumlah
    });
  }
}

// 3. Fungsi Tambah ke Keranjang & Simpan ke LocalStorage
function tambahKeKeranjang(idProduk, btnEl = null) {
  const produk = produkList.find(p => p.id === idProduk);
  const varianEl = document.getElementById(`varian-${idProduk}`);
  const jumlahEl = document.getElementById(`jumlah-${idProduk}`);
  if (!produk || !varianEl || !jumlahEl) return;

  const varian = varianEl.value;
  const jumlah = parseInt(jumlahEl.value, 10);

  if (isNaN(jumlah) || jumlah < 1) {
    alert("Jumlah pesanan minimal 1.");
    return;
  }

  masukkanItemKeKeranjang({
    id: produk.id,
    nama: produk.nama,
    varian: varian,
    harga: produk.harga,
    jumlah: jumlah
  });

  localStorage.setItem("keranjangRoti", JSON.stringify(keranjang));
  updateCartCount(true);
  triggerButtonAddedFeedback(btnEl);
}

const katalogListEl = document.getElementById("katalog-list");
if (katalogListEl) {
  katalogListEl.addEventListener("click", function(e) {
    const thumbBtn = e.target.closest(".thumb-btn");
    if (thumbBtn) {
      const idProduk = parseInt(thumbBtn.getAttribute("data-id"), 10);
      const varian = thumbBtn.getAttribute("data-varian");
      gantiTampilanVarianProduk(idProduk, varian);
      return;
    }

    const btn = e.target.closest(".btn-tambah");
    if (btn) {
      const idProduk = parseInt(btn.getAttribute("data-id"), 10);
      tambahKeKeranjang(idProduk, btn);
    }
  });

  katalogListEl.addEventListener("change", function(e) {
    const selectEl = e.target.closest(".varian-select");
    if (selectEl) {
      const idProduk = parseInt(selectEl.getAttribute("data-id"), 10);
      gantiTampilanVarianProduk(idProduk, selectEl.value);
    }
  });
}

// 4. Render Halaman Pesanan & Hitung Subtotal, PPN 10% (bebas PPN untuk Antar Pesanan), Biaya Antar & Total
function hitungRincianPesanan() {
  let subtotalSemua = 0;
  keranjang.forEach(item => {
    subtotalSemua += item.harga * item.jumlah;
  });

  const tipePesananEl = document.getElementById("tipe-pesanan");
  const tipePesanan = tipePesananEl ? tipePesananEl.value : "";
  const kenaPpn = keranjang.length > 0 && tipePesanan !== "Antar Pesanan";
  const ppn = kenaPpn ? Math.round(subtotalSemua * 0.1) : 0;
  const biayaAntar = (tipePesanan === "Antar Pesanan" && keranjang.length > 0)
    ? BIAYA_ANTAR_PESANAN
    : 0;
  const totalBayar = subtotalSemua + ppn + biayaAntar;

  return {
    tipePesanan,
    subtotalSemua,
    ppn,
    biayaAntar,
    totalBayar
  };
}

function ubahJumlahItem(index, delta, btnEl = null) {
  if (!keranjang[index]) return;
  if (btnEl) {
    btnEl.classList.remove("clicked-pop");
    void btnEl.offsetWidth;
    btnEl.classList.add("clicked-pop");
  }

  const nextQty = keranjang[index].jumlah + delta;
  if (nextQty <= 0) {
    keranjang.splice(index, 1);
  } else {
    keranjang[index].jumlah = nextQty;
  }
  localStorage.setItem("keranjangRoti", JSON.stringify(keranjang));
  renderKeranjang(true);
  updateCartCount(true);
}

function renderKeranjang(animateSummary = false) {
  const listEl = document.getElementById("keranjang-list");
  const subtotalEl = document.getElementById("subtotal-harga");
  const ppnEl = document.getElementById("ppn-harga");
  const ongkirEl = document.getElementById("ongkir-harga");
  const totalEl = document.getElementById("total-harga");
  if (!listEl || !totalEl) return;

  listEl.innerHTML = "";

  if (keranjang.length === 0) {
    listEl.innerHTML = "<p>Keranjang pesanan Anda masih kosong. Silakan pilih roti atau kue di Katalog.</p>";
  } else {
    keranjang.forEach((item, index) => {
      const subtotalItem = item.harga * item.jumlah;

      const div = document.createElement("div");
      div.className = "keranjang-item";
      div.style.animationDelay = `${index * 0.05}s`;
      div.innerHTML = `
        <div>
          <strong>${escapeHtml(item.nama)}</strong> <span class="kategori-pill" style="position:static;display:inline-block;padding:0.1rem 0.55rem;font-size:0.7rem;">${escapeHtml(item.varian)}</span><br>
          <small>${item.jumlah} x ${formatRupiah(item.harga)} = <b>${formatRupiah(subtotalItem)}</b></small>
        </div>
        <div class="keranjang-actions">
          <div class="qty-stepper">
            <button type="button" class="qty-step-btn" onclick="ubahJumlahItem(${index}, -1, this)" aria-label="Kurangi jumlah">-</button>
            <span class="qty-val">${item.jumlah}</span>
            <button type="button" class="qty-step-btn" onclick="ubahJumlahItem(${index}, 1, this)" aria-label="Tambah jumlah">+</button>
          </div>
          <button type="button" class="btn-hapus" onclick="hapusItem(${index}, this)">Hapus</button>
        </div>
      `;
      listEl.appendChild(div);
    });
  }

  const { subtotalSemua, ppn, biayaAntar, totalBayar } = hitungRincianPesanan();

  if (subtotalEl) subtotalEl.textContent = formatRupiah(subtotalSemua);
  if (ppnEl) ppnEl.textContent = formatRupiah(ppn);
  if (ongkirEl) ongkirEl.textContent = formatRupiah(biayaAntar);
  totalEl.textContent = formatRupiah(totalBayar);

  if (animateSummary) {
    triggerTotalBoxPulse();
  }
}

function hapusItem(index, btnEl = null) {
  if (btnEl) {
    btnEl.classList.remove("clicked-pop");
    void btnEl.offsetWidth;
    btnEl.classList.add("clicked-pop");
  }
  keranjang.splice(index, 1);
  localStorage.setItem("keranjangRoti", JSON.stringify(keranjang));
  renderKeranjang(true);
  updateCartCount(true);
}

// 4b. Render & Kelola Riwayat Pesanan Terkonfirmasi + Pesan Ulang
function pesanUlangRiwayat(index, btnEl = null) {
  const order = riwayatPesanan[index];
  if (!order || !Array.isArray(order.items)) return;

  order.items.forEach(item => {
    masukkanItemKeKeranjang(item);
  });

  if (order.catatan) {
    catatanPesanan = String(order.catatan).slice(0, MAX_CATATAN_CHARS);
    localStorage.setItem(CATATAN_KEY, catatanPesanan);
    const noteInput = document.getElementById("customer-note");
    if (noteInput) {
      noteInput.value = catatanPesanan;
    }
    syncNoteCounter();
  }

  localStorage.setItem("keranjangRoti", JSON.stringify(keranjang));
  renderKeranjang(true);
  updateCartCount(true);
  triggerButtonAddedFeedback(btnEl);
}

function renderRiwayatPesanan() {
  const riwayatEl = document.getElementById("riwayat-list");
  const hapusBtn = document.getElementById("btn-hapus-riwayat");
  if (!riwayatEl) return;

  riwayatEl.innerHTML = "";

  if (!riwayatPesanan.length) {
    if (hapusBtn) hapusBtn.style.display = "none";
    riwayatEl.innerHTML = "<p style='color: var(--espresso-light); font-size: 0.92rem;'>Belum ada riwayat pesanan yang dikonfirmasi.</p>";
    return;
  }

  if (hapusBtn) hapusBtn.style.display = "inline-block";

  riwayatPesanan.forEach((order, idx) => {
    const ringkasItem = order.items
      .map(it => `${it.nama} (${it.varian}) x${it.jumlah}`)
      .join(", ");

    const infoLokasi = order.detailLokasi || (order.alamat ? `Alamat: ${order.alamat}` : "");
    const infoTipe = order.tipePesanan ? ` • <b>${escapeHtml(order.tipePesanan)}</b>` : "";
    const infoCatatan = order.catatan
      ? `<small style="display: block; color: var(--terracotta); margin-top: 0.2rem;">Catatan: "${escapeHtml(order.catatan)}"</small>`
      : "";
    const infoOngkir = typeof order.biayaAntar === "number" && order.biayaAntar > 0
      ? ` <small style="color: var(--espresso-light);">(Ongkir ${formatRupiah(order.biayaAntar)}, Bebas PPN)</small>`
      : "";

    const card = document.createElement("article");
    card.className = "keranjang-item";
    card.style.borderLeftColor = "var(--terracotta)";
    card.style.animationDelay = `${idx * 0.05}s`;
    card.innerHTML = `
      <div>
        <div style="display: flex; align-items: center; gap: 0.5rem; flex-wrap: wrap;">
          <strong>#${escapeHtml(order.kode)}</strong>
          <small style="color: var(--espresso-light);">${escapeHtml(order.tanggal)}</small>
        </div>
        <div style="margin-top: 0.25rem; font-size: 0.9rem;">
          Pemesan: <strong>${escapeHtml(order.nama)}</strong>${infoTipe} • ${escapeHtml(order.pembayaran)}
        </div>
        <small style="display: block; color: var(--espresso-light); margin-top: 0.2rem;">${escapeHtml(ringkasItem)}</small>
        <small style="display: block; color: var(--espresso-light); margin-top: 0.15rem;">${escapeHtml(infoLokasi)}</small>
        ${infoCatatan}
      </div>
      <div style="display: flex; flex-direction: column; align-items: flex-end; gap: 0.45rem; white-space: nowrap;">
        <strong style="color: var(--terracotta); font-size: 1rem;">${escapeHtml(order.totalTeks)}</strong>
        ${infoOngkir}
        <button type="button" class="btn btn-pesan-ulang" style="margin-top: 0; padding: 0.42rem 0.95rem; font-size: 0.82rem;" onclick="pesanUlangRiwayat(${idx}, this)">Pesan Ulang</button>
      </div>
    `;
    riwayatEl.appendChild(card);
  });
}

const btnHapusRiwayat = document.getElementById("btn-hapus-riwayat");
if (btnHapusRiwayat) {
  btnHapusRiwayat.addEventListener("click", function() {
    btnHapusRiwayat.classList.remove("clicked-pop");
    void btnHapusRiwayat.offsetWidth;
    btnHapusRiwayat.classList.add("clicked-pop");

    riwayatPesanan = [];
    localStorage.removeItem(RIWAYAT_KEY);
    renderRiwayatPesanan();
  });
}

// Toggle input Nomor Meja / Alamat berdasarkan Tipe Pesanan + Hitung Ulang Biaya
const tipePesananEl = document.getElementById("tipe-pesanan");
const groupMejaEl = document.getElementById("group-meja");
const groupAlamatEl = document.getElementById("group-alamat");

function syncTipePesananFields() {
  if (!tipePesananEl || !groupMejaEl || !groupAlamatEl) return;
  const tipe = tipePesananEl.value;

  if (tipe === "Makan di Tempat") {
    groupMejaEl.style.display = "block";
    groupAlamatEl.style.display = "none";
  } else if (tipe === "Antar Pesanan") {
    groupMejaEl.style.display = "none";
    groupAlamatEl.style.display = "block";
  } else {
    groupMejaEl.style.display = "none";
    groupAlamatEl.style.display = "none";
  }

  renderKeranjang(true);
}

if (tipePesananEl) {
  tipePesananEl.addEventListener("change", syncTipePesananFields);
}

// 5. EventListener & Validasi Form Pemesanan
const formPemesanan = document.getElementById("form-pemesanan");
if (formPemesanan) {
  formPemesanan.addEventListener("submit", function(e) {
    e.preventDefault();

    const submitBtn = formPemesanan.querySelector("button[type='submit']");
    if (submitBtn) {
      submitBtn.classList.remove("clicked-pop");
      void submitBtn.offsetWidth;
      submitBtn.classList.add("clicked-pop");
    }

    if (keranjang.length === 0) {
      alert("Keranjang masih kosong! Tambahkan produk terlebih dahulu.");
      return;
    }

    const tipePesanan = document.getElementById("tipe-pesanan").value;
    const nama = document.getElementById("nama").value.trim();
    const telepon = document.getElementById("telepon").value.trim();
    const nomorMeja = document.getElementById("nomor-meja").value.trim();
    const alamat = document.getElementById("alamat").value.trim();
    const noteEl = document.getElementById("customer-note");
    const catatanFinal = (noteEl ? noteEl.value : catatanPesanan).trim().slice(0, MAX_CATATAN_CHARS);
    const pembayaran = document.getElementById("pembayaran").value;

    let valid = true;

    document.querySelectorAll(".error-msg").forEach(el => el.textContent = "");

    if (tipePesanan === "") {
      document.getElementById("err-tipe").textContent = "Pilih tipe pesanan (Makan di Tempat atau Antar Pesanan).";
      valid = false;
    }
    if (nama.length < 3) {
      document.getElementById("err-nama").textContent = "Nama minimal 3 karakter.";
      valid = false;
    }
    if (!/^[0-9]{10,14}$/.test(telepon)) {
      document.getElementById("err-telepon").textContent = "Nomor HP harus berupa angka (10-14 digit).";
      valid = false;
    }
    if (tipePesanan === "Makan di Tempat" && nomorMeja.length < 1) {
      document.getElementById("err-meja").textContent = "Nomor meja wajib diisi untuk makan di tempat.";
      valid = false;
    }
    if (tipePesanan === "Antar Pesanan" && alamat.length < 10) {
      document.getElementById("err-alamat").textContent = "Alamat pengiriman terlalu singkat (minimal 10 karakter).";
      valid = false;
    }
    if (pembayaran === "") {
      document.getElementById("err-pembayaran").textContent = "Pilih metode pembayaran.";
      valid = false;
    }

    if (valid) {
      const { ppn, biayaAntar, totalBayar } = hitungRincianPesanan();
      const totalTeks = formatRupiah(totalBayar);
      const kodeOrder = "LAR-" + Date.now().toString().slice(-6);
      const tanggalOrder = new Date().toLocaleString("id-ID", {
        dateStyle: "medium",
        timeStyle: "short"
      });
      const detailLokasi = tipePesanan === "Makan di Tempat"
        ? `Meja: ${nomorMeja}`
        : `Alamat: ${alamat}`;

      const pesananBaru = {
        kode: kodeOrder,
        tanggal: tanggalOrder,
        tipePesanan: tipePesanan,
        detailLokasi: detailLokasi,
        ppn: ppn,
        biayaAntar: biayaAntar,
        nama: nama,
        telepon: telepon,
        alamat: alamat,
        nomorMeja: nomorMeja,
        catatan: catatanFinal,
        pembayaran: pembayaran,
        totalTeks: totalTeks,
        items: keranjang.map(item => ({ ...item }))
      };

      riwayatPesanan.unshift(pesananBaru);
      localStorage.setItem(RIWAYAT_KEY, JSON.stringify(riwayatPesanan));

      const strukEl = document.getElementById("struk-pesanan");
      strukEl.style.display = "block";
      strukEl.innerHTML = `
        <h3>Pesanan Berhasil Dibuat!</h3>
        <p>Kode Pesanan: <strong>#${escapeHtml(kodeOrder)}</strong></p>
        <p>Tipe Pesanan: <strong>${escapeHtml(tipePesanan)}</strong> (${escapeHtml(detailLokasi)})</p>
        <p>Catatan / Request: <strong>${catatanFinal ? `"${escapeHtml(catatanFinal)}"` : "-"}</strong></p>
        <p>PPN: <strong>${formatRupiah(ppn)}</strong> • Biaya Antar: <strong>${formatRupiah(biayaAntar)}</strong></p>
        <p>Terima kasih, <strong>${escapeHtml(nama)}</strong>.</p>
        <p>Total Pembayaran: <strong>${escapeHtml(totalTeks)}</strong> (${escapeHtml(pembayaran)})</p>
      `;

      keranjang = [];
      localStorage.removeItem("keranjangRoti");

      catatanPesanan = "";
      localStorage.removeItem(CATATAN_KEY);
      if (noteEl) {
        noteEl.value = "";
      }
      syncNoteCounter();

      renderKeranjang(false);
      renderRiwayatPesanan();
      updateCartCount(false);
      formPemesanan.reset();
      syncTipePesananFields();
    }
  });
}

// 6. Implementasi jQuery untuk Filter Kategori & Pencarian di Katalog
$(document).ready(function() {
  initTheme();
  initCustomerNote();
  updateCartCount(false);
  renderKatalog("semua", "");
  renderKeranjang(false);
  renderRiwayatPesanan();

  $("#search-produk").on("input", function() {
    const val = $(this).val() || "";
    kataKunciPencarian = val;
    $("#clear-search").toggle(val.trim().length > 0);
    renderKatalog(kategoriAktif, kataKunciPencarian);
  });

  $("#clear-search").on("click", function() {
    $(this).removeClass("clicked-pop");
    void this.offsetWidth;
    $(this).addClass("clicked-pop");

    $("#search-produk").val("").trigger("input").focus();
  });

  $(".filter-btn").click(function() {
    const $btn = $(this);
    if ($btn.hasClass("active")) {
      $btn.removeClass("clicked-pop");
      void $btn[0].offsetWidth;
      $btn.addClass("clicked-pop");
      return;
    }

    $btn.removeClass("clicked-pop");
    void $btn[0].offsetWidth;
    $btn.addClass("clicked-pop");

    $(".filter-btn").removeClass("active");
    $btn.addClass("active");

    const kategori = $btn.data("kategori");
    const $list = $("#katalog-list");
    $list.addClass("is-filtering");

    setTimeout(function() {
      renderKatalog(kategori, kataKunciPencarian);
      $list.removeClass("is-filtering");
    }, 140);
  });
});