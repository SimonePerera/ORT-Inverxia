//RF18 Controla errores y notificaciones relacionadas con saldos insuficientes o validaciones previas.
import { Banco } from "../entities/bank.js";
import { Cuenta } from "../entities/account.js";

const COMISION_TRANSFERENCIA = 0.015; // 1.5 %

export class BankService {
  static transferir(origen, destinoBanco, monto, comision = COMISION_TRANSFERENCIA) {
    if (!(origen instanceof Cuenta)) throw new Error("Cuenta de origen inválida.");
    if (!(destinoBanco instanceof Banco)) throw new Error("Banco destino inválido.");
    if (monto <= 0 || Number.isNaN(monto)) throw new Error("Monto inválido.");

    const totalConComision = monto * (1 + comision);
    if (totalConComision > origen.getSaldoReal()) throw new Error("Saldo insuficiente.");

    origen.retirar(totalConComision);
    return `Transferencia de $${monto.toFixed(2)} enviada al banco ${destinoBanco.getNombre()} (Cuenta ${destinoBanco.getCuentaReceptora()}). Comisión aplicada: ${(comision * 100).toFixed(1)} % ($${(monto * comision).toFixed(2)}).`;
  }
}
