import {Link} from 'react-router-dom';
//import './Sidebar.css';

function Sidebar() {
  return (
    <div className="sidebar">
      <h2>Controle de Gastos</h2>
      <ul>
        <li>
          <Link to="/">Dashboard</Link>
        </li>
        <li>
          <Link to="/transacoes">Transações</Link>
        </li>
        <li>
          <Link to="/pessoas">Pessoas</Link>
        </li>
        <li>
          <Link to="/relatorios">Relatórios</Link>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;