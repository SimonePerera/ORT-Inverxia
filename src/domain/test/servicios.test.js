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

  // ========== ALERTSERVICE - Tests adicionales ==========
  test("AlertService retorna null cuando el saldo es suficiente", () => {
    const cuenta = new Cuenta("Principal", 1000);
    const alerta = AlertService.verificarSaldo(cuenta, 500);
    expect(alerta).toBeNull();
  });

  test("AlertService lanza error si la cuenta es inválida", () => {
    expect(() => AlertService.verificarSaldo({}, 100)).toThrow(
      "Cuenta inválida.",
    );
    expect(() => AlertService.verificarSaldo(null, 100)).toThrow(
      "Cuenta inválida.",
    );
  });

  // ========== BANKSERVICE - Tests adicionales ==========
  test("BankService transferir lanza error si cuenta origen es inválida", () => {
    const banco = new Banco("Santander", "SANT", "002987654321");
    expect(() => BankService.transferir({}, banco, 100)).toThrow(
      "Cuenta de origen inválida.",
    );
    expect(() => BankService.transferir(null, banco, 100)).toThrow(
      "Cuenta de origen inválida.",
    );
  });

  test("BankService transferir lanza error si banco destino es inválido", () => {
    const cuenta = new Cuenta("c1", 1000);
    expect(() => BankService.transferir(cuenta, {}, 100)).toThrow(
      "Banco destino inválido.",
    );
    expect(() => BankService.transferir(cuenta, null, 100)).toThrow(
      "Banco destino inválido.",
    );
  });

  test("BankService transferir lanza error si comisión es negativa", () => {
    const cuenta = new Cuenta("c1", 1000);
    const banco = new Banco("Santander", "SANT", "002987654321");
    expect(() => BankService.transferir(cuenta, banco, 100, -0.1)).toThrow(
      "Comisión fuera de rango.",
    );
  });

  test("BankService transferir lanza error si comisión es mayor a 0.5", () => {
    const cuenta = new Cuenta("c1", 1000);
    const banco = new Banco("Santander", "SANT", "002987654321");
    expect(() => BankService.transferir(cuenta, banco, 100, 0.6)).toThrow(
      "Comisión fuera de rango.",
    );
  });

  test("BankService transferir lanza error si saldo es insuficiente con comisión", () => {
    const cuenta = new Cuenta("c1", 100);
    const banco = new Banco("Santander", "SANT", "002987654321");
    expect(() => BankService.transferir(cuenta, banco, 99)).toThrow(
      /Saldo insuficiente/,
    );
  });

  test("BankService transferir lanza error si monto es 0 o negativo", () => {
    const cuenta = new Cuenta("c1", 1000);
    const banco = new Banco("Santander", "SANT", "002987654321");
    expect(() => BankService.transferir(cuenta, banco, 0)).toThrow(
      "Monto inválido.",
    );
    expect(() => BankService.transferir(cuenta, banco, -100)).toThrow(
      "Monto inválido.",
    );
  });

  test("BankService transferir lanza error si monto es NaN", () => {
    const cuenta = new Cuenta("c1", 1000);
    const banco = new Banco("Santander", "SANT", "002987654321");
    expect(() => BankService.transferir(cuenta, banco, NaN)).toThrow(
      "Monto inválido.",
    );
  });

  // ========== EXCHANGESERVICE - comprarActivo - Tests adicionales ==========
  test("ExchangeService comprarActivo lanza error si cuenta es inválida", () => {
    const activo = new Activo("AAPL", "Apple", 150, "up");
    expect(() => ExchangeService.comprarActivo({}, activo, 100)).toThrow(
      "Cuenta inválida.",
    );
    expect(() => ExchangeService.comprarActivo(null, activo, 100)).toThrow(
      "Cuenta inválida.",
    );
  });

  test("ExchangeService comprarActivo lanza error si activo es inválido", () => {
    const cuenta = new Cuenta("c1", 1000);
    expect(() => ExchangeService.comprarActivo(cuenta, {}, 100)).toThrow(
      "Activo inválido.",
    );
    expect(() => ExchangeService.comprarActivo(cuenta, null, 100)).toThrow(
      "Activo inválido.",
    );
  });

  test("ExchangeService comprarActivo lanza error si monto es 0", () => {
    const cuenta = new Cuenta("c1", 1000);
    const activo = new Activo("AAPL", "Apple", 150, "up");
    expect(() => ExchangeService.comprarActivo(cuenta, activo, 0)).toThrow(
      "Monto inválido.",
    );
  });

  test("ExchangeService comprarActivo lanza error si monto es negativo", () => {
    const cuenta = new Cuenta("c1", 1000);
    const activo = new Activo("AAPL", "Apple", 150, "up");
    expect(() => ExchangeService.comprarActivo(cuenta, activo, -100)).toThrow(
      "Monto inválido.",
    );
  });

  test("ExchangeService comprarActivo lanza error si monto es NaN", () => {
    const cuenta = new Cuenta("c1", 1000);
    const activo = new Activo("AAPL", "Apple", 150, "up");
    expect(() => ExchangeService.comprarActivo(cuenta, activo, NaN)).toThrow(
      "Monto inválido.",
    );
  });

  test("ExchangeService comprarActivo lanza error si comisión es negativa", () => {
    const cuenta = new Cuenta("c1", 1000);
    const activo = new Activo("AAPL", "Apple", 150, "up");
    expect(() =>
      ExchangeService.comprarActivo(cuenta, activo, 100, -0.1),
    ).toThrow("Comisión fuera de rango.");
  });

  test("ExchangeService comprarActivo lanza error si comisión es mayor a 0.5", () => {
    const cuenta = new Cuenta("c1", 1000);
    const activo = new Activo("AAPL", "Apple", 150, "up");
    expect(() =>
      ExchangeService.comprarActivo(cuenta, activo, 100, 0.6),
    ).toThrow("Comisión fuera de rango.");
  });

  test("ExchangeService comprarActivo lanza error si saldo es insuficiente", () => {
    const cuenta = new Cuenta("c1", 100);
    const activo = new Activo("AAPL", "Apple", 150, "up");
    expect(() => ExchangeService.comprarActivo(cuenta, activo, 200)).toThrow(
      "Saldo insuficiente para la compra.",
    );
  });

  test("ExchangeService comprarActivo retorna objeto con información correcta", () => {
    const cuenta = new Cuenta("c1", 1000);
    const activo = new Activo("AAPL", "Apple", 150, "up");

    const resultado = ExchangeService.comprarActivo(cuenta, activo, 300);

    expect(resultado.tipo).toBe("compra");
    expect(resultado.simbolo).toBe("AAPL");
    expect(resultado.unidades).toBeCloseTo(2);
    expect(resultado.precio).toBe(150);
    expect(resultado.comision).toBe(0.02);
    expect(resultado.costoTotal).toBeCloseTo(306);
  });

  // ========== EXCHANGESERVICE - venderActivo - Tests adicionales ==========
  test("ExchangeService venderActivo lanza error si cuenta es inválida", () => {
    const activo = new Activo("AAPL", "Apple", 150, "up");
    expect(() => ExchangeService.venderActivo({}, activo, 100)).toThrow(
      "Cuenta inválida.",
    );
    expect(() => ExchangeService.venderActivo(null, activo, 100)).toThrow(
      "Cuenta inválida.",
    );
  });

  test("ExchangeService venderActivo lanza error si activo es inválido", () => {
    const cuenta = new Cuenta("c1", 1000);
    expect(() => ExchangeService.venderActivo(cuenta, {}, 100)).toThrow(
      "Activo inválido.",
    );
    expect(() => ExchangeService.venderActivo(cuenta, null, 100)).toThrow(
      "Activo inválido.",
    );
  });

  test("ExchangeService venderActivo lanza error si monto es 0", () => {
    const cuenta = new Cuenta("c1", 1000);
    const activo = new Activo("AAPL", "Apple", 150, "up");
    expect(() => ExchangeService.venderActivo(cuenta, activo, 0)).toThrow(
      "Monto inválido.",
    );
  });

  test("ExchangeService venderActivo lanza error si monto es negativo", () => {
    const cuenta = new Cuenta("c1", 1000);
    const activo = new Activo("AAPL", "Apple", 150, "up");
    expect(() => ExchangeService.venderActivo(cuenta, activo, -100)).toThrow(
      "Monto inválido.",
    );
  });

  test("ExchangeService venderActivo lanza error si monto es NaN", () => {
    const cuenta = new Cuenta("c1", 1000);
    const activo = new Activo("AAPL", "Apple", 150, "up");
    expect(() => ExchangeService.venderActivo(cuenta, activo, NaN)).toThrow(
      "Monto inválido.",
    );
  });

  test("ExchangeService venderActivo lanza error si comisión es negativa", () => {
    const cuenta = new Cuenta("c1", 1000);
    const activo = new Activo("AAPL", "Apple", 150, "up");
    cuenta.agregarActivo(activo, 10);
    expect(() =>
      ExchangeService.venderActivo(cuenta, activo, 100, -0.1),
    ).toThrow("Comisión fuera de rango.");
  });

  test("ExchangeService venderActivo lanza error si comisión es mayor a 0.5", () => {
    const cuenta = new Cuenta("c1", 1000);
    const activo = new Activo("AAPL", "Apple", 150, "up");
    cuenta.agregarActivo(activo, 10);
    expect(() =>
      ExchangeService.venderActivo(cuenta, activo, 100, 0.6),
    ).toThrow("Comisión fuera de rango.");
  });

  test("ExchangeService venderActivo lanza error si no hay suficientes unidades", () => {
    const cuenta = new Cuenta("c1", 1000);
    const activo = new Activo("AAPL", "Apple", 150, "up");
    cuenta.agregarActivo(activo, 1);
    expect(() => ExchangeService.venderActivo(cuenta, activo, 300)).toThrow(
      /Transacción no ejecutada/,
    );
  });

  test("ExchangeService venderActivo funciona correctamente con comisión por defecto", () => {
    const cuenta = new Cuenta("c1", 1000);
    const activo = new Activo("AAPL", "Apple", 150, "up");
    cuenta.agregarActivo(activo, 10);

    const resultado = ExchangeService.venderActivo(cuenta, activo, 300);

    expect(resultado.tipo).toBe("venta");
    expect(resultado.simbolo).toBe("AAPL");
    expect(resultado.unidades).toBeCloseTo(2);
    expect(resultado.precio).toBe(150);
    expect(resultado.comision).toBe(0.01);
    expect(resultado.ingresoNeto).toBeCloseTo(297);
    expect(cuenta.getSaldoReal()).toBeCloseTo(1297);
  });

  test("ExchangeService venderActivo funciona correctamente con comisión personalizada", () => {
    const cuenta = new Cuenta("c1", 1000);
    const activo = new Activo("AAPL", "Apple", 150, "up");
    cuenta.agregarActivo(activo, 10);

    const resultado = ExchangeService.venderActivo(cuenta, activo, 300, 0.05);

    expect(resultado.tipo).toBe("venta");
    expect(resultado.ingresoNeto).toBeCloseTo(285);
    expect(cuenta.getSaldoReal()).toBeCloseTo(1285);
  });

  // ========== SIMULATIONSERVICE - Tests adicionales ==========
  test("SimulationService simularInversion lanza error si activo es inválido", () => {
    expect(() => SimulationService.simularInversion({}, 1000, 5)).toThrow(
      "Activo inválido.",
    );
    expect(() => SimulationService.simularInversion(null, 1000, 5)).toThrow(
      "Activo inválido.",
    );
  });

  test("SimulationService simularInversion lanza error si monto es 0", () => {
    const activo = new Activo("TSLA", "Tesla", 100, "up");
    expect(() => SimulationService.simularInversion(activo, 0, 5)).toThrow(
      "Monto inválido.",
    );
  });

  test("SimulationService simularInversion lanza error si monto es negativo", () => {
    const activo = new Activo("TSLA", "Tesla", 100, "up");
    expect(() => SimulationService.simularInversion(activo, -1000, 5)).toThrow(
      "Monto inválido.",
    );
  });

  test("SimulationService simularInversion lanza error si monto es NaN", () => {
    const activo = new Activo("TSLA", "Tesla", 100, "up");
    expect(() => SimulationService.simularInversion(activo, NaN, 5)).toThrow(
      "Monto inválido.",
    );
  });

  test("SimulationService simularInversion lanza error si variación es NaN", () => {
    const activo = new Activo("TSLA", "Tesla", 100, "up");
    expect(() => SimulationService.simularInversion(activo, 1000, NaN)).toThrow(
      "Variación inválida.",
    );
  });

  test("SimulationService simularInversion funciona con variación negativa", () => {
    const activo = new Activo("TSLA", "Tesla", 100, "up");
    const result = SimulationService.simularInversion(activo, 1000, -10);
    expect(result.resultado).toBe("900.00");
    expect(result.variacion).toBe(-10);
  });

  test("SimulationService simularInversion funciona con variación 0", () => {
    const activo = new Activo("TSLA", "Tesla", 100, "up");
    const result = SimulationService.simularInversion(activo, 1000, 0);
    expect(result.resultado).toBe("1000.00");
    expect(result.variacion).toBe(0);
  });
});
