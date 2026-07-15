require('dotenv').config()

const express=require('express')
const path=require('path')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')
const cookieParser=require('cookie-parser')
const app=express()
const userModel=require('./models/user_model')
const productModel=require('./models/product_model')
const db=require('./config/mongoose_connection')
const indexRouter=require('./routes/indexRouter')
const userRouter=require('./routes/userRouter')
const ownerRouter=require('./routes/ownerRouter')
const productRouter=require('./routes/productRouter')
const expressSession=require('express-session')
const flash=require('connect-flash')


app.use(express.json())
app.use(cookieParser())
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,'public')))
app.set('view engine','ejs')
app.use(expressSession({
    resave:false,
    saveUninitialized:false,
    secret:"mysecret"
}))
app.use(flash())
app.use('/',indexRouter)
app.use("/users",userRouter)
app.use("/products",productRouter)
app.use("/owners",ownerRouter)

app.listen(3000)
