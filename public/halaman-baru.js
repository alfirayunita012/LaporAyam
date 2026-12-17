// ========== DATA MOCKUP UNTUK HALAMAN-HALAMAN BARU ==========

// Data profil user
const mockProfil = {
  nama: 'Ahmad Suryanto',
  email: 'ahmad.suryanto@mitra.ayam',
  role: 'Mitra Pemelihara',
  lokasi: 'Desa Sukamaju, Kabupaten Bandung',
  perusahaan: 'PT. Ayam Sejahtera Indonesia',
  hp: '+62 812-3456-7890',
  terdaftarSejak: '15 Januari 2026',
  avatar: '👨‍🌾',
  stats: {
    kandangAktif: 3,
    laporBulanIni: 45,
    tepatWaktu: 98,
    peringatanAktif: 2,
  },
  aktivitas: [
    {time: '1 jam lalu', desc: 'Mengirim laporan untuk Kandang A-01'},
    {time: '3 jam lalu', desc: 'Mengirim laporan untuk Kandang B-02'},
    {time: '1 hari lalu', desc: 'Menambahkan kandang baru: Kandang C-03'},
    {time: '2 hari lalu', desc: 'Mengubah profil'},
    {time: '5 hari lalu', desc: 'Menerima sertifikat pelaporan terbaik'},
  ],
};

// Data perusahaan mockup untuk admin
const mockPerusahaan = [
  {
    id: '1',
    nama: 'PT. Ayam Sejahtera',
    alamat: 'Jakarta Pusat',
    kontak: '+62-21-5678-9012',
    email: 'admin@ayam-sejahtera.id',
    mitra: 8,
    kandang: 25,
  },
  {
    id: '2',
    nama: 'PT. Broiler Nusantara',
    alamat: 'Bandung',
    kontak: '+62-22-3456-7890',
    email: 'admin@broiler-nusantara.id',
    mitra: 6,
    kandang: 20,
  },
  {
    id: '3',
    nama: 'CV. Peternakan Mandiri',
    alamat: 'Yogyakarta',
    kontak: '+62-274-5678-9012',
    email: 'admin@peternakan-mandiri.id',
    mitra: 5,
    kandang: 15,
  },
  {
    id: '4',
    nama: 'PT. Ayam Prima',
    alamat: 'Surabaya',
    kontak: '+62-31-2345-6789',
    email: 'admin@ayam-prima.id',
    mitra: 3,
    kandang: 12,
  },
  {
    id: '5',
    nama: 'Koperasi Peternak Ayam',
    alamat: 'Medan',
    kontak: '+62-61-5555-6666',
    email: 'admin@koperasi-peternak.id',
    mitra: 2,
    kandang: 6,
  },
];

// Data statistik admin
const mockAdminStats = {
  totalPerusahaan: 5,
  totalMitra: 24,
  totalKandang: 78,
  totalAyam: 234500,
  laporHariIni: 72,
  peringatanAktif: 8,
  grafikPelaporan: [
    {hari: 'Senin', lapor: 72, total: 78},
    {hari: 'Selasa', lapor: 72, total: 78},
    {hari: 'Rabu', lapor: 61, total: 78},
    {hari: 'Kamis', lapor: 69, total: 78},
    {hari: 'Jumat', lapor: 74, total: 78},
    {hari: 'Sabtu', lapor: 69, total: 78},
    {hari: 'Minggu', lapor: 71, total: 78},
  ],
};

// Data riwayat laporan mockup
const mockRiwayatLaporan = [
  {
    id: 'lap-001',
    kandang: 'Kandang A-01',
    kandangId: 'k1',
    tanggal: '2026-12-16',
    umurHari: 35,
    pakan: 4.5,
    ayamMati: 2,
    mortalitas: 0.2,
    vaksin: 'ND-IB',
    vitamin: 'Vita Chick',
    bobot: 1850,
    sekam: 2,
    status: 'Terkirim',
    peringatan: null,
  },
  {
    id: 'lap-002',
    kandang: 'Kandang B-02',
    kandangId: 'k2',
    tanggal: '2026-12-16',
    umurHari: 28,
    pakan: 3.8,
    ayamMati: 1,
    mortalitas: 0.15,
    vaksin: null,
    vitamin: 'Elektrolit',
    bobot: null,
    sekam: 1.5,
    status: 'Terkirim',
    peringatan: null,
  },
  {
    id: 'lap-003',
    kandang: 'Kandang A-01',
    kandangId: 'k1',
    tanggal: '2026-12-15',
    umurHari: 34,
    pakan: 4.5,
    ayamMati: 1,
    mortalitas: 0.1,
    vaksin: null,
    vitamin: null,
    bobot: 1800,
    sekam: 2,
    status: 'Terkirim',
    peringatan: null,
  },
  {
    id: 'lap-004',
    kandang: 'Kandang C-03',
    kandangId: 'k3',
    tanggal: '2026-12-16',
    umurHari: 15,
    pakan: 2.5,
    ayamMati: 3,
    mortalitas: 0.8,
    vaksin: 'Gumboro',
    vitamin: null,
    bobot: null,
    sekam: 1,
    status: 'Terkirim',
    peringatan: 'Kematian tinggi (≥ 0.5%)',
  },
  {
    id: 'lap-005',
    kandang: 'Kandang B-02',
    kandangId: 'k2',
    tanggal: '2026-12-15',
    umurHari: 27,
    pakan: 3.8,
    ayamMati: 0,
    mortalitas: 0,
    vaksin: null,
    vitamin: 'Vitamin C',
    bobot: null,
    sekam: 1.5,
    status: 'Terkirim',
    peringatan: null,
  },
  {
    id: 'lap-006',
    kandang: 'Kandang A-01',
    kandangId: 'k1',
    tanggal: '2026-12-14',
    umurHari: 33,
    pakan: 4.5,
    ayamMati: 2,
    mortalitas: 0.2,
    vaksin: null,
    vitamin: 'Vita Chick',
    bobot: null,
    sekam: 2,
    status: 'Terkirim',
    peringatan: null,
  },
  {
    id: 'lap-007',
    kandang: 'Kandang C-03',
    kandangId: 'k3',
    tanggal: '2026-12-15',
    umurHari: 14,
    pakan: 2.5,
    ayamMati: 2,
    mortalitas: 0.6,
    vaksin: null,
    vitamin: null,
    bobot: null,
    sekam: 1,
    status: 'Terkirim',
    peringatan: 'Kematian tinggi (≥ 0.5%)',
  },
  {
    id: 'lap-008',
    kandang: 'Kandang B-02',
    kandangId: 'k2',
    tanggal: '2026-12-14',
    umurHari: 26,
    pakan: 3.8,
    ayamMati: 1,
    mortalitas: 0.15,
    vaksin: 'ND Lasota',
    vitamin: null,
    bobot: null,
    sekam: 1.5,
    status: 'Terkirim',
    peringatan: null,
  },
];

// ========== FUNGSI-FUNGSI UNTUK HALAMAN BARU ==========

/**
 * Render halaman Riwayat Laporan
 */
function renderHalamanRiwayat({ $, el, kosong, formatTanggal }) {
  const containerList = $('riwayat-list');
  const filterKandang = $('riwayat-kandang-filter');
  const sortSelect = $('riwayat-sort');

  // Populate filter kandang
  const daftarKandang = [...new Set(mockRiwayatLaporan.map(r => r.kandang))];
  filterKandang.replaceChildren(
    el('option', {value: ''}, '-- Semua Kandang --'),
    ...daftarKandang.map(nama => el('option', {value: nama}, nama))
  );

  function updateRiwayat() {
    let data = [...mockRiwayatLaporan];
    
    // Filter berdasarkan kandang
    const selectedKandang = filterKandang.value;
    if (selectedKandang) {
      data = data.filter(r => r.kandang === selectedKandang);
    }

    // Sort
    const sortBy = sortSelect.value;
    if (sortBy === 'terbaru') {
      data.sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
    } else if (sortBy === 'terlama') {
      data.sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));
    }

    // Render cards
    if (data.length === 0) {
      containerList.replaceChildren(kosong('📭', 'Tidak ada riwayat', 'Mulai mengirim laporan untuk melihat riwayatnya di sini.'));
    } else {
      containerList.replaceChildren(
        ...data.map(laporan => el('div', {class: 'riwayat-card'},
          el('div', {class: 'riwayat-header'},
            el('div', {},
              el('div', {class: 'riwayat-title'}, `🐔 ${laporan.kandang}`),
              el('div', {class: 'riwayat-date'}, formatTanggal(laporan.tanggal))
            ),
            el('span', {class: 'riwayat-status' + (laporan.peringatan ? ' warning' : '')}, 
              laporan.peringatan ? '⚠️ ' + laporan.peringatan : '✅ Normal'
            )
          ),
          el('div', {class: 'riwayat-content'},
            el('div', {class: 'riwayat-row'},
              el('span', {class: 'riwayat-label'}, '🐣 Umur'),
              el('span', {class: 'riwayat-value'}, `${laporan.umurHari} hari`)
            ),
            el('div', {class: 'riwayat-row'},
              el('span', {class: 'riwayat-label'}, '🌾 Pakan'),
              el('span', {class: 'riwayat-value'}, `${laporan.pakan} sak`)
            ),
            el('div', {class: 'riwayat-row'},
              el('span', {class: 'riwayat-label'}, '🪦 Kematian'),
              el('span', {class: 'riwayat-value'}, `${laporan.ayamMati} ekor (${laporan.mortalitas}%)`)
            ),
            laporan.vaksin ? el('div', {class: 'riwayat-row'},
              el('span', {class: 'riwayat-label'}, '💉 Vaksin'),
              el('span', {class: 'riwayat-value'}, laporan.vaksin)
            ) : null,
            laporan.vitamin ? el('div', {class: 'riwayat-row'},
              el('span', {class: 'riwayat-label'}, '💊 Vitamin'),
              el('span', {class: 'riwayat-value'}, laporan.vitamin)
            ) : null,
            laporan.bobot ? el('div', {class: 'riwayat-row'},
              el('span', {class: 'riwayat-label'}, '⚖️ Bobot'),
              el('span', {class: 'riwayat-value'}, `${laporan.bobot} g`)
            ) : null,
            el('div', {class: 'riwayat-row'},
              el('span', {class: 'riwayat-label'}, '🪵 Sekam'),
              el('span', {class: 'riwayat-value'}, `${laporan.sekam} karung`)
            )
          )
        ))
      );
    }
  }

  // Event listeners
  filterKandang.onchange = updateRiwayat;
  sortSelect.onchange = updateRiwayat;

  // Initial render
  updateRiwayat();
}

/**
 * Render halaman Profil User
 */
// Profil contoh disimpan di browser, terpisah dari akun login gateway.
const KUNCI_PROFIL = 'lam.profil';
const POLA_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const POLA_HP = /^\+?[0-9][0-9\s-]{7,18}$/;

function bacaProfil() {
  try {
    const tersimpan = JSON.parse(localStorage.getItem(KUNCI_PROFIL));
    if (tersimpan && typeof tersimpan === 'object') return { ...mockProfil, ...tersimpan };
  } catch { /* data rusak: kembali ke mockup */ }
  return { ...mockProfil, aktivitas: [...mockProfil.aktivitas] };
}

function simpanProfil(profil) {
  localStorage.setItem(KUNCI_PROFIL, JSON.stringify(profil));
}

function catatAktivitas(profil, desc) {
  profil.aktivitas = [{ time: 'Baru saja', desc }, ...profil.aktivitas].slice(0, 8);
}

function isiTampilanProfil({ $, el }, profil) {
  $('profil-nama').textContent = profil.nama;
  $('profil-email').textContent = profil.email;
  $('profil-role').textContent = profil.role;
  $('profil-lokasi').textContent = profil.lokasi;
  $('profil-perusahaan').textContent = profil.perusahaan;
  $('profil-hp').textContent = profil.hp;
  $('profil-terdaftar').textContent = profil.terdaftarSejak;

  $('stat-kandang-aktif').textContent = profil.stats.kandangAktif;
  $('stat-lapor-bulan').textContent = profil.stats.laporBulanIni;
  $('stat-tepat-waktu').textContent = profil.stats.tepatWaktu + '%';
  $('stat-peringatan').textContent = profil.stats.peringatanAktif;

  $('profil-activity-list').replaceChildren(
    ...profil.aktivitas.map((act) =>
      el('div', { class: 'activity-item' },
        el('span', { class: 'activity-time' }, act.time),
        el('span', { class: 'activity-desc' }, act.desc)
      )
    )
  );
}

function renderHalamanProfil(deps) {
  const { $, toast } = deps;
  let profil = bacaProfil();
  const form = $('form-edit-profil');
  const tutupForm = () => { form.hidden = true; };

  tutupForm();
  isiTampilanProfil(deps, profil);

  $('btn-edit-profil').onclick = () => {
    $('edit-nama').value = profil.nama;
    $('edit-email').value = profil.email;
    $('edit-hp').value = profil.hp;
    $('edit-perusahaan').value = profil.perusahaan;
    $('edit-lokasi').value = profil.lokasi;
    $('edit-error').textContent = '';
    form.hidden = false;
    form.scrollIntoView({ behavior: 'smooth', block: 'center' });
    $('edit-nama').focus({ preventScroll: true });
  };

  $('btn-batal-edit').onclick = tutupForm;

  form.onsubmit = (event) => {
    event.preventDefault();
    const data = {
      nama: $('edit-nama').value.trim(),
      email: $('edit-email').value.trim().toLowerCase(),
      hp: $('edit-hp').value.trim(),
      perusahaan: $('edit-perusahaan').value.trim(),
      lokasi: $('edit-lokasi').value.trim(),
    };
    let masalah = '';
    if (data.nama.length < 3) masalah = 'Nama minimal 3 karakter.';
    else if (!POLA_EMAIL.test(data.email)) masalah = 'Format email tidak valid.';
    else if (!POLA_HP.test(data.hp)) masalah = 'Nomor HP hanya boleh berisi angka, spasi, tanda - dan +, minimal 8 digit.';
    else if (!data.perusahaan) masalah = 'Perusahaan mitra wajib diisi.';
    else if (!data.lokasi) masalah = 'Lokasi wajib diisi.';
    if (masalah) {
      $('edit-error').textContent = masalah;
      return;
    }
    profil = { ...profil, ...data };
    catatAktivitas(profil, 'Mengubah profil');
    simpanProfil(profil);
    tutupForm();
    isiTampilanProfil(deps, profil);
    toast('Profil berhasil disimpan ✅', 'berhasil');
  };

}

/**
 * Render halaman Admin Dashboard
 */
function renderHalamanAdmin({ $, el, toast, angka }) {
  // Update KPI
  $('admin-total-perusahaan').textContent = mockAdminStats.totalPerusahaan;
  $('admin-total-mitra').textContent = mockAdminStats.totalMitra;
  $('admin-total-kandang').textContent = mockAdminStats.totalKandang;
  $('admin-total-ayam').textContent = angka.format(mockAdminStats.totalAyam);
  $('admin-lapor-hari-ini').textContent = mockAdminStats.laporHariIni;
  $('admin-peringatan').textContent = mockAdminStats.peringatanAktif;

  $('admin-chart').replaceChildren(
    ...mockAdminStats.grafikPelaporan.map(({ hari, lapor, total }) => {
      const bar = el('div', { class: 'chart-bar', title: `${hari}: ${lapor}/${total}` },
        el('span', { class: 'chart-label' }, `${lapor}/${total}`)
      );
      bar.style.height = `${lapor / total * 100}%`;
      return bar;
    })
  );

  // Populate perusahaan list
  const tbody = $('admin-perusahaan-tbody');
  tbody.replaceChildren(
    ...mockPerusahaan.map(perusahaan => el('tr', {},
      el('td', {}, el('strong', {}, perusahaan.nama)),
      el('td', {}, perusahaan.alamat),
      el('td', {}, perusahaan.kontak),
      el('td', {}, `${perusahaan.mitra} mitra`),
      el('td', {},
        el('button', {type: 'button', class: 'btn sm outline', onclick: () => toast('Edit perusahaan akan segera tersedia')}, 'Edit'),
        el('span', {}, ' '),
        el('button', {type: 'button', class: 'btn sm subtle', onclick: () => toast('Hapus perusahaan akan segera tersedia')}, 'Hapus')
      )
    ))
  );

  // Setup tab switching
  const tabBtns = document.querySelectorAll('.admin-tabs .tab-btn');
  const tabContents = document.querySelectorAll('.tab-content');

  tabBtns.forEach(btn => {
    btn.onclick = () => {
      // Remove active from all
      tabBtns.forEach(b => b.classList.remove('active'));
      tabContents.forEach(c => c.classList.remove('active'));

      // Add active to clicked
      btn.classList.add('active');
      const tabName = btn.dataset.tab;
      $(`tab-${tabName}`).classList.add('active');
    };
  });

  // Setup tombol aksi
  $('btn-tambah-perusahaan').onclick = () => {
    toast('Fitur tambah perusahaan akan segera tersedia', 'berhasil');
  };

  $('btn-filter-lapor').onclick = () => {
    toast('Filter laporan akan segera tersedia', 'berhasil');
  };

  $('btn-simpan-setting').onclick = () => {
    toast('✅ Pengaturan berhasil disimpan', 'berhasil');
  };

  $('btn-reset-setting').onclick = () => {
    toast('Pengaturan direset ke default', 'berhasil');
  };
}

// Export functions
export { renderHalamanRiwayat, renderHalamanProfil, renderHalamanAdmin };
