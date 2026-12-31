import mongoose, { Schema } from 'mongoose';
const OrderSchema = new Schema({
  orderNumber:{type:String,required:true,unique:true}, customerName:{type:String,required:true}, phone:{type:String,required:true}, email:String,
  address:{type:String,required:true}, area:{type:String,default:''}, latitude:Number, longitude:Number,
  items:[{productId:String,nameEn:String,nameAr:String,quantity:Number,unit:String,price:Number}],
  subtotal:Number,deliveryFee:{type:Number,default:0},total:Number,currency:{type:String,default:'QAR'},
  paymentMethod:{type:String,default:'Cash on Delivery'},status:{type:String,enum:['pending','confirmed','preparing','out_for_delivery','delivered','cancelled'],default:'pending'},notes:String
},{timestamps:true});
export default mongoose.models.Order || mongoose.model('Order',OrderSchema);
