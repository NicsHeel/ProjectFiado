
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

        if (!nomePreco) {
            res.status(400).send('requisiçao sem body')
            return
        } 
        
        const nomeProduto = req.body.nome
        const preçoProduto = req.body.preço

        if (typeof nomeProduto !== 'string' || nomeProduto.trim() === "" ) {
            res.status(400).send('Nome do produto invalido')
            return
        }
        
        if (!Number.isFinite(preçoProduto) || preçoProduto <= 0 ) {
            res.status(400).send('preço do produto invalido')
            return
        }

        const dados = await readFile(productsFile, 'utf-8');

        const produtos = JSON.parse(dados);

        if (!Array.isArray(produtos)) {
            console.error('problema no array')
            res.status(500).send('problema no array')
            return
        }

        const novoProduto = {
            "nome": nomeProduto.trim(),
            "preço": preçoProduto
        }

        produtos.push(novoProduto);

        await writeFile(
            productsFile,
            JSON.stringify(produtos, null, 2)
        );

        res.status(201).json(novoProduto);

    } catch (error) {
        
        console.error(error);

        res.status(500).json({
            message: 'Erro para salva produto'
        })
    }
})

app.get('/produtos', async (req, res) => {

    try {
        
        const produtosSalvos = await readFile(productsFile, 'utf-8');

        const produtos = JSON.parse(produtosSalvos);

        if (!Array.isArray(produtos)) {
            console.error('problema no array')
            res.status(500).send('problema no array')
            return
        }

        res.status(200).json(produtos);

    } catch (error) {
        console.error(error)

        res.status(500).json({
            message: 'Erro para GET produtos'
        })
    }

})

app.listen(config.port, () => {
    console.log("seu server está rodando! K");
})