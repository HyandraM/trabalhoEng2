const IClienteController = require('./IClienteController.js');
const Cliente = require('../../persistence/Cliente.js');
const ClienteDTO = require('../../servicelayer/dto/ClienteDTO.js'); 

const config = require('../../config.js');
const ClienteDAO = require('../dao/'+config.IClienteDAO);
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
    
    // Transforma o objeto 'novoCliente' em um DTO antes de enviar a resposta
    const clienteDTO = new ClienteDTO(novoCliente);

    // Retorna a resposta com o DTO
    return res.status(201).json(clienteDTO);
  } catch (error) {
    console.error('Erro ao criar cliente:', error);
    return res.status(500).json({ error: 'Erro ao criar cliente.' });
  }
}
}

module.exports = ClienteControllerEncap;