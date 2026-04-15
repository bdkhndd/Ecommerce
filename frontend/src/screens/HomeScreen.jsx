import { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import CategoryBar from '../components/CategoryBar';

const HomeScreen = () => {
  // 1. State-үүдээ зарлах
  const [products, setProducts] = useState([]); // Нийт бараа
  const [filteredProducts, setFilteredProducts] = useState([]); // Шүүгдсэн бараа
  const [activeCategory, setActiveCategory] = useState('Бүгд'); // Идэвхтэй ангилал

  // 2. Өгөгдөл татах
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/products');
        setProducts(data);
        setFilteredProducts(data); // Анх ачаалахад бүх барааг харуулна
      } catch (error) {
        console.error("Бараа татахад алдаа гарлаа:", error);
      }
    };
    fetchProducts();
  }, []);

  // 3. Ангиллаар шүүх функц
  const handleCategorySelect = (category) => {
    setActiveCategory(category);
    if (category === 'Бүгд') {
      setFilteredProducts(products);
    } else {
      const filtered = products.filter((p) => p.category === category);
      setFilteredProducts(filtered);
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Ангиллын цэс */}
      <CategoryBar 
        onCategorySelect={handleCategorySelect} 
        activeCategory={activeCategory} 
      />
      
      <div className="container mx-auto px-4 py-8">
        
        {/* Banner хэсэг - Дипломын ажилд өнгө нэмнэ */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 rounded-[40px] p-10 mb-12 text-white shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <h1 className="text-4xl md:text-5xl font-black mb-4 uppercase italic tracking-tighter">Шинэ коллекц 2026</h1>
            <p className="text-blue-100 text-lg font-medium">Монгол үндэсний хэв маягийг шингээсэн орчин үеийн загварууд.</p>
          </div>
          <div className="absolute right-0 top-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl"></div>
        </div>

        {/* Гарчиг болон тоологч */}
        <div className="flex justify-between items-end mb-8 border-l-8 border-blue-600 pl-6">
          <div>
            <p className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-1">Сонгосон</p>
            <h2 className="text-4xl font-black text-gray-900 uppercase italic tracking-tighter">
              {activeCategory}
            </h2>
          </div>
          <div className="text-right">
            <span className="block text-3xl font-black text-blue-600 leading-none">{filteredProducts.length}</span>
            <span className="text-gray-400 font-bold text-xs uppercase tracking-widest">Бараа олдлоо</span>
          </div>
        </div>

        {/* Барааны Grid - Зөвхөн шүүгдсэн бараануудыг харуулна */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {filteredProducts.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>

        {/* Бараа олдоогүй үеийн харагдац */}
        {filteredProducts.length === 0 && (
          <div className="text-center py-32 bg-white rounded-[40px] shadow-sm border-2 border-dashed border-gray-100 mt-10">
            <div className="bg-gray-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
               <span className="text-4xl">🔍</span>
            </div>
            <p className="text-gray-400 text-xl font-bold uppercase italic">Уучлаарай, энэ ангилалд бараа байхгүй байна.</p>
            <button 
              onClick={() => handleCategorySelect('Бүгд')}
              className="mt-6 text-blue-600 font-bold hover:underline"
            >
              Бүх барааг харах
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default HomeScreen;