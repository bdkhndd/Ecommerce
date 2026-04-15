import mongoose from 'mongoose';

const productSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
    },
    price: {
      type: String,
      required: true,
    },
    countInStock: {
      type: Number,
      required: true,
      default: 0,
    },
    rating: {
      type: Number,
      required: true,
      default: 0,
    },
    numReviews: {
      type: Number,
      required: true,
      default: 0,
    },
    sizes: [
    {
      size: { type: String, required: true }, // Жишээ нь: 'S', 'M', 'L' эсвэл '38', '40'
      countInStock: { type: Number, required: true, default: 0 }
    }
  ],
  },
  {
    timestamps: true, // Энэ нь үүсгэсэн (createdAt) болон шинэчилсэн (updatedAt) цагийг автоматаар бүртгэнэ
  }
);


// models/Product.js
const Product = mongoose.model('Product', productSchema, 'products'); 
// Гурав дахь параметр нь чиний Compass дээр харагдаж буй 'products' гэсэн нэртэй яг таарах ёстой.



export default Product;