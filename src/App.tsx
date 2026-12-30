import { Header } from './components/Header';
import { WhatsAppLink } from './components/WhatsAppLink';
import { pamfletWhatsappUrl, umkmWhatsappUrl } from './config';

const focusAreas = [
  {
    title: 'Cerita lokal',
    description: 'Mengabadikan cerita dan kehidupan masyarakat melalui dokumentasi visual.',
  },
  {
    title: 'Sejarah dan budaya',
    description: 'Mengeksplorasi sejarah, tradisi, dan identitas lokal yang membentuk kita.',
  },
  {
    title: 'Potensi desa',
    description: 'Mengangkat kreativitas, kegiatan, dan potensi Desa Rengasbandung.',
  },
];

function Hero() {
  return (
    <section className="ts-stencil" id="top" aria-labelledby="hero-title">
      <h1 className="title" id="hero-title">
        Cerita lokal.<br />
        Perspektif anak muda.
      </h1>

      <div className="work">
        <div className="stencil-plate" aria-label="Monogram resmi Pemuda Rengasbandung">
          <img
            className="stencil-plate__mark"
            src="/logo-pr.png"
            alt="Logo Pemuda Rengasbandung"
            width={420}
            height={420}
            fetchPriority="high"
          />
        </div>
      </div>

      <p className="context">
        Media independen anak muda di Desa Rengasbandung, Jatibarang, Brebes. Kami mendokumentasikan cerita masyarakat, sejarah, budaya, dan potensi desa.
      </p>

      <div className="action">
        <WhatsAppLink variant="dark">Ajak kami berkolaborasi</WhatsAppLink>
      </div>
    </section>
  );
}

function WargaHelp() {
  return (
    <section className="help" id="bantuan" aria-labelledby="help-title">
      <div className="help__inner">
        <h2 className="section-heading" id="help-title">Bantuan untuk Warga</h2>
        <div className="help-grid">
          <article className="help-card">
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
              <WhatsAppLink href={umkmWhatsappUrl} variant="outline">
                Kirim Data Usaha
              </WhatsAppLink>
            </div>
          </article>

          <article className="help-card">
            <div className="help-card__body">
              <span className="help-card__label">Khusus Warga Rengasbandung</span>
              <h3>PEMUDA RENGASBANDUNG Bantu Edit Pamflet Jualan</h3>
              <p>
                Mau jualanmu punya pamflet? Kirimkan detail jualannya lewat DM:
                nama produk, harga, foto produk, dan nomor yang bisa dihubungi.
              </p>
            </div>
            <div className="help-card__action">
              <WhatsAppLink href={pamfletWhatsappUrl} variant="outline">
                Kirim Detail Jualan
              </WhatsAppLink>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="ts-flow-band" id="tentang" aria-labelledby="about-title">
      <div className="ts-flow">
        <div className="piece-2">
          <h2 className="heading" id="about-title">
            Setiap tempat punya cerita yang layak didengar.
          </h2>
          <p className="context">
            PEMUDA RENGASBANDUNG hadir sebagai ruang dokumentasi independen dari generasi muda Desa Rengasbandung. Kami melihat lebih dekat, mendengar lebih banyak, dan mengabadikan hal-hal yang berarti bagi kehidupan desa.
          </p>
        </div>
      </div>
    </section>
  );
}

function Focus() {
  return (
    <section className="ts-flow-band ts-flow-band--tinted" id="fokus" aria-labelledby="focus-title">
      <div className="ts-flow">
        <div className="piece-6">
          <h2 className="heading" id="focus-title">
            Berangkat dari yang ada di sekitar.
          </h2>
          <div className="records">
            <dl className="focus-index">
              {focusAreas.map((item) => (
                <div className="focus-index__row" key={item.title}>
                  <dt>{item.title}</dt>
                  <dd>{item.description}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function Collaboration() {
  return (
    <section className="collab-band" id="kolaborasi" aria-labelledby="collab-title">
      <div className="ts-flow">
        <div className="piece-8">
          <div className="collab-copy">
            <h2 className="heading" id="collab-title">
              Punya sesuatu untuk diceritakan?
            </h2>
            <p className="context">
              Kami terbuka untuk bertukar ide dan berkolaborasi dalam proyek yang membawa cerita serta potensi lokal lebih jauh.
            </p>
          </div>
          <div className="action">
            <WhatsAppLink variant="light">Mulai kolaborasi</WhatsAppLink>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-footer__inner">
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
  return (
    <>
      <Header />
      <main>
        <Hero />
        <WargaHelp />
        <About />
        <Focus />
        <Collaboration />
      </main>
      <Footer />
    </>
  );
}
