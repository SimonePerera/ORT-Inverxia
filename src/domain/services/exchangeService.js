//RF19-20. Este servicio maneja compras y ventas de activos, aplicando comisiones y validando saldo.
import { Transaccion } from "../entities/transaction.js";
import { Cuenta } from "../entities/account.js";
import { Activo } from "../entities/asset.js";

export class ExchangeService {
  static comprarActivo(cuenta, activo, monto, comision = 0.02) {
    if (!(cuenta instanceof Cuenta)) throw new Error("Cuenta inválida.");
    if (!(activo instanceof Activo)) throw new Error("Activo inválido.");

    const transaccion = new Transaccion(
      "compra",
      monto,
      cuenta,
      null,
      activo,
      comision,
    );
    transaccion.ejecutar();
    return transaccion;
  }

  static venderActivo(cuenta, activo, monto, comision = 0.01) {
    if (!(cuenta instanceof Cuenta)) throw new Error("Cuenta inválida.");
    if (!(activo instanceof Activo)) throw new Error("Activo inválido.");

    const transaccion = new Transaccion(
      "venta",
      monto,
      cuenta,
      null,
      activo,
      comision,
    );
    transaccion.ejecutar();
    return transaccion;
  }
}
