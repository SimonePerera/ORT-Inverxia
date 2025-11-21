// src/interface/Simulador.js
import {
  verificarAutenticacion,
  cerrarSesion,
  cargarNombreUsuario,
} from "./utils.js";

// Verificar autenticación
verificarAutenticacion();

// Lista de activos disponible solo para el simulador
const ACTIVOS = [
  { simbolo: "USDT", nombre: "Dólar Americano" },
  { simbolo: "AAPL", nombre: "Apple Inc." },
  { simbolo: "AU", nombre: "Oro" },
  { simbolo: "TSLA", nombre: "Tesla Motors" },
  { simbolo: "AMZN", nombre: "Amazon" },
  { simbolo: "GOOG", nombre: "Alphabet Inc." },
  { simbolo: "MC", nombre: "MichiCorp" },
  { simbolo: "MSFT", nombre: "Microsoft" },
];

// --- Referencias al DOM ---
const FORM_SIMULACION = document.getElementById("formGanancias");
const SELECT_SIMULADORACT = document.getElementById("activoSimulador");
const INPUT_INITIAL = document.getElementById("initialAmount");
const INPUT_APR = document.getElementById("apr");
const SELECT_PERIODO = document.getElementById("periodYears");
const R_INTERES = document.getElementById("rInteres");
const R_DEPOSITOS = document.getElementById("rDepositos");
const R_IMPORTE = document.getElementById("rImporte");
const ESTADO_CALCULO = document.getElementById("estadoCalculo");

// Si por algún motivo no existe el formulario, no seguimos
if (!FORM_SIMULACION) {
  console.warn("No se encontró el formulario de simulación");
}

// Poblar combo de activos
if (SELECT_SIMULADORACT) {
  SELECT_SIMULADORACT.innerHTML =
    '<option value="">Seleccione un activo</option>';
  ACTIVOS.forEach((activo) => {
    const option = document.createElement("option");
    option.value = activo.simbolo;
    option.textContent = `${activo.simbolo} - ${activo.nombre}`;
    SELECT_SIMULADORACT.appendChild(option);
  });
}

// Formatear con símbolo dinámico
function toMoney(n, simbolo) {
  return (
    Number(n).toLocaleString("es-UY", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }) +
    " " +
    simbolo
  );
}

if (FORM_SIMULACION) {
  FORM_SIMULACION.addEventListener("submit", (e) => {
    e.preventDefault();

    const simbolo = SELECT_SIMULADORACT.value; // símbolo actual del select

    if (!simbolo) {
      ESTADO_CALCULO.textContent = "Seleccioná un activo para simular.";
      ESTADO_CALCULO.classList.remove("visually-hidden");
      return;
    }

    const P = Number.parseFloat(INPUT_INITIAL.value);
    const apr = Number.parseFloat(INPUT_APR.value); // % anual ingresado
    const dias = Number.parseInt(SELECT_PERIODO.value, 10); // plazo en días del select

    if (!Number.isFinite(P) || P < 0) {
      ESTADO_CALCULO.textContent =
        "El monto inicial debe ser un número válido.";
      ESTADO_CALCULO.classList.remove("visually-hidden");
      return;
    }
    if (!Number.isFinite(apr) || apr < 0) {
      ESTADO_CALCULO.textContent =
        "La tasa anual (APR) debe ser un número válido.";
      ESTADO_CALCULO.classList.remove("visually-hidden");
      return;
    }
    if (!Number.isInteger(dias) || dias <= 0) {
      ESTADO_CALCULO.textContent =
        "Seleccioná un período de plazo fijo válido.";
      ESTADO_CALCULO.classList.remove("visually-hidden");
      return;
    }

    ESTADO_CALCULO.classList.add("visually-hidden");

    // Interés simple proporcional al plazo:
    // FV = P * (1 + r_anual * (días / 365))
    const r = apr / 100;
    const t = dias / 365;
    const FV = P * (1 + r * t);

    const intereses = FV - P;
    const depositos = 0; // por ahora sin depósitos periódicos

    // Actualizar UI de resultados con el símbolo ACTUAL
    R_INTERES.textContent = toMoney(intereses, simbolo);
    if (R_DEPOSITOS) {
      R_DEPOSITOS.textContent = toMoney(depositos, simbolo);
    }
    R_IMPORTE.textContent = toMoney(FV, simbolo);

    // Mensaje aclaratorio: es una estimación
    ESTADO_CALCULO.textContent = `Simulación lista. Capital final estimado: ${toMoney(
      FV,
      simbolo,
    )}. Intereses: ${toMoney(
      intereses,
      simbolo,
    )}. Este cálculo es solo un estimado en caso de no tocar la inversión durante el período seleccionado.`;
    ESTADO_CALCULO.classList.remove("visually-hidden");
  });
}

// ------------------
// CONFIGURACIÓN DE USUARIO Y LOGOUT
// ------------------

cargarNombreUsuario("user");

// Configurar botón de logout
const LOGOUT = document.getElementById("logout");
if (LOGOUT) {
  LOGOUT.addEventListener("click", cerrarSesion);
}

//SP
// El importe inicial en resultados ahora se calcula correctamente y se muestra en la moneda del activo seleccionado.
// No se borran los datos del formulario al simular, para poder reajustar parámetros.
// Se añade un mensaje aclarando que esto es solo una estimación.
