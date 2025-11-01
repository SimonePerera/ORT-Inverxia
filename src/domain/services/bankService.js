//RF18 Controla errores y notificaciones relacionadas con saldos insuficientes o validaciones previas.
import { Banco } from "../entities/bank.js";
import { Cuenta } from "../entities/account.js";

export class BankService {
  static transferir(origen, destinoBanco, monto) {
    if (!(origen instanceof Cuenta)) throw new Error("Cuenta de origen inválida.");
    if (!(destinoBanco instanceof Banco)) throw new Error("Banco destino inválido.");
    if (monto <= 0 || Number.isNaN(monto)) throw new Error("Monto inválido.");
    if (monto > origen.getSaldoReal()) throw new Error("Saldo insuficiente.");

    origen.retirar(monto);
    // No acreditamos en una cuenta real, solo registramos la simulación.
    return `Transferencia de $${monto.toFixed(2)} enviada al banco ${destinoBanco.getNombre()} (Cuenta ${destinoBanco.getCuentaReceptora()}).`;
  }
}