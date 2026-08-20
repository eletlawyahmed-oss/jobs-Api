class customerror extends Error {
    constructor(message , statuscode){
        super(message)
        this.statuscode = statuscode
    }
}

module.exports= customerror


