// File: util.ts
// Fungsi-fungsi pendukung sesuai flowchart: kecil, mengandung, cariIndeksKost,
// cariIndeksPesan, tampilSatuKost, tampilSatuPesan, serta fungsi tampilan (judul, tabel)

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

// ===== FUNGSI TAMPILAN =====

// mencetak judul dengan garis pembatas
export function cetakJudul(teks: string): void {
    console.log("");
    console.log("==============================================");
    console.log("   " + teks);
    console.log("==============================================");
}

// mengubah angka menjadi format rupiah, contoh 650000 menjadi Rp 650.000
export function rupiah(angka: number): string {
    const s: string = String(Math.round(angka)); // angka dalam bentuk teks
    let hasil: string = ""; // penampung hasil
    let hitung: number = 0; // penghitung digit
    for (let i = s.length - 1; i >= 0; i--) { // telusuri dari digit paling kanan
        hasil = s[i]! + hasil; // tambahkan digit di depan hasil
        hitung = hitung + 1;
        if (hitung % 3 === 0 && i > 0) { // setiap 3 digit beri titik
            hasil = "." + hasil;
        }
    }
    return "Rp " + hasil;
}

// menambah spasi di kanan agar teks selebar "lebar"; teks terlalu panjang dipotong
export function rataKiri(teks: string, lebar: number): string {
    let hasil: string = teks;
    if (hasil.length > lebar) { // terlalu panjang, potong dan beri tanda ..
        hasil = hasil.substring(0, lebar - 2) + "..";
    }
    while (hasil.length < lebar) { // tambah spasi di kanan
        hasil = hasil + " ";
    }
    return hasil;
}

// menambah spasi di kiri agar teks selebar "lebar" (rata kanan)
export function rataKanan(teks: string, lebar: number): string {
    let hasil: string = teks;
    while (hasil.length < lebar) { // tambah spasi di kiri
        hasil = " " + hasil;
    }
    return hasil;
}

// mencetak garis pemisah tabel kost
function garisTabel(): void {
    console.log("+-----+------+--------------------+--------------------+----------------+---------+");
}

// menampilkan beberapa kost (berdasarkan daftar indeks) dalam bentuk tabel
export function tampilTabelKost(
    daftar: number[], kId: string[], kNama: string[], kLok: string[],
    kHarga: number[], kJml: number[], kTrs: number[]
): void {
    garisTabel();
    console.log("| " + rataKanan("No", 3) + " | " + rataKiri("ID", 4) + " | " + rataKiri("Nama Kost", 18) +
        " | " + rataKiri("Lokasi", 18) + " | " + rataKiri("Harga/bulan", 14) + " | " + rataKiri("Kamar", 7) + " |");
    garisTabel();
    for (let no = 0; no < daftar.length; no++) { // cetak satu baris untuk tiap kost
        const i: number = daftar[no]!; // indeks kost pada array
        let kamar: string = kTrs[i]! + "/" + kJml[i]!; // sisa / total kamar
        if (kTrs[i]! <= 0) { // tidak ada kamar kosong
            kamar = "Penuh";
        }
        console.log("| " + rataKanan(String(no + 1), 3) + " | " + rataKiri(kId[i]!, 4) + " | " + rataKiri(kNama[i]!, 18) +
            " | " + rataKiri(kLok[i]!, 18) + " | " + rataKiri(rupiah(kHarga[i]!), 14) + " | " + rataKiri(kamar, 7) + " |");
    }
    garisTabel();
}

// menampilkan satu data kost pada indeks i (tampilan kartu)
export function tampilSatuKost(
    i: number, kId: string[], kNama: string[], kLok: string[], kHarga: number[],
    kTipe: string[], kFas: string[], kJml: number[], kTrs: number[]
): void {
    console.log("  +-- " + kId[i] + " ---------------------------------");
    console.log("  |  Nama      : " + kNama[i]);
    console.log("  |  Lokasi    : " + kLok[i]);
    console.log("  |  Harga     : " + rupiah(kHarga[i]!) + " / bulan");
    console.log("  |  Tipe      : " + kTipe[i]);
    console.log("  |  Fasilitas : " + kFas[i]);
    console.log("  |  Kamar     : " + kTrs[i] + " tersedia dari " + kJml[i]);
    console.log("  +---------------------------------------");
}

// menampilkan satu data pemesanan pada indeks i (tampilan kartu)
export function tampilSatuPesan(
    i: number, pId: string[], pNama: string[], pHp: string[], pKost: string[],
    pDur: number[], pTgl: string[], pTotal: number[], pStatus: boolean[]
): void {
    let status: string = "Tidak aktif"; // teks status pemesanan
    if (pStatus[i] === true) {
        status = "Aktif";
    }
    console.log("  +-- " + pId[i] + " ---------------------------------");
    console.log("  |  Pemesan   : " + pNama[i]);
    console.log("  |  No HP     : " + pHp[i]);
    console.log("  |  ID Kost   : " + pKost[i]);
    console.log("  |  Durasi    : " + pDur[i] + " bulan");
    console.log("  |  Mulai     : " + pTgl[i]);
    console.log("  |  Total     : " + rupiah(pTotal[i]!));
    console.log("  |  Status    : " + status);
    console.log("  +---------------------------------------");
}