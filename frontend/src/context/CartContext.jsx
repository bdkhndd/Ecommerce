import { createContext, useState, useEffect, useContext } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  // LocalStorage-аас өмнөх сагсны өгөгдлийг ачаалах
  const initialCart = JSON.parse(localStorage.getItem('cart')) || [];
  const [cartItems, setCartItems] = useState(initialCart);

  // Сагс өөрчлөгдөх бүрт LocalStorage-д хадгалах
  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cartItems));
  }, [cartItems]);

  const removeSelected = (selectedIds) => {
    // Зөвхөн захиалаагүй (сонгогдоогүй) бараануудыг үлдээх
    const updatedCart = cartItems.filter((item) => !selectedIds.includes(item._id));
    
    setCartItems(updatedCart);
    localStorage.setItem('cart', JSON.stringify(updatedCart));
  };

  // Сагсанд бараа нэмэх функц
  const addToCart = (product, qty) => {
  // Текстээс (250.000₮) зөвхөн тоог нь ялгаж авах логикийг энд нэмнэ
  const priceString = String(product.price || "0");
  const priceAsNumber = Number(priceString.replace(/[^0-9]/g, ''));

  const itemToSave = {
    _id: product._id,
    name: product.name,
    imageUrl: product.imageUrl,
    price: product.price, // Текстээр нь хадгална (250.000₮)
    priceNumeric: priceAsNumber, // Нийт дүн бодоход зориулж тоогоор нь нэмэлтээр хадгална
    countInStock: product.countInStock,
    qty: Number(qty)
  };

  const existItem = cartItems.find((x) => x._id === product._id);

  if (existItem) {
    setCartItems(
      cartItems.map((x) => (x._id === existItem._id ? itemToSave : x))
    );
  } else {
    setCartItems([...cartItems, itemToSave]);
  }
};
  // Сагснаас бараа устгах функц
  const removeFromCart = (id) => {
    setCartItems(cartItems.filter((x) => x._id !== id));
  };

  const clearCart = () => {
    setCartItems([]);
    localStorage.removeItem('cart');
  };

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, clearCart, removeSelected }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);