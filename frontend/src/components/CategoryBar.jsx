const CategoryBar = ({ onCategorySelect, activeCategory }) => {
  const categories = ["Бүгд", "Эрэгтэй хувцас", "Эмэгтэй хувцас", "Гадуур хувцас", "Гутал", "Цүнх", "Малгай"];

  return (
    <div className="bg-white border-b sticky top-[64px] z-40 shadow-sm overflow-x-auto no-scrollbar">
      <div className="container mx-auto px-4 flex gap-8 py-4 min-w-max">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onCategorySelect(cat)}
            className={`whitespace-nowrap font-black text-xs uppercase tracking-widest transition-all duration-300 px-4 py-2 rounded-full ${
              activeCategory === cat 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200 scale-105' 
                : 'text-gray-400 hover:text-gray-900 bg-gray-50'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryBar;