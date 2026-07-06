using ControleGastos.API.Models;
using ControleGastos.API.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class RelatoriosController : ControllerBase
{
    private readonly AppDbContext _context;

    public RelatoriosController(AppDbContext context)
    {
        _context = context;
    }

    [HttpGet("totais")]
    public async Task<ActionResult<object>> GetTotais()
    {
        var relatorio = await _context.Pessoas
            .Select(p => new
            {
                Pessoa = p.Nome,

                TotalReceitas = _context.Transacoes
                    .Where(t => t.PessoaId == p.Id && t.Tipo == TipoTransacao.Receita)
                    .Sum(t => t.Valor),
                TotalDespesas = _context.Transacoes
                    .Where(t => t.PessoaId == p.Id && t.Tipo == TipoTransacao.Despesa)
                    .Sum(t => t.Valor),
                Saldo = _context.Transacoes
                    .Where(t => t.PessoaId == p.Id)
                    .Sum(t => t.Tipo == TipoTransacao.Receita ? t.Valor : -t.Valor)
            })
            .ToListAsync();
        var totalReceitas = relatorio.Sum(r => r.TotalReceitas);
        var totalDespesas = relatorio.Sum(r => r.TotalDespesas);
        var totalSaldo = relatorio.Sum(r => r.Saldo);

        var resumo = new
        {
            TotalReceitas = totalReceitas,
            TotalDespesas = totalDespesas,
            TotalSaldo = totalSaldo
        };

        return Ok(new { Relatorio = relatorio, Resumo = resumo });
    }
}