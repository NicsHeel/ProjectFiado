const clientesBtn = document.getElementById("clientes")
const produtosBtn = document.getElementById("produtos")

clientesBtn.addEventListener("click", () => {
    window.location.href = "../devedores/devedores.html"
})

produtosBtn.addEventListener("click", () => {
    window.location.href = '../products/products.html'
})