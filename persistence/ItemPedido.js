class ItemPedido {
   
   #id;
   #quantidade;
   #precoUnitario;
   #produto;
   #pedido;

  setProduto(produto) {
    this.#produto = produto;
    return true;
  }
  getProduto() {
    return this.#produto;
  }
  setPedido(pedido) {
    this.#pedido = pedido;
    return true;
  }
  getPedido() {
    return this.#pedido;
  }
  set id(id) {
    this.#id = id;
   }
   get id() {
     return this.#id;
   }
  set quantidade(quantidade) {
    this.#quantidade = quantidade;
   }
   get quantidade() {
    return this.#quantidade;
   }  
   set precoUnitario(precoUnitario) {
    this.#precoUnitario = precoUnitario;
   }
   get precoUnitario() {
    return this.#precoUnitario;
   }

   toJSON() {
     return  {
         id: this.#id,
         quantidade: this.#quantidade,
         precoUnitario: this.#precoUnitario,
         produto: this.#produto,
         pedido: this.#pedido
     }
   }
}
module.exports = ItemPedido;