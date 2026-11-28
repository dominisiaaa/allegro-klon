import { useState } from 'react';
import Header from './Header';
import ProductGrid from './ProductGrid';

function App() {
  const [koszyk, setKoszyk] = useState([]);

  return (
    <>
      <Header />
      <ProductGrid />
    </>
  );
}

export default App;