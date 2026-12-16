// File: menuPenyewa.ts
// Submenu Penyewa Kost (pilihan 0 sampai 5)

import { bacaAngka } from "./input";
import { cetakJudul } from "./util";
import { tampilKostPenyewa } from "./tampilKostPenyewa";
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
        cetakJudul("MENU PENYEWA KOST");
        console.log("  [1] Lihat semua kost");
        console.log("  [2] Cari kost (nama / lokasi)");
        console.log("  [3] Filter berdasarkan harga");
        console.log("  [4] Lihat detail kost");
        console.log("  [5] Pesan kamar kost");
        console.log("  [0] Kembali ke menu utama");
        console.log("----------------------------------------------");
        sub = bacaAngka("Pilih menu:");
        if (sub === 1) {
            tampilKostPenyewa(kId, kNama, kLok, kHarga, kJml, kTrs, n);
        } else if (sub === 2) {
            cariKost(kId, kNama, kLok, kHarga, kJml, kTrs, n);
        } else if (sub === 3) {
            filterHargaKost(kId, kNama, kLok, kHarga, kJml, kTrs, n);
        } else if (sub === 4) {
            lihatDetail(kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus, n);
        } else if (sub === 5) {
            tambahPemesanan(kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus, n);
        } else if (sub !== 0) {
            console.log("Pilihan tidak tersedia, pilih angka 0 sampai 5.");
        }
    }
}