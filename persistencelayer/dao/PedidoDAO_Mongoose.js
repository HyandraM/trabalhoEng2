const mongoose = require('mongoose');

const IPedidoDAO = require('./IPedidoDAO.js');

const Pedido = require('../models/Pedido');


class PedidoDAO_Mongoose extends IPedidoDAO{

   constructor(){ super();
  mongoose.connect('mongodb+srv://estudanteestuda42:Wf7VVyUUFjgI5REy@eng2.2t96iom.mongodb.net/?retryWrites=true&w=majority&appName=eng2',{
     useNewUrlParser: true,
     useUnifiedTopology: true
});
   }
     async create(req){

          const pedido =  await Pedido.create(req.body);
          return pedido;
     }
     async update(req){
       let pedido = await Pedido.findByIdAndUpdate(req.params.id,req.body, 
       {new:true});
       return pedido;

     }
}
module.exports = PedidoDAO_Mongoose;