import { Activo } from "./activo.js";
import { Cuenta } from "./account.js";

export class Transaccion {
  #tipo;
  #monto;
  #activo;
  #cuentaOrigen;
  #cuentaDestino;
  #comision; // porcentaje 0.01 a 0.03

  constructor(
    tipo,
    monto,
    cuentaOrigen,
    cuentaDestino = null,
    activo = null,
    comision = 0.02,
  ) {
    this.#tipo = tipo;
    this.#monto = monto;
    this.#cuentaOrigen = cuentaOrigen;
    this.#cuentaDestino = cuentaDestino;
    this.#activo = activo;
    this.#comision = comision;
    this.validar();
  }

  validar() {
    if (!["compra", "venta", "transferencia"].includes(this.#tipo)) {
      throw new Error("Tipo de transacción inválido.");
    }
    if (this.#monto <= 0 || isNaN(this.#monto)) {
      throw new Error("El monto debe ser positivo y válido.");
    }
    if (!(this.#cuentaOrigen instanceof Cuenta)) {
      throw new Error("Cuenta de origen inválida.");
    }
    if (this.#cuentaDestino && !(this.#cuentaDestino instanceof Cuenta)) {
      throw new Error("Cuenta destino inválida.");
    }
    if (this.#activo && !(this.#activo instanceof Activo)) {
      throw new Error("Activo inválido.");
    }
    if (this.#comision < 0.01 || this.#comision > 0.03) {
      throw new Error("La comisión debe estar entre 1% y 3%.");
    }
  }

  ejecutar() {
    const costoTotal = this.#monto * (1 + this.#comision);

    if (this.#cuentaOrigen.getSaldoReal() < costoTotal) {
      throw new Error("Saldo insuficiente para realizar la transacción.");
    }

    switch (this.#tipo) {
      case "compra":
        this.#cuentaOrigen.retirar(costoTotal);
        break;
      case "venta":
        this.#cuentaOrigen.depositar(this.#monto);
        break;
      case "transferencia":
        this.#cuentaOrigen.retirar(costoTotal);
        this.#cuentaDestino.depositar(this.#monto);
        break;
    }
  }

  getResumen() {
    return `${this.#tipo.toUpperCase()} - Monto: $${this.#monto.toFixed(
      2,
    )} - Comisión: ${(this.#comision * 100).toFixed(1)}%`;
  }
}
