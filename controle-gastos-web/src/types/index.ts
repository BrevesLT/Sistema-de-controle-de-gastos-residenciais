// Define as interfaces para os tipos de dados usados na aplicação, como Pessoa, Transacao, Relatorio e Resumo. Essas interfaces ajudam a garantir que os dados manipulados na aplicação estejam no formato esperado, facilitando o desenvolvimento e a manutenção do código.
//Se algúem tentar implementar um objeto que não siga essas interfaces, o TS vai gerar um erro de compilação, ajudando a evitar bugs e inconsistências nos dados.


// Interface que representa uma pessoa, com propriedades para o ID, nome e idade.
export interface Pessoa {
  id: number;
  nome: string;
  idade: number;
}

// Interface que representa uma transação financeira, com propriedades para o ID, descrição, valor, tipo (Receita ou Despesa) e o ID da pessoa associada à transação.
export interface Transacao {
  id: number;
  descricao: string;
  valor: number;
  tipo: 'Receita' | 'Despesa';
  pessoaId: number;
}

// Interface que representa um relatório financeiro, com propriedades para o nome da pessoa, total de receitas, total de despesas e saldo (receitas - despesas).
export interface Relatorio {
  pessoa: string;
  receita: number;
  despesas: number;
  saldo: number;
}

// Interface que representa um resumo financeiro, com propriedades para o total de receitas, total de despesas e saldo geral (receitas - despesas).
export interface Resumo {
  totalReceita: number;
  totalDespesas: number;
  totalSaldo: number;
}
