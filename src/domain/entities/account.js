export class Cuenta {
  #id;
  #saldo;
  #oculto;

  constructor(id, saldoInicial = 0) {
    this.#id = id;
    this.#saldo = saldoInicial;
    this.#oculto = false;
  }

  getId() {
    return this.#id;
  }

  getSaldo() {
    if (this.#oculto) {
      return "••••••";
    }
    return this.#saldo.toFixed(2);
  }

  toggleOculto() {
    this.#oculto = !this.#oculto;
  }

  depositar(monto) {
    if (monto <= 0) throw new Error("El monto debe ser positivo.");
    this.#saldo += monto;
  }

  retirar(monto) {
    if (monto <= 0) throw new Error("El monto debe ser positivo.");
    if (monto > this.#saldo) throw new Error("Saldo insuficiente.");
    this.#saldo -= monto;
  }

  getSaldoReal() {
    return this.#saldo;
  }
}
