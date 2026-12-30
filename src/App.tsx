import { CheckCircle2, ChevronRight, Clapperboard, MapPin, MessageCircle, Sparkles, Users } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { HelpFormModal, type HelpFormType } from './components/HelpFormModal';
import { SupportCard } from './components/SupportCard';
import { UmkmShowcase } from './components/UmkmShowcase';
import { WhatsAppLink } from './components/WhatsAppLink';
import { whatsappUrl } from './config';

const TIKTOK_URL = 'https://www.tiktok.com/@pemudarengasbandung';
const ADMIN_WA_URL = 'https://wa.me/6283136937804?text=Halo%20Admin%20Pemuda%20Rengasbandung';

const focusAreas = [
  {
    title: 'Cerita lokal',
    tag: 'Dokumentasi',
    description: 'Mengabadikan cerita dan kehidupan masyarakat melalui dokumentasi visual.',
  },
  {
    title: 'Sejarah dan budaya',
    tag: 'Identitas',
    description: 'Mengeksplorasi sejarah, tradisi, dan identitas lokal yang membentuk kita.',
  },
  {
    title: 'Potensi desa',
    tag: 'Kreativitas',
    description: 'Mengangkat kreativitas, kegiatan, dan potensi Desa Rengasbandung.',
  },
];

function Hero() {
  return (
    <section className="hero-section" id="top" aria-labelledby="hero-title">
      <div className="site-shell">
        <div className="profile-card">
          <div className="card-accent-bar" aria-hidden="true" />

          <div className="avatar-wrapper">
            <div className="avatar-ring">
              <img
                className="avatar-img"
                src="/logo-pr.png"
                alt="Logo Pemuda Rengasbandung"
                width={92}
                height={92}
                fetchPriority="high"
              />
            </div>
            <img
              className="avatar-verified-badge"
              src="/verified-badge.png"
              alt="Komunitas Resmi"
              width={28}
              height={28}
            />
          </div>

          <h1 className="profile-name" id="hero-title">
            PEMUDA RENGASBANDUNG
          </h1>
          <p className="profile-tagline">Cerita lokal. Perspektif anak muda.</p>
          <p className="profile-bio">
            Media independen anak muda di Desa Rengasbandung, Jatibarang, Brebes. Kami mendokumentasikan cerita masyarakat, sejarah, budaya, dan potensi desa.
          </p>

          <div className="spec-chips-row">
            <span className="spec-chip">
              <MapPin size={13} aria-hidden="true" />
              Rengasbandung, Brebes
            </span>
            <span className="spec-chip">
              <Sparkles size={13} aria-hidden="true" />
              Media Independen
            </span>
            <span className="spec-chip">
              <Users size={13} aria-hidden="true" />
              Open Collaboration
            </span>
          </div>

          <div className="hero-cta-row">
            <WhatsAppLink variant="primary">Ajak kami berkolaborasi</WhatsAppLink>
            <a className="ui-btn ui-btn--secondary" href="#bantuan">
              Bantuan untuk Warga
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function WargaHelp({ onOpenForm }: { onOpenForm: (type: HelpFormType, trigger: HTMLButtonElement) => void }) {
  return (
    <section className="content-section" id="bantuan" aria-labelledby="help-title">
      <div className="site-shell">
        <div className="section-head">
          <h2 className="section-title" id="help-title">Bantuan untuk Warga</h2>
          <p className="section-subtitle">
            Kirimkan detail usaha atau jualanmu langsung ke tim Pemuda Rengasbandung.
          </p>
        </div>

        <div className="help-grid">
          <article className="surface-card">
            <div className="card-accent-bar" aria-hidden="true" />
            <div className="help-card__body">
              <h3>PEMUDA RENGASBANDUNG Bantu UMKM</h3>
              <p>Punya usaha? Biar kami bantu kenalkan. Kirimkan lewat DM:</p>
              <ul className="help-card__list">
                <li>Nama usaha</li>
                <li>Beberapa foto atau video (footage)</li>
                <li>Alamat UMKM</li>
              </ul>
            </div>
            <div className="help-card__action">
              <button
                type="button"
                className="ui-btn ui-btn--primary"
                onClick={(e) => onOpenForm('umkm', e.currentTarget)}
              >
                Kirim Data Usaha
              </button>
            </div>
          </article>

          <article className="surface-card">
            <div className="card-accent-bar" aria-hidden="true" />
            <div className="help-card__body">
              <span className="help-card__label">Khusus Warga Rengasbandung</span>
              <h3>PEMUDA RENGASBANDUNG Bantu Edit Pamflet Jualan</h3>
              <p>
                Mau jualanmu punya pamflet? Kirimkan detail jualannya lewat DM:
                nama produk, harga, foto produk, dan nomor yang bisa dihubungi.
              </p>
            </div>
            <div className="help-card__action">
              <button
                type="button"
                className="ui-btn ui-btn--primary"
                onClick={(e) => onOpenForm('pamflet', e.currentTarget)}
              >
                Kirim Detail Jualan
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function SocialAndWorks() {
  return (
    <section className="content-section" id="sosmed" aria-labelledby="sosmed-title">
      <div className="site-shell">
        <div className="section-head">
          <h2 className="section-title" id="sosmed-title">Kanal Resmi & Fokus Karya</h2>
          <p className="section-subtitle">
            Ikuti dokumentasi terbaru kami di TikTok atau hubungi admin langsung via WhatsApp.
          </p>
        </div>

        <div className="social-grid">
          <a
            className="link-item social-card"
            href={TIKTOK_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="social-card__left">
              <div className="link-icon-box link-icon-box--tiktok" aria-hidden="true">
                <Clapperboard size={19} />
              </div>
              <div>
                <strong>TikTok Resmi</strong>
                <span className="mono-text">@pemudarengasbandung</span>
              </div>
            </div>
            <ChevronRight size={18} aria-hidden="true" />
          </a>

          <a
            className="link-item social-card"
            href={ADMIN_WA_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            <div className="social-card__left">
              <div className="link-icon-box link-icon-box--wa" aria-hidden="true">
                <MessageCircle size={19} />
              </div>
              <div>
                <strong>WhatsApp Admin</strong>
                <span className="mono-text">0831-3693-7804 (M Aziz)</span>
              </div>
            </div>
            <ChevronRight size={18} aria-hidden="true" />
          </a>
        </div>

        <div className="focus-list">
          {focusAreas.map((item) => (
            <article className="link-item focus-item" key={item.title}>
              <div className="focus-item__main">
                <span className="focus-item__tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Collaboration() {
  return (
    <section className="content-section" id="kolaborasi" aria-labelledby="collab-title">
      <div className="site-shell">
        <div className="surface-card collab-card">
          <div className="card-accent-bar" aria-hidden="true" />
          <div className="collab-card__body">
            <h2 className="section-title" id="collab-title">
              Punya sesuatu untuk diceritakan?
            </h2>
            <p className="section-subtitle">
              Kami terbuka untuk bertukar ide dan berkolaborasi dalam proyek yang membawa cerita serta potensi lokal lebih jauh.
            </p>
          </div>
          <div className="collab-card__actions">
            <WhatsAppLink variant="primary">Mulai kolaborasi</WhatsAppLink>
            <a
              className="link-item link-item--compact"
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <strong>WhatsApp Admin</strong>
                <span className="mono-text">0831-3693-7804</span>
              </div>
              <ChevronRight size={18} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-shell site-footer__inner">
        <span>© {new Date().getFullYear()} Pemuda Rengasbandung · Desa Rengasbandung, Kec. Jatibarang, Brebes</span>
        <a href="#top">Kembali ke atas</a>
      </div>
    </footer>
  );
}

export default function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'light';
    return window.localStorage.getItem('pr-theme') === 'dark' ? 'dark' : 'light';
  });

  const [activeForm, setActiveForm] = useState<HelpFormType | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    document.body.classList.toggle('dark-mode', theme === 'dark');
    window.localStorage.setItem('pr-theme', theme);
  }, [theme]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const selector = '.ui-btn, .method-tab, .filter-pill, .theme-toggle-btn, .bank-code-chip';

    function handlePointerDown(event: PointerEvent) {
      if (reduced.matches) return;
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(selector);
      if (!target || target.hasAttribute('disabled')) return;

      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height) * 1.35;
      const ripple = document.createElement('span');
      ripple.className = 'btn-ripple';
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
      ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

      target.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove(), { once: true });
    }

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToast(null), 2600);
  }, []);

  function openForm(type: HelpFormType, trigger: HTMLButtonElement) {
    lastTriggerRef.current = trigger;
    setActiveForm(type);
  }

  function closeForm() {
    setActiveForm(null);
    window.setTimeout(() => lastTriggerRef.current?.focus(), 20);
  }

  return (
    <>
      <Header
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      />
      <main>
        <Hero />
        <WargaHelp onOpenForm={openForm} />
        <UmkmShowcase onOpenForm={openForm} />
        <SupportCard onToast={showToast} />
        <SocialAndWorks />
        <Collaboration />
      </main>
      <Footer />
      <HelpFormModal type={activeForm} onClose={closeForm} />

      {toast && (
        <div className="toast-container" role="status" aria-live="polite">
          <CheckCircle2 size={16} aria-hidden="true" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
}
