import { describe, test, expect } from "@jest/globals";
import { Banco } from "../entities/banco.js";

describe("Banco", () => {
    // -------------------------
    // Constructor válido
    // -------------------------
    test("crea un banco válido", () => {
        const b = new Banco("Banco Itaú", "ITAU", "123-456");

        expect(b.getNombre()).toBe("Banco Itaú");
        expect(b.getCodigo()).toBe("ITAU");
        expect(b.getCuentaReceptora()).toBe("123-456");
    });

    // -------------------------
    // Validaciones: nombre
    // -------------------------
    test("lanza error si el nombre está vacío o no es string", () => {
        expect(() => new Banco("", "ITAU", "123")).toThrow("nombre");
        expect(() => new Banco(123, "ITAU", "123")).toThrow("nombre");
        expect(() => new Banco(null, "ITAU", "123")).toThrow("nombre");
        expect(() => new Banco(undefined, "ITAU", "123")).toThrow("nombre");
    });

    // -------------------------
    // Validaciones: código
    // -------------------------
    test("lanza error si el código está vacío o no es string", () => {
        expect(() => new Banco("Itaú", "", "123")).toThrow("código");
        expect(() => new Banco("Itaú", 999, "123")).toThrow("código");
        expect(() => new Banco("Itaú", null, "123")).toThrow("código");
        expect(() => new Banco("Itaú", undefined, "123")).toThrow("código");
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
});
