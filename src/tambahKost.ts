// File: tambahKost.ts
// Fitur: Tambah Data Kost (Pemilik Kost, menu 1)

import { bacaInput, bacaAngka } from "./input";

export function tambahKost(
    kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kTipe: string[], kFas: string[], kJml: number[], kTrs: number[], n: number[]
): void {
    if (n[0] >= 50) { // kapasitas array maksimal 50 data
        console.log("Kapasitas data kost penuh");
        return;
    }
    let nama: string = "", lokasi: string = "", tipe: string = "", fasilitas: string = "";
    let harga: number = 0, jumlah: number = 0;
    let valid: boolean = false; // penanda input sudah benar
    while (valid === false) { // ulangi input sampai valid
        nama = bacaInput("Masukkan nama kost:");
        lokasi = bacaInput("Masukkan lokasi:");
        harga = bacaAngka("Masukkan harga per bulan:");
        tipe = bacaInput("Masukkan tipe kamar:");
        fasilitas = bacaInput("Masukkan fasilitas:");
        jumlah = bacaAngka("Masukkan jumlah kamar:");
        // teks tidak boleh kosong, harga dan jumlah kamar harus lebih dari 0
        valid = nama !== "" && lokasi !== "" && harga > 0 && jumlah > 0;
        if (valid === false) {
            console.log("Data tidak valid, silakan perbaiki input");
        }
    }
    const k: number = n[0]; // posisi kosong berikutnya pada array
    const idBaru: string = "K" + n[2]; // ID unik dari penghitung ID kost
    kId[k] = idBaru; // simpan seluruh data ke array
    kNama[k] = nama;
    kLok[k] = lokasi;
    kHarga[k] = harga;
    kTipe[k] = tipe;
    kFas[k] = fasilitas;
    kJml[k] = jumlah;
    kTrs[k] = jumlah; // kamar tersedia awalnya sama dengan jumlah kamar
    n[0] = n[0] + 1; // jumlah data kost bertambah
    n[2] = n[2] + 1; // penghitung ID kost naik
    console.log("Data kost berhasil ditambahkan dengan ID " + idBaru);
}