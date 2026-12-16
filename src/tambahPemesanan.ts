// File: tambahPemesanan.ts
// Fitur: Pesan Kamar Kost / Tambah Data Pemesanan (Penyewa, menu 5)

import { bacaInput, bacaAngka } from "./input";
import { cariIndeksKost, cetakJudul, rupiah, tampilSatuKost, tampilSatuPesan, tampilTabelKost } from "./util";

export function tambahPemesanan(
    kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kTipe: string[], kFas: string[], kJml: number[], kTrs: number[],
    pId: string[], pNama: string[], pHp: string[], pKost: string[],
    pDur: number[], pTgl: string[], pTotal: number[], pStatus: boolean[], n: number[]
): void {
    cetakJudul("PESAN KAMAR KOST");
    const tersedia: number[] = []; // indeks kost yang masih punya kamar kosong
    for (let i = 0; i < n[0]!; i++) {
        if (kTrs[i]! > 0) {
            tersedia.push(i);
        }
    }
    if (tersedia.length === 0) {
        console.log("Belum ada kost dengan kamar tersedia");
        return;
    }
    console.log("Kost dengan kamar tersedia:");
    tampilTabelKost(tersedia, kId, kNama, kLok, kHarga, kJml, kTrs);
    const idCari: string = bacaInput("Masukkan ID kost yang ingin dipesan:");
    const idx: number = cariIndeksKost(idCari, kId, n);
    if (idx === -1) {
        console.log("Data kost tidak tersedia");
        return;
    }
    tampilSatuKost(idx, kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs);
    if (kTrs[idx]! <= 0) { // kamar habis, pemesanan ditolak
        console.log("Kamar tidak tersedia, tidak dapat dipesan");
        return;
    }
    if (n[1]! >= 50) { // kapasitas array pemesanan penuh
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
    const k: number = n[1]!; // posisi kosong berikutnya pada array pemesanan
    const idBaru: string = "P" + n[3]; // ID pemesanan unik
    pId[k] = idBaru;
    pNama[k] = nama;
    pHp[k] = hp;
    pKost[k] = idCari;
    pDur[k] = durasi;
    pTgl[k] = tanggal;
    pTotal[k] = kHarga[idx]! * durasi; // total = harga per bulan x durasi sewa
    pStatus[k] = true; // pemesanan baru berstatus aktif
    kTrs[idx] = kTrs[idx]! - 1; // kamar tersedia berkurang satu
    n[1] = n[1]! + 1; // jumlah pemesanan bertambah
    n[3] = n[3]! + 1; // penghitung ID pemesanan naik
    console.log("");
    console.log("Pemesanan berhasil! Total biaya " + rupiah(pTotal[k]!) + " untuk " + durasi + " bulan.");
    tampilSatuPesan(k, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus);
}