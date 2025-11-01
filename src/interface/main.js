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
// LISTA DE ACTIVOS DISPONIBLES el formato es (SIMBOLO_ACTIVO, NOMBRE_ACTIVO, PRECIO_ACTIVO)
const ACTIVOS = [
  new Activo("AAPL", "Apple Inc.", 150),
  new Activo("TSLA", "Tesla Motors", 250),
  new Activo("AMZN", "Amazon", 130),
  new Activo("GOOG", "Alphabet Inc.", 180),
  new Activo("MSFT", "Microsoft", 210),
];
const ACTIVO_POR_DEFECTO = ACTIVOS[0];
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
    ExchangeService.comprarActivo(CUENTA, ACTIVO_POR_DEFECTO, monto);
    mostrarResultado(
      `Compra realizada con éxito. Nuevo saldo: $${CUENTA.getSaldoReal().toFixed(2)}.`,
      "alert-success",
    );
  } else if (tipo === "venta") {
    ExchangeService.venderActivo(CUENTA, ACTIVO_POR_DEFECTO, monto);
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
    ACTIVO_POR_DEFECTO,
    monto,
    variacion,
  );

  RESULTADO_SIMULACION.textContent = `Inversión simulada en ${resultado.activo}: ${resultado.variacion}% → $${resultado.resultado}`;
  RESULTADO_SIMULACION.classList.remove("visually-hidden");
});

// ------------------
// MERCADO DE ACTIVOS
// ------------------
const T_BODY_ACTIVOS = document.getElementById("tbodyActivos");

function renderizarActivos() {
  T_BODY_ACTIVOS.innerHTML = "";

  ACTIVOS.forEach((activo) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${activo.getSimbolo()}</td>
      <td>${activo.getNombre()}</td>
      <td class="text-end">$${activo.getPrecio().toFixed(2)}</td>
      <td class="text-center">
        <button class="btn btn-sm btn-success me-2" data-accion="compra" data-simbolo="${activo.getSimbolo()}">Comprar</button>
        <button class="btn btn-sm btn-danger" data-accion="venta" data-simbolo="${activo.getSimbolo()}">Vender</button>
      </td>
    `;
    T_BODY_ACTIVOS.appendChild(fila);
  });
}

renderizarActivos();

// Delegación de eventos sobre la tabla
T_BODY_ACTIVOS.addEventListener("click", (e) => {
  const boton = e.target.closest("button");
  if (!boton) return;

  const accion = boton.dataset.accion;
  const simbolo = boton.dataset.simbolo;
  const activoSeleccionado = ACTIVOS.find((a) => a.getSimbolo() === simbolo);

  try {
    if (accion === "compra") {
      ExchangeService.comprarActivo(CUENTA, activoSeleccionado, activoSeleccionado.getPrecio());
      mostrarResultado(
        `Compraste 1 unidad de ${activoSeleccionado.getSimbolo()} por $${activoSeleccionado.getPrecio().toFixed(2)}.`,
        "alert-success",
      );
    } else if (accion === "venta") {
      ExchangeService.venderActivo(CUENTA, activoSeleccionado, activoSeleccionado.getPrecio());
      mostrarResultado(
        `Vendiste 1 unidad de ${activoSeleccionado.getSimbolo()} por $${activoSeleccionado.getPrecio().toFixed(2)}.`,
        "alert-success",
      );
    }
  } catch (err) {
    mostrarResultado(err.message, "alert-danger");
  }
});
