import { produkty } from './produkty';

function ProductGrid({ dodajDoKoszyka }) {
  return (
    <main className="container py-4">
      <div className="row g-3">
        {produkty.map((produkt) => (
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
                <h5 className="card-title fs-6 fw-normal mb-2">
                  {produkt.nazwa}
                </h5>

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