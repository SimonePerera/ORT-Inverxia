//RF18 Controla errores y notificaciones relacionadas con saldos insuficientes o validaciones previas.
import { Banco } from "../entities/banco.js";
import { Cuenta } from "../entities/account.js";

// --------- CONSTANTE GLOBAL (sin números mágicos) ---------
const COMISION_TRANSFERENCIA_POR_DEFECTO = 0.015; // 1.5%

export class BankService {
  /**
   * Transfiere fondos desde una cuenta a un banco local.
   * Aplica una comisión y devuelve un mensaje con el detalle.
   */
  static transferir(
    origen,
    destinoBanco,
    monto,
    comision = COMISION_TRANSFERENCIA_POR_DEFECTO,
  ) {
    if (!(origen instanceof Cuenta))
      throw new Error("Cuenta de origen inválida.");
    if (!(destinoBanco instanceof Banco))
      throw new Error("Banco destino inválido.");
    if (monto <= 0 || Number.isNaN(monto)) throw new Error("Monto inválido.");
    if (comision < 0 || comision > 0.5)
      throw new Error("Comisión fuera de rango.");

    const totalConComision = monto * (1 + comision);

    if (totalConComision > origen.getSaldoReal()) {
      throw new Error(
        `Saldo insuficiente. Total requerido (con comisión): $${totalConComision.toFixed(2)}.`,
      );
    }

    origen.retirar(totalConComision);

    const mensaje = `Transferencia de $${monto.toFixed(
      2,
    )} enviada al banco ${destinoBanco.getNombre()} (Cuenta ${destinoBanco.getCuentaReceptora()}). Comisión aplicada: ${(comision * 100).toFixed(1)}% ($${(
      monto * comision
    ).toFixed(2)}).`;

    return mensaje;
  }
}
