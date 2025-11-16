import { Cuenta } from "./account.js";

export class Usuario {
  #nombre;
  #password;
  #cuenta;
  #historial;

  constructor(nombre, password, saldoInicial = 0) {
    this.#nombre = nombre;
    this.#password = password;
    this.#cuenta = new Cuenta(`${nombre}-main`, saldoInicial);
    this.#historial = [];
  }

  getNombre() {
    return this.#nombre;
  }

  agregarCuenta(cuenta) {
    if (!(cuenta instanceof Cuenta)) {
      throw new Error("Debe agregarse una instancia válida de Cuenta.");
    }
    this.#cuenta.push(cuenta);
  }

  getCuentas() {
    return this.#cuenta;
  }

  getSaldoTotal() {
    return this.#cuenta.reduce((acc, c) => acc + c.getSaldoReal(), 0);
  }

  tieneFondosSuficientes(monto) {
    return this.getSaldoTotal() >= monto;
  }

  agregarTransaccion(transaccion) {
    this.#historial.push({
      fecha: new Date().toISOString(),
      ...transaccion,
    });
  }

  toJSON() {
    return {
      nombre: this.#nombre,
      password: this.#password,
      cuenta: this.#cuenta.toJSON(),
      historial: this.#historial,
    };
  }

  static fromJSON(data) {
    const cuenta = Cuenta.fromJSON(data.cuenta);
    const usuario = new Usuario(data.nombre, data.password, cuenta.getSaldo());
    usuario.#cuenta = cuenta;
    usuario.#historial = data.historial || [];
    return usuario;
  }
}
