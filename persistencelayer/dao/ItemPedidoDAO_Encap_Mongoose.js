const mongoose = require('mongoose');

const IItemPedidoDAO = require('./IItemPedidoDAO.js');

const ItemPedido = require('../models/ItemPedido.js');

const objItemPedido = require('../../persistence/ItemPedido.js');
const objitempedido = new objItemPedido();


class ItemPedidoDAO_Encap_Mongoose extends IItemPedidoDAO{

   constructor(){ super();
   mongoose.connect('mongodb+srv://estudanteestuda42:Wf7VVyUUFjgI5REy@eng2.2t96iom.mongodb.net/?retryWrites=true&w=majority&appName=eng2',{
     useNewUrlParser: true,
     useUnifiedTopology: true
});
   }
     async create(objitempedido){

          const itempedido =  await ItemPedido.create(objitempedido.toJSON());
          return itempedido;
     }  
}
module.exports = ItemPedidoDAO_Encap_Mongoose;