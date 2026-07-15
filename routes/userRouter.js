const express=require('express')
const user_model = require('../models/user_model')
const router=express.Router()
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const {registerUser,loginUser,logoutUser}=require('../controllers/authController')

router.get('/',function(req,res){
    res.send("User Here!")
})

router.post('/register',registerUser)
router.post('/login',loginUser)
router.get('/logout',logoutUser)

module.exports=router
