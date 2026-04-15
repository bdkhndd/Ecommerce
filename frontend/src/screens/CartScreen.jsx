import { useState } from 'react'; // useState-ийг заавал импортлох хэрэгтэй
import { useCart } from '../context/CartContext.jsx';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, ArrowLeft, ShoppingBag } from 'lucide-react';

const CartScreen = () => {
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  // Сонгогдсон барааны ID-нуудыг хадгалах State
  const [selectedItems, setSelectedItems] = useState([]);

  // Сонгох эсвэл болих функц
  const toggleSelect = (id) => {
    if (selectedItems.includes(id)) {
      setSelectedItems(selectedItems.filter((itemId) => itemId !== id));
    } else {
      setSelectedItems([...selectedItems, id]);
    }
  };

  // Бүх барааг нэг дор сонгох функц
  const toggleSelectAll = () => {
    if (selectedItems.length === cartItems.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(cartItems.map((item) => item._id));
    }
  };

  // Зөвхөн сонгогдсон бараануудын нийт дүнг бодох
  const totalPrice = cartItems
    .filter((item) => selectedItems.includes(item._id))
    .reduce((acc, item) => {
      const priceString = String(item.price || '0');
      const priceAsNumber = Number(priceString.replace(/[^0-9]/g, ''));
      return acc + Number(item.qty) * priceAsNumber;
    }, 0);

  const checkoutHandler = () => {
    if (selectedItems.length === 0) {
      alert('Захиалах бараагаа сонгоно уу!');
      return;
    }
    // Сонгогдсон бараануудыг LocalStorage-д түр хадгалах
    const itemsToOrder = cartItems.filter((item) =>
      selectedItems.includes(item._id)
    );
    localStorage.setItem('checkoutItems', JSON.stringify(itemsToOrder));
    navigate('/shipping');
  };

  return (
    <div className="container mx-auto px-4 py-10 max-w-6xl">
      {/* Буцах товч */}
      <Link to="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-8 font-medium transition-colors">
        <ArrowLeft size={18} /> Үргэлжлүүлэн дэлгүүр хэсэх
      </Link>

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3 italic uppercase">
          <ShoppingBag size={32} /> Миний сагс
        </h1>
        {cartItems.length > 0 && (
          <button 
            onClick={toggleSelectAll}
            className="text-sm font-bold text-gray-500 hover:text-blue-600 underline"
          >
            {selectedItems.length === cartItems.length ? 'Бүгдийг болих' : 'Бүгдийг сонгох'}
          </button>
        )}
      </div>

      {cartItems.length === 0 ? (
        <div className="bg-gray-50 border-2 border-dashed border-gray-200 p-16 rounded-[40px] text-center">
          <p className="text-gray-400 text-lg mb-6">Таны сагс одоогоор хоосон байна.</p>
          <Link to="/" className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-100">
            Бараа үзэх
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Барааны жагсаалт */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => {
              
              // 1. ЗУРГИЙН ЗАМЫГ ЗАСАХ ЛОГИК (Үүнийг map дотор нэмнэ)
              let itemImage = item.image || item.imageUrl;
              if (itemImage && itemImage.startsWith('/uploads')) {
                itemImage = `http://localhost:5000${itemImage}`;
              }

              return (
              <div 
                key={`${item._id}-${item.size}`} // ID болон Хэмжээгээр нь ялгах
                className={`flex items-center gap-6 bg-white p-5 rounded-[30px] shadow-sm border-2 transition-all ${selectedItems.includes(item._id) ? 'border-blue-500 bg-blue-50/20' : 'border-gray-100'}`}
              >
                {/* Checkbox */}
                <input 
                  type="checkbox" 
                  checked={selectedItems.includes(item._id)}
                  onChange={() => toggleSelect(item._id)}
                  className="w-6 h-6 rounded-lg accent-blue-600 cursor-pointer"
                />

                <img 
                  src={itemImage} // ЗАСАГДСАН ЗУРГИЙН ЗАМ
                  alt={item.name} 
                  className="w-24 h-24 object-cover rounded-2xl shadow-inner bg-gray-50" 
                  onError={(e) => { e.target.src = "https://via.placeholder.com/100?text=Зураг"; }}
                />

                <div className="flex-grow">
                  <h3 className="font-bold text-xl text-gray-800 line-clamp-1">{item.name}</h3>
                  <p className="text-blue-600 font-extrabold text-lg mt-1">
                    {item.price}
                  </p>
                  
                  <div className="flex items-center gap-2 mt-2">
                     <span className="bg-gray-100 px-3 py-1 rounded-full text-xs font-bold text-gray-500 uppercase">
                       Тоо: {item.qty} ш
                     </span>
                     
                     {/* 2. СОНГОСОН ХЭМЖЭЭГ ХАРУУЛАХ */}
                     {item.size && (
                       <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-xs font-black uppercase tracking-widest border border-blue-100">
                         Хэмжээ: {item.size}
                       </span>
                     )}
                  </div>
                </div>

                <button 
                  onClick={() => removeFromCart(item._id)} 
                  className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-2xl transition-all"
                  title="Устгах"
                >
                  <Trash2 size={22} />
                </button>
              </div>
            )})}
          </div>

          {/* Төлбөр тооцооны хэсэг */}
          <div className="bg-white p-8 rounded-[40px] shadow-xl border border-gray-50 h-fit sticky top-10">
            <h2 className="text-xl font-bold mb-6 text-gray-800 border-b pb-4">Захиалгын мэдээлэл</h2>
            
            <div className="space-y-4 mb-8">
              <div className="flex justify-between text-gray-500">
                <span>Сонгосон бараа:</span>
                <span className="font-bold text-gray-800">{selectedItems.length} ш</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Хүргэлт:</span>
                <span className="text-green-500 font-bold uppercase text-xs">Үнэгүй</span>
              </div>
              <hr className="border-gray-50" />
              <div className="flex justify-between items-end">
                <span className="text-gray-800 font-bold">Нийт төлөх:</span>
                <div className="text-right">
                   <p className="text-3xl font-black text-blue-600 tracking-tighter">
                     {totalPrice.toLocaleString()} ₮
                   </p>
                </div>
              </div>
            </div>

            <button 
              onClick={checkoutHandler}
              className="w-full bg-blue-600 text-white py-5 rounded-[20px] font-black text-lg hover:bg-blue-700 shadow-xl shadow-blue-100 transition-all active:scale-95 uppercase"
            >
              Захиалга өгөх
            </button>
            
            <p className="text-[10px] text-gray-400 text-center mt-4 leading-relaxed">
              Та "Захиалга өгөх" товчийг дарснаар манай үйлчилгээний нөхцөлийг зөвшөөрч буйд тооцогдоно.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartScreen;