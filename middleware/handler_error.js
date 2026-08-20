const handlerError = (error , req , res , next) => {
  let apierr = {
    statuscode : error.statuscode ,
    msg : error.message
  }
if(error.name === 'CastError'){
  apierr.msg = `no item found with id ${error.value}`
  apierr.statuscode = 404
}

  res.status(apierr.statuscode || 500).json({msg : apierr.msg} || "somthing wrong")

}

module.exports= handlerError