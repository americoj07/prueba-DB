 async function cargarVehiculos(){

const res = await fetch("http://localhost:3000/vehiculo");

const autos = await res.json();

const tabla = document.getElementById("tablaVehiculos");

tabla.innerHTML = "";

autos.forEach(auto => {

tabla.innerHTML += `
<tr>
<td>${auto.placa}</td>
<td>${auto.marca}</td>
<td>${auto.color}</td>
<td>${auto.estado_vehiculo}</td>
<td>${auto.kilometraje}</td>

<td>
<button onclick="eliminarAuto('${auto.placa}')">Eliminar</button>
</td>

</tr>
`;

});

}

cargarVehiculos();

document.getElementById("formVehiculo").addEventListener("submit", async (e)=>{

e.preventDefault();

const auto = {

placa: document.getElementById("placa").value,
marca: document.getElementById("marca").value,
color: document.getElementById("color").value,
estado_vehiculo: document.getElementById("estado").value,
kilometraje: document.getElementById("kilometraje").value

};

await fetch("http://localhost:3000/vehiculo",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify(auto)

});

alert("Auto registrado");

cargarVehiculos();

});

async function eliminarAuto(placa){

await fetch(`http://localhost:3000/vehiculo/${placa}`,{
method:"DELETE"
});

alert("Auto eliminado");

cargarVehiculos();

}

async function subirCSV(){

const archivo = document.getElementById("archivoCSV").files[0];

const formData = new FormData();

formData.append("archivo",archivo);

await fetch("http://localhost:3000/vehiculo/importar",{

method:"POST",
body: formData

});

alert("CSV cargado");

cargarVehiculos();

}