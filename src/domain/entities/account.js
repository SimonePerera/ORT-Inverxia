// src/domain/entities/account.js
export class Cuenta {
  #id;
  #saldo;
  #oculto;
  #cartera; // Map<simbolo, cantidad> — admite fracciones

  constructor(id, saldoInicial = 0) {
    this.#id = id;
    this.#saldo = saldoInicial;
    this.#oculto = false;
    this.#cartera = new Map();
  }

  getId() {
    return this.#id;
  }

  getCartera() {
    return this.#cartera;
  }

  getSaldo() {
    if (this.#oculto) return "••••••";
    return this.#saldo.toFixed(2);
  }

  toggleOculto() {
    this.#oculto = !this.#oculto;
  }

  depositar(monto) {
    if (monto <= 0 || Number.isNaN(monto))
      throw new Error("El monto debe ser positivo.");
    this.#saldo += monto;
  }

  retirar(monto) {
    if (monto <= 0 || Number.isNaN(monto))
      throw new Error("El monto debe ser positivo.");
    if (monto > this.#saldo) throw new Error("Saldo insuficiente.");
    this.#saldo -= monto;
  }

  getSaldoReal() {
    return this.#saldo;
  }

  // ------------ WALLET ------------
  agregarActivo(activo, cantidad) {
    if (cantidad <= 0 || Number.isNaN(cantidad))
      throw new Error("Cantidad inválida.");
    const simbolo = activo.getSimbolo();
    const actual = this.#cartera.get(simbolo) ?? 0;
    this.#cartera.set(simbolo, actual + cantidad);
  }

  quitarActivo(activo, cantidad) {
    if (cantidad <= 0 || Number.isNaN(cantidad))
      throw new Error("Cantidad inválida.");
    const simbolo = activo.getSimbolo();
    const actual = this.#cartera.get(simbolo) ?? 0;
    if (cantidad > actual)
      throw new Error(`No tenés suficientes unidades de ${simbolo}.`);
    const nuevo = actual - cantidad;
    if (nuevo === 0) this.#cartera.delete(simbolo);
    else this.#cartera.set(simbolo, nuevo);
  }

  obtenerCantidad(activo) {
    return this.#cartera.get(activo.getSimbolo()) ?? 0;
  }

  obtenerCartera() {
    // copia superficial para lectura segura
    return new Map(this.#cartera);
  }

  static fromJSON(data) {
    const cuenta = new Cuenta(data.id, data.saldo);
    if (data.cartera) {
      cuenta.#cartera = new Map(Object.entries(data.cartera)); // reconstruye el Map
    }
    return cuenta;
  }

  toJSON() {
    return {
      id: this.#id,
      saldo: this.#saldo,
      cartera: Object.fromEntries(this.#cartera), // Convierte el Map a objeto plano
    };
  }
}
