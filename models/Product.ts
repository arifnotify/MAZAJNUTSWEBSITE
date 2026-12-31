import mongoose, { Schema } from 'mongoose';
const ProductSchema = new Schema({
  nameEn:{type:String,required:true,trim:true}, nameAr:{type:String,required:true,trim:true},
  descriptionEn:{type:String,default:''}, descriptionAr:{type:String,default:''},
  category:{type:String,default:'Nuts'}, image:{type:String,default:''},
  price:{type:Number,required:true,min:0}, compareAtPrice:{type:Number,default:0},
  unit:{type:String,enum:['piece','kg','100g','250g','500g','1kg','pack'],default:'piece'},
  saleType:{type:String,enum:['single','weight'],default:'single'}, stock:{type:Number,default:0},
  featured:{type:Boolean,default:false}, active:{type:Boolean,default:true}
},{timestamps:true});
export default mongoose.models.Product || mongoose.model('Product',ProductSchema);
