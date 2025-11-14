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
  }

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

  setPrecio(nuevoPrecio) {
    if (nuevoPrecio <= 0 || isNaN(nuevoPrecio)) {
      throw new Error("El nuevo precio debe ser válido.");
    }
    this.#precio = nuevoPrecio;
  }

  toString() {
    return `${this.#simbolo} - ${this.#nombre}: $${this.#precio.toFixed(2)}`;
  }
}
