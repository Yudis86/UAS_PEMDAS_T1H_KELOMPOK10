// File: menuPemilik.ts
// Submenu Pemilik Kost (pilihan 0 sampai 9)

import { bacaAngka } from "./input";
import { tambahKost } from "./tambahKost";
import { tampilKost } from "./tampilKost";
import { ubahKost } from "./ubahKost";
import { hapusKost } from "./hapusKost";
import { lihatDetail } from "./lihatDetail";
import { tampilPemesanan } from "./tampilPemesanan";
import { ubahPemesanan } from "./ubahPemesanan";
import { hapusPemesanan } from "./hapusPemesanan";
import { cariPemesanan } from "./cariPemesanan";

export function menuPemilik(
    kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kTipe: string[], kFas: string[], kJml: number[], kTrs: number[],
    pId: string[], pNama: string[], pHp: string[], pKost: string[],
    pDur: number[], pTgl: string[], pTotal: number[], pStatus: boolean[], n: number[]
): void {
    let sub: number = -1; // nilai awal agar perulangan berjalan
    while (sub !== 0) { // ulangi sampai user memilih 0 (kembali)
        console.log("\n--- MENU PEMILIK KOST ---");
        console.log("1. Tambah data kost");
        console.log("2. Tampilkan data kost");
        console.log("3. Ubah data kost");
        console.log("4. Hapus data kost");
        console.log("5. Lihat detail berdasarkan ID");
        console.log("6. Tampilkan data pemesanan");
        console.log("7. Ubah data pemesanan");
        console.log("8. Hapus data pemesanan");
        console.log("9. Cari data pemesanan");
        console.log("0. Kembali");
        sub = bacaAngka("Masukkan pilihan:");
        if (sub === 1) {
            tambahKost(kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs, n);
        } else if (sub === 2) {
            tampilKost(kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs, n);
        } else if (sub === 3) {
            ubahKost(kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs, n);
        } else if (sub === 4) {
            hapusKost(kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs, pKost, pStatus, n);
        } else if (sub === 5) {
            lihatDetail(kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus, n);
        } else if (sub === 6) {
            tampilPemesanan(pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus, n);
        } else if (sub === 7) {
            ubahPemesanan(kId, kHarga, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus, n);
        } else if (sub === 8) {
            hapusPemesanan(kId, kTrs, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus, n);
        } else if (sub === 9) {
            cariPemesanan(pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus, n);
        } else if (sub !== 0) { // selain 0 sampai 9
            console.log("Pilihan tidak tersedia");
        }
    }
}