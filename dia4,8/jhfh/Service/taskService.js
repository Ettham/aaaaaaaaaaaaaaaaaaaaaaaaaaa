const express = require('express')

let tasks =[
    { id: 1, title : "estudar Apis", done : false},
    { id: 2, title : "praticar Doker", done : true}
]

const getAll = () =>tasks

const getByid = (id) =>{
    const tasks = tasks.find(t => t.id ===id)
    if(!tasks) throw{status : 404, message: "tarefa não encontrada"}
    return tasks
}

module.exports = {getAll, getByid}