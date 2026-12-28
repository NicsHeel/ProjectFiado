
import express from 'express';
import config from './config/config.js';
import cors from 'cors'
import { readFile, writeFile } from 'fs/promises';

const productsFile = new URL('../database/products.json', import.meta.url);

const app = express()

app.use(cors({
    origin: 'http://127.0.0.1:5500'
}))

app.use(express.json())

app.post('/produtosSalvos', async (req, res) => {

    try {
        const nomePreco = req.body

        console.log(nomePreco)

        const dados = await readFile(productsFile, 'utf-8');

        const produtos = JSON.parse(dados);

        produtos.push(nomePreco);

        await writeFile(
            productsFile,
            JSON.stringify(produtos, null, 2)
        );

        res.status(201).json(nomePreco);

    } catch (error) {
        
        console.error(error);

        res.status(500).json({
            message: 'Erro para salva produto'
        })
    }
})

app.get('/produtos', async (req, res) => {

    const produtosSalvos = await readFile(productsFile, 'utf-8');

    res.status(200).send(produtosSalvos);

})

app.listen(config.port, () => {
    console.log("seu server está rodando! K");
})