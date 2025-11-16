export class Activo {
  #simbolo;
  #nombre;
  #precio;
  #estado;

  constructor(simbolo, nombre, precio, estado) {
    this.#simbolo = simbolo;
    this.#nombre = nombre;
    this.#precio = precio;
    this.#estado = estado;
    this.validar();
  }

  validar() {
    if (!this.#simbolo || !this.#nombre) {
      throw new Error("El activo debe tener símbolo y nombre.");
    }
    if (this.#precio <= 0 || isNaN(this.#precio)) {
      throw new Error("El precio del activo debe ser mayor que cero.");
    }
    const estadosPermitidos = ["up", "down"];
    if (!estadosPermitidos.includes(this.#estado)) {
      throw new Error(
        `El estado es inválido. Debe ser uno de: ${estadosPermitidos.join(", ")}.`,
      );
    }
  }

  // ------------------------------------
  // getters
  // ------------------------------------

  getSimbolo() {
    return this.#simbolo;
  }

  getNombre() {
    return this.#nombre;
  }

  getPrecio() {
    return this.#precio;
  }

  getEstado() {
    return this.#estado;
  }

<<<<<<< HEAD:src/domain/entities/asset.js
=======
  // ------------------------------------
  // setters
  // ------------------------------------

>>>>>>> dev:src/domain/entities/activo.js
  setPrecio(nuevoPrecio) {
    if (nuevoPrecio <= 0 || isNaN(nuevoPrecio)) {
      throw new Error("El nuevo precio debe ser válido.");
    }
    this.#precio = nuevoPrecio;
  }

  setEstado(estado) {
    const estadosPermitidos = ["up", "down"];
    if (!estadosPermitidos.includes(estado)) {
      throw new Error("Estado inválido.");
    }
    this.#estado = estado;
  }

  toString() {
    return `${this.#simbolo} - ${this.#nombre}: $${this.#precio.toFixed(2)}`;
  }
}
