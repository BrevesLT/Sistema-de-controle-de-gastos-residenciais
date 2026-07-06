using Microsoft.EntityFrameworkCore;
using ControleGastos.API.Models;

namespace ControleGastos.API.Data;
public class AppDbContext : DbContext
{
    public AppDbContext(DbContextOptions<AppDbContext> options) : base(options)
    {
    }

    public DbSet<Transacao> Transacoes { get; set; } = null!;
    public DbSet<Pessoa> Pessoas { get; set; } = null!;

}