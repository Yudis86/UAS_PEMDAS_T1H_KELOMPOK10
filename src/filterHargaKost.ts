// File: filterHargaKost.ts
// Fitur: Filter Harga Kost (Penyewa, menu 2)

import { bacaAngka } from "./input";
import { tampilSatuKost } from "./util";

export function filterHargaKost(
    kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kTipe: string[], kFas: string[], kJml: number[], kTrs: number[], n: number[]
): void {
    let hargaMin: number = 0, hargaMax: number = 0;
    let valid: boolean = false;
    while (valid === false) { // ulangi sampai rentang harga valid
        hargaMin = bacaAngka("Masukkan harga minimum:");
        hargaMax = bacaAngka("Masukkan harga maksimum:");
        valid = hargaMin >= 0 && hargaMax >= hargaMin;
        if (valid === false) {
            console.log("Nilai harga tidak valid, silakan masukkan kembali");
        }
    }
    let jumlahHasil: number = 0;
    for (let i = 0; i < n[0]!; i++) {
        if (kHarga[i]! >= hargaMin && kHarga[i]! <= hargaMax) { // harga dalam rentang
            tampilSatuKost(i, kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs);
            jumlahHasil = jumlahHasil + 1;
        }
    }
    if (jumlahHasil === 0) {
        console.log("Kost tidak ditemukan");
    }
    console.log("Jumlah hasil pencarian: " + jumlahHasil);
}