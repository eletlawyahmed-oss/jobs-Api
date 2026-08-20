const User = require('../models/user')
const customerror = require('../errors/custom_error')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcryptjs')
const register = async (req , res) => {
    const {name , email , password } = req.body
    const olduser = await User.findOne({email : email})
    if(olduser){
        throw new customerror('user olready exists' , 400)
    }

    const new_user = await User.create({...req.body})
     const token = await jwt.sign({id : new_user._id , name : new_user.name}
         , process.env.JWT_SECRET )
         new_user.token = token 
    res.status(201).json({data : {name : new_user.name , token : new_user.token}} )
}

const login = async (req , res) => {
    const {email , password} = req.body
    if(!email || !password){
        throw new customerror('please provide email and password' ,  400)
    }
    const user = await User.findOne({email : email})
    if(!user){
        throw new customerror('this user not found' ,  400)
    }
    const matchpassword = await bcrypt.compare(password , user.password)
    if(!matchpassword){
        throw new customerror("email and password is required" , 400)
    }else{
        const token = jwt.sign({id : user._id , name : user.name} , process.env.JWT_SECRET)
        res.status(200).json({data : {name : user.name , token : token}})
    }

}

module.exports = {
    register,
    login
}