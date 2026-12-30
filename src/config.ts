export const collaboration = {
  phone: '6283136937804',
  message:
    'Halo PEMUDA RENGASBANDUNG, saya tertarik untuk mengajak berkolaborasi. Saya ingin membicarakan ide berikut:',
};

export function createWhatsAppUrl(message: string) {
  return `https://wa.me/${collaboration.phone}?text=${encodeURIComponent(message)}`;
}

export const whatsappUrl = createWhatsAppUrl(collaboration.message);

export const umkmWhatsappUrl = createWhatsAppUrl(
  'Halo PEMUDA RENGASBANDUNG, saya ingin mengirim data UMKM:\n- Nama usaha:\n- Alamat UMKM:'
);

export const pamfletWhatsappUrl = createWhatsAppUrl(
  'Halo PEMUDA RENGASBANDUNG, saya warga Rengasbandung ingin mengirim detail jualan untuk edit pamflet:\n- Nama produk:\n- Harga:\n- Nomor yang bisa dihubungi:'
);
