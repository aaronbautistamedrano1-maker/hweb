var form = document.getElementById('formulario');
var mensaje2 = '';

function validar_email() {
    let entrada = document.getElementById("email").value;
    let sinErrores = true;
    if (entrada.trim() === "" || entrada.length > 50) {
        mensaje2 = "El correo no puede estar vacío y debe tener máximo 50 caracteres.";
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

    if (!validar_email()) {
        divErrores.innerHTML += '<p>' + mensaje2 + '</p>';
        hayErrores = true;
    }

    if (!hayErrores) {
        this.submit();
    }
});