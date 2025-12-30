// // const express = require('express');
// import express from 'express'

// // const cartController = require('../controllers/cartController);
// import { addCartItem, updateItemQuantity, checkout, clearAllSelections, clearCart, getAllCartItems, getCartItemById, removeCartItem, removeSelectedItems, selectAllItems, toggleItemSelection } from "../controllers/cartcontroller.js"

// // const router = express.Router();
// const router = express.Router()
// // Get all cart items
// router.get('/', getAllCartItems);

// // Get single cart item
// router.get('/:id',getCartItemById);

// // Add new item to cart
// router.post('/', addCartItem);

// // Update item quantity
// router.put('/:id/quantity', updateItemQuantity);

// // Toggle item selection
// router.put('/:id/select', toggleItemSelection);

// // Select all items
// router.put('/select-all',selectAllItems);

// // Clear all selections
// router.put('/clear-selections',clearAllSelections);

// // Remove single item
// router.delete('/:id', removeCartItem);

// // Remove selected items
// router.delete('/selected',removeSelectedItems);

// // Clear entire cart
// router.delete('/', clearCart);

// // Checkout
// router.post('/checkout', checkout);

// // module.exports = router;

// export default router


import express from 'express'
import { addToCart, getCart, removeFromCart, updateQuantity } from '../controllers/cartcontroller.js'
// import { addToCart, getCart, removeFromCart, updateQuantity } from '../controllers/cartcontroller.js'


const router=express.Router()

router.get('/getCart',getCart)
router.post('/add',addToCart)
router.put('/update',updateQuantity)
router.delete('/remove',removeFromCart)

export default router