//1er punto del taller
function cambParr(){
    let parrafo = document.getElementById("parrafo");

    parrafo.innerHTML = '<p>Parrafo cambiado exitosamente con innnerHTML (DOM)</p>';
}

//2do punto del taller
function clickboton(){
    let div = document.getElementById("divPto2");

    div.textContent = "Click en el botón";
}

//3er punto del taller
let cont = 0;
function contadorClick(){
    let contar = document.getElementById("contador");
    cont++;

    contar.textContent = cont;
}

//4to punto del taller
function opcionElegida(){
    let seleccion = document.getElementById("selectPto4").value;
    let resultado = document.getElementById("resultado");

    if(seleccion == ""){
        resultado.textContent = "No has elegido nada aún..."
    }else{
        resultado.innerHTML = "La opción elegida fue: <strong>"+ seleccion +"</strong>";
    }
}

//5to punto del taller
function mostrarInput(){
    let entrada = document.getElementById("textpto5").value;
    let resultado = document.getElementById("resultadoPto5");

    if(entrada == ""){
        resultado.textContent = "No has escrito nada aún...";
    }else{
        resultado.innerHTML = "El input de texto fue: <strong>"+ entrada +"</strong>"
    }

}

//6to punto del taller 
function cambDisInpt(){
    let input = document.getElementById("textpto6");

    input.style.backgroundColor = "#CC6666";
    input.style.fontWeight = "bold";
}

//7to punto del taller 
function ayudaEmail(){
    let ayuda = document.getElementById("ayudaE");

    ayuda.innerHTML = "Debe ingresar un correo como el siguiente por ejemplo: <u><em><strong>example@domain.com</strong></em></u>";
}

//8vo punto del taller 
function validarNombre(){
    let nombre = document.getElementById("namepto8").value;

    if(nombre == ""){
        alert("Error, Debe ingresar su nombre...");
    }
}

//9no punto del taller 
function validarContra(){
    let contra = document.getElementById("contrapto9").value;

    if(contra == ""){
        return;
    }else if(contra.length < 6){
        alert("Error, Debe ingresar una contraseña con más caracteres (más de 6)...");
    }
}

//10mo punto del taller