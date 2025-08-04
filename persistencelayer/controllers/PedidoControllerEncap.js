const IPedidoController = require('./IPedidoController.js');
const Pedido = require('../../persistence/Pedido.js');
const PedidoDTO = require('../../servicelayer/dto/PedidoDTO.js'); 

const config = require('../../config.js');
const PedidoDAO = require('../dao/' + config.IPedidoDAO);
let pedidodao = new PedidoDAO();

class PedidoControllerEncap extends IPedidoController {
  constructor() {
    super();
  }

  async store(req, res) {
    try {
      const pedido = new Pedido();

      pedido.data = req.body.data;
      pedido.valor = req.body.valor;
      //cliente é obrigatório
      if (!req.body.cliente) {
        return res.status(400).json({ error: 'Cliente é obrigatório.' });
      }
      pedido.setCliente(req.body.cliente);

      if (Array.isArray(req.body.itemPedidos)) {
        req.body.itemPedidos.forEach(itemPedidoId => {
          pedido.addItemPedidos(itemPedidoId);
        });
      }

      const novoPedido = await pedidodao.create(pedido);
      
      const pedidoDTO = new PedidoDTO(novoPedido);
      
      return res.status(201).json(pedidoDTO);
    } catch (error) {
      console.error('Erro ao criar pedido:', error);
      return res.status(500).json({ error: 'Erro ao criar pedido.' });
    }
  }
  
  async update(req, res) {
    try {
      const id = req.params.id;

      const pedido = new Pedido();
      pedido.id = id;
      pedido.data = req.body.data;
      pedido.valor = req.body.valor;

      if (req.body.cliente) {
        pedido.setCliente(req.body.cliente);
      }

      if (Array.isArray(req.body.itemPedidos)) {
        pedido.itemPedidos = [];
        req.body.itemPedidos.forEach(itemPedidoId => {
          pedido.addItemPedidos(itemPedidoId);
        });
      }

      const pedidoAtualizado = await pedidodao.update(pedido);

      if (!pedidoAtualizado) {
        return res.status(404).json({ error: 'Pedido não encontrado' });
      }
      
      const pedidoDTO = new PedidoDTO(pedidoAtualizado);

      return res.json(pedidoDTO);

    } catch (error) {
      console.error('Erro ao atualizar pedido:', error);
      return res.status(500).json({ error: 'Erro ao atualizar pedido.' });
    }
  }
}

module.exports = PedidoControllerEncap;