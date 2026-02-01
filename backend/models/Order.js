
const mongoose = require('mongoose');

const OrderSchema = new mongoose.Schema({
  items:[{
    menuItem:{ type: mongoose.Schema.Types.ObjectId, ref:'MenuItem' },
    quantity:Number,
    price:Number
  }],
  status:{ type:String, default:'Pending' }
},{timestamps:true});

module.exports = mongoose.model('Order', OrderSchema);
