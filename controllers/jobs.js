const Job = require('../models/jobs')
const customerror = require('../errors/custom_error')

const getalljobs = async (req , res) =>{
    const jobs = await Job.find()
    res.status(200).json({jobs , count : jobs.length})
}

const getjob = async (req , res) =>{
    const {id : jobId} = req.params
    const userId = req.user.userId
    console.log(userId)
    const job = await Job.findOne({_id : jobId , 
        createdBy : userId
    })
    if(!job){
        throw new customerror('job is not found' , 400)
    }
    res.status(201).json({job})
}

 const creatjob = async (req , res) =>{
    req.body.createdBy = req.user.userId
    const job = await Job.create({...req.body})
    res.status(201).json({job})
}

const updatejob = async (req , res) =>{
    const {company , position} = req.body
    const jobid = req.params.id
    const userId = req.user.userId
if(company === '' || position === ''){
    throw new customerror('company or position field cannot be empty' , 400)
}
const updatejob = await Job.findByIdAndUpdate({_id : jobid , createdBy : userId} , req.body ,{new :true,runValidaitors : true})
  if(!updatejob){
    throw new customerror(`job is not found with ${jobid}`, 400)
  }
  res.status(200).json({updatejob})
}

const deletejob = async (req , res) =>{
    const jobid = req.params.id
    const userId = req.user.userId

    const deletejob = await Job.findOneAndDelete({_id : jobid , createdBy : userId})
    
    if(!deletejob){
        throw new customerror(`job is not foun with ${jobid}`)
    }
    res.status(200).json({date : null})
}

module.exports={
    getalljobs,
    getjob, 
    creatjob,
    updatejob,
    deletejob
}



