import {useEffect, useState} from 'react';
import api from '../services/api';

import './Transacoes.css';

import type { Transacao } from '../types';
import type { Pessoa } from '../types';


function Transacoes() {
  // Estados para armazenar a lista de transações, descrição, valor, tipo e pessoaId do formulário de cadastro, além da lista de pessoas para o select.
  const [transacoes, setTransacoes] = useState<Transacao[]>([]);
  const [descricao, setDescricao] = useState('');
  const [valor, setValor] = useState('');
  const [tipo, setTipo] = useState<'Receita' | 'Despesa'>('Receita');
  const [pessoaId, setPessoaId] = useState(0);

  const [pessoas, setPessoas] = useState<Pessoa[]>([]);

  // useEffect para buscar a lista de transações e pessoas ao carregar o componente, chamando as funções fetchTransacoes e fetchPessoas que fazem requisições GET para a API e atualizam os estados transacoes e pessoas com os dados recebidos.
  useEffect(() => {
    async function fetchPessoas() {
      try {
        const response = await api.get('/pessoas');
        setPessoas(response.data);
      } catch (error) {
        console.error('Erro ao buscar pessoas:', error);
      }
    }
    fetchTransacoes();
    fetchPessoas();
  }, []);

  // Função para buscar a lista de transações, fazendo uma requisição GET para a API e atualizando o estado transacoes com os dados recebidos.
  async function fetchTransacoes() {
      try { 
        const response = await api.get('/transacoes');
        setTransacoes(response.data);
      } catch (error) {
        console.error('Erro ao buscar transações:', error);
      }
    }
  
    // Função para cadastrar uma nova transação, enviando os dados do formulário para a API e atualizando a lista de transações após o cadastro
  function handleCadastrar() {
    const novaTransacao: Transacao = {
      id: 0,
      descricao,
      valor: parseFloat(valor),
      tipo,
      pessoaId,
    };
    api.post('/transacoes', novaTransacao)
      .then(() => {
        setDescricao('');
        setValor('');
        setTipo('Receita');
        setPessoaId(0);
        fetchTransacoes();
      });
    }

  return (
    <div className="transacoes-container">
      <h1>Transações</h1>
      <div className="cadastro-transacao">
        <h2>Cadastro de Transação</h2>
        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />
        <input
          type="number"
          placeholder="Valor"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />
        <select
          value={tipo}
          onChange={(e) => setTipo(e.target.value as 'Receita' | 'Despesa')}
        >
          <option value="Receita">Receita</option>
          <option value="Despesa">Despesa</option>
        </select>

        <select
          value={pessoaId}
          onChange={(e) => setPessoaId(parseInt(e.target.value, 10))}
        >
          <option value={0}>Selecione uma pessoa</option>
          {pessoas.map((pessoa) => (
            <option key={pessoa.id} value={pessoa.id}>
              {pessoa.nome}
            </option>
          ))}
        </select>

        <button onClick={handleCadastrar}>Cadastrar</button>
      </div>

      <div className="lista-transacoes">
        <h2>Lista de Transações</h2>
        <ul>
          {transacoes.map((transacao) => (
            <li key={transacao.id}>
              <strong>Descrição: {transacao.descricao}</strong>
              <strong>Tipo: {transacao.tipo}</strong>
              <p>Valor: R$ {transacao.valor.toFixed(2)}</p>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
export default Transacoes;