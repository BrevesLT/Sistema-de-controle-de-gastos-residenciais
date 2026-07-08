using Microsoft.EntityFrameworkCore;
using ControleGastos.API.Models;

namespace ControleGastos.API.Data;

//Contexto do BD, responsavel por gerenciar a conexão com o sqlite e mapear as entidades para as tabelas do banco de dados.
public class AppDbContext : DbContext
{
    // Construtor que recebe as opções de configuração do DbContext e passa para a classe base.
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    // Define as entidades (Transacao e Pessoa) que serão mapeadas para tabelas no banco de dados (DbSet).
    public DbSet<Transacao> Transacoes { get; set; } = null!;
    public DbSet<Pessoa> Pessoas { get; set; } = null!;

}