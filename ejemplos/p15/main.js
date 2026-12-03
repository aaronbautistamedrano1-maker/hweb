var form = document.getElementById('formulario');
var mensaje4 = '';

function validar_razon() {
    let entrada = document.getElementById("razon").value;
    let sinErrores = true;
    if (entrada.length > 250) {
        mensaje4 = "La historia no puede tener más de 250 caracteres.";
        sinErrores = false;
    }
    return sinErrores;
}

form.addEventListener('submit', function(event) {
    event.preventDefault();
    let hayErrores = false;
    let divErrores = document.getElementById("errores");
    if (!divErrores) {
        divErrores = document.createElement("div");
        divErrores.id = "errores";
        divErrores.style.color = "red";
        divErrores.style.fontWeight = "bold";
        form.prepend(divErrores);
    }
    divErrores.innerHTML = "";

    if (!validar_razon()) {
        divErrores.innerHTML += '<p>' + mensaje4 + '</p>';
        hayErrores = true;
    }

    if (!hayErrores) {
        this.submit();
    }
});