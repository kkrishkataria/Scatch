const express=require('express')
const { isLoggedIn } = require('../middlewares/isLoggedin')
const product_model=require('../models/product_model')
const user_model=require('../models/user_model')
const router=express.Router()

router.get('/',function(req,res){
    let error=req.flash("error")
    res.render('index',{error,loggedIn:false})
})

router.get('/addtocart/:id',isLoggedIn,async function(req,res){
    let user=await user_model.findOne({email:req.user.email})
    user.cart.push(req.params.id)
    await user.save()
    req.flash("success","Added to Cart")
    res.redirect('/shop')
})

router.get('/shop',isLoggedIn,async function(req,res){
    let products=await product_model.find()
    let success=req.flash('success')
    res.render('shop',{products,success})
})

router.get('/cart',isLoggedIn,async function(req,res){
    let user=await user_model.findOne({email:req.user.email}).populate('cart')
    console.log(user.cart);
    res.render('cart',{user})
})


module.exports=router