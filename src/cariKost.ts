// File: cariKost.ts
// Fitur: Cari Kost berdasarkan nama atau lokasi (Penyewa, menu 1)

import { bacaInput, bacaAngka } from "./input";
import { mengandung, tampilSatuKost } from "./util";

export function cariKost(
    kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kTipe: string[], kFas: string[], kJml: number[], kTrs: number[], n: number[]
): void {
    console.log("Cari berdasarkan: 1. Nama kost  2. Lokasi");
    const mode: number = bacaAngka("Pilihan:");
    const kata: string = bacaInput("Masukkan kata kunci:");
    let jumlahHasil: number = 0; // penghitung hasil pencarian
    for (let i = 0; i < n[0]!; i++) {
        let cocok: boolean = false;
        if (mode === 1) { // cari pada nama kost
            cocok = mengandung(kNama[i]!, kata);
        } else { // selain 1, cari pada lokasi
            cocok = mengandung(kLok[i]!, kata);
        }
        if (cocok === true) {
            tampilSatuKost(i, kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs);
            jumlahHasil = jumlahHasil + 1;
        }
    }
    if (jumlahHasil === 0) {
        console.log("Kost tidak ditemukan");
    }
    console.log("Jumlah hasil pencarian: " + jumlahHasil);
}
