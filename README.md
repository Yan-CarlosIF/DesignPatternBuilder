# Relatório: Design Pattern Builder em TypeScript

## 1. Introdução

O **Builder** é um padrão de projeto criacional usado para construir objetos complexos passo a passo. Ele é útil quando uma classe possui muitos atributos opcionais, regras de montagem ou diferentes formas de configuração.

Neste projeto, o padrão Builder foi aplicado em um exemplo de criação de pedidos. A implementação completa foi separada no arquivo [`src/pedido-builder.ts`](src/pedido-builder.ts).

## 2. Estrutura do exemplo

```bash
src/
  index.ts
  pedido-builder.ts
package.json # dependências e scripts
pnpm-lock.yaml # lockfile do pnpm
README.md # RELATORIO
```

O arquivo `pedido-builder.ts` contém:

- `PedidoProps`: tipo com os dados necessários para criar um pedido;
- `Pedido`: classe do objeto final;
- `PedidoBuilder`: classe responsável por montar o pedido passo a passo.

## 3. Como rodar o projeto

1. Clone o repositório e navegue até a pasta do projeto.
2. Instale as dependências usando `pnpm install`.
3. Execute o projeto com `pnpm dev`. Isso irá rodar o arquivo `src/index.ts`, onde o exemplo de uso do Builder está demonstrado.

## 4. Problema

Sem o padrão Builder, a criação de um pedido poderia depender de um construtor com muitos parâmetros:

```ts
new Pedido(
  "Ana",
  ["Livro", "Caneta"],
  "Rua A, 123",
  "DESCONTO10",
  true,
  "Entregar pela manhã",
);
```

Esse formato dificulta a leitura, porque a ordem dos parâmetros precisa ser lembrada e os dados opcionais deixam a criação do objeto menos clara.

## 5. Solução com Builder

Com o padrão Builder, cada etapa da criação recebe um método com nome descritivo:

```ts
const pedido = new PedidoBuilder()
  .paraCliente("Ana")
  .adicionarItem("Livro")
  .adicionarItem("Caneta")
  .comEndereco("Rua A, 123")
  .comCupom("DESCONTO10")
  .comoPresente()
  .comObservacao("Entregar pela manhã")
  .build();
```

Depois de criado, o objeto pode ser usado normalmente:

```ts
console.log(pedido.resumo());
```

## 6. Implementação

A implementação completa está em [`src/pedido-builder.ts`](src/pedido-builder.ts). Esse arquivo contém:

- `PedidoProps`: tipo com os dados necessários para criar um pedido;
- `Pedido`: classe do objeto final;
- `PedidoBuilder`: classe responsável por montar o pedido passo a passo.

O método `build()` centraliza as validações e cria o objeto final:

```ts
build(): Pedido {
  if (!this.cliente) {
    throw new Error("O cliente e obrigatorio.");
  }

  if (this.itens.length === 0) {
    throw new Error("O pedido deve ter pelo menos um item.");
  }

  return new Pedido({
    cliente: this.cliente,
    itens: this.itens,
    endereco: this.endereco,
    cupom: this.cupom,
    presente: this.presente,
    observacao: this.observacao,
  });
}
```

## 7. Explicação

A classe `Pedido` representa o objeto final. Ela recebe seus dados por meio de `PedidoProps`, mantendo a responsabilidade de armazenar e apresentar as informações do pedido.

A classe `PedidoBuilder` representa o construtor passo a passo. Cada método altera uma parte do pedido e retorna `this`, permitindo o encadeamento das chamadas.

O método `build()` é o ponto final da construção. Ele valida se os dados obrigatórios foram preenchidos e, caso esteja tudo correto, cria uma instância de `Pedido`.

## 8. Vantagens

- melhora a legibilidade do código;
- evita construtores com muitos parâmetros;
- facilita a criação de objetos com campos opcionais;
- centraliza regras de validação antes da criação do objeto;
- deixa o processo de criação mais organizado e fácil de manter.

## 9. Conclusão

O padrão Builder ajuda a separar a montagem do objeto da sua representação final. No exemplo em TypeScript, a classe `PedidoBuilder` torna a criação de pedidos mais clara, segura e flexível, enquanto a classe `Pedido` fica responsável apenas por representar o resultado final.
