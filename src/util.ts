// File: util.ts
// Fungsi pendukung untuk tahap Create dan Read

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