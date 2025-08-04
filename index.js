const express = require('express');
const app = express();
app.use(express.json());
const config = require('./config.js');

const ClienteRoutes = require('./servicelayer/routes/' + config.IClienteRoutes);
const ProdutoRoutes = require('./servicelayer/routes/' + config.IProdutoRoutes);
const PedidoRoutes = require('./servicelayer/routes/' + config.IPedidoRoutes);
const ItemPedidoRoutes = require('./servicelayer/routes/' + config.IItemPedidoRoutes);

const clienteRoutes = new ClienteRoutes();
clienteRoutes.post();

const produtoRoutes = new ProdutoRoutes();
produtoRoutes.post();
produtoRoutes.get();

const pedidoRoutes = new PedidoRoutes();
pedidoRoutes.post();
pedidoRoutes.update();

const itemPedidoRoutes = new ItemPedidoRoutes();
itemPedidoRoutes.post();

app.use('/cliente', clienteRoutes.getRouter());
app.use('/produto', produtoRoutes.getRouter());
app.use('/pedido', pedidoRoutes.getRouter());
app.use('/itempedido', itemPedidoRoutes.getRouter());

app.listen(3000, () => console.log('Server started on port 3000'));
