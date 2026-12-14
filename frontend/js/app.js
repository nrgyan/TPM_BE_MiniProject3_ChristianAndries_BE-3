import { ambilJenis, ambilTanaman, tambahTanaman, ubahTanaman, hapusTanaman } from "./api.js";
import { cekInput } from "./helpers.js";
import { tampilkan, isiPilihanJenis } from "./render.js";

const form = document.querySelector("#form");
const judulForm = document.querySelector("#judulForm");
const nama = document.querySelector("#nama");
const jenis = document.querySelector("#jenis");
const jumlah = document.querySelector("#jumlah");
const tombolSimpan = document.querySelector("#tombolSimpan");
const tombolBatal = document.querySelector("#tombolBatal");
const pesan = document.querySelector("#pesan");

let idEdit = null;
let tanaman = [];

const tampilPesan = (teks, tipe) => {
  pesan.textContent = teks;
  pesan.className = tipe;
};

const muatTanaman = async () => {
  tanaman = await ambilTanaman();
  tampilkan(tanaman, mulaiEdit, hapusData);
};

const mulaiEdit = (id) => {
  const t = tanaman.find((t) => t.id === id);
  nama.value = t.nama;
  jenis.value = t.jenisId;
  jumlah.value = t.jumlah;
  idEdit = id;
  judulForm.textContent = "Edit Tanaman";
  tombolBatal.style.display = "block";
  tampilPesan("", "");
  window.scrollTo({ top: 0, behavior: "smooth" });
};

const selesaiEdit = () => {
  idEdit = null;
  form.reset();
  judulForm.textContent = "Tambah Tanaman";
  tombolBatal.style.display = "none";
};

const hapusData = async (id) => {
  tampilPesan("Menghapus data...", "info");
  try {
    await hapusTanaman(id);
    if (idEdit === id) selesaiEdit();
    await muatTanaman();
    tampilPesan("Tanaman berhasil dihapus", "sukses");
  } catch (err) {
    tampilPesan(err.message, "error");
  }
};

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const data = {
    nama: nama.value.trim(),
    jenisId: Number(jenis.value),
    jumlah: Number(jumlah.value),
  };

  const error = cekInput(data);
  if (error !== "") {
    tampilPesan(error, "error");
    return;
  }

  tampilPesan("Menyimpan data...", "info");
  tombolSimpan.disabled = true;
  try {
    if (idEdit === null) {
      await tambahTanaman(data);
    } else {
      await ubahTanaman(idEdit, data);
    }
    selesaiEdit();
    await muatTanaman();
    tampilPesan("Data tanaman berhasil disimpan", "sukses");
  } catch (err) {
    tampilPesan(err.message, "error");
  }
  tombolSimpan.disabled = false;
});

tombolBatal.addEventListener("click", () => {
  selesaiEdit();
  tampilPesan("", "");
});

const mulai = async () => {
  tampilPesan("Memuat data dari server...", "info");
  try {
    isiPilihanJenis(await ambilJenis());
    await muatTanaman();
    tampilPesan("", "");
  } catch (err) {
    tampilPesan(err.message, "error");
  }
};

mulai();
