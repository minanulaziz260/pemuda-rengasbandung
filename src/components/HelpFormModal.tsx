import { X } from 'lucide-react';
import { type FormEvent, useEffect, useId, useRef, useState } from 'react';
import { createWhatsAppUrl, pamfletWhatsappUrl, umkmWhatsappUrl } from '../config';

export type HelpFormType = 'umkm' | 'pamflet';

type HelpFormModalProps = {
  type: HelpFormType | null;
  onClose: () => void;
};

type UmkmValues = {
  businessName: string;
  address: string;
  note: string;
};

type PamfletValues = {
  productName: string;
  price: string;
  contact: string;
  note: string;
};

function buildUmkmMessage(v: UmkmValues) {
  const lines = [
    'Halo PEMUDA RENGASBANDUNG, saya ingin mengirim data UMKM:',
    `- Nama usaha: ${v.businessName.trim() || '-'}`,
    `- Alamat UMKM: ${v.address.trim() || '-'}`,
  ];
  if (v.note.trim()) {
    lines.push(`- Catatan: ${v.note.trim()}`);
  }
  lines.push('', 'Foto/video (footage) saya kirimkan menyusul di chat ini.');
  return lines.join('\n');
}

function buildPamfletMessage(v: PamfletValues) {
  const lines = [
    'Halo PEMUDA RENGASBANDUNG, saya warga Rengasbandung ingin mengirim detail jualan untuk edit pamflet:',
    `- Nama produk: ${v.productName.trim() || '-'}`,
    `- Harga: ${v.price.trim() || '-'}`,
    `- Nomor yang bisa dihubungi: ${v.contact.trim() || '-'}`,
  ];
  if (v.note.trim()) {
    lines.push(`- Catatan: ${v.note.trim()}`);
  }
  lines.push('', 'Foto produk saya kirimkan menyusul di chat ini.');
  return lines.join('\n');
}

export function HelpFormModal({ type, onClose }: HelpFormModalProps) {
  const titleId = useId();
  const firstInputRef = useRef<HTMLInputElement | null>(null);

  const [umkm, setUmkm] = useState<UmkmValues>({
    businessName: '',
    address: '',
    note: '',
  });

  const [pamflet, setPamflet] = useState<PamfletValues>({
    productName: '',
    price: '',
    contact: '',
    note: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!type) return;
    setErrors({});
    const timer = window.setTimeout(() => firstInputRef.current?.focus(), 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [type, onClose]);

  if (!type) return null;

  const isUmkm = type === 'umkm';
  const previewMessage = isUmkm ? buildUmkmMessage(umkm) : buildPamfletMessage(pamflet);
  const directFallbackUrl = isUmkm ? umkmWhatsappUrl : pamfletWhatsappUrl;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (isUmkm) {
      if (!umkm.businessName.trim()) nextErrors.businessName = 'Nama usaha wajib diisi.';
      if (!umkm.address.trim()) nextErrors.address = 'Alamat UMKM wajib diisi.';
    } else {
      if (!pamflet.productName.trim()) nextErrors.productName = 'Nama produk wajib diisi.';
      if (!pamflet.price.trim()) nextErrors.price = 'Harga wajib diisi.';
      if (!pamflet.contact.trim()) nextErrors.contact = 'Nomor yang bisa dihubungi wajib diisi.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstInvalid = Object.keys(nextErrors)[0];
      const field = event.currentTarget.elements.namedItem(firstInvalid) as HTMLElement | null;
      field?.focus();
      return;
    }

    setErrors({});
    window.open(createWhatsAppUrl(previewMessage), '_blank', 'noopener,noreferrer');
    onClose();
  }

  return (
    <div
      className="modal-backdrop"
      role="presentation"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="modal-sheet"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <div className="modal-header">
          <div>
            {!isUmkm && <p className="modal-kicker">Khusus Warga Rengasbandung</p>}
            <h2 id={titleId} className="modal-title">
              {isUmkm ? 'Kirim Data Usaha' : 'Kirim Detail Jualan'}
            </h2>
          </div>
          <button
            type="button"
            className="modal-close"
            onClick={onClose}
            aria-label="Tutup formulir"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <form className="modal-form" onSubmit={handleSubmit} noValidate>
          {isUmkm ? (
            <>
              <div className="form-field">
                <label htmlFor="umkm-name">Nama usaha</label>
                <input
                  ref={firstInputRef}
                  id="umkm-name"
                  name="businessName"
                  type="text"
                  autoComplete="organization"
                  placeholder="Contoh: Warung Kopi Pojok"
                  value={umkm.businessName}
                  aria-invalid={Boolean(errors.businessName)}
                  onChange={(e) => {
                    setUmkm((prev) => ({ ...prev, businessName: e.target.value }));
                    if (errors.businessName) setErrors((prev) => ({ ...prev, businessName: '' }));
                  }}
                />
                {errors.businessName && <p className="form-error" role="alert">{errors.businessName}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="umkm-address">Alamat UMKM</label>
                <input
                  id="umkm-address"
                  name="address"
                  type="text"
                  autoComplete="street-address"
                  placeholder="Contoh: RT 02 / RW 01, Desa Rengasbandung"
                  value={umkm.address}
                  aria-invalid={Boolean(errors.address)}
                  onChange={(e) => {
                    setUmkm((prev) => ({ ...prev, address: e.target.value }));
                    if (errors.address) setErrors((prev) => ({ ...prev, address: '' }));
                  }}
                />
                {errors.address && <p className="form-error" role="alert">{errors.address}</p>}
              </div>

              <div className="form-field">
                <label htmlFor="umkm-note">Catatan singkat (opsional)</label>
                <textarea
                  id="umkm-note"
                  name="note"
                  rows={2}
                  placeholder="Ceritakan sedikit tentang usahamu"
                  value={umkm.note}
                  onChange={(e) => setUmkm((prev) => ({ ...prev, note: e.target.value }))}
                />
              </div>
            </>
          ) : (
            <>
              <div className="form-field">
                <label htmlFor="pamflet-product">Nama produk</label>
                <input
                  ref={firstInputRef}
                  id="pamflet-product"
                  name="productName"
                  type="text"
                  placeholder="Contoh: Seblak Cobek"
                  value={pamflet.productName}
                  aria-invalid={Boolean(errors.productName)}
                  onChange={(e) => {
                    setPamflet((prev) => ({ ...prev, productName: e.target.value }));
                    if (errors.productName) setErrors((prev) => ({ ...prev, productName: '' }));
                  }}
                />
                {errors.productName && <p className="form-error" role="alert">{errors.productName}</p>}
              </div>

              <div className="form-row">
                <div className="form-field">
                  <label htmlFor="pamflet-price">Harga</label>
                  <input
                    id="pamflet-price"
                    name="price"
                    type="text"
                    placeholder="Contoh: Rp15.000"
                    value={pamflet.price}
                    aria-invalid={Boolean(errors.price)}
                    onChange={(e) => {
                      setPamflet((prev) => ({ ...prev, price: e.target.value }));
                      if (errors.price) setErrors((prev) => ({ ...prev, price: '' }));
                    }}
                  />
                  {errors.price && <p className="form-error" role="alert">{errors.price}</p>}
                </div>

                <div className="form-field">
                  <label htmlFor="pamflet-contact">Nomor yang bisa dihubungi</label>
                  <input
                    id="pamflet-contact"
                    name="contact"
                    type="tel"
                    autoComplete="tel"
                    placeholder="Contoh: 0812xxxx"
                    value={pamflet.contact}
                    aria-invalid={Boolean(errors.contact)}
                    onChange={(e) => {
                      setPamflet((prev) => ({ ...prev, contact: e.target.value }));
                      if (errors.contact) setErrors((prev) => ({ ...prev, contact: '' }));
                    }}
                  />
                  {errors.contact && <p className="form-error" role="alert">{errors.contact}</p>}
                </div>
              </div>

              <div className="form-field">
                <label htmlFor="pamflet-note">Catatan tambahan (opsional)</label>
                <textarea
                  id="pamflet-note"
                  name="note"
                  rows={2}
                  placeholder="Misal varian rasa atau jam buka"
                  value={pamflet.note}
                  onChange={(e) => setPamflet((prev) => ({ ...prev, note: e.target.value }))}
                />
              </div>
            </>
          )}

          <div className="wa-preview" aria-live="polite">
            <span className="wa-preview__title">Pratinjau pesan WhatsApp</span>
            <pre className="wa-preview__body">{previewMessage}</pre>
          </div>

          <p className="modal-helper">
            {isUmkm
              ? 'Foto atau video (footage) bisa langsung dilampirkan setelah WhatsApp terbuka.'
              : 'Foto produk bisa langsung dilampirkan setelah WhatsApp terbuka.'}
          </p>

          <div className="modal-actions">
            <button type="submit" className="ts-button ts-button--dark">
              Kirim via WhatsApp
            </button>
            <a
              className="modal-fallback"
              href={directFallbackUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Langsung ke WhatsApp tanpa isi form
            </a>
          </div>
        </form>
      </div>
    </div>
  );
}
