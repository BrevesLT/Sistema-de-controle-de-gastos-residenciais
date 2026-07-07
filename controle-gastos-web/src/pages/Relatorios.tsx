import {useEffect, useState} from "react";

import type { Relatorio, Pessoa } from "../types";
import api from "../services/api";

function Relatorios() {
  const [relatorios, setRelatorios] = useState<Relatorio[]>([]);
  const [resumo, setResumo] = useState({
    receita: 0,
    despesas: 0,
    saldo: 0,
  });
  const [pessoas, setPessoas] = useState<Pessoa[]>([]);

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
    <div>
      <h1>Relatórios</h1>
      <div className="resumo-pessoal">
        <h2>Resumo Pessoal</h2>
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
                <td>{relatorio.receita}</td>
                <td>{relatorio.despesas}</td>
                <td>{relatorio.saldo}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="resumo">
        <h2>Resumo</h2>
        <p>Receita: {resumo.receita}</p>
        <p>Despesas: {resumo.despesas}</p>
        <p>Saldo: {resumo.saldo}</p>
      </div>
    </div>
  );
}

export default Relatorios;