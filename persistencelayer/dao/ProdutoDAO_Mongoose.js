const mongoose = require('mongoose');

const IProdutoDAO = require('./IProdutoDAO.js');

const Produto = require('../models/Produto');


class ProdutoDAO_Mongoose extends IProdutoDAO{

   constructor(){ super();
  mongoose.connect('mongodb+srv://estudanteestuda42:Wf7VVyUUFjgI5REy@eng2.2t96iom.mongodb.net/?retryWrites=true&w=majority&appName=eng2',{
     useNewUrlParser: true,
     useUnifiedTopology: true
});
   }
     async create(req){

          const produto =  await Produto.create(req.body);
          return produto;
     }
     async recovery(){ 
          let produtos = await Produto.find();
          return produtos;
    }
}
module.exports = ProdutoDAO_Mongoose;