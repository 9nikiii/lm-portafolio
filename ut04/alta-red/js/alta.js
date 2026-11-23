// alta.js · Validaciones a medida del alta en la red del centro (setCustomValidity).

const nacimiento = document.getElementById("nacimiento");
const clave = document.getElementById("clave");
const clave2 = document.getElementById("clave2");
const usuario = document.getElementById("usuario");
const EDAD_MINIMA = 16;

// La fecha de nacimiento no puede ser futura: max = hoy (hora local, no UTC).
const hoy = new Date();
const pad = (n) => String(n).padStart(2, "0");
nacimiento.max = `${hoy.getFullYear()}-${pad(hoy.getMonth() + 1)}-${pad(hoy.getDate())}`;

// ---- Edad mínima calculada a partir de la fecha de nacimiento ----
function calcularEdad(a, m, d) {
  let edad = hoy.getFullYear() - a;
  // Si este año todavía no ha llegado su cumpleaños, tiene un año menos
  const yaCumplio = hoy.getMonth() + 1 > m || (hoy.getMonth() + 1 === m && hoy.getDate() >= d);
  if (!yaCumplio) edad--;
  return edad;
}

function comprobarEdad() {
  let mensaje = "";
  if (nacimiento.value) {
    const [a, m, d] = nacimiento.value.split("-").map(Number);
    if (calcularEdad(a, m, d) < EDAD_MINIMA) {
      mensaje = `Debes tener al menos ${EDAD_MINIMA} años para darte de alta en la red.`;
    }
  }
  nacimiento.setCustomValidity(mensaje); // "" = válido
}
nacimiento.addEventListener("input", comprobarEdad);
nacimiento.addEventListener("change", comprobarEdad);

// ---- Las contraseñas coinciden ----
function comprobarClaves() {
  clave2.setCustomValidity(
    clave2.value && clave2.value !== clave.value ? "Las contraseñas no coinciden." : ""
  );
}
clave.addEventListener("input", comprobarClaves);
clave2.addEventListener("input", comprobarClaves);

// ---- La contraseña no puede contener el nombre de usuario ----
// (regla que depende de DOS campos: un pattern no puede expresarla)
function comprobarClaveUsuario() {
  const contieneUsuario = usuario.value.length >= 4 &&
    clave.value.toLowerCase().includes(usuario.value.toLowerCase());
  clave.setCustomValidity(contieneUsuario ? "La contraseña no puede contener tu nombre de usuario." : "");
}
clave.addEventListener("input", comprobarClaveUsuario);
usuario.addEventListener("input", comprobarClaveUsuario);
