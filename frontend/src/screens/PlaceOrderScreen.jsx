import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext.jsx';
import axios from 'axios';

const PlaceOrderScreen = () => {
  const { cartItems, removeSelected } = useCart();
  const navigate = useNavigate();

  // 1. LocalStorage-аас өгөгдөл унших
  const checkoutItems = JSON.parse(localStorage.getItem('checkoutItems')) || cartItems;
  const shippingAddress = JSON.parse(localStorage.getItem('shippingAddress')) || {};
  const paymentMethod = localStorage.getItem('paymentMethod') || 'Тодорхойгүй';

  // 2. Нийт үнийг бодох
  const totalPrice = checkoutItems.reduce((acc, item) => {
    const priceString = String(item.price || "0");
    const priceAsNumber = Number(priceString.replace(/[^0-9]/g, '')); 
    return acc + (Number(item.qty) * priceAsNumber);
  }, 0);

  // 3. Захиалга өгөх функц
  const placeOrderHandler = async () => {
    try {
      const orderData = {
        orderItems: checkoutItems.map(item => ({
          name: item.name,
          qty: Number(item.qty),
          imageUrl: item.imageUrl,
          price: item.price,
          product: item._id,
        })),
        shippingAddress,
        paymentMethod,
        totalPrice,
      };

      const { data } = await axios.post('http://localhost:5000/api/orders', orderData);
      
      const orderedIds = checkoutItems.map(item => item._id);
      removeSelected(orderedIds);
      localStorage.removeItem('checkoutItems');
      
      alert('Захиалга амжилттай бүртгэгдлээ!');
      navigate('/');
    } catch (err) {
      console.error(err);
      alert('Захиалга өгөхөд алдаа гарлаа: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl">
      <h1 className="text-3xl font-black mb-10 uppercase italic text-gray-800 tracking-tighter">
        Захиалга баталгаажуулах
      </h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-8">
          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold mb-4">Хүргэлтийн хаяг</h2>
            <p className="text-gray-600"><strong>Нэр:</strong> {shippingAddress.name}</p>
            <p className="text-gray-600"><strong>Утас:</strong> {shippingAddress.phone}</p>
            <p className="text-gray-600"><strong>Хаяг:</strong> {shippingAddress.city}, {shippingAddress.address}</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold mb-4">Төлбөрийн хэлбэр</h2>
            <p className="text-gray-700 font-medium"><strong>Арга:</strong> {paymentMethod}</p>
          </div>

          <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
            <h2 className="text-xl font-bold mb-4">Захиалсан бараанууд</h2>
            <div className="divide-y">
              {checkoutItems.map((item, index) => (
                <div key={index} className="flex items-center gap-4 py-4">
                  <img src={item.imageUrl} alt={item.name} className="w-16 h-16 object-cover rounded-xl" />
                  <div className="flex-grow">
                    <Link to={`/product/${item._id}`} className="font-bold hover:text-blue-600">{item.name}</Link>
                    <p className="text-sm text-gray-500">{item.qty} x {item.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gray-900 text-white p-8 rounded-[40px] shadow-2xl h-fit sticky top-10">
          <h2 className="text-2xl font-black mb-6 italic uppercase">Төлбөрийн товчоо</h2>
          <div className="space-y-4 mb-8">
            <div className="flex justify-between border-b border-gray-700 pb-4">
              <span>Нийт үнэ:</span>
              <span className="font-bold">{totalPrice.toLocaleString()} ₮</span>
            </div>
            <div className="flex justify-between text-2xl pt-2 font-black text-blue-400">
              <span>НИЙТ:</span>
              <span>{totalPrice.toLocaleString()} ₮</span>
            </div>
          </div>
          <button 
            onClick={placeOrderHandler}
            className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-500 transition-all uppercase"
          >
            Захиалга өгөх
          </button>
        </div>
      </div>
    </div>
  );
}; // Энэ хаалт дутуу байсан байх магадлалтай

export default PlaceOrderScreen;