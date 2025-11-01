// src/interface/main.js

import { Cuenta } from "../domain/entities/account.js";
import { Activo } from "../domain/entities/asset.js";
import { ExchangeService } from "../domain/services/exchangeService.js";
import { BankService } from "../domain/services/bankService.js";
import { SimulationService } from "../domain/services/simulationService.js";
import { AlertService } from "../domain/services/alertService.js";

// ------------------
// CONSTANTES GLOBALES
// ------------------
const SALDO_INICIAL = 1000;
const PRECIO_ACTIVO = 150;
const SALDO_DESTINO = 500;
const SIMBOLO_ACTIVO = "AAPL";
const NOMBRE_ACTIVO = "Apple Inc.";
const SIMBOLO_OCULTO = "••••••";

// ------------------
// INSTANCIAS PRINCIPALES
// ------------------
const CUENTA = new Cuenta("Cuenta Principal", SALDO_INICIAL);
const ACTIVO_DEMO = new Activo(SIMBOLO_ACTIVO, NOMBRE_ACTIVO, PRECIO_ACTIVO);

// ------------------
// ELEMENTOS DEL DOM
// ------------------
const SALDO_VALOR = document.getElementById("saldoValor");
const BOTON_TOGGLE_SALDO = document.getElementById("toggleSaldo");
let saldoVisible = true;

const FORM_OPERACION = document.getElementById("formOperacion");
const RESULTADO_OPERACION = document.getElementById("resultadoOperacion");
const FORM_SIMULACION = document.getElementById("formSimulacion");
const RESULTADO_SIMULACION = document.getElementById("resultadoSimulacion");

// ------------------
// FUNCIONES AUXILIARES
// ------------------
function actualizarSaldo() {
  SALDO_VALOR.textContent = saldoVisible
    ? CUENTA.getSaldoReal().toFixed(2)
    : SIMBOLO_OCULTO;
}

function mostrarResultado(mensaje, tipo) {
  RESULTADO_OPERACION.textContent = mensaje;
  RESULTADO_OPERACION.classList.remove(
    "alert-success",
    "alert-danger",
    "visually-hidden",
  );
  RESULTADO_OPERACION.classList.add(tipo);
  actualizarSaldo();
}

function ejecutarOperacion(tipo, monto) {
  const alerta = AlertService.verificarSaldo(CUENTA, monto);
  if (alerta) throw new Error(alerta);

  if (tipo === "compra") {
    ExchangeService.comprarActivo(CUENTA, ACTIVO_DEMO, monto);
    mostrarResultado(
      `Compra realizada con éxito. Nuevo saldo: $${CUENTA.getSaldoReal().toFixed(2)}.`,
      "alert-success",
    );
  } else if (tipo === "venta") {
    ExchangeService.venderActivo(CUENTA, ACTIVO_DEMO, monto);
    mostrarResultado(
      `Venta realizada con éxito. Nuevo saldo: $${CUENTA.getSaldoReal().toFixed(2)}.`,
      "alert-success",
    );
  } else if (tipo === "transferencia") {
    const DESTINO = new Cuenta("Cuenta Destino", SALDO_DESTINO);
    BankService.transferir(CUENTA, DESTINO, monto);
    mostrarResultado(
      `Transferencia exitosa. Saldo actual: $${CUENTA.getSaldoReal().toFixed(2)}.`,
      "alert-success",
    );
  }
}

// ------------------
// EVENTOS
// ------------------

// Mostrar / ocultar saldo
BOTON_TOGGLE_SALDO.addEventListener("click", () => {
  saldoVisible = !saldoVisible;
  actualizarSaldo();
  BOTON_TOGGLE_SALDO.textContent = saldoVisible
    ? "Ocultar saldo"
    : "Mostrar saldo";
});

// Ejecución de operaciones
FORM_OPERACION.addEventListener("submit", (e) => {
  e.preventDefault();
  const tipo = document.getElementById("tipoOperacion").value;
  const monto = parseFloat(document.getElementById("montoOperacion").value);

  try {
    ejecutarOperacion(tipo, monto);
  } catch (err) {
    mostrarResultado(err.message, "alert-danger");
  }
});

// Simulador
FORM_SIMULACION.addEventListener("submit", (e) => {
  e.preventDefault();
  const monto = parseFloat(document.getElementById("montoSimulacion").value);
  const variacion = parseFloat(document.getElementById("variacion").value);

  const resultado = SimulationService.simularInversion(
    ACTIVO_DEMO,
    monto,
    variacion,
  );

  RESULTADO_SIMULACION.textContent = `Inversión simulada en ${resultado.activo}: ${resultado.variacion}% → $${resultado.resultado}`;
  RESULTADO_SIMULACION.classList.remove("visually-hidden");
});
