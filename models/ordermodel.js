import mongoose from "mongoose"

const orderSchema = new mongoose.Schema({
  // 🔗 Owner
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },

  // 🛒 Snapshot of items
  items: [
    {
      productId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Product"
      },
      name: String,
      price: Number,
      quantity: Number,
      subtotal: Number
    }
  ],

  // 💰 Amounts
  subtotal: Number,
  tax: {
    type: Number,
    default: 0
  },
  shippingFee: {
    type: Number,
    default: 0
  },
  discount: {
    type: Number,
    default: 0
  },
  totalAmount: {
    type: Number,
    required: true
  },

  // 💳 Payment
  paymentMethod: {
    type: String,
    enum: ["COD", "Esewa", "Khalti", "Card"],
    required: true
  },
  paymentStatus: {
    type: String,
    enum: ["pending", "paid", "failed", "refunded"],
    default: "pending"
  },
  paymentId: String,

  // 🚚 Address
  shippingAddress: {
    fullName: String,
    phone: String,
    street: String,
    city: String,
    country: String
  },

  // 📦 Status
  orderStatus: {
    type: String,
    enum: ["pending", "confirmed", "shipped", "delivered", "cancelled"],
    default: "pending"
  },

  // 🧑‍💼 Admin (optional)
  processedBy: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User"
  }

}, { timestamps: true })

export default mongoose.model("Order", orderSchema)
