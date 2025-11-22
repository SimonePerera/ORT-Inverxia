import { describe, test, expect } from "@jest/globals";
import { Usuario } from "../entities/usuario.js";
import { Cuenta } from "../entities/cuenta.js";

describe("Usuario", () => {
  test("constructor lanza error si no se pasa nombre", () => {
    expect(() => new Usuario(undefined, "pass123", 100)).toThrow(
      "El nombre es obligatorio.",
    );
  });

  test("getNombre y agregarCuenta funcionan correctamente", () => {
    const usuario = new Usuario("Félix");
    const cuenta = new Cuenta("c1", 100);
    usuario.agregarCuenta(cuenta);

    expect(usuario.getNombre()).toBe("Félix");
    expect(usuario.getCuentas()).toContain(cuenta);
  });

  test("getSaldoTotal y tieneFondosSuficientes calculan correctamente", () => {
    const usuario = new Usuario("Félix");
    usuario.agregarCuenta(new Cuenta("c1", 100));
    usuario.agregarCuenta(new Cuenta("c2", 50));

    expect(usuario.getSaldoTotal()).toBe(150);
    expect(usuario.tieneFondosSuficientes(120)).toBe(true);
    expect(usuario.tieneFondosSuficientes(200)).toBe(false);
  });

  test("toJSON y fromJSON serializan y reconstruyen correctamente", () => {
    const usuario = new Usuario("Félix");
    usuario.agregarCuenta(new Cuenta("c1", 100));

    const json = usuario.toJSON();
    expect(json.nombre).toBe("Félix");
    expect(json.cuentas[1]).toHaveProperty("id", "c1");

    const usuario2 = Usuario.fromJSON(json);
    expect(usuario2.getNombre()).toBe("Félix");
    expect(usuario2.getSaldoTotal()).toBe(100);
  });
  test("agregarCuenta lanza error si no es instancia de Cuenta", () => {
    const usuario = new Usuario("Félix");
    expect(() => usuario.agregarCuenta({})).toThrow(
      "Debe agregarse una instancia válida de Cuenta.",
    );
  });

  test("agregarTransaccion guarda la transacción en el historial", () => {
    const usuario = new Usuario("Félix");
    usuario.agregarTransaccion({ tipo: "depósito", monto: 50 });

    const historial = usuario.toJSON().historial;
    expect(historial[0]).toHaveProperty("tipo", "depósito");
    expect(historial[0]).toHaveProperty("monto", 50);
    expect(historial[0]).toHaveProperty("fecha"); // se genera automáticamente
  });
  test("fromJSON reconstruye correctamente un usuario con varias cuentas", () => {
    const cuenta1 = new Cuenta("c1", 100);
    const cuenta2 = new Cuenta("c2", 50);

    const data = {
      nombre: "Félix",
      password: "pass123",
      cuentas: [cuenta1.toJSON(), cuenta2.toJSON()], // ⬅️ usar toJSON
      historial: [{ tipo: "depósito", monto: 20 }],
    };

    const usuario = Usuario.fromJSON(data);

    expect(usuario.getNombre()).toBe("Félix");
    expect(usuario.getSaldoTotal()).toBe(150);

    const cuentasJSON = usuario.getCuentas().map((c) => c.toJSON());
    expect(cuentasJSON[0]).toHaveProperty("id", "c1");
    expect(cuentasJSON[1]).toHaveProperty("id", "c2");
  });
  test("fromJSON maneja correctamente cuando no hay cuentas", () => {
    const data = {
      nombre: "Félix",
      password: "pass123",
      cuentas: null, // ⬅️ fuerza el else
      historial: [],
    };

    const usuario = Usuario.fromJSON(data);

    expect(usuario.getNombre()).toBe("Félix");
    expect(usuario.getCuentas()).toEqual([]); // debe quedar vacío
  });
  
});
