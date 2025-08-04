class ItemPedidoDTO {
  constructor(itemPedido) {
    this.id = itemPedido.id;
    this.quantidade = itemPedido.quantidade;
    this.precoUnitario = itemPedido.precoUnitario;
  }
}

module.exports = ItemPedidoDTO;