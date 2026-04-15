import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import colors from 'colors';
import connectDB from './config/db.js'; 
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import path from 'path'; // Хамгийн дээд талд импортлох хэсэгт нэмнэ
import uploadRoutes from './routes/uploadRoutes.js';



dotenv.config();

// MongoDB-тэй холбогдох
connectDB();

const PORT = process.env.PORT || 5000;
const app = express();


// backend/server.js
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:5174'], // Frontend болон Admin-ийг хоёуланг нь зөвшөөрөх
  credentials: true
}));
app.use(express.json());

app.get('/', (req, res) => {
  res.send('API is running...');
});

app.use('/api/products', productRoutes);


const __dirname = path.resolve(); // Төслийн үндсэн замыг олох
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

app.use('/api/orders', orderRoutes);

app.use('/api/upload', uploadRoutes);

app.listen(
  PORT,
  console.log(
    `Server running in ${process.env.NODE_ENV} mode on port ${PORT}`.yellow.bold
  )
);

