import { describe, test, expect } from "@jest/globals";
import { Usuario } from "../entities/usuario.js";
import { Cuenta } from "../entities/cuenta.js";

describe("Usuario", () => {
  test("crea un usuario con nombre y sin cuentas iniciales", () => {
    const u = new Usuario("Félix");

    expect(u.getNombre()).toBe("Félix");
    expect(u.getCuentas()).toEqual([]);
    expect(u.getSaldoTotal()).toBe(0);
  });

  test("agrega cuentas válidas y calcula el saldo total", () => {
    const u = new Usuario("Félix");
    const c1 = new Cuenta("Cuenta Principal", 1000);
    const c2 = new Cuenta("Ahorros", 500);

    u.agregarCuenta(c1);
    u.agregarCuenta(c2);

    expect(u.getCuentas()).toHaveLength(2);
    expect(u.getCuentas()[0]).toBe(c1);
    expect(u.getCuentas()[1]).toBe(c2);
    expect(u.getSaldoTotal()).toBe(1500);
  });

  test("lanza error al intentar agregar algo que no es una Cuenta", () => {
    const u = new Usuario("Félix");
    const cuentaInvalida = { id: "fake" };

    expect(() => u.agregarCuenta(cuentaInvalida)).toThrow(
      "Debe agregarse una instancia válida de Cuenta.",
    );
  });

  test("indica correctamente si tiene fondos suficientes", () => {
    const u = new Usuario("Félix");
    const c1 = new Cuenta("Cuenta Principal", 1000);
    const c2 = new Cuenta("Ahorros", 500);

    u.agregarCuenta(c1);
    u.agregarCuenta(c2);

    expect(u.tieneFondosSuficientes(1000)).toBe(true);
    expect(u.tieneFondosSuficientes(1500)).toBe(true);
    expect(u.tieneFondosSuficientes(1501)).toBe(false);
  });

  // Tests que validan RF de la entidad Cuenta, los mantengo acá
  test("permite ocultar el saldo de una cuenta (RF-09)", () => {
    const c = new Cuenta("Principal", 700);
    c.toggleOculto();
    expect(c.getSaldo()).toBe("••••••");
  });

  test("lanza error por saldo insuficiente al retirar (RF-23)", () => {
    const c = new Cuenta("Principal", 100);
    expect(() => c.retirar(300)).toThrow("Saldo insuficiente.");
  });
});
