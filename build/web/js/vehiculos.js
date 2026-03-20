/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */
let listaVehiculos = [];

export async function inicializar(){
    //alert('Hola desde modulo personajes!');
    setDetalleVisible(true);
    cargarListaVehiculos();
}

async function cargarListaVehiculos(){
    let url = 'https://swapi.dev/api/vehicles/?format=json';
    
    let resp = await fetch(url);
    
    listaVehiculos = await resp.json();
    
    listaVehiculos = listaVehiculos.results;
    
    //alert(JSON.stringify(listaVehiculos));
    
    refrescarTablaVehiculos();
}

function refrescarTablaVehiculos(){
    let contenido = '';
    
    for(let i = 0; i < listaVehiculos.length; i++){
        contenido += '<tr>'+
                        '<td>'+
                            listaVehiculos[i].name +
                        '</td>'+
                        '<td>'+
                            listaVehiculos[i].model +
                        '</td>'+
                        '<td>'+
                            listaVehiculos[i].crew +
                        '</td>'+
                        '<td>'+
                            listaVehiculos[i].vehicle_class +
                        '</td>'+
                        '<td>'+
                            '<a href="#" onclick="cm.mostrarDetalleVehiculo(' + i + ');">Ver Detalle</a>' +
                        '</td>'+
                     '</tr>';   
    }
    
    document.getElementById("tbodyVehiculos").innerHTML = contenido;
}

export function mostrarDetalleVehiculo(posicion){
    let p = listaVehiculos[posicion];
    document.getElementById("txtNombre").value = p.name;
    document.getElementById("txtModelo").value = p.model;
    document.getElementById("txtManofactura").value = p.manufacturer;
    document.getElementById("txtCrew").value = p.crew;
    document.getElementById("txtClase").value = p.vehicle_class;
    
    document.getElementById("txtCosto").value = p.cost_in_credits;
    document.getElementById("txtCapacidad").value = p.cargo_capacity;
    document.getElementById("txtVelocidad").value = p.max_atmosphering_speed;
    document.getElementById("txtLongitud").value = p.length;
    
    document.getElementById("txtPasajeros").value = p.passengers;
    document.getElementById("txtConsumibles").value = p.consumables;
        
    setDetalleVisible(false);
}

export function setDetalleVisible(valor){
    if (valor === true) {
        document.getElementById("divDetalle").style.display ='none';
        document.getElementById("divCatalogo").style.display ='';
    }
    else{
        document.getElementById("divCatalogo").style.display = 'none';
        document.getElementById("divDetalle").style.display = '';
    }
}

