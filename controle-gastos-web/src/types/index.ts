export interface Pessoa {
  id: number;
  nome: string;
  idade: number;
}

export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  data: string;
  tipo: string;
}

export interface Relatorio {
  pessoa: string;
  receita: number;
  despesas: number;
  saldo: number;
}

export interface Resumo {
  totalReceita: number;
  totalDespesas: number;
  totalSaldo: number;
}
