
import express from 'express';

import {
  addProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct
} from '../controllers/productController.js';

const router = express.Router();

// Get all products
router.get('/', getProducts);

// Add a new product
router.post('/', addProduct);

// Get single product
router.get('/:id', getProductById);

// Update product
router.put('/:id', updateProduct);

// Delete product
router.delete('/:id', deleteProduct);

export default router;
