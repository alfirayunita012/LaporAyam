import assert from 'node:assert/strict';
import { spawn } from 'node:child_process';
import { randomUUID } from 'node:crypto';
import { once } from 'node:events';
import { mkdtempSync, rmSync } from 'node:fs';
import net from 'node:net';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { addDays, todayLocal } from '../shared/date.js';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SERVICES = {
  kandang: ['services/kandang/server.js', '/kandang'],
  laporan: ['services/laporan/server.js', '/laporan'],
  notifikasi: ['services/notifikasi/server.js', '/notifikasi'],
  gateway: ['gateway/server.js', '/'],
};

const processes = new Map();
const akunUji = { email: 'uji@example.test', password: randomUUID() };
let dataDir;
let env;
let urls;
let cookieUji;

function freePort() {
  return new Promise((resolve, reject) => {
    const server = net.createServer();
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const { port } = server.address();
      server.close(() => resolve(port));
    });
  });
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function start(name) {
  const [file, health] = SERVICES[name];
  const child = spawn(process.execPath, ['--disable-warning=ExperimentalWarning', file], { cwd: ROOT, env, stdio: ['ignore', 'ignore', 'pipe'] });
  let stderr = '';
  child.stderr.on('data', (chunk) => { stderr += chunk; });
  processes.set(name, child);
  const deadline = Date.now() + 10_000;
  while (Date.now() < deadline) {
    if (child.exitCode !== null) throw new Error(`${name} berhenti: ${stderr}`);
    try {
      if ((await fetch(urls[name] + health)).ok) return;
    } catch {
      await sleep(50);
    }
  }
  throw new Error(`${name} tidak siap`);
}

async function stop(name) {
  const child = processes.get(name);
  processes.delete(name);
  if (!child || child.exitCode !== null) return;
  const exited = once(child, 'exit');
  child.kill();
  await exited;
}

async function call(path, body, method = body === undefined ? 'GET' : 'POST', { cookie = cookieUji, headers = {} } = {}) {
  const response = await fetch(urls.gateway + path, {
    method,
    redirect: 'manual',
    headers: {
      ...(cookie ? { Cookie: cookie } : {}),
      ...(body === undefined ? {} : { 'Content-Type': 'application/json' }),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  const contentType = response.headers.get('content-type') ?? '';
  return { status: response.status, headers: response.headers, data: contentType.includes('json') ? await response.json() : await response.text() };
}

before(async () => {
  dataDir = mkdtempSync(join(tmpdir(), 'lapor-ayam-'));
  const ports = {};
  for (const name of Object.keys(SERVICES)) ports[name] = await freePort();
  urls = Object.fromEntries(Object.entries(ports).map(([name, port]) => [name, `http://127.0.0.1:${port}`]));
  env = {
    ...process.env,
    DATA_DIR: dataDir,
    KANDANG_PORT: String(ports.kandang),
    LAPORAN_PORT: String(ports.laporan),
    NOTIFIKASI_PORT: String(ports.notifikasi),
    GATEWAY_PORT: String(ports.gateway),
    GATEWAY_HOST: '127.0.0.1',
    GATEWAY_COOKIE_SECURE: '1',
    LAPOR_AYAM_EMAIL: akunUji.email,
    LAPOR_AYAM_PASSWORD: akunUji.password,
    KANDANG_URL: urls.kandang,
    LAPORAN_URL: urls.laporan,
    NOTIFIKASI_URL: urls.notifikasi,
  };
  for (const name of Object.keys(SERVICES)) await start(name);
  const login = await call('/api/login', akunUji);
  assert.equal(login.status, 200);
  cookieUji = login.headers.get('set-cookie').split(';', 1)[0];
});

after(async () => {
  for (const name of [...processes.keys()]) await stop(name);
  rmSync(dataDir, { recursive: true, force: true });
});

const hariIni = todayLocal();
let kandangId;

const laporanDasar = (tanggal, tambahan = {}) => ({
  kandangId,
  tanggal,
  pakanSak: 3.5,
  ayamMati: 2,
  penyuntikan: null,
  jadwalPenyuntikanBerikutnya: null,
  vitamin: null,
  bobotRataGram: null,
  sekamKarung: 2,
  catatan: '',
  ...tambahan,
});

test('modul halaman baru dapat dimuat sebagai JavaScript', async () => {
  const response = await fetch(`${urls.gateway}/halaman-baru.js`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /^text\/javascript\b/);
});

test('pengunjung dapat melihat dashboard dan data, tetapi tidak dapat mengubah data', async () => {
  const tanpaSesi = { cookie: null };
  for (const path of ['/', '/index.html']) {
    const hasil = await call(path, undefined, 'GET', tanpaSesi);
    assert.equal(hasil.status, 200);
    assert.match(hasil.data, /Lapor Ayam Mitra/);
  }
  const halamanLogin = await call('/login', undefined, 'GET', tanpaSesi);
  assert.equal(halamanLogin.status, 200);
  assert.match(halamanLogin.data, /Masuk ke Lapor Ayam/);
  for (const path of ['/api/monitoring', '/api/kandang', '/api/laporan', '/api/notifikasi']) {
    assert.equal((await call(path, undefined, 'GET', tanpaSesi)).status, 200);
  }
  assert.deepEqual((await call('/api/session', undefined, 'GET', tanpaSesi)).data, { masuk: false });
  assert.equal((await call('/api/laporan', {}, 'POST', tanpaSesi)).status, 401);
  assert.equal((await call('/api/kandang', {}, 'POST', tanpaSesi)).status, 401);
  assert.equal((await call('/api/kandang/contoh', undefined, 'DELETE', tanpaSesi)).status, 401);
  assert.equal((await call('/api/laporan', {}, 'POST', { cookie: 'lam_session=tidak-valid' })).status, 401);
});

test('login valid memberi akses tulis dan logout hanya mencabut akses tulis', async () => {
  const salah = await call('/api/login', { ...akunUji, password: 'salah' }, 'POST', { cookie: null });
  assert.equal(salah.status, 401);
  assert.equal(salah.headers.has('set-cookie'), false);

  const login = await call('/api/login', akunUji, 'POST', { cookie: null });
  assert.equal(login.status, 200);
  const setCookie = login.headers.get('set-cookie');
  for (const atribut of ['HttpOnly', 'SameSite=Lax', 'Secure']) {
    assert.ok(setCookie.split('; ').includes(atribut));
  }
  const cookie = setCookie.split(';', 1)[0];
  const sesi = await call('/api/session', undefined, 'GET', { cookie });
  assert.deepEqual(sesi.data, { masuk: true });
  assert.equal(sesi.headers.get('cache-control'), 'no-store');
  assert.equal((await call('/api/laporan', {}, 'POST', { cookie })).status, 400);

  const lintasSitus = await call('/api/logout', {}, 'POST', { cookie, headers: { 'Sec-Fetch-Site': 'same-site' } });
  assert.equal(lintasSitus.status, 403);
  assert.deepEqual((await call('/api/session', undefined, 'GET', { cookie })).data, { masuk: true });
  const keluar = await call('/api/logout', {}, 'POST', { cookie });
  assert.equal(keluar.status, 200);
  assert.match(keluar.headers.get('set-cookie'), /\bMax-Age=0\b/);
  assert.deepEqual((await call('/api/session', undefined, 'GET', { cookie })).data, { masuk: false });
  assert.equal((await call('/api/laporan', {}, 'POST', { cookie })).status, 401);
  assert.equal((await call('/api/monitoring', undefined, 'GET', { cookie })).status, 200);
});

test('mitra (pemelihara) melapor harian dan perusahaan dapat memantau', async () => {
  const halaman = await call('/');
  assert.equal(halaman.status, 200);
  assert.match(halaman.data, /Lapor Ayam Mitra/);

  assert.equal((await call('/api/kandang', { nama: 'X', pemelihara: 'Budi', perusahaan: 'PT A', tanggalChickIn: hariIni, populasiAwal: 0 })).status, 400);
  const kandang = await call('/api/kandang', {
    nama: 'Kandang A1', pemelihara: 'Budi', perusahaan: 'PT Sentosa Unggas', lokasi: 'Bogor',
    tanggalChickIn: addDays(hariIni, -5), populasiAwal: 1000,
  });
  assert.equal(kandang.status, 201);
  kandangId = kandang.data.kandang.id;
  const namaKembar = await call('/api/kandang', {
    nama: 'kandang a1', pemelihara: 'Sari', perusahaan: 'PT Lain', tanggalChickIn: hariIni, populasiAwal: 500,
  });
  assert.equal(namaKembar.status, 409);

  const kemarin = addDays(hariIni, -1);
  const bobotNol = await call('/api/laporan', laporanDasar(kemarin, { bobotRataGram: 0 }));
  assert.equal(bobotNol.status, 400);
  assert.match(bobotNol.data.error, /Bobot/);

  const laporanKemarin = await call('/api/laporan', laporanDasar(kemarin, { bobotRataGram: 150, vitamin: { nama: 'Vita Chick', dosis: '1 g/L' } }));
  assert.equal(laporanKemarin.status, 201);
  assert.equal(laporanKemarin.data.laporan.umurHari, 4);
  assert.equal(laporanKemarin.data.laporan.bobotRataGram, 150);
  assert.deepEqual(laporanKemarin.data.gagalKirim, []);

  const jadwal = addDays(hariIni, 7);
  const laporanHariIni = await call('/api/laporan', laporanDasar(hariIni, {
    ayamMati: 15, penyuntikan: { nama: 'ND-IB' }, jadwalPenyuntikanBerikutnya: jadwal, pakanSak: 4,
  }));
  assert.equal(laporanHariIni.status, 201);
  const riwayatPublik = await call(`/api/laporan?kandangId=${kandangId}`, undefined, 'GET', { cookie: null });
  assert.equal(riwayatPublik.status, 200);
  assert.equal(riwayatPublik.data.laporan.length, 2);

  assert.equal((await call('/api/laporan', laporanDasar(hariIni, { bobotRataGram: 180 }))).status, 409);
  assert.equal((await call('/api/laporan', laporanDasar(addDays(hariIni, 1)))).status, 400);
  assert.equal((await call('/api/laporan', laporanDasar(addDays(hariIni, -2), { ayamMati: 5000 }))).status, 400);
  assert.equal((await call('/api/laporan', laporanDasar(addDays(hariIni, -2), { pakanSak: 1.25 }))).status, 400);

  const monitoring = await call('/api/monitoring');
  assert.equal(monitoring.status, 200);
  const ringkasan = monitoring.data.kandang.find((item) => item.id === kandangId);
  assert.equal(ringkasan.totalMati, 17);
  assert.equal(ringkasan.populasiSaatIni, 983);
  assert.equal(ringkasan.totalPakanSak, 7.5);
  assert.equal(ringkasan.totalSekamKarung, 4);
  assert.equal(ringkasan.sudahLaporHariIni, true);
  assert.deepEqual(ringkasan.riwayatBobot, [{ tanggal: kemarin, umurHari: 4, gram: 150 }]);
  assert.equal(ringkasan.jadwalPenyuntikanBerikutnya, jadwal);
  assert.equal(ringkasan.peringatanBahaya, 1);

  const notifikasi = await call(`/api/notifikasi?kandangId=${kandangId}`);
  const pesan = notifikasi.data.notifikasi.map((item) => `${item.tingkat}:${item.pesan}`);
  assert.ok(pesan.some((item) => item.startsWith('bahaya:Kematian tinggi: 15 ekor')));
  assert.ok(pesan.some((item) => item.includes('Penyuntikan ND-IB')));

  await stop('laporan');
  await start('laporan');
  assert.equal((await call(`/api/laporan?kandangId=${kandangId}`)).data.laporan.length, 2);
});

test('kandang yang salah dibuat dapat dihapus beserta laporan dan notifikasinya', async () => {
  const salah = await call('/api/kandang', {
    nama: 'Kandang Salah', pemelihara: 'Budi', perusahaan: 'PT Sentosa Unggas', tanggalChickIn: addDays(hariIni, -5), populasiAwal: 100,
  });
  const id = salah.data.kandang.id;
  assert.equal((await call('/api/laporan', { ...laporanDasar(hariIni, { ayamMati: 10, bobotRataGram: 170 }), kandangId: id })).status, 201);
  assert.ok((await call(`/api/notifikasi?kandangId=${id}`)).data.notifikasi.length > 0);

  const hapus = await call(`/api/kandang/${id}`, undefined, 'DELETE');
  assert.equal(hapus.status, 200);
  assert.equal(hapus.data.kandang.nama, 'Kandang Salah');
  assert.equal(hapus.data.laporanDihapus, 1);
  assert.ok(hapus.data.notifikasiDihapus > 0);

  assert.equal((await call(`/api/laporan?kandangId=${id}`)).data.laporan.length, 0);
  assert.equal((await call(`/api/notifikasi?kandangId=${id}`)).data.notifikasi.length, 0);
  const monitoring = await call('/api/monitoring');
  assert.deepEqual(monitoring.data.kandang.map((item) => item.id), [kandangId]);
  assert.equal((await call(`/api/kandang/${id}`, undefined, 'DELETE')).status, 404);
  // Nama kandang yang sudah dihapus boleh dipakai lagi.
  const ulang = await call('/api/kandang', {
    nama: 'kandang salah', pemelihara: 'Budi', perusahaan: 'PT Sentosa Unggas', tanggalChickIn: hariIni, populasiAwal: 100,
  });
  assert.equal(ulang.status, 201);
  assert.equal((await call(`/api/kandang/${ulang.data.kandang.id}`, undefined, 'DELETE')).status, 200);
});

test('laporan tetap tersimpan ketika layanan notifikasi mati', async () => {
  await stop('notifikasi');
  const hasil = await call('/api/laporan', laporanDasar(addDays(hariIni, -2)));
  assert.equal(hasil.status, 201);
  assert.equal(hasil.data.gagalKirim.length, 1);
  assert.match(hasil.data.gagalKirim[0], /notifikasi/);

  const monitoring = await call('/api/monitoring');
  assert.equal(monitoring.status, 200);
  assert.ok(monitoring.data.notifikasiError);
  assert.equal(monitoring.data.kandang[0].jumlahLaporan, 3);
  assert.equal((await call('/api/notifikasi')).status, 503);

  // Penghapusan dibatalkan utuh bila salah satu layanan mati, sehingga tidak ada data yatim.
  assert.equal((await call(`/api/kandang/${kandangId}`, undefined, 'DELETE')).status, 503);
  assert.equal((await call(`/api/laporan?kandangId=${kandangId}`)).data.laporan.length, 3);
});

test('laporan ditolak ketika layanan kandang mati', async () => {
  await stop('kandang');
  const hasil = await call('/api/laporan', laporanDasar(addDays(hariIni, -3)));
  assert.equal(hasil.status, 503);
  assert.equal((await call('/api/monitoring')).status, 503);
});

test('percobaan login yang berulang dibatasi', async () => {
  for (let i = 0; i < 10; i++) {
    assert.equal((await call('/api/login', { ...akunUji, password: 'salah' }, 'POST', { cookie: null })).status, 401);
  }
  const hasil = await call('/api/login', akunUji, 'POST', { cookie: null });
  assert.equal(hasil.status, 429);
  const detik = Number(hasil.headers.get('retry-after'));
  assert.ok(detik > 0 && detik <= 60);
});

test('tanpa kredensial, server tetap melayani pengunjung dalam mode baca saja', async () => {
  await stop('gateway');
  env.LAPOR_AYAM_EMAIL = '';
  env.LAPOR_AYAM_PASSWORD = '';
  await start('gateway');

  const tanpaSesi = { cookie: null };
  assert.equal((await call('/', undefined, 'GET', tanpaSesi)).status, 200);
  assert.equal((await call('/api/laporan', undefined, 'GET', tanpaSesi)).status, 200);
  for (const [path, body] of [['/api/login', akunUji], ['/api/laporan', {}]]) {
    const hasil = await call(path, body, 'POST', tanpaSesi);
    assert.equal(hasil.status, 503);
    assert.match(hasil.data.error, /Login belum aktif/);
  }
});
