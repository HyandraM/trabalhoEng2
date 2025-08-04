const IItemPedidoController = require('./IItemPedidoController.js');
const ItemPedido = require('../../persistence/ItemPedido.js');
const config = require('../../config.js');
const ItemPedidoDAO = require('../dao/' + config.IItemPedidoDAO);
const ItemPedidoDTO = require('../../servicelayer/dto/ItemPedidoDTO.js'); 

const itemPedidoDAO = new ItemPedidoDAO();

class ItemPedidoControllerEncap extends IItemPedidoController {
  constructor() {
    super();
  }

  async store(req, res) {
    try {
      const itemPedido = new ItemPedido();
      
      itemPedido.quantidade = req.body.quantidade;
      itemPedido.precoUnitario = req.body.precoUnitario;

      if (!req.body.produto || !req.body.pedido) {
        return res.status(400).json({ error: 'Produto e Pedido são obrigatórios.' });
      }

      itemPedido.setProduto(req.body.produto.id || req.body.produto);
      itemPedido.setPedido(req.body.pedido.id || req.body.pedido);

      const novoItem = await itemPedidoDAO.create(itemPedido);

      const itemPedidoDTO = new ItemPedidoDTO(novoItem);

      return res.status(201).json(itemPedidoDTO); 
    } catch (error) {
      console.error('Erro ao criar item do pedido:', error);
      return res.status(500).json({ error: 'Erro ao criar item do pedido.' });
    }
  }
}

module.exports = ItemPedidoControllerEncap;
