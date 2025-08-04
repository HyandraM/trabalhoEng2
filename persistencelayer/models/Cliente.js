const mongoose = require('mongoose');

const ClienteSchema = new mongoose.Schema(
    {
          nome: String,
          email: String,
          telefone : String,
          cpf : String,
		  senha: String,
          pedidos: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Pedido' }]
    }
);

module.exports = mongoose.model('Cliente', ClienteSchema);