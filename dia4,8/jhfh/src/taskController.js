const taskService = require('./services/taskService')

const getAll = (req, res) =>{
    const tasks = taskService.getAll()
    res.json(tasks)
}

const getByid = (req, res, next) =>{
    try{
        const id =parseInt(req.params.id)
        const tasks = taskService.getByid(id)
        res.json(tasks)
    }catch(error){
        next(error)
    }
}

module.exports = (getAll, getByid)