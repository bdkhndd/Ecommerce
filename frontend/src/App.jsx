import { Routes, Route } from 'react-router-dom';
import HomeScreen from './screens/HomeScreen.jsx';
import ProductScreen from './screens/ProductScreen.jsx';
import Header from './components/Header.jsx';
import CartScreen from './screens/CartScreen.jsx';
import ShippingScreen from './screens/ShippingScreen.jsx';
import PaymentScreen from './screens/PaymentScreen.jsx';
import PlaceOrderScreen from './screens/PlaceOrderScreen';

function App() {
  return (
    <>
      <Header />
      <main className="container mx-auto">
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/product/:id" element={<ProductScreen />} />
          <Route path="/cart" element={<CartScreen />} /> {/* Энэ мөрийг нэм */}
          <Route path="/shipping" element={<ShippingScreen />} /> 
          <Route path="/payment" element={<PaymentScreen />} /> 
          <Route path="/placeorder" element={<PlaceOrderScreen />} /> 
        </Routes>
      </main>
    </>
  );
}

// ... (таны Routes, Route болон бусад кодууд)

export default App; // <--- Энэ мөр заавал байх ёстой!