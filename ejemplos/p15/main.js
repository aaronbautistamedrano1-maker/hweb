var form = document.getElementById('formulario');
var mensaje5 = '';

function validar_color() {
    let seleccionado = document.querySelector('input[name="color"]:checked');
    let sinErrores = true;
    if (!seleccionado) {
        mensaje5 = "Debes seleccionar un color.";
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

    if (!validar_color()) {
        divErrores.innerHTML += '<p>' + mensaje5 + '</p>';
        hayErrores = true;
    }

    if (!hayErrores) {
        this.submit();
    }
});