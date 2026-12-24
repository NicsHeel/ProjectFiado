// Modal get
const createProduct = document.getElementById("createProduct");
const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

// Nome / Preço Inputs
const precoInput = document.getElementById("precoInput")
const nomeProdutoInput = document.getElementById("nomeProdutoInput")

// Botao salvar produto
const salvarProdutoBtn = document.getElementById("salvarProdutoBtn");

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

salvarProdutoBtn.addEventListener('click', () => {

    if (verificarInputs()) {

        window.alert('voce pode criar seu produto')

    } else {

        window.alert('adicione nome e preço para criar o produto')

    }

})
