class PedidoDTO {
  constructor(pedido) {
    this.id = pedido.id;
    this.data = pedido.data;
    this.valor = pedido.valor;
  }
}

module.exports = PedidoDTO;