const express = require('express');
const app = express();
const PORT = 3007;

app.use(express.json());
app.use(express.static('frontend'));

let clientes = [];
let idCli = 1;

// GET clientes
app.get('/clientes', (req, res) => {
    res.json(clientes);
});

// POST crear cliente
app.post('/clientes', (req, res) => {
    const nuevoCli = { id: idCli++, ...req.body };
    clientes.push(nuevoCli);
    res.status(201).json({ mensaje: 'Cliente agregado correctamente!' });
});

// PUT modificar cliente
app.put('/clientes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const pos = clientes.findIndex(c => c.id === id);
    if (pos === -1) return res.status(404).json({ mensaje: 'Cliente no encontrado!' });
    clientes[pos] = { ...clientes[pos], ...req.body };
    res.json({ mensaje: 'Cliente actualizado correctamente!' });
});

// DELETE cliente
app.delete('/clientes/:id', (req, res) => {
    const id = parseInt(req.params.id);
    clientes = clientes.filter(c => c.id !== id);
    res.json({ mensaje: 'Cliente eliminado correctamente!' });
});

app.listen(PORT, () => {
    console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

let turnos=[];
let idTur = 1;

app.get('/turnos',(req,res)=>{
    res.json(turnos);
});

app.post('/turnos', (req,res)=>{
    const nuevoTur = {id: idTur++, ...req.body};
    turnos.push(nuevoTur);
    res.status(201).json({mensaje:'Se ha creado su turno correctamente!!'});
});

app.put('/turnos/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    const posTur = turnos.findIndex(t => t.id === id);
    if (posTur === -1)  return res.status(404).json({mensaje: 'No se encontró el turno ingresado!!'});
    turnos[posTur]={...turnos[posTur], ...req.body};
    res.json({mensaje: 'El turno se ha actualizado correctamente!! '});
});

app.delete('/turnos/:id',(req,res)=>{
    const id = parseInt(req.params.id);
    turnos = turnos.filter(t => t.id !== id);
    res.json({mensaje:'El turno ha sido eliminado correctamente', turnos: turnos});
});

let rutinas = [{id:1, nombre: "Principiantes", nivel: "Basico", descripcion:"Rutina inicial para comenzar", ejercicios: [
        {id:1, nombre: "Sentadillas", repeticiones:"4x8",tipo:"piernas"}, 
        {id:2, nombre: "flexiones", repeticiones:"4x8",tipo:"pecho"},
        {id:3, nombre: "Abdominales", repeticiones:"4x8",tipo:"core"}]},
    {id:2, nombre: "Intermedios", nivel: "Medio", descripcion:"Rutina para nivel medio", ejercicios:[
        {id:4, nombre: "Press banca", repeticiones:"4x10",tipo:"pecho"}, 
        {id:5, nombre: "Dominadas", repeticiones:"4x10",tipo:"espalda"},
        {id:6, nombre: "Zancadas", repeticiones:"4x10",tipo:"piernas"}]},
    {id:3, nombre: "Avanzados", nivel: "Alto", descripcion:"Rutina para nivel avanzado", ejercicios:[
        {id:7, nombre: "Peso muerto", repeticiones:"4x12",tipo:"Piernas"}, 
        {id:8, nombre: "Press militar", repeticiones:"4x12",tipo:"Hombros"},
        {id:9, nombre: "Fondos", repeticiones:"4x12",tipo:"Triceps"}]}
];

app.get('/rutinas',(req,res)=>{
    res.json(rutinas);
});

app.put('/clientes/:id/rutina', (req,res)=>{
    const idCli = parseInt(req.params.id);
    const {idRutina} = req.body;
    const cliente = clientes.find(c => c.id == idCli);
    if (!cliente) return res.status(404).json({mensaje: "Cliente no encontrado"});
    cliente.rutinaId = idRutina;
    res.json({mensaje: "Rutina asignada correctamente", cliente});
});