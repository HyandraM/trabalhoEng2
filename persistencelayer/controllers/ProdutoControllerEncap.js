const IProdutoController = require('./IProdutoController.js');
const Produto = require('../../persistence/Produto.js');
const ProdutoDTO = require('../../servicelayer/dto/ProdutoDTO.js'); 

const config = require('../../config.js');
const ProdutoDAO = require('../dao/'+config.IProdutoDAO);
let produtodao = new ProdutoDAO();

class ProdutoControllerEncap extends IProdutoController{
  constructor(){
    super();

  }
  async show(req, res)
    {
        let produtos = await produtodao.recovery();
    
    const produtosDTO = produtos.map(produto => new ProdutoDTO(produto));

    return res.json(produtosDTO);
    }
    
  async store(req, res) {
  try {
    const produto = new Produto();

    produto.nome = req.body.nome;
    produto.preco = req.body.preco;
    produto.descricao = req.body.descricao;
    produto.valor = req.body.valor;

    if (Array.isArray(req.body.itemPedidos)) {
      req.body.itemPedidos.forEach(itemPedidoId => {
        produto.addItemPedido(itemPedidoId);
      });
    }

    const novoProduto = await produtodao.create(produto);
    
    const novoProdutoDTO = new ProdutoDTO(novoProduto);

    return res.status(201).json(novoProdutoDTO);
    
  } catch (error) {
    console.error('Erro ao criar produto:', error);
    return res.status(500).json({ error: 'Erro ao criar produto.' });
  }
}
}

module.exports = ProdutoControllerEncap;