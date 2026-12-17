export async function apiJson(path, body, method = body === undefined ? 'GET' : 'POST') {
  const opsi = body === undefined
    ? { method }
    : { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) };
  let response;
  try {
    response = await fetch(path, opsi);
  } catch {
    throw new Error('Server tidak dapat dihubungi. Pastikan sistem sudah dijalankan dengan "npm start".');
  }
  let data;
  try {
    data = await response.json();
  } catch {
    throw Object.assign(new Error(`Respons server tidak valid (HTTP ${response.status}).`), { status: response.status });
  }
  if (!response.ok) throw Object.assign(new Error(data?.error || `Permintaan gagal (HTTP ${response.status})`), { status: response.status });
  return data;
}
