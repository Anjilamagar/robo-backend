import mongoose from "mongoose";


    const cartSchema = new mongoose.Schema(
  {
    // User who owns the cart
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true
    },

    // Cart items
    items: [
      {
        productId: {
          type: mongoose.Schema.Types.ObjectId,
          ref: "Product",
          required: true
        },

        quantity: {
          type: Number,
          required: true,
          default: 1
        },

        price: {
          type: Number,
          required: true
        },

        selected: {
          type: Boolean,
          default: true
        }
      }
    ],

    // Total price of cart
    totalPrice: {
      type: Number,
      default: 0
    }
  },
  {
    timestamps: true
  }
);

// Export Cart model
export const Cart = mongoose.model("Cart", cartSchema);
