import { Moon, Sun } from 'lucide-react';

type HeaderProps = {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
};

export function Header({ theme, onToggleTheme }: HeaderProps) {
  return (
    <header className="top-bar-wrap">
      <div className="site-shell top-bar">
        <a className="status-pill" href="#top" rel="home">
          #PEMUDARENGASBANDUNG
        </a>

        <nav className="top-nav" aria-label="Navigasi utama">
          <a href="#bantuan">Bantuan</a>
          <a href="#umkm">UMKM</a>
          <a href="#nyawer">Nyawer</a>
          <a href="#sosmed">Sosmed</a>
          <a href="#kolaborasi">Kolaborasi</a>
        </nav>

        <button
          type="button"
          className="theme-toggle-btn"
          onClick={onToggleTheme}
          aria-label={theme === 'light' ? 'Aktifkan mode gelap' : 'Aktifkan mode terang'}
        >
          {theme === 'light' ? (
            <>
              <Moon size={14} aria-hidden="true" />
              <span>Gelap</span>
            </>
          ) : (
            <>
              <Sun size={14} aria-hidden="true" />
              <span>Terang</span>
            </>
          )}
        </button>
      </div>
    </header>
  );
}
