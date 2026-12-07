// File: cariPemesanan.ts
// Fitur: Cari Data Pemesanan berdasarkan ID atau nama (Pemilik Kost, menu 9)

import { bacaInput } from "./input";
import { mengandung, tampilSatuPesan } from "./util";

export function cariPemesanan(
    pId: string[], pNama: string[], pHp: string[], pKost: string[],
    pDur: number[], pTgl: string[], pTotal: number[], pStatus: boolean[], n: number[]
): void {
    const kata: string = bacaInput("Masukkan ID pemesanan atau nama pemesan:");
    let jumlahHasil: number = 0;
    for (let i = 0; i < n[1]!; i++) {
        if (mengandung(pId[i]!, kata) === true || mengandung(pNama[i]!, kata) === true) {
            tampilSatuPesan(i, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus);
            jumlahHasil = jumlahHasil + 1;
        }
    }
    if (jumlahHasil === 0) {
        console.log("Pemesanan tidak ditemukan");
    }
    console.log("Jumlah hasil pencarian: " + jumlahHasil);
}
