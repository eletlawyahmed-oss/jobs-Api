const express = require('express')
const router = express.Router()
const auth_controler = require('../controllers/auth')



router.route('/register').post(auth_controler.register)
router.route('/login').post(auth_controler.login)

module.exports = router