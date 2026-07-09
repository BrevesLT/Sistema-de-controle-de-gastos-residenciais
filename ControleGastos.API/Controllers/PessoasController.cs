using ControleGastos.API.Models;
using ControleGastos.API.Data;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace ControleGastos.API.Controllers;

[ApiController]
[Route("api/[controller]")]

// Controller responsável por gerenciar as operações relacionadas à entidade Pessoa, como criar, ler, atualizar e deletar registros de pessoas no banco de dados.
public class PessoasController : ControllerBase
{
    // Instância do contexto do banco de dados que vai ser usada para acessar as tabelas e realizar operações CRUD.
    private readonly AppDbContext _context;

    public PessoasController(AppDbContext context)
    {
        _context = context;
    }

    // GET: api/Pessoas
    // Retorna a lista de todas as pessoas cadastradas no banco de dados.
    [HttpGet]
    public async Task<ActionResult<IEnumerable<Pessoa>>> GetPessoas()
    {
        return await _context.Pessoas.ToListAsync();
    }

    // GET: api/Pessoas/5
    // Retorna uma pessoa específica com base no ID fornecido.
    [HttpGet("{id}")]
    public async Task<ActionResult<Pessoa>> GetPessoa(int id)
    {
        var pessoa = await _context.Pessoas.FindAsync(id);

        if (pessoa == null)
        {
            return NotFound();
        }

        return pessoa;
    }

    // POST: api/Pessoas
    // Cria uma nova pessoa no banco de dados com base nos dados fornecidos.
    [HttpPost]
    public async Task<ActionResult<Pessoa>> CreatePessoa(Pessoa pessoa)
    {
        _context.Pessoas.Add(pessoa);
        await _context.SaveChangesAsync();

        return CreatedAtAction(nameof(GetPessoa), new { id = pessoa.Id }, pessoa);
    }

    // DELETE: api/Pessoas/5
    // Deleta uma pessoa  específica com base no ID fornecido.
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeletePessoa(int id)
    {
        var pessoa = await _context.Pessoas.FindAsync(id);
        if (pessoa == null)
        {
            return NotFound();
        }

        //Remove todas as transações da pessoa antes de remover ela, pra garantir que não vai dar erro de chave estrangeira e não fiquem registros órfãos no banco de dados.
        var transacoes = _context.Transacoes.Where(t => t.PessoaId == id);
        _context.Transacoes.RemoveRange(transacoes);

        _context.Pessoas.Remove(pessoa);
        await _context.SaveChangesAsync();

        return NoContent();
    }

    private bool PessoaExists(int id)
    {
        return _context.Pessoas.Any(e => e.Id == id);
    }

}