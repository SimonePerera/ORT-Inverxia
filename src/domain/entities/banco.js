export class Banco {
  constructor(nombre, codigo, cuentaReceptora) {
    this.nombre = nombre;
    this.codigo = codigo;
    this.cuentaReceptora = cuentaReceptora;

    this.validar();
  }

  validar() {
    if (!this.nombre || typeof this.nombre !== "string") {
      throw new Error("El banco debe tener un nombre válido.");
    }

    if (!this.codigo || typeof this.codigo !== "string") {
      throw new Error("El banco debe tener un código válido.");
    }

    if (!this.cuentaReceptora || typeof this.cuentaReceptora !== "string") {
      throw new Error("El banco debe tener una cuenta receptora válida.");
    }
  }

  // ------------------------------------
  // getters
  // ------------------------------------

  getNombre() {
    return this.nombre;
  }

  getCodigo() {
    return this.codigo;
  }

  getCuentaReceptora() {
    return this.cuentaReceptora;
  }
}
