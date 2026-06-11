export type PedidoProps = {
  cliente: string;
  itens: string[];
  endereco?: string;
  cupom?: string;
  presente: boolean;
  observacao?: string;
};

export class Pedido {
  private readonly cliente: string;
  private readonly itens: string[];
  private readonly endereco?: string;
  private readonly cupom?: string;
  private readonly presente: boolean;
  private readonly observacao?: string;

  constructor(props: PedidoProps) {
    this.cliente = props.cliente;
    this.itens = [...props.itens];
    this.endereco = props.endereco;
    this.cupom = props.cupom;
    this.presente = props.presente;
    this.observacao = props.observacao;
  }

  resumo(): string {
    return [
      `Cliente: ${this.cliente}`,
      `Itens: ${this.itens.join(", ")}`,
      `Endereco: ${this.endereco ?? "nao informado"}`,
      `Cupom: ${this.cupom ?? "nao aplicado"}`,
      `Presente: ${this.presente ? "sim" : "nao"}`,
      `Observacao: ${this.observacao ?? "nenhuma"}`,
    ].join("\n");
  }
}

export class PedidoBuilder {
  private cliente?: string;
  private itens: string[] = [];
  private endereco?: string;
  private cupom?: string;
  private presente = false;
  private observacao?: string;

  paraCliente(cliente: string): PedidoBuilder {
    this.cliente = cliente;
    return this;
  }

  adicionarItem(item: string): PedidoBuilder {
    this.itens.push(item);
    return this;
  }

  comEndereco(endereco: string): PedidoBuilder {
    this.endereco = endereco;
    return this;
  }

  comCupom(cupom: string): PedidoBuilder {
    this.cupom = cupom;
    return this;
  }

  comoPresente(): PedidoBuilder {
    this.presente = true;
    return this;
  }

  comObservacao(observacao: string): PedidoBuilder {
    this.observacao = observacao;
    return this;
  }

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
}
