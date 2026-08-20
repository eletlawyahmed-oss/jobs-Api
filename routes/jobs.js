const express = require('express')
const router = express.Router()
const jobs_controler = require('../controllers/jobs')



router.route('/').get(jobs_controler.getalljobs)
                .post(jobs_controler.creatjob)

router.route('/:id').get(jobs_controler.getjob)
                   .delete(jobs_controler.deletejob)
                   .patch(jobs_controler.updatejob)

module.exports = router 