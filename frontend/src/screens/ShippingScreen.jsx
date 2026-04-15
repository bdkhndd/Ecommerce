import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck, MapPin, Phone, User } from 'lucide-react';

const ShippingScreen = () => {
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [phone, setPhone] = useState('');
  const [name, setName] = useState('');

  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    // Хүргэлтийн мэдээллийг түр хадгалах (LocalStorage эсвэл Context)
    const shippingAddress = { name, address, city, phone };
    localStorage.setItem('shippingAddress', JSON.stringify(shippingAddress));
    navigate('/payment'); // Дараагийн алхам руу шилжих
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-2xl">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
        <div className="flex items-center gap-3 mb-8 border-b pb-6">
          <Truck className="text-blue-600" size={32} />
          <h1 className="text-3xl font-black text-gray-900 uppercase">Хүргэлтийн мэдээлэл</h1>
        </div>

        <form onSubmit={submitHandler} className="space-y-6">
          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
              <User size={16} /> Хүлээн авагчийн нэр
            </label>
            <input
              type="text"
              required
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition"
              placeholder="Таны нэр"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
              <MapPin size={16} /> Хаяг
            </label>
            <input
              type="text"
              required
              className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition"
              placeholder="Дүүрэг, хороо, байр, тоот"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Хот/Аймаг</label>
              <input
                type="text"
                required
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition"
                value={city}
                onChange={(e) => setCity(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2 flex items-center gap-2">
                <Phone size={16} /> Утасны дугаар
              </label>
              <input
                type="text"
                required
                className="w-full px-5 py-4 rounded-2xl bg-gray-50 border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none transition"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black text-lg hover:bg-blue-700 shadow-lg shadow-blue-100 transition active:scale-95"
          >
            Төлбөрийн хэсэг рүү шилжих
          </button>
        </form>
      </div>
    </div>
  );
};

export default ShippingScreen;