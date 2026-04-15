import { Link } from 'react-router-dom';
import { ShoppingCart } from 'lucide-react';

const Product = ({ product }) => {
  // 1. ЗУРГИЙН ЗАМЫГ ЗАСАХ ЛОГИК
  let imagePath = product.image || product.imageUrl;
  if (imagePath && imagePath.startsWith('/uploads')) {
    imagePath = `http://localhost:5000${imagePath}`;
  }

  // 2. ҮЛДЭГДЛИЙГ ЗӨВ ТООЦООЛОХ ЛОГИК (Бүх хэмжээний үлдэгдлийг нэмэх)
  let totalStock = 0;
  if (product.sizes && product.sizes.length > 0) {
    // Хэмжээнүүдийн тоо ширхгийг нийлүүлж бодох
    totalStock = product.sizes.reduce((acc, item) => acc + item.countInStock, 0);
  } else {
    totalStock = product.countInStock || 0;
  }

  const isOutOfStock = totalStock === 0;

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden group hover:shadow-md transition-shadow relative">
      
      {/* Дууссан шошго */}
      {isOutOfStock && (
        <div className="absolute top-4 left-4 z-10 bg-red-500 text-white px-3 py-1 rounded-lg text-xs font-black uppercase tracking-widest">
          Дууссан
        </div>
      )}

      <Link to={`/product/${product._id}`}>
        <div className="h-64 bg-slate-50 relative overflow-hidden flex items-center justify-center p-6">
          <img 
            src={imagePath} // Зассан зургийн замыг энд дуудна
            alt={product.name}
            className={`w-full h-full object-cover rounded-xl transition-transform duration-500 group-hover:scale-105 ${isOutOfStock ? 'opacity-50 grayscale' : ''}`}
            onError={(e) => {
              e.target.onerror = null; 
              e.target.src = "https://via.placeholder.com/300?text=Зураг+байхгүй"; 
            }}
          />
        </div>
      </Link>

      <div className="p-6">
        <div className="flex justify-between items-center mb-2">
          <span className="bg-blue-50 text-blue-600 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">
            {product.category}
          </span>
        </div>
        
        <Link to={`/product/${product._id}`}>
          <h3 className="text-lg font-black text-slate-800 uppercase italic tracking-tighter mb-4 hover:text-blue-600 transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-black text-slate-900">
            {product.price}
          </span>
          <button 
            disabled={isOutOfStock}
            className={`p-3 rounded-xl transition-colors ${isOutOfStock ? 'bg-slate-100 text-slate-400 cursor-not-allowed' : 'bg-slate-900 text-white hover:bg-blue-600'}`}
          >
            <ShoppingCart size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Product;