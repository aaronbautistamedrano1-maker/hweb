var form = document.getElementById('formulario');
var mensaje3 = '';

function validar_telefono() {
    let entrada = document.getElementById("telefono").value;
    let sinErrores = true;
    let regexTel = /^[0-9]{10}$/;
    if (entrada.trim() === "" || !regexTel.test(entrada)) {
        mensaje3 = "El teléfono no puede estar vacío y debe tener exactamente 10 dígitos.";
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

    if (!validar_telefono()) {
        divErrores.innerHTML += '<p>' + mensaje3 + '</p>';
        hayErrores = true;
    }

    if (!hayErrores) {
        this.submit();
    }
});