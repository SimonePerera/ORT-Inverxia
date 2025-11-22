import { describe, test, expect } from "@jest/globals";
import { Cuenta } from "../entities/cuenta.js";
import { Activo } from "../entities/activo.js";

describe("Cuenta", () => {
  test("inicializa con saldo 0 por defecto", () => {
    const cuenta = new Cuenta("c1");
    expect(cuenta.getSaldoReal()).toBe(0);
  });

  test("depositar aumenta el saldo", () => {
    const cuenta = new Cuenta("c1");
    cuenta.depositar(100);
    expect(cuenta.getSaldoReal()).toBe(100);
  });

  test("retirar disminuye el saldo", () => {
    const cuenta = new Cuenta("c1", 200);
    cuenta.retirar(50);
    expect(cuenta.getSaldoReal()).toBe(150);
  });

  test("retirar lanza error si monto es mayor al saldo", () => {
    const cuenta = new Cuenta("c1", 100);
    expect(() => cuenta.retirar(200)).toThrow("Saldo insuficiente.");
  });

  test("toggleOculto oculta el saldo", () => {
    const cuenta = new Cuenta("c1", 50);
    cuenta.toggleOculto();
    expect(cuenta.getSaldo()).toBe("••••••");
  });

  test("agregarActivo suma unidades en la cartera", () => {
    const cuenta = new Cuenta("c1");
    const activo = new Activo("AAPL", "Apple Inc.", 150, "up");
    cuenta.agregarActivo(activo, 2);
    expect(cuenta.obtenerCantidad(activo)).toBe(2);
  });

  test("quitarActivo reduce unidades en la cartera", () => {
    const cuenta = new Cuenta("c1");
    const activo = new Activo("TSLA", "Tesla Motors", 250, "up");
    cuenta.agregarActivo(activo, 3);
    cuenta.quitarActivo(activo, 1);
    expect(cuenta.obtenerCantidad(activo)).toBe(2);
  });

  test("obtenerCartera devuelve un Map con activos", () => {
    const cuenta = new Cuenta("c1");
    const activo = new Activo("USDT", "Dólar Americano", 42, "up");
    cuenta.agregarActivo(activo, 5);
    const cartera = cuenta.obtenerCartera();
    expect(cartera.get("USDT")).toBe(5);
  });

  test("toJSON devuelve un objeto plano", () => {
    const cuenta = new Cuenta("c1", 50);
    const json = cuenta.toJSON();
    expect(json).toEqual({ id: "c1", saldo: 50, cartera: {} });
  });

  test("depositar lanza error si monto es inválido", () => {
    const cuenta = new Cuenta("c1");
    expect(() => cuenta.depositar(-100)).toThrow("El monto debe ser positivo.");
    expect(() => cuenta.depositar(NaN)).toThrow("El monto debe ser positivo.");
  });

  test("retirar lanza error si monto es inválido", () => {
    const cuenta = new Cuenta("c1", 100);
    expect(() => cuenta.retirar(-50)).toThrow("El monto debe ser positivo.");
    expect(() => cuenta.retirar(NaN)).toThrow("El monto debe ser positivo.");
  });

  test("quitarActivo lanza error si se intenta quitar más de lo que hay", () => {
    const cuenta = new Cuenta("c1");
    const activo = new Activo("ETH", "Ethereum", 2000, "up");
    cuenta.agregarActivo(activo, 1);

    expect(() => cuenta.quitarActivo(activo, 2)).toThrow(
      "No tenés suficientes unidades de ETH.",
    );
  });

  test("toggleOculto vuelve a mostrar el saldo al llamarlo dos veces", () => {
    const cuenta = new Cuenta("c1", 100);
    cuenta.toggleOculto(); // oculta
    cuenta.toggleOculto(); // vuelve a mostrar
    expect(cuenta.getSaldo()).toBe("100.00");
  });

  test("toJSON incluye activos en la cartera", () => {
    const cuenta = new Cuenta("c1", 50);
    const activo = new Activo("BTC", "Bitcoin", 50000, "up");
    cuenta.agregarActivo(activo, 2);
    const json = cuenta.toJSON();
    expect(json.cartera).toHaveProperty("BTC", 2);
  });
});
