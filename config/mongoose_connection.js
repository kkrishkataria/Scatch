const mongoose=require('mongoose')
const dbgr=require('debug')("development:mongoose")
const config=require('config')
// export DEBUG=development:* in terminal to print dbgr messages 
mongoose.connect(`${config.get("MONGODB_URI")}/scatch`).then(function(){
    dbgr("Connected!")
}).catch(function(){
    dbgr("Error Occured!")
})

module.exports=mongoose.connection