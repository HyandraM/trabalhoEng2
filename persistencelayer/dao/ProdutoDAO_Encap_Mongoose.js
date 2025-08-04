const mongoose = require('mongoose');

const IProdutoDAO = require('./IProdutoDAO.js');

const Produto = require('../models/Produto');

const objProduto = require('../../persistence/Produto.js');
//const objProduto = new objProduto();

class ProdutoDAO_Encap_Mongoose extends IProdutoDAO{

   constructor(){ super();
   mongoose.connect('mongodb+srv://estudanteestuda42:Wf7VVyUUFjgI5REy@eng2.2t96iom.mongodb.net/?retryWrites=true&w=majority&appName=eng2',{
     useNewUrlParser: true,
     useUnifiedTopology: true
});
   }
     async create(objProduto){

          const produto =  await Produto.create(objProduto.toJSON());
          return produto;
     }
     async recovery(){ 
          let produto = await Produto.find();
          return produto; 
    }
}
module.exports = ProdutoDAO_Encap_Mongoose;