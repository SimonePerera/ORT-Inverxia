import { describe, test, expect } from "@jest/globals";
import { Cuenta } from "../entities/cuenta.js";
import { Activo } from "../entities/activo.js";
import { ExchangeService } from "../services/exchangeService.js";
import { BankService } from "../services/bankService.js";
import { SimulationService } from "../services/simulationService.js";
import { AlertService } from "../services/alertService.js";
import { Banco } from "../entities/banco.js";

describe("Servicios de dominio", () => {
  test("Compra de activo con comisión", () => {
    const cuenta = new Cuenta("Principal", 1000);
    const activo = new Activo("AAPL", "Apple Inc.", 150, "up");
    ExchangeService.comprarActivo(cuenta, activo, 200);
    expect(cuenta.getSaldoReal()).toBeCloseTo(796);
  });

  test("Transferencia entre cuentas con comisión 1.5%", () => {
    const origen = new Cuenta("Origen", 10000);
    // cuenta Santander válida con 12 dígitos
    const bancoDestino = new Banco("Santander", "SANT", "002987654321");

    const mensaje = BankService.transferir(origen, bancoDestino, 300);

    // Comisión aplicada: 300 * 0.015 = 4.5
    // Total debitado: 304.5 → saldo final = 10000 - 304.5 = 9695.5
    expect(origen.getSaldoReal()).toBeCloseTo(9695.5);
    expect(mensaje).toContain(
      "Transferencia de $300.00 enviada al banco Santander (Cuenta 002987654321). Comisión aplicada: 1.5% ($4.50).",
    );
  });

  test("Simulación de inversión", () => {
    const activo = new Activo("TSLA", "Tesla", 100, "up");
    const result = SimulationService.simularInversion(activo, 1000, 5);
    expect(result.resultado).toBe("1050.00");
  });

  test("Alerta de saldo insuficiente", () => {
    const cuenta = new Cuenta("Principal", 100);
    const alerta = AlertService.verificarSaldo(cuenta, 500);
    expect(alerta).toBe("Saldo insuficiente para completar la operación.");
  });
});
