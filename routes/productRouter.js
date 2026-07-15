const express=require('express')
const router=express.Router()
const flash=require('connect-flash')
const upload=require('../config/multer_config')
const product_model=require('../models/product_model')

router.post('/create',upload.single('image'),async function(req,res){
    const {name,price,discount,bgcolor,panelcolor,textcolor}=req.body
    try{
        let product= await product_model.create({
            image:req.file.buffer,
            name,price,discount,bgcolor,panelcolor,textcolor
    
        })
        req.flash("success","Product created Successfully! ")
        res.redirect('/owners/admin')
    }
    catch(err){
        req.flash("error","Something went Wrong")
    }
})

module.exports=router
