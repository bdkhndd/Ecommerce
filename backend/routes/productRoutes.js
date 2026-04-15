import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// 1. Бүх барааг авах (Read All)
router.get('/', async (req, res) => {
  try {
    const products = await Product.find({});
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 2. Нэг барааг ID-аар авах (Read One)
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (product) {
      res.json(product);
    } else {
      res.status(404).json({ message: 'Бараа олдсонгүй' });
    }
  } catch (error) {
    res.status(500).json({ message: 'ID формат буруу байна' });
  }
});
// 3. Шинэ бараа НЭМЭХ (Create - POST)
// 3. Шинэ бараа НЭМЭХ (Create - POST)
router.post('/', async (req, res) => {
  try {
    // Фронтендээс ирж буй sizes (хэмжээ) болон image (зураг)-ийг хүлээж авах
    const { name, price, category, image, countInStock, description, sizes } = req.body;
    
    const product = new Product({
      name: name || 'Шинэ бараа',
      price: price || '0₮',
      category: category || 'Бүгд',
      image: image || '/images/sample.png',
      countInStock: countInStock || 0,
      description: description || 'Барааны дэлгэрэнгүй мэдээлэл байхгүй байна.',
      sizes: sizes || [] // <--- Хэмжээг бааз руу хадгалах хэсэг (Шинээр нэмэгдсэн)
    });

    const createdProduct = await product.save();
    res.status(201).json(createdProduct);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 4. Бараа ЗАСАХ (Update - PUT)
router.put('/:id', async (req, res) => {
  try {
    // Энд мөн адил sizes болон image-ийг задлаж авах
    const { name, price, category, image, countInStock, description, sizes } = req.body;
    const product = await Product.findById(req.params.id);

    if (product) {
      product.name = name;
      product.price = price;
      product.category = category;
      product.image = image; // <--- Хуучин imageUrl байсныг image болгож зассан
      product.countInStock = countInStock;
      product.description = description;
      product.sizes = sizes; // <--- Зассан хэмжээг бааз руу шинэчилж хадгалах

      const updatedProduct = await product.save();
      res.json(updatedProduct);
    } else {
      res.status(404).json({ message: 'Бараа олдсонгүй' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// 5. Бараа УСТГАХ (Delete - DELETE)
router.delete('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);

    if (product) {
      await Product.deleteOne({ _id: product._id });
      res.json({ message: 'Бараа амжилттай устгагдлаа' });
    } else {
      res.status(404).json({ message: 'Бараа олдсонгүй' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;