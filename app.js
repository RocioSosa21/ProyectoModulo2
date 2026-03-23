// =======================
// 📚 LISTA DE LIBROS
// =======================

// Elementos
const inputLibro = document.getElementById("libroInput");
const genero = document.getElementById("genero");
const btnAgregar = document.getElementById("agregarLibro");
const lista = document.getElementById("listaLibros");

if (inputLibro && genero && btnAgregar && lista) {

    let libros = [];

    function agregarLibro() {
        const nombreLibro = inputLibro.value.trim();
        const tipoGenero = genero.value;

        if (nombreLibro === "") {
            alert("Escribe un libro");
            return;
        }

        const libro = {
            nombre: nombreLibro,
            genero: tipoGenero,
            leido: false
        };

        libros.push(libro);
        renderizarLibros();

        inputLibro.value = "";
    }

    function renderizarLibros() {
        lista.innerHTML = "";

        libros.forEach((libro, index) => {
            const li = document.createElement("li");

            li.textContent = `${libro.nombre} - (${libro.genero})`;

            if (libro.leido) {
                li.style.textDecoration = "line-through";
            }

            li.addEventListener("click", () => {
                libro.leido = !libro.leido;
                renderizarLibros();
            });

            const btnEliminar = document.createElement("button");
            btnEliminar.textContent = "Eliminar";

            btnEliminar.addEventListener("click", (e) => {
                e.stopPropagation();
                libros.splice(index, 1);
                renderizarLibros();
            });

            li.appendChild(btnEliminar);
            lista.appendChild(li);
        });
    }

    btnAgregar.addEventListener("click", agregarLibro);
}


// =======================
// NUEVA CALCULADORA
// =======================

const pantalla = document.getElementById("pantalla");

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