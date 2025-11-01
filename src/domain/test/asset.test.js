import { describe, test, expect } from "@jest/globals";
import { Activo } from "../entities/asset.js";

describe("Activo", () => {
  test("crea un activo válido", () => {
    const a = new Activo("BTC", "Bitcoin", 50000);
    expect(a.getSimbolo()).toBe("BTC");
    expect(a.getNombre()).toBe("Bitcoin");
    expect(a.getPrecio()).toBe(50000);
  });

  test("lanza error si el símbolo o nombre están vacíos", () => {
    expect(() => new Activo("", "Bitcoin", 50000)).toThrow();
    expect(() => new Activo("BTC", "", 50000)).toThrow();
  });

  test("lanza error si el precio es inválido", () => {
    expect(() => new Activo("BTC", "Bitcoin", -10)).toThrow();
    expect(() => new Activo("BTC", "Bitcoin", "abc")).toThrow();
  });

  test("permite modificar el precio con setPrecio válido", () => {
    const a = new Activo("ETH", "Ethereum", 3000);
    a.setPrecio(3200);
    expect(a.getPrecio()).toBe(3200);
  });

  test("lanza error si se intenta asignar un precio inválido", () => {
    const a = new Activo("ETH", "Ethereum", 3000);
    expect(() => a.setPrecio(0)).toThrow("El nuevo precio debe ser válido.");
  });

  test("devuelve una representación de texto correcta", () => {
    const a = new Activo("DOGE", "Dogecoin", 0.25);
    expect(a.toString()).toContain("DOGE - Dogecoin");
  });
});
