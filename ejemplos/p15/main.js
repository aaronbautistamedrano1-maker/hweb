var form = document.getElementById('formulario');
var mensaje1 = '';

function validar_nombre() {
    let entrada = document.getElementById("nombre").value;
    let sinErrores = true;
    if (entrada.trim() === "" || entrada.length > 100) {
        mensaje1 = "El campo de nombre no puede estar vacío y debe tener máximo 100 caracteres.";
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

    if (!validar_nombre()) {
        divErrores.innerHTML += '<p>' + mensaje1 + '</p>';
        hayErrores = true;
    }

    if (!hayErrores) {
        this.submit();
    }
});