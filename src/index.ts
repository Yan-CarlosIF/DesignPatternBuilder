import { PedidoBuilder } from "./pedido-builder";

const pedido = new PedidoBuilder()
  .paraCliente("Ana")
  .adicionarItem("Livro")
  .adicionarItem("Caneta")
  .comEndereco("Rua A, 123")
  .comCupom("DESCONTO10")
  .comoPresente()
  .comObservacao("Entregar pela manha")
  .build();

console.log("Pedido criado com Builder:");
console.log(pedido.resumo());

const pedidoSimples = new PedidoBuilder()
  .paraCliente("Bruno")
  .adicionarItem("Mouse")
  .build();

console.log("\nPedido simples:");
console.log(pedidoSimples.resumo());
