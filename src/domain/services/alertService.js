import { Cuenta } from "../entities/account.js";

export class AlertService {
  static verificarSaldo(cuenta, monto) {
    if (!(cuenta instanceof Cuenta)) throw new Error("Cuenta inválida.");
    if (cuenta.getSaldoReal() < monto) {
      return "Saldo insuficiente para completar la operación.";
    }
    return null;
  }
}
