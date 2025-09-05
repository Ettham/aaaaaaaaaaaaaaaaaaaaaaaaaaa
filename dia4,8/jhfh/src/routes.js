const express = require('express')
const taskController = require('./controllles/taskcontroller')

const router = express.Router()

//router de Crud
router.get('/tasks', taskController.getAll)
router.get('/tasks/:id', taskController.getByid)
// router.post('/tasks', taskController.create)
// router.put('/tasks/:id', update)
// router.delete('/tasks/:id', remove)

module.exports = router