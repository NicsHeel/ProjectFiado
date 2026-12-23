const createProduct = document.getElementById("createProduct");
const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

const saveProduct = document.getElementById("saveProduct");

// abre modal
createProduct.addEventListener("click", () => {
    productModal.showModal()
});

// fecha modal
closeModal.addEventListener("click", () => {
    productModal.close()
});

// preço do produto como se fosse maquinha
const precoInput = document.getElementById("precoInput")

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
// toda vez quando clica no input chama function
precoInput.addEventListener("input", formatarPreco)

// quando clica no input vai pro final dele
precoInput.addEventListener("click", () => {
    const fim = precoInput.value.length

    precoInput.setSelectionRange(fim, fim)
})