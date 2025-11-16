//RF 21 (simulación de inversiones sin afectar la cuenta).
import { Activo } from "../entities/activo.js";

export class SimulationService {
  static simularInversion(activo, monto, variacionPorcentual) {
    if (!(activo instanceof Activo)) throw new Error("Activo inválido.");
    if (isNaN(monto) || monto <= 0) throw new Error("Monto inválido.");
    if (isNaN(variacionPorcentual)) throw new Error("Variación inválida.");

    const resultado = monto * (1 + variacionPorcentual / 100);
    return {
      activo: activo.getSimbolo(),
      inversionInicial: monto,
      variacion: variacionPorcentual,
      resultado: resultado.toFixed(2),
    };
  }
}
