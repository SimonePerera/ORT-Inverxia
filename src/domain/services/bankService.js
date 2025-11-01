//RF18 Controla errores y notificaciones relacionadas con saldos insuficientes o validaciones previas.
import { Transaccion } from "../entities/transaction.js";
import { Cuenta } from "../entities/account.js";

export class BankService {
  static transferir(cuentaOrigen, cuentaDestino, monto, comision = 0.01) {
    if (
      !(cuentaOrigen instanceof Cuenta) ||
      !(cuentaDestino instanceof Cuenta)
    ) {
      throw new Error("Cuentas inválidas para transferencia.");
    }

    const transaccion = new Transaccion(
      "transferencia",
      monto,
      cuentaOrigen,
      cuentaDestino,
      null,
      comision,
    );
    transaccion.ejecutar();
    return transaccion;
  }
}
