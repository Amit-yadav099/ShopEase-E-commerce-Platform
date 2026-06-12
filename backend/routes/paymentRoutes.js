const express=require('express');
const {createOrder, verifyPayment } =require('../controllers/paymentController.js');
const router= express.Router();

router.post('/order',createOrder);
router.post('/verfify',verifyPayment);


module.exports= router;