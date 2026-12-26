
import express from 'express';
import config from './config/config.js';
import cors from 'cors'

const app = express()

app.use(cors({
    origin: 'http://127.0.0.1:5500'
}))

app.use(express.json())

app.post('/produtosSalvos', (req, res) => {

    const nomePreço = req.body

    console.log(nomePreço)

    res.status(201).send(nomePreço);

})

app.listen(config.port, () => {
    console.log("seu server está rodando! K");
})