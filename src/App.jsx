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
    <>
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
        <div className="offcanvas-header">
          <h5 className="offcanvas-title" id="koszykLabel">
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
        </div>
      </div>

      {czyKoszykOtwarty && (
        <div
          className="offcanvas-backdrop fade show"
          onClick={() => setCzyKoszykOtwarty(false)}
        />
      )}
    </>
  );
}

export default App;