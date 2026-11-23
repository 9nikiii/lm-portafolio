// cita.js · Validaciones a medida del formulario de cita del taller.
// Se carga con defer en el <head>: cuando se ejecuta, el HTML ya está leído
// y los elementos existen. Todas las reglas usan setCustomValidity(), así el
// navegador muestra el mensaje en la misma burbuja que los errores nativos,
// bloquea el envío y el campo cuenta como :invalid para el CSS y los lectores.

const fecha = document.getElementById("fecha");
const quiereCuenta = document.getElementById("quiere-cuenta");
const datosCuenta = document.getElementById("datos-cuenta");
const clave = document.getElementById("clave");
const clave2 = document.getElementById("clave2");
const averia = document.getElementById("averia");
const contador = document.getElementById("contador");
const dni = document.getElementById("dni");

// Convierte una fecha a texto aaaa-mm-dd con la hora LOCAL
// (toISOString() usa UTC y de madrugada podría devolver otro día).
function aTextoISO(d) {
  const mes = String(d.getMonth() + 1).padStart(2, "0");
  const dia = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${mes}-${dia}`;
}

// ---- Regla 1 · Fecha mínima: mañana ----
// Con min, el navegador rechaza por sí mismo las fechas anteriores (rangeUnderflow).
const manana = new Date();
manana.setDate(manana.getDate() + 1); // setDate ajusta solo el cambio de mes/año
fecha.min = aTextoISO(manana);

// ---- Regla 2 · Domingos cerrados ----
function comprobarDomingo() {
  let mensaje = "";
  if (fecha.value) {
    // fecha.value llega como "aaaa-mm-dd". Se construye la fecha con números
    // (hora local); new Date("aaaa-mm-dd") se interpretaría en UTC.
    const [a, m, d] = fecha.value.split("-").map(Number);
    if (new Date(a, m - 1, d).getDay() === 0) { // 0 = domingo
      mensaje = "El taller cierra los domingos. Elige otro día.";
    }
  }
  fecha.setCustomValidity(mensaje); // "" limpia el error si ya es válido
}
fecha.addEventListener("input", comprobarDomingo);
fecha.addEventListener("change", comprobarDomingo);

// ---- Regla 3 · Cuenta opcional ----
// Un fieldset disabled desactiva todos sus campos: no se validan ni se envían.
quiereCuenta.addEventListener("change", () => {
  datosCuenta.disabled = !quiereCuenta.checked;
  if (quiereCuenta.checked) {
    clave.focus(); // lleva al usuario directamente al primer campo nuevo
  }
});

// ---- Regla 4 · Las contraseñas coinciden ----
// El formato (8+ caracteres, letras y números) lo valida el pattern del HTML;
// aquí solo se comprueba que la repetición sea igual.
function comprobarClaves() {
  clave2.setCustomValidity(
    clave2.value && clave2.value !== clave.value ? "Las contraseñas no coinciden." : ""
  );
}
clave.addEventListener("input", comprobarClaves);
clave2.addEventListener("input", comprobarClaves);

// ---- Contador de caracteres de la avería ----
function actualizarContador() {
  contador.textContent = `${averia.value.length} / 500 caracteres`;
}
averia.addEventListener("input", actualizarContador);
actualizarContador(); // por si el navegador recuerda el texto al recargar

// ---- Ampliación · Letra del DNI ----
// El pattern solo comprueba el formato (8 cifras + letra). Que la letra sea la
// correcta depende de un cálculo (número % 23), algo que una expresión regular
// no puede hacer: solo se puede validar con script (y otra vez en el servidor).
const LETRAS_DNI = "TRWAGMYFPDXBNJZSQVHLCKE";
function comprobarLetraDNI() {
  let mensaje = "";
  // Solo si el formato ya es correcto; si no, dejamos el mensaje nativo del pattern.
  if (/^[0-9]{8}[A-Za-z]$/.test(dni.value)) {
    const numero = Number(dni.value.slice(0, 8));
    const letra = dni.value.slice(8).toUpperCase();
    if (LETRAS_DNI[numero % 23] !== letra) {
      mensaje = "La letra del DNI no corresponde a ese número.";
    }
  }
  dni.setCustomValidity(mensaje);
}
dni.addEventListener("input", comprobarLetraDNI);
