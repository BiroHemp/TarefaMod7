class Parquimetro {
    constructor(valor) {
        this.valor = valor;
        this.tabela = [
            { valor: 3.00, tempo: 120 },
            { valor: 1.75, tempo: 60 },
            { valor: 1.00, tempo: 30 }
        ];
    }

    calcularTempo() {
        if (this.valor < 1) {
            return { mensagem: "Valor insuficiente.", tempo: 0, troco: 0 };
        }

        for (let item of this.tabela) {
            if (this.valor >= item.valor) {
                let troco = (this.valor - item.valor).toFixed(2);
                return { tempo: item.tempo, troco: troco, mensagem: "" };
            }
        }

        return { mensagem: "Valor não corresponde a nenhuma faixa válida.", tempo: 0, troco: this.valor.toFixed(2) };
    }
}

const botaoCalcular = document.getElementById("botaoCalcular");

botaoCalcular.addEventListener("click", () => {
    const valorInserido = parseFloat(document.getElementById("valorInserido").value);

    const parquimetro = new Parquimetro(valorInserido);
    const resultado = parquimetro.calcularTempo();

    const divResultado = document.getElementById("resultado");

    if (resultado.mensagem) {
        divResultado.innerHTML = resultado.mensagem;
    } else {
        divResultado.innerHTML = `Tempo: ${resultado.tempo} minutos<br>Troco: R$${resultado.troco}`;
    }
});
