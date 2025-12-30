

import mongoose from 'mongoose';
import _default from 'tailwindcss/colors';

const User = mongoose.model('user', new mongoose.Schema({
    firstName: { type: String, required: true },
    lastName:{type:String,required:true},
    email: { type: String, required: true, unique: true },
    //  match: /.+\@.+\..+/, trim: true
    password: {
        type: String, required: true, minlength: 8
    },
    role:{
      type:String,
      enum:["user","admin"],
      default:"user"
    },
    phone: {
        type: String, required: true, match: /^9\d{9}$/, message: 'phone number must be a 10-digit', minlength: 10,
        maxlength: 10, validate: {
            validator: function (value) {
                // +1234567890 or 9876543210
                return /^(\+\d{1,3})?\d{7,12}$/.test(value);
            },
            message: props => `${props.value} is not a valid phone number!`
        }
    },
    isVerified: { type: Boolean, default: false },
    isLogged:{type:Boolean,default:false},
    role: { type: String,
       enum: ['ADMIN', 'USER'], default: "USER"
       }, // user / admin
       otp:{type:String,default:null},
       otpExpiry:{type:Date,default:null},



 addresses:{type:String},
  city:{type:String},
 zipCode:{type:String},
 phoneNo:{type:String},


    // status:{
    //     type:String,
    //     enum:['active','inactive'],
    //     default:"active",
    // },
    //  addresses: [
    //   {
    //     label: String, // Home, Office
    //     street: String,
    //     city: String,
    //     state: String,
    //     country: String,
    //     zip: String,
    //     isDefault: Boolean,
    //   },
    // ],

    token: {
      type: String,
      default: null, // used for force logout
    },
    //   lastLogin: {
    //   type: Date,
    // },
  },
  {
    timestamps: true, // createdAt & update



}));

export default User;