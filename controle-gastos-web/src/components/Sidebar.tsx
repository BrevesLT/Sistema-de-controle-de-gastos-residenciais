import {NavLink} from 'react-router-dom';
import {WalletMinimal, ArrowLeftRight, Users, BarChart3 } from 'lucide-react';
import './Sidebar.css';

function Sidebar() {
  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <WalletMinimal size={30} />
        <h1>Controle de Gastos</h1>
      </div>
      <ul>
        <li>
          <NavLink to="/pessoas" end className="nav-link">
            <Users size={20} />
            Pessoas
          </NavLink>
        </li>
        <li>
          <NavLink to="/transacoes" end className="nav-link">
            <ArrowLeftRight size={20} />
            Transações
          </NavLink>
        </li>
        <li>
          <NavLink to="/relatorios" end className="nav-link">
            <BarChart3 size={20} />
            Relatórios
          </NavLink>
        </li>
      </ul>
    </div>
  );
}

export default Sidebar;