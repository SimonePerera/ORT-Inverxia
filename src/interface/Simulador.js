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

// --- Auxiliares de validación ---
function validarActivo(simbolo, estadoEl) {
  if (!simbolo) {
    estadoEl.textContent = "Seleccioná un activo para simular.";
    estadoEl.classList.remove("text-success");
    estadoEl.classList.add("text-danger");
    estadoEl.classList.remove("visually-hidden");
    return false;
  }
  return true;
}

function validarMontoInicial(P, estadoEl) {
  if (!Number.isFinite(P) || P < 0) {
    estadoEl.textContent = "El monto inicial debe ser un número válido.";
    estadoEl.classList.remove("text-success");
    estadoEl.classList.add("text-danger");
    estadoEl.classList.remove("visually-hidden");
    return false;
  }
  return true;
}

function validarAPR(apr, estadoEl) {
  if (!Number.isFinite(apr) || apr < 0) {
    estadoEl.textContent = "La tasa anual (APR) debe ser un número válido.";
    estadoEl.classList.remove("text-success");
    estadoEl.classList.add("text-danger");
    estadoEl.classList.remove("visually-hidden");
    return false;
  }
  return true;
}

function validarDias(dias, estadoEl) {
  if (!Number.isInteger(dias) || dias <= 0) {
    estadoEl.textContent = "Seleccioná un período de plazo fijo válido.";
    estadoEl.classList.remove("text-success");
    estadoEl.classList.add("text-danger");
    estadoEl.classList.remove("visually-hidden");
    return false;
  }
  return true;
}

// --- Auxiliar de cálculo ---
function calcularSimulacion(P, apr, dias) {
  const r = apr / 100;
  const t = dias / 365;
  const FV = P * (1 + r * t);
  const intereses = FV - P;
  return { FV, intereses, depositos: 0 };
}

// --- Auxiliar de actualización de UI ---
function mostrarResultados({ FV, intereses, depositos }, simbolo, estadoEl) {
  R_INTERES.textContent = toMoney(intereses, simbolo);
  if (R_DEPOSITOS) R_DEPOSITOS.textContent = toMoney(depositos, simbolo);
  R_IMPORTE.textContent = toMoney(FV, simbolo);

  estadoEl.textContent =
    `Simulación lista. Capital final estimado: ${toMoney(FV, simbolo)}. ` +
    `Intereses: ${toMoney(intereses, simbolo)}. ` +
    `Este cálculo es solo un estimado en caso de no tocar la inversión durante el período seleccionado.`;
  estadoEl.classList.remove("text-danger");
  estadoEl.classList.add("text-success");
  estadoEl.classList.remove("visually-hidden");
}

// --- Listener principal reducido ---
if (FORM_SIMULACION) {
  FORM_SIMULACION.addEventListener("submit", (e) => {
    e.preventDefault();

    const simbolo = SELECT_SIMULADORACT.value;
    const P = Number.parseFloat(INPUT_INITIAL.value);
    const apr = Number.parseFloat(INPUT_APR.value);
    const dias = Number.parseInt(SELECT_PERIODO.value, 10);

    if (!validarActivo(simbolo, ESTADO_CALCULO)) return;
    if (!validarMontoInicial(P, ESTADO_CALCULO)) return;
    if (!validarAPR(apr, ESTADO_CALCULO)) return;
    if (!validarDias(dias, ESTADO_CALCULO)) return;

    ESTADO_CALCULO.classList.add("visually-hidden");

    const resultados = calcularSimulacion(P, apr, dias);
    mostrarResultados(resultados, simbolo, ESTADO_CALCULO);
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
