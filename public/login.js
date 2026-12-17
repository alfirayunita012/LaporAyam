import { apiJson } from '/api-client.js';

const form = document.getElementById('form-login');
const pesan = document.getElementById('login-error');
const tombol = form.querySelector('button[type="submit"]');
const tujuan = `/${location.hash}`;
document.getElementById('login-kembali').href = tujuan;

if (new URLSearchParams(location.search).get('aksi') === 'ubah') {
  document.getElementById('login-info').textContent = 'Masuk untuk melanjutkan. Setelah masuk, tinjau lalu kirim lagi.';
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  pesan.textContent = '';
  tombol.disabled = true;
  tombol.textContent = 'Sedang masuk...';
  try {
    await apiJson('/api/login', data);
    location.replace(tujuan);
  } catch (error) {
    pesan.textContent = error.message;
    tombol.disabled = false;
    tombol.textContent = 'Masuk';
  }
});
tombol.disabled = false;
