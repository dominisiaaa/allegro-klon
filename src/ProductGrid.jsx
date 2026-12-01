import { useState } from 'react';
import { produkty } from './produkty';

function ProductGrid({ dodajDoKoszyka, otworzProdukt }) {
  const [sortowanie, setSortowanie] = useState('domyslnie');

  const posortowaneProdukty = [...produkty].sort((a, b) => {
    if (sortowanie === 'cena-rosnaco') return a.cena - b.cena;
    if (sortowanie === 'cena-malejaco') return b.cena - a.cena;
    if (sortowanie === 'kategoria') {
      return (
        a.kategoria.localeCompare(b.kategoria, 'pl') ||
        a.nazwa.localeCompare(b.nazwa, 'pl')
      );
    }

    return a.id - b.id;
  });

  return (
    <main className="container py-4">
      <div className="d-flex justify-content-end align-items-center gap-2 mb-3">
        <label className="form-label mb-0" htmlFor="sortowanie-produktow">
          Sortuj według:
        </label>
        <select
          className="form-select w-auto"
          id="sortowanie-produktow"
          value={sortowanie}
          onChange={(event) => setSortowanie(event.target.value)}
        >
          <option value="domyslnie">Domyślnie</option>
          <option value="cena-rosnaco">Cena: od najniższej</option>
          <option value="cena-malejaco">Cena: od najwyższej</option>
          <option value="kategoria">Kategoria: A–Z</option>
        </select>
      </div>
      <div className="row g-3">
        {posortowaneProdukty.map((produkt) => (
          <div className="col-6 col-md-4 col-lg-3" key={produkt.id}>
            <div className="card h-100 border-0 rounded-3 shadow-sm">
              <div className="bg-white p-3 border-bottom">
                <img
                  src={produkt.zdjecie}
                  alt={produkt.nazwa}
                  className="card-img-top"
                  style={{
                    height: '200px',
                    objectFit: 'contain',
                  }}
                />
              </div>

              <div className="card-body d-flex flex-column">
                <p className="text-secondary small mb-2">{produkt.kategoria}</p>
                <h5 className="card-title fs-6 fw-normal mb-2">
                  {produkt.nazwa}
                </h5>

                <button
                  className="btn btn-outline-secondary w-100 mb-3"
                  type="button"
                  onClick={() => otworzProdukt(produkt.id)}
                >
                  Zobacz szczegóły
                </button>

                <p className="card-text fs-4 fw-bold mb-2">
                  {produkt.cena.toLocaleString('pl-PL', {
                    style: 'currency',
                    currency: 'PLN',
                  })}
                </p>

                <p className="text-secondary small mb-3">
                  Darmowa dostawa
                </p>

                <button
                  className="btn btn-warning w-100 mt-auto"
                  type="button"
                  onClick={() => dodajDoKoszyka(produkt)}
                >
                  Dodaj do koszyka
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}

export default ProductGrid;