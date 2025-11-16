// src/interface/main.js
/* global bootstrap */
import { Activo } from "/domain/entities/activo.js";
import { Banco } from "/domain/entities/banco.js";
import { ExchangeService } from "/domain/services/exchangeService.js";
import { BankService } from "/domain/services/bankService.js";
import { SimulationService } from "/domain/services/simulationService.js";
import { Usuario } from "../domain/entities/user.js";
//import { AlertService } from "../domain/services/alertService.js";

// ------------------
// VERIFICACIÓN
// ------------------
if (!localStorage.getItem("usuario")) {
  window.location.href = "/login";
}

// ------------------
// CONSTANTES GLOBALES
// ------------------

const usuario = Usuario.fromJSON(JSON.parse(localStorage.getItem("usuario")));

const SIMBOLO_OCULTO = "••••••";
const SIMBOLO_OCULTO_CARTERA = "•••";

//SP
// Map de tasas anuales por plazo (en días) para plazos fijos
const TASAS_PLAZO_FIJO = new Map([
  [30, 2.5],
  [60, 3],
  [91, 4],
  [120, 6.75],
  [181, 6.75],
  [270, 6.75],
  [367, 7],
  [547, 7],
  [732, 7.25],
]);

// Cada compra en plazo fijo se registra como un “bloque” de unidades bloqueadas
// { simbolo, cantidad, diasPlazo, tasa, fechaInicio }
const PLAZOS_FIJOS = [];

function registrarPlazoFijoEnCartera(
  simbolo,
  cantidad,
  diasPlazo,
  tasaAnual,
  montoInvertido,
) {
  if (!simbolo || !cantidad || !diasPlazo || !montoInvertido) return;
  PLAZOS_FIJOS.push({
    simbolo,
    cantidad, // unidades de referencia (solo para mostrar)
    diasPlazo,
    tasa: tasaAnual, // % anual
    fechaInicio: new Date(),
    montoInvertido, // dinero que se “bloqueó” en el plazo fijo
    interesAcreditado: false,
  });
}

function estaPlazoFijoVencido(bloque) {
  const msPorDia = 24 * 60 * 60 * 1000;
  const hoy = new Date();
  const fin = new Date(
    bloque.fechaInicio.getTime() + bloque.diasPlazo * msPorDia,
  );
  return hoy >= fin;
}

function obtenerFechaVencimiento(bloque) {
  const msPorDia = 24 * 60 * 60 * 1000;
  const fin = new Date(
    bloque.fechaInicio.getTime() + bloque.diasPlazo * msPorDia,
  );
  return fin.toLocaleDateString("es-UY");
}

function acreditarInteresesPlazoFijoVencidos() {
  PLAZOS_FIJOS.forEach((bloque) => {
    // Si no venció o ya se acreditó, no hacemos nada
    if (!estaPlazoFijoVencido(bloque) || bloque.interesAcreditado) return;

    const principal = bloque.montoInvertido;
    const tasa = bloque.tasa; // % anual
    const dias = bloque.diasPlazo;

    // Interés simple proporcional a los días
    const interes = principal * (tasa / 100) * (dias / 365);

    // Al vencer: devuelvo principal + interés a la cuenta
    CUENTA.depositar(principal + interes);

    // Marcamos el bloque como ya liquidado y sin unidades
    bloque.interesAcreditado = true;
    bloque.cantidad = 0;
  });
}

/**
 * Valida que la cantidad a vender no use unidades de plazos fijos NO vencidos.
 * Si es válido:
 *   - Resta la cantidad correspondiente de los bloques de plazos fijos VENCIDOS.
 * Si no es válido:
 *   - Lanza Error.
 */
function validarYRegistrarVentaConPlazoFijo(simbolo, cantidadAVender) {
  const cartera = CUENTA.obtenerCartera();
  const cantidadTotal = cartera.get(simbolo) || 0;

  // Caso 1: no tiene nada de este activo
  if (cantidadTotal <= 0) {
    throw new Error(
      `No cuentas con posiciones en ${simbolo} para realizar la venta.`,
    );
  }

  // Caso 2: quiere vender más de lo que tiene
  if (cantidadAVender > cantidadTotal + 1e-8) {
    throw new Error(
      `No es posible vender ${cantidadAVender.toFixed(4)} ${simbolo} ya que solo se cuenta con ${cantidadTotal.toFixed(4)}.`,
    );
  }

  // Como los plazos fijos no son vendibles, no tocamos PLAZOS_FIJOS aquí.
}

function obtenerSimbolosCarteraYPlazos() {
  const simbolos = new Set();
  const cartera = CUENTA.obtenerCartera();

  // Símbolos que tienen posiciones normales
  cartera.forEach((_, simbolo) => {
    simbolos.add(simbolo);
  });

  // Símbolos que tienen plazos fijos
  PLAZOS_FIJOS.forEach((bloque) => {
    if (bloque.cantidad > 1e-12) {
      simbolos.add(bloque.simbolo);
    }
  });

  return Array.from(simbolos);
}

// ------------------
// INSTANCIAS PRINCIPALES
// ------------------
const CUENTA = usuario.getCuentas();

async function actualizarUsuario() {
  localStorage.setItem("usuario", JSON.stringify(usuario));
  if (!usuario) return alert("No hay sesión activa.");

  try {
    const respuesta = await fetch("/updateUser", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(usuario),
    });

    const data = await respuesta.json();

    if (respuesta.ok) {
      console.log("Usuario actualizado:", data.mensaje);
    } else {
      console.error("Error al actualizar:", data.mensaje);
    }
  } catch (error) {
    console.error("Error de conexión:", error);
  }
}

// LISTA DE ACTIVOS DISPONIBLES
const ACTIVOS = [
  new Activo("USDT", "Dólar Americano", 42, "up"),
  new Activo("AAPL", "Apple Inc.", 150, "up"),
  new Activo("AU", "Oro", 1250, "up"),
  new Activo("TSLA", "Tesla Motors", 250, "up"),
  new Activo("AMZN", "Amazon", 130, "up"),
  new Activo("GOOG", "Alphabet Inc.", 180, "down"),
  new Activo("MC", "MichiCorp", 235, "down"),
  new Activo("MSFT", "Microsoft", 210, "up"),
];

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

const SPAN_USER = document.getElementById("user");
const LOGOUT = document.getElementById("logout");
let saldoVisible = true;
let montoVisible = true;

const FORM_OPERACION = document.getElementById("formOperacion");
const RESULTADO_OPERACION = document.getElementById("resultadoOperacion");
//SP
const SELECT_TIPO = document.getElementById("tipoOperacion");
const SELECT_ACTIVO = document.getElementById("activoOperacion");
const SELECT_BANCO = document.getElementById("bancoDestino");
const GRUPO_BANCO = document.getElementById("grupoBanco");
//SP
const GRUPO_PLAZO_FIJO = document.getElementById("grupoPlazoFijo");
const GRUPO_TASA_PLAZO = document.getElementById("grupoTasaPlazo");
const SELECT_PLAZO_FIJO = document.getElementById("plazoFijoDias");
const INPUT_TASA_PLAZO = document.getElementById("tasaAnualPlazo");
const T_BODY_ACTIVOS = document.getElementById("tbodyActivos");
const T_BODY_CARTERA_NORMAL = document.getElementById("tbodyCarteraNormal");
const T_BODY_CARTERA_PLAZOS = document.getElementById("tbodyCarteraPlazos");
const VALOR_CARTERA = document.getElementById("valorCartera");


// ------------------
// MODAL DE CONFIRMACIÓN
// ------------------
const MODAL_ELEMENTO = document.getElementById("modalConfirmacion");
const MODAL_MENSAJE = document.getElementById("modalMensaje");
const BOTON_CONFIRMAR = document.getElementById("btnConfirmarOperacion");
const MODAL = new bootstrap.Modal(MODAL_ELEMENTO);
let operacionPendiente = null;

//SP
// ------------------
// CAMPOS DEPENDIENTES DEL TIPO DE OPERACIÓN PARA  PLAZO FIJO
// ------------------
function actualizarVisibilidadCamposOperacion() {
  const tipo = SELECT_TIPO.value;
  GRUPO_BANCO.style.display = tipo === "transferencia" ? "block" : "none";

  const esPlazoFijo = tipo === "compra_plazo";
  GRUPO_PLAZO_FIJO.style.display = esPlazoFijo ? "block" : "none";
  GRUPO_TASA_PLAZO.style.display = esPlazoFijo ? "block" : "none";
}

function actualizarTasaPlazo() {
  if (!SELECT_PLAZO_FIJO) return;
  const dias = parseInt(SELECT_PLAZO_FIJO.value, 10);
  const tasa = TASAS_PLAZO_FIJO.get(dias);
  if (tasa != null) {
    INPUT_TASA_PLAZO.value = `${tasa.toFixed(2)} %`;
  } else {
    INPUT_TASA_PLAZO.value = "";
  }
}

if (SELECT_TIPO) {
  SELECT_TIPO.addEventListener("change", () => {
    actualizarVisibilidadCamposOperacion();
    actualizarTasaPlazo();
  });
  // Estado inicial de los campos dependientes del tipo
  actualizarVisibilidadCamposOperacion();
}

if (SELECT_PLAZO_FIJO) {
  SELECT_PLAZO_FIJO.addEventListener("change", actualizarTasaPlazo);
}

// ------------------
// FUNCIONES AUXILIARES
// // ------------------
function actualizarSaldo() {
  // Antes de mostrar, liquidamos plazos fijos vencidos
  acreditarInteresesPlazoFijoVencidos();

  SALDO_VALOR.textContent = saldoVisible
    ? CUENTA.getSaldoReal().toFixed(2)
    : SIMBOLO_OCULTO;
}

function actualizarMonto() {
  montoVisible ? renderizarCartera() : ocultarColumnasCartera();
}

function ocultarColumnasCartera() {
  const cartera = CUENTA.obtenerCartera();
  T_BODY_CARTERA_NORMAL.innerHTML = "";
  T_BODY_CARTERA_PLAZOS.innerHTML = "";

  const simbolos = obtenerSimbolosCarteraYPlazos();

  simbolos.forEach((simbolo) => {
    const activo = ACTIVOS.find((a) => a.getSimbolo() === simbolo);
    const valorUnitario = activo ? activo.getPrecio() : 0;

    const cantidadNormal = cartera.get(simbolo) || 0;
    const bloquesPF = PLAZOS_FIJOS.filter(
      (pf) =>
        pf.simbolo === simbolo &&
        pf.cantidad > 1e-12 &&
        !pf.interesAcreditado,
    );

    // 1) Tabla de compras normales (montos ocultos)
    if (cantidadNormal > 1e-12) {
      const filaNormal = document.createElement("tr");
      filaNormal.innerHTML = `
        <td>${simbolo}</td>
        <td>${SIMBOLO_OCULTO_CARTERA}</td>
        <td class="text-end">$${valorUnitario.toFixed(2)}</td>
        <td class="text-end">${SIMBOLO_OCULTO_CARTERA}</td>
      `;
      T_BODY_CARTERA_NORMAL.appendChild(filaNormal);
    }

    // 2) Tabla de plazos fijos (montos ocultos, pero mostrando plazo y vencimiento)
    bloquesPF.forEach((bloque) => {
      const fechaVenc = obtenerFechaVencimiento(bloque);

      const filaPF = document.createElement("tr");
      filaPF.innerHTML = `
        <td>${simbolo}</td>
        <td>${SIMBOLO_OCULTO_CARTERA}</td>
        <td>${bloque.diasPlazo}</td>
        <td>${fechaVenc}</td>
        <td class="text-end">$${valorUnitario.toFixed(2)}</td>
        <td class="text-end">${SIMBOLO_OCULTO_CARTERA}</td>
      `;
      T_BODY_CARTERA_PLAZOS.appendChild(filaPF);
    });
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
//SP CAMBIOS
function renderizarCartera() {
  const cartera = CUENTA.obtenerCartera();
  T_BODY_CARTERA_NORMAL.innerHTML = "";
  T_BODY_CARTERA_PLAZOS.innerHTML = "";
  let total = 0;

  const simbolos = obtenerSimbolosCarteraYPlazos();

  simbolos.forEach((simbolo) => {
    const activo = ACTIVOS.find((a) => a.getSimbolo() === simbolo);
    const valorUnitario = activo ? activo.getPrecio() : 0;

    // Cantidad normal: lo que está realmente en la cuenta (compras normales)
    const cantidadNormal = cartera.get(simbolo) || 0;

    // Bloques de plazo fijo activos (no vencidos / no liquidados)
    const bloquesPF = PLAZOS_FIJOS.filter(
      (pf) =>
        pf.simbolo === simbolo &&
        pf.cantidad > 1e-12 &&
        !pf.interesAcreditado,
    );

    // 1) Tabla de compras normales
    if (cantidadNormal > 1e-12) {
      const valorNormal = cantidadNormal * valorUnitario;
      total += valorNormal;

      const filaNormal = document.createElement("tr");
      filaNormal.innerHTML = `
        <td>${simbolo}</td>
        <td>${cantidadNormal.toFixed(4)}</td>
        <td class="text-end">$${valorUnitario.toFixed(2)}</td>
        <td class="text-end">$${valorNormal.toFixed(2)}</td>
      `;
      T_BODY_CARTERA_NORMAL.appendChild(filaNormal);
    }

    // 2) Tabla de plazos fijos
    bloquesPF.forEach((bloque) => {
      const valorPF = bloque.cantidad * valorUnitario;
      total += valorPF;

      const fechaVenc = obtenerFechaVencimiento(bloque);

      const filaPF = document.createElement("tr");
      filaPF.innerHTML = `
        <td>${simbolo}</td>
        <td>${bloque.cantidad.toFixed(4)}</td>
        <td>${bloque.diasPlazo}</td>
        <td>${fechaVenc}</td>
        <td class="text-end">$${valorUnitario.toFixed(2)}</td>
        <td class="text-end">$${valorPF.toFixed(2)}</td>
      `;
      T_BODY_CARTERA_PLAZOS.appendChild(filaPF);
    });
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
      <td>
        <div class="d-flex flex-column flex-md-row align-items-md-center gap-1">
          <span>${activo.getNombre()}</span>
          <small class="text-muted">(${activo.getSimbolo()})</small>
        </div>
      </td>
      <td>
        <div class="d-flex flex-column flex-md-row align-items-md-center gap-1">
          <span>$${activo.getPrecio().toFixed(2)}</span>
          <i class="bi bi-arrow-${activo.getEstado()}-right-circle"></i>
        </div>
      </td>
      <td class="text-center">
        <div class="d-flex flex-column flex-md-row justify-content-md-center align-items-md-center gap-2 h-100">
          <input type="number" min="1" value="1"
            class="form-control form-control-sm text-center d-block d-md-inline mx-auto mx-md-0"
            style="width: 80px;"
            data-simbolo="${activo.getSimbolo()}"
            aria-label="Cantidad a operar para ${activo.getNombre()}">
          <button class="btn btn-sm btn-success px-3"
            data-accion="compra" data-simbolo="${activo.getSimbolo()}">Comprar</button>
          <button class="btn btn-sm btn-danger px-3"
            data-accion="venta" data-simbolo="${activo.getSimbolo()}">Vender</button>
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
//SP CAMBIOS
function generarMensajeOperacion({
  tipo,
  activo,
  cantidad,
  monto,
  precioUnitario,
  comisionPorcentaje,
  diasPlazo,
  tasaAnual,
}) {
  const comisionMonto = monto * comisionPorcentaje;
  const total =
    tipo === "compra" || tipo === "compra_plazo"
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
    ${cantidad ? `<strong>Cantidad estimada:</strong> ${cantidad.toFixed(6)}<br>` : ""}
    ${diasPlazo ? `<strong>Días plazo:</strong> ${diasPlazo}<br>` : ""}
    ${typeof tasaAnual === "number" ? `<strong>Tasa anual:</strong> ${tasaAnual.toFixed(2)}%<br>` : ""}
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
  //SP BORRAR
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
//------------------ // FORMULARIO DE OPERACIONES (transferencia) // ------------------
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

  if (tipo === "compra" || tipo === "compra_plazo") comisionPorcentaje = 0.02;
  else if (tipo === "venta") comisionPorcentaje = 0.01;
  else if (tipo === "transferencia") comisionPorcentaje = 0.015;

  // --------- manejo especial para compra en plazo fijo ----------
  let diasPlazo = null;
  let tasaAnual = null;

  if (tipo === "compra_plazo") {
    if (!SELECT_PLAZO_FIJO || !SELECT_PLAZO_FIJO.value) {
      mostrarResultado(
        "Debe seleccionar un plazo para la compra en plazo fijo.",
        "alert-danger",
      );
      return;
    }
    diasPlazo = parseInt(SELECT_PLAZO_FIJO.value, 10);
    tasaAnual = TASAS_PLAZO_FIJO.get(diasPlazo);
    if (tasaAnual == null) {
      mostrarResultado(
        "No se encontró una tasa para el plazo seleccionado.",
        "alert-danger",
      );
      return;
    }
  }

  // Cantidad estimada (solo si hay activo)
  let precioUnitario = null;
  let cantidad = null;

  if (activoSeleccionado) {
    precioUnitario = activoSeleccionado.getPrecio();
    if (
      precioUnitario > 0 &&
      (tipo === "compra" || tipo === "compra_plazo" || tipo === "venta")
    ) {
      cantidad = monto / precioUnitario;
    }
  }

  // --------- guardamos la operación pendiente COMPLETA ----------
  operacionPendiente = {
    tipo,
    monto,
    activo: activoSeleccionado || null,
    comisionPorcentaje,
    diasPlazo,
    tasaAnual,
    cantidad,
  };

  // Previsualización en el modal
  MODAL_MENSAJE.innerHTML = generarMensajeOperacion({
    tipo,
    activo: activoSeleccionado || null,
    monto,
    comisionPorcentaje,
    diasPlazo,
    tasaAnual,
    cantidad: cantidad || null,
    precioUnitario,
  });

  MODAL.show();
});

// ------------------
// CONFIRMAR TRANSACCIÓN (desde el modal)
// ------------------
//SP CAMBIOS
BOTON_CONFIRMAR.addEventListener("click", () => {
  if (!operacionPendiente) return;

  const { tipo, monto, activo, comisionPorcentaje, diasPlazo, tasaAnual } =
    operacionPendiente;

  try {
    if (tipo === "compra") {
      usuario.agregarTransaccion(
        ExchangeService.comprarActivo(CUENTA, activo, monto),
      );
      mostrarResultado(
        `Compra confirmada de ${activo.getSimbolo()} por $${monto.toFixed(2)}.`,
        "alert-success",
      );
    } else if (tipo === "compra_plazo") {
      if (!activo) {
        throw new Error("Debe seleccionar un activo para realizar la compra");
      }
      if (!diasPlazo || tasaAnual == null) {
        throw new Error(
          "Faltan datos del plazo fijo (días o tasa anual). Vuelva a cargar la operación.",
        );
      }

      // Cantidad de referencia del activo (solo para mostrar)
      const precioUnitario = activo.getPrecio();
      const cantidadComprada = precioUnitario > 0 ? monto / precioUnitario : 0;

      // Comisión sobre el monto (la misma que se mostró en el modal)
      const comisionMonto = monto * (comisionPorcentaje || 0);
      const totalADebitar = monto + comisionMonto;

      // 🧷 Importante:
      // En un plazo fijo NO compramos unidades vendibles:
      // solo bloqueamos dinero (se descuenta principal + comisión del saldo)
      CUENTA.retirar(totalADebitar);

      // Registramos el plazo fijo (bloqueado hasta el vencimiento)
      registrarPlazoFijoEnCartera(
        activo.getSimbolo(),
        cantidadComprada,
        diasPlazo,
        tasaAnual,
        monto, // principal que se devolverá (más interés) al vencimiento
      );

      mostrarResultado(
        `Compra en plazo fijo confirmada para ${activo.getSimbolo()} a ${diasPlazo} día(s) con tasa anual ${tasaAnual.toFixed(
          2,
        )}%.`,
        "alert-success",
      );
    } else if (tipo === "venta") {
      if (!activo)
        throw new Error("Debe seleccionar un activo para realizar la venta.");

      const precioUnitario = activo.getPrecio();
      const cantidadAVender = precioUnitario > 0 ? monto / precioUnitario : 0;

      //SP BORRAR FUNC NO USA  Controlamos que no use unidades de plazos fijos NO vencidos  
      validarYRegistrarVentaConPlazoFijo(activo.getSimbolo(), cantidadAVender);

      // Si no tiró error, podemos ejecutar la venta normalmente
      usuario.agregarTransaccion(
        ExchangeService.venderActivo(CUENTA, activo, monto),
      );
      mostrarResultado(
        `Venta confirmada de ${activo.getSimbolo()} por $${monto.toFixed(2)}.`,
        "alert-success",
      );
    } else if (tipo === "transferencia") {
      const codigoBanco = SELECT_BANCO.value;
      const bancoDestino = BANCOS_LOCALES.find(
        (b) => b.getCodigo() === codigoBanco,
      );
      if (!bancoDestino) {
        throw new Error("Debe seleccionar un banco destino válido.");
      }

      // Acreditamos intereses de plazos vencidos antes de transferir
      acreditarInteresesPlazoFijoVencidos();

      const saldoDisponible = CUENTA.getSaldoReal();
      if (monto > saldoDisponible + 1e-8) {
        throw new Error(
          `Saldo insuficiente para transferir $${monto.toFixed(
            2,
          )}. Saldo disponible: $${saldoDisponible.toFixed(2)}.`,
        );
      }

      const mensaje = BankService.transferir(CUENTA, bancoDestino, monto);
      mostrarResultado(mensaje, "alert-success");
    }

    // Después de ejecutar la operación, refrescamos cartera
    renderizarCartera();

    // Reset de formulario y estados de campos dependientes
    FORM_OPERACION.reset();
    if (SELECT_TIPO) {
      actualizarVisibilidadCamposOperacion();
    }
    if (INPUT_TASA_PLAZO) {
      INPUT_TASA_PLAZO.value = "";
    }

    // Limpiamos la operación pendiente y cerramos el modal
    operacionPendiente = null;
    actualizarUsuario();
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
/*SP
FORM_SIMULACION.addEventListener("submit", (e) => {
  e.preventDefault();
  const monto = parseFloat(document.getElementById("montoSimulacion").value);
  const variacion = parseFloat(document.getElementById("variacion").value);

  const resultado = SimulationService.simularInversion(
    ACTIVO_POR_DEFECTO,
    monto,
    variacion,
  );

  RESULTADO_SIMULACION.textContent = `Inversión simulada en ${resultado.activo}: ${resultado.variacion}% →
    $${resultado.resultado}`;
  RESULTADO_SIMULACION.classList.remove("visually-hidden");
} );*/

function cargarUser() {
  SPAN_USER.innerHTML += `${usuario.getNombre()}`;
}

LOGOUT.addEventListener("click", () => {
  actualizarUsuario();
  localStorage.clear();
});

// ------------------
// INICIALIZACIÓN DE UI
// ------------------
function initUI() {
  renderizarActivos();
  renderizarCartera();
  actualizarSaldo();
  cargarUser();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initUI);
} else {
  initUI();
}

document.addEventListener("DOMContentLoaded", () => {
  const tooltipTriggerList = document.querySelectorAll(
    '[data-bs-toggle="tooltip"]',
  );
  [...tooltipTriggerList].forEach((el) => new bootstrap.Tooltip(el));
});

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
