const express= require('express');
const router=express.Router();
const {registerUser, loginUser, getUsers,verifyEmail} = require("../controllers/authController.js");
const {protect} = require('../middleware/authMiddleware.js');
const {admin} = require('../middleware/adminMiddleware.js');

router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/user',protect, admin, getUsers); //for the admin only
router.post('/verify-email',verifyEmail);

module.exports=router;