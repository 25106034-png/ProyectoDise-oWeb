const btnMenu = document.getElementById("btnMenu");
const menu = document.getElementById("Abierto");

btnMenu-addEventListener("click", () =>{
    menu.style.display = menu.style.display == "block" ? "none" : "block";
})


const dialogo = document.querySelector("#ventanaEmergente");
const abrir = document.querySelector("#abrir");
const cerrar = document.querySelector("#cerrar");

abrir.addEventListener("click", () => dialogo.showModal());
cerrar.addEventListener("click", () => dialogo.close());