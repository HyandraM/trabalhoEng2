const mongoose = require('mongoose');

const IPedidoDAO = require('./IPedidoDAO.js');

const Pedido = require('../models/Pedido');

const objPedido = require('../../persistence/Pedido.js');
const objpedido = new objPedido();


class PedidoDAO_Encap_Mongoose extends IPedidoDAO{

   constructor(){ super();
   mongoose.connect('mongodb+srv://estudanteestuda42:Wf7VVyUUFjgI5REy@eng2.2t96iom.mongodb.net/?retryWrites=true&w=majority&appName=eng2',{
     useNewUrlParser: true,
     useUnifiedTopology: true
});
   }
     async create(objpedido){

          const pedido =  await Pedido.create(objpedido.toJSON());
          return pedido;
     }
     async update(objPedido){
       let pedido = await Pedido.findByIdAndUpdate(objPedido.id,objPedido.toJSON(), 
       {new:true});
       return pedido;

     } 
}
module.exports = PedidoDAO_Encap_Mongoose;