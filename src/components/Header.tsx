import { ArrowUpRight, Menu } from 'lucide-react';
import { useState } from 'react';
import { WhatsAppLink } from './WhatsAppLink';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="site-header">
      <a className="wordmark" href="#top" aria-label="Pemuda Rengasbandung, ke atas">
        <img className="wordmark__logo" src="/logo-pr.png" alt="" width={36} height={36} />
        <span className="wordmark__name">PEMUDA<br />RENGASBANDUNG</span>
      </a>
      <nav className={`navigation ${menuOpen ? 'navigation--open' : ''}`} aria-label="Navigasi utama">
        <a href="#bantuan" onClick={() => setMenuOpen(false)}>Bantuan</a>
        <a href="#tentang" onClick={() => setMenuOpen(false)}>Tentang</a>
        <a href="#fokus" onClick={() => setMenuOpen(false)}>Fokus Kami</a>
        <a href="#kolaborasi" onClick={() => setMenuOpen(false)}>Kolaborasi</a>
      </nav>
      <div className="header__action"><a className="header-link" href="#kolaborasi">Mari terhubung <ArrowUpRight size={15} /></a></div>
      <button className="menu-toggle" type="button" aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'} aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>
        <Menu size={22} />
      </button>
      {menuOpen && <button className="menu-scrim" aria-label="Tutup menu" onClick={() => setMenuOpen(false)} />}
    </header>
  );
}

export function HeaderCTA() { return <WhatsAppLink>Mulai percakapan</WhatsAppLink>; }
