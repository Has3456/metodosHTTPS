// Variables globales (Solo declaramos las que NO están en el HTML o ajustamos)
// Si ya declaraste precioInput en el HTML, aquí solo la usas, no pongas "let" de nuevo.
// Pero para evitar errores, vamos a centralizarlo todo aquí.

const d = document;

// Selectores basados en tu HTML real
let nameInput = d.querySelector("#productos-select");
let stockInput = d.querySelector('#form6Example6'); 
let descripcionInput = d.querySelector('#form6Example7');
let btnCreate = d.querySelector('.btn-primary.btn-block');

btnCreate.addEventListener('click', () => {
    getDataProduct();
});

let getDataProduct = () => {
    let product;
    const isNameValid = selectImagen.value !== "Seleccionar un producto";
    
    if (isNameValid && precioInput.value && stockInput.value && descripcionInput.value) {

        product = {
            nombre: selectImagen.value,
            descripcion: descripcionInput.value,
            precio: precioInput.value,
            stock: stockInput.value,
            imagen: imagenMostrada.src
        };

        console.log(product);
        alert("✅ Producto creado con éxito.");

        precioInput.value = "";
        stockInput.value = "";
        descripcionInput.value = "";
        selectImagen.value = "Seleccionar un producto";
        imagenMostrada.src = "https://m.media-amazon.com/images/I/61Xv8PihCwL._SY250_.jpg";

    } else {
        alert("⚠️ Todos los campos son obligatorios");
    }

    return product;
};


