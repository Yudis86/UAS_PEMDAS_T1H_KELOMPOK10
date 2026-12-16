// File: filterHargaKost.ts
// Fitur: Filter Harga Kost (Penyewa, menu 3)

import { bacaAngka } from "./input";
import { cetakJudul, tampilTabelKost } from "./util";

export function filterHargaKost(
    kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kJml: number[], kTrs: number[], n: number[]
): void {
    cetakJudul("FILTER HARGA KOST");
    let hargaMin: number = 0, hargaMax: number = 0;
    let valid: boolean = false;
    while (valid === false) { // ulangi sampai rentang harga valid
        hargaMin = bacaAngka("Harga minimum (Rp):");
        hargaMax = bacaAngka("Harga maksimum (Rp):");
        valid = hargaMin >= 0 && hargaMax >= hargaMin;
        if (valid === false) {
            console.log("Harga tidak valid (maksimum harus lebih besar dari minimum). Coba lagi.");
        }
    }
    const daftar: number[] = []; // indeks kost dalam rentang harga
    for (let i = 0; i < n[0]!; i++) {
        if (kHarga[i]! >= hargaMin && kHarga[i]! <= hargaMax) {
            daftar.push(i);
        }
    }
    if (daftar.length === 0) {
        console.log("Tidak ada kost pada rentang harga tersebut.");
    } else {
        tampilTabelKost(daftar, kId, kNama, kLok, kHarga, kJml, kTrs);
        console.log("Ditemukan " + daftar.length + " kost.");
    }
}