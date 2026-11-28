import { useState } from 'react';
import Header from './Header';
import ProductGrid from './ProductGrid';

function App() {
  const [koszyk, setKoszyk] = useState([]);
  const [czyKoszykOtwarty, setCzyKoszykOtwarty] = useState(false);

  function dodajDoKoszyka(produkt) {
    setKoszyk((poprzedniKoszyk) => {
      const istnieje = poprzedniKoszyk.find(
        (element) => element.id === produkt.id
      );

      if (istnieje) {
        return poprzedniKoszyk.map((element) =>
          element.id === produkt.id
            ? { ...element, ilosc: element.ilosc + 1 }
            : element
        );
      }

      return [...poprzedniKoszyk, { ...produkt, ilosc: 1 }];
    });
  }

  function usunZKoszyka(id) {
    setKoszyk((poprzedniKoszyk) =>
      poprzedniKoszyk.filter((produkt) => produkt.id !== id)
    );
  }

  const liczbaProduktow = koszyk.reduce(
    (suma, produkt) => suma + produkt.ilosc,
    0
  );

  const sumaKoszyka = koszyk.reduce(
    (suma, produkt) => suma + produkt.cena * produkt.ilosc,
    0
  );

  return (
    <div className="bg-light min-vh-100">
      <Header
        liczbaProduktow={liczbaProduktow}
        otworzKoszyk={() => setCzyKoszykOtwarty(true)}
      />

      <ProductGrid dodajDoKoszyka={dodajDoKoszyka} />

      <div
        className={`offcanvas offcanvas-end ${czyKoszykOtwarty ? 'show' : ''}`}
        tabIndex="-1"
        style={{
          visibility: czyKoszykOtwarty ? 'visible' : 'hidden',
        }}
        aria-labelledby="koszykLabel"
      >
        <div className="offcanvas-header border-bottom">
          <h5 className="offcanvas-title fw-bold" id="koszykLabel">
            Twój koszyk
          </h5>

          <button
            type="button"
            className="btn-close"
            onClick={() => setCzyKoszykOtwarty(false)}
            aria-label="Zamknij"
          />
        </div>

        <div className="offcanvas-body">
          <div className="offcanvas-body d-flex flex-column">
            {koszyk.length === 0 ? (
              <div className="text-center my-auto py-5">
                <svg
                  width="64"
                  height="64"
                  viewBox="0 0 24 24"
                  fill="none"
                  className="text-secondary mb-3"
                  aria-hidden="true"
                >
                  <path
                    d="M6 6h15l-1.5 9h-12L6 6zm0 0L5 3H2"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="9" cy="20" r="1.4" fill="currentColor" />
                  <circle cx="18" cy="20" r="1.4" fill="currentColor" />
                </svg>

                <h5 className="fw-bold">Twój koszyk jest pusty</h5>

                <p className="text-secondary">
                  Dodaj produkty, które Cię interesują.
                </p>
              </div>
            ) : (
              <>
                {koszyk.map((produkt) => (
                  <div
                    className="d-flex align-items-center gap-3 border-bottom py-3"
                    key={produkt.id}
                  >
                    <img
                      src={produkt.zdjecie}
                      alt={produkt.nazwa}
                      className="img-fluid"
                      style={{
                        width: '80px',
                        height: '80px',
                        objectFit: 'contain',
                      }}
                    />

                    <div className="flex-grow-1">
                      <h6 className="mb-1">{produkt.nazwa}</h6>

                      <p className="text-secondary small mb-1">
                        Ilość: {produkt.ilosc}
                      </p>

                      <strong>
                        {(produkt.cena * produkt.ilosc).toLocaleString('pl-PL', {
                          style: 'currency',
                          currency: 'PLN',
                        })}
                      </strong>

                      <button
                        className="btn btn-sm btn-outline-danger d-block mt-2"
                        type="button"
                        onClick={() => usunZKoszyka(produkt.id)}
                      >
                        Usuń
                      </button>
                    </div>
                  </div>
                ))}

                <div className="border-top pt-3 mt-3">
                  <div className="d-flex justify-content-between align-items-center">
                    <span className="fs-5 fw-bold">Razem:</span>

                    <span className="fs-4 fw-bold">
                      {sumaKoszyka.toLocaleString('pl-PL', {
                        style: 'currency',
                        currency: 'PLN',
                      })}
                    </span>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {czyKoszykOtwarty && (
        <div
          className="offcanvas-backdrop fade show"
          onClick={() => setCzyKoszykOtwarty(false)}
        />
      )}
    </div>
  );
}

export default App;