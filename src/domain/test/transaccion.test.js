import { describe, test, expect } from "@jest/globals";
import { Cuenta } from "../entities/account.js";
import { Activo } from "../entities/activo.js";
import { Transaccion } from "../entities/transaccion.js";

describe("Transaccion", () => {
  test("ejecuta una compra y descuenta el monto más la comisión (RF-19, RF-20)", () => {
    const cuenta = new Cuenta("Principal", 1000);
    const activo = new Activo("BTC", "Bitcoin", 200);

    const t = new Transaccion("compra", 200, cuenta, null, activo, 0.02);
    t.ejecutar();

    // 1000 - (200 * 1.02) = 796
    expect(cuenta.getSaldoReal()).toBeCloseTo(796);
  });

  test("lanza error si la cuenta no tiene fondos suficientes (RF-23)", () => {
    const cuenta = new Cuenta("Principal", 100);
    const activo = new Activo("BTC", "Bitcoin", 200);

    expect(() => {
      const t = new Transaccion("compra", 200, cuenta, null, activo, 0.02);
      t.ejecutar();
    }).toThrow("Saldo insuficiente");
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

    // origen pierde 300 + 3% = 303
    expect(origen.getSaldoReal()).toBeCloseTo(697);
    expect(destino.getSaldoReal()).toBeCloseTo(800);
  });
});
