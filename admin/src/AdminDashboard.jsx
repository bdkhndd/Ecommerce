import { useEffect, useState } from 'react';
import axios from 'axios';
import { LayoutDashboard, Package, Clock, CheckCircle, User, Truck } from 'lucide-react';

const AdminDashboard = () => {
  const [orders, setOrders] = useState([]);

  const fetchOrders = async () => {
    try {
      const { data } = await axios.get('http://localhost:5000/api/orders');
      setOrders(data);
    } catch (error) {
      console.error("Өгөгдөл татахад алдаа гарлаа:", error);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const updateStatus = async (id) => {
    if (window.confirm('Энэ захиалгыг хүргэгдсэн төлөвт шилжүүлэх үү?')) {
      try {
        await axios.put(`http://localhost:5000/api/orders/${id}/deliver`);
        fetchOrders();
      } catch (err) {
        alert('Алдаа гарлаа: ' + (err.response?.data?.message || err.message));
      }
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 w-full">
      {/* 1. Header / Navbar */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-2.5 rounded-xl shadow-lg shadow-blue-200">
              <LayoutDashboard className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-black tracking-tight text-slate-900 uppercase">
              Удирдлагын <span className="text-blue-600">Самбар</span>
            </h1>
          </div>
          <div className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-4 py-2 rounded-full border border-emerald-100">
            <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse"></div>
            <span className="text-sm font-bold tracking-widest uppercase">Систем хэвийн</span>
          </div>
        </div>
      </nav>

      {/* 2. Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-10 w-full">
        
        {/* Статистик Картууд */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
            <div>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-1">Нийт захиалга</p>
              <h3 className="text-4xl font-black text-slate-800">{orders.length}</h3>
            </div>
            <div className="bg-blue-50 text-blue-600 p-4 rounded-2xl">
              <Package size={32} />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
            <div>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-1">Хүлээгдэж буй</p>
              <h3 className="text-4xl font-black text-orange-500">
                {orders.filter(o => o.isDelivered === false).length}
              </h3>
            </div>
            <div className="bg-orange-50 text-orange-500 p-4 rounded-2xl">
              <Clock size={32} />
            </div>
          </div>

          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-sm hover:shadow-md transition-shadow flex items-center justify-between">
            <div>
              <p className="text-slate-400 font-bold text-xs uppercase tracking-widest mb-1">Хүргэгдсэн</p>
              <h3 className="text-4xl font-black text-emerald-500">
                {orders.filter(o => o.isDelivered === true).length}
              </h3>
            </div>
            <div className="bg-emerald-50 text-emerald-500 p-4 rounded-2xl">
              <CheckCircle size={32} />
            </div>
          </div>
        </div>

        {/* Хүснэгт хэсэг */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
          <div className="px-8 py-6 border-b border-slate-100 bg-white">
            <h2 className="text-lg font-black uppercase tracking-tight text-slate-800">Сүүлийн захиалгууд</h2>
          </div>
          
          <div className="overflow-x-auto w-full">
            <table className="w-full text-left whitespace-nowrap">
              <thead className="bg-slate-50">
                <tr className="text-xs font-bold uppercase tracking-widest text-slate-400">
                  <th className="px-8 py-5">Захиалагч</th>
                  <th className="px-8 py-5">Огноо</th>
                  <th className="px-8 py-5">Нийт дүн</th>
                  <th className="px-8 py-5 text-center">Төлөв</th>
                  <th className="px-8 py-5 text-right">Үйлдэл</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {orders.map((order) => (
                  <tr key={order._id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-full flex items-center justify-center">
                          <User size={18} />
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{order.shippingAddress.name}</p>
                          <p className="text-[11px] font-mono text-slate-400">ID: {order._id.slice(-6)}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-sm font-medium text-slate-500">
                      {new Date(order.createdAt).toLocaleDateString('mn-MN')}
                    </td>
                    <td className="px-8 py-5 font-black text-blue-600 text-lg">
                      {order.totalPrice.toLocaleString()} ₮
                    </td>
                    <td className="px-8 py-5 text-center">
                      {order.isDelivered ? (
                        <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-xs font-black uppercase">
                          <CheckCircle size={12} /> Хүргэгдсэн
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 bg-orange-100 text-orange-700 px-3 py-1 rounded-full text-xs font-black uppercase">
                          <Clock size={12} /> Хүлээгдэж буй
                        </span>
                      )}
                    </td>
                    <td className="px-8 py-5 text-right">
                      {!order.isDelivered ? (
                        <button 
                          onClick={() => updateStatus(order._id)}
                          className="inline-flex items-center gap-2 bg-slate-900 hover:bg-blue-600 text-white px-5 py-2 rounded-xl text-xs font-bold uppercase tracking-wide transition-all shadow-md active:scale-95"
                        >
                          <Truck size={16} /> Хүргэх
                        </button>
                      ) : (
                        <span className="text-slate-300 font-bold text-sm">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;