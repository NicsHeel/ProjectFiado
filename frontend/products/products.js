// Modal get
const createProduct = document.getElementById("createProduct");
const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

// Nome / Preço Inputs
const precoInput = document.getElementById("precoInput")
const nomeProdutoInput = document.getElementById("nomeProdutoInput")

// Botao salvar produto
const salvarProdutoBtn = document.getElementById("salvarProdutoBtn");

// nome e preço para o html / Section Produtos criados
const produtosCriadosSection = document.getElementById('produtosCriadosSection')

//////////

// abre modal
createProduct.addEventListener("click", () => {
    productModal.showModal()
});

// fecha modal e apaga nome / preço
closeModal.addEventListener("click", () => {
    productModal.close()
    precoInput.value = "R$00,00"
    nomeProdutoInput.value = ''
});

// preço do produto como se fosse maquinha
function formatarPreco() {
    let numeros = precoInput.value.replace(/\D/g, "")

    let valor = Number(numeros) / 100

    let precoFormatado = valor.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
        minimumIntegerDigits: 2
    })

    precoInput.value = "R$" + precoFormatado

    precoInput.setSelectionRange(
        precoInput.value.length,
        precoInput.value.length
    )
}
precoInput.addEventListener("input", formatarPreco)


// quando clica no input vai pro final dele
precoInput.addEventListener("click", () => {
    const fim = precoInput.value.length

    precoInput.setSelectionRange(fim, fim)
})


// obrigatorio inputs estarem preenchidoss antes de salvar
function verificarInputs() {

    if (nomeProdutoInput.value.trim() === "" || precoInput.value === "R$00,00") {
        return false
    }
    
    return true
}

// preço sem R$ e sem ser string
function obterPrecoNumerico() {
    let numero = precoInput.value.replace(/\D/g, "")

    let valorInput = Number(numero) / 100

    return valorInput
}

// salva produto Nome e Preço
async function salvarProduto() {
    try {
        const response = await fetch('http://localhost:3000/produtosSalvos',{
            method:'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                nome: nomeProdutoInput.value,
                preço: obterPrecoNumerico()
            })
        })

        if (!response.ok) {
            throw new Error('error to fetch')
        }

        return true

    } catch (error) {
        console.error(error)
        console.log(error.message);

        return false
    }

}

salvarProdutoBtn.addEventListener('click', async () => {

    if (verificarInputs()) {

        const salvou = await salvarProduto()

        if (salvou) {
            productModal.close()

            const div = document.createElement('div');
            const nomeP = document.createElement('p')
            const precoP = document.createElement('p')

            nomeP.textContent = `Nome do produto: ` + nomeProdutoInput.value
            precoP.textContent = `Preço do produto: ` + precoInput.value

            div.appendChild(nomeP)
            div.appendChild(precoP)

            produtosCriadosSection.appendChild(div)

            precoInput.value = "R$00,00"
            nomeProdutoInput.value = ''

        } else {
            window.alert("Erro para salvar/fetch, Contate as operações NicsHeel para ele resolver o problema!")
        }

    } else {

        window.alert('adicione nome e preço para criar o produto')

    }

})

async function getProdutos() {

    try {
        const response = await fetch('http://localhost:3000/produtos') // default GET

        if (!response.ok) {
            throw new Error('GET vc errou pegando os produtos do json')
        }

        const result = await response.json()

        result.forEach(produtos => {

            const nomeSalvo = produtos.nome;
            const precoSalvo = produtos.preço;

            let precformated = precoSalvo.toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
                minimumIntegerDigits: 2
            })

            const preçoFormatado = "R$" + precformated

            const divSalvo = document.createElement('div')
            const nomeSalvoPr = document.createElement('p')
            const precoSalvoPr = document.createElement('p')

            nomeSalvoPr.textContent = `Nome do produto: ${nomeSalvo}`
            precoSalvoPr.textContent = `Preço do produto: ${preçoFormatado}`

            divSalvo.appendChild(nomeSalvoPr)
            divSalvo.appendChild(precoSalvoPr)

            produtosCriadosSection.appendChild(divSalvo)

        });

    } catch (error) {
        console.error(error)
        console.log(error.message)
    }
    
}
getProdutos()