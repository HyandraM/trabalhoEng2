class ProdutoDTO {
  constructor(produto) {
    this.id = produto.id;
    this.nome = produto.nome;
    this.descricao = produto.descricao;
    this.valor = produto.valor;
  }
}

module.exports = ProdutoDTO;