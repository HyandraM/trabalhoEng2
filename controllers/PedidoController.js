const IPedidoController = require('./IPedidoController.js');

const config = require('../config.js');
const PedidoDAO = require('../persistencelayer/dao/'+config.IPedidoDAO);
let pedidodao = new PedidoDAO();

class PedidoController extends IPedidoController{
  constructor(){
    super();
       
  }

  async store(req, res)
     {
        const pedido =  await pedidodao.create(req);
        return res.json(pedido);
     }
  async update(req,res){
        let pedido = await pedidodao.update(req);
        return res.json(pedido);
    }
}
module.exports = PedidoController;