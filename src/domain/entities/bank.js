export class Banco {
  constructor(nombre, codigo, cuentaReceptora) {
    this.nombre = nombre;
    this.codigo = codigo;
    this.cuentaReceptora = cuentaReceptora;
  }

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
