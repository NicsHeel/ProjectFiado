
import config from './config/config.js';
import http from "http";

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

        req.on('end', () => {
            const teste = JSON.parse(body)

            console.log(teste)

            res.writeHead(201, {
                'content-type': 'application/json'
            })

            res.end(JSON.stringify(teste))
        })

    }

})

app.listen(config.port, () => {
    console.log("seu server está rodando! K");
})