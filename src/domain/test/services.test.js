import { describe, test, expect } from "@jest/globals";
import { Cuenta } from "../entities/account.js";
import { Activo } from "../entities/activo.js";
import { ExchangeService } from "../services/exchangeService.js";
import { BankService } from "../services/bankService.js";
import { SimulationService } from "../services/simulationService.js";
import { AlertService } from "../services/alertService.js";

describe("Servicios de dominio", () => {
  test("Compra de activo con comisión", () => {
    const cuenta = new Cuenta("Principal", 1000);
    const activo = new Activo("AAPL", "Apple Inc.", 150);
    ExchangeService.comprarActivo(cuenta, activo, 200);
    expect(cuenta.getSaldoReal()).toBeCloseTo(796);
  });

  test("Transferencia entre cuentas", () => {
    const origen = new Cuenta("Origen", 1000);
    const destino = new Cuenta("Destino", 500);
    BankService.transferir(origen, destino, 300);
    expect(origen.getSaldoReal()).toBeCloseTo(697);
    expect(destino.getSaldoReal()).toBeCloseTo(800);
  });

  test("Simulación de inversión", () => {
    const activo = new Activo("TSLA", "Tesla", 100);
    const result = SimulationService.simularInversion(activo, 1000, 5);
    expect(result.resultado).toBe("1050.00");
  });

  test("Alerta de saldo insuficiente", () => {
    const cuenta = new Cuenta("Principal", 100);
    const alerta = AlertService.verificarSaldo(cuenta, 500);
    expect(alerta).toBe("Saldo insuficiente para completar la operación.");
  });
});
