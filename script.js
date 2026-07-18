// ============================================================
// SCRIPT UNTUK WEBSITE JAJAN YUK DI UMKM UMC
// ============================================================

// ===== 1. TAMPILKAN SEMUA KARTU JAJANAN =====
function tampilkanKantin(data) {
    const grid = document.getElementById('jajananGrid');
    grid.innerHTML = '';

    data.forEach(item => {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-kategori', item.kategori);

        const gambarPath = `assets/images/kantin/${item.gambar}`;

        card.innerHTML = `
            <img src="${gambarPath}" alt="${item.nama}" class="card-image" loading="lazy" onerror="this.style.display='none'">
            <div class="card-body">
                <div class="card-title">${item.nama}</div>
                <div class="card-menu">
                    ${item.menu.map(m => `<span class="tag">${m}</span>`).join('')}
                </div>
                <div class="card-price">${item.harga}</div>
                <div class="card-desc">${item.deskripsi.substring(0, 80)}...</div>
                <div class="card-footer">
                    <div class="card-rating">
                        <i class="fas fa-star"></i> ${item.rating}
                    </div>
                    <div class="card-hours">
                        <i class="far fa-clock"></i> ${item.jamBuka}
                    </div>
                </div>
            </div>
        `;

        // EVENT KLIK CARD → BUKA MODAL DESKRIPSI
        card.addEventListener('click', function(e) {
            bukaModal(item);
        });

        grid.appendChild(card);
    });
}

// ===== 2. BUKA MODAL =====
function bukaModal(item) {
    const modal = document.getElementById('modal');
    const modalBody = document.getElementById('modalBody');

    if (!modal || !modalBody) return;

    const gambarPath = `assets/images/kantin/${item.gambar}`;

    modalBody.innerHTML = `
        <img src="${gambarPath}" alt="${item.nama}" class="modal-image" loading="lazy" onerror="this.src='assets/images/kantin/default.jpg'">
        <div class="modal-title">${item.nama}</div>
        <div class="modal-rating">${'⭐'.repeat(Math.floor(item.rating))} ${item.rating}</div>
        <div class="modal-desc">${item.deskripsi}</div>
        <div class="modal-info">
            <div class="modal-info-item"><i class="fas fa-map-marker-alt"></i> ${item.lokasi}</div>
            <div class="modal-info-item"><i class="far fa-clock"></i> ${item.jamBuka}</div>
        </div>
        <div class="modal-menu">
            <h4>📋 Menu:</h4>
            ${item.menu.map(m => `
                <div class="modal-menu-item">
                    <span class="menu-name">${m}</span>
                    <span class="menu-price">${item.harga}</span>
                </div>
            `).join('')}
        </div>
        <div class="modal-price">💰 Estimasi: ${item.harga}</div>
    `;

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// ===== 3. TUTUP MODAL =====
function tutupModal() {
    const modal = document.getElementById('modal');
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
}

// ===== 4. FILTER KATEGORI =====
function filterKantin(kategori) {
    const cards = document.querySelectorAll('.card');

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-filter') === kategori) {
            btn.classList.add('active');
        }
    });

    cards.forEach(card => {
        if (kategori === 'all' || card.getAttribute('data-kategori') === kategori) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ===== 5. SEARCH =====
function searchFood() {
    const keyword = document.getElementById('searchInput').value.toLowerCase();
    const cards = document.querySelectorAll('.card');

    cards.forEach(card => {
        const title = card.querySelector('.card-title').textContent.toLowerCase();
        const desc = card.querySelector('.card-desc').textContent.toLowerCase();

        if (title.includes(keyword) || desc.includes(keyword)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// ===== 6. NAVBAR MOBILE =====
document.getElementById('menuToggle').addEventListener('click', () => {
    document.getElementById('navLinks').classList.toggle('open');
});

// ===== 7. TUTUP MODAL (KLIK TOMBOL X) =====
document.getElementById('closeModal').addEventListener('click', tutupModal);

// ===== 8. TUTUP MODAL (KLIK DI LUAR MODAL) =====
window.addEventListener('click', (e) => {
    if (e.target === document.getElementById('modal')) {
        tutupModal();
    }
});

// ===== 9. FILTER (KLIK TOMBOL) =====
document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const kategori = btn.getAttribute('data-filter');
        filterKantin(kategori);
    });
});

// ===== 10. SEARCH (TEKAN ENTER) =====
document.getElementById('searchInput').addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        searchFood();
    }
});

// ===== 11. JALANKAN! =====
tampilkanKantin(dataKantin);