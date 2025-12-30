import order from "../models/ordermodel.js"
import Product from "../models/product.js"




export const createOrder = async (req, res) => {
  const { items, shippingAddress, paymentMethod } = req.body

  if (!items || items.length === 0) {
    return res.status(400).json({ message: "No order items" })
  }

  let subtotal = 0
  const orderItems = []

  for (const item of items) {
    const product = await Product.findById(item.productId)
    const itemTotal = product.price * item.quantity

    orderItems.push({
      productId: product._id,
      name: product.name,
      price: product.price,
      quantity: item.quantity,
      subtotal: itemTotal
    })

    subtotal += itemTotal
  }

  const order = await order.create({
    userId: req.user.id,
    items: orderItems,
    subtotal,
    shippingFee: 100,
    totalAmount: subtotal + 100,
    paymentMethod,
    paymentStatus: "pending",
    orderStatus: "pending",
    shippingAddress
  })

  res.status(201).json(order)
}
export const getMyOrders = async (req, res) => {
  const orders = await order.find({ userId: req.user.id })
    .sort({ createdAt: -1 })

  res.json(orders)
}
export const updateOrderStatus = async (req, res) => {
  const order = await order.findById(req.params.orderId)

  order.orderStatus = req.body.orderStatus
  await order.save()

  res.json({ message: "Order status updated" })
}

