export const cekInput = ({ nama, jenisId, jumlah }) => {
  if (nama === "") return "Nama tanaman harus diisi";
  if (!jenisId) return "Jenis tanaman harus dipilih";
  if (jumlah < 1) return "Jumlah pot minimal 1";
  return "";
};
