// File: tambahPemesanan.ts
// Fitur: Pesan Kamar Kost / Tambah Data Pemesanan (Penyewa, menu 4)

import { bacaInput, bacaAngka } from "./input";
import { cariIndeksKost, tampilSatuKost, tampilSatuPesan } from "./util";

export function tambahPemesanan(
    kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kTipe: string[], kFas: string[], kJml: number[], kTrs: number[],
    pId: string[], pNama: string[], pHp: string[], pKost: string[],
    pDur: number[], pTgl: string[], pTotal: number[], pStatus: boolean[], n: number[]
): void {
    let adaKamar: boolean = false; // penanda ada kost dengan kamar kosong
    console.log("=== DAFTAR KOST TERSEDIA ===");
    for (let i = 0; i < n[0]; i++) { // tampilkan hanya kost yang kamarnya tersedia
        if (kTrs[i] > 0) {
            tampilSatuKost(i, kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs);
            adaKamar = true;
        }
    }
    if (adaKamar === false) {
        console.log("Belum ada kost dengan kamar tersedia");
        return;
    }
    const idCari: string = bacaInput("Masukkan ID kost yang ingin dipesan:");
    const idx: number = cariIndeksKost(idCari, kId, n);
    if (idx === -1) {
        console.log("Data kost tidak tersedia");
        return;
    }
    tampilSatuKost(idx, kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs);
    if (kTrs[idx] <= 0) { // kamar habis, pemesanan ditolak
        console.log("Kamar tidak tersedia, tidak dapat dipesan");
        return;
    }
    if (n[1] >= 50) { // kapasitas array pemesanan penuh
        console.log("Kapasitas data pemesanan penuh");
        return;
    }
    let nama: string = "", hp: string = "", tanggal: string = "";
    let durasi: number = 0;
    let valid: boolean = false;
    while (valid === false) { // ulangi input sampai valid
        nama = bacaInput("Masukkan nama pemesan:");
        hp = bacaInput("Masukkan nomor HP:");
        durasi = bacaAngka("Masukkan durasi sewa (bulan):");
        tanggal = bacaInput("Masukkan tanggal mulai sewa:");
        valid = nama !== "" && hp !== "" && durasi > 0 && tanggal !== "";
        if (valid === false) {
            console.log("Data tidak valid, silakan perbaiki input");
        }
    }
    const k: number = n[1]; // posisi kosong berikutnya pada array pemesanan
    const idBaru: string = "P" + n[3]; // ID pemesanan unik
    pId[k] = idBaru;
    pNama[k] = nama;
    pHp[k] = hp;
    pKost[k] = idCari;
    pDur[k] = durasi;
    pTgl[k] = tanggal;
    pTotal[k] = kHarga[idx] * durasi; // total = harga per bulan x durasi sewa
    pStatus[k] = true; // pemesanan baru berstatus aktif
    kTrs[idx] = kTrs[idx] - 1; // kamar tersedia berkurang satu
    n[1] = n[1] + 1; // jumlah pemesanan bertambah
    n[3] = n[3] + 1; // penghitung ID pemesanan naik
    console.log("Pemesanan berhasil!");
    tampilSatuPesan(k, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus);
}