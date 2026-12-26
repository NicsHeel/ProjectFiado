
import config from './config/config.js';
import http from "http";
import { readFile, writeFile } from 'fs/promises';

const productsFile = new URL('../database/products.json', import.meta.url);

const app = http.createServer((req,res) => {
    
    res.setHeader('Access-Control-Allow-Origin', 'http://127.0.0.1:5500')
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')

    if (req.method === 'OPTIONS') {
        res.writeHead(204)
        return res.end()
    }

    if (req.method === 'POST' && req.url === '/produtosSalvos') {
        
        let body = ''

        req.on('data', (chunk) => {
            body += chunk
        })

        req.on('end', async () => {

            try {
                const produto = JSON.parse(body);

                const dados = await readFile(productsFile, 'utf-8');

                const produtos = JSON.parse(dados);

                produtos.push(produto);

                await writeFile(
                    productsFile,
                    JSON.stringify(produtos, null, 2)
                );

                res.writeHead(201, {
                    'content-type': 'application/json'
                });

                res.end(JSON.stringify(produto));

            } catch (error) {

                console.error(error);

                res.writeHead(500);
                res.end();

            }

        });

    }

})

app.listen(config.port, () => {
    console.log("seu server está rodando! K");
})