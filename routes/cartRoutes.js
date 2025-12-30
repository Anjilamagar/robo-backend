import express from 'express'
import { addToCart, getCart, removeFromCart, updateQuantity } from '../controllers/cartcontroller.js'
import { isLoggedIn } from '../middleware/isLoggedIn.js'
// import { addToCart, getCart, removeFromCart, updateQuantity } from '../controllers/cartcontroller.js'


const router=express.Router()

router.get('/getCart', isLoggedIn, getCart)
router.post('/add', isLoggedIn, addToCart)
router.put('/update', isLoggedIn, updateQuantity)
router.delete('/remove', isLoggedIn, removeFromCart)

export default router