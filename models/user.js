const mongoose = require('mongoose')
const validator = require('validator')
const bcrypt = require('bcryptjs')

const userSchema = new mongoose.Schema({
 name : {
    type : String , 
    required : [true , 'pleas provide name'],
    minlength : 3 ,
    maxlength : 50
  },
 email : {
    type : String ,
    required : true , 
    unique : true,
    validate : [validator.isEmail , 'pleas provide a vaild email']
 },
  password : {
    type : String , 
    required : [true , 'pleas provide password'],
    minlength : 6 
  }, 
})

userSchema.pre('save' , async function() {
  this.password = await bcrypt.hash(this.password , 8)
})
module.exports = mongoose.model('User' , userSchema)