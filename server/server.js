import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import connectDB from './config/db.js';
import productRoutes from './routes/productRoutes.js';
const app = express();

app.use(cors());
app.use(express.json());
app.use('/api/products', productRoutes);
app.get('/', (req, res) => {
  res.send('Inventory API is running');
});

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
});