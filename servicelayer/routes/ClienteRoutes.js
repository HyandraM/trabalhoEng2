const express = require('express');
const IClienteRoutes = require('./IClienteRoutes.js');
const ClienteController = require('../../persistencelayer/controllers/ClienteControllerEncap.js');

class ClienteRoutes extends IClienteRoutes {
  constructor() {
    super();
    this.router = express.Router();
    this.controller = new ClienteController();
    this.router.post('/', (req, res) => this.controller.store(req, res));
  }

  getRouter() {
    return this.router;
  }
}

module.exports = ClienteRoutes;
