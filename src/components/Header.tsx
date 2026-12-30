import { Menu, X } from 'lucide-react';
import { useState } from 'react';

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="menu-bar" aria-label="Navigasi utama">
        <div className="menu-group menu-group--left">
          <a href="#bantuan">Bantuan</a>
          <a href="#tentang">Tentang</a>
        </div>

        <a className="brand-center" href="#top" rel="home" aria-label="Pemuda Rengasbandung, kembali ke atas">
          <img className="brand-center__logo" src="/logo-pr.png" alt="" width={36} height={36} />
          <span className="brand-center__name">Pemuda Rengasbandung</span>
        </a>

        <div className="menu-group menu-group--right">
          <a href="#fokus">Fokus</a>
          <a href="#kolaborasi">Kolaborasi</a>
        </div>

        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
        </button>
      </nav>

      {menuOpen && (
        <>
          <div className="mobile-drawer" role="region" aria-label="Menu navigasi">
            <a href="#bantuan" onClick={() => setMenuOpen(false)}>Bantuan</a>
            <a href="#tentang" onClick={() => setMenuOpen(false)}>Tentang</a>
            <a href="#fokus" onClick={() => setMenuOpen(false)}>Fokus</a>
            <a href="#kolaborasi" onClick={() => setMenuOpen(false)}>Kolaborasi</a>
          </div>
          <button
            className="menu-scrim"
            type="button"
            aria-label="Tutup menu"
            onClick={() => setMenuOpen(false)}
          />
        </>
      )}
    </header>
  );
}
