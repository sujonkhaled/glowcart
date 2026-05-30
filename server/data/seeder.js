import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/productModel.js';
import products from './products.js';

dotenv.config();

mongoose.connect(process.env.MONGO_URI).then(async () => {
  console.log('Connected to MongoDB...');
  await Product.deleteMany();
  await Product.insertMany(products);
  console.log('✅ Sample products added successfully!');
  process.exit();
}).catch(err => {
  console.log('❌ Error:', err);
  process.exit(1);
});