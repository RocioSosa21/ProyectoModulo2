
// =======================
// 🧮 CALCULADORA
// =======================

// Capturar elementos
const num1 = document.getElementById("num1");
const num2 = document.getElementById("num2");
const resultado = document.getElementById("resultado");

// Botones
const btnSumar = document.getElementById("sumar");
const btnRestar = document.getElementById("restar");
const btnMultiplicar = document.getElementById("multiplicar");
const btnDividir = document.getElementById("dividir");

// Función calcular
function calcular(operacion) {
    const valor1 = parseFloat(num1.value);
    const valor2 = parseFloat(num2.value);

    if (isNaN(valor1) || isNaN(valor2)) {
        resultado.textContent = "Error";
        return;
}

    let res;

    switch (operacion) {
        case "+":
        res = valor1 + valor2;
        break;
        case "-":
        res = valor1 - valor2;
        break;
        case "*":
        res = valor1 * valor2;
        break;
        case "/":
        if (valor2 === 0) {
            resultado.textContent = "No se puede dividir por 0";
            return;
        }
        res = valor1 / valor2;
        break;
}

    resultado.textContent = res;
}

// Eventos
btnSumar.addEventListener("click", () => calcular("+"));
btnRestar.addEventListener("click", () => calcular("-"));
btnMultiplicar.addEventListener("click", () => calcular("*"));
btnDividir.addEventListener("click", () => calcular("/"));


// =======================
// 📚 LISTA DE LIBROS
// =======================

// Elementos
const inputLibro = document.getElementById("libroInput");
const genero = document.getElementById("genero");
const btnAgregar = document.getElementById("agregarLibro");
const lista = document.getElementById("listaLibros");

// Array para guardar libros
let libros = [];

// Función agregar libro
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

// Renderizar lista
function renderizarLibros() {
    lista.innerHTML = "";

    libros.forEach((libro, index) => {
    const li = document.createElement("li");

    li.textContent = `${libro.nombre} - (${libro.genero})`;

    // Marcar como leído
    if (libro.leido) {
        li.style.textDecoration = "line-through";
    }

    li.addEventListener("click", () => {
        libro.leido = !libro.leido;
        renderizarLibros();
    });

    // Botón eliminar
    const btnEliminar = document.createElement("button");
    btnEliminar.textContent = "Eliminar";

    btnEliminar.addEventListener("click", (e) => {
      e.stopPropagation(); // evita que se marque como leído
        libros.splice(index, 1);
        renderizarLibros();
    });

    li.appendChild(btnEliminar);
    lista.appendChild(li);
    });
}

// Evento agregar
btnAgregar.addEventListener("click", agregarLibro);
