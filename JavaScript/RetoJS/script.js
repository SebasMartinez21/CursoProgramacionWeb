document.getElementById("nombre").addEventListener("blur", function() {

    let texto = this.value.trim();

    if (texto !== "") {
        alert(texto.toUpperCase());
    }

});

document.getElementById("apellido").addEventListener("input", function() {

    let apellido = this.value.trim();
    let boton = document.getElementById("btnEnviar");

    if (apellido.length > 0) {
        boton.disabled = false;
    } else {
        boton.disabled = true;
    }

});

let radioSi = document.getElementById("radioSi");
let radioNo = document.getElementById("radioNo");
let opciones = document.getElementById("opcionesExtra");

radioSi.addEventListener("change", function() {
    if (this.checked) {
        opciones.style.display = "block";
    }
});

radioNo.addEventListener("change", function() {
    if (this.checked) {
        opciones.style.display = "none";
    }
});



document.getElementById("miFormulario").addEventListener("submit", function(e) {

    e.preventDefault(); // Evita que se envíe el formulario

    let nombre = document.getElementById("nombre").value.trim();
    let apellido = document.getElementById("apellido").value.trim();
    let email = document.getElementById("email").value.trim();
    let fecha = document.getElementById("fecha").value;
    let password = document.getElementById("password").value;
    let confirmPassword = document.getElementById("confirmPassword").value;
    let radios = document.getElementsByName("curso");
    let errorRadio = document.getElementById("errorRadio");

    let valido = true;

    // 🔹 Validar nombre
    if (nombre === "") {
        alert("El nombre es obligatorio");
        valido = false;
    }

    // 🔹 Validar apellido
    if (apellido === "") {
        alert("El apellido es obligatorio");
        valido = false;
    }

    // 🔹 Validar email con regex
    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!regexEmail.test(email)) {
        alert("Ingrese un email válido");
        valido = false;
    }

    // 🔹 Validar fecha
    if (fecha === "") {
        alert("Seleccione una fecha");
        valido = false;
    }

    // 🔹 Validar radio
    let seleccionado = false;
    for (let radio of radios) {
        if (radio.checked) {
            seleccionado = true;
        }
    }

    if (!seleccionado) {
        errorRadio.textContent = "Debe seleccionar una opción";
        valido = false;
    } else {
        errorRadio.textContent = "";
    }

    // 🔹 Validar contraseña
    if (password.length < 8) {
        alert("La contraseña debe tener mínimo 8 caracteres");
        valido = false;
    }

    // 🔹 Validar que coincidan
    if (password !== confirmPassword) {
        alert("Las contraseñas no coinciden");
        valido = false;
    }

    if (valido) {
        alert("Formulario enviado correctamente 🚀");
        this.submit();
    }

});




let password = document.getElementById("password");
let confirmPassword = document.getElementById("confirmPassword");

function validarPasswords() {

    let pass1 = password.value;
    let pass2 = confirmPassword.value;

    // Si alguno está vacío, no pintamos nada
    if (pass1 === "" || pass2 === "") {
        password.classList.remove("valido", "invalido");
        confirmPassword.classList.remove("valido", "invalido");
        return;
    }

    if (pass1 === pass2) {
        password.classList.add("valido");
        confirmPassword.classList.add("valido");

        password.classList.remove("invalido");
        confirmPassword.classList.remove("invalido");
    } else {
        password.classList.add("invalido");
        confirmPassword.classList.add("invalido");

        password.classList.remove("valido");
        confirmPassword.classList.remove("valido");
    }
}

// Validación en tiempo real
password.addEventListener("input", validarPasswords);
confirmPassword.addEventListener("input", validarPasswords);