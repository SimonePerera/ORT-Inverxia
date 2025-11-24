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
    expect(json).toEqual({ id: "c1", saldo: 50, cartera: {}, plazosFijos: [] });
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

  test("getCartera devuelve el Map de la cartera", () => {
    const cuenta = new Cuenta("c1");
    const activo = new Activo("BTC", "Bitcoin", 50000, "up");
    cuenta.agregarActivo(activo, 1.5);
    const cartera = cuenta.getCartera();
    expect(cartera).toBeInstanceOf(Map);
    expect(cartera.get("BTC")).toBe(1.5);
  });

  test("agregarActivo lanza error si cantidad es 0", () => {
    const cuenta = new Cuenta("c1");
    const activo = new Activo("ETH", "Ethereum", 2000, "up");
    expect(() => cuenta.agregarActivo(activo, 0)).toThrow("Cantidad inválida.");
  });

  test("agregarActivo lanza error si cantidad es negativa", () => {
    const cuenta = new Cuenta("c1");
    const activo = new Activo("ETH", "Ethereum", 2000, "up");
    expect(() => cuenta.agregarActivo(activo, -5)).toThrow(
      "Cantidad inválida.",
    );
  });

  test("agregarActivo lanza error si cantidad es NaN", () => {
    const cuenta = new Cuenta("c1");
    const activo = new Activo("ETH", "Ethereum", 2000, "up");
    expect(() => cuenta.agregarActivo(activo, NaN)).toThrow(
      "Cantidad inválida.",
    );
  });

  test("quitarActivo lanza error si cantidad es 0", () => {
    const cuenta = new Cuenta("c1");
    const activo = new Activo("BTC", "Bitcoin", 50000, "up");
    cuenta.agregarActivo(activo, 2);
    expect(() => cuenta.quitarActivo(activo, 0)).toThrow("Cantidad inválida.");
  });

  test("quitarActivo lanza error si cantidad es negativa", () => {
    const cuenta = new Cuenta("c1");
    const activo = new Activo("BTC", "Bitcoin", 50000, "up");
    cuenta.agregarActivo(activo, 2);
    expect(() => cuenta.quitarActivo(activo, -1)).toThrow("Cantidad inválida.");
  });

  test("quitarActivo lanza error si cantidad es NaN", () => {
    const cuenta = new Cuenta("c1");
    const activo = new Activo("BTC", "Bitcoin", 50000, "up");
    cuenta.agregarActivo(activo, 2);
    expect(() => cuenta.quitarActivo(activo, NaN)).toThrow(
      "Cantidad inválida.",
    );
  });

  test("fromJSON reconstruye correctamente una cuenta con cartera", () => {
    const data = {
      id: "c1",
      saldo: 1000,
      cartera: { BTC: 2, ETH: 5 },
    };
    const cuenta = Cuenta.fromJSON(data);
    expect(cuenta.getId()).toBe("c1");
    expect(cuenta.getSaldoReal()).toBe(1000);
    expect(cuenta.getCartera().get("BTC")).toBe(2);
    expect(cuenta.getCartera().get("ETH")).toBe(5);
  });

  test("quitarActivo elimina el activo del Map cuando la cantidad llega a 0", () => {
    const cuenta = new Cuenta("c1");
    const activo = new Activo("BTC", "Bitcoin", 50000, "up");
    cuenta.agregarActivo(activo, 2);
    cuenta.quitarActivo(activo, 2);
    expect(cuenta.obtenerCantidad(activo)).toBe(0);
    expect(cuenta.getCartera().has("BTC")).toBe(false);
  });

  test("quitarActivo lanza error cuando no hay unidades del activo", () => {
    const cuenta = new Cuenta("c1");
    const activo = new Activo("ETH", "Ethereum", 2000, "up");
    expect(() => cuenta.quitarActivo(activo, 1)).toThrow(
      "No tenés suficientes unidades de ETH.",
    );
  });

  test("fromJSON reconstruye correctamente una cuenta sin cartera", () => {
    const data = {
      id: "c2",
      saldo: 500,
    };
    const cuenta = Cuenta.fromJSON(data);
    expect(cuenta.getId()).toBe("c2");
    expect(cuenta.getSaldoReal()).toBe(500);
    expect(cuenta.getCartera().size).toBe(0);
  });

  test("getPlazosFijos devuelve un array vacío inicialmente", () => {
    const cuenta = new Cuenta("c1");
    expect(cuenta.getPlazosFijos()).toEqual([]);
  });

  test("agregarPlazoFijo agrega un plazo fijo correctamente", () => {
    const cuenta = new Cuenta("c1");
    const plazoFijo = {
      simbolo: "USDT",
      cantidad: 100,
      diasPlazo: 30,
      tasa: 2.5,
      fechaInicio: new Date(),
      montoInvertido: 4200,
      interesAcreditado: false,
    };
    cuenta.agregarPlazoFijo(plazoFijo);
    expect(cuenta.getPlazosFijos()).toHaveLength(1);
    expect(cuenta.getPlazosFijos()[0]).toEqual(plazoFijo);
  });

  test("agregarPlazoFijo permite agregar múltiples plazos fijos", () => {
    const cuenta = new Cuenta("c1");
    const plazo1 = {
      simbolo: "USDT",
      cantidad: 100,
      diasPlazo: 30,
      tasa: 2.5,
      fechaInicio: new Date(),
      montoInvertido: 4200,
      interesAcreditado: false,
    };
    const plazo2 = {
      simbolo: "AAPL",
      cantidad: 10,
      diasPlazo: 60,
      tasa: 3,
      fechaInicio: new Date(),
      montoInvertido: 1500,
      interesAcreditado: false,
    };
    cuenta.agregarPlazoFijo(plazo1);
    cuenta.agregarPlazoFijo(plazo2);
    expect(cuenta.getPlazosFijos()).toHaveLength(2);
  });

  test("toJSON incluye plazos fijos en la serialización", () => {
    const cuenta = new Cuenta("c1", 1000);
    const plazoFijo = {
      simbolo: "USDT",
      cantidad: 100,
      diasPlazo: 30,
      tasa: 2.5,
      fechaInicio: new Date("2025-01-01"),
      montoInvertido: 4200,
      interesAcreditado: false,
    };
    cuenta.agregarPlazoFijo(plazoFijo);
    const json = cuenta.toJSON();
    expect(json.plazosFijos).toHaveLength(1);
    expect(json.plazosFijos[0].simbolo).toBe("USDT");
    expect(json.plazosFijos[0].diasPlazo).toBe(30);
  });

  test("fromJSON reconstruye correctamente plazos fijos con fechas como objetos Date", () => {
    const data = {
      id: "c1",
      saldo: 1000,
      cartera: {},
      plazosFijos: [
        {
          simbolo: "USDT",
          cantidad: 100,
          diasPlazo: 30,
          tasa: 2.5,
          fechaInicio: "2025-01-01T00:00:00.000Z",
          montoInvertido: 4200,
          interesAcreditado: false,
        },
      ],
    };
    const cuenta = Cuenta.fromJSON(data);
    expect(cuenta.getPlazosFijos()).toHaveLength(1);
    expect(cuenta.getPlazosFijos()[0].fechaInicio).toBeInstanceOf(Date);
    expect(cuenta.getPlazosFijos()[0].simbolo).toBe("USDT");
  });

  test("fromJSON reconstruye correctamente múltiples plazos fijos", () => {
    const data = {
      id: "c1",
      saldo: 5000,
      cartera: { BTC: 0.5 },
      plazosFijos: [
        {
          simbolo: "USDT",
          cantidad: 100,
          diasPlazo: 30,
          tasa: 2.5,
          fechaInicio: "2025-01-01T00:00:00.000Z",
          montoInvertido: 4200,
          interesAcreditado: false,
        },
        {
          simbolo: "AAPL",
          cantidad: 10,
          diasPlazo: 60,
          tasa: 3,
          fechaInicio: "2025-01-15T00:00:00.000Z",
          montoInvertido: 1500,
          interesAcreditado: false,
        },
      ],
    };
    const cuenta = Cuenta.fromJSON(data);
    expect(cuenta.getPlazosFijos()).toHaveLength(2);
    expect(cuenta.getPlazosFijos()[0].fechaInicio).toBeInstanceOf(Date);
    expect(cuenta.getPlazosFijos()[1].fechaInicio).toBeInstanceOf(Date);
  });

  test("fromJSON funciona correctamente sin plazos fijos en los datos", () => {
    const data = {
      id: "c1",
      saldo: 1000,
      cartera: { BTC: 1 },
    };
    const cuenta = Cuenta.fromJSON(data);
    expect(cuenta.getPlazosFijos()).toEqual([]);
  });
});
