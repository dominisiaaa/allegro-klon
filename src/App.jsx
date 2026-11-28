import { useState } from 'react';
import Header from './Header';
import ProductGrid from './ProductGrid';

function App() {
  const [koszyk, setKoszyk] = useState([]);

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
      <Header liczbaProduktow={liczbaProduktow} />
      <ProductGrid dodajDoKoszyka={dodajDoKoszyka} />
    </>
  );
}

export default App;