using ControleGastos.API.Models;
using ControleGastos.API.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.API.Controllers;

[ApiController]
[Route("api/[controller]")]

// Controller responsável por gerar relatórios financeiros, como totais de receitas, despesas e saldo para cada pessoa cadastrada no sistema.
public class RelatoriosController : ControllerBase
{
    private readonly AppDbContext _context;

    public RelatoriosController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/Relatorios/totais
    // Retorna um relatório com os totais de receitas, despesas e saldo para cada pessoa cadastrada no sistema e um resumo geral com os totais de todas as pessoas.
    [HttpGet("totais")]
    public async Task<ActionResult<object>> GetTotais()
    {
        // A lógica que usei aqui é tranquila: seleciono todas as pessoas e para cada pessoa, calculo a soma das receitas, despesas e saldo (receitas - despesas) usando LINQ. Depois, calculo os totais gerais somando os valores de cada pessoa.
        var relatorio = await _context.Pessoas
            .Select(p => new
            {
                Pessoa = p.Nome,

                Receita = _context.Transacoes
                    .Where(t => t.PessoaId == p.Id && t.Tipo == TipoTransacao.Receita)
                    .Sum(t => t.Valor),
                Despesas = _context.Transacoes
                    .Where(t => t.PessoaId == p.Id && t.Tipo == TipoTransacao.Despesa)
                    .Sum(t => t.Valor),
                Saldo = _context.Transacoes
                    .Where(t => t.PessoaId == p.Id)
                    .Sum(t => t.Tipo == TipoTransacao.Receita ? t.Valor : -t.Valor)
            })
            .ToListAsync();
        var totalReceitas = relatorio.Sum(r => r.Receita);
        var totalDespesas = relatorio.Sum(r => r.Despesas);
        var totalSaldo = relatorio.Sum(r => r.Saldo);

        // Cria um objeto anônimo para representar o resumo geral do relatório, contendo os totais de receitas, despesas e saldo.
        var resumo = new
        {
            Receita = totalReceitas,
            Despesas = totalDespesas,
            Saldo = totalSaldo
        };

        return Ok(new { Relatorio = relatorio, Resumo = resumo });
    }
}