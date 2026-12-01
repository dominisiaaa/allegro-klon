function ProductDetails({ produkt, wrocDoStronyGlownej, dodajDoKoszyka }) {
  return (
    <main className="container py-4">
      <button
        className="btn btn-outline-secondary mb-4"
        type="button"
        onClick={wrocDoStronyGlownej}
      >
        &larr; Wróć do strony głównej
      </button>

      {!produkt ? (
        <p className="text-secondary">Nie znaleziono takiego produktu.</p>
      ) : (
        <article className="card border-0 rounded-3 shadow-sm">
          <div className="row g-0">
            <div className="col-md-5 p-4 d-flex align-items-center justify-content-center border-bottom border-md-end">
              <img
                src={produkt.zdjecie}
                alt={produkt.nazwa}
                className="img-fluid"
                style={{ maxHeight: '360px', objectFit: 'contain' }}
              />
            </div>

            <div className="col-md-7">
              <div className="card-body p-4 p-lg-5">
                <p className="text-secondary mb-2">{produkt.kategoria}</p>
                <h1 className="h2 mb-3">{produkt.nazwa}</h1>
                <p className="fs-5 text-secondary">{produkt.opis}</p>
                <p className="fs-3 fw-bold my-4">
                  {produkt.cena.toLocaleString('pl-PL', {
                    style: 'currency',
                    currency: 'PLN',
                  })}
                </p>
                <p className="text-secondary">Darmowa dostawa</p>
                <button
                  className="btn btn-warning"
                  type="button"
                  onClick={() => dodajDoKoszyka(produkt)}
                >
                  Dodaj do koszyka
                </button>
              </div>
            </div>
          </div>
        </article>
      )}
    </main>
  );
}

export default ProductDetails;
