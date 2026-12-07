// File: tampilKost.ts
// Fitur: Tampilkan Data Kost (Pemilik Kost, menu 2)

import { tampilSatuKost } from "./util";

export function tampilKost(
    kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kTipe: string[], kFas: string[], kJml: number[], kTrs: number[], n: number[]
): void {
    if (n[0]! === 0) { // belum ada data
        console.log("Belum terdapat data kost");
    } else {
        for (let i = 0; i < n[0]!; i++) { // telusuri semua data kost
            tampilSatuKost(i, kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs);
        }
    }
}
