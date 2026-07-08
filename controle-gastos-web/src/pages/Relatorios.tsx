import {useEffect, useState} from "react";
import { MoveUp, MoveDown, WalletMinimal } from "lucide-react";

import "./Relatorios.css";

import type { Relatorio, Pessoa } from "../types";
import api from "../services/api";

function Relatorios() {
  // Estados para armazenar a lista de relatórios, resumo geral e lista de pessoas
  const [relatorios, setRelatorios] = useState<Relatorio[]>([]);
  const [resumo, setResumo] = useState({
    receita: 0,
    despesas: 0,
    saldo: 0,
  });
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);

  // useEffect para buscar a lista de relatórios e pessoas ao carregar o componente, chamando as funções fetchRelatorios e fetchPessoas que fazem requisições GET para a API e atualizam os estados relatorios, resumo e pessoas com os dados recebidos.
  useEffect(() => {
    async function fetchRelatorios() {
      try {
        const response = await api.get("/Relatorios/totais");
        setRelatorios(response.data.relatorio);
        setResumo(response.data.resumo);
      } catch (error) {
        console.error('Erro ao buscar relatórios:', error);
      }
    }
    async function fetchPessoas() {
      try {
        const response = await api.get("/pessoas");
        setPessoas(response.data);
      } catch (error) {
        console.error('Erro ao buscar pessoas:', error);
      }
    }

    fetchRelatorios();
    fetchPessoas();
  }, []);

  return (
    <div className="relatorios-container">
      <h1>Resumo</h1>
      <div className="resumo">
        <div className="total-receita">
          <MoveUp size={34} color="green" />
          <div className="receita-content">
            <p>Total Receita</p>
            <strong>R${resumo.receita.toFixed(2)}</strong>
          </div>
        </div>
        <div className="total-despesas">
          <MoveDown size={34} color="red" />
          <div className="despesas-content">
            <p>Total Despesas</p>
            <strong>R${resumo.despesas.toFixed(2)}</strong>
          </div>
        </div>
        <div className="total-saldo">
          <WalletMinimal size={34} color="blue" />
          <div className="saldo-content">
            <p>Total Saldo</p>
            <strong>R${resumo.saldo.toFixed(2)}</strong>
          </div>
        </div>
      </div>
      <h2>Resumo Pessoal</h2>
      <div className="resumo-pessoal">
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>Receita</th>
              <th>Despesas</th>
              <th>Saldo</th>
            </tr>
          </thead>
          <tbody>
            {relatorios.map((relatorio) => (
              <tr key={relatorio.pessoa}>
                <td>{relatorio.pessoa}</td>
                <td>R${relatorio.receita.toFixed(2)}</td>
                <td>R${relatorio.despesas.toFixed(2)}</td>
                <td>R${relatorio.saldo.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Relatorios;