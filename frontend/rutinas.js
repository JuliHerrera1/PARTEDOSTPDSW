let clientes = [];
let rutina=[];

const botonAsignar = document.querySelector('.button_asignar_rutinas');
const botonVolver = document.getElementById('botonVolverRutina');
const seccionAsignar = document.getElementById('asignar_rutina');
const listadoRutinas = document.getElementById('listado_rutinas');

botonAsignar.addEventListener('click', () => {
    listadoRutinas.style.display = 'none';
    seccionAsignar.style.display = 'block';
    cargarDatos();
});
botonVolver.addEventListener('click', () => {
    seccionAsignar.style.display = 'none';
    listadoRutinas.style.display = 'block';
});

async function mostrarRutinas(filtro="") {
    try{
        const res = await fetch('http://localhost:3007/rutinas');
        let rutinas = await res.json();
        let rutinasFiltradas = rutinas;
        //filtramos si es que ingresa algo
        if (filtro){
            rutinasFiltradas = rutinas.filter(r => r.nivel.toLocaleLowerCase().includes(filtro.toLocaleLowerCase()));
        }
        const tbody = document.getElementById("contenido_tabla_rutinas");
        tbody.innerHTML="";
        for (const r of rutinasFiltradas) {
            const fila = document.createElement("tr");
            fila.innerHTML = `
                <td>${r.id}</td>
                <td>${r.nombre}</td>
                <td>${r.nivel}</td>
                <td>${r.descripcion}</td>
                <td><button onclick="ObtenerEjercicios(${r.id})">Ver ejercicios</button></td>`;
            tbody.appendChild(fila);
            const filaEjer = document.createElement("tr");
            filaEjer.id = `ejercicios-${r.id}`;
            filaEjer.style.display = "none";
            const celda = document.createElement("td");
            celda.colSpan=5;
            celda.innerHTML= `<ul id="lista-ejercicios-${r.id}"></ul>`;
            filaEjer.appendChild(celda);
            tbody.appendChild(filaEjer);
        }
    }catch(err){
        console.error(err);
        alert("Error al mostrar rutinas!!");
    }
}

async function ObtenerEjercicios(idRutina) {
    const fila = document.getElementById(`ejercicios-${idRutina}`);
    const lista = document.getElementById(`lista-ejercicios-${idRutina}`);

    if (fila.style.display === "none") {
        try {
            const res = await fetch(`http://localhost:3007/rutinas/${idRutina}/ejercicios`);
            const ejercicios = await res.json();
            lista.innerHTML = ejercicios.map(e => `<li>${e.nombre} (${e.repeticiones}) [${e.tipo}]</li>`).join("");
            fila.style.display = "table-row";
        } catch (err) {
            console.error(err);
            alert("Error al obtener ejercicios!");
        }
    } else {
        fila.style.display = "none";
    }
}

document.getElementById("filtroRutina").addEventListener("input", (e)=>{
    mostrarRutinas(e.target.value);
});

async function cargarDatos() {
    try{
        const resClientes = await fetch('http://localhost:3007/clientes');
        clientes=await resClientes.json();
        const selectCliente = document.getElementById('selectCliente');
        selectCliente.innerHTML = '<option value="">Seleccione un cliente:</option>';
        clientes.forEach(c=>{
            const option = document.createElement('option');
            option.value = c.id;
            option.textContent = `${c.nombre} ${c.apellido}`;
            selectCliente.appendChild(option);
            });
        
        const resRutinas = await fetch('http://localhost:3007/rutinas');
        rutina = await resRutinas.json();
        const selectRutina = document.getElementById('selectRutina');
        selectRutina.innerHTML = '<option value="">Seleccione una Rutina:</option>';
        rutina.forEach(r=>{
            const option = document.createElement('option');
            option.value = r.id;
            option.textContent = `${r.nombre} ${r.nivel}`;
            selectRutina.appendChild(option);
        });
        actualizarTablaClientes();
    }catch(err){
        console.error(err);
        alert("Error al cargar cliente o rutinas");
        }
}

document.getElementById('form_asignar').addEventListener('submit', async(e)=>{
    e.preventDefault();
    const idCli = document.getElementById('selectCliente').value;
    const idRut = document.getElementById('selectRutina').value;

    if(!idCli || !idRut){
        alert("Seleccione cliente y rutina");
        return;
    }
    try{
        const res = await fetch(`http://localhost:3007/clientes/${idCli}/rutina`,{
            method:'PUT',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({idRutina: idRut})
        });
        const data = await res.json();
        document.getElementById('mensajeRespuesta').textContent =data.mensaje;

        const cliente = clientes.find(c=>c.id == idCli);
        cliente.rutinaId = idRut;
        actualizarTablaClientes();
    }catch(err){
        console.error(err);
        alert("Error al asignar rutina");
    }
});

function actualizarTablaClientes(){
    const tbody = document.getElementById('contenido_tablaClientesRutina');
    tbody.innerHTML="";
    clientes.forEach(c=>{
        const fila = document.createElement('tr');
        const ruti= rutina.find(r => r.id == c.rutinaId);
        fila.innerHTML=`<td>${c.id}</td>
                        <td>${c.nombre} ${c.apellido}</td>
                        <td>${ruti ? ruti.nombre: ''}</td>`;
        tbody.appendChild(fila);
    });
}
mostrarRutinas();

