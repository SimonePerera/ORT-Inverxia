import { describe, test, expect } from "@jest/globals";
import { Usuario } from "../entities/usuario.js";

describe("Usuario", () => {
  test("constructor lanza error si no se pasa nombre", () => {
    expect(() => new Usuario(undefined, "pass123", 100)).toThrow(
      "El nombre es obligatorio.",
    );
  });

  test("constructor crea usuario sin password", () => {
    const usuario = new Usuario("Félix");

    expect(usuario.getNombre()).toBe("Félix");
    expect(usuario.getSaldoTotal()).toBe(0);
  });

  test("constructor crea usuario con cuenta principal", () => {
    const usuario = new Usuario("Félix", "pass123", 1000);

    expect(usuario.getNombre()).toBe("Félix");
    expect(usuario.getCuentas()).toBeDefined();
    expect(usuario.getCuentas().getId()).toBe("Félix-main");
    expect(usuario.getSaldoTotal()).toBe(1000);
  });

  test("getSaldoTotal retorna el saldo de la cuenta principal", () => {
    const usuario = new Usuario("Félix", "pass123", 500);

    expect(usuario.getSaldoTotal()).toBe(500);
  });

  test("tieneFondosSuficientes valida correctamente", () => {
    const usuario = new Usuario("Félix", "pass123", 1000);

    expect(usuario.tieneFondosSuficientes(500)).toBe(true);
    expect(usuario.tieneFondosSuficientes(1000)).toBe(true);
    expect(usuario.tieneFondosSuficientes(1500)).toBe(false);
  });

  test("toJSON serializa correctamente", () => {
    const usuario = new Usuario("Félix", "pass123", 1000);

    const json = usuario.toJSON();
    expect(json.nombre).toBe("Félix");
    expect(json.password).toBe("pass123");
    expect(json.cuenta).toHaveProperty("id", "Félix-main");
    expect(json.cuenta).toHaveProperty("saldo", 1000);
  });

  test("fromJSON reconstruye correctamente un usuario", () => {
    const data = {
      nombre: "Félix",
      password: "pass123",
      cuenta: {
        id: "Félix-main",
        saldo: 1500,
        cartera: {},
      },
    };

    const usuario = Usuario.fromJSON(data);

    expect(usuario.getNombre()).toBe("Félix");
    expect(usuario.getSaldoTotal()).toBe(1500);
    expect(usuario.getCuentas().getId()).toBe("Félix-main");
  });

  test("fromJSON reconstruye usuario con cartera de activos", () => {
    const data = {
      nombre: "Félix",
      password: "pass123",
      cuenta: {
        id: "Félix-main",
        saldo: 1000,
        cartera: {
          USDT: 50,
          AAPL: 10,
        },
      },
    };

    const usuario = Usuario.fromJSON(data);

    expect(usuario.getNombre()).toBe("Félix");
    expect(usuario.getSaldoTotal()).toBe(1000);

    const cartera = usuario.getCuentas().obtenerCartera();
    expect(cartera.get("USDT")).toBe(50);
    expect(cartera.get("AAPL")).toBe(10);
  });

  test("cuenta principal permite depositar y retirar", () => {
    const usuario = new Usuario("Félix", "pass123", 1000);
    const cuenta = usuario.getCuentas();

    cuenta.depositar(500);
    expect(usuario.getSaldoTotal()).toBe(1500);

    cuenta.retirar(300);
    expect(usuario.getSaldoTotal()).toBe(1200);
  });
});
