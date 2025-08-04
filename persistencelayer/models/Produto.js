const mongoose = require('mongoose');

const ProdutoSchema = new mongoose.Schema(
    {
          nome: String,
          descricao: String,
          valor : Number,
          itemPedidos: [{ type: mongoose.Schema.Types.ObjectId, ref: 'ItemPedido' }]
    }
);

module.exports = mongoose.model('Produto', ProdutoSchema);