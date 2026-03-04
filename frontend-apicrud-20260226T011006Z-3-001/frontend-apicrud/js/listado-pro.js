// variable global
let tablePro = document.querySelector("#tabla-pro");
let buscarInput = document.querySelector("#buscar-input");


//dectectar cuando la pagina cargue 
document.addEventListener("DOMContentLoaded", function () {
   // alert("todo melo✅")
   getProducts();
});


//traer producto  de la BD
 async function getProducts() {
    try{
       let url = "http://localhost:3000/api/productos";
       let respuesta = await fetch(url,{
        method:"GET", 
        Headers:{
            "Content-Type":"application/json"
        }
       
       }); 
       //validar la rsepuesta
       if(respuesta.status === 204) {
            console.log("Error no hay datos enla BD");
       }else {
        let datos = await respuesta.json();
             console .log("producto", datos ); //mostrar en consola 
             datos.forEach((pro) => {
              let fila = document.createElement("tr");
              fila.innerHTML = `
                <td>${pro.id}</td>
                <td>${pro.nombre}</td>
                <td>${pro.descripcion}</td>
                <td>${pro.precio}</td>
                <td>${pro.stock}</td> 
                <td><img src="${pro.imagen}" width="80px"></td>
                <td>editar- Borrar </td> `	;

                tablePro.appendChild(fila);
       });


    }}catch(error){
        console.log( "Error" , error);
    }
 }