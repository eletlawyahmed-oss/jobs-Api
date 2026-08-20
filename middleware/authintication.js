const User = require('../models/user')
const jwt = require('jsonwebtoken')
const customerror = require('../errors/custom_error')


const authintcation =  (req , res , next) => {
    const authHeader = req.headers.authorization
    if(!authHeader){
        throw new customerror('authintication invalid' , 401)
    }
    const token = authHeader.split(' ')[1]
    try {
       const decoted = jwt.verify(token , process.env.JWT_SECRET) 
       
       req.user = {userId : decoted.id , name : decoted.name}
       next()
    } catch (error) {
        throw new customerror('not authorized to access this rout' , 401)
    }
}
module.exports = authintcation