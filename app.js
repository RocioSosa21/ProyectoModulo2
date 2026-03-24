// =======================
// 📚 SECCIÓN LITERATURA
// =======================

// 🔹 Elementos del DOM
const inputLibro = document.getElementById("libroInput");
const genero = document.getElementById("genero");
const listaContainer = document.getElementById("listaLibros");

const selectorLista = document.getElementById("selectorLista");
const nombreListaInput = document.getElementById("nombreLista");
const btnCrearLista = document.getElementById("crearLista");
const btnAgregar = document.getElementById("agregarLibro");

// 🔹 Estructura de datos (objeto con listas)
let listas = {};


// =======================
// 📌 EVENTOS
// =======================

// ✔ Agregar libro (solo si existe el botón)
if (btnAgregar) {
    btnAgregar.addEventListener("click", agregarLibro);
}

// ✔ Crear lista (validado)
if (btnCrearLista) {
    btnCrearLista.addEventListener("click", () => {
        const nombre = nombreListaInput.value.trim();

        if (nombre === "") return;

        if (!listas[nombre]) {
            listas[nombre] = [];
            actualizarSelector();
        }

        nombreListaInput.value = "";
    });
}

// ✔ Cambiar lista seleccionada
if (selectorLista) {
    selectorLista.addEventListener("change", mostrarLibros);
}


// =======================
// ⚙ FUNCIONES
// =======================

// 🔹 Actualizar selector de listas
function actualizarSelector() {
    if (!selectorLista) return;

    selectorLista.innerHTML = "";

    Object.keys(listas).forEach(nombre => {
        const option = document.createElement("option");
        option.value = nombre;
        option.textContent = nombre;
        selectorLista.appendChild(option);
    });

    mostrarLibros();
}

// 🔹 Agregar libro
function agregarLibro() {
    const nombre = inputLibro.value.trim();
    const listaActual = selectorLista.value;

    if (nombre === "") return;

    if (!listaActual) {
        alert("Primero creá o seleccioná una lista");
        return;
    }

    listas[listaActual].push({
        nombre: nombre,
        genero: genero.value,
        leido: false
    });

    inputLibro.value = "";
    mostrarLibros();
}

// 🔹 Mostrar libros
function mostrarLibros() {
    if (!listaContainer || !selectorLista) return;

    listaContainer.innerHTML = "";

    const listaActual = selectorLista.value;
    if (!listaActual) return;

    listas[listaActual].forEach((libro, index) => {
        const div = document.createElement("div");
        div.classList.add("item");

        // 📌 Texto del libro
        const texto = document.createElement("span");
        texto.textContent = `${libro.nombre} - (${libro.genero})`;

        // ✔ Si está leído
        if (libro.leido) {
            texto.classList.add("leido");

            const estado = document.createElement("span");
            estado.textContent = " ✔ Finalizado";
            estado.classList.add("finalizado");

            texto.appendChild(estado);
        }

        // ✔ Botón marcar como leído
        const btnLeido = document.createElement("button");
        btnLeido.textContent = libro.leido ? "↩" : "✔";

        btnLeido.onclick = () => {
            libro.leido = !libro.leido;
            mostrarLibros();
        };

        // ❌ Botón eliminar
        const btnEliminar = document.createElement("button");
        btnEliminar.textContent = "Eliminar";

        btnEliminar.onclick = () => {
            listas[listaActual].splice(index, 1);
            mostrarLibros();
        };

        div.appendChild(texto);
        div.appendChild(btnLeido);
        div.appendChild(btnEliminar);

        listaContainer.appendChild(div);
    });
}


// =======================
// 🧮 SECCIÓN CALCULADORA
// =======================

const pantalla = document.getElementById("pantalla");

// ✔ Solo ejecuta si existe la calculadora
if (pantalla) {
    const botones = document.querySelectorAll(".calc-botones button");
    let operacion = "";

    botones.forEach(boton => {
        boton.addEventListener("click", () => {
            const valor = boton.textContent;

            if (valor === "C") {
                operacion = "";
                pantalla.textContent = "0";
            } 
            else if (valor === "←") {
                operacion = operacion.slice(0, -1);
                pantalla.textContent = operacion || "0";
            } 
            else if (valor === "=") {
                try {
                    operacion = eval(operacion).toString();
                    pantalla.textContent = operacion;
                } catch {
                    pantalla.textContent = "Error";
                    operacion = "";
                }
            } 
            else {
                operacion += valor;
                pantalla.textContent = operacion;
            }
        });
    });
}