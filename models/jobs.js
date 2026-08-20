const mongoose = require('mongoose')
const jobsSchema = new mongoose.Schema({
 company : {
    type : String ,
    required : [true , 'please provided company'] , 
    maxlength : 50
 } , 
 position : {
    type :String,
    required : [true , 'please provided position'] , 
    maxlength : 100
 },
 status : {
    type : String ,
    enum : ['interview' , 'decline' , 'pending'] ,
    default : 'pending',
 },
 createdBy : {
    type : mongoose.Types.ObjectId ,
    ref : 'User' , 
    required : true
 }
}, {timestamps:true})

module.exports = mongoose.model('Job' , jobsSchema)