const IClienteController = require('./IClienteController.js');
const Cliente = require('../persistencelayer/persistence/Cliente.js');


const config = require('../config.js');
const ClienteDAO = require('../persistencelayer/dao/'+config.IClienteDAO);
let clientedao = new ClienteDAO();

class ClienteControllerEncap extends IClienteController{
  constructor(){
    super();

  }

  async store(req, res) {
    try {
      const cliente = new Cliente();

      cliente.nome = req.body.nome;
      cliente.email = req.body.email;
      cliente.telefone = req.body.telefone;
      cliente.cpf = req.body.cpf;
      cliente.senha = req.body.senha;

      // Adiciona pedidos um por um, se enviados
      if (Array.isArray(req.body.pedidos)) {
        req.body.pedidos.forEach(pedidoId => {
          cliente.addPedidos(pedidoId);
        });
      }

      const novoCliente = await clientedao.create(cliente);
      return res.status(201).json(novoCliente);
    } catch (error) {
      console.error('Erro ao criar cliente:', error);
      return res.status(500).json({ error: 'Erro ao criar cliente.' });
    }
  }
}

module.exports = ClienteControllerEncap;