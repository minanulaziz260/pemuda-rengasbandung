export type UmkmCategory = 'Semua' | 'Kuliner' | 'Jasa' | 'Kerajinan';

export type UmkmItem = {
  id: string;
  name: string;
  category: Exclude<UmkmCategory, 'Semua'>;
  address: string;
  description: string;
  whatsapp?: string;
  mapsUrl?: string;
  image?: string;
};

export const UMKM_CATEGORIES: UmkmCategory[] = ['Semua', 'Kuliner', 'Jasa', 'Kerajinan'];

// Tambahkan data UMKM warga Rengasbandung yang sudah terverifikasi di sini.
export const umkmDirectory: UmkmItem[] = [];
