const mongoose = require('mongoose');

const IClienteDAO = require('./IClienteDAO.js');

const Cliente = require('../models/Cliente');


class ClienteDAO_Mongoose extends IClienteDAO{

   constructor(){ super();
  mongoose.connect('mongodb+srv://estudanteestuda42:Wf7VVyUUFjgI5REy@eng2.2t96iom.mongodb.net/?retryWrites=true&w=majority&appName=eng2',{
     useNewUrlParser: true,
     useUnifiedTopology: true
});
   }
     async create(req){

          const cliente =  await Cliente.create(req.body);
          return cliente;
     }  
}
module.exports = ClienteDAO_Mongoose;