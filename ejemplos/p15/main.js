var form = document.getElementById('formulario');
var mensaje6 = '';

function validar_caracteristicas() {
    let seleccionados = document.querySelectorAll('input[name="features[]"]:checked');
    let sinErrores = true;
    if (seleccionados.length === 0) {
        mensaje6 = "Debes seleccionar al menos una característica.";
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

    if (!validar_caracteristicas()) {
        divErrores.innerHTML += '<p>' + mensaje6 + '</p>';
        hayErrores = true;
    }

    if (!hayErrores) {
        this.submit();
    }
});