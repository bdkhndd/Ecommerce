import express from 'express';
import Order from '../models/Order.js';

const router = express.Router();

router.post('/', async (req, res) => {
  try {
    const { orderItems, shippingAddress, paymentMethod, totalPrice } = req.body;

    if (orderItems && orderItems.length === 0) {
      return res.status(400).json({ message: 'Захиалга хоосон байна' });
    }

    const order = new Order({
      orderItems,
      shippingAddress,
      paymentMethod,
      totalPrice, // Энд ирж буй тоо (250000) баазын форматтай таарах ёстой
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Захиалга хадгалахад алдаа гарлаа', error: error.message });
  }
});

router.get('/', async (req, res) => {
  try {
    const orders = await Order.find({}); // Бүх захиалгыг баазаас татах
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

//admin 
// Захиалгыг хүргэгдсэн төлөвт шилжүүлэх
// backend/routes/orderRoutes.js
router.put('/:id/deliver', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);
    
    if (order) {
      order.isDelivered = true;
      order.deliveredAt = Date.now();

      // Үлдэгдэл хасах логик
      for (const item of order.orderItems) {
        const product = await Product.findById(item.product);
        if (product) {
           // Хэрэв захиалга дотор хэмжээ зааж өгсөн байвал тухайн хэмжээнээс хасах
           const sizeIndex = product.sizes.findIndex(s => s.size === item.size);
           if (sizeIndex !== -1) {
             product.sizes[sizeIndex].countInStock -= item.qty;
           } else {
             // Хэрэв хэмжээ олоогүй бол ерөнхий үлдэгдлээс хасах (optional)
             product.countInStock -= item.qty;
           }
           await product.save();
        }
      }

      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Захиалга олдсонгүй' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;