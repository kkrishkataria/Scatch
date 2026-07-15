const express=require('express')
const router=express.Router()
const ownerModel=require('../models/owner_model')
const flash=require('connect-flash')

router.get('/',function(req,res){
    res.send("Owner Here!")
})

// console.log(process.env.NODE_ENV) 
// use terminal to setup the node_env value to development first

if(process.env.NODE_ENV==='development'){ // this route is only available in development not in any other
    router.post('/create',async function(req,res){
        let owners=await ownerModel.find()
        if(owners.length>0) return res.send("You dont have Permission to Create")
        let {fullname,email,password}=req.body
        let createdOwner=await ownerModel.create({
            fullname,
            email,
            password, 
        })
        res.status(201).send(createdOwner)
    })
    router.get('/admin',function(req,res){
        let success=req.flash('success')
        res.render('createproducts',{ success })
    })
}


module.exports=router
