
// File: cariKost.ts
// Fitur: Cari Kost berdasarkan nama atau lokasi (Penyewa, menu 2)

import { bacaInput } from "./input";
import { cetakJudul, mengandung, tampilTabelKost } from "./util";

export function cariKost(
    kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kJml: number[], kTrs: number[], n: number[]
): void {
    cetakJudul("CARI KOST");
    const kata: string = bacaInput("Ketik nama kost atau lokasi:");

    if (kata === "") {
        console.log("Kata kunci tidak boleh kosong. Pilih menu 1 untuk melihat semua kost.");
        return;
    }

    const daftar: number[] = [];

    for (let i = 0; i < n[0]!; i++) {
        if (mengandung(kNama[i]!, kata) === true || mengandung(kLok[i]!, kata) === true) {
            daftar.push(i);
        }
    }

    if (daftar.length === 0) {
        console.log('Kost dengan kata "' + kata + '" tidak ditemukan.');
        console.log("Coba kata lain, atau pilih menu 1 untuk melihat semua kost.");
    } else {
        tampilTabelKost(daftar, kId, kNama, kLok, kHarga, kJml, kTrs);
        console.log("Ditemukan " + daftar.length + " kost.");
    }
}
