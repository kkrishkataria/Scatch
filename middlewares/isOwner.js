const jwt = require("jsonwebtoken")
const owner_Model = require("../models/owner_model")

module.exports.isOwner=function(req,res,next){
    const {password,email}=req.body
    let token=jwt.verify(req.password)
    next()
}