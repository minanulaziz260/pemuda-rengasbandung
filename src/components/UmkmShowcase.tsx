import { ExternalLink, MapPin, Search, Store } from 'lucide-react';
import { useMemo, useState } from 'react';
import { UMKM_CATEGORIES, umkmDirectory, type UmkmCategory } from '../data/umkm';
import type { HelpFormType } from './HelpFormModal';

type UmkmShowcaseProps = {
  onOpenForm: (type: HelpFormType, trigger: HTMLButtonElement) => void;
};

export function UmkmShowcase({ onOpenForm }: UmkmShowcaseProps) {
  const [category, setCategory] = useState<UmkmCategory>('Semua');
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return umkmDirectory.filter((item) => {
      const matchCategory = category === 'Semua' || item.category === category;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.address.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchCategory && matchQuery;
    });
  }, [category, query]);

  return (
    <section className="content-section" id="umkm" aria-labelledby="umkm-title">
      <div className="site-shell">
        <div className="section-head">
          <h2 className="section-title" id="umkm-title">Etalase UMKM Rengasbandung</h2>
          <p className="section-subtitle">
            Direktori usaha warga Desa Rengasbandung yang telah didokumentasikan dan terbuka untuk pendaftaran baru.
          </p>
        </div>

        <div className="surface-card umkm-panel">
          <div className="umkm-toolbar">
            <div className="umkm-filters" role="group" aria-label="Filter kategori UMKM">
              {UMKM_CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  className={`filter-pill ${category === cat ? 'filter-pill--active' : ''}`}
                  aria-pressed={category === cat}
                  onClick={() => setCategory(cat)}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="umkm-search">
              <Search size={15} aria-hidden="true" />
              <label htmlFor="umkm-search-input" className="sr-only">
                Cari nama atau alamat UMKM
              </label>
              <input
                id="umkm-search-input"
                type="search"
                placeholder="Cari usaha atau alamat..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          {filtered.length > 0 ? (
            <div className="umkm-grid">
              {filtered.map((item) => (
                <article className="umkm-item" key={item.id}>
                  <span className="focus-item__tag">{item.category}</span>
                  <h3>{item.name}</h3>
                  <p>{item.description}</p>
                  <p className="umkm-address">
                    <MapPin size={13} aria-hidden="true" />
                    <span>{item.address}</span>
                  </p>
                  <div className="umkm-item__links">
                    {item.whatsapp && (
                      <a
                        className="ui-btn ui-btn--primary"
                        href={`https://wa.me/${item.whatsapp}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Hubungi Penjual
                      </a>
                    )}
                    {item.mapsUrl && (
                      <a
                        className="ui-btn ui-btn--secondary"
                        href={item.mapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <ExternalLink size={14} aria-hidden="true" />
                        <span>Maps</span>
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="umkm-empty">
              <div className="umkm-empty__icon" aria-hidden="true">
                <Store size={22} />
              </div>
              <h3>
                {umkmDirectory.length === 0
                  ? 'Etalase UMKM terbuka untuk warga Rengasbandung'
                  : 'Tidak ada UMKM yang cocok dengan pencarian'}
              </h3>
              <p>
                {umkmDirectory.length === 0
                  ? 'Belum ada usaha yang ditampilkan saat ini. Punya usaha di Desa Rengasbandung? Kirimkan data usahamu agar kami bantu kenalkan di etalase ini.'
                  : 'Coba pilih kategori lain atau hapus kata kunci pencarian.'}
              </p>
              <button
                type="button"
                className="ui-btn ui-btn--primary"
                onClick={(e) => onOpenForm('umkm', e.currentTarget)}
              >
                Kirim Data Usaha
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
