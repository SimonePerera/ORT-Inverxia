// src/interface/main.js
/* global bootstrap */
import { Cuenta } from "../domain/entities/account.js";
import { Activo } from "../domain/entities/asset.js";
import { Banco } from "../domain/entities/bank.js";
import { ExchangeService } from "../domain/services/exchangeService.js";
import { BankService } from "../domain/services/bankService.js";
import { SimulationService } from "../domain/services/simulationService.js";
//import { AlertService } from "../domain/services/alertService.js";

// ------------------
// CONSTANTES GLOBALES
// ------------------
const SALDO_INICIAL = 10000;
const SIMBOLO_OCULTO = "••••••";
const SIMBOLO_OCULTO_CARTERA = "•••";
// ------------------
// INSTANCIAS PRINCIPALES
// ------------------
const CUENTA = new Cuenta("Cuenta Principal", SALDO_INICIAL);

// LISTA DE ACTIVOS DISPONIBLES
const ACTIVOS = [
  new Activo("USDT", "Dólar Americano", 42),
  new Activo("AAPL", "Apple Inc.", 150),
  new Activo("AU", "Oro", 1250),
  new Activo("TSLA", "Tesla Motors", 250),
  new Activo("AMZN", "Amazon", 130),
  new Activo("GOOG", "Alphabet Inc.", 180),
  new Activo("MC", "MichiCorp", 235),
  new Activo("MSFT", "Microsoft", 210),
];
const ACTIVO_POR_DEFECTO = ACTIVOS[0];

// ------------------
// BANCOS LOCALES
// ------------------
const BANCOS_LOCALES = [
  new Banco("Banco República (BROU)", "BROU", "001-123456-7"),
  new Banco("Santander", "SANT", "002-987654-3"),
  new Banco("Itaú", "ITAU", "003-555777-9"),
  new Banco("BBVA", "BBVA", "004-444111-6"),
  new Banco("Scotiabank", "SCOT", "005-222333-1"),
];

// ------------------
// ELEMENTOS DEL DOM
// ------------------
const SALDO_VALOR = document.getElementById("saldoValor");

const BOTON_TOGGLE_SALDO = document.getElementById("toggleSaldo");
const BOTON_TOGGLE_MONTO = document.getElementById("toggleMonto");

let saldoVisible = true;
let montoVisible = true;


const FORM_OPERACION = document.getElementById("formOperacion");
const RESULTADO_OPERACION = document.getElementById("resultadoOperacion");
//SP
const FORM_SIMULACION = document.getElementById("formGanancias"); // id real en index.html
const SELECT_SIMULADORACT = document.getElementById("activoSimulador");
const INPUT_INITIAL = document.getElementById("initialAmount");
const INPUT_APR = document.getElementById("apr");
const SELECT_COMPOUND = document.getElementById("compounding");
const INPUT_YEARS = document.getElementById("periodYears");
const R_INTERES = document.getElementById("rInteres");
const R_DEPOSITOS = document.getElementById("rDepositos");
const R_IMPORTE = document.getElementById("rImporte");
const ESTADO_CALCULO = document.getElementById("estadoCalculo");

const SELECT_TIPO = document.getElementById("tipoOperacion");
const SELECT_ACTIVO = document.getElementById("activoOperacion");
const SELECT_BANCO = document.getElementById("bancoDestino");
const GRUPO_BANCO = document.getElementById("grupoBanco");

const T_BODY_ACTIVOS = document.getElementById("tbodyActivos");
const T_BODY_CARTERA = document.getElementById("tbodyCartera");
const VALOR_CARTERA = document.getElementById("valorCartera");

// ------------------
// MODAL DE CONFIRMACIÓN
// ------------------
const MODAL_ELEMENTO = document.getElementById("modalConfirmacion");
const MODAL_MENSAJE = document.getElementById("modalMensaje");
const BOTON_CONFIRMAR = document.getElementById("btnConfirmarOperacion");
const MODAL = new bootstrap.Modal(MODAL_ELEMENTO);
let operacionPendiente = null;

// ------------------
// FUNCIONES AUXILIARES// ------------------
function actualizarSaldo() {
  SALDO_VALOR.textContent = saldoVisible
    ? CUENTA.getSaldoReal().toFixed(2)
    : SIMBOLO_OCULTO;
}
function actualizarMonto() {
  montoVisible ? 
  renderizarCartera() 
  : ocultarColumnasCartera();
}

function ocultarColumnasCartera() {
  const cartera = CUENTA.obtenerCartera();
  T_BODY_CARTERA.innerHTML = "";


  cartera.forEach((cantidad, simbolo) => {
    const activo = ACTIVOS.find((a) => a.getSimbolo() === simbolo);
    const valorUnitario = activo ? activo.getPrecio() : 0;

    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${simbolo}</td>
      <td>${SIMBOLO_OCULTO_CARTERA}</td>
      <td class="text-end">$${valorUnitario.toFixed(2)}</td>
      <td class="text-end">$${SIMBOLO_OCULTO_CARTERA}</td>
    `;
    T_BODY_CARTERA.appendChild(fila);
  });

  VALOR_CARTERA.textContent = `$${SIMBOLO_OCULTO}`;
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

// ------------------
// CARTERA DEL USUARIO
// ------------------
function renderizarCartera() {
  const cartera = CUENTA.obtenerCartera();
  T_BODY_CARTERA.innerHTML = "";
  let total = 0;

  cartera.forEach((cantidad, simbolo) => {
    const activo = ACTIVOS.find((a) => a.getSimbolo() === simbolo);
    const valorUnitario = activo ? activo.getPrecio() : 0;
    const valorTotal = cantidad * valorUnitario;
    total += valorTotal;

    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${simbolo}</td>
      <td>${cantidad.toFixed(4)}</td>
      <td class="text-end">$${valorUnitario.toFixed(2)}</td>
      <td class="text-end">$${valorTotal.toFixed(2)}</td>
    `;
    T_BODY_CARTERA.appendChild(fila);
  });

  VALOR_CARTERA.textContent = `$${total.toFixed(2)}`;
}

// ------------------
// MERCADO DE ACTIVOS
// ------------------
function renderizarActivos() {
  T_BODY_ACTIVOS.innerHTML = "";

  ACTIVOS.forEach((activo) => {
    const fila = document.createElement("tr");
    fila.innerHTML = `
      <td>${activo.getSimbolo()}</td>
      <td>${activo.getNombre()}</td>
      <td class="text-end">$${activo.getPrecio().toFixed(2)}</td>
      <td class="text-center">
        <div class="d-flex justify-content-center align-items-center gap-2">
          <input 
            type="number" 
            min="1" 
            value="1" 
            class="form-control form-control-sm w-25 text-center"
            data-simbolo="${activo.getSimbolo()}"
            aria-label="Cantidad a operar para ${activo.getNombre()}"
          >
          <button class="btn btn-sm btn-success" data-accion="compra" data-simbolo="${activo.getSimbolo()}">Comprar</button>
          <button class="btn btn-sm btn-danger" data-accion="venta" data-simbolo="${activo.getSimbolo()}">Vender</button>
        </div>
      </td>
    `;
    T_BODY_ACTIVOS.appendChild(fila);
  });
}

// ------------------
// LLENAR SELECTS
// ------------------
BANCOS_LOCALES.forEach((banco) => {
  const option = document.createElement("option");
  option.value = banco.getCodigo();
  option.textContent = banco.getNombre();
  SELECT_BANCO.appendChild(option);
});

ACTIVOS.forEach((activo) => {
  const option = document.createElement("option");
  option.value = activo.getSimbolo();
  option.textContent = `${activo.getSimbolo()} - ${activo.getNombre()}`;
  SELECT_ACTIVO.appendChild(option);
});

//sp
SELECT_SIMULADORACT.innerHTML = '<option value="">Seleccione un activo</option>';
ACTIVOS.forEach((activo) => {
  const option = document.createElement("option");
  option.value = activo.getSimbolo();
  option.textContent = `${activo.getSimbolo()} - ${activo.getNombre()}`;
  SELECT_SIMULADORACT.appendChild(option);
});


// ------------------
// COMPORTAMIENTO DE FORMULARIO
// ------------------
SELECT_TIPO.addEventListener("change", (e) => {
  const tipo = e.target.value;
  GRUPO_BANCO.style.display = tipo === "transferencia" ? "block" : "none";
});

// Si se elige "transferencia", bloquear activo a USDT
SELECT_TIPO.addEventListener("change", () => {
  const tipo = SELECT_TIPO.value;
  if (tipo === "transferencia") {
    SELECT_ACTIVO.value = "USDT";
    SELECT_ACTIVO.disabled = true;
  } else {
    SELECT_ACTIVO.disabled = false;
  }
});

// ------------------
// FUNCIONES DE PRESENTACIÓN (para el modal)
// ------------------
function generarMensajeOperacion({
  tipo,
  activo,
  cantidad,
  monto,
  precioUnitario,
  comisionPorcentaje,
}) {
  const comisionMonto = monto * comisionPorcentaje;
  const total =
    tipo === "compra"
      ? monto + comisionMonto
      : tipo === "venta"
        ? monto - comisionMonto
        : monto + comisionMonto;

  const descripcionActivo =
    activo && activo.getSimbolo
      ? `${activo.getSimbolo()} (${activo.getNombre()})`
      : "-";

  return `
    <strong>Tipo:</strong> ${tipo.toUpperCase()}<br>
    ${activo ? `<strong>Activo:</strong> ${descripcionActivo}<br>` : ""}
    ${cantidad ? `<strong>Cantidad:</strong> ${cantidad}<br>` : ""}
    ${precioUnitario ? `<strong>Precio unitario:</strong> $${precioUnitario.toFixed(2)}<br>` : ""}
    <strong>Subtotal:</strong> $${monto.toFixed(2)}<br>
    <strong>Comisión (${(comisionPorcentaje * 100).toFixed(1)}%):</strong> $${comisionMonto.toFixed(2)}<br>
    <strong>Total ${tipo === "venta" ? "a recibir" : "a pagar"}:</strong> $${total.toFixed(2)}
  `;
}

// ------------------
// EVENTOS DE MERCADO (botones de compra/venta)
// ------------------
T_BODY_ACTIVOS.addEventListener("click", (e) => {
  const boton = e.target.closest("button");
  if (!boton) return;

  const accion = boton.dataset.accion;
  const simbolo = boton.dataset.simbolo;
  const activoSeleccionado = ACTIVOS.find((a) => a.getSimbolo() === simbolo);

  const fila = boton.closest("tr");
  const inputCantidad = fila.querySelector(`input[data-simbolo="${simbolo}"]`);
  const cantidad = parseFloat(inputCantidad.value);

  if (Number.isNaN(cantidad) || cantidad <= 0) {
    mostrarResultado("Debe ingresar una cantidad válida.", "alert-danger");
    return;
  }

  const montoTotal = cantidad * activoSeleccionado.getPrecio();
  const comisionPorcentaje = accion === "compra" ? 0.02 : 0.01;

  operacionPendiente = {
    tipo: accion,
    monto: montoTotal,
    activo: activoSeleccionado,
    cantidad,
  };

  MODAL_MENSAJE.innerHTML = generarMensajeOperacion({
    tipo: accion,
    activo: activoSeleccionado,
    cantidad,
    monto: montoTotal,
    precioUnitario: activoSeleccionado.getPrecio(),
    comisionPorcentaje,
  });
  MODAL.show();
});

// ------------------
// FORMULARIO DE OPERACIONES (transferencia)
// ------------------
FORM_OPERACION.addEventListener("submit", (e) => {
  e.preventDefault();
  const tipo = SELECT_TIPO.value;
  const monto = parseFloat(document.getElementById("montoOperacion").value);
  const simboloActivo = SELECT_ACTIVO.value;

  if (Number.isNaN(monto) || monto <= 0) {
    mostrarResultado("Monto inválido.", "alert-danger");
    return;
  }

  const activoSeleccionado = ACTIVOS.find(
    (a) => a.getSimbolo() === simboloActivo,
  );
  let comisionPorcentaje = 0;
  if (tipo === "compra") comisionPorcentaje = 0.02;
  else if (tipo === "venta") comisionPorcentaje = 0.01;
  else if (tipo === "transferencia") comisionPorcentaje = 0.015;

  operacionPendiente = {
    tipo,
    monto,
    activo: activoSeleccionado,
    comisionPorcentaje,
  };

  MODAL_MENSAJE.innerHTML = generarMensajeOperacion({
    tipo,
    activo: activoSeleccionado,
    monto,
    comisionPorcentaje,
    precioUnitario: activoSeleccionado ? activoSeleccionado.getPrecio() : null,
  });
  MODAL.show();
});

// ------------------
// CONFIRMAR TRANSACCIÓN (desde el modal)
// ------------------
BOTON_CONFIRMAR.addEventListener("click", () => {
  if (!operacionPendiente) return;
  const { tipo, monto, activo, cantidad } = operacionPendiente;

  try {
    if (tipo === "compra") {
      ExchangeService.comprarActivo(CUENTA, activo, monto);
      mostrarResultado(
        `Compra confirmada: ${cantidad} unidad(es) de ${activo.getSimbolo()} por $${monto.toFixed(2)}.`,
        "alert-success",
      );
    } else if (tipo === "venta") {
      ExchangeService.venderActivo(CUENTA, activo, monto);
      mostrarResultado(
        `Venta confirmada: ${cantidad} unidad(es) de ${activo.getSimbolo()} por $${monto.toFixed(2)}.`,
        "alert-success",
      );
    } else if (tipo === "transferencia") {
      const codigoBanco = SELECT_BANCO.value;
      const bancoDestino = BANCOS_LOCALES.find(
        (b) => b.getCodigo() === codigoBanco,
      );
      if (!bancoDestino)
        throw new Error("Debe seleccionar un banco destino válido.");
      const mensaje = BankService.transferir(CUENTA, bancoDestino, monto);
      mostrarResultado(mensaje, "alert-success");
    }

    renderizarCartera();
    MODAL.hide();
    operacionPendiente = null;
  } catch (err) {
    mostrarResultado(err.message, "alert-danger");
    MODAL.hide();
  }
});

// ------------------
// MOSTRAR / OCULTAR SALDO
// ------------------
BOTON_TOGGLE_SALDO.addEventListener("click", () => {
  saldoVisible = !saldoVisible;
  actualizarSaldo();
  BOTON_TOGGLE_SALDO.textContent = saldoVisible
    ? "Ocultar saldo"
    : "Mostrar saldo";
});

// ------------------
// MOSTRAR / OCULTAR MONTO CARTERA
// ------------------
BOTON_TOGGLE_MONTO.addEventListener("click", () => {
  montoVisible = !montoVisible;
  actualizarMonto();
  BOTON_TOGGLE_MONTO.textContent = montoVisible
    ? "Ocultar Montos"
    : "Mostrar Montos";
});

//SP
// ------------------
// SIMULADOR DE INVERSIÓN (Earnpark-like)
// ------------------
function toMoney(n) {
  return Number(n).toLocaleString("es-UY", { minimumFractionDigits: 2, maximumFractionDigits: 2 }) + " USDT";
}

function periodsPerYear(kind) {
  if (kind === "daily") return 365;
  if (kind === "monthly") return 12;
  return 1; // yearly
}

FORM_SIMULACION.addEventListener("submit", (e) => {
  e.preventDefault();

  // Validaciones básicas
  const simbolo = SELECT_SIMULADORACT.value;
  if (!simbolo) {
    ESTADO_CALCULO.textContent = "Seleccioná un activo para simular.";
    ESTADO_CALCULO.classList.remove("visually-hidden");
    return;
  }

  const P = Number.parseFloat(INPUT_INITIAL.value);
  const apr = Number.parseFloat(INPUT_APR.value); // % anual
  const comp = SELECT_COMPOUND.value;              // daily | monthly | yearly
  const years = Number.parseInt(INPUT_YEARS.value, 10);

  if (!Number.isFinite(P) || P < 0) {
    ESTADO_CALCULO.textContent = "El monto inicial debe ser un número válido.";
    ESTADO_CALCULO.classList.remove("visually-hidden");
    return;
  }
  if (!Number.isFinite(apr) || apr < 0) {
    ESTADO_CALCULO.textContent = "La tasa anual (APR) debe ser un número válido.";
    ESTADO_CALCULO.classList.remove("visually-hidden");
    return;
  }
  if (!Number.isInteger(years) || years <= 0) {
    ESTADO_CALCULO.textContent = "El período debe ser un entero mayor o igual a 1 año.";
    ESTADO_CALCULO.classList.remove("visually-hidden");
    return;
  }

  ESTADO_CALCULO.classList.add("visually-hidden");

  // Interés compuesto: FV = P * (1 + r/m)^(m * years)
  const m = periodsPerYear(comp);
  const r = apr / 100;
  const i = r / m;
  const n = m * years;
  const FV = P * Math.pow(1 + i, n);

  const intereses = FV - P;
  const depositos = 0; // sin aportes periódicos por ahora

  // Actualizar UI de resultados
  R_INTERES.textContent = toMoney(intereses);
  R_DEPOSITOS.textContent = toMoney(depositos);
  R_IMPORTE.textContent = toMoney(P);

  // Mensaje accesible
  ESTADO_CALCULO.textContent = `Simulación lista. Capital final estimado: ${toMoney(FV)}. Intereses: ${toMoney(intereses)}.`;
  ESTADO_CALCULO.classList.remove("visually-hidden");
});
// El importe incial en resultados no se setea una vez que los valores se calculan
// no deberia borrarse los datos de los campos cuando doy a calcular
//Mensaje aclarando que esto es un estimado en caso de no tocar la inversion en el periodo seleccionado 

// ------------------
// INICIALIZACIÓN DE UI
// ------------------
function initUI() {
  renderizarActivos();
  renderizarCartera();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initUI);
} else {
  initUI();
}

// ------------------
// NOTICIAS DEL MERCADO (simulado)
// ------------------
const CONTENEDOR_NOTICIAS = document.getElementById("contenedorNoticias");

const NOTICIAS = [
  {
    texto: "Apple sube un 2.1% tras anunciar nuevos chips M4.",
    icono: "bi-arrow-up-right-circle",
    color: "text-success",
  },
  {
    texto: "Bitcoin supera los USD 70.000 impulsado por demanda institucional.",
    icono: "bi-currency-bitcoin",
    color: "text-warning",
  },
  {
    texto: "La Reserva Federal mantiene las tasas sin cambios.",
    icono: "bi-bank2",
    color: "text-primary",
  },
  {
    texto: "El petróleo Brent cae a 79 USD tras exceso de oferta.",
    icono: "bi-droplet",
    color: "text-danger",
  },
  {
    texto: "NASDAQ cierra su mejor trimestre desde 2020.",
    icono: "bi-graph-up-arrow",
    color: "text-success",
  },
  {
    texto:
      "Microsoft lanza Azure Quantum AI, impulsando el sector tecnológico.",
    icono: "bi-cpu",
    color: "text-info",
  },
  {
    texto: "El oro retrocede ligeramente ante el fortalecimiento del dólar.",
    icono: "bi-cash-coin",
    color: "text-warning",
  },
];

let indiceNoticia = 0;

function mostrarNoticiaActual() {
  const noticia = NOTICIAS[indiceNoticia];
  CONTENEDOR_NOTICIAS.innerHTML = `
    <p class="mb-0">
      <i class="bi ${noticia.icono} ${noticia.color}"></i>
      <span class="ms-2">${noticia.texto}</span>
    </p>
  `;
  indiceNoticia = (indiceNoticia + 1) % NOTICIAS.length;
}

// Mostrar la primera al cargar
mostrarNoticiaActual();

// Cambiar cada 5 segundos
setInterval(mostrarNoticiaActual, 5000);

