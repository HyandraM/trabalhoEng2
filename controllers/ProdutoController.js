const IProdutoController = require('./IProdutoController.js');

const config = require('../config.js');
const ProdutoDAO = require('../persistencelayer/dao/'+config.IProdutoDAO);
let produtodao = new ProdutoDAO();

class ProdutoController extends IProdutoController{
  constructor(){
    super();
       
  }

  async store(req, res)
     {
        const produto =  await produtodao.create(req);
        return res.json(produto);
     }
     async show(req, res)
    {
  
       let produtos = await produtodao.recovery();
        return res.json(produtos);
    }
  
}
module.exports = ProdutoController;