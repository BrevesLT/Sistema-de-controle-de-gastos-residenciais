import {useEffect, useState} from 'react';
import {Link} from 'react-router-dom';
import api from '../services/api';

import './Pessoas.css';

import type { Pessoa } from '../types';

function Pessoas() {
  // Estados pra armazenar a lista de pessoas, nome e idade do formulário de cadastro
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);
  const [nome, setNome] = useState('');
  const [idade, setIdade] = useState('');

  // Função para deletar uma pessoa pelo ID, atualizando a lista de pessoas após a exclusão.
  async function handleDeletar(id: number) {
    try {
      await api.delete(`/pessoas/${id}`);
      const response = await api.get('/pessoas');
      setPessoas(response.data);
    } catch (error) {
      console.error('Erro ao deletar pessoa:', error);
    }
  }

  async function handleCadastrar() {
    try {
      await cadastrarPessoa();
    } catch (error) {
      console.error('Erro ao cadastrar pessoa:', error);
    }
  }

  // Função para cadastrar uma nova pessoa, enviando os dados do formulário para a API e atualizando a lista de pessoas após o cadastro.
  async function cadastrarPessoa() {
    const novaPessoa: Pessoa = {
      id: 0, 
      nome,
      idade: parseInt(idade, 10),
    };
    await api.post('/pessoas', novaPessoa);
    setNome('');
    setIdade('');
    const response = await api.get('/pessoas');
    setPessoas(response.data);
  }

  // useEffect para buscar a lista de pessoas ao carregar o componente, chamando a função fetchPessoas que faz uma requisição GET para a API e atualiza o estado pessoas com os dados recebidos.
  useEffect(() => {
    async function fetchPessoas() {
      try { 
        const response = await api.get('/pessoas');
        setPessoas(response.data);
      } catch (error) {
        console.error('Erro ao buscar pessoas:', error);
      }
    }

    fetchPessoas();
  }, []);

  return (
    <div className="pessoas-container">
      <h1>Pessoas</h1>
      <div className="cadastro-pessoa">
        <h2>Cadastro de Pessoa</h2>
        <input 
          className="nome-input"
          type="text" 
          placeholder="Nome" 
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
        <input 
          className="idade-input"
          type="number" 
          placeholder="Idade" 
          value={idade}
          onChange={(e) => setIdade(e.target.value)}
        />
        <button onClick={handleCadastrar}>Cadastrar</button>
      </div>
      <div className="lista-pessoas">
        <h2>Lista de Pessoas</h2>
        <ul>
        {pessoas.map((pessoa: Pessoa) => (
          <li key={pessoa.id}>
            <p>Nome: {pessoa.nome}</p>
            <p>Idade: {pessoa.idade}</p>
            <p>Id: {pessoa.id}</p>
            <a href="#" onClick={(e) => { e.preventDefault(); handleDeletar(pessoa.id); }}>Deletar</a>
          </li>
        ))}
      </ul>
      </div>
      
    </div>
  );
}

export default Pessoas;