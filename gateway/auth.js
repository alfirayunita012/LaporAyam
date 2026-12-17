import { randomBytes, scrypt, scryptSync, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { AppError, ServiceUnavailableError } from '../shared/errors.js';
import { readJson, sendJson } from '../shared/http.js';

const hashPassword = promisify(scrypt);
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const COOKIE = 'lam_session';
const DURASI_SESI = 8 * 60 * 60;
const JENDELA_LOGIN = 60_000;
const BATAS_LOGIN = 10;

function tokenDari(req) {
  const cookie = (req.headers.cookie ?? '').split(';').find((bagian) => bagian.trimStart().startsWith(`${COOKIE}=`));
  return cookie?.trim().slice(COOKIE.length + 1);
}

export function buatAutentikasi({ email, password, secureCookie }) {
  const emailAkun = email?.trim().toLowerCase();
  const emailValid = emailAkun && emailAkun.length <= 254 && EMAIL.test(emailAkun);
  const passwordValid = password && password.length >= 12 && password.length <= 256 && password.trim();
  const salt = randomBytes(16);
  const hashAkun = emailValid && passwordValid ? scryptSync(password, salt, 64) : null;
  if (!hashAkun) {
    console.warn('Mode baca saja. Atur LAPOR_AYAM_EMAIL yang valid dan LAPOR_AYAM_PASSWORD (12-256 karakter) untuk mengaktifkan login.');
  }
  const sesi = new Map();
  let akhirJendela = 0;
  let percobaan = 0;

  function setCookie(res, token, usia) {
    res.setHeader('Set-Cookie', `${COOKIE}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${usia}${secureCookie ? '; Secure' : ''}`);
  }

  function sudahMasuk(req) {
    const token = tokenDari(req);
    if (sesi.get(token) > Date.now()) return true;
    sesi.delete(token);
    return false;
  }

  function periksaKonfigurasi() {
    if (!hashAkun) throw new ServiceUnavailableError('Login belum aktif. Minta pengelola untuk menyiapkan akun.');
  }

  function wajibMasuk(req) {
    periksaKonfigurasi();
    if (!sudahMasuk(req)) throw new AppError(401, 'Masuk terlebih dahulu untuk mengubah data.');
  }

  async function masuk(req, res) {
    periksaKonfigurasi();
    const data = await readJson(req);
    if (typeof data?.email !== 'string' || typeof data?.password !== 'string'
        || data.email.length > 254 || data.password.length > 256) {
      throw new AppError(400, 'Email dan kata sandi tidak valid.');
    }

    const sekarang = Date.now();
    if (sekarang >= akhirJendela) {
      akhirJendela = sekarang + JENDELA_LOGIN;
      percobaan = 0;
    }
    if (percobaan >= BATAS_LOGIN) {
      res.setHeader('Retry-After', String(Math.ceil((akhirJendela - sekarang) / 1000)));
      throw new AppError(429, 'Terlalu banyak percobaan masuk. Tunggu sebentar lalu coba lagi.');
    }
    percobaan++;

    const hash = await hashPassword(data.password, salt, hashAkun.length);
    if (!timingSafeEqual(hash, hashAkun) || data.email.trim().toLowerCase() !== emailAkun) {
      throw new AppError(401, 'Email atau kata sandi salah.');
    }

    percobaan = 0;
    sesi.delete(tokenDari(req));
    for (const [token, kedaluwarsa] of sesi) {
      if (kedaluwarsa <= Date.now()) sesi.delete(token);
    }
    const token = randomBytes(32).toString('base64url');
    sesi.set(token, Date.now() + DURASI_SESI * 1000);
    setCookie(res, token, DURASI_SESI);
    sendJson(res, 200, { pesan: 'Berhasil masuk.' });
  }

  function keluar(req, res) {
    sesi.delete(tokenDari(req));
    setCookie(res, '', 0);
    sendJson(res, 200, { pesan: 'Berhasil keluar.' });
  }

  return { sudahMasuk, wajibMasuk, masuk, keluar };
}
