// File: tampilPemesanan.ts
// Fitur: Tampilkan Data Pemesanan (Pemilik Kost, menu 6)

import { tampilSatuPesan } from "./util";

export function tampilPemesanan(
    pId: string[], pNama: string[], pHp: string[], pKost: string[],
    pDur: number[], pTgl: string[], pTotal: number[], pStatus: boolean[], n: number[]
): void {
    if (n[1]! === 0) { // belum ada pemesanan
        console.log("Belum terdapat data pemesanan");
    } else {
        for (let i = 0; i < n[1]!; i++) { // telusuri semua data pemesanan
            tampilSatuPesan(i, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus);
        }
    }
}
