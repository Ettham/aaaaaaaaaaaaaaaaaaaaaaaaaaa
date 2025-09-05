const express = require('express');
const express = require('./routes');
const app = express();

app.use(express.json())

app.use(require);

//rotas

//erros

const PORT = 3000;
app.listen(PORT, () =>{
    console.log(`servidor rodando em http://localhost:${PORT}`)
})

module.exports