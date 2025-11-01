import { describe, test, expect } from "@jest/globals";
import { Usuario } from "../entities/user.js";
import { Cuenta } from "../entities/account.js";

describe("Usuario", () => {
  test("calcula el saldo total con varias cuentas", () => {
    const u = new Usuario("Félix");
    const c1 = new Cuenta("Cuenta Principal", 1000);
    const c2 = new Cuenta("Ahorros", 500);

    u.agregarCuenta(c1);
    u.agregarCuenta(c2);

    expect(u.getSaldoTotal()).toBe(1500);
  });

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
