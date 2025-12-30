import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: true,
      trim: true
    },
    lastName: {
      type: String,
      required: true,
      trim: true
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      trim: true
    },
    phone: {
      type: String,
      trim: true
    },
    // subject: {
    //   type: String,
    //   required: true,
    //   trim: true
    // },
    message: {
      type: String,
      required: true,
      trim: true
    },
reply: {
  type: String,
  default: "",
},
  status: {
      type: String,
      enum: ["unread", "read", "replied", "archived"],
      default: "unread",
    },
    // 👇 System-related fields
    // status: {
    //   type: String,
    //   enum: ["pending", "seen", "replied"],
    //   default: "pending"
    // },

    // isRead: {
    //   type: Boolean,
    //   default: false
    // },

    // adminReply: {
    //   type: String,
    //   trim: true
    // },

    // repliedAt: {
    //   type: Date
    // }
  },
  { timestamps: true }
);

export const Contact = mongoose.model("Contact", contactSchema);
