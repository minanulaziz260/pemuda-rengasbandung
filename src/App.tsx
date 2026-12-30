import { useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { HelpFormModal, type HelpFormType } from './components/HelpFormModal';
import { WhatsAppLink } from './components/WhatsAppLink';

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
    <section className="hero-editorial" id="top" aria-labelledby="hero-title">
      <div className="section-container hero-editorial__grid">
        <div className="hero-editorial__copy">
          <h1 className="hero-title" id="hero-title">
            Cerita lokal.<br />
            Perspektif <em>anak muda.</em>
          </h1>
          <p className="hero-lead">
            Media independen anak muda di Desa Rengasbandung, Jatibarang, Brebes. Kami mendokumentasikan cerita masyarakat, sejarah, budaya, dan potensi desa.
          </p>
          <div className="hero-actions">
            <WhatsAppLink variant="dark">Ajak kami berkolaborasi</WhatsAppLink>
            <a className="hero-secondary" href="#bantuan">Bantuan untuk warga</a>
          </div>
        </div>

        <figure className="hero-plate" aria-label="Monogram resmi Pemuda Rengasbandung">
          <div className="hero-plate__frame">
            <div className="hero-plate__inner">
              <img
                className="hero-plate__mark"
                src="/logo-pr-white.png"
                alt="Logo Pemuda Rengasbandung"
                width={400}
                height={608}
                fetchPriority="high"
              />
            </div>
          </div>
          <figcaption className="hero-plate__caption">
            <span>Desa Rengasbandung, Jatibarang, Brebes</span>
            <span>Media Independen Lokal</span>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}

function WargaHelp({ onOpenForm }: { onOpenForm: (type: HelpFormType, trigger: HTMLButtonElement) => void }) {
  return (
    <section className="help" id="bantuan" aria-labelledby="help-title" data-reveal>
      <div className="section-container">
        <div className="help__head">
          <h2 className="section-heading" id="help-title">Bantuan untuk Warga</h2>
          <p className="help__sub">
            Ruang dukungan langsung dari tim Pemuda Rengasbandung untuk membantu usaha dan jualan warga sekitar.
          </p>
        </div>

        <div className="help-grid">
          <article className="help-card help-card--light">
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
                className="ts-button ts-button--dark"
                onClick={(e) => onOpenForm('umkm', e.currentTarget)}
              >
                Kirim Data Usaha
              </button>
            </div>
          </article>

          <article className="help-card help-card--obsidian">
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
                className="ts-button ts-button--light"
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
    <section className="essay-band" id="tentang" aria-labelledby="about-title" data-reveal>
      <div className="section-container essay-inner">
        <h2 className="essay-quote" id="about-title">
          Setiap tempat punya cerita yang <em>layak didengar.</em>
        </h2>
        <div className="essay-rule" aria-hidden="true" />
        <div className="essay-columns">
          <p>
            PEMUDA RENGASBANDUNG hadir sebagai ruang dokumentasi independen dari generasi muda Desa Rengasbandung.
          </p>
          <p>
            Kami melihat lebih dekat, mendengar lebih banyak, dan mengabadikan hal-hal yang berarti bagi kehidupan desa.
          </p>
        </div>
      </div>
    </section>
  );
}

function Focus() {
  return (
    <section className="focus-band" id="fokus" aria-labelledby="focus-title" data-reveal>
      <div className="section-container focus-spread">
        <div className="focus-head">
          <h2 className="section-heading" id="focus-title">
            Berangkat dari yang ada di <em>sekitar.</em>
          </h2>
          <p className="focus-sub">
            Tiga ruang utama yang terus kami dokumentasikan dari kehidupan masyarakat desa.
          </p>
        </div>

        <dl className="focus-index">
          {focusAreas.map((item) => (
            <div className="focus-index__row" key={item.title}>
              <div className="focus-index__term">
                <span className="focus-index__tag">{item.tag}</span>
                <dt>{item.title}</dt>
              </div>
              <dd>{item.description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

function Collaboration() {
  return (
    <section className="collab-band" id="kolaborasi" aria-labelledby="collab-title" data-reveal>
      <div className="section-container collab-grid">
        <div className="collab-copy">
          <h2 className="collab-title" id="collab-title">
            Punya sesuatu untuk <em>diceritakan?</em>
          </h2>
          <p className="collab-text">
            Kami terbuka untuk bertukar ide dan berkolaborasi dalam proyek yang membawa cerita serta potensi lokal lebih jauh.
          </p>
          <div className="collab-action">
            <WhatsAppLink variant="light">Mulai kolaborasi</WhatsAppLink>
          </div>
        </div>

        <div className="collab-emblem" aria-hidden="true">
          <img src="/logo-pr-white.png" alt="" width={240} height={365} />
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="section-container site-footer__inner">
        <div className="site-footer__brand">
          <img src="/logo-pr.png" alt="" width={32} height={32} />
          <div>
            <strong>Pemuda Rengasbandung</strong>
            <p>Desa Rengasbandung, Kec. Jatibarang, Kabupaten Brebes, Jawa Tengah</p>
          </div>
        </div>
        <div className="site-footer__meta">
          <span>© {new Date().getFullYear()} Pemuda Rengasbandung</span>
          <a href="#top">Kembali ke atas</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const [activeForm, setActiveForm] = useState<HelpFormType | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  function openForm(type: HelpFormType, trigger: HTMLButtonElement) {
    lastTriggerRef.current = trigger;
    setActiveForm(type);
  }

  function closeForm() {
    setActiveForm(null);
    window.setTimeout(() => lastTriggerRef.current?.focus(), 20);
  }

  useEffect(() => {
    const nodes = document.querySelectorAll<HTMLElement>('[data-reveal]');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((n) => n.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    nodes.forEach((n) => observer.observe(n));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header />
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
