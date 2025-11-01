import { Cuenta } from "./account.js";

export class Usuario {
  #nombre;
  #cuentas;

  constructor(nombre) {
    this.#nombre = nombre;
    this.#cuentas = [];
  }

  getNombre() {
    return this.#nombre;
  }

  agregarCuenta(cuenta) {
    if (!(cuenta instanceof Cuenta)) {
      throw new Error("Debe agregarse una instancia válida de Cuenta.");
    }
    this.#cuentas.push(cuenta);
  }

  getCuentas() {
    return this.#cuentas;
  }

  getSaldoTotal() {
    return this.#cuentas.reduce((acc, c) => acc + c.getSaldoReal(), 0);
  }

  tieneFondosSuficientes(monto) {
    return this.getSaldoTotal() >= monto;
  }
}
