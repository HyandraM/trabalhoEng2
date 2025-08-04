class Pedido {
   
   #id;
   #data;
   #valor;
   #cliente;
   #itemPedidos = [];

  addItemPedidos(itemPedido) {
    this.#itemPedidos.push(itemPedido);
    return true;
  }
  getItemPedidos() {
    return this.#itemPedidos;
  }
  setCliente(cliente) {
    this.#cliente = cliente;
    return true;
  }
  getCliente() {
    return this.#cliente;
  }
  set id(id) {
    this.#id = id;
   }
   get id() {
     return this.#id;
   }
  set data(data) {
    this.#data = data;
   }
   get data() {
    return this.#data;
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
         data: this.#data,
         valor: this.#valor,
         cliente: this.#cliente,
         itemPedidos: this.#itemPedidos
     }
   }
}
module.exports = Pedido;