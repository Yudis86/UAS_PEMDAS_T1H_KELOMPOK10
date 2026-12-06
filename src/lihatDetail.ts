// File: lihatDetail.ts
// Fitur: Lihat Detail berdasarkan ID (Pemilik menu 5, Penyewa menu 3)

import { bacaInput } from "./input";
import { cariIndeksKost, cariIndeksPesan, tampilSatuKost, tampilSatuPesan } from "./util";

export function lihatDetail(
    kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kTipe: string[], kFas: string[], kJml: number[], kTrs: number[],
    pId: string[], pNama: string[], pHp: string[], pKost: string[],
    pDur: number[], pTgl: string[], pTotal: number[], pStatus: boolean[], n: number[]
): void {
    const idCari: string = bacaInput("Masukkan ID kost atau ID pemesanan:");
    let idx: number = cariIndeksKost(idCari, kId, n); // cari di data kost dahulu
    if (idx !== -1) {
        tampilSatuKost(idx, kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs);
    } else {
        idx = cariIndeksPesan(idCari, pId, n); // jika tidak ada, cari di data pemesanan
        if (idx !== -1) {
            tampilSatuPesan(idx, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus);
        } else {
            console.log("Data tidak tersedia");
        }
    }
}
