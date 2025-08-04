class ClienteDTO {
  constructor(cliente) {
    this.id = cliente.id;
    this.nome = cliente.nome;
    this.email = cliente.email;
    this.telefone = cliente.telefone;
    this.cpf = cliente.cpf;
  }
}

module.exports = ClienteDTO;