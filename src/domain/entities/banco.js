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

    const soloDigitos = this.cuentaReceptora.replace(/\D/g, "");

    switch (this.codigo) {
      case "BROU":
        if (soloDigitos.length !== 14) {
          throw new Error(
            "La cuenta BROU debe tener exactamente 14 dígitos (9 + 5).",
          );
        }
        break;
      case "ITAU":
        if (soloDigitos.length !== 7) {
          throw new Error("La cuenta Itaú debe tener exactamente 7 dígitos.");
        }
        break;
      case "SCOT":
        if (soloDigitos.length < 10) {
          throw new Error(
            "La cuenta Scotiabank debe tener al menos 10 dígitos.",
          );
        }
        break;
      case "SANT":
        if (soloDigitos.length !== 12) {
          throw new Error(
            "La cuenta Santander debe tener exactamente 12 dígitos.",
          );
        }
        break;
      case "BBVA":
        if (soloDigitos.length > 9) {
          throw new Error("La cuenta BBVA debe tener hasta 9 dígitos.");
        }
        break;
      default:
        if (soloDigitos.length < 9) {
          throw new Error(
            "Las cuentas genéricas debe tener al menos 10 dígitos.",
          );
        }
        break;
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
