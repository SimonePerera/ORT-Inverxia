import { describe, test, expect } from "@jest/globals";
import { Activo } from "../entities/activo.js";

describe("Activo", () => {
  // ------------------------------------
  // Constructor válido
  // ------------------------------------
  test("crea un activo válido", () => {
    const a = new Activo("BTC", "Bitcoin", 50000, "up");
    expect(a.getSimbolo()).toBe("BTC");
    expect(a.getNombre()).toBe("Bitcoin");
    expect(a.getPrecio()).toBe(50000);
    expect(a.getEstado()).toBe("up");
  });

  // ------------------------------------
  // Validaciones símbolo y nombre
  // ------------------------------------
  test("lanza error si el símbolo está vacío", () => {
    expect(() => new Activo("", "Bitcoin", 100, "up")).toThrow(
      "símbolo y nombre",
    );
  });

  test("lanza error si el nombre está vacío", () => {
    expect(() => new Activo("BTC", "", 100, "up")).toThrow("símbolo y nombre");
  });

  // ------------------------------------
  // Validaciones de precio
  // ------------------------------------
  test("lanza error si el precio es cero o negativo", () => {
    expect(() => new Activo("BTC", "Bitcoin", 0, "up")).toThrow(
      "mayor que cero",
    );
    expect(() => new Activo("BTC", "Bitcoin", -5, "up")).toThrow(
      "mayor que cero",
    );
  });

  test("lanza error si el precio no es numérico", () => {
    expect(() => new Activo("BTC", "Bitcoin", NaN, "up")).toThrow(
      "mayor que cero",
    );
  });

  // ------------------------------------
  // Validación de estado
  // ------------------------------------
  test("acepta estados válidos: up y down", () => {
    const a1 = new Activo("AAA", "Activo A", 10, "up");
    const a2 = new Activo("BBB", "Activo B", 20, "down");

    expect(a1.getEstado()).toBe("up");
    expect(a2.getEstado()).toBe("down");
  });

  test("lanza error si el estado es inválido", () => {
    expect(() => new Activo("BTC", "Bitcoin", 100, "stable")).toThrow(
      "inválido",
    );
    expect(() => new Activo("BTC", "Bitcoin", 100, "cualquiera")).toThrow(
      "inválido",
    );
  });

  // ------------------------------------
  // setPrecio
  // ------------------------------------
  test("permite cambiar el precio válido", () => {
    const a = new Activo("ETH", "Ethereum", 2000, "down");
    a.setPrecio(2500);
    expect(a.getPrecio()).toBe(2500);
  });

  test("lanza error si el nuevo precio es inválido", () => {
    const a = new Activo("ETH", "Ethereum", 2000, "down");

    expect(() => a.setPrecio(0)).toThrow("válido");
    expect(() => a.setPrecio(-5)).toThrow("válido");
    expect(() => a.setPrecio(NaN)).toThrow("válido");
  });

  // ------------------------------------
  // setEstado
  // ------------------------------------
  test("permite cambiar a estados válidos", () => {
    const a = new Activo("BTC", "Bitcoin", 100, "up");
    a.setEstado("down");
    expect(a.getEstado()).toBe("down");
    a.setEstado("up");
    expect(a.getEstado()).toBe("up");
  });

  test("lanza error si se intenta asignar un estado inválido", () => {
    const a = new Activo("BTC", "Bitcoin", 100, "up");
    expect(() => a.setEstado("otro")).toThrow("inválido");
  });

  // ------------------------------------
  // toString
  // ------------------------------------
  test("toString devuelve formato correcto", () => {
    const a = new Activo("DOGE", "Dogecoin", 0.25, "up");
    const str = a.toString();
    expect(str).toContain("DOGE - Dogecoin");
    expect(str).toContain("0.25");
  });
});
