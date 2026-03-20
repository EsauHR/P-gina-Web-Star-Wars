
let cm = null;//CURRENT MODULE

async function cargarModuloVehiculos(){
    let url = 'modulos/vehiculos.html';
    
    let resp = await fetch(url);
    
    let contenido = await resp.text();
    
    document.getElementById("divPrincipal").innerHTML = contenido;
    
    cm = await import('./vehiculos.js');
    
    cm.inicializar();
}

async function cargarModuloPlanetas(){
    let url = 'modulos/planetas.html';
    
    let resp = await fetch(url);
    
    let contenido = await resp.text();
    
    document.getElementById("divPrincipal").innerHTML = contenido;
    
    cm = await import('./planetas.js');
    
    cm.inicializar();
}


