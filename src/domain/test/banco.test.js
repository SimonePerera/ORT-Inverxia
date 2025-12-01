import { describe, test, expect } from "@jest/globals";
import { Banco } from "../entities/banco.js";

describe("Banco", () => {
  // -------------------------
  // Constructor válido
  // -------------------------
  test("crea un banco válido", () => {
    const b = new Banco("Banco Itaú", "ITAU", "1234567");

    expect(b.getNombre()).toBe("Banco Itaú");
    expect(b.getCodigo()).toBe("ITAU");
    expect(b.getCuentaReceptora()).toBe("1234567");
  });

  // -------------------------
  // Validaciones: nombre
  // -------------------------
  test("lanza error si el nombre está vacío o no es string", () => {
    expect(() => new Banco("", "ITAU", "1234567")).toThrow("nombre");
    expect(() => new Banco(123, "ITAU", "1234567")).toThrow("nombre");
    expect(() => new Banco(null, "ITAU", "1234567")).toThrow("nombre");
    expect(() => new Banco(undefined, "ITAU", "1234567")).toThrow("nombre");
  });

  // -------------------------
  // Validaciones: código
  // -------------------------
  test("lanza error si el código está vacío o no es string", () => {
    expect(() => new Banco("Itaú", "", "1234567")).toThrow("código");
    expect(() => new Banco("Itaú", 999, "1234567")).toThrow("código");
    expect(() => new Banco("Itaú", null, "1234567")).toThrow("código");
    expect(() => new Banco("Itaú", undefined, "1234567")).toThrow("código");
  });

  // -------------------------
  // Validaciones: cuentaReceptora
  // -------------------------
  test("lanza error si la cuenta receptora está vacía o no es string", () => {
    expect(() => new Banco("Itaú", "ITAU", "")).toThrow("cuenta");
    expect(() => new Banco("Itaú", "ITAU", 555)).toThrow("cuenta");
    expect(() => new Banco("Itaú", "ITAU", null)).toThrow("cuenta");
    expect(() => new Banco("Itaú", "ITAU", undefined)).toThrow("cuenta");
  });

  // -------------------------
  // Validaciones específicas por banco
  // -------------------------
  describe("Validaciones de formato de cuenta por banco", () => {
    test("BROU: debe tener exactamente 14 dígitos", () => {
      // Válido: 14 dígitos
      expect(() => new Banco("BROU", "BROU", "00112345678901")).not.toThrow();
      expect(
        () => new Banco("BROU", "BROU", "001-123456-789-01"),
      ).not.toThrow();

      // Inválido: menos de 14 dígitos
      expect(() => new Banco("BROU", "BROU", "001-12345")).toThrow(
        "14 dígitos",
      );

      // Inválido: más de 14 dígitos
      expect(() => new Banco("BROU", "BROU", "001-123456789012345")).toThrow(
        "14 dígitos",
      );
    });

    test("ITAU: debe tener exactamente 7 dígitos", () => {
      // Válido: 7 dígitos
      expect(() => new Banco("Itaú", "ITAU", "1234567")).not.toThrow();
      expect(() => new Banco("Itaú", "ITAU", "123-4567")).not.toThrow();

      // Inválido: menos de 7 dígitos
      expect(() => new Banco("Itaú", "ITAU", "12345")).toThrow("7 dígitos");

      // Inválido: más de 7 dígitos
      expect(() => new Banco("Itaú", "ITAU", "12345678")).toThrow("7 dígitos");
    });

    test("SCOT: debe tener al menos 10 dígitos", () => {
      // Válido: 10 dígitos
      expect(() => new Banco("Scotiabank", "SCOT", "1234567890")).not.toThrow();

      // Válido: más de 10 dígitos
      expect(
        () => new Banco("Scotiabank", "SCOT", "12345678901234"),
      ).not.toThrow();

      // Inválido: menos de 10 dígitos
      expect(() => new Banco("Scotiabank", "SCOT", "123456789")).toThrow(
        "al menos 10 dígitos",
      );
    });

    test("SANT: debe tener exactamente 12 dígitos", () => {
      // Válido: 12 dígitos
      expect(
        () => new Banco("Santander", "SANT", "123456789012"),
      ).not.toThrow();
      expect(
        () => new Banco("Santander", "SANT", "123-456-789-012"),
      ).not.toThrow();

      // Inválido: menos de 12 dígitos
      expect(() => new Banco("Santander", "SANT", "12345678901")).toThrow(
        "12 dígitos",
      );

      // Inválido: más de 12 dígitos
      expect(() => new Banco("Santander", "SANT", "1234567890123")).toThrow(
        "12 dígitos",
      );
    });

    test("BBVA: debe tener hasta 9 dígitos", () => {
      // Válido: 9 dígitos o menos
      expect(() => new Banco("BBVA", "BBVA", "123456789")).not.toThrow();
      expect(() => new Banco("BBVA", "BBVA", "12345")).not.toThrow();
      expect(() => new Banco("BBVA", "BBVA", "1")).not.toThrow();

      // Inválido: más de 9 dígitos
      expect(() => new Banco("BBVA", "BBVA", "1234567890")).toThrow(
        "hasta 9 dígitos",
      );
    });

    test("Bancos genéricos: deben tener al menos 9 dígitos", () => {
      // Válido: 9 dígitos o más
      expect(() => new Banco("Otro Banco", "OTRO", "123456789")).not.toThrow();
      expect(
        () => new Banco("Otro Banco", "OTRO", "12345678901234"),
      ).not.toThrow();

      // Inválido: menos de 9 dígitos
      expect(() => new Banco("Otro Banco", "OTRO", "12345678")).toThrow(
        "al menos 10 dígitos",
      );
    });

    test("Formato de cuenta: ignora caracteres no numéricos", () => {
      // Estos deberían ser válidos porque solo se cuentan los dígitos
      expect(() => new Banco("Itaú", "ITAU", "123-45-67")).not.toThrow();
      expect(
        () => new Banco("BROU", "BROU", "001-123456-789-01"),
      ).not.toThrow();
      expect(
        () => new Banco("Santander", "SANT", "123-456-789-012"),
      ).not.toThrow();
    });
  });
});
