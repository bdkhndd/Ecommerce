import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, User, Store, Search } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

  
const Header = () => {
 const { cartItems } = useCart(); // Sagsan dahi baraanuudiig avah

  // Sagsan dahi niit baraanii toog tootsooloh
  const totalItems = cartItems.reduce((acc, item) => acc + item.qty, 0);

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <nav className="container mx-auto px-4 md:px-6 py-4 flex justify-between items-center">
        
        {/* Logo хэсэг */}
        <Link to="/" className="flex items-center gap-2 text-2xl font-extrabold text-blue-600">
          <Store size={28} />
          <span className="tracking-tight text-gray-800">MINI SHOP</span>
        </Link>

        {/* Хайлтын хэсэг (Search) */}
        <div className="hidden md:flex flex-1 max-w-md mx-10 relative">
          <input 
            type="text" 
            placeholder="Бараа хайх..." 
            className="w-full bg-gray-100 border border-transparent rounded-full px-5 py-2 pl-12 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all"
          />
          <Search className="absolute left-4 top-2.5 text-gray-400" size={18} />
        </div>

        {/* Цэсний холбоосууд */}
        <div className="flex items-center gap-4 md:gap-8 text-gray-600 font-medium">
          <Link to="/cart" className="flex items-center gap-1.5 hover:text-blue-600">
      <div className="relative">
        <ShoppingCart size={22} />
        {/* '0' gesen sabit toonii orond {totalItems}-iig ashiglana */}
        {totalItems > 0 && (
          <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-[10px] font-bold rounded-full h-4 w-4 flex items-center justify-center">
            {totalItems}
          </span>
        )}
      </div>
      <span className="hidden sm:inline">Сагс</span>
    </Link>
          
          <Link to="/login" className="flex items-center gap-1.5 hover:text-blue-600 transition">
            <User size={22} />
            <span className="hidden sm:inline">Нэвтрэх</span>
          </Link>
        </div>
      </nav>
    </header>
  );
};

// Энэ мөр байхгүй бол "SyntaxError: does not provide an export named 'default'" гэсэн алдаа гардаг
export default Header;