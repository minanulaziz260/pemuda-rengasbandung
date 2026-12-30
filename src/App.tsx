import { ArrowDown, ArrowUpRight, MoveUpRight } from 'lucide-react';
import { Header } from './components/Header';
import { WhatsAppLink } from './components/WhatsAppLink';
import { pamfletWhatsappUrl, umkmWhatsappUrl } from './config';

const focusAreas = [
  { number: '01', title: 'Cerita lokal', description: 'Mengabadikan cerita dan kehidupan masyarakat melalui dokumentasi visual.', note: 'KEHIDUPAN · ORANG · CERITA' },
  { number: '02', title: 'Sejarah & budaya', description: 'Mengeksplorasi sejarah, tradisi, dan identitas lokal yang membentuk kita.', note: 'INGATAN · TRADISI · IDENTITAS' },
  { number: '03', title: 'Potensi desa', description: 'Mengangkat kreativitas, kegiatan, dan potensi Desa Rengasbandung.', note: 'KREATIVITAS · KEGIATAN · POTENSI' },
];

function SectionLabel({ children }: { children: string }) {
  return <div className="section-label"><span className="section-label__dot" />{children}</div>;
}

function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__topline"><span>INDEPENDENT LOCAL MEDIA</span><span>RENGASBANDUNG, ID <i>↗</i></span></div>
      <div className="hero__main">
        <div className="hero__copy">
          <SectionLabel>SUARA DARI DESA</SectionLabel>
          <h1 id="hero-title">Cerita lokal.<br /><span>Perspektif</span><br />anak muda<span className="hero__period">.</span></h1>
          <p className="hero__description">Kami mengeksplorasi cerita, sejarah, budaya, kehidupan masyarakat, dan potensi Desa Rengasbandung melalui perspektif generasi muda.</p>
          <div className="hero__actions"><WhatsAppLink>Ajak kami berkolaborasi</WhatsAppLink><a className="text-link" href="#tentang">Kenali kami <ArrowDown size={15} /></a></div>
        </div>
        <div className="hero-art" aria-label="Komposisi tipografi identitas Pemuda Rengasbandung" role="img">
          <div className="hero-art__top"><span>ARSIP / 001</span><span>JAWA TENGAH</span></div>
          <div className="hero-art__field">
            <img className="hero-art__giant-logo" src="/logo-pr.png" alt="" aria-hidden="true" />
            <span className="hero-art__vertical">LOKAL BUKAN BERARTI TERBATAS</span>
            <span className="hero-art__stamp">CERITA<br />KITA<br /><b>DIMULAI<br />DI SINI.</b></span>
          </div>
          <div className="hero-art__bottom"><span>PEMUDA<br />RENGASBANDUNG</span><span className="hero-art__cross">✳</span><span>EST. IN THE<br />NEIGHBORHOOD</span></div>
        </div>
      </div>
      <div className="hero__bottomline"><span>DESA RENGASBANDUNG · KEC. JATIBARANG · BREBES</span><span>SCROLL TO EXPLORE <ArrowDown size={13} /></span></div>
    </section>
  );
}

function WargaHelp() {
  return (
    <section className="help section-wrap" id="bantuan" aria-labelledby="help-title">
      <div className="help__header">
        <h2 id="help-title">Bantuan untuk Warga</h2>
      </div>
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
            <WhatsAppLink href={umkmWhatsappUrl}>Kirim Data Usaha</WhatsAppLink>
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
            <WhatsAppLink href={pamfletWhatsappUrl}>Kirim Detail Jualan</WhatsAppLink>
          </div>
        </article>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about section-wrap" id="tentang">
      <div className="about__aside"><SectionLabel>TENTANG KAMI</SectionLabel><span className="index-mark">01 <i>/ 03</i></span></div>
      <div className="about__content">
        <p className="about__lead">Kami percaya setiap tempat punya cerita. <span>Dan setiap cerita layak untuk didengar.</span></p>
        <div className="about__lower"><p>PEMUDA RENGASBANDUNG adalah identitas media independen anak muda yang hadir untuk mendokumentasikan, mengedukasi, dan mengeksplorasi hal-hal dekat dengan kehidupan desa.</p><p className="about__signature">DARI RENGASBANDUNG,<br />UNTUK CERITA YANG LEBIH LUAS.</p></div>
      </div>
    </section>
  );
}

function Focus() {
  return (
    <section className="focus section-wrap" id="fokus">
      <div className="focus__heading"><div><SectionLabel>APA YANG KAMI ANGKAT</SectionLabel><h2>Berangkat dari<br />yang <em>ada di sekitar.</em></h2></div><p>Melihat lebih dekat. Mendengar lebih banyak. Mengabadikan yang berarti.</p></div>
      <div className="focus-grid">
        {focusAreas.map((item) => <article className="focus-card" key={item.number}>
          <div className="focus-card__top"><span>{item.number} / FOKUS</span><MoveUpRight size={18} strokeWidth={1.5} /></div>
          <div className="focus-card__body"><h3>{item.title}</h3><p>{item.description}</p></div>
          <div className="focus-card__foot"><span>{item.note}</span><span className="focus-card__line" /></div>
        </article>)}
      </div>
    </section>
  );
}

function Collaboration() {
  return (
    <section className="collaboration" id="kolaborasi">
      <div className="collaboration__inner">
        <div className="collaboration__top"><SectionLabel>OPEN FOR COLLABORATION</SectionLabel><span>02 — LET'S MAKE IT MEANINGFUL</span></div>
        <h2>Punya sesuatu<br />untuk <span>diceritakan?</span></h2>
        <div className="collaboration__bottom"><p>Kami terbuka untuk bertukar ide dan berkolaborasi dalam proyek yang membawa cerita serta potensi lokal lebih jauh.</p><WhatsAppLink variant="light">Mulai kolaborasi</WhatsAppLink></div>
        <div className="collaboration__asterisk" aria-hidden="true">✳</div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__main"><a className="footer__brand" href="#top"><img className="footer__logo" src="/logo-pr.png" alt="" width={54} height={54} /><span className="footer__brand-text">PEMUDA<br />RENGASBANDUNG<span>®</span></span></a><p>Independent local media.<br />Perspektif anak muda, cerita dari desa.</p><a className="footer__top" href="#top">KEMBALI KE ATAS <ArrowUpRight size={15} /></a></div>
      <div className="footer__bottom"><span>DESA RENGASBANDUNG, KEC. JATIBARANG,<br />KABUPATEN BREBES, JAWA TENGAH</span><span>© {new Date().getFullYear()} PEMUDA RENGASBANDUNG</span><span>MADE WITH LOCAL PRIDE.</span></div>
    </footer>
  );
}

export default function App() {
  return <><Header /><main><Hero /><WargaHelp /><About /><Focus /><Collaboration /></main><Footer /></>;
}
