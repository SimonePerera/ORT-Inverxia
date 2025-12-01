import { describe, test, expect } from "@jest/globals";
import { Cuenta } from "../entities/cuenta.js";
import { Activo } from "../entities/activo.js";
import { Transaccion } from "../entities/transaccion.js";

describe("Transaccion", () => {
  test("ejecuta una compra y descuenta el monto más la comisión (RF-19, RF-20)", () => {
    const cuenta = new Cuenta("Principal", 1000);
    const activo = new Activo("BTC", "Bitcoin", 200, "up");

    const t = new Transaccion("compra", 200, cuenta, null, activo, 0.02);
    t.ejecutar();

    expect(cuenta.getSaldoReal()).toBeCloseTo(796); // 1000 - (200 * 1.02)
  });

  test("lanza error si la cuenta no tiene fondos suficientes (RF-23)", () => {
    const cuenta = new Cuenta("Principal", 100);
    const activo = new Activo("BTC", "Bitcoin", 200, "up");

    expect(() => {
      const t = new Transaccion("compra", 200, cuenta, null, activo, 0.02);
      t.ejecutar();
    }).toThrow("Saldo insuficiente para realizar la transacción.");
  });

  test("realiza una transferencia entre cuentas (RF-18)", () => {
    const origen = new Cuenta("Cuenta Origen", 1000);
    const destino = new Cuenta("Cuenta Destino", 500);

    const t = new Transaccion(
      "transferencia",
      300,
      origen,
      destino,
      null,
      0.01,
    );
    t.ejecutar();

    expect(origen.getSaldoReal()).toBeCloseTo(697); // 1000 - (300 * 1.01)
    expect(destino.getSaldoReal()).toBeCloseTo(800); // 500 + 300
  });

  test("ejecuta una venta y acredita el monto sin descontar comisión (RF-21)", () => {
    const cuenta = new Cuenta("Principal", 500);
    const activo = new Activo("ETH", "Ethereum", 300, "down");

    const t = new Transaccion("venta", 300, cuenta, null, activo, 0.02);
    t.ejecutar();

    expect(cuenta.getSaldoReal()).toBeCloseTo(800); // 500 + 300
  });

  test("lanza error si la comisión está fuera del rango permitido (RF-22)", () => {
    const cuenta = new Cuenta("Principal", 1000);
    const activo = new Activo("BTC", "Bitcoin", 200, "up");

    expect(() => {
      new Transaccion("compra", 200, cuenta, null, activo, 0.05);
    }).toThrow("La comisión debe estar entre 1% y 3%.");
  });

  test("lanza error si el tipo de transacción es inválido (RF-24)", () => {
    const cuenta = new Cuenta("Principal", 1000);

    expect(() => {
      new Transaccion("donación", 100, cuenta);
    }).toThrow("Tipo de transacción inválido.");
  });

  test("lanza error si el monto es negativo o inválido", () => {
    const cuenta = new Cuenta("Principal", 1000);

    expect(() => {
      new Transaccion("compra", -100, cuenta);
    }).toThrow("El monto debe ser positivo y válido.");

    expect(() => {
      new Transaccion("compra", NaN, cuenta);
    }).toThrow("El monto debe ser positivo y válido.");
  });

  test("lanza error si la cuenta de origen no es válida", () => {
    const activo = new Activo("BTC", "Bitcoin", 200, "up");

    expect(() => {
      new Transaccion("compra", 200, null, null, activo, 0.02);
    }).toThrow("Cuenta de origen inválida.");
  });

  test("lanza error si la cuenta destino no es válida en transferencia", () => {
    const origen = new Cuenta("Origen", 1000);

    expect(() => {
      new Transaccion("transferencia", 200, origen, "no es cuenta", null, 0.02);
    }).toThrow("Cuenta destino inválida.");
  });

  test("lanza error si el activo no es válido", () => {
    const cuenta = new Cuenta("Principal", 1000);

    expect(() => {
      new Transaccion("compra", 200, cuenta, null, "no es activo", 0.02);
    }).toThrow("Activo inválido.");
  });

  test("getResumen devuelve el resumen correcto", () => {
    const cuenta = new Cuenta("Principal", 1000);
    const activo = new Activo("BTC", "Bitcoin", 200, "up");

    const t = new Transaccion("compra", 200, cuenta, null, activo, 0.02);
    const resumen = t.getResumen();

    expect(resumen).toBe("COMPRA - Monto: $200.00 - Comisión: 2.0%");
  });
});
