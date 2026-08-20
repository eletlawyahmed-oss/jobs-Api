const not_found = (req , res) => {
    res.status(404).json("this resourse not found")
}

module.exports= not_found