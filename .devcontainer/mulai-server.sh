#!/usr/bin/env bash
# Menjalankan website Lapor Ayam di latar belakang setiap kali Codespace menyala.
cd "$(dirname "$0")/.." || exit 1

if ! curl -fs -o /dev/null http://127.0.0.1:3000/; then
  setsid nohup npm start > /tmp/lapor-ayam.log 2>&1 < /dev/null &
fi

for _ in $(seq 1 30); do
  curl -fs -o /dev/null http://127.0.0.1:3000/ && break
  sleep 1
done

if ! curl -fs -o /dev/null http://127.0.0.1:3000/; then
  echo "Website Lapor Ayam gagal berjalan. Periksa /tmp/lapor-ayam.log." >&2
  exit 1
fi

echo "Website Lapor Ayam berjalan. Log: /tmp/lapor-ayam.log"