import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, Wallet, Banknote } from 'lucide-react';

const PaymentScreen = () => {
  const [paymentMethod, setPaymentMethod] = useState('QPay');
  const navigate = useNavigate();

  const submitHandler = (e) => {
    e.preventDefault();
    localStorage.setItem('paymentMethod', paymentMethod);
    navigate('/placeorder'); // Эцсийн захиалга баталгаажуулах хуудас
  };

  return (
    <div className="container mx-auto px-4 py-16 max-w-xl">
      <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
        <h1 className="text-2xl font-black mb-8 border-b pb-4 uppercase">Төлбөрийн хэлбэр</h1>
        
        <form onSubmit={submitHandler} className="space-y-4">
          <div 
            onClick={() => setPaymentMethod('QPay')}
            className={`p-5 rounded-2xl border-2 cursor-pointer transition flex items-center justify-between ${paymentMethod === 'QPay' ? 'border-blue-600 bg-blue-50' : 'border-gray-100'}`}
          >
            <div className="flex items-center gap-4">
              <div className="bg-red-500 p-2 rounded-lg text-white font-bold">Q</div>
              <span className="font-bold text-gray-800">QPay / Банкны апп</span>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'QPay' ? 'border-blue-600' : 'border-gray-300'}`}>
              {paymentMethod === 'QPay' && <div className="w-3 h-3 bg-blue-600 rounded-full"></div>}
            </div>
          </div>

          <div 
            onClick={() => setPaymentMethod('Transfer')}
            className={`p-5 rounded-2xl border-2 cursor-pointer transition flex items-center justify-between ${paymentMethod === 'Transfer' ? 'border-blue-600 bg-blue-50' : 'border-gray-100'}`}
          >
            <div className="flex items-center gap-4">
              <Banknote className="text-green-600" />
              <span className="font-bold text-gray-800">Дансаар шилжүүлэх</span>
            </div>
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${paymentMethod === 'Transfer' ? 'border-blue-600' : 'border-gray-300'}`}>
              {paymentMethod === 'Transfer' && <div className="w-3 h-3 bg-blue-600 rounded-full"></div>}
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-600 text-white py-5 rounded-2xl font-black mt-6 hover:bg-blue-700 transition">
            Үргэлжлүүлэх
          </button>
        </form>
      </div>
    </div>
  );
};

export default PaymentScreen;