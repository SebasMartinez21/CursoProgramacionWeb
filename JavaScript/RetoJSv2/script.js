function focusNombre(){
    let nombre = document.getElementById("nombre").value.trim();

    if(nombre !== ""){
        alert(nombre.toUpperCase());
    }
}

function habilitaEnvio(){
    let apellido = document.getElementById("apellido").value.trim();
    let boton = document.getElementById("btnEnviar");

    if(apellido.length > 0){
        boton.disabled = false;
    }else{
        boton.disabled = true;
    }
}

function validarSiNo(){
    let radioSi = document.getElementById("radioSi");
    let radioNo = document.getElementById("radioNo");
    let extra = document.getElementById("opcionesExtra");

    if(radioSi.checked){
        extra.style.display = "block";
    }else if(radioNo.checked){
        extra.style.display = "none";
    }
}

function validarError(){
    let valido = true;
    let boton = document.getElementById("btnEnviar");
    let radios = document.getElementsByName("concurso");
    let error = document.getElementById("errorRadio");
    let seleccionado = false;

    for(radio of radios){
        if(radio.checked)
            seleccionado = true;
    }

    if(!seleccionado){
        error.textContent = "Debe seleccionar una opción";
        valido = false;
    }else{
        error.textContent = "";
    }

    if (valido){
        boton.disabled = false;
    }else{
        boton.disabled = true;
    }
}

function validarCorreo(){
    let boton = document.getElementById("btnEnviar")
    let correo = document.getElementById("email").value.trim();
    let valido = false;

    if (correo !== ""){
        for(let i = 0; i < correo.length; i++){
            if(correo[i] == "@"){
                valido = true;
            }
        }
        
        if(!valido){
            alert("Ingrese un email válido");
            boton.disabled = true;
        }else{
            boton.disabled = false;
        }

    }else{
        alert("Debe ingresar un correo electrónico, por favor");
    }
}

function confirmarPasswords(){
    let password = document.getElementById("password");
    let confirmPass = document.getElementById("confirmPassword");

    let p1 = password.value;
    let p2 = confirmPass.value;

    if(p1 === "" && p2 === ""){
        password.classList.remove("valido", "invalido");
        confirmPassword.classList.remove("valido", "invalido");
    }else if(p1.length > 0 && p2 === ""){
        password.classList.remove("valido", "invalido");
        confirmPassword.classList.remove("valido", "invalido");
    }else if(p1 === p2){
        password.classList.remove("invalido");
        confirmPassword.classList.remove("invalido");

        password.classList.add("valido");
        confirmPassword.classList.add("valido");
    }else{
        password.classList.remove("valido");
        confirmPassword.classList.remove("valido");
        
        password.classList.add("invalido");
        confirmPassword.classList.add("invalido");
    }
}