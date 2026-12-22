const createProduct = document.getElementById("createProduct");
const productModal = document.getElementById("productModal");
const closeModal = document.getElementById("closeModal");

const saveProduct = document.getElementById("saveProduct");

createProduct.addEventListener("click", () => {
    productModal.showModal()
});

closeModal.addEventListener("click", () => {
    productModal.close()
});