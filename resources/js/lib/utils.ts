import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function formatRupiah(angka: number): string {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(angka);
}


export function formatWaktu(tanggal: Date): string {
    return new Intl.DateTimeFormat('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'Asia/Jakarta'
    }).format(tanggal);
}

export function tipePekerja(tipe: number): string {
    switch (tipe) {
        case 1:
            return 'Owner';
        case 2:
            return 'Kepala Gudang';
        case 3:
            return 'Kepala Produksi';
        case 4:
            return 'Pemotong';
        case 5:
            return 'Penjahit';
        case 6:
            return 'Finishing';
        default:
            return 'Tidak Diketahui';
    }
}