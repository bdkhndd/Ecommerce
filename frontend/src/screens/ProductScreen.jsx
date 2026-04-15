import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ShoppingCart, ArrowLeft, Check, AlertCircle } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx'; // Хамгийн дээд талд үүнийг нэмээрэй

const ProductScreen = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [product, setProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState(''); // Сонгосон хэмжээг хадгалах
  const [qty, setQty] = useState(1); // Тоо ширхэг
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();
  

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
        setProduct(data);
        
        // Барааг ачаалмагц хамгийн эхний үлдэгдэлтэй байгаа хэмжээг автоматаар сонгох
        if (data.sizes && data.sizes.length > 0) {
          const availableSize = data.sizes.find(s => s.countInStock > 0);
          if (availableSize) setSelectedSize(availableSize.size);
        }
        setLoading(false);
      } catch (error) {
        console.error("Барааг татахад алдаа гарлаа");
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const addToCartHandler = () => {
    if (!selectedSize) {
      alert('Уучлаарай, та хэмжээгээ сонгоно уу!');
      return;
    }

    const itemToCart = {
      ...product,
      size: selectedSize 
    };
    addToCart(itemToCart, qty); // Context руу амжилттай хадгална
    navigate('/cart'); // Алдаа заахгүйгээр шууд Сагсны хуудас руу шилжинэ
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center text-blue-600 font-bold italic uppercase tracking-widest">Ачаалж байна...</div>;
  if (!product) return <div className="min-h-screen flex items-center justify-center text-red-500 font-bold">Бараа олдсонгүй</div>;

  // Одоо сонгогдсон байгаа хэмжээний үлдэгдлийг олох
  const currentSizeObj = product.sizes?.find(s => s.size === selectedSize);
  const maxQty = currentSizeObj ? currentSizeObj.countInStock : 0;
  const isOutOfStock = maxQty === 0;

  let imagePath = product.image || product.imageUrl;
  if (imagePath && imagePath.startsWith('/uploads')) {
    imagePath = `http://localhost:5000${imagePath}`;
  }

  return (
    <div className="bg-slate-50 min-h-screen py-10 font-sans">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Буцах товч */}
        <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-bold uppercase tracking-widest text-xs mb-8 transition-colors">
          <ArrowLeft size={16} /> Буцах
        </button>

        <div className="bg-white rounded-[40px] shadow-sm border border-slate-200 overflow-hidden flex flex-col md:flex-row">
          
          {/* Зураг хэсэг */}
          <div className="md:w-1/2 bg-slate-100 p-10 flex items-center justify-center relative">
            <img 
              // Зургийн замын урд нь Backend-ийн хаягийг (http://localhost:5000) залгаж өгөх
              src={`http://localhost:5000${product.image}`} 
              alt={product.name} 
              className="..."
              // Оруулгагч (зураг ачаалахгүй бол)
              onError={(e) => {
                e.target.onerror = null; 
                e.target.src = "https://via.placeholder.com/400?text=Зураг+ачаалсангүй"; 
              }}
            />
          </div>

          {/* Мэдээллийн хэсэг */}
          <div className="md:w-1/2 p-10 md:p-14 flex flex-col justify-center">
            <div className="mb-2">
              <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
                {product.category}
              </span>
            </div>
            
            <h1 className="text-4xl font-black text-slate-900 uppercase italic tracking-tighter mb-4">
              {product.name}
            </h1>
            
            <p className="text-3xl font-black text-blue-600 mb-6">
              {product.price}
            </p>

            <p className="text-slate-500 leading-relaxed mb-8">
              {product.description}
            </p>

            {/* ХЭМЖЭЭ СОНГОХ ХЭСЭГ */}
            <div className="mb-8">
              <div className="flex justify-between items-end mb-3">
                <h3 className="text-sm font-bold text-slate-800 uppercase tracking-widest">Хэмжээ сонгох</h3>
                {selectedSize && (
                  <span className={`text-xs font-bold ${maxQty > 0 ? 'text-emerald-500' : 'text-red-500'}`}>
                    {maxQty > 0 ? `Үлдэгдэл: ${maxQty}ш` : 'Дууссан'}
                  </span>
                )}
              </div>
              
              <div className="flex flex-wrap gap-3">
                {product.sizes?.map((s) => (
                  <button
                    key={s.size}
                    disabled={s.countInStock === 0}
                    onClick={() => {
                      setSelectedSize(s.size);
                      setQty(1); // Хэмжээ солиход тоог 1 болгож шинэчлэх
                    }}
                    className={`
                      relative px-6 py-3 rounded-2xl font-black uppercase tracking-widest text-sm transition-all duration-300
                      ${s.countInStock === 0 
                        ? 'bg-slate-100 text-slate-300 cursor-not-allowed border-2 border-transparent line-through' 
                        : selectedSize === s.size 
                          ? 'bg-blue-600 text-white border-2 border-blue-600 shadow-lg shadow-blue-200 scale-105' 
                          : 'bg-white text-slate-600 border-2 border-slate-200 hover:border-blue-300 hover:text-blue-600'}
                    `}
                  >
                    {s.size}
                    {selectedSize === s.size && s.countInStock > 0 && (
                      <div className="absolute -top-2 -right-2 bg-emerald-500 text-white p-1 rounded-full border-2 border-white">
                        <Check size={12} strokeWidth={4} />
                      </div>
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Үйлдэл хэсэг (Тоо ширхэг & Сагсанд хийх) */}
            <div className="flex gap-4 mt-auto">
              {/* Тоо ширхэг тохируулах */}
              <div className="flex items-center bg-slate-50 border border-slate-200 rounded-2xl p-2">
                <button 
                  disabled={qty <= 1 || isOutOfStock}
                  onClick={() => setQty(qty - 1)}
                  className="w-10 h-10 rounded-xl bg-white text-slate-600 font-bold shadow-sm hover:text-blue-600 disabled:opacity-50"
                >-</button>
                <span className="w-12 text-center font-black text-slate-800">{qty}</span>
                <button 
                  disabled={qty >= maxQty || isOutOfStock}
                  onClick={() => setQty(qty + 1)}
                  className="w-10 h-10 rounded-xl bg-white text-slate-600 font-bold shadow-sm hover:text-blue-600 disabled:opacity-50"
                >+</button>
              </div>

              {/* Сагсанд хийх товч */}
              <button 
                onClick={addToCartHandler}
                disabled={isOutOfStock || !selectedSize}
                className={`
                  flex-1 flex items-center justify-center gap-3 py-4 rounded-2xl font-bold uppercase tracking-widest transition-all
                  ${isOutOfStock || !selectedSize
                    ? 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    : 'bg-slate-900 text-white hover:bg-blue-600 shadow-xl shadow-slate-200 active:scale-95'}
                `}
              >
                {isOutOfStock ? (
                  <><AlertCircle size={20} /> Дууссан</>
                ) : (
                  <><ShoppingCart size={20} /> Сагсанд нэмэх</>
                )}
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductScreen;