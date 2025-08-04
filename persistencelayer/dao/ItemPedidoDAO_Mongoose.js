const mongoose = require('mongoose');

const IItemPedidoDAO = require('./IItemPedidoDAO.js');

const ItemPedido = require('../models/Cliente');


class ItemPedidoDAO_Mongoose extends IItemPedidoDAO{

   constructor(){ super();
  mongoose.connect('mongodb+srv://estudanteestuda42:Wf7VVyUUFjgI5REy@eng2.2t96iom.mongodb.net/?retryWrites=true&w=majority&appName=eng2',{
     useNewUrlParser: true,
     useUnifiedTopology: true
});
   }
     async create(req){

          const itemPedido =  await ItemPedido.create(req.body);
          return itemPedido;
     }  
}
module.exports = ItemPedidoDAO_Mongoose;