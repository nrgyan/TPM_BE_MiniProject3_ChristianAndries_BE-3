const URL_API = "http://localhost:3000/api";

const kirim = async (url, opsi) => {
  let res;
  try {
    res = await fetch(URL_API + url, opsi);
  } catch (err) {
    throw new Error("Tidak bisa terhubung ke server, pastikan server sudah dijalankan");
  }

  if (res.status === 204) return null;

  const hasil = await res.json();
  if (!res.ok) {
    throw new Error(hasil.pesan);
  }
  return hasil.data;
};

const kirimJson = (url, method, data) => {
  return kirim(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
};

export const ambilJenis = () => kirim("/jenis");
export const ambilTanaman = () => kirim("/tanaman");
export const tambahTanaman = (data) => kirimJson("/tanaman", "POST", data);
export const ubahTanaman = (id, data) => kirimJson(`/tanaman/${id}`, "PUT", data);
export const hapusTanaman = (id) => kirim(`/tanaman/${id}`, { method: "DELETE" });
