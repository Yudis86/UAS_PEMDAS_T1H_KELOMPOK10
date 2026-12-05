// File: util.ts
// Fungsi-fungsi pendukung sesuai flowchart: kecil, mengandung, cariIndeksKost,
// cariIndeksPesan, tampilSatuKost, tampilSatuPesan

// mengubah teks menjadi huruf kecil tanpa memakai toLowerCase()
export function kecil(teks: string): string {
    let hasil: string = ""; // penampung hasil
    const besar: string = "ABCDEFGHIJKLMNOPQRSTUVWXYZ"; // daftar huruf besar
    const kecilStr: string = "abcdefghijklmnopqrstuvwxyz"; // daftar huruf kecil
    for (let i = 0; i < teks.length; i++) { // telusuri tiap karakter
        let c: string = teks[i]!; // ambil karakter ke-i
        for (let j = 0; j < 26; j++) { // cocokkan dengan 26 huruf besar
            if (c === besar[j]) { // jika huruf besar
                c = kecilStr[j]!; // ganti dengan huruf kecilnya
            }
        }
        hasil = hasil + c; // tambahkan ke hasil
    }
    return hasil;
}

// memeriksa apakah teks mengandung kata (tidak membedakan huruf besar/kecil)
// tanpa memakai includes()
export function mengandung(teks: string, kata: string): boolean {
    const a: string = kecil(teks); // teks versi huruf kecil
    const b: string = kecil(kata); // kata versi huruf kecil
    const lenA: number = a.length; // panjang teks
    const lenB: number = b.length; // panjang kata
    let hasil: boolean = false; // awalnya dianggap tidak ditemukan
    for (let i = 0; i <= lenA - lenB; i++) { // geser posisi awal pencocokan
        let cocok: boolean = true; // anggap cocok dahulu
        for (let j = 0; j < lenB; j++) { // bandingkan tiap karakter kata
            if (a[i + j] !== b[j]) { // ada karakter berbeda
                cocok = false; // berarti tidak cocok di posisi ini
            }
        }
        if (cocok === true) { // seluruh karakter cocok
            hasil = true; // kata ditemukan
        }
    }
    return hasil;
}

// mencari indeks kost berdasarkan ID, hasil -1 jika tidak ada
export function cariIndeksKost(idCari: string, kId: string[], n: number[]): number {
    let idx: number = -1; // -1 artinya tidak ditemukan
    for (let i = 0; i < n[0]!; i++) { // telusuri sebanyak data kost
        if (kId[i] === idCari) { // ID cocok
            idx = i; // simpan indeksnya
        }
    }
    return idx;
}

// mencari indeks pemesanan berdasarkan ID, hasil -1 jika tidak ada
export function cariIndeksPesan(idCari: string, pId: string[], n: number[]): number {
    let idx: number = -1; // -1 artinya tidak ditemukan
    for (let i = 0; i < n[1]!; i++) { // telusuri sebanyak data pemesanan
        if (pId[i] === idCari) { // ID cocok
            idx = i; // simpan indeksnya
        }
    }
    return idx;
}

// menampilkan satu data kost pada indeks i
export function tampilSatuKost(
    i: number, kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kTipe: string[], kFas: string[], kJml: number[], kTrs: number[]
): void {
    console.log("ID Kost        : " + kId[i]);
    console.log("Nama Kost      : " + kNama[i]);
    console.log("Lokasi         : " + kLok[i]);
    console.log("Harga per bulan: Rp " + kHarga[i]);
    console.log("Tipe kamar     : " + kTipe[i]);
    console.log("Fasilitas      : " + kFas[i]);
    console.log("Kamar tersedia : " + kTrs[i] + " dari " + kJml[i]);
    console.log("--------------------");
}

// menampilkan satu data pemesanan pada indeks i
export function tampilSatuPesan(
    i: number, pId: string[], pNama: string[], pHp: string[], pKost: string[],
    pDur: number[], pTgl: string[], pTotal: number[], pStatus: boolean[]
): void {
    console.log("ID Pemesanan  : " + pId[i]);
    console.log("Nama pemesan  : " + pNama[i]);
    console.log("No HP         : " + pHp[i]);
    console.log("ID Kost       : " + pKost[i]);
    console.log("Durasi sewa   : " + pDur[i] + " bulan");
    console.log("Tanggal mulai : " + pTgl[i]);
    console.log("Total harga   : Rp " + pTotal[i]);
    if (pStatus[i] === true) { // status aktif
        console.log("Status        : Aktif");
    } else { // status tidak aktif
        console.log("Status        : Tidak aktif");
    }
    console.log("--------------------");
}