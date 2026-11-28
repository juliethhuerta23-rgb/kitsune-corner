/* Kitsune Corner - JavaScript básico
   1) Menú móvil   2) Validación del formulario de contacto */

// ---------- 1) Menú móvil: muestra/oculta el menú al pulsar el botón ----------
var boton = document.querySelector(".menu-boton");
var menu = document.querySelector(".menu");

if (boton && menu) {
  boton.addEventListener("click", function () {
    menu.classList.toggle("abierto");
  });
}

// ---------- 2) Validación del formulario ----------
var form = document.getElementById("form-contacto");

if (form) {
  form.addEventListener("submit", function (e) {
    e.preventDefault(); // evita que la página se recargue

    var nombre = form.nombre.value.trim();
    var correo = form.correo.value.trim();
    var asunto = form.asunto.value;
    var mensaje = form.mensaje.value.trim();
    var errores = [];

    if (nombre.length < 3) {
      errores.push("El nombre debe tener al menos 3 caracteres.");
    }
    if (!correo.includes("@") || !correo.includes(".")) {
      errores.push("Escribe un correo válido.");
    }
    if (asunto === "") {
      errores.push("Selecciona un asunto.");
    }
    if (mensaje.length < 10) {
      errores.push("El mensaje debe tener al menos 10 caracteres.");
    }

    var aviso = document.getElementById("exito");
    aviso.classList.add("visible");

    if (errores.length > 0) {
      aviso.classList.add("error-aviso");
      aviso.textContent = errores.join(" ");
    } else {
      aviso.classList.remove("error-aviso");
      aviso.textContent = "¡Gracias, " + nombre + "! Recibimos tu mensaje.";
      form.reset();
    }
  });
}
