// src/domain/services/exchangeService.js
import { Cuenta } from "../entities/cuenta.js";
import { Activo } from "../entities/activo.js";

// --------- CONSTANTES (sin números mágicos) ---------
const COMISION_COMPRA_POR_DEFECTO = 0.02; // 2%
const COMISION_VENTA_POR_DEFECTO = 0.01; // 1%

export class ExchangeService {
  static comprarActivo(
    cuenta,
    activo,
    montoDinero,
    comision = COMISION_COMPRA_POR_DEFECTO,
  ) {
    if (!(cuenta instanceof Cuenta)) throw new Error("Cuenta inválida.");
    if (!(activo instanceof Activo)) throw new Error("Activo inválido.");
    if (montoDinero <= 0 || Number.isNaN(montoDinero))
      throw new Error("Monto inválido.");
    if (comision < 0 || comision > 0.5)
      throw new Error("Comisión fuera de rango.");

    const precio = activo.getPrecio();
    if (precio <= 0 || Number.isNaN(precio))
      throw new Error("Precio de activo inválido.");

    // Unidades fraccionarias para que la UI y los tests conserven su comportamiento
    const unidades = montoDinero / precio;
    const costoTotal = montoDinero * (1 + comision);

    if (costoTotal > cuenta.getSaldoReal())
      throw new Error("Saldo insuficiente para la compra.");

    cuenta.retirar(costoTotal);
    cuenta.agregarActivo(activo, unidades);

    return {
      tipo: "compra",
      simbolo: activo.getSimbolo(),
      unidades,
      precio,
      comision,
      costoTotal,
    };
  }

  static venderActivo(
    cuenta,
    activo,
    montoDinero,
    comision = COMISION_VENTA_POR_DEFECTO,
  ) {
    if (!(cuenta instanceof Cuenta)) throw new Error("Cuenta inválida.");
    if (!(activo instanceof Activo)) throw new Error("Activo inválido.");
    if (montoDinero <= 0 || Number.isNaN(montoDinero))
      throw new Error("Monto inválido.");
    if (comision < 0 || comision > 0.5)
      throw new Error("Comisión fuera de rango.");

    const precio = activo.getPrecio();
    if (precio <= 0 || Number.isNaN(precio))
      throw new Error("Precio de activo inválido.");

    const unidades = montoDinero / precio;
    const disponibles = cuenta.obtenerCantidad(activo);
    if (unidades > disponibles) {
      throw new Error(
        `Transacción no ejecutada, dispones de: ${disponibles.toFixed(6)} unidades de ${activo.getSimbolo()}.`,
      );
    }

    const ingresoNeto = montoDinero * (1 - comision);

    cuenta.quitarActivo(activo, unidades);
    cuenta.depositar(ingresoNeto);

    return {
      tipo: "venta",
      simbolo: activo.getSimbolo(),
      unidades,
      precio,
      comision,
      ingresoNeto,
    };
  }
}
