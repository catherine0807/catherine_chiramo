
class Movimentacao {
    constructor(id, produto, tipo, quantidade, usuario, dataHora) {
        this.id = id;
        this.produto = produto;
        this.tipo = tipo;
        this.quantidade = quantidade;
        this.usuario = usuario;
        this.dataHora = dataHora;
    }
}

export default Movimentacao;