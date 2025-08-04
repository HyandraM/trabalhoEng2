const express = require('express');
const IPedidoRoutes = require('./IPedidoRoutes.js');

const config = require('../../config.js');
const PedidoController = require('../../persistencelayer/controllers/' + config.IPedidoController);

class PedidoRoutes extends IPedidoRoutes {
  constructor() {
    super();
    this.router = express.Router();
    this.controller = new PedidoController();

    this.router.post('/', (req, res) => this.controller.store(req, res));
  }

  getRouter() {
    return this.router;
  }
  update() {
    this.router.put('/:id', (req, res) => this.controller.update(req, res));
  }
}

module.exports = PedidoRoutes;
