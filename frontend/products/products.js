// Modal get
const createProduct = document.getElementById("createProduct");
const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

// Nome / Preço Inputs
const preçoInput = document.getElementById("preçoInput")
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
    preçoInput.value = "R$00,00"
    nomeProdutoInput.value = ''
});

// preço do produto como se fosse maquinha
function formatarpreço() {
    let numeros = preçoInput.value.replace(/\D/g, "")

    let valor = Number(numeros) / 100

    let preçoFormatado = valor.toLocaleString("pt-BR", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
        minimumIntegerDigits: 2
    })

    preçoInput.value = "R$" + preçoFormatado

    preçoInput.setSelectionRange(
        preçoInput.value.length,
        preçoInput.value.length
    )
}
preçoInput.addEventListener("input", formatarpreço)


// quando clica no input vai pro final dele
preçoInput.addEventListener("click", () => {
    const fim = preçoInput.value.length

    preçoInput.setSelectionRange(fim, fim)
})


// obrigatorio inputs estarem preenchidoss antes de salvar
function verificarInputs() {

    if (nomeProdutoInput.value.trim() === "" || preçoInput.value === "R$00,00") {
        return false
    }
    
    return true
}

// preço sem R$ e sem ser string
function obterpreçoNumerico() {
    let numero = preçoInput.value.replace(/\D/g, "")

    let valorInput = Number(numero) / 100

    return valorInput
}

// funçao de criar e exibir produtos html
function exibirProdutoHtml(nomeTextContent, preçoTextContent) {
    
    const div = document.createElement('div');
    const nomeP = document.createElement('p');
    const preçoP = document.createElement('p');

    nomeP.textContent = `Nome do produto: ` + nomeTextContent
    preçoP.textContent = `Preço do produto: ` + preçoTextContent

    div.appendChild(nomeP)
    div.appendChild(preçoP)

    produtosCriadosSection.appendChild(div)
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
                preço: obterpreçoNumerico()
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

            getProdutos()

            nomeProdutoInput.value = ''
            preçoInput.value = "R$00,00"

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

        produtosCriadosSection.textContent = ``

        result.forEach(produtos => {

            const nomeSalvo = produtos.nome;
            const preçoSalvo = produtos.preço;

            let precformated = preçoSalvo.toLocaleString("pt-BR", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
                minimumIntegerDigits: 2
            })

            const preçoFormatado = "R$" + precformated

            exibirProdutoHtml(nomeSalvo, preçoFormatado)

        });

    } catch (error) {
        console.error(error)
        console.log(error.message)
    }
    
}
getProdutos()