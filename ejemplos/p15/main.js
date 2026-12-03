var form = document.getElementById('formulario');
var mensaje7 = '';

function validar_talla() {
    let entrada = document.getElementById("talla").value;
    let sinErrores = true;
    if (entrada === "") {
        mensaje7 = "Debes seleccionar una talla.";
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

    if (!validar_talla()) {
        divErrores.innerHTML += '<p>' + mensaje7 + '</p>';
        hayErrores = true;
    }

    if (!hayErrores) {
        this.submit();
    }
});