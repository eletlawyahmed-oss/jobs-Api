require('dotenv').config()
require('express-async-errors')
const express = require('express')
const app = express()
const cors = require('cors')
const helmet = require('helmet')
// connect db 
const connectdb = require('./db/connect_db')
const authintication = require('./middleware/authintication')
// routs 
const authRouter = require('./routes/auth')
const jobRouter = require('./routes/jobs')

// error handler
const not_found = require('./middleware/not_found')
const errhandlermiddleware = require('./middleware/handler_error')

// middleware
app.use(express.json())
app.use(cors())
app.use(helmet())
app.use('/api/v1/auth' , authRouter)
app.use('/api/v1/jobs',authintication ,  jobRouter)
app.use(not_found)
app.use(errhandlermiddleware) 



const start = async () =>{
    try {
       await connectdb(process.env.MONGO_URI) 
    app.listen(process.env.PORT , ()=> {
        console.log("server on port 2000");
    }) 
    } catch (error) {
        console.log(error);
    }
}
start()






