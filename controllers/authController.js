const user_model = require('../models/user_model')
const bcrypt=require('bcrypt')
const flash=require('connect-flash')
const {generateToken}=require('../utils/generateToken')

module.exports.registerUser=async function(req,res){
    let {email,fullname,password}=req.body
    try{
        let user=await user_model.findOne({email:email})
        if(user) {
            req.flash("error","Already have an account!")
            return res.redirect('/')
        }
        bcrypt.genSalt(10,function(err,salt){
            bcrypt.hash(password,salt,async function(err,hash){
                
                    const user=await user_model.create({
                        email,
                        password:hash,
                        fullname
                    })
                    let token=generateToken(user)
                    res.cookie("token",token)
                    res.redirect('/shop')
            })
        })
    }
    catch(err){
        res.send(err.message)
    }
}

module.exports.loginUser=async function(req,res){
    let {email,password}=req.body
    try{
    let user=await user_model.findOne({email:email})
    if(!user){
        req.flash("error","Incorrect Password or Email")
        return res.redirect('/')
    }
    let result=await bcrypt.compare(password,user.password)
    if(result){
        let token=generateToken(user)
        res.cookie("token",token)
        res.redirect('/shop')

    }
    else{
        req.flash("error","Incorrect Password")
        return res.redirect('/')
    }
}
    catch(err){
        res.send(err.message)
    }

}

module.exports.logoutUser=function(req,res){
    res.cookie("token","")
    return res.redirect("/")
}
