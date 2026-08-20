 const dns = require('node:dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);
const mongoose = require('mongoose')

const connectdb = (url) => {
  mongoose.connect(url)
}


module.exports = connectdb