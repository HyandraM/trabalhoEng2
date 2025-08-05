const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const IProdutoRoutes = require('./IProdutoRoutes.js');

const config = require('../../config.js');
const ProdutoController = require('../../persistencelayer/controllers/' + config.IProdutoController);

class ProdutoRoutes extends IProdutoRoutes {
  constructor() {
    super();

    this.router = express.Router();

    this.router.use(cors());
    this.router.use(bodyParser.json());
    this.router.use(bodyParser.urlencoded({ extended: true }));

    this.produtoController = new ProdutoController();
  }

  post() {
    this.router.post('/', (req, res) => this.produtoController.store(req, res));
  }
  get() {
    this.router.get('/', (req, res) => this.produtoController.show(req, res));
  }

  getRouter() {
    return this.router;
  }
}

module.exports = ProdutoRoutes;
