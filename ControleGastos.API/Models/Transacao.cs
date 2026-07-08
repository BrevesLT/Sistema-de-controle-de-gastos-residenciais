namespace ControleGastos.API.Models;

// Aqui eu preferi criar a enumeração TipoTransacao para representar os tipos de transações (Receita e Despesa) ao invés de usar um booleano, pois isso torna o código mais legível e fácil de entender.
public enum TipoTransacao
{
    Receita,
    Despesa
}
public class Transacao
{
    // Propriedades da classe Transacao, que representa as colunas da tabela no banco de dados.
    public int Id { get; set; }
    public required string Descricao { get; set; }
    public decimal Valor { get; set; }
    public TipoTransacao Tipo { get; set; }

    // Chave estrangeira para a tabela Pessoa, que representa a relação entre Transacao e Pessoa.
    public int PessoaId { get; set; }
}