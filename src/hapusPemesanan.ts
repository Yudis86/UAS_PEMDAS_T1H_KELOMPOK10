// File: hapusPemesanan.ts
// Fitur: Hapus Data Pemesanan (Pemilik Kost, menu 8)

import { bacaInput } from "./input";
import { cariIndeksKost, cariIndeksPesan, tampilSatuPesan } from "./util";

export function hapusPemesanan(
    kId: string[], kTrs: number[],
    pId: string[], pNama: string[], pHp: string[], pKost: string[],
    pDur: number[], pTgl: string[], pTotal: number[], pStatus: boolean[], n: number[]
): void {
    const idCari: string = bacaInput("Masukkan ID pemesanan yang ingin dihapus:");
    const idx: number = cariIndeksPesan(idCari, pId, n);
    if (idx === -1) {
        console.log("Data tidak tersedia");
        return;
    }
    tampilSatuPesan(idx, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus);
    const konfirmasi: string = bacaInput("Hapus data ini? (Y/N)");
    if (konfirmasi === "Y" || konfirmasi === "y") {
        if (pStatus[idx] === true) { // pemesanan aktif: kembalikan kamar tersedia
            const idxK: number = cariIndeksKost(pKost[idx]!, kId, n);
            if (idxK !== -1) {
                kTrs[idxK] = kTrs[idxK]! + 1;
            }
        }
        for (let i = idx; i < n[1]! - 1; i++) { // geser data setelahnya ke kiri
            pId[i] = pId[i + 1]!;
            pNama[i] = pNama[i + 1]!;
            pHp[i] = pHp[i + 1]!;
            pKost[i] = pKost[i + 1]!;
            pDur[i] = pDur[i + 1]!;
            pTgl[i] = pTgl[i + 1]!;
            pTotal[i] = pTotal[i + 1]!;
            pStatus[i] = pStatus[i + 1]!;
        }
        n[1] = n[1]! - 1; // jumlah pemesanan berkurang
        console.log("Data pemesanan berhasil dihapus");
    } else {
        console.log("Penghapusan dibatalkan");
    }
}
