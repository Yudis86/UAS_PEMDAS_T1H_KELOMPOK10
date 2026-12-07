// File: hapusKost.ts
// Fitur: Hapus Data Kost (Pemilik Kost, menu 4)

import { bacaInput } from "./input";
import { cariIndeksKost, tampilSatuKost } from "./util";

export function hapusKost(
    kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kTipe: string[], kFas: string[], kJml: number[], kTrs: number[],
    pKost: string[], pStatus: boolean[], n: number[]
): void {
    const idCari: string = bacaInput("Masukkan ID kost yang ingin dihapus:");
    const idx: number = cariIndeksKost(idCari, kId, n);
    if (idx === -1) {
        console.log("Data tidak tersedia");
        return;
    }
    let aktif: boolean = false; // penanda ada pemesanan aktif
    for (let i = 0; i < n[1]!; i++) { // periksa semua pemesanan
        if (pKost[i] === idCari && pStatus[i] === true) {
            aktif = true;
        }
    }
    if (aktif === true) { // kost tidak boleh dihapus jika masih dipesan
        console.log("Penghapusan ditolak, masih ada pemesanan aktif pada kost ini");
        return;
    }
    tampilSatuKost(idx, kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs);
    const konfirmasi: string = bacaInput("Hapus data ini? (Y/N)");
    if (konfirmasi === "Y" || konfirmasi === "y") {
        for (let i = idx; i < n[0]! - 1; i++) { // geser data setelahnya ke kiri
            kId[i] = kId[i + 1]!;
            kNama[i] = kNama[i + 1]!;
            kLok[i] = kLok[i + 1]!;
            kHarga[i] = kHarga[i + 1]!;
            kTipe[i] = kTipe[i + 1]!;
            kFas[i] = kFas[i + 1]!;
            kJml[i] = kJml[i + 1]!;
            kTrs[i] = kTrs[i + 1]!;
        }
        n[0] = n[0]! - 1; // jumlah data kost berkurang
        console.log("Data kost berhasil dihapus");
    } else {
        console.log("Penghapusan dibatalkan");
    }
}
