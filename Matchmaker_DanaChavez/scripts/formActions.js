const NACIONALIDADES_ACEPTADAS = [
    {key: 'AU', name: "Australia"},
    {key: 'BR', name: "Brasil"},
    {key: 'CA', name: "Canadá"},
    {key: 'CH', name: "Suiza"},
    {key: 'DE', name: "Alemania"},
    {key: 'DK', name: "Dinamarca"},
    {key: 'ES', name: "España"},
    {key: 'FI', name: "Finlandia"},
    {key: 'FR', name: "Francia"},
    {key: 'GB', name: "Reino Unido"},
    {key: 'IE', name: "Irlanda"},
    {key: 'IN', name: "India"},
    {key: 'IR', name: "Irán"},
    {key: 'MX', name: "México"},
    {key: 'NL', name: "Países Bajos"},
    {key: 'NO', name: "Noruega"},
    {key: 'NZ', name: "Nueva Zelanda"},
    {key: 'RS', name: "Serbia"},
    {key: 'TR', name: "Turquía"},
    {key: 'UA', name: "Ucrania"},
    {key: 'US', name: "Estados Unidos"},
];

window.onload = function() {
    llenarNacionalidad();
    configurarListeners();
}

function llenarNacionalidad() {
    const nacionalidad = document.getElementById("nationality");
    for(let {key, name} of NACIONALIDADES_ACEPTADAS) {
        const option = document.createElement("option");
        option.value = key;
        option.innerHTML = name;
        nacionalidad.appendChild(option);
    }
}

function configurarListeners() {
    const inputs = document.querySelectorAll("input, select");

    for (let input of inputs) {
        input.addEventListener('focus', manejarFoco);
        input.addEventListener('blur', manejarBlur);

        if (input.id === 'first-name' || input.id === 'last-name') {
            input.addEventListener('input', validarTexto);
        }

        if (input.id === 'email') {
            input.addEventListener('input', validarEmail);
        }
    }
}

function manejarFoco(evento) {
    evento.target.classList.add("selected");
    const idInput = evento.target.id;
    const label = document.querySelector(`label[for="${idInput}"]`);
    if (label) {
        label.classList.add("active-label");
    }
}

function manejarBlur(evento) {
    evento.target.classList.remove("selected");
    const idInput = evento.target.id;
    const label = document.querySelector(`label[for="${idInput}"]`);
    if (label) {
        label.classList.remove("active-label");
    }
}

function validarTexto(evento) {
    const input = evento.target;
    const valor = input.value;
    const regexSoloLetras = /^[a-zA-ZÁ-ÿ\u00f1\u00d1\s]+$/;

    if (valor.trim() === "") {
        marcarError(input);
        return;
    }

    if (!regexSoloLetras.test(valor)) {
        marcarError(input);
    } else {
        marcarExito(input);
    }
}

function validarEmail(evento) {
    const input = evento.target;
    const valor = input.value;

    const regexEmail = /^[^\s@]+@[^\s@]+\.com$/;

    if (valor.trim() === "") {
        marcarError(input);
        return;
    }

    if (!regexEmail.test(valor)) {
        marcarError(input);
    } else {
        marcarExito(input);
    }
}

function marcarError(input) {
    input.classList.add("input-error");
    input.classList.remove("input-success");
}

function marcarExito(input) {
    input.classList.add("input-success");
    input.classList.remove("input-error");
}