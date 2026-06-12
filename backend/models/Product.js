const mongoose=require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true},

  description: { type: String, required: true },
 
  price: { type: Number, required: true, min: 0 },

  category: { type:String , required: true },
  
  imageUrl: { type: String, required: true },  // Cloudinary URLs
  
  brand: { type: String },
  discountPrice: { type: Number, min: 0 },
  stock: { type: Number, required: true, min: 0, default: 0 },
//   sku: { type: String, required: true, unique: true },
//   tags: [String],
  rating: { type: Number, default: 0, min: 0, max: 5 },
  ratingsCount: { type: Number, default: 0 },
  numReviews: { type:String , default:0 },

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

const Product = mongoose.model('Product', productSchema);

module.exports=Product;
