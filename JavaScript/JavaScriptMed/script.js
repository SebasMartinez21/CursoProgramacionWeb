/*
function suma(){
    let a1 = document.getElementById("a1").value;
    let a2 = document.getElementById("a2").value;

    a1 = parseFloat(a1)
    a2 = parseFloat(a2)

    alert(a1 + a2)
}
function resta(){
    let a1 = document.getElementById("a1").value;
    let a2 = document.getElementById("a2").value;

    a1 = parseFloat(a1)
    a2 = parseFloat(a2)

    alert(a1 - a2)
}
function multi(){
    let a1 = document.getElementById("a1").value;
    let a2 = document.getElementById("a2").value;

    a1 = parseFloat(a1)
    a2 = parseFloat(a2)

    alert(a1 * a2)
}
function divi(){
    let a1 = document.getElementById("a1").value;
    let a2 = document.getElementById("a2").value;

    a1 = parseFloat(a1)
    a2 = parseFloat(a2)

    if(a2 == 0){
        alert("No se puede dividir entre 0...")
    }else{
        alert(a1/a2)
    }
}*/

function operacion(){
    let a1 = document.getElementById("a1").value;
    let a2 = document.getElementById("a2").value;

    a1 = parseFloat(a1);
    a2 = parseFloat(a2);

    let valor = document.getElementById("operacion").value

    switch(valor){
        case "suma":
            var resultado = a1 + a2
            break;
        case "resta":
            var resultado = a1 - a2
            break;
        case "multiplicacion":
            var resultado = a1 * a2
            break;
        case "division":
            if(a2 == 0){
                alert("No se puede divir entre 0...")
            }else{
                var resultado = a1 / a2
            }
            break;
    }
    alert(resultado)
}

//Hacer reto - 4 tecnologias del lado del cliente diapositiva