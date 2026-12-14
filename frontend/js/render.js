const daftar = document.querySelector("#daftar");
const total = document.querySelector("#total");
const pilihanJenis = document.querySelector("#jenis");

export const isiPilihanJenis = (listJenis) => {
  listJenis.forEach((j) => {
    const option = document.createElement("option");
    option.value = j.id;
    option.textContent = j.nama;
    pilihanJenis.append(option);
  });
};

export const tampilkan = (list, onEdit, onHapus) => {
  daftar.textContent = "";
  total.textContent = `(${list.length})`;

  if (list.length === 0) {
    const kosong = document.createElement("p");
    kosong.className = "kosong";
    kosong.textContent = "Belum ada tanaman, yuk tambah satu";
    daftar.append(kosong);
    return;
  }

  list.forEach((t) => {
    const kartu = document.createElement("div");
    kartu.className = "kartu";

    const info = document.createElement("div");
    info.className = "info";

    const nama = document.createElement("h3");
    nama.textContent = t.nama;

    const detail = document.createElement("p");
    const label = document.createElement("span");
    label.className = "label label-" + t.jenis.nama.toLowerCase();
    label.textContent = t.jenis.nama;
    detail.append(label, ` ${t.jumlah} pot`);

    info.append(nama, detail);

    const tombolEdit = document.createElement("button");
    tombolEdit.textContent = "Edit";
    tombolEdit.className = "edit";
    tombolEdit.addEventListener("click", () => onEdit(t.id));

    const tombolHapus = document.createElement("button");
    tombolHapus.textContent = "Hapus";
    tombolHapus.className = "hapus";
    tombolHapus.addEventListener("click", () => onHapus(t.id));

    kartu.append(info, tombolEdit, tombolHapus);
    daftar.append(kartu);
  });
};
