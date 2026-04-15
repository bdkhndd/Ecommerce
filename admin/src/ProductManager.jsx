import { useEffect, useState } from 'react';
import axios from 'axios';
import { Package, Plus, Edit2, Trash2, X } from 'lucide-react';

const ProductManager = () => {
  const [products, setProducts] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editMode, setEditMode] = useState(false);
  
  // Формын өгөгдөл хадгалах state
  const [formData, setFormData] = useState({
    _id: '', name: '', price: '', category: 'Бүгд', image: '', countInStock: 0, description: '', sizes: [{ size: 'M', countInStock: 0 }]
  });

  // Бараануудыг татах
  const fetchProducts = async () => {
    const { data } = await axios.get('http://localhost:5000/api/products');
    setProducts(data);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const [uploading, setUploading] = useState(false);

  const uploadFileHandler = async (e) => {
    const file = e.target.files[0];
    const formDataObj = new FormData();
    formDataObj.append('image', file);
    setUploading(true);

    try {
      const config = { headers: { 'Content-Type': 'multipart/form-data' } };
      const { data } = await axios.post('http://localhost:5000/api/upload', formDataObj, config);
      
      setFormData({ ...formData, image: data });
      setUploading(false);
    } catch (error) {
      console.error(error);
      alert('Зураг оруулахад алдаа гарлаа');
      setUploading(false);
    }
  };

  // Форм нээх (Нэмэх эсвэл Засах)
  const openModal = (product = null) => {
    if (product) {
      setEditMode(true);
      // Хуучин бараанд sizes байхгүй бол default утга өгөх хамгаалалт
      setFormData({
        ...product,
        sizes: product.sizes || [{ size: 'M', countInStock: 0 }] 
      });
    } else {
      setEditMode(false);
      setFormData({ 
        _id: '', name: '', price: '', category: 'Эрэгтэй хувцас', 
        image: '', description: '', 
        sizes: [{ size: 'M', countInStock: 0 }] 
      });
    }
    setIsModalOpen(true);
  };

  // Хадгалах (Нэмэх & Засах логик)
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editMode) {
        await axios.put(`http://localhost:5000/api/products/${formData._id}`, formData);
        alert('Амжилттай засагдлаа!');
      } else {
        await axios.post('http://localhost:5000/api/products', formData);
        alert('Шинэ бараа нэмэгдлээ!');
      }
      setIsModalOpen(false);
      fetchProducts(); // Жагсаалтыг шинэчлэх
    } catch (error) {
      alert('Алдаа гарлаа: ' + error.message);
    }
  };

  // Устгах функц
  const deleteHandler = async (id) => {
    if (window.confirm('Энэ барааг үнэхээр устгах уу?')) {
      try {
        await axios.delete(`http://localhost:5000/api/products/${id}`);
        fetchProducts();
      } catch (error) {
        alert('Устгахад алдаа гарлаа');
      }
    }
  };

  const handleSizeChange = (index, field, value) => {
  const newSizes = [...formData.sizes];
  newSizes[index][field] = value;
  setFormData({ ...formData, sizes: newSizes });
};

const addSizeField = () => {
  setFormData({ ...formData, sizes: [...formData.sizes, { size: '', countInStock: 0 }] });
};

  return (
    <div className="p-8">
      {/* Толгойн хэсэг */}
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-2xl font-black uppercase italic tracking-tighter text-slate-800 flex items-center gap-3">
          <Package className="text-blue-600" /> Барааны жагсаалт
        </h2>
        <button 
          onClick={() => openModal()}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-blue-200 active:scale-95"
        >
          <Plus size={20} /> Шинэ бараа
        </button>
      </div>

      {/* Барааны хүснэгт */}
      <div className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 text-xs uppercase font-bold text-slate-400 tracking-widest">
            <tr>
              <th className="px-6 py-4">Зураг</th>
              <th className="px-6 py-4">Нэр</th>
              <th className="px-6 py-4">Үнэ</th>
              <th className="px-6 py-4">Ангилал</th>
              <th className="px-6 py-4 text-center">Үйлдэл</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {products.map((product) => (
              <tr key={product._id} className="hover:bg-slate-50">
                <td className="px-6 py-4">
                  <img src={product.imageUrl} alt={product.name} className="w-12 h-12 rounded-lg object-cover bg-slate-100" />
                </td>
                <td className="px-6 py-4 font-bold text-slate-800">{product.name}</td>
                <td className="px-6 py-4 text-blue-600 font-black">{product.price}</td>
                <td className="px-6 py-4 text-slate-500">{product.category}</td>
                <td className="px-6 py-4">
                  <div className="flex justify-center gap-3">
                    <button onClick={() => openModal(product)} className="p-2 bg-indigo-50 text-indigo-600 rounded-xl hover:bg-indigo-600 hover:text-white transition-colors">
                      <Edit2 size={16} />
                    </button>
                    <button onClick={() => deleteHandler(product._id)} className="p-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-600 hover:text-white transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Шинэ бараа нэмэх / Засах Popup (Modal) */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center z-50">
          <div className="bg-white p-8 rounded-[32px] w-full max-w-lg shadow-2xl relative">
            <button onClick={() => setIsModalOpen(false)} className="absolute top-6 right-6 text-slate-400 hover:text-red-500 bg-slate-100 p-2 rounded-full transition-colors">
              <X size={20} />
            </button>
            
            <h3 className="text-2xl font-black mb-6 italic uppercase text-slate-800">
              {editMode ? 'Бараа засах' : 'Шинэ бараа'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Барааны нэр</label>
                <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Үнэ (текстээр)</label>
                  <input type="text" value={formData.price} onChange={(e) => setFormData({...formData, price: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="250.000₮" required />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Ангилал</label>
                  <select value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                    <option value="Эрэгтэй хувцас">Эрэгтэй хувцас</option>
                    <option value="Эмэгтэй хувцас">Эмэгтэй хувцас</option>
                    <option value="Гадуур хувцас">Гадуур хувцас</option>
                    <option value="Гутал">Гутал</option>
                    <option value="Цүнх">Цүнх</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-2">Барааны зураг оруулах</label>
                <div className="flex items-center gap-4">
                    {formData.image && (
                    <img src={`http://localhost:5000${formData.image}`} alt="Preview" className="w-16 h-16 object-cover rounded-xl border border-slate-200" />
                    )}
                    
                    <div className="flex-1">
                    <input 
                        type="file" 
                        onChange={uploadFileHandler} 
                        className="w-full text-sm text-slate-500 file:mr-4 file:py-3 file:px-4 file:rounded-xl file:border-0 file:text-sm file:font-bold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 transition-all cursor-pointer border border-slate-200 rounded-2xl bg-slate-50"
                    />
                    {uploading && <p className="text-xs text-blue-600 font-bold mt-2 animate-pulse">Зургийг хуулж байна... Түр хүлээнэ үү</p>}
                    </div>
                </div>
                </div>

            <div className="col-span-2 bg-slate-100 p-4 rounded-2xl mb-4">
                <label className="block text-xs font-bold text-slate-500 uppercase mb-3">Хэмжээ болон Үлдэгдэл</label>
                {formData.sizes?.map((s, index) => (
                    <div key={index} className="flex gap-3 mb-3">
                    <input 
                        type="text" 
                        placeholder="Хэмжээ (S, M, L...)" 
                        value={s.size} 
                        onChange={(e) => handleSizeChange(index, 'size', e.target.value)} 
                        className="w-1/2 bg-white border border-slate-200 p-3 rounded-xl font-bold focus:ring-2 focus:ring-blue-100 outline-none" 
                        required 
                    />
                    <input 
                        type="number" 
                        placeholder="Тоо ширхэг" 
                        value={s.countInStock} 
                        onChange={(e) => handleSizeChange(index, 'countInStock', Number(e.target.value))} 
                        className="w-1/2 bg-white border border-slate-200 p-3 rounded-xl font-bold focus:ring-2 focus:ring-blue-100 outline-none" 
                        required 
                    />
                    </div>
                ))}
                <button type="button" onClick={addSizeField} className="text-blue-600 text-sm font-black hover:underline mt-1">
                    + Шинэ хэмжээ нэмэх
                </button>
                </div>

            <div>
            <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Барааны тайлбар</label>
            <textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} className="w-full bg-slate-50 border border-slate-200 p-4 rounded-2xl font-bold text-slate-700 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100" placeholder="Барааны талаарх дэлгэрэнгүй мэдээлэл..." rows="3" required></textarea>
            </div>
              
              <button type="submit" className="w-full bg-slate-900 text-white font-bold uppercase tracking-widest py-4 rounded-2xl mt-4 hover:bg-blue-600 transition-colors">
                Хадгалах
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProductManager;