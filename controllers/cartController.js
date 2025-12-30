// // import router from "../routes/cartRoute.js";
// // import cartModel from '../models/cartModel.js'

// import { Cart } from "../models/cartModel.js";




// // Helper function to calculate cart totals
// const calculateCartTotals = (items) => {
//   const selectedItems = items.filter(item => item.selected);
  
//   const itemCalculations = selectedItems.map(item => {
//     const subtotal = item.price * item.quantity;
//     const discount = subtotal * 0.10;
//     const finalPrice = subtotal - discount;
//     return { ...item, subtotal, discount, finalPrice };
//   });

//   const subtotal = itemCalculations.reduce((sum, item) => sum + item.subtotal, 0);
//   const totalDiscount = itemCalculations.reduce((sum, item) => sum + item.discount, 0);
//   const itemFinalTotal = itemCalculations.reduce((sum, item) => sum + item.finalPrice, 0);
//   const shipping = selectedItems.length > 0 ? (itemFinalTotal > 10000 ? 0 : 150) : 0;
//   const finalTotal = itemFinalTotal + shipping;
//   const totalItems = selectedItems.reduce((sum, item) => sum + item.quantity, 0);

//   return {
//     subtotal,
//     totalDiscount,
//     itemFinalTotal,
//     shipping,
//     finalTotal,
//     totalItems,
//     selectedCount: selectedItems.length
//   };
// };

// // Controller functions

// // Get all cart items
// export const getAllCartItems = async (req, res) => {
//   try {
//     const userId = req.user.id; // Assuming user is authenticated
//     const cart = await Cart.findOne({ userId }).populate('items.productId');
//     if (!cart) {
//       return res.json({
//         success: true,
//         items: [],
//         totals: {
//           subtotal: 0,
//           totalDiscount: 0,
//           itemFinalTotal: 0,
//           shipping: 0,
//           finalTotal: 0,
//           totalItems: 0,
//           selectedCount: 0
//         }
//       });
//     }
//     const items = cart.items.map(item => ({
//       id: item._id,
//       productId: item.productId._id,
//       name: item.productId.name,
//       subtitle: item.productId.subtitle || '',
//       price: item.price,
//       quantity: item.quantity,
//       image: item.productId.image || '',
//       selected: item.selected
//     }));
//     const totals = calculateCartTotals(items);
//     res.json({
//       success: true,
//       items,
//       totals
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching cart items',
//       error: error.message
//     });
//   }
// };

// // Get single cart item by ID
// export const getCartItemById = (req, res) => {
//   try {
//     const id = parseInt(req.params.id);
//     const item = cartItems.find(item => item.id === id);
    
//     if (!item) {
//       return res.status(404).json({
//         success: false,
//         message: 'Item not found'
//       });
//     }
    
//     res.json({
//       success: true,
//       item
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error fetching item',
//       error: error.message
//     });
//   }
// };

// // Add new item to cart
// export const addCartItem = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const { productId, quantity } = req.body;

//     if (!productId || !quantity) {
//       return res.status(400).json({
//         success: false,
//         message: 'Product ID and quantity are required'
//       });
//     }

//     // Find or create cart for user
//     let cart = await Cart.findOne({ userId });
//     if (!cart) {
//       cart = new Cart({ userId, items: [] });
//     }

//     // Check if item already exists in cart
//     const existingItem = cart.items.find(item => item.productId.toString() === productId);
//     if (existingItem) {
//       existingItem.quantity += quantity;
//     } else {
//       // Get product details
//       const Product = (await import('../models/product.js')).default;
//       const product = await Product.findById(productId);
//       if (!product) {
//         return res.status(404).json({
//           success: false,
//           message: 'Product not found'
//         });
//       }

//       cart.items.push({
//         productId,
//         quantity,
//         price: product.price
//       });
//     }

//     await cart.save();
//     await cart.populate('items.productId');

//     const items = cart.items.map(item => ({
//       id: item._id,
//       productId: item.productId._id,
//       name: item.productId.name,
//       subtitle: item.productId.subtitle || '',
//       price: item.price,
//       quantity: item.quantity,
//       image: item.productId.image || '',
//       selected: true
//     }));

//     const totals = calculateCartTotals(items);

//     res.status(201).json({
//       success: true,
//       message: 'Item added to cart',
//       item: items[items.length - 1],
//       totals
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error adding item',
//       error: error.message
//     });
//   }
// };

// // Update item quantity
// export const updateItemQuantity = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const itemId = req.params.id;
//     const { quantity } = req.body;

//     if (!quantity || quantity < 1) {
//       return res.status(400).json({
//         success: false,
//         message: 'Quantity must be at least 1'
//       });
//     }

//     const cart = await Cart.findOne({ userId });
//     if (!cart) {
//       return res.status(404).json({
//         success: false,
//         message: 'Cart not found'
//       });
//     }

//     const item = cart.items.id(itemId);
//     if (!item) {
//       return res.status(404).json({
//         success: false,
//         message: 'Item not found'
//       });
//     }

//     item.quantity = quantity;
//     await cart.save();
//     await cart.populate('items.productId');

//     const items = cart.items.map(item => ({
//       id: item._id,
//       productId: item.productId._id,
//       name: item.productId.name,
//       subtitle: item.productId.subtitle || '',
//       price: item.price,
//       quantity: item.quantity,
//       image: item.productId.image || '',
//       selected: item.selected
//     }));

//     const totals = calculateCartTotals(items);

//     res.json({
//       success: true,
//       message: 'Quantity updated',
//       item: items.find(i => i.id === itemId),
//       totals
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error updating quantity',
//       error: error.message
//     });
//   }
// };

// // Toggle item selection
// export const toggleItemSelection = async (req, res) => {
//   try {
//     const userId = req.user.id;
//     const itemId = req.params.id;
//     const { selected } = req.body;

//     const cart = await Cart.findOne({ userId });
//     if (!cart) {
//       return res.status(404).json({
//         success: false,
//         message: 'Cart not found'
//       });
//     }

//     const item = cart.items.id(itemId);
//     if (!item) {
//       return res.status(404).json({
//         success: false,
//         message: 'Item not found'
//       });
//     }

//     item.selected = selected !== undefined ? selected : !item.selected;
//     await cart.save();
//     await cart.populate('items.productId');

//     const items = cart.items.map(item => ({
//       id: item._id,
//       productId: item.productId._id,
//       name: item.productId.name,
//       subtitle: item.productId.subtitle || '',
//       price: item.price,
//       quantity: item.quantity,
//       image: item.productId.image || '',
//       selected: item.selected
//     }));

//     const totals = calculateCartTotals(items);

//     res.json({
//       success: true,
//       message: 'Selection updated',
//       item: items.find(i => i.id === itemId),
//       totals
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error updating selection',
//       error: error.message
//     });
//   }
// };

// // Select all items
// export const selectAllItems = async (req, res) => {
//   try {
//     const userId = req.user.id;

//     const cart = await Cart.findOne({ userId });
//     if (!cart) {
//       return res.status(404).json({
//         success: false,
//         message: 'Cart not found'
//       });
//     }

//     cart.items.forEach(item => {
//       item.selected = true;
//     });

//     await cart.save();
//     await cart.populate('items.productId');

//     const items = cart.items.map(item => ({
//       id: item._id,
//       productId: item.productId._id,
//       name: item.productId.name,
//       subtitle: item.productId.subtitle || '',
//       price: item.price,
//       quantity: item.quantity,
//       image: item.productId.image || '',
//       selected: item.selected
//     }));

//     const totals = calculateCartTotals(items);

//     res.json({
//       success: true,
//       message: 'All items selected',
//       items,
//       totals
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error selecting all items',
//       error: error.message
//     });
//   }
// };

// // Clear all selections
// export const clearAllSelections = (req, res) => {
//   try {
//     cartItems = cartItems.map(item => ({ ...item, selected: false }));
//     const totals = calculateCartTotals(cartItems);
    
//     res.json({
//       success: true,
//       message: 'All selections cleared',
//       items: cartItems,
//       totals
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error clearing selections',
//       error: error.message
//     });
//   }
// };

// // Remove single item
// export const removeCartItem = (req, res) => {
//   try {
//     const id = parseInt(req.params.id);
//     const initialLength = cartItems.length;
    
//     cartItems = cartItems.filter(item => item.id !== id);
    
//     if (cartItems.length === initialLength) {
//       return res.status(404).json({
//         success: false,
//         message: 'Item not found'
//       });
//     }
    
//     const totals = calculateCartTotals(cartItems);
    
//     res.json({
//       success: true,
//       message: 'Item removed from cart',
//       totals
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error removing item',
//       error: error.message
//     });
//   }
// };

// // Remove selected items
// export const removeSelectedItems = (req, res) => {
//   try {
//     const removedCount = cartItems.filter(item => item.selected).length;
//     cartItems = cartItems.filter(item => !item.selected);
//     const totals = calculateCartTotals(cartItems);
    
//     res.json({
//       success: true,
//       message: `${removedCount} item(s) removed`,
//       items: cartItems,
//       totals
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error removing selected items',
//       error: error.message
//     });
//   }
// };

// // Clear entire cart
// export const clearCart = (req, res) => {
//   try {
//     const removedCount = cartItems.length;
//     cartItems = [];
    
//     res.json({
//       success: true,
//       message: `Cart cleared. ${removedCount} item(s) removed`,
//       items: cartItems,
//       totals: {
//         subtotal: 0,
//         totalDiscount: 0,
//         itemFinalTotal: 0,
//         shipping: 0,
//         finalTotal: 0,
//         totalItems: 0,
//         selectedCount: 0
//       }
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error clearing cart',
//       error: error.message
//     });
//   }
// };

// // Checkout
// export const checkout = (req, res) => {
//   try {
//     const selectedItems = cartItems.filter(item => item.selected);
    
//     if (selectedItems.length === 0) {
//       return res.status(400).json({
//         success: false,
//         message: 'No items selected for checkout'
//       });
//     }
    
//     const totals = calculateCartTotals(cartItems);
    
//     const order = {
//       orderId: `ORD-${Date.now()}`,
//       items: selectedItems,
//       ...totals,
//       orderDate: new Date().toISOString(),
//       estimatedDelivery: '3-5 business days'
//     };
    
//     // Remove purchased items from cart
//     cartItems = cartItems.filter(item => !item.selected);
    
//     res.json({
//       success: true,
//       message: 'Order placed successfully',
//       order
//     });
//   } catch (error) {
//     res.status(500).json({
//       success: false,
//       message: 'Error processing checkout',
//       error: error.message
//     });
//   }
// };




import { Cart } from "../models/cartModel.js";
import Product from "../models/product.js";

export const getCart = async (req, res) => {
try {
const userId = req.user.id;

const cart = await Cart.findOne({ userId }).populate("items.productId");
if (!cart) {
return res.json({ success: true, cart: { items: [], totalPrice: 0 } })
}
res.status(200).json({ success: true, cart })



} catch (error) {
return res.status(500).json({
success: false,
message: error.message

   })
  }
}

export const addToCart = async (req, res) => {
try {
const userId = req.user.id;
const { productId } = req.body;

// check if product exists
const product = await Product.findById(productId)
if (!product) {
return res.status(404).json({
success: false,
message: "Product not found"
})
}
// find the user's cart (if exists)
let cart = await Cart.findOne({ userId })

// If cart doesn't exists, create a new one
if (!cart) {
cart = new Cart({
userId,
items: [{ productId, quantity: 1, price: product.price }],
totalPrice: product.price
})

 }else{
// Find if product is already in the cart

const itemIndex = cart.items.findIndex(
(item)=> item.productId.toString() === productId
)
if(itemIndex > -1){

// if product exists -> just increase quantity
cart.items[itemIndex].quantity += 1
} else {

// if new product -> push to cart
  cart.items.push({
  productId,
  quantity: 1,
  price: product.price,
  })
}

// Recalculate total price

cart.totalPrice = cart.items.reduce(
(acc, item) => acc + item.price * item.quantity, 0

)
 }
//  save updated cart
await cart.save()

// populate Product details before sending response

const populatedCart = await Cart.findById(cart._id).populate("items.productId")
res.status(200).json({
    success:true,
    message:"product added to cart successfully",
    cart:populatedCart
})

} catch (error) {
return res.status(500).json({
success: false,
message: error.message
})
}
}


export const updateQuantity = async (req, res) => {
try {
const userId = req.user.id;
const { productId, type } = req.body;

let cart = await Cart.findOne({ userId })
if (!cart) return res.status(404).json({ success: false, message: "Cart not found" })

const item = cart.items.find(item => item.productId.toString() === productId)
if (!item) return res.status(404).json({ success: false, message: "Item not found" })
if (type === "increase") item.quantity += 1
if(type === "decrease" && item.quantity > 1) item.quantity -= 1;

cart.totalPrice = cart.items.reduce((acc, item)=>acc + item.price * item.quantity, 0)

await cart.save()
cart = await cart.populate("items.productId")

res.status(200).json({success:true, cart})
} catch (error) {
return res.status(500).json({
success: false,
message: error.message
})
}
}


export const removeFromCart = async (req, res) => {
try {
const userId = req.user.id;
const { productId } = req.body;

let cart = await Cart.findOne({ userId });
if (!cart) return res.status(404).json({
success: false,
message: "Cart not found"
})

cart.items = cart.items.filter(item => item.productId.toString() !== productId)
cart.totalPrice = cart.items.reduce((acc, item) => acc + item.price * item.quantity, 0)
cart = await cart.populate("items.productId")

await cart.save()
res.status(200).json({
success: true,
cart
})


} catch (error) {
return res.status(500).json({
success: false,
message: error.message
})
}
}
