export interface Pessoa {
  id: number;
  nome: string;
  idade: number;
}

export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipo: 'Receita' | 'Despesa';
  pessoaId: number;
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
