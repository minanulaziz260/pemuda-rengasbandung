import { Check, Copy, Download, Maximize2, X } from 'lucide-react';
import { useEffect, useState } from 'react';

type MethodId = 'dana' | 'seabank' | 'qris';

type SupportCardProps = {
  onToast: (message: string) => void;
};

const METHODS = {
  dana: {
    name: 'DANA',
    label: 'Nomor Rekening DANA',
    raw: '083136937804',
    formatted: '0831-3693-7804',
    badge: 'DANA Online',
    copyLabel: 'Salin Nomor DANA',
    logo: '/dana-logo.png',
    recipient: 'M AZIZ',
    steps: [
      'Klik tombol Salin Nomor DANA di atas.',
      'Buka aplikasi DANA lalu pilih menu Kirim.',
      'Tempel nomor tujuan dan pastikan nama penerima M AZIZ.',
    ],
  },
  seabank: {
    name: 'SeaBank',
    label: 'Nomor Rekening SeaBank',
    raw: '901662941550',
    formatted: '9016-6294-1550',
    badge: 'SeaBank Aktif',
    copyLabel: 'Salin No. Rekening SeaBank',
    logo: '/seabank-logo.png',
    recipient: 'M AZIZ',
    bankCode: '535',
    steps: [
      'Klik tombol Salin No. Rekening SeaBank di atas.',
      'Buka aplikasi m-banking atau e-wallet, pilih transfer ke SeaBank (kode 535).',
      'Tempel nomor rekening dan pastikan nama penerima M AZIZ.',
    ],
  },
  qris: {
    name: 'QRIS',
    label: 'Scan QRIS Resmi',
    badge: 'QRIS Semua E-Wallet',
    logo: '/qris-logo.png',
    recipient: 'M AZIZ / WARUNG AZIZ',
    steps: [
      'Simpan gambar QRIS atau perbesar kode di atas.',
      'Buka aplikasi DANA, GoPay, OVO, ShopeePay, atau m-banking.',
      'Scan/pilih gambar QRIS dan pastikan nama penerima M AZIZ / WARUNG AZIZ.',
    ],
  },
} as const;

export function SupportCard({ onToast }: SupportCardProps) {
  const [method, setMethod] = useState<MethodId>('dana');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [qrOpen, setQrOpen] = useState(false);

  useEffect(() => {
    if (!qrOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQrOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [qrOpen]);

  async function copyText(text: string, key: string, message: string) {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    onToast(message);
    window.setTimeout(() => setCopiedKey(null), 1800);
  }

  const current = METHODS[method];
  const accountMethod = method === 'seabank' ? METHODS.seabank : METHODS.dana;

  return (
    <section className="content-section" id="nyawer" aria-labelledby="support-title">
      <div className="site-shell">
        <div className="section-head">
          <h2 className="section-title" id="support-title">Dukung & Nyawer Admin</h2>
          <p className="section-subtitle">
            Dukungan langsung untuk operasional dokumentasi dan konten Pemuda Rengasbandung.
          </p>
        </div>

        <div className="surface-card donation-card">
          <div className="card-accent-bar" aria-hidden="true" />

          <div className="method-tabs-wrap" role="tablist" aria-label="Pilih metode dukungan">
            <button
              type="button"
              role="tab"
              aria-selected={method === 'dana'}
              className={`method-tab ${method === 'dana' ? 'active-dana' : ''}`}
              onClick={() => setMethod('dana')}
            >
              <img src="/dana-logo.png" alt="" className="tab-logo-img" width={20} height={20} />
              <span>DANA</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={method === 'seabank'}
              className={`method-tab ${method === 'seabank' ? 'active-seabank' : ''}`}
              onClick={() => setMethod('seabank')}
            >
              <img src="/seabank-logo.png" alt="" className="tab-logo-img" width={20} height={20} />
              <span>SeaBank</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={method === 'qris'}
              className={`method-tab ${method === 'qris' ? 'active-qris' : ''}`}
              onClick={() => setMethod('qris')}
            >
              <img src="/qris-logo.png" alt="" className="tab-logo-img" width={20} height={20} />
              <span>QRIS</span>
            </button>
          </div>

          <div className="donation-card-header">
            <div className="card-title-group">
              <div className="provider-icon-box">
                <img src={current.logo} alt={current.name} width={32} height={32} />
              </div>
              <div>
                <h3 className="donation-heading">Nyawer Admin</h3>
                <p className="donation-sub">Biar makin semangat ngonten dan mendokumentasikan desa</p>
              </div>
            </div>
            <span className={`method-badge method-badge--${method}`}>{current.badge}</span>
          </div>

          <div className="account-inset-box">
            {method === 'qris' ? (
              <div className="qris-stage">
                <button
                  type="button"
                  className="qris-thumb-btn"
                  onClick={() => setQrOpen(true)}
                  aria-label="Perbesar gambar QRIS Pemuda Rengasbandung"
                >
                  <img
                    src="/qris-clean.png"
                    alt="QRIS Pemuda Rengasbandung"
                    width={220}
                    height={220}
                    className="qris-thumb-img"
                  />
                  <span className="qris-zoom-hint">
                    <Maximize2 size={13} aria-hidden="true" />
                    Klik untuk perbesar
                  </span>
                </button>
                <p className="account-recipient">
                  a.n. <strong>{current.recipient}</strong>
                </p>
              </div>
            ) : (
              <>
                <span className="account-label">{accountMethod.label}</span>
                <div className="account-number">{accountMethod.formatted}</div>
                <p className="account-recipient">
                  a.n. <strong>{accountMethod.recipient}</strong> <span>(Terverifikasi)</span>
                </p>
                {method === 'seabank' && (
                  <button
                    type="button"
                    className="bank-code-chip"
                    onClick={() =>
                      copyText(METHODS.seabank.bankCode, 'bankcode', 'Kode Bank SeaBank (535) disalin!')
                    }
                  >
                    <span>
                      Kode Bank SeaBank: <strong>535</strong>
                    </span>
                    {copiedKey === 'bankcode' ? (
                      <Check size={13} aria-hidden="true" />
                    ) : (
                      <Copy size={13} aria-hidden="true" />
                    )}
                  </button>
                )}
              </>
            )}
          </div>

          <div className="donation-actions">
            {method === 'qris' ? (
              <>
                <a
                  href="/qris-clean.png"
                  download="QRIS-Pemuda-Rengasbandung.png"
                  className="ui-btn ui-btn--primary"
                  onClick={() => onToast('Gambar QRIS siap disimpan!')}
                >
                  <Download size={16} aria-hidden="true" />
                  <span>Simpan Gambar QRIS</span>
                </a>
                <button
                  type="button"
                  className="ui-btn ui-btn--secondary"
                  onClick={() => setQrOpen(true)}
                >
                  <Maximize2 size={16} aria-hidden="true" />
                  <span>Perbesar QRIS</span>
                </button>
              </>
            ) : (
              <button
                type="button"
                className="ui-btn ui-btn--primary"
                onClick={() =>
                  copyText(accountMethod.raw, method, `Nomor ${accountMethod.name} berhasil disalin!`)
                }
              >
                {copiedKey === method ? (
                  <>
                    <Check size={16} aria-hidden="true" />
                    <span>Tersalin!</span>
                  </>
                ) : (
                  <>
                    <Copy size={16} aria-hidden="true" />
                    <span>{accountMethod.copyLabel}</span>
                  </>
                )}
              </button>
            )}
          </div>

          <div className="donation-steps">
            <span className="donation-steps__title">Cara nyawer cepat:</span>
            <ol>
              {current.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {qrOpen && (
        <div
          className="modal-backdrop"
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQrOpen(false);
          }}
        >
          <div className="modal-sheet qr-modal-sheet" role="dialog" aria-modal="true" aria-label="QRIS Pemuda Rengasbandung">
            <div className="modal-header">
              <h3 className="modal-title">Scan QRIS Pemuda Rengasbandung</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setQrOpen(false)}
                aria-label="Tutup QRIS"
              >
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <div className="qr-modal-body">
              <img src="/qris-clean.png" alt="QRIS Layar Penuh" className="qr-modal-img" width={360} height={360} />
              <p className="account-recipient">
                a.n. <strong>M AZIZ / WARUNG AZIZ</strong>
              </p>
              <a
                href="/qris-clean.png"
                download="QRIS-Pemuda-Rengasbandung.png"
                className="ui-btn ui-btn--primary"
                onClick={() => {
                  setQrOpen(false);
                  onToast('Gambar QRIS siap disimpan!');
                }}
              >
                <Download size={16} aria-hidden="true" />
                <span>Simpan Gambar QRIS</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
