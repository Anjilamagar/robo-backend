import mongoose from 'mongoose';

const Product = new mongoose.model('product', new mongoose.Schema({
    userId:{type:mongoose.Schema.Types.ObjectId,
        ref:"User"},
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    category: { type:String },
    brand:{type:String}

}, {
    timestamps: true
}));

export default Product;