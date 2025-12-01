import { Cuenta } from "./cuenta.js";

export class Usuario {
  #nombre;
  #password;
  #cuenta;

  constructor(nombre, password, saldoInicial = 0) {
    if (!nombre) {
      throw new Error("El nombre es obligatorio.");
    }
    this.#nombre = nombre;
    this.#password = password;
    this.#cuenta = new Cuenta(`${nombre}-main`, saldoInicial);
  }

  getNombre() {
    return this.#nombre;
  }

  getCuentas() {
    return this.#cuenta;
  }

  getSaldoTotal() {
    return this.#cuenta.getSaldoReal();
  }

  tieneFondosSuficientes(monto) {
    return this.getSaldoTotal() >= monto;
  }

  toJSON() {
    return {
      nombre: this.#nombre,
      password: this.#password,
      cuenta: this.#cuenta.toJSON(),
    };
  }

  static fromJSON(data) {
    const cuenta = Cuenta.fromJSON(data.cuenta);
    const usuario = new Usuario(data.nombre, data.password, cuenta.getSaldo());
    usuario.#cuenta = cuenta;
    return usuario;
  }
}
