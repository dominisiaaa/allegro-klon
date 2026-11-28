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

  const liczbaProduktow = koszyk.reduce(
    (suma, produkt) => suma + produkt.ilosc,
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
          <p className="text-secondary">
            Liczba produktów w koszyku: {liczbaProduktow}
          </p>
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