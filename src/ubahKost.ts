// File: ubahKost.ts
// Fitur: Ubah Data Kost (Pemilik Kost, menu 3)

import { bacaInput, bacaAngka } from "./input";
import { cariIndeksKost, tampilSatuKost } from "./util";

export function ubahKost(
    kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kTipe: string[], kFas: string[], kJml: number[], kTrs: number[], n: number[]
): void {
    const idCari: string = bacaInput("Masukkan ID kost yang ingin diubah:");
    const idx: number = cariIndeksKost(idCari, kId, n); // cari data berdasarkan ID
    if (idx === -1) {
        console.log("Data tidak tersedia");
        return;
    }
    console.log("Data kost saat ini:");
    tampilSatuKost(idx, kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs);
    const terpakai: number = kJml[idx]! - kTrs[idx]!; // jumlah kamar yang sedang dipesan
    let nama: string = "", lokasi: string = "", tipe: string = "", fasilitas: string = "";
    let harga: number = 0, jumlah: number = 0;
    let valid: boolean = false;
    while (valid === false) {
        console.log("Isi data baru. Isi - untuk teks atau 0 untuk angka jika tidak ingin diubah");
        nama = bacaInput("Nama kost:");
        lokasi = bacaInput("Lokasi:");
        harga = bacaAngka("Harga per bulan:");
        tipe = bacaInput("Tipe kamar:");
        fasilitas = bacaInput("Fasilitas:");
        jumlah = bacaAngka("Jumlah kamar:");
        // jumlah kamar baru tidak boleh kurang dari kamar yang sedang terpakai
        valid = harga >= 0 && jumlah >= 0 && (jumlah === 0 || jumlah >= terpakai);
        if (valid === false) {
            console.log("Data tidak valid, silakan perbaiki input");
        }
    }
    if (nama !== "-") kNama[idx] = nama; // ubah hanya kolom yang diisi
    if (lokasi !== "-") kLok[idx] = lokasi;
    if (tipe !== "-") kTipe[idx] = tipe;
    if (fasilitas !== "-") kFas[idx] = fasilitas;
    if (harga > 0) kHarga[idx] = harga;
    if (jumlah > 0) {
        kTrs[idx] = jumlah - terpakai; // hitung ulang kamar tersedia
        kJml[idx] = jumlah;
    }
    console.log("Data kost berhasil diperbarui");
}
