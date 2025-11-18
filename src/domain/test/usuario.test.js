import { Cuenta } from "./cuenta.js";

export class Usuario {
  #nombre;
  #cuentas = []; // inicializamos como array vacío

  constructor(nombre) {
    if (!nombre) throw new Error("El nombre es obligatorio.");
    this.#nombre = nombre;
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

  toJSON() {
    return {
      nombre: this.#nombre,
      cuentas: this.#cuentas.map((c) => c.toJSON()),
    };
  }

  static fromJSON(json) {
    const usuario = new Usuario(json.nombre);
    if (Array.isArray(json.cuentas)) {
      json.cuentas.forEach((c) => usuario.agregarCuenta(Cuenta.fromJSON(c)));
    }
    return usuario;
  }
}
