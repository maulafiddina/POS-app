import { CartProvider } from './context/CartContext';
import { PosPage } from './pages/PosPage';

function App() {
  return (
    <CartProvider>
      <PosPage />
    </CartProvider>
  );
}

export default App;
