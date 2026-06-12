const Order=require('../models/Order');
const User=require('../models/User');
const Product=require('../models/Product');

const getAdminStats =  async(req,res)=>{
    try{
    const totalUsers= await User.countDocuments({role:'user'});
    const totalOrders= await Order.countDocuments({}); // to count the number of orders
    const totalProducts= await Product.countDocuments({});
    

    const orders = await Order.find({}); //to get all the orders

    const totalRevenueData= orders.reduce((acc, item)=>acc+ item.totalAmount,0);
    res.json({totalOrders,totalOrders,totalUsers,totalRevenue});
    }
    catch(error){
        res.status(500).json({message:error.message});
    }
};

module.exports={getAdminStats};