const mongoose = require('mongoose');

const ItemPedidoSchema = new mongoose.Schema(
    {
          quantidade: Number,
          precoUnitario: Number,
          produto: { type: mongoose.Schema.Types.ObjectId, ref: 'Produto' },
          pedido: { type: mongoose.Schema.Types.ObjectId, ref: 'Pedido' }
    }
);

module.exports = mongoose.model('ItemPedido', ItemPedidoSchema);