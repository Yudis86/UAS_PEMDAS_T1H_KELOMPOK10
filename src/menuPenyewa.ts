// File: menuPenyewa.ts
// Submenu Penyewa Kost (pilihan 0 sampai 4)

import { bacaAngka } from "./input";
import { cariKost } from "./cariKost";
import { filterHargaKost } from "./filterHargaKost";
import { lihatDetail } from "./lihatDetail";
import { tambahPemesanan } from "./tambahPemesanan";

export function menuPenyewa(
    kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kTipe: string[], kFas: string[], kJml: number[], kTrs: number[],
    pId: string[], pNama: string[], pHp: string[], pKost: string[],
    pDur: number[], pTgl: string[], pTotal: number[], pStatus: boolean[], n: number[]
): void {
    let sub: number = -1;
    while (sub !== 0) {
        console.log("\n--- MENU PENYEWA KOST ---");
        console.log("1. Cari kost (nama atau lokasi)");
        console.log("2. Filter harga kost");
        console.log("3. Lihat detail berdasarkan ID");
        console.log("4. Pesan kamar kost");
        console.log("0. Kembali");
        sub = bacaAngka("Masukkan pilihan:");
        if (sub === 1) {
            cariKost(kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs, n);
        } else if (sub === 2) {
            filterHargaKost(kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs, n);
        } else if (sub === 3) {
            lihatDetail(kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus, n);
        } else if (sub === 4) {
            tambahPemesanan(kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus, n);
        } else if (sub !== 0) {
            console.log("Pilihan tidak tersedia");
        }
    }
}