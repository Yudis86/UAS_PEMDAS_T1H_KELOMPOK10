// File: main.ts
// Program utama Yuru Kos - Sistem Pemesanan Kost (UAS Pemrograman Dasar Kelompok 10)

import { bacaAngka } from "./input";
import { menuPemilik } from "./menuPemilik";
import { menuPenyewa } from "./menuPenyewa";

function main(): void {
    // array data kost (paralel: indeks yang sama = satu kost)
    const kId: string[] = [];
    const kNama: string[] = [];
    const kLok: string[] = [];
    const kHarga: number[] = [];
    const kTipe: string[] = [];
    const kFas: string[] = [];
    const kJml: number[] = [];
    const kTrs: number[] = []; // kamar tersedia
    // array data pemesanan (paralel)
    const pId: string[] = [];
    const pNama: string[] = [];
    const pHp: string[] = [];
    const pKost: string[] = [];
    const pDur: number[] = [];
    const pTgl: string[] = [];
    const pTotal: number[] = [];
    const pStatus: boolean[] = [];
    // n[0]=jumlah kost, n[1]=jumlah pemesanan, n[2]=ID kost berikutnya, n[3]=ID pemesanan berikutnya
    const n: number[] = [3, 0, 4, 1];

    // 3 data kost awal
    kId[0] = "K1"; kNama[0] = "Kost Melati"; kLok[0] = "Lowokwaru Malang";
    kHarga[0] = 650000; kTipe[0] = "Putra"; kFas[0] = "WiFi, kamar mandi dalam";
    kJml[0] = 10; kTrs[0] = 5;
    kId[1] = "K2"; kNama[1] = "Kost Mawar"; kLok[1] = "Dinoyo Malang";
    kHarga[1] = 800000; kTipe[1] = "Putri"; kFas[1] = "WiFi, AC, kamar mandi dalam";
    kJml[1] = 8; kTrs[1] = 3;
    kId[2] = "K3"; kNama[2] = "Kost Anggrek"; kLok[2] = "Sukun Malang";
    kHarga[2] = 500000; kTipe[2] = "Campur"; kFas[2] = "WiFi, dapur bersama";
    kJml[2] = 12; kTrs[2] = 6;

    console.log("=== YURU KOS ===");
    let pilih: number = 0;
    while (pilih !== 3) { // ulangi sampai user memilih Keluar
        console.log("\n--- MENU UTAMA ---");
        console.log("1. Pemilik Kost");
        console.log("2. Penyewa Kost");
        console.log("3. Keluar");
        pilih = bacaAngka("Masukkan pilihan:");
        if (pilih === 1) {
            menuPemilik(kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus, n);
        } else if (pilih === 2) {
            menuPenyewa(kId, kNama, kLok, kHarga, kTipe, kFas, kJml, kTrs, pId, pNama, pHp, pKost, pDur, pTgl, pTotal, pStatus, n);
        } else if (pilih === 3) {
            console.log("Terima kasih telah menggunakan Yuru Kos");
        } else {
            console.log("Pilihan tidak tersedia");
        }
    }
}

main(); // jalankan program