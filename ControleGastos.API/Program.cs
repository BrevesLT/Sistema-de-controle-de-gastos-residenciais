using Microsoft.EntityFrameworkCore;
using ControleGastos.API.Data;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

//Aqui eu preferi usar o SQLite como banco de dados, que eu tenho mais familiaridade.
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlite("Data Source=controle_gastos.db"));

// Adiciona o suporte a enumeração como string no JSON, pra que o frontend receba os valores como "Receita" e "Despesa" ao invés de 0 e 1.
builder.Services.AddControllers()
    .AddJsonOptions(options =>
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));

// Adiciona o suporte a controllers, que são responsáveis por lidar com as requisições HTTP e retornar respostas.
builder.Services.AddEndpointsApiExplorer();

// Adiciona o suporte ao Swagger, um ferramenta de documentação e teste de APIs.
builder.Services.AddSwaggerGen();

/*builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactApp",
        policy =>
        {
            policy.WithOrigins("http://localhost:5173")
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});
*/

// Adiciona o suporte a CORS para permitir que o frontend em React acesse a API.
builder.Services.AddCors(options =>
{
    options.AddPolicy("ReactApp",
        policy =>
        {
            policy.AllowAnyOrigin()
                  .AllowAnyHeader()
                  .AllowAnyMethod();
        });
});

var app = builder.Build();

app.UseCors("ReactApp");
app.UseSwagger();
app.UseSwaggerUI();

//app.UseHttpsRedirection();
app.MapControllers();
app.Run();