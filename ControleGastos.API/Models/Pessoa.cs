namespace ControleGastos.API.Models;
public class Pessoa 
{
    // Propriedades da classe Pessoa, que representam as colunas da tabela no banco de dados.
    public int Id { get; set; } // Chave primária da tabela Pessoa, gerada automaticamente pelo Entity Framework.
    public required string Nome { get; set; }
    public int Idade { get; set; }
}