let admin = { id: 1, nombre: "Administrador" };

const ttuloBienvenida=document.getElementById("h1_bienvenida");
const formActualizar=document.getElementById("form_admin_actualizar");
const inputNombre=document.getElementById("inputNombre");
const divModificarDatosAdmin = document.getElementById("modificar_datos_admin");
const buttonMostrarMod = document.getElementById("button_mostrar_modificaciones");

function actualizarH1(){
    ttuloBienvenida.textContent=`Bienvenido ${admin.nombre}!!`;
}
actualizarH1();
formActualizar.addEventListener("submit",(e)=>{
    e.preventDefault();
    const nuevoNombre=inputNombre.value.trim();
    if(nuevoNombre){
        admin.nombre=nuevoNombre;
        actualizarH1();
        inputNombre.value="";
    }
});

buttonMostrarMod.addEventListener("click", ()=>{
    if(divModificarDatosAdmin.style.display=="none"){
        divModificarDatosAdmin.style.display="block";
    }else{
        divModificarDatosAdmin.style.display="none";
    }
});

document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("inputNombre").value = admin.nombre;
});

document.getElementById("form_admin_actualizar").addEventListener("submit", (e)=>{
    e.preventDefault();
    const nuevoNombre = document.getElementById("inputNombre").value.trim();
    if(!nuevoNombre){
        alert("Ingrese un nombre válido");
        return;
    }
    admin.nombre = nuevoNombre;
    alert("Nombre actualizado correctamente!");
});