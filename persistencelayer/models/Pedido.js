const mongoose = require('mongoose');

const PedidoSchema = new mongoose.Schema(
    {
          data : Date,
          valor: Number,
          cliente: { type: mongoose.Schema.Types.ObjectId, ref: 'Cliente' },
          itemPedido: [{ type: mongoose.Schema.Types.ObjectId, ref: 'ItemPedido' }]
    }
);

module.exports = mongoose.model('Pedido', PedidoSchema);