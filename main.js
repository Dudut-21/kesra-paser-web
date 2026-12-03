// Interaksi prototipe Bagian Kesra Paser.
// Satu file dipakai semua halaman; tiap bagian hanya berjalan jika elemennya ada.

document.addEventListener('DOMContentLoaded', () => {
  initTab();
  initFormulir();
  initCekStatus();
});

/* ---------- Halaman Beasiswa: tab persyaratan ---------- */
function initTab() {
  const tabs = document.querySelectorAll('.tab[data-panel]');
  if (!tabs.length) return;

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => {
        const aktif = t === tab;
        t.setAttribute('aria-selected', String(aktif));
        document.getElementById(t.dataset.panel).classList.toggle('hidden', !aktif);
      });
    });
  });
}

/* ---------- Halaman Pendaftaran: validasi, tombol nonaktif, sukses ---------- */
function initFormulir() {
  const form = document.getElementById('form-daftar');
  if (!form) return;

  const nama = document.getElementById('nama');
  const nik = document.getElementById('nik');
  const kat = document.getElementById('kat');
  const setuju = document.getElementById('setuju');
  const tombol = document.getElementById('btn-kirim');
  const petunjuk = document.getElementById('petunjuk');
  const peringatan = document.getElementById('peringatan');
  const sukses = document.getElementById('panel-sukses');

  // Keadaan tombol: nonaktif sampai pernyataan dicentang
  setuju.addEventListener('change', () => {
    tombol.disabled = !setuju.checked;
    petunjuk.textContent = setuju.checked
      ? 'Tombol aktif. Anda dapat mengirim pendaftaran.'
      : 'Centang pernyataan di atas untuk mengaktifkan tombol kirim.';
  });

  // NIK hanya menerima angka
  nik.addEventListener('input', () => { nik.value = nik.value.replace(/\D/g, ''); });

  function tandai(input, galat, pesanId) {
    input.classList.toggle('salah', galat);
    document.getElementById(pesanId).classList.toggle('tampil', galat);
    input.setAttribute('aria-invalid', String(galat));
  }

  function validasi() {
    const gNama = nama.value.trim() === '';
    const gNik = !/^[0-9]{16}$/.test(nik.value.trim());
    const gKat = kat.value === '';
    tandai(nama, gNama, 'err-nama');
    tandai(nik, gNik, 'err-nik');
    tandai(kat, gKat, 'err-kat');
    return !(gNama || gNik || gKat);
  }

  // Hilangkan pesan galat saat pengguna memperbaiki isian
  [nama, nik, kat].forEach((el) => el.addEventListener('input', () => {
    if (peringatan.classList.contains('tampil')) validasi();
  }));
  kat.addEventListener('change', () => {
    if (peringatan.classList.contains('tampil')) validasi();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const valid = validasi();
    peringatan.classList.toggle('tampil', !valid);
    if (valid) {
      form.classList.add('hidden');
      sukses.classList.remove('hidden');
      sukses.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      peringatan.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  });

  document.getElementById('btn-ulang').addEventListener('click', () => {
    form.reset();
    tombol.disabled = true;
    petunjuk.textContent = 'Centang pernyataan di atas untuk mengaktifkan tombol kirim.';
    peringatan.classList.remove('tampil');
    [['nama', 'err-nama'], ['nik', 'err-nik'], ['kat', 'err-kat']].forEach(([id, p]) => {
      document.getElementById(id).classList.remove('salah');
      document.getElementById(p).classList.remove('tampil');
    });
    sukses.classList.add('hidden');
    form.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------- Halaman Cek Status ---------- */
function initCekStatus() {
  const form = document.getElementById('form-cari');
  if (!form) return;

  const input = document.getElementById('cari');
  const galat = document.getElementById('err-cari');
  const teks = document.getElementById('teks-galat');
  const hasil = document.getElementById('hasil');
  const NOMOR_CONTOH = 'BSP-2026-0001';

  function tampilGalat(pesan) {
    teks.textContent = pesan;
    galat.classList.add('tampil');
    input.classList.add('salah');
    hasil.classList.add('hidden');
  }

  function bersihkan() {
    galat.classList.remove('tampil');
    input.classList.remove('salah');
  }

  input.addEventListener('input', bersihkan);

  document.getElementById('btn-contoh').addEventListener('click', () => {
    input.value = NOMOR_CONTOH;
    bersihkan();
    input.focus();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nilai = input.value.trim().toUpperCase();
    bersihkan();
    if (!nilai) {
      tampilGalat('Nomor pendaftaran wajib diisi.');
    } else if (nilai !== NOMOR_CONTOH) {
      tampilGalat('Data tidak ditemukan. Periksa kembali nomor pendaftaran Anda.');
    } else {
      hasil.classList.remove('hidden');
      hasil.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  });
}
