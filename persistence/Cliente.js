class Cliente {
   
   #id;
   #nome;
   #email;
   #telefone;
   #cpf;
   #senha;
   #pedidos = [];

  addPedidos(pedido) {
    this.#pedidos.push(pedido);
    return true;
  }

  // retorna todos os pedidos
  getPedidos() {
    return this.#pedidos;
  }
  set id(id) {
    this.#id = id;
   }
   get id() {
     return this.#id;
   }
  set nome(nome) {
    this.#nome = nome.toUpperCase();
   }
   get nome() {
    return this.#nome;
   }  
   set email(email) {
    this.#email = email;
   }
   get email() {
    return this.#email;
   }
    set telefone(telefone) {
    this.#telefone = telefone;
   }
   get telefone() {
     return this.#telefone;
   }
    set cpf(cpf) {
    this.#cpf = cpf;
   }
   get cpf() {
     return this.#cpf;
   }
   set senha(senha) {
    this.#senha = senha;
   }  
   get senha() {
     return this.#senha;
   } 

   toJSON() {
     return  {
         id: this.#id,
         nome: this.#nome,
         email: this.#email,
         telefone: this.#telefone,
         cpf: this.#cpf,
         senha: this.#senha,
         pedidos: this.#pedidos
     }
   }
}
module.exports = Cliente;