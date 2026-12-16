// File: tampilKostPenyewa.ts
// Fitur: Lihat Semua Kost (Penyewa, menu 1)

import { cetakJudul, tampilTabelKost } from "./util";

export function tampilKostPenyewa(
    kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kJml: number[], kTrs: number[], n: number[]
): void {
    cetakJudul("DAFTAR SEMUA KOST");
    if (n[0]! === 0) { // belum ada data kost
        console.log("Belum ada kost yang tersedia");
        return;
    }
    const daftar: number[] = []; // daftar indeks kost yang akan ditampilkan
    for (let i = 0; i < n[0]!; i++) { // masukkan semua kost
        daftar.push(i);
    }
    tampilTabelKost(daftar, kId, kNama, kLok, kHarga, kJml, kTrs);
    console.log("Total " + n[0]! + " kost. Pilih menu 4 untuk detail atau menu 5 untuk memesan.");
}