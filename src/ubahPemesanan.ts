// File: ubahPemesanan.ts
// Fitur: Ubah Data Pemesanan (Pemilik Kost, menu 7)

import { bacaInput, bacaAngka } from "./input";
import { cariIndeksKost, cariIndeksPesan, tampilSatuPesan } from "./util";

export function ubahPemesanan(
    kId: string[], kHarga: number[],
    pId: string[], pNama: string[], pHp: string[], pKost: string[],
    pDur: number[], pTgl: string[], pTotal: number[], pStatus: boolean[], n: number[]
): void {
    const idCari: string = bacaInput("Masukkan ID pemesanan yang ingin diubah:");
    const idx: number = cariIndeksPesan(idCari, pId, n);
    if (idx === -1) {
        console.log("Data tidak tersedia");
        return;
    }
    console.log("Data pemesanan saat ini:");
    tampilSatuPesan(idx, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus);
    let nama: string = "", hp: string = "", tanggal: string = "";
    let durasi: number = 0;
    let valid: boolean = false;
    while (valid === false) {
        console.log("Isi data baru. Isi - untuk teks atau 0 untuk angka jika tidak ingin diubah");
        nama = bacaInput("Nama pemesan:");
        hp = bacaInput("Nomor HP:");
        durasi = bacaAngka("Durasi sewa (bulan):");
        tanggal = bacaInput("Tanggal mulai sewa:");
        valid = durasi >= 0;
        if (valid === false) {
            console.log("Data tidak valid, silakan perbaiki input");
        }
    }
    if (nama !== "-") pNama[idx] = nama; // ubah hanya kolom yang diisi
    if (hp !== "-") pHp[idx] = hp;
    if (tanggal !== "-") pTgl[idx] = tanggal;
    if (durasi > 0) {
        const idxK: number = cariIndeksKost(pKost[idx]!, kId, n); // cari kost terkait
        if (idxK !== -1) {
            pTotal[idx] = kHarga[idxK]! * durasi; // hitung ulang total harga
        }
        pDur[idx] = durasi;
    }
    console.log("Data pemesanan berhasil diperbarui");
}
