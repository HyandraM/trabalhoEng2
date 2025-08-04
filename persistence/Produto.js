class Produto {
   
   #id;
   #nome;
   #descricao;
   #valor;
   #itempedidos = [];

  addItemPedidos(itemPedido) {
    this.#itempedidos.push(itemPedido);
    return true;
  }

  // retorna todos os itemPedidos
  getItemPedidos() {
    return this.#itempedidos;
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
   set descricao(descricao) {
    this.#descricao = descricao;
   }
   get descricao() {
    return this.#descricao;
   }
   set valor(valor) {
    this.#valor = valor;
   }
   get valor() {
     return this.#valor;
   } 

   toJSON() {
     return  {
         id: this.#id,
         nome: this.#nome,
         descricao: this.#descricao,
         valor: this.#valor,
         itemPedidos: this.#itempedidos
     }
   }
}
module.exports = Produto;