const IItemPedidoController = require('./IItemPedidoController.js');

const config = require('../config.js');
const ItemPedidoDAO = require('../persistencelayer/dao/'+config.IItemPedidoDAO);
let itempedidodao = new ItemPedidoDAO();

class ItemPedidoController extends IItemPedidoController{
  constructor(){
    super();
       
  }

  async store(req, res)
     {
        const itemPedido =  await itempedidodao.create(req);
        return res.json(itemPedido);
     }
  
}
module.exports = ItemPedidoController;