import { ChevronRight, MapPin, Sparkles, Users } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { HelpFormModal, type HelpFormType } from './components/HelpFormModal';
import { WhatsAppLink } from './components/WhatsAppLink';
import { whatsappUrl } from './config';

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

function About() {
  return (
    <section className="content-section" id="tentang" aria-labelledby="about-title">
      <div className="site-shell">
        <div className="surface-card about-card">
          <h2 className="section-title" id="about-title">
            Setiap tempat punya cerita yang layak didengar.
          </h2>
          <p className="about-text">
            PEMUDA RENGASBANDUNG hadir sebagai ruang dokumentasi independen dari generasi muda Desa Rengasbandung. Kami melihat lebih dekat, mendengar lebih banyak, dan mengabadikan hal-hal yang berarti bagi kehidupan desa.
          </p>
        </div>
      </div>
    </section>
  );
}

function Focus() {
  return (
    <section className="content-section" id="fokus" aria-labelledby="focus-title">
      <div className="site-shell">
        <div className="section-head">
          <h2 className="section-title" id="focus-title">Berangkat dari yang ada di sekitar.</h2>
          <p className="section-subtitle">
            Tiga ruang utama yang terus kami dokumentasikan dari kehidupan masyarakat desa.
          </p>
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
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    document.body.classList.toggle('light-mode', theme === 'light');
    window.localStorage.setItem('pr-theme', theme);
  }, [theme]);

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
        <About />
        <Focus />
        <Collaboration />
      </main>
      <Footer />
      <HelpFormModal type={activeForm} onClose={closeForm} />
    </>
  );
}
