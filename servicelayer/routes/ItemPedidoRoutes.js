const express = require('express');
const IItemPedidoRoutes = require('./IItemPedidoRoutes.js');
const config = require('../../config.js');
const ItemPedidoController = require('../../persistencelayer/controllers/' + config.IItemPedidoController);

class ItemPedidoRoutes extends IItemPedidoRoutes {
  constructor() {
    super();
    this.router = express.Router();
    this.controller = new ItemPedidoController();

    this.router.post('/', (req, res) => this.controller.store(req, res));
  }

  getRouter() {
    return this.router;
  }
}

module.exports = ItemPedidoRoutes;
