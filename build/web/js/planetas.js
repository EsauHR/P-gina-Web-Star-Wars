/* 
 * Click nbfs://nbhost/SystemFileSystem/Templates/Licenses/license-default.txt to change this license
 * Click nbfs://nbhost/SystemFileSystem/Templates/ClientSide/javascript.js to edit this template
 */

let listaPlanetas = [];

export async function inicializar(){
    //alert('Hola desde modulo personajes!');
    setDetalleVisible(true);
    cargarListaPlanetas();
}

async function cargarListaPlanetas(){
    let url = 'https://swapi.dev/api/planets/?format=json';
    
    let resp = await fetch(url);
    
    listaPlanetas = await resp.json();
    
    listaPlanetas = listaPlanetas.results;
    
    //alert(JSON.stringify(listaVehiculos));
    
    refrescarTablaPlanetas();
}

function refrescarTablaPlanetas(){
    let contenido = '';
    
    for(let i = 0; i < listaPlanetas.length; i++){
        contenido += '<tr>'+
                        '<td>'+
                            listaPlanetas[i].name +
                        '</td>'+
                        '<td>'+
                            listaPlanetas[i].terrain +
                        '</td>'+
                        '<td>'+
                            '<a href="#" onclick="cm.mostrarDetallePlaneta(' + i + ');">Ver Detalle</a>' +
                        '</td>'+
                     '</tr>';   
    }
    
    document.getElementById("tbodyPlanetas").innerHTML = contenido;
}

export function mostrarDetallePlaneta(posicion){
    let p = listaPlanetas[posicion];
    document.getElementById("txtNombre").value = p.name;
    document.getElementById("txtClima").value = p.climate;
    document.getElementById("txtTerreno").value = p.terrain;
    
    document.getElementById("txtRotacion").value = p.rotation_period;
    document.getElementById("txtOrbita").value = p.orbital_period;
    
    document.getElementById("txtGravedad").value = p.gravity;
    document.getElementById("txtPoblacion").value = p.population;
    document.getElementById("txtSuperficie").value = p.surface_water;
        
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
