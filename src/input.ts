// File: input.ts
// Fungsi pembantu untuk membaca input dari keyboard memakai readline-sync

import * as readlineSync from "readline-sync"; // library scanner input

// membaca satu baris teks dari keyboard
export function bacaInput(pesan: string = ""): string {
    const teks: string = readlineSync.question(pesan + " "); // tampilkan pesan lalu baca input
    return teks.trim(); // buang spasi di awal dan akhir
}

// membaca input angka; jika bukan angka valid hasilnya NaN sehingga ditolak validasi
export function bacaAngka(pesan: string = ""): number {
    const teks: string = bacaInput(pesan); // baca sebagai teks dahulu
    if (teks === "") return NaN; // input kosong dianggap tidak valid
    return Number(teks); // ubah teks menjadi angka
}
