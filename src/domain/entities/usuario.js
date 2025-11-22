import { Cuenta } from "./cuenta.js";

export class Usuario {
  #nombre;
  #password;
  #cuenta;
  #historial;

  constructor(nombre, password, saldoInicial = 0) {
    if (!nombre) {
      throw new Error("El nombre es obligatorio.");
    }
    this.#nombre = nombre;
    this.#password = password;
    this.#cuenta = [new Cuenta(`${nombre}-main`, saldoInicial)];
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
      cuentas: this.#cuenta.map((c) => c.toJSON()), // array de cuentas serializadas
      historial: this.#historial,
    };
  }

  static fromJSON(data) {
    const usuario = new Usuario(data.nombre, data.password, 0);
    usuario.#cuenta = Array.isArray(data.cuentas)
      ? data.cuentas.map((c) => Cuenta.fromJSON(c))
      : [];
    usuario.#historial = data.historial || [];
    return usuario;
  }
}
