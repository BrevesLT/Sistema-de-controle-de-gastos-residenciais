using ControleGastos.API.Models;
using ControleGastos.API.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.API.Controllers;

[ApiController]
[Route("api/[controller]")]

// Controller responsável por gerenciar as operações relacionadas à entidade Transacao, como criar, ler, atualizar e deletar registros de transações no banco de dados.
public class TransacoesController : ControllerBase
{
    private readonly AppDbContext _context;

    public TransacoesController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/Transacoes
    // Retorna a lista de todas as transações cadastradas no banco de dados.
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Transacao>>> GetTransacoes()
    {
        return await _context.Transacoes.ToListAsync();
    }

    // GET: api/Transacoes/5
    // Retorna uma transação específica com base no ID fornecido.
    [HttpGet("{id}")]
    public async Task<ActionResult<Transacao>> GetTransacao(int id)
    {
        var transacao = await _context.Transacoes.FindAsync(id);

        if (transacao == null)
        {
            return NotFound();
        }

        return transacao;
    }

    // POST: api/Transacoes
    // Cria uma nova transação no banco de dados com base nos dados fornecidos.
    [HttpPost]
    public async Task<ActionResult<Transacao>> CreateTransacao(Transacao transacao)
    {
        var pessoa = await _context.Pessoas.FindAsync(transacao.PessoaId);
        if (pessoa == null)
        {
            return BadRequest("Pessoa não encontrada.");
        }

        // Verifica se a pessoa é menor de idade e se a transação é do tipo Receita, como o desafio pediu
        if (transacao.Tipo == TipoTransacao.Receita && pessoa.Idade < 18)
        {
            return BadRequest("Não é permitido criar receitas para pessoas menores de 18 anos.");
        }

        _context.Transacoes.Add(transacao);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetTransacao), new { id = transacao.Id }, transacao);
    }

}